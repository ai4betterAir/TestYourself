set role authenticated;
do $$declare r jsonb;begin
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
 r:=public.review_family_homework('10000000-0000-0000-0000-000000000001');
 if r->>'score'<>'10' or r->'questions'->0->>'is_correct'<>'true' then raise exception 'Own review failed';end if;
 begin perform public.review_family_homework('10000000-0000-0000-0000-000000000002');raise exception 'Unsubmitted key leaked';exception when insufficient_privilege then null;end;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
 begin perform public.review_family_homework('10000000-0000-0000-0000-000000000001');raise exception 'Other student key leaked';exception when insufficient_privilege then null;end;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
 begin perform public.review_family_homework('10000000-0000-0000-0000-000000000001');raise exception 'Parent RPC not permitted';exception when insufficient_privilege then null;end;
 if has_table_privilege('authenticated','public.family_homework_keys','SELECT') then raise exception 'Key table exposed';end if;
end$$;
reset role;
update public.guardian_links set status='revoked';
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$begin begin perform public.review_family_homework('10000000-0000-0000-0000-000000000001');raise exception 'Revoked family review leaked';exception when insufficient_privilege then null;end;end$$;
reset role;
set role anon;
do $$begin begin perform public.review_family_homework('10000000-0000-0000-0000-000000000001');raise exception 'Anonymous review leaked';exception when insufficient_privilege then null;end;end$$;
reset role;
select 'E12.6 isolated homework review checks passed';

set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$declare r jsonb;begin
 r:=public.review_family_homework('10000000-0000-0000-0000-000000000003');
 if r->>'score'<>'10' or jsonb_array_length(r->'questions')<>10 then raise exception 'Teacher homework review failed';end if;
end$$;
reset role;
update public.family_homework set score=9 where id='10000000-0000-0000-0000-000000000003';
set role authenticated;
do $$begin
 begin perform public.review_family_homework('10000000-0000-0000-0000-000000000003');raise exception 'Corrupt mark accepted';exception when raise_exception then if sqlerrm<>'Saved review unavailable' then raise;end if;end;
end$$;
reset role;
update public.family_homework set score=10 where id='10000000-0000-0000-0000-000000000003';
update public.profiles set status='suspended' where id='00000000-0000-0000-0000-000000000001';
set role authenticated;
do $$begin begin perform public.review_family_homework('10000000-0000-0000-0000-000000000003');raise exception 'Suspended review leaked';exception when insufficient_privilege then null;end;end$$;
reset role;
update public.profiles set status='active' where id='00000000-0000-0000-0000-000000000001';
delete from public.class_members where student_id='00000000-0000-0000-0000-000000000001';
set role authenticated;
do $$begin begin perform public.review_family_homework('10000000-0000-0000-0000-000000000003');raise exception 'Former class member review leaked';exception when insufficient_privilege then null;end;end$$;
reset role;
select 'Extended homework review: teacher assignment, suspended learner, corrupt score and removed membership checks passed';
