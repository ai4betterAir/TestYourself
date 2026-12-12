create role anon nologin;create role authenticated nologin;create schema auth;
create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
create type public.user_role as enum('student','parent','teacher','admin');
create table public.profiles(id uuid primary key,role public.user_role,status text);
create function public.current_role() returns public.user_role language sql stable security definer set search_path='' as $$select role from public.profiles where id=auth.uid() and status='active'$$;
create table public.classes(id uuid primary key,teacher_id uuid);
create table public.class_members(class_id uuid,student_id uuid);
create table public.guardian_links(parent_id uuid,student_id uuid,status text);
create table public.family_homework(id uuid primary key,student_id uuid,parent_id uuid,teacher_id uuid,class_id uuid,submitted_at timestamptz,questions jsonb,answers jsonb,score integer);
create table public.family_homework_keys(homework_id uuid primary key,answer_key jsonb);
insert into public.profiles values ('00000000-0000-0000-0000-000000000001','student','active'),('00000000-0000-0000-0000-000000000002','student','active'),('00000000-0000-0000-0000-000000000003','parent','active');
insert into public.guardian_links values('00000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000001','approved');
insert into public.family_homework values ('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003',null,null,now(),(select jsonb_agg(jsonb_build_object('text','2+2','choices',jsonb_build_array('4','5'),'hint','Add two and two')) from generate_series(1,10)),(select jsonb_agg(0) from generate_series(1,10)),10),('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003',null,null,null,(select jsonb_agg(jsonb_build_object('text','2+2','choices',jsonb_build_array('4','5'))) from generate_series(1,10)),null,null);
insert into public.family_homework_keys values ('10000000-0000-0000-0000-000000000001',(select jsonb_agg(0) from generate_series(1,10))),('10000000-0000-0000-0000-000000000002',(select jsonb_agg(0) from generate_series(1,10)));

insert into public.profiles values ('00000000-0000-0000-0000-000000000004','teacher','active');
insert into public.classes values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000004');
insert into public.class_members values ('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001');
insert into public.family_homework(id,student_id,parent_id,teacher_id,class_id,submitted_at,questions,answers,score)
select '10000000-0000-0000-0000-000000000003',student_id,null,'00000000-0000-0000-0000-000000000004','20000000-0000-0000-0000-000000000001',submitted_at,questions,answers,score from public.family_homework where id='10000000-0000-0000-0000-000000000001';
insert into public.family_homework_keys values ('10000000-0000-0000-0000-000000000003',(select jsonb_agg(0) from generate_series(1,10)));
