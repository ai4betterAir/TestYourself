-- Run after E11.2 + E11.3 role/guardian helpers. No production accounts.
set role authenticated;
do $$
declare i int; who uuid; expected int; actual int; t text; ownstudent uuid; otherstudent uuid;
begin
 for i in 1..10 loop
  who:=('00000000-0000-0000-0000-0000000000'||lpad(i::text,2,'0'))::uuid;
  perform set_config('request.jwt.claim.sub',who::text,false);
  -- Expect one own/connected submission, writing piece, class, target, assignment
  -- for student/teacher/approved parent. Admin can see both; pending/revoked/unconfirmed denied.
  expected:=case when i in(1,2,3,4,5) then 1 when i=8 then 2 else 0 end;
  foreach t in array array['submissions','writing_pieces','classes','class_members','assignments','assignment_targets'] loop
    execute format('select count(*) from public.%I',t) into actual;
    if actual<>expected then raise exception 'Role % table % expected % got %',i,t,expected,actual;end if;
  end loop;
  if i in(1,2,3,4,5) then
    ownstudent:=case when i in(2,4) then '00000000-0000-0000-0000-000000000002'::uuid else '00000000-0000-0000-0000-000000000001'::uuid end;
    otherstudent:=case when ownstudent='00000000-0000-0000-0000-000000000001' then '00000000-0000-0000-0000-000000000002'::uuid else '00000000-0000-0000-0000-000000000001'::uuid end;
    if not exists(select 1 from public.profiles where id=ownstudent) or exists(select 1 from public.profiles where id=otherstudent) then raise exception 'Profile scope incorrect for %',i;end if;
    if not exists(select 1 from public.submissions where student_id=ownstudent) or exists(select 1 from public.submissions where student_id=otherstudent) then raise exception 'Submission scope incorrect for %',i;end if;
    if (select count(*) from public.question_attempts)<>1 then raise exception 'Attempt scope incorrect for %',i;end if;
  end if;
  if i in(6,7,9,10) and exists(select 1 from public.question_attempts) then raise exception 'Unauthorized attempt read %',i;end if;
  if i in(1,2,4,5) and (select count(*) from public.family_homework)<>1 then raise exception 'Homework scope incorrect %',i;end if;
  if i in(3,6,7,9,10) and exists(select 1 from public.family_homework) then raise exception 'Unauthorized homework read %',i;end if;
 end loop;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000001',false);
 if public.is_class_student('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002') or public.assignment_is_for_student('20000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002') then raise exception 'Foreign helper ID disclosed';end if;
 begin update public.profiles set role='admin' where id=auth.uid();raise exception 'Role escalation';exception when insufficient_privilege then null;end;
 update public.profiles set full_name='Updated synthetic name' where id=auth.uid();get diagnostics actual=row_count;if actual<>1 then raise exception 'Own profile update denied';end if;
 update public.profiles set full_name='bad' where id='00000000-0000-0000-0000-000000000002';get diagnostics actual=row_count;if actual<>0 then raise exception 'Foreign profile update';end if;
 begin insert into public.question_attempts values(gen_random_uuid(),'30000000-0000-0000-0000-000000000002');raise exception 'Foreign submission attempt insert';exception when insufficient_privilege then null;end;
 begin insert into public.writing_pieces values(gen_random_uuid(),'00000000-0000-0000-0000-000000000002',null);raise exception 'Foreign writing insert';exception when insufficient_privilege then null;end;
 begin perform 1 from public.family_homework_keys;raise exception 'Answer keys readable';exception when insufficient_privilege then null;end;
 begin perform 1 from public.guardian_invites;raise exception 'Invites readable';exception when insufficient_privilege then null;end;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
 begin insert into public.assignment_targets values('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000002');raise exception 'Foreign student target';exception when insufficient_privilege then null;end;
 update public.assignments set status='closed' where id='20000000-0000-0000-0000-000000000002';get diagnostics actual=row_count;if actual<>0 then raise exception 'Foreign assignment update';end if;
end$$;
reset role;
update public.guardian_links set status='revoked' where parent_id='00000000-0000-0000-0000-000000000005';
update public.profiles set status='suspended' where id='00000000-0000-0000-0000-000000000003';
set role authenticated;
do $$begin
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000005',false);
 if exists(select 1 from public.submissions) or exists(select 1 from public.family_homework) then raise exception 'Revocation ineffective';end if;
 perform set_config('request.jwt.claim.sub','00000000-0000-0000-0000-000000000003',false);
 if exists(select 1 from public.profiles) or exists(select 1 from public.classes) or public.is_class_teacher('10000000-0000-0000-0000-000000000001') then raise exception 'Suspension ineffective';end if;
end$$;
reset role;
-- A synthetic verified admin satisfies the strict migration preflight.
insert into auth.mfa_factors values('00000000-0000-0000-0000-000000000008','verified','totp');
insert into auth.sessions values('80000000-0000-0000-0000-000000000008','00000000-0000-0000-0000-000000000008','aal2',now()+interval '1 hour');
