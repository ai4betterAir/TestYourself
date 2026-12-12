-- Exact E11.3 role/guardian helper definitions; other RPCs tested in E11.3 suite.
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin'))) and (p.role not in ('teacher'::public.user_role,'parent'::public.user_role) or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) $function$;
create or replace function public.is_guardian_of(student_uuid uuid)
returns boolean language sql stable security definer set search_path='' as $$
select exists(select 1 from public.guardian_links g
 where g.parent_id=auth.uid() and g.student_id=student_uuid and g.status='approved'
 and public.current_role()='parent'::public.user_role)
$$;
