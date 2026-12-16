-- Replace only the race branch, preserving move validation and other games.
do $migration$
declare
 old_def text := pg_get_functiondef('acorn_play.advance(acorn_play.rooms,integer)'::regprocedure);
 new_def text;
begin
 if position($old$z:=least(36,(points->>(t-1))::int+die);$old$ in old_def)=0 or
 position('{"2":13,"4":16,"6":18,"22":34,"19":31,"10":3,"17":5,"24":11,"28":15,"32":20,"35":23}' in old_def)=0 or
 position('if val=36 then w:=t;' in old_def)=0 then
   raise exception 'Unexpected race rules. Review before updating.';
 end if;
 new_def := replace(old_def,'z:=least(36,','z:=least(100,');
 new_def := replace(new_def,'{"2":13,"4":16,"6":18,"22":34,"19":31,"10":3,"17":5,"24":11,"28":15,"32":20,"35":23}',
 '{"2":22,"5":25,"10":30,"13":33,"34":53,"38":58,"46":75,"70":90,"74":93,"78":98,"17":3,"35":6,"49":12,"56":24,"60":21,"73":52,"84":59,"92":72,"95":65,"99":61}');
 new_def := replace(new_def,'if val=36 then w:=t;','if val=100 then w:=t;');
 execute new_def;
end
$migration$;
