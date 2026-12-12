-- Ephemeral CI database ONLY. Not a production migration.
create role anon nologin;
create role authenticated nologin;
create schema auth;
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
create type public.user_role as enum ('student','parent','teacher','admin');
create table public.profiles(id uuid primary key, email text, skillup_id text, role public.user_role not null,status text not null);
create table public.classes(id uuid primary key,teacher_id uuid not null,archived_at timestamptz);
create table public.class_members(class_id uuid references public.classes(id),student_id uuid references public.profiles(id),primary key(class_id,student_id));
create table public.student_teacher_requests(student_id uuid references public.profiles(id),teacher_id uuid references public.profiles(id),status text not null,primary key(student_id,teacher_id));
create function public.current_role() returns public.user_role language sql stable security definer set search_path='' as $$select role from public.profiles where id=auth.uid() and status='active'$$;
create function public.is_teacher_of(student_uuid uuid) returns boolean language sql stable security definer set search_path='' as $$
select public.current_role()='teacher' and (exists(select 1 from public.class_members cm join public.classes c on c.id=cm.class_id where cm.student_id=student_uuid and c.teacher_id=auth.uid()) or exists(select 1 from public.student_teacher_requests r where r.student_id=student_uuid and r.teacher_id=auth.uid() and r.status='accepted'))
$$;
insert into public.profiles values
('00000000-0000-0000-0000-000000000001','teacher-a@example.invalid',null,'teacher','active'),
('00000000-0000-0000-0000-000000000002','teacher-b@example.invalid',null,'teacher','active'),
('00000000-0000-0000-0000-000000000003','suspended@example.invalid',null,'teacher','suspended'),
('00000000-0000-0000-0000-000000000011','accepted@example.invalid','SU-00000011','student','active'),
('00000000-0000-0000-0000-000000000012','pending@example.invalid','SU-00000012','student','active'),
('00000000-0000-0000-0000-000000000013','unrelated@example.invalid','SU-00000013','student','active'),
('00000000-0000-0000-0000-000000000014','member@example.invalid','SU-00000014','student','active'),
('00000000-0000-0000-0000-000000000015','declined@example.invalid','SU-00000015','student','active'),
('00000000-0000-0000-0000-000000000016','inactive@example.invalid','SU-00000016','student','suspended');
insert into public.classes values
('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001',null),
('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002',null),
('10000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000001',now()),
('10000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000001',null);
insert into public.student_teacher_requests values
('00000000-0000-0000-0000-000000000011','00000000-0000-0000-0000-000000000001','accepted'),
('00000000-0000-0000-0000-000000000012','00000000-0000-0000-0000-000000000001','pending'),
('00000000-0000-0000-0000-000000000015','00000000-0000-0000-0000-000000000001','declined'),
('00000000-0000-0000-0000-000000000016','00000000-0000-0000-0000-000000000001','accepted');
insert into public.class_members values ('10000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000014');
