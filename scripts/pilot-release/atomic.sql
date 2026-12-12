-- Staged candidate: run only after fixture and live preflight; do not replay older migrations.
begin;
set local lock_timeout='5s';
lock table public.assignments,public.assignment_targets in access exclusive mode;
-- Live inventory was empty. Refuse deployment if historical audience review is now needed.
do $$begin if exists(select 1 from public.assignments) then raise exception 'Existing assignments require audience review before migration';end if;end$$;
alter table public.assignments add column audience text not null check(audience in ('class','selected'));
revoke insert,update,delete on public.assignments,public.assignment_targets from public,anon,authenticated;
create or replace function public.assignment_is_for_student(assignment_uuid uuid,student_uuid uuid default auth.uid()) returns boolean language sql stable security definer set search_path='' as $$
select exists(select 1 from public.assignments a where a.id=assignment_uuid and a.status in ('published','closed') and auth.uid() is not null and ((student_uuid=auth.uid() and public.current_role()='student') or (public.current_role()='parent' and public.is_guardian_of(student_uuid)) or (public.current_role()='teacher' and public.is_class_teacher(a.class_id)) or public.current_role()='admin') and exists(select 1 from public.class_members cm where cm.class_id=a.class_id and cm.student_id=student_uuid) and (a.audience='class' or (a.audience='selected' and exists(select 1 from public.assignment_targets t where t.assignment_id=a.id and t.student_id=student_uuid))));
$$;
create function public.publish_activity_assignment(request_input uuid,class_input uuid,title_input text,instructions_input text,resource_input text,opens_input timestamptz,due_input timestamptz,late_input boolean,audience_input text,students_input uuid[]) returns uuid language plpgsql security definer set search_path='' as $$
declare c public.classes%rowtype; a public.assignments%rowtype; targets uuid[]; existing_targets uuid[]; n integer;
begin
 if public.current_role() is distinct from 'teacher'::public.user_role or auth.uid() is null then raise exception 'Active teacher required' using errcode='42501';end if;
 if request_input is null or class_input is null or title_input is null or length(btrim(title_input)) not between 1 and 120 or instructions_input is null or length(instructions_input)>1000 or resource_input is null or resource_input not in ('practice.html','english-practice.html','vocabulary.html','selective-practice.html') or opens_input is null or due_input is null or due_input<=opens_input or late_input is null or audience_input is null or audience_input not in ('class','selected') or students_input is null or cardinality(students_input)>100 or array_position(students_input,null) is not null then raise exception 'Invalid assignment details' using errcode='22023';end if;
 select coalesce(array_agg(distinct s order by s),'{}'::uuid[]) into targets from unnest(students_input) s;
 if cardinality(targets)<>cardinality(students_input) or (audience_input='class' and cardinality(targets)<>0) or (audience_input='selected' and cardinality(targets)=0) then raise exception 'Invalid recipients' using errcode='22023';end if;
 perform pg_advisory_xact_lock(hashtextextended(request_input::text,0));
 select * into c from public.classes where id=class_input and teacher_id=auth.uid() and archived_at is null for share;
 if not found then raise exception 'Group unavailable' using errcode='42501';end if;
 select * into a from public.assignments where id=request_input for update;
 if found then
  select coalesce(array_agg(student_id order by student_id),'{}'::uuid[]) into existing_targets from public.assignment_targets where assignment_id=request_input;
  if a.teacher_id=auth.uid() and a.class_id=class_input and a.title=btrim(title_input) and a.instructions=instructions_input and a.resource_url=resource_input and a.opens_at=opens_input and a.due_at=due_input and a.allow_late=late_input and a.audience=audience_input and existing_targets=targets then return a.id;end if;
  raise exception 'Publication reference unavailable' using errcode='42501';
 end if;
 if due_input<=now() then raise exception 'Due date must be in the future' using errcode='22023';end if;
 if audience_input='selected' then
  perform 1 from public.class_members m join public.profiles p on p.id=m.student_id where m.class_id=class_input and m.student_id=any(targets) and p.role='student' and p.status='active' order by m.student_id for share of m,p;
  get diagnostics n=row_count;
  if n<>cardinality(targets) then raise exception 'One or more recipients unavailable' using errcode='42501';end if;
 end if;
 insert into public.assignments(id,teacher_id,class_id,title,instructions,subject,resource_url,opens_at,due_at,allow_late,status,audience) values(request_input,auth.uid(),class_input,btrim(title_input),instructions_input,c.subject,resource_input,opens_input,due_input,late_input,'published',audience_input);
 insert into public.assignment_targets(assignment_id,student_id) select request_input,s from unnest(targets) s;
 return request_input;
end $$;
revoke execute on function public.publish_activity_assignment(uuid,uuid,text,text,text,timestamptz,timestamptz,boolean,text,uuid[]) from public,anon;
grant execute on function public.publish_activity_assignment(uuid,uuid,text,text,text,timestamptz,timestamptz,boolean,text,uuid[]) to authenticated;
commit;
