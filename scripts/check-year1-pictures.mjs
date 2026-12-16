import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const load = file => fs.readFileSync(new URL(file,root),'utf8');
const env = { window:{} };
for (const file of ['js/year1-questions.js','js/year1-voice.js']) vm.runInNewContext(load(file),env);
const { YearOneQuestions: units, YearOneVoice: audio }=env.window;
const duration = audio.files.map(name=>{
  const size=fs.statSync(new URL('assets/year1-voice/'+name+'.mp3',root)).size;
  return size/6; // 48 kbit/s audio, in milliseconds
});
audio.tracks.forEach(([f,start,len])=>{
  assert.ok(start>=0 && len>100 && start+len<=duration[f]+50,'Bad time range for '+audio.files[f]);
});
const check = id => assert.ok(Number.isInteger(id)&&audio.tracks[id],'Missing clip '+id);
assert.equal(Object.keys(units).length,21);
let count=0;
for (const [key,{questions}] of Object.entries(units)) {
  assert.equal(questions.length,20,key);
  const unique = new Set();
  const [steps,readings]=audio.units[key];
  assert.equal(steps.length,3);
  steps.forEach(check);
  for (const [i,q] of questions.entries()) {
    count++;
    unique.add(JSON.stringify([q.picture,q.model,q.prompt]));
    assert.ok(q.choices.includes(q.answer));
    assert.equal(new Set(q.choices).size,q.choices.length);
    assert.ok(q.working.length>=2&&q.working.every(Boolean));
    const [prompt,choices,solution]=readings[i];
    assert.equal(choices.length,q.choices.length);
    assert.ok(prompt.length && solution.length>=2);
    [...prompt,...choices,...solution].forEach(check);
    const [kind,a,b]=q.picture;
    const answer = {
      tens:()=>10*a+b, add:()=>a+b, take:()=>a-b, ducks:()=>a+b,
      pattern:()=>({c:'Circle',s:'Square',t:'Triangle'})[a[a.length%b]],
      measure:()=>a>b?'Red':'Blue',graph:()=>a>b?'Cats':'Dogs',
      coins:()=>q.picture.slice(1).reduce((sum,n)=>sum+n,0)+'c',
      clock:()=>a+(b?':30':':00')
    }[kind];
    if (key.startsWith('maths')) assert.equal(String(answer()),q.answer,key+' item '+i);
    if (kind==='pet'||kind==='book') assert.ok(fs.existsSync(new URL('assets/'+(a==='fish'?'k-maths/art/':'k-art/')+a+'.webp',root)));
  }
  assert.equal(unique.size,20,key);
}
const js=load('js/year1-pictures.js');
assert.ok(!js.includes('speechSynthesis') && !js.includes('SpeechSynthesisUtterance'));
for (const [,words] of js.slice(js.indexOf('const english ='),js.indexOf('const index = hub')).matchAll(/step\(.*?\), '([^']+)', '/g)) {
  for (const word of words.split(' ')) check(audio.tiles[word.toLowerCase().replace(/[.,?!]/g,'')]);
}
audio.counter.forEach(check);
audio.feedback.forEach(check);
console.log('Passed 21 topics, '+count+' questions, '+audio.tracks.length+' audio clips and '+duration.length+' files.');
