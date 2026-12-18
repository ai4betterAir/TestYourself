// node scripts/gk-narration.mjs > narration.json
// Each key identifies one reusable line. Record distinct lines only once.
// For each year use window.KnowledgeYear.audio={files,tracks,byText}.
// Put versioned, original Masrur MP3s under assets/guide-voice. Each track is
// [fileIndex,startMs,durationMs]. byText maps each exact script to its track.
// Existing narrated passages keep their reviewed original audio.
import fs from 'node:fs';
import vm from 'node:vm';
const scope={window:{}};
function read(name){
 vm.runInNewContext(fs.readFileSync(new URL('../js/'+name+'.js',import.meta.url),'utf8'),scope);
}
read('gk-speech');
const lines=new Map();
for(const year of 'K123456'){
 read('knowledge-'+year);
 const course=scope.window.KnowledgeYear;
 course.units.forEach((u,i)=>{
  for(const [key,line] of Object.entries(scope.window.gkScript(u))){
   if(u.story.id&&['model','question','hint','reason'].includes(key))continue;
   if(course.audio?.byText?.[line]!=null)continue;
   if(!lines.has(line))lines.set(line,[]);
   lines.get(line).push(year+'/'+(i+1)+'/'+key);
  }
 });
}
console.log(JSON.stringify([...lines].map(([text,uses])=>({text,uses})),null,2));
