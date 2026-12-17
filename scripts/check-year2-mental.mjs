import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const env = {window:{}};
for (const script of ['data','voice']) {
  vm.runInNewContext(fs.readFileSync(new URL('js/year2-mental-'+script+'.js', root),'utf8'),env);
}
const {MentalMaths:groups, MentalVoice:voice} = env.window;
const sizes = voice.files.map(name => {
  const bytes=fs.readFileSync(new URL('assets/year2-voice/'+name,root));
  assert.ok(name.endsWith(createHash('sha256').update(bytes).digest('hex').slice(0,10)+'.mp3'));
  return bytes.length/6; // 48 kb/s
});
const referenced=new Set();
const checkClip=id=>{
  assert.ok(Number.isInteger(id)&&voice.tracks[id]);
  const [file,start,length]=voice.tracks[id];
  assert.ok(start>=0 && length>200 && start+length<=sizes[file], 'Missing audio for '+id);
  referenced.add(id);
};
const value=expr=>{
  assert.match(expr,/^\d+(?: [−+] \d+)*$/);
  return expr.replaceAll(' − ',' + -').split(' + ').reduce((s,n)=>s+Number(n),0);
};
assert.equal(groups.length,12);
groups.forEach(g=>assert.equal(g.length,3));
const items=groups.flat();
assert.equal(new Set(items.map(q=>q.question)).size,36);
assert.equal(voice.ids.length,items.length);
items.forEach(({a,b,steps,sign,answer,name,path},i)=>{
  assert.equal(sign,i<18?'+':'−');
  assert.equal(answer,sign==='+'?a+b:a-b);
  assert.ok(answer>=0&&answer<100);
  assert.ok(steps.length>=3);
  steps.forEach(({sum})=>{
    const [left,right]=sum.split(' = ');
    assert.equal(value(left),value(right),sum);
  });
  assert.equal(value(steps.at(-1).sum.split(' = ')[1]),name==='missing'?a:answer);
  if(path){
    assert.equal(path[0],name==='gap'?b:a);
    assert.equal(path[2],name==='gap'?a:answer);
    assert.equal(new Set(path).size,3);
  }
  assert.equal(voice.ids[i].length,steps.length+1);
  voice.ids[i].forEach(checkClip);
});
voice.feedback.forEach(checkClip);
assert.equal(referenced.size,voice.tracks.length);
console.log('Passed 12 examples, 24 practice questions and '+referenced.size+' narration clips.');

for(const script of ['data','figures','voice']){
  vm.runInNewContext(fs.readFileSync(new URL('js/year2-orchard-'+script+'.js',root),'utf8'),env);
}
const {OrchardData,OrchardVoice,orchardFigure}=env.window;
assert.deepEqual(Object.keys(OrchardData),['0','2','3','4','5','6','7']);
const lengths=OrchardVoice.files.map(name=>{
  const bytes=fs.readFileSync(new URL('assets/year2-voice/'+name,root));
  assert.ok(name.endsWith(createHash('sha256').update(bytes).digest('hex').slice(0,10)+'.mp3'));
  return bytes.length/6;
});
const seen=new Set();
for(const [lesson,topics] of Object.entries(OrchardData)){
  assert.equal(topics.length,5);
  topics.forEach(group=>assert.equal(group.length,3));
  assert.equal(OrchardVoice.ids[lesson].length,topics.flat().length);
  topics.flat().forEach((q,index)=>{
    assert.ok(q.prompt && q.title && q.steps.length===3);
    for(const worked of [true,false]){
      const html=orchardFigure(q.visual,worked);
      assert.ok(html && !/NaN|undefined/.test(html),q.prompt);
    }
    if(q.choices){
      assert.equal(new Set(q.choices).size,q.choices.length);
      assert.ok(q.choices.includes(q.answer));
    }else assert.ok(Number.isInteger(q.answer));
    const clips=OrchardVoice.ids[lesson][index];
    assert.equal(clips.length,q.steps.length+1);
    for(const id of clips){
      const [file,start,duration]=OrchardVoice.tracks[id];
      assert.ok(start>=0 && duration>200 && start+duration<=lengths[file], 'Missing audio for '+id);
      seen.add(id);
    }
  });
}
assert.equal(seen.size,OrchardVoice.tracks.length);
console.log('Passed 35 additional examples, 70 practice questions and '+seen.size+' narration clips.');
