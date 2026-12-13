-- Run after the previously passing pilot assertions.
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
select public.publish_activity_assignment('10000000-0000-0000-0000-000000000010','20000000-0000-0000-0000-000000000001','Closure test','','practice.html',now()-interval '1 hour',now()+interval '1 day',true,'class','{}');
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.record_assignment_submission('10000000-0000-0000-0000-000000000010');
do $$begin
 begin perform public.close_activity_assignment('10000000-0000-0000-0000-000000000010');raise exception 'Student closure accepted';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000006',false);
do $$begin
 begin perform public.close_activity_assignment('10000000-0000-0000-0000-000000000010');raise exception 'Foreign teacher closure accepted';exception when insufficient_privilege then null;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
do $$declare t timestamptz;begin
 t:=public.close_activity_assignment('10000000-0000-0000-0000-000000000010');
 if t is null or t is distinct from public.close_activity_assignment('10000000-0000-0000-0000-000000000010') then raise exception 'Closure retry not idempotent';end if;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$begin
 begin perform public.record_assignment_submission('10000000-0000-0000-0000-000000000010');raise exception 'Closed assignment accepted new submission';exception when raise_exception then if sqlerrm<>'Assignment is not open' then raise;end if;end;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.record_assignment_submission('10000000-0000-0000-0000-000000000010');
reset role;
do $$begin
 if (select count(*) from public.submissions where assignment_id='10000000-0000-0000-0000-000000000010')<>1 then raise exception 'Existing submission not preserved';end if;
 if not exists(select 1 from public.assignments where id='10000000-0000-0000-0000-000000000010' and status='closed' and audience='class' and teacher_closed_at is not null) then raise exception 'Closure state not preserved';end if;
 if has_function_privilege('anon','public.close_activity_assignment(uuid)','EXECUTE') or has_table_privilege('authenticated','public.assignments','UPDATE') then raise exception 'Unexpected grants';end if;
end$$;
update public.profiles set status='suspended' where id='00000000-0000-0000-0000-000000000003';
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
do $$begin begin perform public.close_activity_assignment('10000000-0000-0000-0000-000000000010');raise exception 'Suspended teacher closure accepted';exception when insufficient_privilege then null;end;end$$;
reset role;
select 'Activity lifecycle: owner-only closure, repeat safety, preserved submissions and denied post-closure writes passed';
