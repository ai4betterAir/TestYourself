// Run from the repository root with Node. No network or paid API is needed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const context = vm.createContext({window: {}});
for (const name of ['design/year1', ...[
  'early-lessons', 'year23-lessons', 'year45-lessons', 'year6-lessons',
  'year1-models','year1-guides','branches-voice',
  'kindergarten-guides','kindergarten-pictures','sprouts-voice','maths-methods', 'maths-path', 'maths-coach', 'spiral-voice', 'pilot-voice', 'maths-guides', 'lesson-clues', 'k-narration',
  'guide-voice', 'readers-voice', 'hints-voice', 'early-voice'
].map(x => 'js/' + x)]) {
  vm.runInContext(readFileSync(name + '.js', 'utf8'), context);
}
const { MathsGuide, mathsPath, GuideVoice, ReadersVoice, HintsVoice, LessonClues,
  EarlyVoice, BranchesVoice, SproutsVoice, SpiralVoice, PilotVoice, checkMathsEntry, kVoice } = context.window;
const data = vm.runInContext('({K:kindergartenActivities,1:year1Topics,...year23Lessons,...year45Lessons,...year6Lessons})', context);
let count = 0;
for (const bank of [GuideVoice, ReadersVoice, HintsVoice, EarlyVoice, BranchesVoice, SproutsVoice, SpiralVoice, PilotVoice]) {
  const durations = bank.files.map(name => {
    const bytes = readFileSync('assets/guide-voice/' + name);
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0,10);
    assert(name.endsWith('-' + hash + '.mp3'), name);
    return bytes.length / 5; // constant 40 kilobits per second
  });
  bank.tracks.forEach(([index, start, length], i) => {
    assert(start >= 0 && length > 250 && start + length <= durations[index],
      bank.files[index] + ' track ' + i);
    count++;
  });
}
for (const [id, [file]] of Object.entries(kVoice)) {
  if (!file.startsWith('masrur-')) assert(EarlyVoice.tracks[EarlyVoice.ids['km:' + id]], id);
}
for (const id of ['fish0','fish1','fish2','fishHint']) assert(EarlyVoice.tracks[EarlyVoice.ids[id]]);
for (const id of ['recall','well','again']) assert(HintsVoice.tracks[HintsVoice.ids[id]]);
let lessons = 0;
for (const year of 'K123456') {
  for (const subject of ['english','reading','vocabulary','science','general-knowledge']) {
    if (subject === 'english' && 'K1'.includes(year) || year === '1' && subject === 'reading') continue;
    const group = subject === 'general-knowledge' ? 'gk' : subject;
    const rows = year === '1' ? data[year].filter(t => t.id.startsWith(group + '-')) : data[year][subject];
    const clues = LessonClues[year][subject];
    assert.equal(rows.length, clues.length, year + subject);
    rows.forEach((row, i) => {
      const key = [year,subject,i].join('-');
      const [target, foil, clue] = clues[i];
      const model = year === 'K' ? row[1] : row.lesson.model;
      assert(target && foil && target !== foil && clue, key);
      lessons++;
      if (key === 'K-reading-0') return;
      assert(model.toLowerCase().includes(target.toLowerCase()), key);
      const item = ReadersVoice.ids[key];
      assert(item.reason && item.clips.length === 3 && item.clips.every(j => ReadersVoice.tracks[j]), key);
      assert(HintsVoice.tracks[HintsVoice.ids[key]], key);
    });
  }
}
for (const [input, answer] of [['3 / 4','.75'],['.75','6/8'],['2 1/4','2.25'],['21,003','21003'],['−5','-5']]) {
  assert(checkMathsEntry(input,answer),input);
}
for (const invalid of ['1/0','1,2','3..5','0x2','2+0','2.0001','1/2','',null]) {
  assert(!checkMathsEntry(invalid,'2'),String(invalid));
}
const signature=q=>q.prompt+'|'+q.visual;
const banks=[BranchesVoice,SproutsVoice,GuideVoice,SpiralVoice,PilotVoice];
function validate(q,id){
  if('K12'.includes(id[0])){
    assert(!/^[-−]/.test(q.answer),id+' '+q.prompt);
    if(q.key==='subNear'){
      const [x,z]=q.prompt.match(/[0-9]+/g).map(Number);
      assert(x>=Math.ceil(z/10)*10,id+' '+q.prompt);
    }
  }
  assert(q.choices.includes(q.answer) && new Set(q.choices).size === 3, id);
  for (let i=0;i<3;i++) for(let j=i+1;j<3;j++){
    assert(!checkMathsEntry(q.choices[i],q.choices[j]),'Equivalent options '+id);
  }
  assert(q.steps.length===3 && q.steps.every(s=>s.label && s.sum) && q.visual && q.solved,id);
  const bank=banks.find(b=>b.ids[q.narration]);
  assert(bank,q.narration);
  const clips=bank.ids[q.narration];
  assert(clips.length===4 && clips.every(j=>bank.tracks[j]),id);
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)),id);
}
// Check independently calculated answers and keep each authored example
// paired with its own narration, even if an earlier topic changes.
const kindergartenAnswers=[
  '0 2 3 4 5 7 9 10 13 20','3 3 Star Star Equal 10 12 15 3 4',
  '2 3 4 5 6 7 8 9 3 4','1 2 2 0 4 4 5 6 3 7','4 6 6 2 3 2 4 3 4 1',
  '3 4 3 5 Sphere Cube Cylinder Star Flower Apple',
  '2 3 Circle Circle Triangle Triangle Square Triangle Square Circle',
  '3 5 2 3 Apple Apple Afternoon 2 3 3'
];
const {KModels,KPictures}=context.window;
mathsPath('K').forEach(({i,op,methods},topic)=>{
  const models=MathsGuide('K',i,op).groups.map(group=>group[0]);
  assert.equal(models.map(q=>q.answer).join(' '),kindergartenAnswers[topic]);
  models.forEach((q,g)=>{
    assert.equal(KModels[topic][g][0],methods[g]);
    assert.equal(q.narration,'sprout-'+topic+'-'+g);
    assert.equal(q.frames.length,4);
    assert.equal(q.visual,q.frames[0]);
    assert.equal(q.solved,q.frames[3]);
    if(q.key==='kHidden'){
      assert.equal(q.visual.match(/Lift cover/g).length,Number(q.answer));
      assert(!q.solved.includes('Lift cover'));
    }
    if(q.key==='kShare'||q.key==='kLeft'){
      for(const frame of q.activity.frames){
        assert.equal(frame.match(/<img /g).length,KModels[topic][g][1][0]);
      }
    }
  });
});
assert.equal(KPictures.startingCheck().map(item=>item.q.answer).join(' '),'5 Apple 3 4');
const yearOneAnswers=[
  '12|24|4|14|41|67|89|100|110|112','6|9|3|12|15|15|17|54|44|73',
  '5|6|3|4|8|9|37|35|41|14','4|6|8|12|15|25|30|60|20|6',
  '3|4|3|6|3|8|5|10|6|1','3|4|6|B|C|Square|Circle|Apple|Star|Flower',
  '4|7|2|4|6|8|3|2|5|7','10c|15c|35c|50c|85c|35c|15c|40c|30c|25c',
  '3:00|8:00|12:00|2:30|7:30|11:30|4:30|7:00|12:30|90',
  '3|4|7|2|5|7|14|6|6|19','8|5|5|13|8|14|25|6|18|28'
];
const {Y1Models,YearOne}=context.window;
mathsPath('1').forEach(({i,op,methods},topic)=>{
  const models=MathsGuide('1',i,op).groups.map(group=>group[0]);
  assert.equal(models.map(q=>q.answer).join('|'),yearOneAnswers[topic]);
  models.forEach((q,g)=>{
    const [key,[a,b],prompt,...lines]=Y1Models[topic][g];
    assert.equal(key,methods[g]);
    assert.equal(q.prompt,prompt);
    assert.equal(q.steps.map(s=>s.label).join('|'),lines.join('|'));
    assert.equal(q.narration,'branch-'+topic+'-'+g);
    assert.equal(q.frames.length,4);
    assert.equal(q.visual,q.frames[0]);
    assert.equal(q.solved,q.frames[3]);
    if(q.activity){
      q.activity.frames.forEach((frame,step)=>{
        const count=(frame.match(/<img /g)||[]).length;
        if(key==='yMake'){
          assert.equal(count,a%10+b);
          assert.equal(frame.split('yf-ten')[1].match(/<img /g).length,a%10+step);
        }else{
          assert.equal(count,a);
          assert.equal((frame.split('yf-plates')[1].match(/<img /g)||[]).length,b*step);
        }
      });
    }
  });
});
assert.equal(YearOne.startingCheck().map(item=>item.q.answer).join(' '),'4 41 15 9');
let sections=0;
for(const year of 'K123456'){
  const route=mathsPath(year);
  assert.equal(route.length,[8,11,12,11,12,15,16]['K123456'.indexOf(year)]);
  assert.equal(new Set(route.map(t=>t.href)).size,route.length);
  if(Number(year)>=2)assert.equal(route.filter(s=>['add','subtract','multiply','divide'].includes(s.op)).length,4);
  const taught=new Set();
  for(const {i,op,methods,topic} of route){
    const id=year+'/'+topic[0];
    const unit=MathsGuide(year,i,op||null);
    assert.equal(unit.title,topic[0],id);
    assert.equal(unit.groups.length,10,id);
    unit.groups.forEach((group,g)=>{
      assert.equal(group.length,3,id);
      for(const q of group){
        assert(q.key===methods[g] && q.g===g,id);
        validate(q,id);
        assert(!taught.has(signature(q)),id);
        taught.add(signature(q));
      }
    });
    const attempts=new Set();
    for(let attempt=0;attempt<4;attempt++){
      const seen=new Set(unit.groups.flat().map(signature));
      const test=unit.test();
      assert.equal(test.length,20,id);
      test.forEach((q,n)=>{
        assert(q.key===methods[Math.floor(n/2)] && q.narration===q.key,id);
        validate(q,id);
        assert(!seen.has(signature(q)),id);
        seen.add(signature(q));
      });
      attempts.add(test.map(signature).join('|'));
    }
    assert.equal(attempts.size,4,id);
    sections++;
  }
}
for(const [y,i,op,expected] of [
  ['5',1,'divide','8 12 123 117 104 136 7 5 105 7'],
  ['6',1,'percent','20 20 84 54 67.5 25% 35% 80 180 320']
]){
  const models=MathsGuide(y,i,op).groups.map(group=>group[0]);
  assert.equal(models.map(q=>q.answer).join(' '),expected);
  assert(models.every(q=>PilotVoice.ids[q.narration]));
}
console.log('Verified',lessons,'guided lessons,',sections,'Maths sections,',sections*10,
  'examples,',sections*20,'practice questions,',sections*80,'test questions and',count,'voice clips.');
