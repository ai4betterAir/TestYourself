// Run from the site root with node scripts/check-exam-explore.mjs.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {prediction} from '../js/exam-prompts.js';
import {working} from '../js/exam-steps.js';
import {questions} from '../js/exam-recordings.js';
import {topics} from '../js/explore-content.js';

globalThis.window={};
globalThis.document={createElement:()=>({}),head:{append(){}}};
await import('../js/reasoning-models.js');
await import('../js/reasoning-voice.js');
const {worked}=await import('../js/exam-explore.js');
const signature=q=>q.text+JSON.stringify(q.diagram);
const shapeRanges={rectShape:[4,6],squareShape:[2,5],triShape:[3,7],circleShape:[1,4]};
const files=new Set(),seen=new Set();
function audio([words,file,start,length]){
  assert.ok(words&&start>=0&&length>0,file);
  assert.ok(existsSync('assets/guide-voice/'+file),file);
  files.add(file);
}
function check(key,voice,size){
  const {lines,audio:tracks,marks,labels}=worked(key,voice,size);
  assert.equal(lines.length,3,key);
  assert.ok(lines.every(l=>l&&!/undefined|NaN|Infinity/.test(l)),key);
  if(marks){
    assert.equal(tracks.length,1);
    assert.ok(marks[1]>marks[0]&&marks[0]>0&&marks[1]*1000<tracks[0][3]);
  }else{
    assert.equal(tracks.length,3,key);
    assert.equal(labels.length,3,key);
  }
  tracks.forEach(audio);
  return lines.join(' ');
}
for(const [course,module] of Object.entries({n3:'naplan-three',n5:'naplan-five',oc:'oc-maths',sel:'reasoning-topics'})){
  const mod=await import('../js/'+module+'.js');
  const {models,voice}=mod.prepare?.(window.ReasoningModels,window.ReasoningVoice)||
    {models:window.ReasoningModels,voice:window.ReasoningVoice};
  const routes=mod.catalogue([]).index;
  assert.deepEqual([...routes.keys()].sort(),Object.keys(models.courses).sort());
  let examples=0,spoken=0;
  const unique=new Set();
  for(const topic of routes.keys()){
    const q=prediction(models,course,topic);
    const methods=models.courses[topic].split(' ');
    assert.ok(methods.includes(q.method),topic);
    assert.equal(q.steps.length,3);
    assert.ok(q.text&&q.answer&&q.steps.every(x=>x!==undefined));
    assert.doesNotMatch(JSON.stringify(q),/undefined|NaN|Infinity/);
    assert.ok(!unique.has(signature(q)),course+' '+topic);
    unique.add(signature(q));
    assert.ok(!models.set(topic,'learn').some(item=>signature(item)===signature(q)),topic);
    assert.notEqual(signature(q),signature(models.question(topic,q.method,37)),topic);
    const cues=voice.methods[q.method];
    assert.equal(cues.length,3);
    for(const [words,i,s,l] of cues)audio([words,voice.files[i],s,l]);
    if(questions[q.method]){spoken++;audio(questions[q.method]);}
    const lesson=models.explore?.plans[topic][0]||topic;
    if(topics[lesson]?.scene==='room'){
      for(const [key,[start,end]] of Object.entries(shapeRanges)){
        const variants=new Set();
        for(let n=start;n<=end;n++)variants.add(check(key,voice,n));
        assert.equal(variants.size,end-start+1);
        examples++;
      }
    }else for(const key of methods){
      check(key,voice);
      seen.add(key);
      examples++;
    }
  }
  console.log(course,routes.size,'prompts,',spoken,'recorded questions,',routes.size-spoken,'spoken hints,',examples,'examples');
}
assert.deepEqual([...seen].sort(),Object.keys(working).sort());
console.log(seen.size,'fixed examples plus 4 adjustable shapes,',files.size,'recordings');
