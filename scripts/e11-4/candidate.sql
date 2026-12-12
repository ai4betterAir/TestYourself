-- E11.4 phase A: preserve function bodies and signatures except qualified random-byte lookup.
begin;
set local lock_timeout='5s';
CREATE OR REPLACE FUNCTION public.create_guardian_invite()
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare invite_code text;
begin
  if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Only student accounts can create a family code'; end if;
  update public.guardian_invites set claimed_at=now() where student_id=(select auth.uid()) and claimed_at is null;
  invite_code := upper(substr(encode(extensions.gen_random_bytes(6),'hex'),1,8));
  insert into public.guardian_invites(student_id,code) values((select auth.uid()),invite_code);
  return invite_code;
end $function$;

CREATE OR REPLACE FUNCTION public.generate_student_skillup_id()
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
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
 SET search_path TO ''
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
revoke execute on function public.generate_student_skillup_id(),public.handle_new_user() from public,anon,authenticated;
revoke execute on function public.create_guardian_invite() from public,anon;
-- Existing authenticated grant is retained; no new grant needed on production.
commit;
