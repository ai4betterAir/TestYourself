-- One append per first choice, test submission or weekly badge. No names or free text.
create table public.gk_student_events (
  seq bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  year_code text not null check (year_code in ('K','1','2','3','4','5','6')),
  event_id uuid not null,
  day_no integer not null check (day_no between 20000 and 60000),
  result text not null check (
    length(result) between 1 and 650 and
    (result ~ '^(u[0-9]{1,2}[.][0-9]{1,2}[.][12]|[pt][0-9][.][0-9]|(money|capitals|flags)[A-Z]{2})=[01](,(u[0-9]{1,2}[.][0-9]{1,2}[.][12]|[pt][0-9][.][0-9]|(money|capitals|flags)[A-Z]{2})=[01]){0,29}$'
     or result ~ '^badge[.][0-9]{5}[.](open|timed)=([0-9]|10)$')
  ),
  unique(student_id, event_id)
);
create index gk_student_history on public.gk_student_events(student_id,year_code,seq);
alter table public.gk_student_events enable row level security;
revoke all on public.gk_student_events from public, anon, authenticated;
grant select,delete on public.gk_student_events to authenticated;
grant insert(student_id,year_code,event_id,day_no,result) on public.gk_student_events to authenticated;
create policy gk_student_read on public.gk_student_events for select to authenticated using (
  (student_id=(select auth.uid()) and (select public."current_role"())='student')
  or ((select public."current_role"())='parent' and public.is_guardian_of(student_id)
    and exists (select 1 from public.profiles p where p.id=gk_student_events.student_id and p.role='student' and p.status='active'))
);
create policy gk_student_write on public.gk_student_events for insert to authenticated with check (
  student_id=(select auth.uid()) and (select public."current_role"())='student'
);
create policy gk_student_clear on public.gk_student_events for delete to authenticated using (
  student_id=(select auth.uid()) and (select public."current_role"())='student'
);
