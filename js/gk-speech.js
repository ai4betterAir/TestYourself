// Audio is optional. A recording must exactly match the displayed text.
// Packs use the same indexed MP3 format as the original Masrur activities.
window.gkScript=function(u){
 const clean=t=>String(t).trim().replace(/\s*·\s*/g,', ').replace(/\s*→\s*/g,', ').replace(/([^.?!])$/,'$1.');
 const words={
  title:u.title,mission:u.mission,word:u.word,definition:u.definition,
  mix:u.mix,fix:u.fix,task:u.task,guide:u.guide,
  question:u.story.question,model:u.story.model,hint:u.story.hint,reason:u.story.reason,
  match:'Which answer fits?',reverse:'Which clue matches this answer?'
 };
 u.story.options.forEach((t,i)=>words['option'+i]=t);
 u.settings.forEach(([clue,answer],i)=>{
  words['clue'+i]=clue;words['result'+i]=answer;words['why'+i]=u.explain?.[i]||u.why;
 });
 u.facts.forEach((row,i)=>row.forEach((t,j)=>words['fact'+i+'-'+j]=t));
 return Object.fromEntries(Object.entries(words).map(([k,v])=>[k,clean(v)]));
};
