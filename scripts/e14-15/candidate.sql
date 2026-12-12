-- E14/E15 candidate only; apply after isolated tests and explicit live preflight.
begin;
set local lock_timeout='5s';
CREATE OR REPLACE FUNCTION public.record_assignment_submission(assignment_uuid uuid, score_input numeric DEFAULT NULL::numeric, max_score_input numeric DEFAULT NULL::numeric)
returns uuid language plpgsql security definer set search_path=''
as $$
declare work public.assignments%rowtype; existing public.submissions%rowtype; submission_uuid uuid;
begin
 if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Only active students may submit work' using errcode='42501';end if;
 if not public.assignment_is_for_student(assignment_uuid) then raise exception 'Assignment unavailable' using errcode='42501';end if;
 select * into work from public.assignments where id=assignment_uuid for share;
 if not found then raise exception 'Assignment unavailable' using errcode='42501';end if;
 -- Lock the exact membership while checking and writing.
 perform 1 from public.class_members cm where cm.class_id=work.class_id and cm.student_id=auth.uid() for share;
 if not found or not public.assignment_is_for_student(assignment_uuid) then raise exception 'Assignment unavailable' using errcode='42501';end if;
 select * into existing from public.submissions where assignment_id=assignment_uuid and student_id=auth.uid() and attempt_no=1 for update;
 if found and existing.submitted_at is not null then return existing.id;end if;
 if score_input is not null or max_score_input is not null then raise exception 'Browser supplied scores are no longer accepted; reload the activity' using errcode='22023';end if;
 if work.status<>'published' or now()<work.opens_at or (work.closes_at is not null and now()>work.closes_at) or (now()>work.due_at and not work.allow_late) then raise exception 'Assignment is not open';end if;
 insert into public.submissions(assignment_id,student_id,attempt_no,status,started_at,submitted_at,score,max_score,updated_at)
 values(assignment_uuid,auth.uid(),1,'submitted',now(),now(),null,null,now())
 on conflict(assignment_id,student_id,attempt_no) do update set status='submitted',submitted_at=now(),updated_at=now()
 where submissions.submitted_at is null and submissions.score is null and submissions.max_score is null
 returning id into submission_uuid;
 if submission_uuid is null then
  select id into submission_uuid from public.submissions where assignment_id=assignment_uuid and student_id=auth.uid() and attempt_no=1 and submitted_at is not null;
 end if;
 if submission_uuid is null then raise exception 'Completion could not be confirmed';end if;
 return submission_uuid;
end $$;
revoke execute on function public.record_assignment_submission(uuid,numeric,numeric) from public,anon;
grant execute on function public.record_assignment_submission(uuid,numeric,numeric) to authenticated;
CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  requested text;
  safe_role public.user_role;
  learner_id text;
begin
  requested := coalesce(new.raw_user_meta_data->>'requested_role','student');
  safe_role := case
    when requested in ('student','teacher','parent') then requested::public.user_role
    else 'student'::public.user_role
  end;
  learner_id := case
    when safe_role = 'student' then public.generate_student_skillup_id()
    else null
  end;

  insert into public.profiles(
    id,email,full_name,role,status,year_level,skillup_id
  )
  values(
    new.id,
    coalesce(new.email,''),
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'),''),'SkillUP learner'),80),
    safe_role,
    case when safe_role='student' then 'pending'::public.profile_status else 'active'::public.profile_status end,
    case
      when safe_role='student'
       and coalesce(new.raw_user_meta_data->>'year_level','') in ('K','1','2','3','4','5','6')
      then new.raw_user_meta_data->>'year_level'
      else null
    end,
    learner_id
  );
  return new;
end
$function$
;
revoke execute on function public.handle_new_user() from public,anon,authenticated;
-- Existing peer ranking endpoint disabled only upon deployment of this candidate.
revoke execute on function public.get_student_leaderboard(text,text) from public,anon,authenticated;
commit;
