-- Extend accepted year codes without changing existing stars or access policies.
alter table public.acorn_game_stars
  drop constraint acorn_game_stars_year_code_check,
  add constraint acorn_game_stars_year_code_check
  check (year_code in ('K','1','2','3','4','5','6'));
