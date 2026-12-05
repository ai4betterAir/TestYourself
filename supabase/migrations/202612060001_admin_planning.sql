begin;
create table public.home_visit_days (
  day date primary key,
  visits bigint not null default 0
);
alter table public.home_visit_days enable row level security;
revoke all on public.home_visit_days from public, anon, authenticated;

create function public.count_home_visit() returns void
language sql security definer set search_path = '' as $$
  insert into public.home_visit_days(day,visits)
  values ((now() at time zone 'Australia/Sydney')::date,1)
  on conflict(day) do update set visits=public.home_visit_days.visits+1
$$;
revoke all on function public.count_home_visit() from public;
grant execute on function public.count_home_visit() to anon, authenticated;

create function public.admin_planning(period_days integer default 7) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Australia/Sydney')::date;
  first_day date;
  since_ts timestamptz;
  result jsonb;
begin
  if public.current_role() is distinct from 'admin'::public.user_role
    or coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','masteradmin')
    then raise exception 'Administrator access required'; end if;
  if period_days is null or period_days not in (7,28) then raise exception 'Invalid period'; end if;
  first_day := today-period_days+1;
  since_ts := first_day::timestamp at time zone 'Australia/Sydney';
  with events as (
    select student_id,created_at as ts from public.student_practice_sessions where created_at>=since_ts
    union all select student_id,completed_at from public.student_practice_sessions where completed_at>=since_ts
    union all select student_id,submitted_at from public.submissions where submitted_at>=since_ts
  ), activity as (
    select distinct student_id,(ts at time zone 'Australia/Sydney')::date as day from events
  ), students as (
    select p.id,coalesce(p.year_level,'Unknown') as grade,
      coalesce(nullif(upper(u.raw_user_meta_data->>'country'),''),'Unknown') as country
    from public.profiles p join auth.users u on u.id=p.id where p.role='student'
  ), daily as (
    select first_day+i as day from generate_series(0,period_days-1) i
  )
  select jsonb_build_object(
    'registered',(select count(*) from students),
    'active',(select count(distinct student_id) from activity),
    'repeat',(select count(*) from (select student_id from activity group by student_id having count(*)>=2) r),
    'weekly',(select count(distinct student_id) from activity where day>=today-6),
    'countries',(select coalesce(jsonb_object_agg(country,n),'{}') from (select country,count(*) n from students group by country) g),
    'grades',(select coalesce(jsonb_object_agg(grade,n),'{}') from (select grade,count(*) n from students group by grade) g),
    'classes',(select coalesce(jsonb_agg(jsonb_build_array(c.name,c.year_level,(select count(*) from public.class_members m where m.class_id=c.id)) order by c.name,c.id),'[]') from public.classes c where c.archived_at is null),
    'daily',(select jsonb_agg(jsonb_build_array(d.day,v.visits,(select count(*) from activity a where a.day=d.day)) order by d.day desc)
      from daily d left join public.home_visit_days v on v.day=d.day)
  ) into result;
  return result;
end;
$$;
revoke all on function public.admin_planning(integer) from public, anon;
grant execute on function public.admin_planning(integer) to authenticated;
commit;
