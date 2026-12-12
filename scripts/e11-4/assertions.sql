do $$begin
 if has_function_privilege('authenticated','public.generate_student_skillup_id()','execute') or has_function_privilege('authenticated','public.handle_new_user()','execute') or has_function_privilege('anon','public.create_guardian_invite()','execute') then raise exception 'Unexpected execute grant';end if;
end$$;
insert into auth.users values ('00000000-0000-0000-0000-000000000001','student@example.invalid','{"requested_role":"admin","year_level":"4"}'),('00000000-0000-0000-0000-000000000002','parent@example.invalid','{"requested_role":"parent"}');
do $$begin
 if not exists(select 1 from public.profiles where id='00000000-0000-0000-0000-000000000001' and role='student' and skillup_id ~ '^SU-[0-9]{8}$') then raise exception 'Signup did not safely assign role/ID';end if;
 if not exists(select 1 from public.profiles where id='00000000-0000-0000-0000-000000000002' and role='parent') then raise exception 'Parent signup failed';end if;
end$$;
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$declare a text;b text;begin
 a:=public.create_guardian_invite();b:=public.create_guardian_invite();
 if a !~ '^[0-9A-F]{8}$' or b !~ '^[0-9A-F]{8}$' or a=b then raise exception 'Code generation failed';end if;
end$$;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
do $$begin
 begin perform public.create_guardian_invite();raise exception 'Parent generated student code';exception when raise_exception then if sqlerrm<>'Only student accounts can create a family code' then raise;end if;end;
end$$;
reset role;
do $$begin if (select count(*) from public.guardian_invites where claimed_at is null)<>1 then raise exception 'Prior code not invalidated';end if;end$$;
select 'E11.4 synthetic internal function checks passed';
