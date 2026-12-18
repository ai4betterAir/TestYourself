import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as profile from '../js/naplan-three.js';
import {topics,rules} from '../js/explore-content.js';
import {examples} from '../js/explore-worked.js';
import {introductions as newIntros,strategies as newCards} from '../js/naplan-three-content.js';
import {figure} from '../js/explore-figures.js';

globalThis.window={};
for(const mod of ['reasoning-models','reasoning-voice','year3to5-bank','year4-bank']){
  await import('../js/'+mod+'.js');
}
const {models,voice}=profile.prepare(window.ReasoningModels,window.ReasoningVoice);
const {bank,introductions,strategies,interactive,plans}=models.explore;
const advanced=new Set(['placevalue','addsubconcepts','addition','multiplication','division','measurement','data','fractionconcepts','geometry','perimeterarea']);
const originals={
  y3:window.TY_YEARS345.topics[3],
  y4adv:window.TY_YEAR4.topics.filter(row=>advanced.has(row[0]))
};
const entries=Object.entries(originals).flatMap(([source,rows])=>rows.filter(([id])=>id!=='mixed')
  .map(([id,,name])=>({source,id,name})));
const {groups,index}=profile.catalogue(entries);
assert.equal(entries.length,22);
for(const {source,id} of entries){
  const topic=source+'::'+id;
  assert.ok(index.has(profile.resolveTopic(new URLSearchParams({topic}))),topic);
}
const rows=groups.flatMap(group=>group.rows);
assert.equal(rows.length,25);
assert.deepEqual(rows.flatMap(row=>row.lessons.map(l=>l.id)).sort(),Object.keys(plans).sort());
const durations=bank.map(name=>{
  const data=readFileSync('assets/guide-voice/'+name);
  assert.ok(name.endsWith('-'+createHash('sha256').update(data).digest('hex').slice(0,10)+'.mp3'));
  return data.length/5;
});
const tracks=Object.values(newIntros).flatMap(item=>item.tracks)
  .concat(Object.values(newCards).flatMap(item=>[...item.cues,item.example].map(c=>c.slice(1))));
for(const [file,start,len] of tracks)assert.ok(start>=0&&len>200&&start+len<=durations[file]);
assert.equal(tracks.length,108);
assert.equal(groups.length,7);
assert.equal(profile.resolveTopic(new URLSearchParams('view=mock')),'mixed');
const methods=new Set();
for(const [topic,[lesson,skills]] of Object.entries(plans)){
  const {scene}=introductions[lesson]||topics[lesson];
  const figures=[0,1,2].map(i=>interactive(scene,i)||figure(lesson,scene,i));
  assert.equal(new Set(figures.map(f=>f.drawing)).size,3,topic);
  for(const method of skills.split(' ')){
    methods.add(method);
    assert.ok(strategies[method]||rules[method]&&examples[method],method);
    assert.equal(voice.methods[method].length,3,method);
    for(const [text,f,start,len] of voice.methods[method]){
      assert.ok(text&&voice.files[f]&&start>=0&&len>200,method);
    }
  }
}
for(const method of methods){
  for(let n=0;n<90;n++){
    const q=models.question('',method,n);
    assert.equal(q.steps.length,3);
    assert.ok(q.choices.includes(q.answer));
    assert.equal(new Set(q.choices).size,4,JSON.stringify(q));
    if(q.diagram){
      const {type,w,h,x,y,z,step,fill,start,len,t}=q.diagram;
      if(type==='floor'||type==='seats')assert.equal(+q.answer,w*h);
      if(type==='fence')assert.equal(+q.answer,2*(w+h));
      if(type==='jug3')assert.equal(+q.answer,step*fill);
      if(type==='ruler3')assert.ok(+q.answer===len&&start>0);
      if(type==='stack3')assert.equal(+q.answer,x*y*z);
      if(method==='tell3')assert.equal(q.answer,(Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0'));
      assert.doesNotMatch(models.illustration(q,true),/undefined|NaN|Infinity/);
    }
    if(method==='compare3')assert.equal(+q.answer,Math.max(...q.choices.map(Number)));
    assert.doesNotMatch(JSON.stringify(q),/undefined|NaN|Infinity/);
  }
}
for(const topic of [...index.keys(),'mixed']){
  for(const mode of ['learn','practice','mock']){
    if(topic==='mixed'&&mode==='learn')continue;
    for(let run=0;run<(mode==='learn'?1:20);run++){
      const items=models.set(topic,mode);
      assert.equal(items.length,mode==='learn'?10:20);
      assert.equal(new Set(items.map(q=>q.text+JSON.stringify(q.diagram))).size,items.length);
      if(topic==='mixed')assert.equal(new Set(items.map(q=>index.get(q.id).row)).size,20);
      else assert.ok(items.every(q=>q.id===topic));
    }
  }
}
console.log(entries.length,'original links,',index.size,'lessons,',methods.size,'methods,',tracks.length,'new audio cues verified.');
