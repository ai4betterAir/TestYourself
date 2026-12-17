// Run from the repository root with Node. No network or paid API is needed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const context = vm.createContext({window: {}});
for (const name of ['design/year1', ...[
  'early-lessons', 'year23-lessons', 'year45-lessons', 'year6-lessons',
  'column-arithmetic','carry-voice','group-arithmetic','group-voice','year5-models','year5-guides','summit-voice',
  'year4-models','year4-guides','ridge-voice',
  'year3-models','year3-guides','canopy-voice',
  'year2-models','year2-guides','grove-voice',
  'year1-models','year1-guides','branches-voice',
  'kindergarten-guides','kindergarten-pictures','sprouts-voice','maths-methods', 'maths-path', 'maths-coach', 'spiral-voice', 'pilot-voice', 'maths-guides', 'lesson-clues', 'k-narration',
  'guide-voice', 'readers-voice', 'hints-voice', 'early-voice'
].map(x => 'js/' + x)]) {
  vm.runInContext(readFileSync(name + '.js', 'utf8'), context);
}
const { GroupArithmetic, GroupVoice, CarryVoice, MathsGuide, mathsPath, GuideVoice, ReadersVoice, HintsVoice, LessonClues,
  EarlyVoice, SummitVoice, RidgeVoice, CanopyVoice, GroveVoice, BranchesVoice, SproutsVoice, SpiralVoice, PilotVoice, checkMathsEntry, kVoice } = context.window;
