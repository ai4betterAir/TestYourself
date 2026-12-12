-- Run after fixture and candidate, on a disposable database only.
do $$ begin
  if has_function_privilege('anon','public.add_student_to_group_by_identifier(uuid,text)','execute') or has_function_privilege('anon','public.add_student_to_class_by_skillup_id(uuid,text)','execute') then raise exception 'Anonymous execute unexpectedly allowed'; end if;
end $$;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$
declare target uuid:='10000000-0000-0000-0000-000000000001'; ident text; msg text; expected text := 'No connected student matches. Ask the learner to invite you or join using your class code.';
begin
  foreach ident in array array['pending@example.invalid','unrelated@example.invalid','declined@example.invalid','inactive@example.invalid','absent@example.invalid','SU-00000013','00000012'] loop
    begin
      perform public.add_student_to_group_by_identifier(target,ident);
      raise exception 'Unexpected enrolment for synthetic case %',ident;
    exception when insufficient_privilege then
      get stacked diagnostics msg=message_text;
      if msg<>expected then raise exception 'Unexpected denial message: %',msg; end if;
    end;
  end loop;
  begin perform public.add_student_to_class_by_skillup_id(target,'SU-00000013'); raise exception 'Legacy RPC bypass'; exception when insufficient_privilege then null; end;
  begin perform public.add_student_to_group_by_identifier('10000000-0000-0000-0000-000000000002','accepted@example.invalid'); raise exception 'Foreign group bypass'; exception when insufficient_privilege then null; end;
  begin perform public.add_student_to_group_by_identifier('10000000-0000-0000-0000-000000000003','accepted@example.invalid'); raise exception 'Archived group bypass'; exception when insufficient_privilege then null; end;
  if public.add_student_to_group_by_identifier(target,'ACCEPTED@example.invalid') <> '00000000-0000-0000-0000-000000000011'::uuid then raise exception 'Accepted request failed'; end if;
  if public.add_student_to_class_by_skillup_id(target,'00000014') <> '00000000-0000-0000-0000-000000000014'::uuid then raise exception 'Existing membership failed'; end if;
  perform public.add_student_to_group_by_identifier(target,'SU-00000011');
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
do $$ begin
  begin perform public.add_student_to_group_by_identifier('10000000-0000-0000-0000-000000000001','accepted@example.invalid'); raise exception 'Suspended teacher bypass'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000011',false);
do $$ begin
  begin perform public.add_student_to_group_by_identifier('10000000-0000-0000-0000-000000000001','member@example.invalid'); raise exception 'Student bypass'; exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$ begin
  begin perform public.add_student_to_group_by_identifier('10000000-0000-0000-0000-000000000002','accepted@example.invalid'); raise exception 'Teacher B bypass'; exception when insufficient_privilege then null; end;
end $$;
reset role;
do $$ begin
  if (select count(*) from public.class_members)<>3 then raise exception 'Unexpected membership mutation'; end if;
  if (select count(*) from public.student_teacher_requests)<>4 then raise exception 'Unexpected request mutation'; end if;
  if not exists(select 1 from public.student_teacher_requests where student_id='00000000-0000-0000-0000-000000000012' and status='pending') or not exists(select 1 from public.student_teacher_requests where student_id='00000000-0000-0000-0000-000000000015' and status='declined') then raise exception 'Request status overwritten'; end if;
end $$;
select 'E11.1 synthetic enrolment SQL assertions passed' as result;
