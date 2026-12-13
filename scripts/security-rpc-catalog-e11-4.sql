-- E11.4 read-only guardrail: no personal rows.
with expected(name,args,auth_exec) as (values
('add_student_to_class_by_skillup_id','class_uuid uuid, skillup_id_input text',true),
('add_student_to_group_by_identifier','class_input uuid, identifier_input text',true),
('assignment_is_for_student','assignment_uuid uuid, student_uuid uuid',true),
('claim_guardian_invite','code_input text',true),
('close_activity_assignment','assignment_input uuid',true),
('create_family_homework','child_input uuid, year_input text, subject_input text, topics_input text[], title_input text, instructions_input text, due_input timestamp with time zone, allow_late_input boolean, questions_input jsonb',true),
('create_guardian_invite','',true),
('create_teacher_homework','class_input uuid, students_input uuid[], year_input text, subject_input text, topics_input text[], title_input text, instructions_input text, due_input timestamp with time zone, allow_late_input boolean, questions_input jsonb',true),
('current_role','',true),
('ensure_teacher_learning_groups','',true),
('generate_student_skillup_id','',false),
('get_student_leaderboard','year_level_input text, period_input text',false),
('handle_new_user','',false),
('is_class_student','class_uuid uuid, student_uuid uuid',true),
('is_class_teacher','class_uuid uuid',true),
('is_guardian_of','student_uuid uuid',true),
('is_teacher_of','student_uuid uuid',true),
('join_class_by_code','code_input text',true),
('list_my_teacher_connections','',true),
('list_pending_guardian_requests','',true),
('list_teacher_connection_requests','',true),
('list_teacher_students','',true),
('place_teacher_student','student_input uuid, destination_input uuid, source_input uuid',true),
('publish_activity_assignment','request_input uuid, class_input uuid, title_input text, instructions_input text, resource_input text, opens_input timestamp with time zone, due_input timestamp with time zone, late_input boolean, audience_input text, students_input uuid[]',true),
('record_assignment_submission','assignment_uuid uuid, score_input numeric, max_score_input numeric',true),
('request_guardian_link_by_skillup_id','skillup_id_input text',true),
('request_teacher_connection','teacher_email_input text, message_input text',true),
('review_family_homework','homework_input uuid',true),
('respond_guardian_link','parent_uuid_input uuid, approve_input boolean',true),
('respond_teacher_connection','request_input uuid, accept_input boolean, class_input uuid',true),
('rls_auto_enable','',false),
('submit_family_homework','homework_input uuid, answers_input jsonb',true),
('submit_writing_piece','topic_input text, section_input text, body_input text, word_count_input integer, assignment_uuid uuid',true),
('teacher_owns_assignment','assignment_uuid uuid',true)
), actual as (
 select p.proname::text as name,pg_get_function_identity_arguments(p.oid) as args,
 has_function_privilege('authenticated',p.oid,'execute') as auth_exec,
 has_function_privilege('anon',p.oid,'execute') as anon_exec,
 exists(select 1 from aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) a where a.grantee=0 and a.privilege_type='EXECUTE') as public_exec
 from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.prosecdef
)
select 'privileged_function_inventory' as check_name, count(*) filter(where e.name is null or a.name is null or e.auth_exec is distinct from a.auth_exec)=0 as passed, count(*)::text as observed from expected e full join actual a using(name,args)
union all select 'no_anonymous_or_public_execute',count(*)=0,count(*)::text from actual where anon_exec or public_exec
union all select 'no_untrusted_schema_create',not exists(select 1 from pg_namespace n where n.nspname in ('public','extensions') and (has_schema_privilege('anon',n.oid,'CREATE') or has_schema_privilege('authenticated',n.oid,'CREATE'))),'public,extensions';