-- Exercise actual restrictive policies and helper SQL in a disposable database.
-- Deliberately broad fixture ownership grants make denial depend on the new policy.
do $$ begin
  if (select count(*) from pg_policies where schemaname='public' and policyname='e11_active_account_required' and permissive='RESTRICTIVE')<>11 then raise exception 'Missing restrictive policy'; end if;
  if exists(select 1 from pg_policies where schemaname='public' and tablename in ('guardian_invites','family_homework_keys')) then raise exception 'Private-table policy added'; end if;
end $$;
set role authenticated;
do $$
declare t text; n integer; caller uuid; i integer;
begin
  for i in 1..7 loop
    caller:=('00000000-0000-0000-0000-00000000000'||i)::uuid;
    perform set_config('request.jwt.claim.sub',caller::text,false);
    foreach t in array array['assignment_targets','assignments','class_members','classes','family_homework','guardian_links','profiles','question_attempts','student_teacher_requests','submissions','writing_pieces'] loop
      execute format('select count(*) from public.%I',t) into n;
      if n<>(case when i<=4 then 1 else 0 end) then raise exception 'Unexpected read % for fixture %: %',t,i,n; end if;
      if i>=5 then
        execute format('update public.%I set note=''bad'' where owner_id=$1',t) using caller;
        get diagnostics n=row_count;
        if n<>0 then raise exception 'Inactive update %',t; end if;
        execute format('delete from public.%I where owner_id=$1',t) using caller;
        get diagnostics n=row_count;
        if n<>0 then raise exception 'Inactive delete %',t; end if;
        if t<>'profiles' then
          begin
            execute format('insert into public.%I(id,owner_id,note) values ($1,$2,''bad'')',t) using gen_random_uuid(),caller;
            raise exception 'Inactive insert %',t;
          exception when insufficient_privilege then null; end;
        end if;
      end if;
    end loop;
  end loop;
  perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000002',false);
  if not public.is_class_teacher('00000000-0000-0000-0000-000000000002') or not public.teacher_owns_assignment('00000000-0000-0000-0000-000000000002') then raise exception 'Active teacher denied'; end if;
  if public.is_class_teacher('00000000-0000-0000-0000-000000000003') or public.teacher_owns_assignment('00000000-0000-0000-0000-000000000003') then raise exception 'Foreign owner allowed'; end if;
  perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
  if not public.is_guardian_of('00000000-0000-0000-0000-000000000001') then raise exception 'Active guardian denied'; end if;
  if public.is_class_teacher('00000000-0000-0000-0000-000000000003') then raise exception 'Parent treated as teacher'; end if;
  perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
  update public.writing_pieces set note='updated' where owner_id=auth.uid();
  get diagnostics n=row_count; if n<>1 then raise exception 'Active update denied'; end if;
  insert into public.writing_pieces(id,owner_id,note) values('20000000-0000-0000-0000-000000000001',auth.uid(),'new');
  delete from public.writing_pieces where id='20000000-0000-0000-0000-000000000001';
  get diagnostics n=row_count; if n<>1 then raise exception 'Active delete denied'; end if;
end $$;
-- Retain the same JWT subject, suspend from privileged administrative connection,
-- then replay as authenticated. The database must consult the current profile.
reset role;
update public.profiles set status='suspended' where id in ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000004');
set role authenticated;
do $$
declare t text; n integer; i integer; caller uuid;
begin
  for i in 1..4 loop
    caller:=('00000000-0000-0000-0000-00000000000'||i)::uuid;
    perform set_config('request.jwt.claim.sub',caller::text,false);
    if public.current_role() is not null then raise exception 'Suspended role still active'; end if;
    foreach t in array array['assignment_targets','assignments','class_members','classes','family_homework','guardian_links','profiles','question_attempts','student_teacher_requests','submissions','writing_pieces'] loop
      execute format('select count(*) from public.%I',t) into n;
      if n<>0 then raise exception 'Suspended read %',t; end if;
      execute format('update public.%I set note=''bad'' where owner_id=$1',t) using caller;
      get diagnostics n=row_count; if n<>0 then raise exception 'Suspended update %',t; end if;
    end loop;
    if public.is_class_teacher(caller) or public.teacher_owns_assignment(caller) or public.is_guardian_of('00000000-0000-0000-0000-000000000001') then raise exception 'Suspended relationship helper allowed'; end if;
  end loop;
  perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000099',false);
  if public.current_role() is not null or exists(select 1 from public.profiles) then raise exception 'Missing profile allowed'; end if;
end $$;
reset role;
update public.profiles set status='active' where id='00000000-0000-0000-0000-000000000001';
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
do $$ begin if (select count(*) from public.writing_pieces)<>1 then raise exception 'Reactivated account denied'; end if; end $$;
reset role;
select 'E11.2 synthetic inactive-account assertions passed' as result;
