import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as profile from '../js/oc-maths.js';
import {topics,rules} from '../js/explore-content.js';
import {examples} from '../js/explore-worked.js';
import {introductions as newIntros,strategies as newCards} from '../js/oc-maths-content.js';
import {figure} from '../js/explore-figures.js';

globalThis.window={};
for(const mod of ['reasoning-models','reasoning-voice','year3to5-bank','year4-bank']){
  await import('../js/'+mod+'.js');
}
const {models,voice}=profile.prepare(window.ReasoningModels,window.ReasoningVoice);
const {bank,introductions,strategies,interactive,plans}=models.explore;
const core=new Set(['number','multiplication','division','fractions','time','measurement','wordproblems']);
const originals={
  y3adv:window.TY_YEARS345.topics[3].filter(row=>core.has(row[0])),
  y4:window.TY_YEAR4.topics
};
const entries=Object.entries(originals).flatMap(([source,rows])=>rows.filter(([id])=>id!=='mixed')
  .map(([id,,name])=>({source,id,name})));
const {groups,index}=profile.catalogue(entries);
assert.equal(entries.length,21);
for(const {source,id} of entries){
  const topic=source+'::'+id;
  assert.ok(index.has(profile.resolveTopic(new URLSearchParams({topic}))),topic);
}
const rows=groups.flatMap(group=>group.rows);
assert.equal(rows.length,40);
assert.deepEqual(rows.flatMap(row=>row.lessons.map(l=>l.id)).sort(),Object.keys(plans).sort());
const durations=bank.map(name=>{
  const data=readFileSync('assets/guide-voice/'+name);
  assert.ok(name.endsWith('-'+createHash('sha256').update(data).digest('hex').slice(0,10)+'.mp3'));
  return data.length/5;
});
const tracks=Object.values(newIntros).flatMap(item=>item.tracks)
  .concat(Object.values(newCards).flatMap(item=>[...item.cues,item.example].map(c=>c.slice(1))));
for(const [file,start,len] of tracks)assert.ok(start>=0&&len>200&&start+len<=durations[file]);
assert.equal(tracks.length,96);
assert.equal(groups.length,8);
assert.equal(profile.resolveTopic(new URLSearchParams('view=mock')),'mixed');
assert.equal(models.set('wordproblems','learn')[0].answer,'41');
assert.equal(profile.resolveTopic(new URLSearchParams('topic=y4::division2digit')),'division');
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
      const {type,buses,seats,empty,short,extra,spaces,colors,marks,excluded=0,x,w,blue,gold,bags,loose}=q.diagram;
      if(type==='buses')assert.equal(+q.answer,buses*seats-empty);
      if(type==='shortBar')assert.equal(+q.answer,short);
      if(type==='court')assert.equal(+q.answer,w*q.diagram.h-q.diagram.bedW*q.diagram.bedH);
      if(type==='ribbons')assert.equal(+q.answer,short+extra);
      if(type==='transfer')assert.equal(+q.answer,extra/2);
      if(type==='posts')assert.equal(+q.answer,spaces+1);
      if(type==='loop')assert.equal(+q.answer,spaces);
      if(type==='flags')assert.equal(+q.answer,colors*marks-excluded);
      if(type==='machine')assert.equal(+q.answer,x);
      if(type==='counterBags')assert.equal(+q.answer,bags*(blue+gold)+loose);
      if(type==='boundary')assert.equal(+q.answer,w);
      for(const worked of [true,false])assert.doesNotMatch(models.illustration(q,worked),/undefined|NaN|Infinity/);
    }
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
