-- E11.5 STRICT enforcement candidate. DO NOT apply before E11.2/E11.3 production enforcement,
-- verified administrator TOTP enrollment, tested AAL2 login and owner recovery procedure.
begin;
set local lock_timeout='5s';
do $$begin
 if (select count(*) from pg_policies where schemaname='public' and policyname='e11_active_account_required' and permissive='RESTRICTIVE')<>11 then raise exception 'E11.2 prerequisite missing';end if;
 if not exists(select 1 from public.profiles p join auth.users u on u.id=p.id join auth.mfa_factors f on f.user_id=p.id where p.role='admin' and p.status='active' and u.raw_app_meta_data->>'role' in ('admin','masteradmin') and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false and f.status='verified' and f.factor_type='totp') then raise exception 'No verified active administrator authenticator; refusing lockout';end if;
end$$;
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or ((select auth.jwt()->>'aal')='aal2' and exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin') and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false) and exists (select 1 from auth.mfa_factors f where f.user_id=p.id and f.status='verified' and f.factor_type='totp') and exists (select 1 from auth.sessions s where s.user_id=p.id and s.id::text=(select auth.jwt()->>'session_id') and s.aal='aal2' and (s.not_after is null or s.not_after>now())))) and (p.role not in ('teacher'::public.user_role,'parent'::public.user_role) or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) $function$;
commit;
