create role anon nologin;create role authenticated nologin;create schema auth;
grant usage on schema auth to authenticated;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create type public.user_role as enum('student','parent','teacher','admin');
create type public.profile_status as enum('pending','active','suspended');
create table public.profiles(id uuid primary key,role public.user_role,status public.profile_status,updated_at timestamptz);
create table auth.users(id uuid primary key,email_confirmed_at timestamptz,is_anonymous bool,raw_app_meta_data jsonb);
create table auth.mfa_factors(user_id uuid,status text,factor_type text);
create table auth.sessions(id uuid primary key,user_id uuid,aal text,not_after timestamptz);
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin'))) and (p.role not in ('teacher'::public.user_role,'parent'::public.user_role) or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) $function$
;
revoke execute on function public.current_role() from public,anon;
grant execute on function public.current_role() to authenticated;
insert into public.profiles values
 ('00000000-0000-0000-0000-000000000001','student','pending',now()),('00000000-0000-0000-0000-000000000002','parent','active',now()),('00000000-0000-0000-0000-000000000003','admin','active',now()),('00000000-0000-0000-0000-000000000004','student','active',now()),('00000000-0000-0000-0000-000000000005','student','pending',now());
insert into auth.users select id,now(),false,case when role='admin' then '{"role":"admin"}'::jsonb else '{}'::jsonb end from public.profiles;
