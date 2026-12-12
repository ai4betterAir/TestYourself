-- E11.2 candidate: deny inactive/invalid account roles without widening any existing permission.
-- Test on disposable PostgreSQL and production-equivalent staging before deployment.
begin;
set local lock_timeout='5s';

create policy e11_active_account_required on public.assignment_targets
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.assignments
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.class_members
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.classes
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.family_homework
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.guardian_links
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.profiles
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.question_attempts
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.student_teacher_requests
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.submissions
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create policy e11_active_account_required on public.writing_pieces
  as restrictive for all to authenticated
  using ((select public.current_role()) is not null)
  with check ((select public.current_role()) is not null);

create or replace function public.is_class_teacher(class_uuid uuid)
returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.classes c
    where c.id=class_uuid and c.teacher_id=(select auth.uid())
      and (select public.current_role())='teacher'::public.user_role)
$$;
create or replace function public.teacher_owns_assignment(assignment_uuid uuid)
returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.assignments a
    where a.id=assignment_uuid and a.teacher_id=(select auth.uid())
      and (select public.current_role())='teacher'::public.user_role)
$$;
create or replace function public.is_guardian_of(student_uuid uuid)
returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.guardian_links g
    where g.parent_id=(select auth.uid()) and g.student_id=student_uuid
      and g.status='approved'
      and (select public.current_role())='parent'::public.user_role)
$$;
-- Existing grants are intentionally retained; no new client rights.
commit;
