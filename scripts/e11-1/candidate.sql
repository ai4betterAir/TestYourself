-- E11.1 tested candidate; deployed as migration 20261212113755. Retained for repeatable isolated tests.
-- Preserve existing connections and function signatures. No user records are changed.
begin;
create or replace function public.add_student_to_group_by_identifier(class_input uuid, identifier_input text)
returns uuid language plpgsql security definer set search_path = '' as $function$
declare student_uuid uuid; identifier text := pg_catalog.btrim(identifier_input);
begin
  if public.current_role() is distinct from 'teacher'::public.user_role then
    raise exception 'Sign in with an active teacher account' using errcode='42501';
  end if;
  perform 1 from public.classes
    where id=class_input and teacher_id=auth.uid() and archived_at is null for share;
  if not found then raise exception 'Choose one of your active learning groups' using errcode='42501'; end if;
  if identifier is null or pg_catalog.length(identifier) not between 1 and 254 then
    raise exception 'Enter the email or ID of a connected student' using errcode='22023';
  end if;
  if identifier ~ '^[0-9]{8}$' then identifier := 'SU-' || identifier; end if;

  -- Restrict lookup to already-connected students. Missing and unrelated identifiers
  -- have the same response; a pending or declined request does not confer access.
  select p.id into student_uuid from public.profiles p
  where p.role='student' and p.status='active'
    and (pg_catalog.lower(p.email)=pg_catalog.lower(identifier) or pg_catalog.upper(p.skillup_id)=pg_catalog.upper(identifier))
    and public.is_teacher_of(p.id)
  limit 1 for share of p;
  if student_uuid is null then
    raise exception 'No connected student matches. Ask the learner to invite you or join using your class code.' using errcode='42501';
  end if;
  -- Recheck and lock the specific relationship, so a concurrent removal cannot
  -- silently authorise a new placement. Do not fabricate or overwrite requests.
  perform 1 from public.student_teacher_requests r where r.student_id=student_uuid
    and r.teacher_id=auth.uid() and r.status='accepted' for share;
  if not found then
    perform 1 from public.class_members cm join public.classes c on c.id=cm.class_id
      where cm.student_id=student_uuid and c.teacher_id=auth.uid() for share of cm,c;
    if not found then
      raise exception 'No connected student matches. Ask the learner to invite you or join using your class code.' using errcode='42501';
    end if;
  end if;
  insert into public.class_members(class_id,student_id) values(class_input,student_uuid) on conflict do nothing;
  return student_uuid;
end
$function$;
create or replace function public.add_student_to_class_by_skillup_id(class_uuid uuid, skillup_id_input text)
returns uuid language plpgsql security definer set search_path = '' as $function$
declare identifier text := pg_catalog.upper(pg_catalog.btrim(skillup_id_input));
begin
  if identifier is null or identifier !~ '^(SU-)?[0-9]{8}$' then
    raise exception 'Enter the ID of a connected student' using errcode='22023';
  end if;
  return public.add_student_to_group_by_identifier(class_uuid,identifier);
end
$function$;
revoke execute on function public.add_student_to_group_by_identifier(uuid,text) from public, anon;
revoke execute on function public.add_student_to_class_by_skillup_id(uuid,text) from public, anon;
grant execute on function public.add_student_to_group_by_identifier(uuid,text) to authenticated;
grant execute on function public.add_student_to_class_by_skillup_id(uuid,text) to authenticated;
commit;
