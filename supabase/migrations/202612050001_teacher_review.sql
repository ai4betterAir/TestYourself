-- Restore manual review for new teacher registrations. Existing accounts retain their status.
begin;
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested text;
  safe_role public.user_role;
  initial_status public.profile_status;
  learner_id text;
begin
  requested := coalesce(new.raw_user_meta_data->>'requested_role','student');
  safe_role := case
    when requested in ('student','teacher','parent') then requested::public.user_role
    else 'student'::public.user_role
  end;
  initial_status := case
    when safe_role = 'teacher' then 'pending'::public.profile_status
    else 'active'::public.profile_status
  end;
  learner_id := case
    when safe_role = 'student' then public.generate_student_skillup_id()
    else null
  end;

  insert into public.profiles(
    id,email,full_name,role,status,year_level,skillup_id
  )
  values(
    new.id,
    coalesce(new.email,''),
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''),'Acorn & Shine learner'),80),
    safe_role,
    initial_status,
    case
      when safe_role='student'
       and coalesce(new.raw_user_meta_data->>'year_level','') in ('K','1','2','3','4','5','6')
      then new.raw_user_meta_data->>'year_level'
      else null
    end,
    learner_id
  );
  return new;
end
$$;

create or replace function public.join_class_by_code(code_input text)
returns uuid language plpgsql security definer set search_path=public
as $$
declare class_uuid uuid;
begin
  if public.current_role() is distinct from 'student' then raise exception 'Only student accounts can join a class'; end if;
  select id into class_uuid from public.classes where join_code=upper(trim(code_input)) and archived_at is null;
  if class_uuid is null then raise exception 'Class code not found'; end if;
  insert into public.class_members(class_id,student_id) values(class_uuid,(select auth.uid())) on conflict do nothing;
  return class_uuid;
end $$;

create or replace function public.create_guardian_invite()
returns text language plpgsql security definer set search_path=public
as $$
declare invite_code text;
begin
  if public.current_role() is distinct from 'student' then raise exception 'Only student accounts can create a family code'; end if;
  update public.guardian_invites set claimed_at=now() where student_id=(select auth.uid()) and claimed_at is null;
  invite_code := upper(substr(encode(gen_random_bytes(6),'hex'),1,8));
  insert into public.guardian_invites(student_id,code) values((select auth.uid()),invite_code);
  return invite_code;
end $$;

create or replace function public.claim_guardian_invite(code_input text)
returns uuid language plpgsql security definer set search_path=public
as $$
declare invite public.guardian_invites%rowtype;
begin
  if public.current_role() is distinct from 'parent' then raise exception 'Only parent accounts can use a family code'; end if;
  select * into invite from public.guardian_invites where code=upper(trim(code_input)) and claimed_at is null and expires_at>now() for update;
  if invite.id is null then raise exception 'Family code is invalid or has expired'; end if;
  insert into public.guardian_links(parent_id,student_id,status) values((select auth.uid()),invite.student_id,'approved') on conflict(parent_id,student_id) do update set status='approved';
  update public.guardian_invites set claimed_at=now() where id=invite.id;
  return invite.student_id;
end $$;

create or replace function public.record_assignment_submission(
  assignment_uuid uuid,
  score_input numeric default null,
  max_score_input numeric default null
)
returns uuid language plpgsql security definer set search_path=public
as $$
declare work public.assignments%rowtype; submission_uuid uuid;
begin
  if public.current_role() is distinct from 'student' then raise exception 'Only student accounts can submit work'; end if;
  if not public.assignment_is_for_student(assignment_uuid) then raise exception 'This assignment is not available to you'; end if;
  select * into work from public.assignments where id=assignment_uuid;
  if work.status <> 'published' then raise exception 'This assignment is not open for submissions'; end if;
  if work.closes_at is not null and now()>work.closes_at then raise exception 'This assignment is closed'; end if;
  if now()>work.due_at and not work.allow_late then raise exception 'The due time has passed; ask your teacher to reopen this assignment'; end if;
  if (score_input is null) <> (max_score_input is null) then raise exception 'Score and maximum score must be supplied together'; end if;
  if score_input is not null and (score_input<0 or max_score_input<=0 or score_input>max_score_input) then raise exception 'Invalid score'; end if;
  insert into public.submissions(assignment_id,student_id,attempt_no,status,started_at,submitted_at,score,max_score,updated_at)
  values(assignment_uuid,(select auth.uid()),1,'submitted',now(),now(),score_input,max_score_input,now())
  on conflict(assignment_id,student_id,attempt_no) do update set status='submitted',submitted_at=now(),score=excluded.score,max_score=excluded.max_score,updated_at=now()
  returning id into submission_uuid;
  return submission_uuid;
