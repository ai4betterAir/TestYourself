-- Read-only, metadata only; no personal data, credentials or key contents.
select 'public_rls' as check_name,count(*) filter(where relrowsecurity)::text||'/'||count(*)::text as observed
from pg_class where relnamespace='public'::regnamespace and relkind='r'
union all
select 'authenticated_security_definer',count(*)::text from pg_proc where pronamespace='public'::regnamespace and prosecdef and has_function_privilege('authenticated',oid,'EXECUTE')
union all
select 'anonymous_security_definer',count(*)::text from pg_proc where pronamespace='public'::regnamespace and prosecdef and has_function_privilege('anon',oid,'EXECUTE')
union all
select 'public_policy_count',count(*)::text from pg_policies where schemaname='public';
