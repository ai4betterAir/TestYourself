-- E12.6 isolated candidate only. Do not replay older broad migrations.
begin;
set local lock_timeout='5s';
create function public.review_family_homework(homework_input uuid)
returns jsonb language plpgsql stable security definer set search_path=''
as $$
declare w public.family_homework%rowtype; k jsonb; reviewed jsonb:='[]'::jsonb; i integer; correct integer; chosen integer; n integer; marked integer:=0;
begin
 if public.current_role() is distinct from 'student'::public.user_role then raise exception 'Only active students can review their own homework' using errcode='42501';end if;
 select * into w from public.family_homework where id=homework_input and student_id=auth.uid();
 if not found or w.submitted_at is null then raise exception 'Submitted homework unavailable' using errcode='42501';end if;
 if w.teacher_id is not null then
  if not exists(select 1 from public.class_members m join public.classes c on c.id=m.class_id where m.class_id=w.class_id and m.student_id=auth.uid() and c.teacher_id=w.teacher_id) then raise exception 'Submitted homework unavailable' using errcode='42501';end if;
 else
  if not exists(select 1 from public.guardian_links g where g.parent_id=w.parent_id and g.student_id=auth.uid() and g.status='approved') then raise exception 'Submitted homework unavailable' using errcode='42501';end if;
 end if;
 select answer_key into k from public.family_homework_keys where homework_id=w.id;
 if jsonb_typeof(k) is distinct from 'array' or jsonb_typeof(w.answers) is distinct from 'array' or jsonb_typeof(w.questions) is distinct from 'array' then raise exception 'Saved review unavailable';end if;
 n:=jsonb_array_length(w.questions);
 if n not in (10,20) or jsonb_array_length(k)<>n or jsonb_array_length(w.answers)<>n then raise exception 'Saved review unavailable';end if;
 for i in 0..n-1 loop
  if jsonb_typeof(k->i) is distinct from 'number' or jsonb_typeof(w.answers->i) is distinct from 'number' or (k->>i) !~ '^[0-7]$' or (w.answers->>i) !~ '^[0-7]$' or k->>i is null or w.answers->>i is null or jsonb_typeof(w.questions->i->'choices') is distinct from 'array' then raise exception 'Saved review unavailable';end if;
  correct:=(k->>i)::integer;chosen:=(w.answers->>i)::integer;
  if correct>=jsonb_array_length(w.questions->i->'choices') or chosen>=jsonb_array_length(w.questions->i->'choices') then raise exception 'Saved review unavailable';end if;
  if correct=chosen then marked:=marked+1;end if;
  reviewed:=reviewed||jsonb_build_array(jsonb_build_object('number',i+1,'text',w.questions->i->>'text','choices',w.questions->i->'choices','topic',w.questions->i->>'topic','passage',coalesce(w.questions->i->>'passage',''),'chosen_index',chosen,'correct_index',correct,'is_correct',chosen=correct,'explanation',coalesce(w.questions->i->>'hint','')));
 end loop;
 if w.score is distinct from marked then raise exception 'Saved review unavailable';end if;
 return jsonb_build_object('score',w.score,'total',n,'submitted_at',w.submitted_at,'questions',reviewed);
end $$;
revoke execute on function public.review_family_homework(uuid) from public,anon;
grant execute on function public.review_family_homework(uuid) to authenticated;
commit;