end $$;

create or replace function public.submit_writing_piece(
  topic_input text,
  section_input text,
  body_input text,
  word_count_input integer,
  assignment_uuid uuid default null
) returns uuid
language plpgsql security definer set search_path = public
as $$
declare piece_id uuid;
begin
  if public.current_role() is distinct from 'student' then raise exception 'Only student accounts can submit writing'; end if;
  if body_input is null or length(trim(body_input)) < 1 then raise exception 'Write something before sending'; end if;
  if assignment_uuid is not null and not public.assignment_is_for_student(assignment_uuid) then
    raise exception 'That assignment is not available to you';
  end if;
  insert into public.writing_pieces(student_id, assignment_id, topic, section, body, word_count)
  values (
    (select auth.uid()),
    assignment_uuid,
    left(coalesce(nullif(trim(topic_input), ''), 'Writing'), 180),
    left(coalesce(nullif(trim(section_input), ''), 'Full piece'), 40),
    left(trim(body_input), 20000),
    greatest(coalesce(word_count_input, 0), 0)
  ) returning id into piece_id;
  return piece_id;
end $$;

create or replace function public.add_student_to_class_by_skillup_id(
  class_uuid uuid,
  skillup_id_input text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  student_uuid uuid;
begin
  if public.current_role() is distinct from 'teacher' then
    raise exception 'Only active teacher accounts can add students';
  end if;

  if not public.is_class_teacher(class_uuid) then
    raise exception 'You can only add students to your own class';
  end if;

  select id into student_uuid
  from public.profiles
  where role='student'
    and status='active'
    and upper(skillup_id)=upper(trim(skillup_id_input))
  limit 1;

  if student_uuid is null then
    raise exception 'Student SkillUP ID not found';
  end if;

  insert into public.class_members(class_id,student_id)
  values(class_uuid,student_uuid)
  on conflict do nothing;

  return student_uuid;
end
$$;

create or replace function public.request_guardian_link_by_skillup_id(
  skillup_id_input text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  student_uuid uuid;
begin
  if public.current_role() is distinct from 'parent' then
    raise exception 'Only parent accounts can request a child link';
  end if;

  select id into student_uuid
  from public.profiles
  where role='student'
    and status='active'
    and upper(skillup_id)=upper(trim(skillup_id_input))
  limit 1;

  if student_uuid is null then
    raise exception 'Student SkillUP ID not found';
  end if;

  insert into public.guardian_links(parent_id,student_id,status)
  values((select auth.uid()),student_uuid,'pending')
  on conflict(parent_id,student_id)
  do update set status = case
    when public.guardian_links.status='approved' then 'approved'::public.guardian_status
    else 'pending'::public.guardian_status
  end,
  created_at = now();

  return student_uuid;
end
$$;

create or replace function public.list_pending_guardian_requests()
returns table(
  parent_id uuid,
  full_name text,
  requested_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_role() is distinct from 'student' then
    raise exception 'Only student accounts can view parent requests';
  end if;

  return query
    select gl.parent_id, p.full_name, gl.created_at
    from public.guardian_links gl
    join public.profiles p on p.id = gl.parent_id
    where gl.student_id=(select auth.uid())
      and gl.status='pending'
    order by gl.created_at desc;
end
$$;

create or replace function public.respond_guardian_link(
  parent_uuid_input uuid,
  approve_input boolean
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if public.current_role() is distinct from 'student' then
    raise exception 'Only the student can approve a parent connection';
  end if;

  update public.guardian_links
  set status = case
    when approve_input then 'approved'::public.guardian_status
    else 'revoked'::public.guardian_status
  end
  where student_id=(select auth.uid())
    and parent_id=parent_uuid_input
    and status='pending';

  if not found then
    raise exception 'Parent connection request not found';
  end if;

  return true;
end
$$;

create or replace function public.approve_teacher_registration(teacher_input uuid)
returns void language plpgsql security definer set search_path = public
as $$
begin
  if public.current_role() is distinct from 'admin'::public.user_role
     or coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','masteradmin') then
    raise exception 'Active administrator access required';
  end if;
  update public.profiles set status='active', updated_at=now()
   where id=teacher_input and role='teacher' and status='pending';
  if not found then raise exception 'This teacher registration is no longer pending'; end if;
end;
$$;
revoke all on function public.approve_teacher_registration(uuid) from public, anon;
grant execute on function public.approve_teacher_registration(uuid) to authenticated;
commit;
