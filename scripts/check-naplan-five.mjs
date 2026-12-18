import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as profile from '../js/naplan-five.js';
import {topics,rules} from '../js/explore-content.js';
import {examples} from '../js/explore-worked.js';
import {figure} from '../js/explore-figures.js';

globalThis.window={};
for(const mod of ['reasoning-models','reasoning-voice','year3to5-bank','year4-bank','year5-tests']){
  await import('../js/'+mod+'.js');
}
const {models,voice}=profile.prepare(window.ReasoningModels,window.ReasoningVoice);
const {bank,introductions,strategies,interactive,plans}=models.explore;
const originals={
  y4:window.TY_YEAR4.topics,
  y5:window.TY_YEARS345.topics[5],
  y5extra:window.TY_YEAR5_TESTS.topics.filter(t=>!/scientific|exponent|interest|square root/i.test(t[2]))
};
const entries=Object.entries(originals).flatMap(([source,rows])=>rows.filter(([id])=>id!=='mixed')
  .map(([id,,name])=>({source,id,name})));
const {groups,index}=profile.catalogue(entries);
assert.equal(entries.length,51);
for(const {source,id} of entries){
  const topic=source+'::'+id;
  assert.ok(index.has(profile.resolveTopic(new URLSearchParams({topic}))),topic);
}
const rows=groups.flatMap(group=>group.rows);
assert.equal(rows.length,32);
assert.deepEqual(rows.flatMap(row=>row.lessons.map(l=>l.id)).sort(),Object.keys(plans).sort());
const durations=bank.map(name=>{
  const data=readFileSync('assets/guide-voice/'+name);
  assert.ok(name.endsWith('-'+createHash('sha256').update(data).digest('hex').slice(0,10)+'.mp3'));
  return data.length/5;
});
const tracks=Object.values(introductions).flatMap(item=>item.tracks)
  .concat(Object.values(strategies).flatMap(item=>[...item.cues,item.example].map(c=>c.slice(1))));
for(const [file,start,len] of tracks)assert.ok(start>=0&&len>200&&start+len<=durations[file]);
const methods=new Set();
for(const [topic,[lesson,skills]] of Object.entries(plans)){
  const {scene}=introductions[lesson]||topics[lesson];
  const figures=[0,1,2].map(i=>interactive(scene,i)||figure(lesson,scene,i));
  assert.equal(new Set(figures.map(f=>f.drawing)).size,3,topic);
  for(const method of skills.split(' ')){
    methods.add(method);
    assert.ok(strategies[method]||rules[method]&&examples[method],method);
    assert.equal(voice.methods[method].length,3,method);
  }
}
for(const method of methods){
  for(let n=0;n<90;n++){
    const q=models.question('',method,n);
    assert.equal(q.steps.length,3);
    assert.ok(q.choices.includes(q.answer));
    assert.equal(new Set(q.choices).size,4,JSON.stringify(q));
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
