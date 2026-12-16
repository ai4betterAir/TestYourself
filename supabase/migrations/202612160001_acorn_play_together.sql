create schema acorn_play;
revoke all on schema acorn_play from public,anon,authenticated;
grant usage on schema acorn_play to authenticated;
create table acorn_play.permissions (
 adult uuid references public.profiles on delete cascade,
 target uuid not null, scope text not null check(scope in ('family','class','quick')),
 primary key(adult,target,scope)
);
create table acorn_play.blocks (
 actor uuid references public.profiles on delete cascade,
 other_player uuid references public.profiles on delete cascade,
 reported boolean not null, created_at timestamptz default now(),
 primary key(actor,other_player)
);
create table acorn_play.rooms (
 id uuid primary key default gen_random_uuid(),
 host uuid not null references public.profiles on delete cascade,
 guest uuid references public.profiles on delete cascade,
 scope text not null, game text not null,
 code text unique, expires timestamptz not null, seen timestamptz default now(),
 state jsonb not null, deck int[], revision int not null default 0,
 paused_until timestamptz, check(host<>guest)
);
create index on acorn_play.rooms(host);
create index on acorn_play.rooms(guest);
create index on acorn_play.rooms(expires);
create table acorn_play.attempts (
 player uuid primary key references public.profiles on delete cascade,
 since timestamptz not null, tries int not null
);
alter table acorn_play.permissions enable row level security;
alter table acorn_play.rooms enable row level security;
alter table acorn_play.blocks enable row level security;
alter table acorn_play.attempts enable row level security;
revoke all on all tables in schema acorn_play from public,anon,authenticated;

-- A null second player checks eligibility to queue without returning any roster.
create function acorn_play.allowed(a uuid,b uuid,kind text) returns boolean
language sql stable set search_path='' as $$
select exists(select from public.profiles where id=a and role='student' and status='active')
and (b is null or (a<>b and exists(select from public.profiles where id=b and role='student' and status='active')
and not exists(select from acorn_play.blocks where (actor=a and other_player=b) or (actor=b and other_player=a))))
and case
when kind='class' then exists(
 select from public.class_members m join public.classes c on c.id=m.class_id
 join public.profiles p on p.id=c.teacher_id and p.role='teacher' and p.status='active'
 join acorn_play.permissions g on g.adult=p.id and g.target=c.id and g.scope='class'
 where m.student_id=a and c.archived_at is null and
 (b is null or exists(select from public.class_members where class_id=c.id and student_id=b)))
when kind='family' then exists(
 select from public.guardian_links l join public.profiles p on p.id=l.parent_id and p.role='parent' and p.status='active'
 join acorn_play.permissions g on g.adult=p.id and g.target=a and g.scope='family'
 where l.student_id=a and l.status='approved' and (b is null or exists(
 select from public.guardian_links l2 join acorn_play.permissions g2 on g2.adult=l2.parent_id and g2.target=b and g2.scope='family'
 where l2.parent_id=p.id and l2.student_id=b and l2.status='approved')))
when kind='quick' then
 (b is null or (select year_level from public.profiles where id=a)=(select year_level from public.profiles where id=b))
 and not exists(select from unnest(array[a,b]) child where child is not null and not exists(
 select from public.guardian_links l join public.profiles p on p.id=l.parent_id and p.role='parent' and p.status='active'
 join acorn_play.permissions g on g.adult=p.id and g.target=child and g.scope='quick'
 where l.student_id=child and l.status='approved'))
when kind='code' then acorn_play.allowed(a,b,'family') or acorn_play.allowed(a,b,'class')
else false end
$$;

-- Only the server rolls dice, reveals hidden cards, validates turns and determines a win.
create function acorn_play.advance(r acorn_play.rooms,m int) returns jsonb
language plpgsql set search_path='' as $$
declare
 s jsonb:=r.state; t int:=(s->>'t')::int; w int:=0; next_t int:=3-t;
 b jsonb:=s->'b'; points jsonb:=s->'points'; i int; j int; k int; z int;
 n int; width int; step int; first_card int; die int; val int; limit_n int;
