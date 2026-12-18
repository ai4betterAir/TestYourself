// Run with node scripts/check-year5-explore.mjs from the site root.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {topics,files,rules} from '../js/explore-content.js';
import {examples,recordings} from '../js/explore-worked.js';
import {bank,strategies,introductions} from '../js/year6-explore-content.js';
import {figure} from '../js/explore-figures.js';

globalThis.document={createElement:()=>({}),head:{append(){}}};
globalThis.window={};
const {plans,interactive}=await import('../js/year5-explore.js');
for(const script of ['maths-path','year5-models','year5-guides','summit-voice','maths-methods','maths-coach','maths-guides','guide-voice','spiral-voice','pilot-voice']){
  await import('../js/'+script+'.js');
}
function audio(files,[index,start,duration]){
  assert.ok(start>=0 && duration>0);
  assert.ok(existsSync('assets/guide-voice/'+files[index]),files[index]);
}
const routes=window.mathsPath(5);
assert.equal(routes.length,15);
assert.deepEqual(routes.map(t=>t.op||String(t.i)).sort(),Object.keys(plans).sort());
let cards=0;
for(const t of routes){
  const guide=window.MathsGuide(5,t.i,t.op);
  const [id,methods,key]=plans[guide.route];
  const intro=introductions[id]||topics[id];
  assert.equal(intro.tracks.length,2);
  for(const track of intro.tracks)audio(introductions[id]?bank:files,track);
  const draw=i=>interactive(intro.scene,i,guide.route)||figure(id,intro.scene,i);
  const frames=draw(0).choices.map((_,i)=>draw(i));
  assert.ok(frames.length>=3);
  assert.equal(new Set(frames.map(f=>f.drawing)).size,frames.length,t.href);
  for(const f of frames){
    assert.ok(f.description && f.equation);
    assert.doesNotMatch(f.drawing+f.equation,/NaN|undefined|Infinity/);
  }
  for(const method of methods.split(' ')){
    const rule=strategies[method]||rules[method];
    assert.ok(rule.formula && rule.result && rule.why,method);
    audio(rule.example?bank:recordings,(rule.example||examples[method]).slice(1));
    cards++;
  }
  const q=guide.explore(key);
  assert.equal(q.steps.length,3);
  assert.ok(q.visual);
  assert.equal(new Set(q.choices).size,3);
  assert.doesNotMatch(JSON.stringify(q),/NaN|undefined|Infinity/);
  assert.equal(q.choices.filter(a=>a===q.answer).length,1);
  const voice=[window.SummitVoice,window.PilotVoice,window.SpiralVoice,window.GuideVoice].find(v=>v.ids[q.narration]);
  assert.equal(voice.ids[q.narration].length,4);
  for(const track of voice.ids[q.narration])audio(voice.files,voice.tracks[track]);
  const unique=item=>item.prompt!==q.prompt || item.visual!==q.visual;
  assert.equal(guide.groups.length,10);
  assert.equal(guide.groups.flat().length,30);
  assert.ok(guide.groups.flat().every(unique));
  for(let n=0;n<4;n++){
    const test=guide.test();
    assert.equal(test.length,20);
    assert.ok(test.every(unique));
  }
}
console.log(`Checked ${routes.length} Year 5 topic sheets, ${cards} worked examples, diagrams, audio and independent checks.`);
