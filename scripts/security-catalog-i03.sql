-- I03 read-only production regression: no learner rows or credential material.
with rel as (
 select oid,relname,relrowsecurity from pg_class where relnamespace='public'::regnamespace and relkind in ('r','p')
), protected as (
 select relname from rel where relname not in ('family_homework_keys','guardian_invites')
), guards as (
 select tablename from pg_policies where schemaname='public' and policyname='e11_active_account_required' and permissive='RESTRICTIVE' and cmd='ALL' and 'authenticated'=any(roles) and qual is not null and with_check is not null
), f as (
 select oid from pg_proc where pronamespace='public'::regnamespace and prosecdef
)
select 'restrictive_active_account_guards' as check_name,not exists(select relname from protected except select tablename from guards) as passed,(select count(*) from guards)::text as observed
union all select 'no_anonymous_definer_execute',not exists(select 1 from f where has_function_privilege('anon',oid,'EXECUTE')),(select count(*) from f)::text
union all select 'no_anonymous_table_access',not exists(select 1 from rel where has_table_privilege('anon',oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')),(select count(*) from rel)::text
union all select 'no_unprotected_public_tables',not exists(select 1 from rel where not relrowsecurity),(select count(*) from rel)::text
union all select 'cloud_practice_present',null::boolean,(to_regclass('public.student_practice_sessions') is not null)::text
union all select 'trusted_admin_mfa',null::boolean,count(distinct p.id) filter(where exists(select 1 from auth.mfa_factors f where f.user_id=p.id and f.status='verified' and f.factor_type='totp'))::text||'/'||count(distinct p.id)::text from public.profiles p join auth.users u on u.id=p.id where p.role='admin' and p.status='active' and u.raw_app_meta_data->>'role' in ('admin','masteradmin');
