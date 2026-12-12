-- E11.3 candidate. Deploy only AFTER E11.2 and successful isolated checks.
begin;
set local lock_timeout='5s';
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin'))) and (p.role not in ('teacher'::public.user_role,'parent'::public.user_role) or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) $function$;
create or replace function public.is_guardian_of(student_uuid uuid)
returns boolean language sql stable security definer set search_path='' as $$
select exists(select 1 from public.guardian_links g
 where g.parent_id=auth.uid() and g.student_id=student_uuid and g.status='approved'
 and public.current_role()='parent'::public.user_role)
$$;
create or replace function public.claim_guardian_invite(code_input text)
returns uuid language plpgsql security definer set search_path='' as $$
declare invite public.guardian_invites%rowtype;
begin
 if public.current_role() is distinct from 'parent'::public.user_role then raise exception 'Sign in with a confirmed active parent account' using errcode='42501'; end if;
 select * into invite from public.guardian_invites i where i.code=pg_catalog.upper(pg_catalog.btrim(code_input)) and i.claimed_at is null and i.expires_at>now() for update;
 if not found then raise exception 'Family code is invalid or has expired' using errcode='42501'; end if;
 perform 1 from public.profiles where id=invite.student_id and role='student' and status='active' for share;
 if not found then raise exception 'Family code is invalid or has expired' using errcode='42501'; end if;
 insert into public.guardian_links(parent_id,student_id,status) values(auth.uid(),invite.student_id,'pending')
 on conflict(parent_id,student_id) do update set status=case when public.guardian_links.status='approved' then 'approved'::public.guardian_status else 'pending'::public.guardian_status end,created_at=now();
 update public.guardian_invites set claimed_at=now() where id=invite.id;
 return invite.student_id;
end
$$;
create or replace function public.respond_guardian_link(parent_uuid_input uuid,approve_input boolean)
returns boolean language plpgsql security definer set search_path='' as $$
begin
 if public.current_role() is distinct from 'student'::public.user_role or approve_input is null then raise exception 'An active student and explicit decision are required' using errcode='42501'; end if;
 if approve_input then
   perform 1 from public.profiles p join auth.users u on u.id=p.id
   where p.id=parent_uuid_input and p.role='parent' and p.status='active' and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false for share of p,u;
   if not found then raise exception 'Parent account is unavailable' using errcode='42501'; end if;
 end if;
 update public.guardian_links set status=case when approve_input then 'approved'::public.guardian_status else 'revoked'::public.guardian_status end
 where student_id=auth.uid() and parent_id=parent_uuid_input
 and (status='pending' or (not approve_input and status='approved'));
 if not found then raise exception 'Family connection is unavailable' using errcode='42501'; end if;
 return true;
end
$$;
CREATE OR REPLACE FUNCTION public.create_family_homework(child_input uuid, year_input text, subject_input text, topics_input text[], title_input text, instructions_input text, due_input timestamp with time zone, allow_late_input boolean, questions_input jsonb)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare child_year text; homework_uuid uuid; q jsonb; clean jsonb := '[]'::jsonb; keys jsonb := '[]'::jsonb; answer_index integer;
begin
  if public.current_role() is distinct from 'parent'::public.user_role then raise exception 'Only active guardians can assign family homework'; end if;
  perform 1 from public.guardian_links where parent_id=auth.uid() and student_id=child_input and status='approved' and public.is_guardian_of(child_input) for share;
  if not found then raise exception 'An approved family connection is required'; end if;
  select year_level into child_year from public.profiles where id=child_input and role='student' and status='active' for share;
  if child_year is null or year_input is distinct from child_year then raise exception 'The child needs a current school year in their profile. Refresh and try again.'; end if;
  if subject_input is null or subject_input not in ('Maths','English','Science') then raise exception 'Choose a supported subject'; end if;
  if title_input is null or char_length(trim(title_input)) not between 1 and 120 then raise exception 'Enter a title of 1 to 120 characters'; end if;
  if char_length(coalesce(instructions_input,''))>1000 then raise exception 'Instructions are too long'; end if;
  if due_input is null or due_input<=now() then raise exception 'Choose a future due date'; end if;
  if jsonb_typeof(questions_input) is distinct from 'array' then raise exception 'Questions must be an array'; end if;
  if jsonb_array_length(questions_input) not in (10,20) then raise exception 'Choose 10 or 20 questions'; end if;
  if topics_input is null or cardinality(topics_input) not between 1 and jsonb_array_length(questions_input)
    or exists(select 1 from unnest(topics_input) t where t is null or char_length(t) not between 1 and 160)
    then raise exception 'Choose between one topic and the question count'; end if;
  for q in select value from jsonb_array_elements(questions_input) loop
    if jsonb_typeof(q->'text') is distinct from 'string' or char_length(q->>'text') not between 1 and 4000 then raise exception 'Invalid question text'; end if;
    if jsonb_typeof(q->'choices') is distinct from 'array' then raise exception 'Invalid answer choices'; end if;
    if jsonb_array_length(q->'choices') not between 2 and 8
      or exists(select 1 from jsonb_array_elements(q->'choices') c where jsonb_typeof(c) is distinct from 'string' or char_length(c#>>'{}') not between 1 and 1000)
      then raise exception 'Invalid answer choices'; end if;
    if jsonb_typeof(q->'answer') is distinct from 'number' or (q->>'answer') !~ '^[0-7]$' then raise exception 'Invalid answer key'; end if;
    answer_index := (q->>'answer')::integer;
    if answer_index>=jsonb_array_length(q->'choices') then raise exception 'Answer is outside the choices'; end if;
    if q->>'topic' is null or not ((q->>'topic')=any(topics_input)) then raise exception 'Question topic is not selected'; end if;
    if char_length(coalesce(q->>'passage',''))>12000 or char_length(coalesce(q->>'hint',''))>4000 then raise exception 'Question context is too long'; end if;
    clean := clean || jsonb_build_array(jsonb_build_object('text',q->>'text','choices',q->'choices','topic',q->>'topic','passage',coalesce(q->>'passage',''),'hint',coalesce(q->>'hint','')));
    keys := keys || jsonb_build_array(answer_index);
  end loop;
  if exists(select 1 from unnest(topics_input) t where not exists(select 1 from jsonb_array_elements(clean) c where c->>'topic'=t)) then raise exception 'Every selected topic must have a question'; end if;
  insert into public.family_homework(parent_id,student_id,title,instructions,year_level,subject,topic_ids,questions,due_at,allow_late)
    values(auth.uid(),child_input,trim(title_input),coalesce(instructions_input,''),child_year,subject_input,topics_input,clean,due_input,coalesce(allow_late_input,true)) returning id into homework_uuid;
  insert into public.family_homework_keys(homework_id,answer_key) values(homework_uuid,keys);
  return homework_uuid;
end $function$;
-- Existing E11.2 restrictive policies use current_role(), so confirmed parent identity
-- also gates the parent-owned homework SELECT branch and all other direct table access.
commit;
