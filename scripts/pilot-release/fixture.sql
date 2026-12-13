create role anon nologin;create role authenticated nologin;create schema auth;
grant usage on schema auth to authenticated;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create type public.user_role as enum('student','teacher','parent','admin');
create table public.profiles(id uuid primary key,role public.user_role,status text);
create function public.current_role() returns public.user_role language sql stable security definer set search_path='' as $$select role from public.profiles where id=auth.uid() and status='active'$$;
create table public.classes(id uuid primary key,teacher_id uuid,subject text,archived_at timestamptz);
create table public.class_members(class_id uuid,student_id uuid,primary key(class_id,student_id));
create table public.assignments(id uuid primary key,teacher_id uuid,class_id uuid,title text,instructions text,subject text,resource_url text,opens_at timestamptz,due_at timestamptz,allow_late bool,status text,closes_at timestamptz,updated_at timestamptz default now());
create table public.assignment_targets(assignment_id uuid references public.assignments,student_id uuid,primary key(assignment_id,student_id));
create function public.is_class_teacher(class_uuid uuid) returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from public.classes where id=class_uuid and teacher_id=auth.uid())$$;
create function public.is_guardian_of(student_uuid uuid) returns boolean language sql stable as $$select false$$;
grant select,insert,update,delete on public.assignments,public.assignment_targets to authenticated;
insert into public.profiles values ('00000000-0000-0000-0000-000000000001','student','active'),('00000000-0000-0000-0000-000000000002','student','active'),('00000000-0000-0000-0000-000000000003','teacher','active'),('00000000-0000-0000-0000-000000000004','student','pending');
insert into public.classes values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003','Maths',null);
insert into public.class_members values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001'),('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000004');

create table public.submissions(id uuid primary key default gen_random_uuid(),assignment_id uuid,student_id uuid,attempt_no integer,status text,started_at timestamptz,submitted_at timestamptz,score numeric,max_score numeric,updated_at timestamptz,unique(assignment_id,student_id,attempt_no));
CREATE OR REPLACE FUNCTION public.record_assignment_submission(assignment_uuid uuid, score_input numeric DEFAULT NULL::numeric, max_score_input numeric DEFAULT NULL::numeric)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare work public.assignments%rowtype; existing public.submissions%rowtype; submission_uuid uuid;
begin
 if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Only active students may submit work' using errcode='42501';end if;
 if not public.assignment_is_for_student(assignment_uuid) then raise exception 'Assignment unavailable' using errcode='42501';end if;
 select * into work from public.assignments where id=assignment_uuid for share;
 if not found then raise exception 'Assignment unavailable' using errcode='42501';end if;
 -- Lock the exact membership while checking and writing.
 perform 1 from public.class_members cm where cm.class_id=work.class_id and cm.student_id=auth.uid() for share;
 if not found or not public.assignment_is_for_student(assignment_uuid) then raise exception 'Assignment unavailable' using errcode='42501';end if;
 select * into existing from public.submissions where assignment_id=assignment_uuid and student_id=auth.uid() and attempt_no=1 for update;
 if found and existing.submitted_at is not null then return existing.id;end if;
 if score_input is not null or max_score_input is not null then raise exception 'Browser supplied scores are no longer accepted; reload the activity' using errcode='22023';end if;
 if work.status<>'published' or now()<work.opens_at or (work.closes_at is not null and now()>work.closes_at) or (now()>work.due_at and not work.allow_late) then raise exception 'Assignment is not open';end if;
 insert into public.submissions(assignment_id,student_id,attempt_no,status,started_at,submitted_at,score,max_score,updated_at)
 values(assignment_uuid,auth.uid(),1,'submitted',now(),now(),null,null,now())
 on conflict(assignment_id,student_id,attempt_no) do update set status='submitted',submitted_at=now(),updated_at=now()
 where submissions.submitted_at is null and submissions.score is null and submissions.max_score is null
 returning id into submission_uuid;
 if submission_uuid is null then
  select id into submission_uuid from public.submissions where assignment_id=assignment_uuid and student_id=auth.uid() and attempt_no=1 and submitted_at is not null;
 end if;
 if submission_uuid is null then raise exception 'Completion could not be confirmed';end if;
 return submission_uuid;
end $function$
;
revoke execute on function public.record_assignment_submission(uuid,numeric,numeric) from public,anon;
grant execute on function public.record_assignment_submission(uuid,numeric,numeric) to authenticated;
insert into public.profiles values ('00000000-0000-0000-0000-000000000006','teacher','active');
