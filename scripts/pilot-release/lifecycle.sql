-- Staged narrow assignment closure; preserves audience, recipients, and results.
begin;
set local lock_timeout='5s';
alter table public.assignments add column teacher_closed_at timestamptz;
create function public.close_activity_assignment(assignment_input uuid)
returns timestamptz language plpgsql security definer set search_path=''
as $close$
declare a public.assignments%rowtype; closed_time timestamptz;
begin
 if auth.uid() is null or public.current_role() is distinct from 'teacher'::public.user_role then
   raise exception 'Active teacher required' using errcode='42501';
 end if;
 -- Lock the owned group first, matching the publication lock order.
 perform 1 from public.classes c join public.assignments w on w.class_id=c.id
 where w.id=assignment_input and w.teacher_id=auth.uid() and c.teacher_id=auth.uid() and c.archived_at is null
 for share of c;
 if not found then raise exception 'Assignment unavailable' using errcode='42501';end if;
 select * into a from public.assignments where id=assignment_input and teacher_id=auth.uid() for update;
 if not found or public.current_role() is distinct from 'teacher'::public.user_role then
   raise exception 'Assignment unavailable' using errcode='42501';
 end if;
 if a.status='closed' and a.teacher_closed_at is not null then return a.teacher_closed_at;end if;
 if a.status<>'published' then raise exception 'Only published activity assignments can be closed';end if;
 closed_time:=clock_timestamp();
 update public.assignments set status='closed',teacher_closed_at=closed_time,updated_at=closed_time where id=a.id;
 return closed_time;
end
$close$;
revoke execute on function public.close_activity_assignment(uuid) from public,anon;
grant execute on function public.close_activity_assignment(uuid) to authenticated;
notify pgrst,'reload schema';
commit;
