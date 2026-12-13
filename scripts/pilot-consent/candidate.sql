-- STAGED ONLY: operator console workflow, not a public API. Never apply until owner approves retention, evidence procedure, MFA and recovery.
begin;
create schema if not exists pilot_private;
revoke all on schema pilot_private from public,anon,authenticated;
create table pilot_private.learner_release_control(
 singleton boolean primary key default true check(singleton),
 enabled boolean not null default false,
 policy_version text,
 backup_verified_at timestamptz,
 recovery_verified_at timestamptz,
 retention_approved_at timestamptz,
 max_authorisation_days integer check(max_authorisation_days between 1 and 365)
);
insert into pilot_private.learner_release_control(singleton) values(true);
-- Minimal membership marker survives consent-record retention or accidental removal.
-- Retain it while the corresponding learner account exists.
create table pilot_private.learner_roster(
 student_id uuid primary key references public.profiles(id) on delete cascade
);
alter table pilot_private.learner_roster enable row level security;
revoke all on pilot_private.learner_roster from public,anon,authenticated;
create table pilot_private.learner_authorisation(
 student_id uuid primary key references pilot_private.learner_roster(student_id) on delete cascade,
 guardian_id uuid references public.profiles(id) on delete set null,
 policy_version text not null check(length(policy_version) between 1 and 80),
 evidence_reference text not null check(evidence_reference ~ '^[A-Za-z0-9_-]{8,120}$'),
 verified_at timestamptz not null,
 expires_at timestamptz not null check(expires_at>verified_at),
 retention_review_at timestamptz not null check(retention_review_at>=expires_at),
 withdrawn_at timestamptz
);
alter table pilot_private.learner_release_control enable row level security;
alter table pilot_private.learner_authorisation enable row level security;
revoke all on pilot_private.learner_release_control,pilot_private.learner_authorisation from public,anon,authenticated;
create function pilot_private.activate_learner(student_input uuid,guardian_input uuid,policy_input text,evidence_input text,expires_input timestamptz,review_input timestamptz)
returns void language plpgsql security invoker set search_path='' as $activate$
declare gate pilot_private.learner_release_control%rowtype; t timestamptz:=clock_timestamp();
begin
 if current_user<>'postgres' then raise exception 'Operator console only' using errcode='42501';end if;
 select * into gate from pilot_private.learner_release_control where singleton for share;
 if not found or not gate.enabled or gate.policy_version is null or gate.policy_version is distinct from policy_input or gate.backup_verified_at is null or gate.backup_verified_at>t or gate.recovery_verified_at is null or gate.recovery_verified_at>t or gate.retention_approved_at is null or gate.retention_approved_at>t or gate.max_authorisation_days is null then raise exception 'Pilot release gates incomplete' using errcode='42501';end if;
 if not exists(select 1 from public.profiles p join auth.users u on u.id=p.id join auth.mfa_factors f on f.user_id=p.id join auth.sessions s on s.user_id=p.id where p.role='admin' and p.status='active' and u.raw_app_meta_data->>'role' in ('admin','masteradmin') and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false and f.factor_type='totp' and f.status='verified' and s.aal='aal2' and (s.not_after is null or s.not_after>t)) then raise exception 'Administrator MFA readiness required' using errcode='42501';end if;
 if student_input is null or guardian_input is null or student_input=guardian_input or evidence_input is null or evidence_input !~ '^[A-Za-z0-9_-]{8,120}$' or expires_input is null or expires_input<=t or expires_input>t+make_interval(days=>gate.max_authorisation_days) or review_input is null or review_input<expires_input then raise exception 'Invalid verified authorisation details' using errcode='22023';end if;
 perform 1 from public.profiles p join auth.users u on u.id=p.id where p.id=guardian_input and p.role='parent' and p.status='active' and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false for share of p,u;
 if not found then raise exception 'Verified adult account required' using errcode='42501';end if;
 perform 1 from public.profiles p join auth.users u on u.id=p.id where p.id=student_input and p.role='student' and p.status='pending' and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false for update of p;
 if not found then raise exception 'Pending confirmed learner required' using errcode='42501';end if;
 insert into pilot_private.learner_roster(student_id) values(student_input);
 insert into pilot_private.learner_authorisation(student_id,guardian_id,policy_version,evidence_reference,verified_at,expires_at,retention_review_at) values(student_input,guardian_input,policy_input,evidence_input,t,expires_input,review_input);
 update public.profiles set status='active',updated_at=t where id=student_input;
end $activate$;
create function pilot_private.withdraw_learner(student_input uuid) returns void language plpgsql security invoker set search_path='' as $withdraw$
declare t timestamptz:=clock_timestamp();
begin
 if current_user<>'postgres' then raise exception 'Operator console only' using errcode='42501';end if;
 perform 1 from public.profiles where id=student_input and role='student' for update;
 if not found then raise exception 'Pilot learner unavailable';end if;
 update pilot_private.learner_authorisation set withdrawn_at=coalesce(withdrawn_at,t) where student_id=student_input;
 if not found then raise exception 'Pilot learner unavailable';end if;
 update public.profiles set status='suspended',updated_at=t where id=student_input;
end $withdraw$;
revoke all on function pilot_private.activate_learner(uuid,uuid,text,text,timestamptz,timestamptz),pilot_private.withdraw_learner(uuid) from public,anon,authenticated;
-- Account access is fail-closed for an expired, withdrawn or guardian-less pilot authorisation.
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin'))) and (p.role not in ('teacher'::public.user_role,'parent'::public.user_role) or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) and (p.role<>'student'::public.user_role or not exists(select 1 from pilot_private.learner_roster lr where lr.student_id=p.id) or exists(select 1 from pilot_private.learner_authorisation la join public.profiles g on g.id=la.guardian_id join auth.users gu on gu.id=g.id where la.student_id=p.id and exists(select 1 from auth.users su where su.id=p.id and su.email_confirmed_at is not null and coalesce(su.is_anonymous,false)=false) and exists(select 1 from pilot_private.learner_release_control gate where gate.singleton and gate.enabled and gate.policy_version=la.policy_version) and la.withdrawn_at is null and la.verified_at<=now() and la.expires_at>now() and g.role='parent' and g.status='active' and gu.email_confirmed_at is not null and coalesce(gu.is_anonymous,false)=false)) $function$;
-- Operator-only counts for retention review, not a deletion job or public report.
create function pilot_private.retention_review_summary()
returns table(total_authorisations bigint,withdrawn bigint,expired bigint,review_due bigint,missing_guardian bigint)
language sql stable security invoker set search_path='' as $retention$
 select count(*),count(*) filter(where withdrawn_at is not null),
 count(*) filter(where expires_at<=now()),
 count(*) filter(where retention_review_at<=now()),
 count(*) filter(where guardian_id is null)
 from pilot_private.learner_authorisation;
$retention$;
revoke all on function pilot_private.retention_review_summary() from public,anon,authenticated;
-- Owner reviews due records; no automatic destructive deletion.
commit;
