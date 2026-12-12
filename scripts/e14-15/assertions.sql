create trigger signup after insert on auth.users for each row execute function public.handle_new_user();
insert into auth.users values('00000000-0000-0000-0000-000000000004','synthetic@example.invalid','{"requested_role":"student","year_level":"4","status":"active"}'),('00000000-0000-0000-0000-000000000005','synthetic2@example.invalid','{"requested_role":"admin","status":"active"}'),('00000000-0000-0000-0000-000000000006','synthetic3@example.invalid','{"requested_role":"parent"}');
do $$begin
 if (select count(*) from public.profiles where id in ('00000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000005') and role='student' and status='pending')<>2 then raise exception 'New learners not held pending';end if;
 if (select status from public.profiles where id='00000000-0000-0000-0000-000000000006')<>'active' then raise exception 'Adult signup changed';end if;
 if has_function_privilege('authenticated','public.get_student_leaderboard(text,text)','EXECUTE') or has_function_privilege('anon','public.record_assignment_submission(uuid,numeric,numeric)','EXECUTE') then raise exception 'Unexpected grant';end if;
end$$;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$declare x uuid;y uuid;begin
 begin perform public.record_assignment_submission('10000000-0000-0000-0000-000000000001',100,100);raise exception 'Tampered score accepted';exception when invalid_parameter_value then null;end;
 x:=public.record_assignment_submission('10000000-0000-0000-0000-000000000001');y:=public.record_assignment_submission('10000000-0000-0000-0000-000000000001');if x is null or x<>y then raise exception 'Retry not idempotent';end if;
 perform public.record_assignment_submission('10000000-0000-0000-0000-000000000004',99,100);
 begin perform public.record_assignment_submission('10000000-0000-0000-0000-000000000002');raise exception 'Future accepted';exception when raise_exception then if sqlerrm='Future accepted' then raise;end if;end;
 begin perform public.record_assignment_submission('10000000-0000-0000-0000-000000000003');raise exception 'Late accepted';exception when raise_exception then if sqlerrm='Late accepted' then raise;end if;end;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
 begin perform public.record_assignment_submission('10000000-0000-0000-0000-000000000001');raise exception 'Foreign assignment accepted';exception when insufficient_privilege then null;end;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000004',false);
 begin perform public.record_assignment_submission('10000000-0000-0000-0000-000000000001');raise exception 'Pending account accepted';exception when insufficient_privilege then null;end;
end$$;
reset role;
do $$begin
 if (select count(*) from public.submissions where assignment_id='10000000-0000-0000-0000-000000000001' and score is null and max_score is null and submitted_at is not null)<>1 then raise exception 'Unexpected new score';end if;
 if (select score from public.submissions where assignment_id='10000000-0000-0000-0000-000000000004')<>7 then raise exception 'Historic score changed';end if;
end$$;
select 'E14/E15 synthetic integrity and pending signup tests passed';
