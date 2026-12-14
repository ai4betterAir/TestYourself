-- One earned star per learner, year, game and round. Rewards derive from these records.
create table public.acorn_game_stars (
  student_id uuid not null references public.profiles(id) on delete cascade,
  year_code text not null check (year_code in ('K','1')),
  game_key text not null check (game_key in ('squirrel','balloons','alphabet','memory','train','phonics','shapes','words','fishing','patterns','robot','garden','pizza','market','clock','bee','rhyme','treasure','sentence','story','maze','spot','bridge','animals','weather','recycle','space','butterfly')),
  round_no smallint not null check (round_no between 1 and 5),
  earned_at timestamptz not null default now(),
  primary key(student_id,year_code,game_key,round_no)
);
alter table public.acorn_game_stars enable row level security;
revoke all on public.acorn_game_stars from public, anon, authenticated;
grant select, insert(student_id,year_code,game_key,round_no) on public.acorn_game_stars to authenticated;
create policy earn_own_star on public.acorn_game_stars for insert to authenticated
with check (student_id = (select auth.uid()) and (select public."current_role"()) = 'student');
create policy read_own_or_approved_child on public.acorn_game_stars for select to authenticated
using (
  (student_id = (select auth.uid()) and (select public."current_role"()) = 'student')
  or ((select public."current_role"()) = 'parent' and public.is_guardian_of(student_id)
    and exists (select 1 from public.profiles p where p.id = student_id and p.role='student' and p.status='active'))
);

