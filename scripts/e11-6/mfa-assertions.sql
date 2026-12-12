set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000008',false);
do $$begin
 perform set_config('request.jwt.claims','{"aal":"aal1","session_id":"80000000-0000-0000-0000-000000000008"}',false);
 if public.current_role() is not null or exists(select 1 from public.profiles) then raise exception 'Password-only admin granted access';end if;
 perform set_config('request.jwt.claims','{"aal":"aal2","session_id":"80000000-0000-0000-0000-000000000099"}',false);
 if public.current_role() is not null then raise exception 'Foreign/missing session accepted';end if;
 perform set_config('request.jwt.claims','{"aal":"aal2","session_id":"80000000-0000-0000-0000-000000000008"}',false);
 if public.current_role() is distinct from 'admin'::public.user_role or (select count(*) from public.submissions)<>2 then raise exception 'Verified admin denied';end if;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
 if public.current_role() is distinct from 'student'::public.user_role or (select count(*) from public.submissions)<>1 then raise exception 'Normal student access altered';end if;
end$$;
reset role;
delete from auth.sessions where id='80000000-0000-0000-0000-000000000008';
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000008',false);
do $$begin if public.current_role() is not null or exists(select 1 from public.profiles) then raise exception 'Revoked admin session accepted';end if;end$$;
reset role;
set role anon;
do $$begin
 begin perform 1 from public.profiles;raise exception 'Anonymous profiles read';exception when insufficient_privilege then null;end;
 begin perform public.is_guardian_of('00000000-0000-0000-0000-000000000001');raise exception 'Anonymous helper execution';exception when insufficient_privilege then null;end;
end$$;
reset role;
select 'E11.6 integrated synthetic isolation assertions passed';
