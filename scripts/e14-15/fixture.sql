create role anon nologin;create role authenticated nologin;
create schema auth;
create type public.user_role as enum('student','teacher','parent','admin');
create type public.profile_status as enum('active','pending','suspended');
create table auth.users(id uuid primary key,email text,raw_user_meta_data jsonb);
create table public.profiles(id uuid primary key,email text,full_name text,role public.user_role,status public.profile_status,year_level text,skillup_id text);
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create function public.current_role() returns public.user_role language sql stable security definer set search_path='' as $$select role from public.profiles where id=auth.uid() and status='active'$$;
create function public.generate_student_skillup_id() returns text language sql as $$select 'SU-TEST'::text$$;
create table public.assignments(id uuid primary key,class_id uuid,status text,opens_at timestamptz,due_at timestamptz,closes_at timestamptz,allow_late bool);
create table public.class_members(class_id uuid,student_id uuid);
create table public.assignment_targets(assignment_id uuid,student_id uuid);
create table public.submissions(id uuid primary key default gen_random_uuid(),assignment_id uuid,student_id uuid,attempt_no integer,status text,started_at timestamptz,submitted_at timestamptz,score numeric,max_score numeric,updated_at timestamptz,unique(assignment_id,student_id,attempt_no));
create function public.assignment_is_for_student(assignment_uuid uuid,student_uuid uuid default auth.uid()) returns boolean language sql stable security definer set search_path='' as $$select exists(select 1 from public.assignments a join public.class_members m on m.class_id=a.class_id where a.id=assignment_uuid and m.student_id=student_uuid and student_uuid=auth.uid() and public.current_role()='student' and a.status in ('published','closed') and (not exists(select 1 from public.assignment_targets t where t.assignment_id=a.id) or exists(select 1 from public.assignment_targets t where t.assignment_id=a.id and t.student_id=student_uuid)))$$;
create function public.get_student_leaderboard(year_level_input text,period_input text) returns text language sql security definer as $$select 'synthetic'::text$$;
grant execute on function public.get_student_leaderboard(text,text) to authenticated;
insert into public.profiles values ('00000000-0000-0000-0000-000000000001','','Student one','student','active','4','SU-1'),('00000000-0000-0000-0000-000000000002','','Student two','student','active','4','SU-2'),('00000000-0000-0000-0000-000000000003','','Teacher','teacher','active',null,null);
insert into public.class_members values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001');
insert into public.assignments values
('10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','published',now()-interval '1 day',now()+interval '1 day',null,false),
('10000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001','published',now()+interval '1 day',now()+interval '2 days',null,false),
('10000000-0000-0000-0000-000000000003','20000000-0000-0000-0000-000000000001','published',now()-interval '2 days',now()-interval '1 day',null,false),
('10000000-0000-0000-0000-000000000004','20000000-0000-0000-0000-000000000001','published',now()-interval '2 days',now()+interval '1 day',null,false);
insert into public.submissions(assignment_id,student_id,attempt_no,status,submitted_at,score,max_score) values('10000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000001',1,'submitted',now()-interval '1 day',7,10);
