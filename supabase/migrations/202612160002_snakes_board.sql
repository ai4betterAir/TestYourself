-- Replace only the race branch, preserving move validation and other games.
do $migration$
declare
 old_def text := pg_get_functiondef('acorn_play.advance(acorn_play.rooms,integer)'::regprocedure);
 new_def text;
begin
 if position($old$z:=least(25,(points->>(t-1))::int+die);$old$ in old_def)=0 or
 position('{"3":11,"8":15,"14":21,"12":5,"19":10,"23":16}' in old_def)=0 or
 position('if val=25 then w:=t;' in old_def)=0 then
   raise exception 'Unexpected race rules. Review before updating.';
 end if;
 new_def := replace(old_def,'z:=least(25,','z:=least(36,');
 new_def := replace(new_def,'{"3":11,"8":15,"14":21,"12":5,"19":10,"23":16}',
 '{"2":13,"4":16,"6":18,"22":34,"19":31,"10":3,"17":5,"24":11,"28":15,"32":20,"35":23}');
 new_def := replace(new_def,'if val=25 then w:=t;','if val=36 then w:=t;');
 execute new_def;
end
$migration$;
