-- E11 catalog regression checks: read-only, no learner rows.
with relations as (
  select c.oid,c.relname,c.relrowsecurity from pg_class c
  join pg_namespace n on n.oid=c.relnamespace
  where n.nspname='public' and c.relkind in ('r','p')
), functions as (
  select p.oid,p.proname,p.prosecdef from pg_proc p
  join pg_namespace n on n.oid=p.pronamespace
  where n.nspname='public'
)
select 'all_public_tables_rls' as check_name, count(*) filter(where not relrowsecurity)=0 and count(*)>0 as passed, count(*)::text as observed from relations
union all
select 'no_anonymous_table_privileges', count(*)=0, count(*)::text from relations where has_table_privilege('anon',oid,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE,REFERENCES,TRIGGER')
union all
select 'no_anonymous_definer_execute',count(*)=0,count(*)::text from functions where prosecdef and has_function_privilege('anon',oid,'EXECUTE')
union all
select 'private_keys_and_invites_no_client_read',count(*)=2 and count(*) filter(where has_table_privilege('authenticated',oid,'SELECT') or has_table_privilege('anon',oid,'SELECT'))=0,count(*)::text from relations where relname in ('family_homework_keys','guardian_invites')
union all
select 'profile_privileged_columns_not_client_writable',count(*)=6 and count(*) filter(where has_column_privilege('authenticated',r.oid,a.attnum,'UPDATE'))=0,count(*)::text from relations r join pg_attribute a on a.attrelid=r.oid where r.relname='profiles' and a.attname in ('id','email','role','status','skillup_id','created_at') and not a.attisdropped
union all
select 'authenticated_definer_count_for_review',null::boolean,count(*)::text from functions where prosecdef and has_function_privilege('authenticated',oid,'EXECUTE');
