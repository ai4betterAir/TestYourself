create role anon nologin; create role authenticated nologin;
create schema auth; create schema extensions;
create extension pgcrypto with schema extensions;
grant usage on schema auth to authenticated;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create type public.user_role as enum('student','parent','teacher','admin');
create type public.profile_status as enum('active','suspended');
create table public.profiles(id uuid primary key,email text,full_name text,role public.user_role,status public.profile_status,year_level text,skillup_id text unique);
create table auth.users(id uuid primary key,email text,raw_user_meta_data jsonb);
create table public.guardian_invites(id uuid primary key default gen_random_uuid(),student_id uuid,code text unique,claimed_at timestamptz);
create function public.current_role() returns public.user_role language sql stable security definer set search_path='' as $$select role from public.profiles where id=auth.uid() and status='active'$$;
CREATE OR REPLACE FUNCTION public.create_guardian_invite()
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare invite_code text;
begin
  if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Only student accounts can create a family code'; end if;
  update public.guardian_invites set claimed_at=now() where student_id=(select auth.uid()) and claimed_at is null;
  invite_code := upper(substr(encode(gen_random_bytes(6),'hex'),1,8));
  insert into public.guardian_invites(student_id,code) values((select auth.uid()),invite_code);
  return invite_code;
end $function$;
CREATE OR REPLACE FUNCTION public.generate_student_skillup_id()
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  candidate text;
begin
  loop
    candidate := 'SU-' || lpad((floor(random() * 100000000))::bigint::text, 8, '0');
    exit when not exists (
      select 1 from public.profiles where skillup_id = candidate
    );
  end loop;
  return candidate;
end
$function$;
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  requested text;
  safe_role public.user_role;
  learner_id text;
begin
  requested := coalesce(new.raw_user_meta_data->>'requested_role','student');
  safe_role := case
    when requested in ('student','teacher','parent') then requested::public.user_role
    else 'student'::public.user_role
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
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''),'SkillUP learner'),80),
    safe_role,
    'active'::public.profile_status,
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
$function$;
grant execute on function public.create_guardian_invite() to authenticated;
create trigger fixture_signup after insert on auth.users for each row execute function public.handle_new_user();