const data = vm.runInContext('({K:kindergartenActivities,1:year1Topics,...year23Lessons,...year45Lessons,...year6Lessons})', context);
let count = 0;
for (const bank of [GroupVoice,CarryVoice,GuideVoice, ReadersVoice, HintsVoice, EarlyVoice, SummitVoice, RidgeVoice, CanopyVoice, GroveVoice, BranchesVoice, SproutsVoice, SpiralVoice, PilotVoice]) {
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
const banks=[SummitVoice,RidgeVoice,CanopyVoice,GroveVoice,BranchesVoice,SproutsVoice,GuideVoice,SpiralVoice,PilotVoice];
// Column diagrams use the same operands in Learn, Practice and Test review.
function checkColumns(q){
  const {a,b,add}=q.column;
  const {columns,exchanges,steps,render,speech}=context.window.ColumnArithmetic.create(q);
  const total=add?a+b:a-b;
  assert.equal(Number(q.answer),total);
  assert(speech.every(group=>group.length>0));
  let written='',moved=0;
  speech.forEach((group,i)=>{
    for(const cue of group){
      const k=cue.audioKey;
      assert.equal(cue.stage,i+1);
      assert(CarryVoice.tracks[CarryVoice.ids[k]],'Missing Masrur recording '+k);
      if(cue.transfer)moved++;
      assert.equal(cue.moved,moved);
      if(k.startsWith('write'))written=k.split('.')[1]+written;
      const view=render(cue.stage,cue);
      assert.equal((view.match(/class="ca-transfer/g)||[]).length,moved);
      if(!cue.complete)assert(view.includes(' = ?</div>'));
    }
  });
  assert.equal(written,String(total));
  assert.equal(moved,exchanges.length);

  assert.equal(columns.reduce((v,c,i)=>v+c.total%10*10**i,0),total);
  assert.equal(steps.length,3);
  assert(steps.every(s=>s && !/[a-z]/i.test(s.replace(/<[^>]+>/g,''))),q.key);
  const work=columns.map(c=>c.x+(add?c.y:0));
  const value=()=>work.reduce((sum,v,i)=>sum+v*10**i,0);
  for(const {from,to} of exchanges){
    assert.equal(to-from,add?1:-1);
    assert(work[from]>=(add?10:1));
    work[from]-=add?10:1;
    work[to]+=add?1:10;
    assert.equal(value(),add?total:a);
  }
  columns.forEach((c,i)=>assert.equal(work[i]-(add?0:c.y),c.total%10));
  for(let phase=0;phase<=3;phase++){
    const svg=render(phase);
    assert(!/NaN|undefined|Infinity/.test(svg));
    assert.equal((svg.match(/class="ca-transfer/g)||[]).length,exchanges.filter(e=>e.stage<=phase).length);
    if(!phase)assert(svg.includes(' = ?</div>')&&!svg.includes('<circle'));
    if(phase===3)assert(svg.includes(' = '+total.toLocaleString('en-AU')+'</div>'));
  }
}
const sketch=context.window.ColumnArithmetic.create(MathsGuide('3',1,'add').groups[4][0]);
assert.equal(sketch.steps[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(),'3 + 4 = 7 7 + 1 = 8');
assert.equal(sketch.exchanges.length,1);
const acrossZero=context.window.ColumnArithmetic.create(MathsGuide('3',1,'subtract').groups[6][0]);
assert.equal(acrossZero.exchanges.map(e=>e.from+'→'+e.to).join(' '),'2→1 1→0');
// Practice question 10 must name both addends and the carried ten.
const practiceTen=MathsGuide('3',1,'add').groups[4][2];
const {speech,promptKey}=context.window.ColumnArithmetic.create(practiceTen);
assert.equal(promptKey,'ask349+136');
assert(CarryVoice.tracks[CarryVoice.ids[promptKey]]);
assert.equal(speech.flat().map(c=>c.audioKey).join(' '),
  'place0 9+6 split0.5 write0.5 carry0 place1 4+3 include1 7+1 write1.8 place2 3+1 write2.4 answer485');
assert.equal(acrossZero.speech.flat().filter(c=>c.transfer).map(c=>c.audioKey).join(' '),'trade1 trade0');
function checkGroups(q,id){
  const {result,steps,speech,render}=GroupArithmetic.create(q);
  const tag=id+' '+q.key+' '+JSON.stringify(q.grouping);
  assert.equal(result,Number(String(q.answer).replaceAll(',','')),tag);
  assert.equal(render(0),q.visual,tag);
  let frame=-1;
  speech.forEach((cues,i)=>{
    assert(cues.length && steps[i],tag);
    for(const cue of cues){
      const k=cue.audioKey,bank=k.startsWith('ga:')?GroupVoice:CarryVoice;
      assert(bank.tracks[bank.ids[k]],tag+' missing '+k);
      assert.equal(cue.stage,i+1,tag);
      assert(cue.frame>=frame && cue.frame<=frame+1,tag);
      if(frame!==cue.frame)assert(!/NaN|undefined|Infinity/.test(render(i+1,cue)),tag);
      frame=cue.frame;
    }
  });
}
// A carry over a zero and a zero in the quotient must each get their own turn.
const productWalk=GroupArithmetic.create(MathsGuide('5',1,'multiply').groups[4][0]);
const productScript=productWalk.speech.flat().map(c=>c.audioKey).join(' ');
assert(productScript.includes('ga:8x2 ga:digitpair 10 ga:plus 6 ga:digit6 ga:move1 ga:0x2 ga:extra1 0+1'));
assert(productScript.includes('ga:tens ga:shift ga:by3'));
const divisionWalk=GroupArithmetic.create(MathsGuide('4',1,'divide').groups[9][0]);
const zeroStep=divisionWalk.speech[1].find(c=>c.audioKey==='ga:zeroQ');
assert(divisionWalk.render(2,zeroStep).includes('14 ÷ 24 → 0'));
assert(divisionWalk.speech[2].some(c=>c.audioKey==='ga:down4'));
assert.equal(divisionWalk.result,306);
function validate(q,id){
  if(q.grouping)checkGroups(q,id);
  if(q.column)checkColumns(q);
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
const yearTwoAnswers=[
  '42|126|305|80|370|14|300|492|13|1000','25|33|35|75|358|73|382|417|625|187',
  '23|36|14|55|223|35|115|283|215|234','6|20|60|15|24|21|40|36|8|31',
  '5|3|6|4|6|6|7|9|2|6','1/2|1/4|3/4|5/8|5/8|2|6|5|9|20',
  '9|12|235|52|550|350|300|200|80|400','3:15|8:45|11:55|10:15|35|85|20|65|$1.15|35',
  '5|6|6|C|B|Right|Left|Right|Down|10','4|6|14|6|8|12|6|55|12|4',
  '12|30|54|94|275|12|25|16|13|32','39|35|35|74|13|6|84|179|53|133'
];
const {Y2Models,YearTwo}=context.window;
mathsPath('2').forEach(({i,op,methods},topic)=>{
  const groups=MathsGuide('2',i,op).groups;
  assert.equal(groups.map(group=>group[0].answer).join('|'),yearTwoAnswers[topic]);
  groups.forEach(([q,...practice],g)=>{
    const [key,[a,b],prompt,...labels]=Y2Models[topic][g];
    assert.equal(key,methods[g]);
    assert.equal(q.narration,'grove-'+topic+'-'+g);
    assert.equal(q.prompt,prompt);
    assert.equal(q.steps.map(s=>s.label).join('|'),labels.join('|'));
    for(const item of [q,...practice]){
      assert.equal(item.frames.length,4);
      assert.equal(item.visual,item.frames[0]);
      assert.equal(item.solved,item.frames[3]);
    }
    for(const frame of q.activity?.frames||[]){
      if(['zShare','zPack','zLeft','zBoxes'].includes(key)){
        assert.equal(frame.match(/class="zt-dot"/g).length,a);
      }
      if(frame.includes('zt-places')){
        const columns=frame.split('class="zt-rods"').slice(1);
        assert.equal(columns.length,3);
        const value=columns.reduce((sum,col,i)=>sum+(col.split('</div>')[0].match(/<i>/g)||[]).length*[100,10,1][i],0);
        assert.equal(value,topic===1?a+b:a,'Exchange changed value for '+key);
      }
    }
    if(topic===4 && (g===4||g===5)){
      assert.equal(q.solved.match(/class="zt-mat"/g).length,g===4?4:6);
    }
  });
});
assert.equal(YearTwo.startingCheck().map(item=>item.q.answer).join(' '),'25 33');
const yearThreeAnswers=[
  '642|3057|800|12|4092|10002|360|1800|10000|4550',
  '88|113|345|577|383|625|1133|3963|6244|2235',
  '52|16|264|423|316|354|145|2325|2234|4600',
  '20|24|80|42|48|72|69|322|496|2448',
  '6|8|21|32|26|108|3|8|9|10',
  '1/4|3/5|7/8|1/3|5/8|4|5/8|4/10|27|40',
  '345|2350|145|1270|24|20|84|6|6|68',
  'Acute|Right|Obtuse|East|West|East|(2, 3)|(4, 4)|(2, 2)|(2, 4)',
  '8:25|10:47|40|12:30|97|3:25|6|$3.55|$7.00|4',
  '8|25|25|140|40|Blue|Blue|10|4|9','48|77|290|371|110|20|276|38|30|6'
];
const {Y3Models,YearThree}=context.window;
mathsPath('3').forEach(({i,op,methods},topic)=>{
  const groups=MathsGuide('3',i,op).groups;
  assert.equal(groups.map(group=>group[0].answer).join('|'),yearThreeAnswers[topic]);
  groups.forEach(([q,...practice],g)=>{
    const [key,[a,b],prompt,...labels]=Y3Models[topic][g];
    assert.equal(key,methods[g]);
    assert.equal(q.narration,'canopy-'+topic+'-'+g);
    assert.equal(q.prompt,prompt);
    assert.equal(q.steps.map(s=>s.label).join('|'),labels.join('|'));
    for(const item of [q,...practice]){
      assert.equal(item.frames.length,4);
      assert.equal(item.visual,item.frames[0]);
      assert.equal(item.solved,item.frames[3]);
    }
    for(const frame of q.activity?.frames||[]){
      if(topic===4)assert.equal(frame.match(/<i>/g).length,a);
      if(['tAddColumn','tSubColumn','tZero'].includes(key)){
        const band=frame.split('class="tc-band"')[topic===1?4:2];
        const value=[...band.matchAll(/<b [^>]+>([0-9]*)<\/b>/g)].reduce((n,m)=>10*n+Number(m[1]),0);
        assert.equal(value,topic===1?a+b:a,'Exchange changed the total for '+key);
      }
    }
    if(topic===4 && (g===7||g===8)){
      assert.equal(q.solved.match(/class="tc-tray[ "]/g).length,g===7?8:9);
      assert.equal(q.solved.includes('tc-loose'),g===7);
    }
    if(q.activity?.trial){
      assert.equal(q.visual.match(/<i class=/g).length,20);
      assert.equal(q.visual.match(/>B<\/i>/g).length,a+b);
    }
  });
});
assert.equal(YearThree.startingCheck().map(item=>item.q.answer).join(' '),'145 42');
// Check the Year 4 models against worked answers independent of the generator.
const yearFourAnswers=[
  '32416|50602|60000|17|50890|26500|74000|100000|97500|99500',
  '5900|12780|3455|9000|4815|22175|60000|24620|26424|325',
  '4400|15120|4239|184|2516|7544|31725|53215|33250|47640',
  '72|144|252|1248|9624|384|888|2380|2852|14688',
  '24|100|108|216|527|5|169|28|13|306',
  '6|42|8|Even|Yes · exact|5|12|24|12|2',
  '3/5|6|7/4|2|13/5|8/7|8/8|3/4|45|70',
  '0.40|0.37|0.06|0.50|0.05|2.80|1.77|6.43|2.33|2.65',
  '245|3750|50|126|12|12|172|56|24|234',
  '(6, 5)|(8, 4)|East|North|55|55|132|50|67|80',
  '9:15|16:35|70|13:20|13:47|$7.85|$6.60|$14.50|6|$46.50',
  '25|140|60|450|9|60|5/10|3/7|2/6|6/10',
  '252|76|65|320|57|24|46|36|$288.75|583'
];
const {Y4Models,Y4Cues,YearFour}=context.window;
assert.equal(YearFour.startingCheck().map(item=>item.q.answer).join(' '),'252 100');
mathsPath('4').forEach(({i,op,methods},topic)=>{
  const groups=MathsGuide('4',i,op).groups;
  assert.equal(groups.map(group=>group[0].answer).join('|'),yearFourAnswers[topic]);
  groups.forEach(([q,...practice],g)=>{
    const [key,[a,b],prompt,...labels]=Y4Models[topic][g];
    assert.equal(key,methods[g]);
    assert.equal(q.narration,'ridge-'+topic+'-'+g);
    assert.equal(q.prompt,prompt);
    assert.equal(q.steps.map(s=>s.label).join('|'),labels.join('|'));
    for(const item of [q,...practice]){
      assert.equal(item.frames.length,4);
      assert.equal(item.visual,item.frames[0]);
      assert.equal(item.solved,item.frames[3]);
      assert(RidgeVoice.ids[item.narration]);
      if(item!==q){
        const [,question,...steps]=Y4Cues[key];
        assert.equal(item.prompt,question);
        assert.equal(item.steps.map(s=>s.label).join('|'),steps.join('|'));
      }
    }
    if(key==='rAddCol'||key==='rSubCol'){
      const adding=key==='rAddCol';
      const frames=q.activity.frames;
      if(adding)assert(!q.visual.includes('<span>=</span>'));
      for(const frame of frames.slice(adding?1:0)){
        const band=frame.split('class="rf-band"')[adding?4:2];
        const value=[...band.matchAll(/<b[^>]*>([0-9]+)<\/b>/g)].reduce((n,m)=>10*n+Number(m[1]),0);
        assert.equal(value,adding?a+b:a,'An exchange changed the total');
      }
    }
    if(key==='rSeat'&&g===5){
      assert(q.solved.includes('240')&&q.solved.includes('144')&&q.solved.includes('384'));
      assert(q.solved.includes('400 − 16'));
    }
    if(key==='rScale')assert(q.steps[2].label.startsWith('Nine books')&&q.solved.includes('9 per step'));
    if(key==='rOrchard'){
      assert.equal(practice[0].answer,'540');
      assert(practice[0].solved.includes('576 − 36 = 540'));
    }
  });
});
const yearFiveAnswers=[
  '305042|80000|740308|4007015|1000000|375000|2490000|9000000|4150000|10000000',
  '63000|63410|67121|630000|652034|526803|1000000|246980|311275|63755',
  '48000|65865|414|35557|216336|438425|415247|561238|487350|681515',
  '744|8424|1200|3304|13056|80000|34424|89928|86508|434652',
  '8|12|123|117|104|136|7|5|105|7',
  '0|Prime · 2 factors|169|5|Composite · more than 2|18|36|42|120|12',
  '3/4|8/3|7/8|1/2|19/15|5/8|150|19/8|70|157.5',
  '0.307|0.045|0.609|0.875|4.425|2.362|304.7|0.485|$60.00|2.75',
  '24|18|41|42|168|60|25%|6|120|144',
  '20|49|27|84|33|49|15|250|54|120',
  '27|61|58|138|49|153|11|16|19|30',
  '3.265|14:35|00:35|15|117|384|160|10|60|12',
  '(7, 7)|(7, 6)|65|125|Isosceles|Scalene|69|120|4|174',
  '35|40|9|6|17|8|16|30|4|3/10',
  '332|1440|26|31|90|147|912|42|132|2'
];
const {Y5Models,Y5Cues,YearFive}=context.window;
assert.equal(YearFive.startingCheck().map(item=>item.q.answer).join(' '),'3/4 90000');
mathsPath('5').forEach(({i,op,methods},topic)=>{
  const groups=MathsGuide('5',i,op).groups;
  assert.equal(groups.map(group=>group[0].answer).join('|'),yearFiveAnswers[topic]);
  groups.forEach(([q,...practice],g)=>{
    if(op==='divide'){
      assert.equal(q.narration,'div5-'+g);
      if(g===3)for(const item of practice){
        const match=item.prompt.match(/Share ([0-9,]+) equally among (\d+) groups/);
        const dividend=Number(match[1].replaceAll(',','')),divisor=Number(match[2]);
        assert(dividend>=1000&&dividend<10000&&divisor<10);
        assert.equal(Number(item.answer)*divisor,dividend);
        assert.equal(item.activity.frames.length,4);
      }
      return;
    }
    const [key,[a,b],prompt,...labels]=Y5Models[topic][g];
    assert.equal(key,methods[g]);
    assert.equal(q.narration,'summit-'+topic+'-'+g);
    assert.equal(q.prompt,prompt);
    assert.equal(q.steps.map(s=>s.label).join('|'),labels.join('|'));
    for(const item of [q,...practice]){
      assert.equal(item.frames.length,4);
      assert.equal(item.visual,item.frames[0]);
      assert.equal(item.solved,item.frames[3]);
      assert(SummitVoice.ids[item.narration]);
      if(item!==q){
        const [,question,...steps]=Y5Cues[key];
        assert.equal(item.prompt,question);
        assert.equal(item.steps.map(s=>s.label).join('|'),steps.join('|'));
      }
    }
    if(key==='vAddCol'||key==='vSubCol'){
      const adding=key==='vAddCol';
      for(const frame of q.activity.frames.slice(adding?1:0)){
        const band=frame.split('class="rf-band"')[adding?4:2];
        const value=[...band.matchAll(/<b[^>]*>([0-9]+)<\/b>/g)].reduce((n,m)=>10*n+Number(m[1]),0);
        assert.equal(value,adding?a+b:a,'A Year 5 exchange changed the total');
      }
    }
    if(key==='vMixed')assert(checkMathsEntry('1 5/8',practice[0].answer));
    if(key==='vFifteen')assert.equal(practice[0].answer,'54');
    if(key==='vTankLitres')assert(q.solved.includes('30 L used')&&q.solved.includes('150 L left'));
    if(key==='vTankWater')assert(q.solved.includes('22.5 L used')&&q.solved.includes('157.5 L left'));
  });
});
let sections=0;
for(const year of 'K123456'){
  const route=mathsPath(year);
  assert.equal(route.length,[8,11,12,11,13,15,16]['K123456'.indexOf(year)]);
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
        if(['multiply','divide','share'].includes(op))assert(q.grouping,id+' '+q.key);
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
        if(['multiply','divide','share'].includes(op))assert(q.grouping,id+' '+q.key);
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
