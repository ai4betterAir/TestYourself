do $$begin
 begin perform pilot_private.activate_learner('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','pilot-v1','SYNTHETIC-001',now()+interval '7 days',now()+interval '30 days');raise exception 'Gate bypass';exception when insufficient_privilege then null;end;
 if has_schema_privilege('authenticated','pilot_private','USAGE') or has_function_privilege('authenticated','pilot_private.activate_learner(uuid,uuid,text,text,timestamptz,timestamptz)','EXECUTE') or has_table_privilege('authenticated','pilot_private.learner_authorisation','SELECT,INSERT,UPDATE,DELETE') then raise exception 'Consent ledger exposed';end if;
end$$;
update pilot_private.learner_release_control set enabled=true,policy_version='pilot-v1',backup_verified_at=now(),recovery_verified_at=now(),retention_approved_at=now(),max_authorisation_days=30;
do $$begin begin perform pilot_private.activate_learner('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','pilot-v1','SYNTHETIC-001',now()+interval '7 days',now()+interval '30 days');raise exception 'MFA bypass';exception when insufficient_privilege then null;end;end$$;
insert into auth.mfa_factors values('00000000-0000-0000-0000-000000000003','verified','totp');
insert into auth.sessions values('10000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000003','aal2',now()+interval '1 day');
do $$begin
 begin perform pilot_private.activate_learner('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','wrong-policy','SYNTHETIC-001',now()+interval '7 days',now()+interval '30 days');raise exception 'Wrong policy accepted';exception when insufficient_privilege then null;end;
 begin perform pilot_private.activate_learner('00000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000002','pilot-v1','SYNTHETIC-001',now()+interval '7 days',now()+interval '30 days');raise exception 'Legacy active learner modified';exception when insufficient_privilege then null;end;
end$$;
select pilot_private.activate_learner('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','pilot-v1','SYNTHETIC-001',now()+interval '7 days',now()+interval '30 days');
select pilot_private.activate_learner('00000000-0000-0000-0000-000000000005','00000000-0000-0000-0000-000000000002','pilot-v1','SYNTHETIC-005',now()+interval '7 days',now()+interval '30 days');
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$begin if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Approved learner denied';end if;end$$;
reset role;
-- Missing ledger records must not turn a pilot account into a legacy account.
begin;
delete from pilot_private.learner_authorisation where student_id='00000000-0000-0000-0000-000000000001';
set local role authenticated;
do $missing$begin
 if public.current_role() is not null then raise exception 'Missing authorisation allowed access';end if;
end $missing$;
rollback;
-- Guardian suspension, loss of learner email confirmation and anonymous identity are denied.
begin;
update public.profiles set status='suspended' where id='00000000-0000-0000-0000-000000000002';
set local role authenticated;
do $guardian$begin if public.current_role() is not null then raise exception 'Inactive guardian accepted';end if;end $guardian$;
rollback;
begin;
update auth.users set email_confirmed_at=null where id='00000000-0000-0000-0000-000000000001';
set local role authenticated;
do $email$begin if public.current_role() is not null then raise exception 'Unconfirmed pilot learner allowed';end if;end $email$;
rollback;
begin;
update auth.users set is_anonymous=true where id='00000000-0000-0000-0000-000000000001';
set local role authenticated;
do $anonymous$begin if public.current_role() is not null then raise exception 'Anonymous pilot learner allowed';end if;end $anonymous$;
rollback;
do $private$begin
 if has_table_privilege('authenticated','pilot_private.learner_roster','SELECT,INSERT,UPDATE,DELETE') or has_table_privilege('anon','pilot_private.learner_roster','SELECT,INSERT,UPDATE,DELETE') then raise exception 'Pilot roster exposed';end if;
end $private$;
select 'F06: missing consent, inactive guardian, unconfirmed or anonymous pilot identity denied';
-- Pilot-wide pause and policy version rollover fail closed for pilot participants only.
update pilot_private.learner_release_control set enabled=false;
set role authenticated;
do $pause$begin
 if public.current_role() is not null then raise exception 'Paused pilot access allowed';end if;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000004',false);
 if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Pilot pause affected legacy learner';end if;
end $pause$;
reset role;
update pilot_private.learner_release_control set enabled=true,policy_version='pilot-v2';
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $version$begin if public.current_role() is not null then raise exception 'Outdated policy accepted';end if;end $version$;
reset role;
update pilot_private.learner_release_control set policy_version='pilot-v1';
set role authenticated;
do $resume$begin if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Valid authorisation denied after resume';end if;end $resume$;
reset role;
select pilot_private.withdraw_learner('00000000-0000-0000-0000-000000000001');
update pilot_private.learner_authorisation set verified_at=now()-interval '2 days',expires_at=now()-interval '1 day' where student_id='00000000-0000-0000-0000-000000000005';
set role authenticated;
do $$begin
 if public.current_role() is not null then raise exception 'Withdrawn learner active';end if;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000005',false);
 if public.current_role() is not null then raise exception 'Expired learner active';end if;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000004',false);
 if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Legacy account altered';end if;
end$$;
reset role;
select 'Pilot operator controls: closed default, MFA readiness, policy match, private ledger, activation, withdrawal, expiry and legacy preservation passed';

-- Due-for-review counts must not grant access to any personal records.
update pilot_private.learner_authorisation set retention_review_at=now()-interval '1 hour' where student_id='00000000-0000-0000-0000-000000000005';
do $review$
declare s record;
begin
 select * into s from pilot_private.retention_review_summary();
 if s.total_authorisations<>2 or s.withdrawn<>1 or s.expired<>1 or s.review_due<>1 or s.missing_guardian<>0 then raise exception 'Incorrect retention review counts';end if;
 if has_function_privilege('authenticated','pilot_private.retention_review_summary()','EXECUTE') or has_function_privilege('anon','pilot_private.retention_review_summary()','EXECUTE') then raise exception 'Review report exposed';end if;
 if (select count(*) from pilot_private.learner_authorisation)<>2 then raise exception 'Review unexpectedly removed data';end if;
end $review$;
select 'Pilot-wide pause, policy version rollover, resume and private retention review checks passed';
