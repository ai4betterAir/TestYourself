-- Synthetic CI database only. Live policy and helper expressions captured 2026-12-12.
-- Minimal relation shapes, not a production schema backup.
create role anon nologin; create role authenticated nologin;
create schema auth; grant usage on schema auth to authenticated;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create function auth.jwt() returns jsonb language sql stable as $$select coalesce(nullif(current_setting('request.jwt.claims',true),''),'{}')::jsonb$$;
create type public.user_role as enum('student','parent','teacher','admin');
create type public.guardian_status as enum('pending','approved','revoked');
create table auth.users(id uuid primary key,email_confirmed_at timestamptz,is_anonymous boolean default false,raw_app_meta_data jsonb default '{}');
create table auth.mfa_factors(user_id uuid,status text,factor_type text);
create table auth.sessions(id uuid primary key,user_id uuid,aal text,not_after timestamptz);
create table public.profiles(id uuid primary key,role public.user_role,status text,full_name text,year_level text,updated_at timestamptz);
create table public.classes(id uuid primary key,teacher_id uuid,archived_at timestamptz);
create table public.class_members(class_id uuid,student_id uuid,primary key(class_id,student_id));
create table public.assignments(id uuid primary key,class_id uuid,teacher_id uuid,status text);
create table public.assignment_targets(assignment_id uuid,student_id uuid,primary key(assignment_id,student_id));
create table public.guardian_links(parent_id uuid,student_id uuid,status public.guardian_status,primary key(parent_id,student_id));
create table public.student_teacher_requests(student_id uuid,teacher_id uuid,status text,primary key(student_id,teacher_id));
create table public.submissions(id uuid primary key,student_id uuid,assignment_id uuid);
create table public.question_attempts(id uuid primary key,submission_id uuid);
create table public.writing_pieces(id uuid primary key,student_id uuid,assignment_id uuid);
create table public.family_homework(id uuid primary key,parent_id uuid,student_id uuid,teacher_id uuid,class_id uuid);
create table public.guardian_invites(id uuid primary key);
create table public.family_homework_keys(id uuid primary key);
-- Order PL/pgSQL-independent helpers before SQL functions that reference them.
CREATE OR REPLACE FUNCTION public."current_role"()
 RETURNS user_role
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select p.role from public.profiles p where p.id=(select auth.uid()) and p.status='active' and (p.role <> 'admin'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.raw_app_meta_data->>'role' in ('admin','masteradmin'))) and (p.role <> 'teacher'::public.user_role or exists (select 1 from auth.users u where u.id=p.id and u.email_confirmed_at is not null and coalesce(u.is_anonymous,false)=false)) $function$;
CREATE OR REPLACE FUNCTION public.is_class_teacher(class_uuid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ select exists(select 1 from public.classes where id=class_uuid and teacher_id=(select auth.uid())) $function$;
CREATE OR REPLACE FUNCTION public.is_guardian_of(student_uuid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ select exists(select 1 from public.guardian_links where parent_id=(select auth.uid()) and student_id=student_uuid and status='approved') $function$;
CREATE OR REPLACE FUNCTION public.is_teacher_of(student_uuid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ select public.current_role()='teacher' and (
  exists(select 1 from public.class_members cm join public.classes c on c.id=cm.class_id where cm.student_id=student_uuid and c.teacher_id=auth.uid())
  or exists(select 1 from public.student_teacher_requests r where r.student_id=student_uuid and r.teacher_id=auth.uid() and r.status='accepted')
) $function$;
CREATE OR REPLACE FUNCTION public.teacher_owns_assignment(assignment_uuid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$ select exists(select 1 from public.assignments where id=assignment_uuid and teacher_id=(select auth.uid())) $function$;
CREATE OR REPLACE FUNCTION public.is_class_student(class_uuid uuid, student_uuid uuid DEFAULT auth.uid())
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select exists(select 1 from public.class_members cm where cm.class_id=class_uuid and cm.student_id=student_uuid and auth.uid() is not null and ( (student_uuid=auth.uid() and public.current_role()='student') or (public.current_role()='parent' and public.is_guardian_of(student_uuid)) or (public.current_role()='teacher' and public.is_class_teacher(class_uuid)) or public.current_role()='admin'));
$function$;
CREATE OR REPLACE FUNCTION public.assignment_is_for_student(assignment_uuid uuid, student_uuid uuid DEFAULT auth.uid())
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select exists(select 1 from public.assignments a where a.id=assignment_uuid and a.status in ('published','closed') and auth.uid() is not null and ((student_uuid=auth.uid() and public.current_role()='student') or (public.current_role()='parent' and public.is_guardian_of(student_uuid)) or (public.current_role()='teacher' and public.is_class_teacher(a.class_id)) or public.current_role()='admin') and exists(select 1 from public.class_members cm where cm.class_id=a.class_id and cm.student_id=student_uuid) and (not exists(select 1 from public.assignment_targets t where t.assignment_id=a.id) or exists(select 1 from public.assignment_targets t where t.assignment_id=a.id and t.student_id=student_uuid)));
$function$;
revoke execute on function public.assignment_is_for_student(uuid,uuid) from public,anon;
grant execute on function public.assignment_is_for_student(uuid,uuid) to authenticated;
revoke execute on function public.current_role() from public,anon;
grant execute on function public.current_role() to authenticated;
revoke execute on function public.is_class_student(uuid,uuid) from public,anon;
grant execute on function public.is_class_student(uuid,uuid) to authenticated;
revoke execute on function public.is_class_teacher(uuid) from public,anon;
grant execute on function public.is_class_teacher(uuid) to authenticated;
revoke execute on function public.is_guardian_of(uuid) from public,anon;
grant execute on function public.is_guardian_of(uuid) to authenticated;
revoke execute on function public.is_teacher_of(uuid) from public,anon;
grant execute on function public.is_teacher_of(uuid) to authenticated;
revoke execute on function public.teacher_owns_assignment(uuid) from public,anon;
grant execute on function public.teacher_owns_assignment(uuid) to authenticated;
alter table public.assignment_targets enable row level security;
grant select on public.assignment_targets to authenticated;
grant insert on public.assignment_targets to authenticated;
grant delete on public.assignment_targets to authenticated;
alter table public.assignments enable row level security;
grant select on public.assignments to authenticated;
grant insert on public.assignments to authenticated;
grant update on public.assignments to authenticated;
grant delete on public.assignments to authenticated;
alter table public.class_members enable row level security;
grant select on public.class_members to authenticated;
alter table public.classes enable row level security;
grant select on public.classes to authenticated;
grant insert on public.classes to authenticated;
grant update on public.classes to authenticated;
grant delete on public.classes to authenticated;
alter table public.family_homework enable row level security;
grant select on public.family_homework to authenticated;
alter table public.family_homework_keys enable row level security;

alter table public.guardian_invites enable row level security;

alter table public.guardian_links enable row level security;
grant select on public.guardian_links to authenticated;
alter table public.profiles enable row level security;
grant select on public.profiles to authenticated;
alter table public.question_attempts enable row level security;
grant select on public.question_attempts to authenticated;
grant insert on public.question_attempts to authenticated;
alter table public.student_teacher_requests enable row level security;
grant select on public.student_teacher_requests to authenticated;
alter table public.submissions enable row level security;
grant select on public.submissions to authenticated;
alter table public.writing_pieces enable row level security;
grant select on public.writing_pieces to authenticated;
grant insert on public.writing_pieces to authenticated;
grant update on public.writing_pieces to authenticated;
grant delete on public.writing_pieces to authenticated;
grant update(full_name,year_level,updated_at) on public.profiles to authenticated;
create policy "targets_delete_teacher" on public.assignment_targets as permissive for delete to authenticated using (teacher_owns_assignment(assignment_id));
create policy "targets_insert_teacher" on public.assignment_targets as permissive for insert to authenticated with check ((teacher_owns_assignment(assignment_id) AND is_teacher_of(student_id)));
create policy "targets_select" on public.assignment_targets as permissive for select to authenticated using ((teacher_owns_assignment(assignment_id) OR (student_id = ( SELECT auth.uid() AS uid)) OR is_guardian_of(student_id) OR ("current_role"() = 'admin'::user_role)));
create policy "assignments_delete_teacher" on public.assignments as permissive for delete to authenticated using (((teacher_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'teacher'::user_role)));
create policy "assignments_insert_teacher" on public.assignments as permissive for insert to authenticated with check (((teacher_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'teacher'::user_role) AND is_class_teacher(class_id)));
create policy "assignments_select" on public.assignments as permissive for select to authenticated using (((teacher_id = ( SELECT auth.uid() AS uid)) OR assignment_is_for_student(id) OR (EXISTS ( SELECT 1
   FROM guardian_links gl
  WHERE ((gl.parent_id = ( SELECT auth.uid() AS uid)) AND (gl.status = 'approved'::guardian_status) AND assignment_is_for_student(assignments.id, gl.student_id)))) OR ("current_role"() = 'admin'::user_role)));
create policy "assignments_update_teacher" on public.assignments as permissive for update to authenticated using (((teacher_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'teacher'::user_role))) with check (((teacher_id = ( SELECT auth.uid() AS uid)) AND is_class_teacher(class_id)));
create policy "members_select" on public.class_members as permissive for select to authenticated using (((student_id = ( SELECT auth.uid() AS uid)) OR is_class_teacher(class_id) OR is_guardian_of(student_id) OR ("current_role"() = 'admin'::user_role)));
create policy "classes_delete_teacher" on public.classes as permissive for delete to authenticated using (((teacher_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'teacher'::user_role)));
create policy "classes_insert_teacher" on public.classes as permissive for insert to authenticated with check (((teacher_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'teacher'::user_role)));
create policy "classes_select" on public.classes as permissive for select to authenticated using (((teacher_id = ( SELECT auth.uid() AS uid)) OR is_class_student(id) OR (EXISTS ( SELECT 1
   FROM class_members cm
  WHERE ((cm.class_id = classes.id) AND is_guardian_of(cm.student_id)))) OR ("current_role"() = 'admin'::user_role)));
create policy "classes_update_teacher" on public.classes as permissive for update to authenticated using (((teacher_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'teacher'::user_role))) with check ((teacher_id = ( SELECT auth.uid() AS uid)));
create policy "family_homework_read" on public.family_homework as permissive for select to authenticated using ((("current_role"() = 'admin'::user_role) OR ((parent_id IS NOT NULL) AND ((student_id = ( SELECT auth.uid() AS uid)) OR (parent_id = ( SELECT auth.uid() AS uid))) AND (EXISTS ( SELECT 1
   FROM guardian_links gl
  WHERE ((gl.student_id = family_homework.student_id) AND (gl.parent_id = family_homework.parent_id) AND (gl.status = 'approved'::guardian_status))))) OR ((teacher_id IS NOT NULL) AND (((teacher_id = ( SELECT auth.uid() AS uid)) AND is_class_teacher(class_id)) OR ((student_id = ( SELECT auth.uid() AS uid)) AND is_class_student(class_id)) OR (is_guardian_of(student_id) AND is_class_student(class_id, student_id))))));
create policy "guardian_links_select" on public.guardian_links as permissive for select to authenticated using (((parent_id = ( SELECT auth.uid() AS uid)) OR (student_id = ( SELECT auth.uid() AS uid)) OR ("current_role"() = 'admin'::user_role)));
create policy "profiles_select" on public.profiles as permissive for select to authenticated using (((id = ( SELECT auth.uid() AS uid)) OR is_teacher_of(id) OR is_guardian_of(id) OR ("current_role"() = 'admin'::user_role)));
create policy "profiles_update_self" on public.profiles as permissive for update to authenticated using ((id = ( SELECT auth.uid() AS uid))) with check ((id = ( SELECT auth.uid() AS uid)));
create policy "attempts_insert_student" on public.question_attempts as permissive for insert to authenticated with check ((EXISTS ( SELECT 1
   FROM submissions s
  WHERE ((s.id = question_attempts.submission_id) AND (s.student_id = ( SELECT auth.uid() AS uid))))));
create policy "attempts_select" on public.question_attempts as permissive for select to authenticated using ((EXISTS ( SELECT 1
   FROM submissions s
  WHERE ((s.id = question_attempts.submission_id) AND ((s.student_id = ( SELECT auth.uid() AS uid)) OR teacher_owns_assignment(s.assignment_id) OR is_guardian_of(s.student_id))))));
create policy "student_teacher_requests_read" on public.student_teacher_requests as permissive for select to authenticated using (((student_id = ( SELECT auth.uid() AS uid)) OR (teacher_id = ( SELECT auth.uid() AS uid)) OR ("current_role"() = 'admin'::user_role)));
create policy "submissions_select" on public.submissions as permissive for select to authenticated using (((student_id = ( SELECT auth.uid() AS uid)) OR teacher_owns_assignment(assignment_id) OR is_guardian_of(student_id) OR ("current_role"() = 'admin'::user_role)));
create policy "writing_pieces_insert" on public.writing_pieces as permissive for insert to authenticated with check (((student_id = ( SELECT auth.uid() AS uid)) AND ("current_role"() = 'student'::user_role) AND ((assignment_id IS NULL) OR assignment_is_for_student(assignment_id))));
create policy "writing_pieces_select" on public.writing_pieces as permissive for select to authenticated using (((student_id = ( SELECT auth.uid() AS uid)) OR is_teacher_of(student_id) OR is_guardian_of(student_id) OR ("current_role"() = 'admin'::user_role)));
-- two disjoint classrooms and students; three parent states; trusted admin and impostor.
insert into public.profiles(id,role,status,full_name,year_level) select ('00000000-0000-0000-0000-0000000000'||v.s)::uuid,v.r::public.user_role,v.st,v.s,'4' from (values
('01','student','active'),('02','student','active'),('03','teacher','active'),('04','teacher','active'),('05','parent','active'),('06','parent','active'),('07','parent','active'),('08','admin','active'),('09','admin','active'),('10','parent','active'))v(s,r,st);
insert into auth.users(id,email_confirmed_at,raw_app_meta_data) select id,case when full_name='10' then null else now() end,case when full_name='08' then '{"role":"admin"}'::jsonb else '{}'::jsonb end from public.profiles;
insert into public.classes values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003',null),('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000004',null);
insert into public.class_members values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001'),('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002');
insert into public.assignments values ('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003','published'),('20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000004','published');
insert into public.assignment_targets values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001'),('20000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002');
insert into public.guardian_links values ('00000000-0000-0000-0000-000000000005','00000000-0000-0000-0000-000000000001','approved'),('00000000-0000-0000-0000-000000000006','00000000-0000-0000-0000-000000000001','pending'),('00000000-0000-0000-0000-000000000007','00000000-0000-0000-0000-000000000001','revoked'),('00000000-0000-0000-0000-000000000010','00000000-0000-0000-0000-000000000001','approved');
insert into public.submissions values ('30000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001'),('30000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000002');
insert into public.question_attempts values ('40000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001'),('40000000-0000-0000-0000-000000000002','30000000-0000-0000-0000-000000000002');
insert into public.writing_pieces values ('50000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001',null),('50000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002',null);
insert into public.family_homework values ('60000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000005','00000000-0000-0000-0000-000000000001',null,null),('60000000-0000-0000-0000-000000000002',null,'00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000004','10000000-0000-0000-0000-000000000002');
insert into public.family_homework_keys values ('60000000-0000-0000-0000-000000000001');insert into public.guardian_invites values ('70000000-0000-0000-0000-000000000001');
