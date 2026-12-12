-- Synthetic assertions; no production credentials.
-- Candidate replaces existing RPCs in production; fixture grants their intended rights explicitly.
revoke execute on function public.claim_guardian_invite(text),public.respond_guardian_link(uuid,boolean),public.is_guardian_of(uuid),public.current_role() from public,anon;
grant execute on function public.claim_guardian_invite(text),public.respond_guardian_link(uuid,boolean),public.is_guardian_of(uuid),public.current_role() to authenticated;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
do $$ begin
 if public.current_role() is not null then raise exception 'Unconfirmed parent allowed'; end if;
 begin perform public.claim_guardian_invite('TEST0001');raise exception 'Unconfirmed claim allowed';exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$ begin
 if public.claim_guardian_invite('TEST0001') <> '00000000-0000-0000-0000-000000000001'::uuid then raise exception 'Claim failed';end if;
 if public.is_guardian_of('00000000-0000-0000-0000-000000000001') then raise exception 'Claim granted access';end if;
 begin perform public.claim_guardian_invite('TEST0001');raise exception 'Replay allowed';exception when insufficient_privilege then null;end;
 begin perform public.claim_guardian_invite('EXPIRED1');raise exception 'Expired code allowed';exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000004',false);
do $$ begin
 begin perform public.respond_guardian_link('00000000-0000-0000-0000-000000000002',true);raise exception 'Foreign learner approved';exception when insufficient_privilege then null;end;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.respond_guardian_link('00000000-0000-0000-0000-000000000002',true);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$ begin
 if not public.is_guardian_of('00000000-0000-0000-0000-000000000001') then raise exception 'Approved parent denied';end if;
 if public.is_guardian_of('00000000-0000-0000-0000-000000000004') then raise exception 'Unrelated learner exposed';end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
select public.respond_guardian_link('00000000-0000-0000-0000-000000000002',false);
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$ begin if public.is_guardian_of('00000000-0000-0000-0000-000000000001') then raise exception 'Revoked access';end if;end $$;
reset role;
do $$ begin if (select status from public.guardian_links limit 1)<>'revoked' then raise exception 'Revocation not persisted';end if;end $$;
select 'E11.3 synthetic guardian assertions passed' as result;
