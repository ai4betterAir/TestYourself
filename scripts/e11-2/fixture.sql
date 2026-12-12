-- Disposable PostgreSQL only. Model current_role and representative existing permissive policies.
create role anon nologin;
create role authenticated nologin;
create schema auth;
grant usage on schema auth to authenticated;
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
create type public.user_role as enum ('student','parent','teacher','admin');
create type public.profile_status as enum ('active','suspended','pending');
create table auth.users(id uuid primary key, email_confirmed_at timestamptz, is_anonymous boolean default false, raw_app_meta_data jsonb default '{}');
create table public.profiles(id uuid primary key, role public.user_role not null, status public.profile_status not null, owner_id uuid not null, note text);
create table public.classes(id uuid primary key, teacher_id uuid, owner_id uuid not null, note text);
create table public.assignments(id uuid primary key, teacher_id uuid, owner_id uuid not null, note text);
create table public.guardian_links(id uuid primary key, parent_id uuid, student_id uuid, status text, owner_id uuid not null, note text);
create table public.assignment_targets(id uuid primary key, owner_id uuid not null, note text);
create table public.class_members(id uuid primary key, owner_id uuid not null, note text);
create table public.family_homework(id uuid primary key, owner_id uuid not null, note text);
create table public.question_attempts(id uuid primary key, owner_id uuid not null, note text);
create table public.student_teacher_requests(id uuid primary key, owner_id uuid not null, note text);
create table public.submissions(id uuid primary key, owner_id uuid not null, note text);
create table public.writing_pieces(id uuid primary key, owner_id uuid not null, note text);
create table public.family_homework_keys(id uuid primary key);
create table public.guardian_invites(id uuid primary key);
create function public.current_role() returns public.user_role language sql stable security definer set search_path='' as $$
 select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active'
 and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin')))
 and (p.role <> 'teacher'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false))
$$;
create function public.is_class_teacher(class_uuid uuid) returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from public.classes where id=class_uuid and teacher_id=auth.uid())$$;
create function public.teacher_owns_assignment(assignment_uuid uuid) returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from public.assignments where id=assignment_uuid and teacher_id=auth.uid())$$;
create function public.is_guardian_of(student_uuid uuid) returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from public.guardian_links where parent_id=auth.uid() and student_id=student_uuid and status='approved')$$;
revoke execute on function public.current_role(),public.is_class_teacher(uuid),public.teacher_owns_assignment(uuid),public.is_guardian_of(uuid) from public,anon;
grant execute on function public.current_role(),public.is_class_teacher(uuid),public.teacher_owns_assignment(uuid),public.is_guardian_of(uuid) to authenticated;
alter table public.assignment_targets enable row level security;
grant select,insert,update,delete on public.assignment_targets to authenticated;
create policy fixture_owner on public.assignment_targets for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.assignments enable row level security;
grant select,insert,update,delete on public.assignments to authenticated;
create policy fixture_owner on public.assignments for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.class_members enable row level security;
grant select,insert,update,delete on public.class_members to authenticated;
create policy fixture_owner on public.class_members for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.classes enable row level security;
grant select,insert,update,delete on public.classes to authenticated;
create policy fixture_owner on public.classes for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.family_homework enable row level security;
grant select,insert,update,delete on public.family_homework to authenticated;
create policy fixture_owner on public.family_homework for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.guardian_links enable row level security;
grant select,insert,update,delete on public.guardian_links to authenticated;
create policy fixture_owner on public.guardian_links for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.profiles enable row level security;
grant select,insert,update,delete on public.profiles to authenticated;
create policy fixture_owner on public.profiles for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.question_attempts enable row level security;
grant select,insert,update,delete on public.question_attempts to authenticated;
create policy fixture_owner on public.question_attempts for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.student_teacher_requests enable row level security;
grant select,insert,update,delete on public.student_teacher_requests to authenticated;
create policy fixture_owner on public.student_teacher_requests for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.submissions enable row level security;
grant select,insert,update,delete on public.submissions to authenticated;
create policy fixture_owner on public.submissions for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.writing_pieces enable row level security;
grant select,insert,update,delete on public.writing_pieces to authenticated;
create policy fixture_owner on public.writing_pieces for all to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
alter table public.family_homework_keys enable row level security;
alter table public.guardian_invites enable row level security;
-- IDs are synthetic and only exist in CI.
insert into public.profiles(id,role,status,owner_id) select v.id::uuid,v.role::public.user_role,v.status::public.profile_status,v.id::uuid from (values
('00000000-0000-0000-0000-000000000001','student','active'),
('00000000-0000-0000-0000-000000000002','teacher','active'),
('00000000-0000-0000-0000-000000000003','parent','active'),
('00000000-0000-0000-0000-000000000004','admin','active'),
('00000000-0000-0000-0000-000000000005','student','pending'),
('00000000-0000-0000-0000-000000000006','teacher','active'),
('00000000-0000-0000-0000-000000000007','admin','active')
) v(id,role,status);
insert into auth.users(id,email_confirmed_at,raw_app_meta_data) values
('00000000-0000-0000-0000-000000000002',now(),'{}'),
('00000000-0000-0000-0000-000000000004',now(),'{"role":"admin"}'),
('00000000-0000-0000-0000-000000000006',null,'{}'),
('00000000-0000-0000-0000-000000000007',now(),'{}');
insert into public.assignment_targets(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.assignments(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.class_members(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.classes(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.family_homework(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.guardian_links(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.question_attempts(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.student_teacher_requests(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.submissions(id,owner_id,note) select id,id,'original' from public.profiles;
insert into public.writing_pieces(id,owner_id,note) select id,id,'original' from public.profiles;
update public.classes set teacher_id=owner_id;
update public.assignments set teacher_id=owner_id;
update public.guardian_links set parent_id=owner_id,student_id='00000000-0000-0000-0000-000000000001',status='approved';
