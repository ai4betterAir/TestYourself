// Run from the site root with node scripts/check-upper-explore.mjs.
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {exampleClip,prompts} from '../js/upper-explore.js';
import {steps,marks} from '../js/upper-explore-steps.js';

globalThis.window={};
globalThis.document={createElement:()=>({}),head:{append(){}}};
for(const name of ['maths-path','maths-guides','maths-methods','maths-coach','year4-models','year4-guides',
  'year5-models','year5-guides','ridge-voice','summit-voice','guide-voice','spiral-voice','pilot-voice']){
  await import('../js/'+name+'.js');
}

function audio([file,start,length]){
  assert.ok(file&&existsSync('assets/guide-voice/'+file),file);
  assert.ok(start>=0&&length>0);
}
const seen=new Set();
for(const year of [4,5,6]){
  const {plans,content}=await import('../js/year'+year+'-explore.js');
  assert.deepEqual(Object.keys(prompts[year]).sort(),Object.keys(plans).sort());
  let count=0;
  for(const t of window.mathsPath(year)){
    const guide=window.MathsGuide(String(year),t.i,t.op);
    const [index,hint]=prompts[year][guide.route];
    const q=guide.groups[index][0];
    const [,methods,key]=plans[guide.route];
    assert.ok(q.prompt&&(hint||q.focus)&&q.steps.length===3);
    assert.ok(q.steps.every(s=>s.label&&s.sum));
    const challenge=guide.explore(key);
    assert.ok(q.prompt!==challenge.prompt||q.visual!==challenge.visual);
    const banks=year===4?[window.RidgeVoice]:year===5&&t.op!=='divide'?[window.SummitVoice]:
      [window.PilotVoice,window.SpiralVoice,window.GuideVoice];
    const bank=banks.find(b=>b.ids[q.narration]);
    const clips=bank.ids[q.narration];
    assert.equal(clips.length,4,q.narration);
    assert.ok(!clips.slice(1).includes(clips[0]));
    for(const id of clips){
      const [f,s,l]=bank.tracks[id];
      audio([bank.files[f],s,l]);
    }
    for(const method of methods.split(' ')){
      const {external}=exampleClip(method,content);
      audio(external);
      const lines=steps[method];
      assert.equal(lines.length,3,method);
      assert.equal(new Set(lines).size,3);
      assert.ok(lines.every(line=>line.length>10&&!/undefined|NaN|Infinity/.test(line)));
      const [a,b]=marks[method];
      assert.ok(a>0&&a<b&&b*1000<external[2],method);
      count++;
      seen.add(method);
    }
  }
  console.log('Year',year,Object.keys(plans).length,'Think first activities and',count,'three-step examples');
}
assert.deepEqual([...seen].sort(),Object.keys(marks).sort());
console.log(seen.size,'different example recordings with valid read-along markers');
