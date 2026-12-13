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