begin
 if m is null or m<0 or m>99 then raise exception 'Invalid move'; end if;
 if r.game in ('tic','four') then
  width:=case when r.game='tic' then 3 else 7 end;
  n:=case when width=3 then 3 else 4 end;
  if width=7 then
   if m>6 then raise exception 'Choose a column'; end if;
   m:=m+35;
   while m>=7 and b->>m<>'0' loop m:=m-7; end loop;
  end if;
  if b->>m is distinct from '0' then raise exception 'Choose an empty space'; end if;
  b:=jsonb_set(b,array[m::text],to_jsonb(t));
  foreach step in array array[1,width,width-1,width+1] loop
   for i in 0..n-1 loop
    k:=m-i*step;
    if k<0 or k+step*(n-1)>=jsonb_array_length(b) then continue; end if;
    if step=1 and k%width+n>width or step=width-1 and k%width<n-1 or step=width+1 and k%width+n>width then continue; end if;
    if not exists(select from generate_series(0,n-1) q where b->>(k+q*step)<>t::text) then
     w:=t; s:=s||jsonb_build_object('line',(select jsonb_agg(k+q*step) from generate_series(0,n-1) q));
    end if;
   end loop;
  end loop;
  if w=0 and not b @> '[0]'::jsonb then w:=3; end if;
 elsif r.game='memory' then
  if b->>m is distinct from '0' then raise exception 'Pick a hidden card'; end if;
  first_card:=(s->>'first')::int;
  b:=jsonb_set(b,array[m::text],to_jsonb(r.deck[m+1]));
  if first_card is null then
   next_t:=t; s:=s||jsonb_build_object('first',m);
  else
   s:=s-'first';
   if r.deck[first_card+1]=r.deck[m+1] then
    points:=jsonb_set(points,array[(t-1)::text],to_jsonb((points->>(t-1))::int+1));
    if not b @> '[0]'::jsonb then w:=case when points->>0=points->>1 then 3 when points->>0>points->>1 then 1 else 2 end; end if;
   else s:=s||jsonb_build_object('miss',array[first_card,m]); end if;
  end if;
 elsif r.game='race' then
  if m<>0 then raise exception 'Roll the die'; end if;
  die:=1+floor(random()*6)::int;
  z:=least(25,(points->>(t-1))::int+die);
  val:=coalesce(('{"3":11,"8":15,"14":21,"12":5,"19":10,"23":16}'::jsonb->>z::text)::int,z);
  points:=jsonb_set(points,array[(t-1)::text],to_jsonb(val));
  s:=s||jsonb_build_object('roll',die,'land',z);
  if val=25 then w:=t; end if;
 elsif r.game='maths' then
  limit_n:=(s->>'max')::int;
  val:=(s->>'a')::int+(s->>'bNum')::int;
  if val=m then
   points:=jsonb_set(points,array[(t-1)::text],to_jsonb((points->>(t-1))::int+1));
   if points->>(t-1)='5' then w:=t; end if;
  end if;
  s:=s||jsonb_build_object('prev',format('%s + %s = %s',s->>'a',s->>'bNum',val),'right',m=val,
     'a',floor(random()*limit_n)::int+1,'bNum',floor(random()*limit_n)::int+1);
 end if;
 return s||jsonb_build_object('b',b,'t',next_t,'w',w,'points',points,'last',m);
end $$;

