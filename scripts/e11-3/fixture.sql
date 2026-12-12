-- Disposable synthetic database only.
create role anon nologin; create role authenticated nologin;
create schema auth; grant usage on schema auth to authenticated;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create type public.user_role as enum('student','parent','teacher','admin');
create type public.guardian_status as enum('pending','approved','revoked');
create table auth.users(id uuid primary key,email_confirmed_at timestamptz,is_anonymous boolean default false,raw_app_meta_data jsonb default '{}');
create table public.profiles(id uuid primary key,role public.user_role,status text,year_level text);
create table public.guardian_links(parent_id uuid,student_id uuid,status public.guardian_status,created_at timestamptz default now(),primary key(parent_id,student_id));
create table public.guardian_invites(id uuid primary key default gen_random_uuid(),student_id uuid,code text,expires_at timestamptz,claimed_at timestamptz);
create table public.family_homework(id uuid primary key default gen_random_uuid(),parent_id uuid,student_id uuid,title text,instructions text,year_level text,subject text,topic_ids text[],questions jsonb,due_at timestamptz,allow_late boolean);
create table public.family_homework_keys(homework_id uuid,answer_key jsonb);
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin'))) and (p.role <> 'teacher'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) $function$;
alter table public.guardian_links enable row level security;
grant select on public.guardian_links to authenticated;
create policy fixture_own on public.guardian_links for select to authenticated using(parent_id=auth.uid() or student_id=auth.uid());
create policy e11_active_account_required on public.guardian_links as restrictive for all to authenticated using((select public.current_role()) is not null) with check((select public.current_role()) is not null);
insert into public.profiles values
('00000000-0000-0000-0000-000000000001','student','active','4'),
('00000000-0000-0000-0000-000000000002','parent','active',null),
('00000000-0000-0000-0000-000000000003','parent','active',null),
('00000000-0000-0000-0000-000000000004','student','active','4'),
('00000000-0000-0000-0000-000000000005','parent','suspended',null);
insert into auth.users(id,email_confirmed_at) values ('00000000-0000-0000-0000-000000000002',now()),('00000000-0000-0000-0000-000000000003',null),('00000000-0000-0000-0000-000000000005',now());
insert into public.guardian_invites(student_id,code,expires_at) values ('00000000-0000-0000-0000-000000000001','TEST0001',now()+interval '1 hour'),('00000000-0000-0000-0000-000000000004','EXPIRED1',now()-interval '1 hour');