create function acorn_play.service(req jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 u uuid:=auth.uid(); who text; yr text; op text:=req->>'op'; mode text:=req->>'mode'; gamekey text:=req->>'game';
 target_id uuid; r acorn_play.rooms; opponent uuid; cfg jsonb; s jsonb; digits text; attempts_n int;
 max_n int; room_id uuid; side int; card int; arr jsonb;
begin
 select role::text,year_level into who,yr from public.profiles where id=u and status='active';
 if who is null then return '{"error":"Use an active account."}'; end if;
 if op='permission' then
  target_id:=(req->>'id')::uuid;
  if not coalesce((who='parent' and mode in ('family','quick') and exists(select from public.guardian_links where parent_id=u and student_id=target_id and status='approved'))
   or (who='teacher' and mode='class' and exists(select from public.classes where id=target_id and teacher_id=u and archived_at is null)),false)
  then raise exception 'Access denied'; end if;
  if req->>'enabled'='true' then insert into acorn_play.permissions values(u,target_id,mode) on conflict do nothing;
  else delete from acorn_play.permissions where adult=u and target=target_id and scope=mode; end if;
  op:='info';
 end if;
 if op='info' then
  if who='parent' then
   select jsonb_agg(jsonb_build_object('id',p.id,'name',p.full_name,'modes',(select jsonb_agg(scope) from acorn_play.permissions where adult=u and target=p.id)))
    into cfg from public.guardian_links l join public.profiles p on p.id=l.student_id
    where l.parent_id=u and l.status='approved' and p.role='student' and p.status='active';
  elsif who='teacher' then
   select jsonb_agg(jsonb_build_object('id',c.id,'name',c.name,'modes',(select jsonb_agg(scope) from acorn_play.permissions where adult=u and target=c.id)))
    into cfg from public.classes c where c.teacher_id=u and c.archived_at is null;
  end if;
  return jsonb_build_object('role',who,'settings',cfg,'year',yr,'modes',(select jsonb_agg(v) from unnest(array['class','family','quick','code']) v where acorn_play.allowed(u,null,v)));
 end if;
 if who<>'student' then return '{"error":"Online games need a student account."}'; end if;
 if op='start' then
  if gamekey is null or gamekey not in ('tic','four','memory','race','maths') or not acorn_play.allowed(u,null,mode)
    then return '{"error":"Ask your parent or teacher to enable this mode."}'; end if;
  perform pg_advisory_xact_lock(8864105);
  delete from acorn_play.rooms where expires<=now() or (guest is null and (host=u or seen<now()-interval '30 seconds'));
  if exists(select from acorn_play.rooms where u in(host,guest) and state->>'w'='0') then return '{"error":"You already have a game. Resume it or leave it first."}'; end if;
  delete from acorn_play.rooms where u in(host,guest) and state->>'w'<>'0' and expires<now()-interval '1 min';
  if mode='code' and req ? 'code' then
   insert into acorn_play.attempts as a values (u,now(),1) on conflict(player) do update
    set tries=case when a.since<now()-interval '5 minutes' then 1 else a.tries+1 end,
        since=case when a.since<now()-interval '5 minutes' then now() else a.since end returning tries into attempts_n;
   if attempts_n>8 then return '{"error":"Please wait five minutes before trying another code."}'; end if;
   digits:=req->>'code';
   if digits is null or digits !~ '^[0-9]{6}$' then return '{"error":"Enter six digits."}'; end if;
  end if;
  if mode<>'code' or digits is not null then
   select * into r from acorn_play.rooms x where x.scope=mode and x.game=gamekey and x.guest is null
    and x.host<>u and (mode<>'code' or x.code=digits) and acorn_play.allowed(x.host,u,mode)
    order by x.expires limit 1 for update;
  end if;
  if r.id is not null then
   update acorn_play.rooms set guest=u,code=null,expires=now()+interval '3 minutes', revision=1 where id=r.id returning * into r;
  elsif digits is not null then return '{"error":"Check the code, game and family or class permission."}';
  else
   if mode='code' then
    loop
     digits:=lpad(((('x'||left(replace(gen_random_uuid()::text,'-',''),7))::bit(28)::int)%1000000)::text,6,'0');
     exit when not exists(select from acorn_play.rooms where code=digits);
    end loop;
   end if;
   max_n:=case when yr in ('K','1') then 5 when yr in ('2','3') then 10 else 30 end;
   s:=jsonb_build_object('b',array_fill(0,array[case gamekey when 'tic' then 9 when 'four' then 42 when 'memory' then 12 else 0 end]),
     'w',0,'t',1,'points',array[case when gamekey='race' then 1 else 0 end,case when gamekey='race' then 1 else 0 end],
     'a',1+floor(random()*max_n)::int,'bNum',1+floor(random()*max_n)::int,'max',max_n);
   insert into acorn_play.rooms(host,scope,game,code,expires,state,deck)
    values(u,mode,gamekey,digits,now()+interval '3 minutes',s,
      case when gamekey='memory' then array(select (q+1)/2 from generate_series(1,12) q order by random()) end)
     returning * into r;
  end if;
 else
  if op='resume' then
   select * into r from acorn_play.rooms where u in(host,guest) and expires>now() and state->>'w'='0' order by expires desc limit 1 for update;
  else
   room_id:=(req->>'room')::uuid;
   select * into r from acorn_play.rooms where id=room_id and u in(host,guest) and expires>now() for update;
  end if;
  if r.id is null then return '{"closed":true}'; end if;
  opponent:=case when u=r.host then r.guest else r.host end;
  if op in ('leave','block','report') then
   if op='leave' and r.state->>'w'<>'0' then return '{"closed":true}'; end if;
   if op<>'leave' and opponent is not null then
    insert into acorn_play.blocks as blk values(u,opponent,op='report',now())
      on conflict(actor,other_player) do update set reported=blk.reported or excluded.reported;
   end if;
   delete from acorn_play.rooms where id=r.id;
   return '{"closed":true}';
  end if;
  if not acorn_play.allowed(r.host,r.guest,r.scope) then
   delete from acorn_play.rooms where id=r.id;
   return '{"closed":true}';
  end if;
  if r.guest is null then
   if r.seen<now()-interval '30 seconds' then delete from acorn_play.rooms where id=r.id; return '{"closed":true}'; end if;
   if r.seen<now()-interval '8 seconds' then update acorn_play.rooms set seen=now() where id=r.id; end if;
  elsif r.paused_until<=now() then
   arr:=r.state->'b';
   for card in select value::int from jsonb_array_elements_text(r.state->'miss') loop
    arr:=jsonb_set(arr,array[card::text],'0');
   end loop;
   update acorn_play.rooms set state=(r.state-'miss')||jsonb_build_object('b',arr),paused_until=null,revision=revision+1 where id=r.id returning * into r;
  elsif op='move' and r.paused_until is null and r.state->>'w'='0' and r.revision=(req->>'rev')::int
   and (r.state->>'t')::int=(case when r.host=u then 1 else 2 end) then
   s:=acorn_play.advance(r,(req->>'move')::int);
   update acorn_play.rooms set state=s,revision=revision+1,expires=now()+interval '3 minutes',
    paused_until=case when s ? 'miss' then now()+interval '3 seconds' end where id=r.id returning * into r;
  end if;
 end if;
 return jsonb_build_object('room',r.id,'game',r.game,'mode',r.scope,'code',r.code,'waiting',r.guest is null,
  'side',case when r.host=u then 1 else 2 end,'rev',r.revision,'state',r.state);
end $$;
revoke all on all functions in schema acorn_play from public,anon,authenticated;
grant execute on function acorn_play.service(jsonb) to authenticated;
create function public.play_together(req jsonb) returns jsonb language sql security invoker set search_path=''
as $$ select acorn_play.service(req) $$;
revoke all on function public.play_together(jsonb) from public,anon;
grant execute on function public.play_together(jsonb) to authenticated;
