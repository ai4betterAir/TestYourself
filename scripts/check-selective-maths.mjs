import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import vm from 'node:vm';

const context=vm.createContext({window:{}});
for(const mod of ['year3to5-bank','year5-tests','year6-bank','selective-mr-extra-bank','reasoning-voice','reasoning-models']){
  vm.runInContext(readFileSync('js/'+mod+'.js','utf8'),context);
}
// The legacy integration registers additional book topics during page parsing.
context.document={write:tag=>{
  const file=tag.match(/src="([^"]+)"/)[1];
  vm.runInContext(readFileSync(file,'utf8'),context,{filename:file});
}};
vm.runInContext(readFileSync('js/selective-reading-quick-integrate.js','utf8'),context);
const {ReasoningModels:models,ReasoningVoice:voice,TY_YEARS345,TY_YEAR5_TESTS,TY_YEAR6,SKILLUP_MR_EXTRA}=context.window;
const ids=[...new Set([TY_YEARS345.topics[5],TY_YEAR5_TESTS.topics,TY_YEAR6.topics,SKILLUP_MR_EXTRA.topics].flat().map(row=>row[0]))].filter(id=>id!=='mixed');
// Preserve the original pattern link after the book bank combines it with algebra.
if(!ids.includes('sel_patterns'))ids.push('sel_patterns');
assert.deepEqual(Object.keys(models.courses).sort(),ids.sort());
const duration=voice.files.map(file=>{
  const data=readFileSync('assets/guide-voice/'+file);
  assert.ok(file.endsWith('-'+createHash('sha256').update(data).digest('hex').slice(0,10)+'.mp3'));
  return data.length/5;
});
const firstDecimal=models.set('decimals','learn')[0];
assert.equal(firstDecimal.text,voice.example.question);
assert.deepEqual([...firstDecimal.steps],['537/100 + 61/100','537 + 61 = 598','598 ÷ 100 = 5.98']);
assert.equal(voice.example.cues.length,3);
for(const [text,f,start,len] of voice.example.cues)assert.ok(text&&start>=0&&len>200&&start+len<duration[f],text);
const methods=new Set();
let total=0;
const canonical=s=>{
  const m=s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
  return m?Number(m[1]||0)+Number(m[2])/Number(m[3]):isFinite(+s)?Number(s):s;
};
for(const id of ids){
  const lessons=models.set(id,'learn');
  total+=lessons.length;
  assert.ok(lessons.length>=10&&lessons.length<=15);
  for(const q of lessons)methods.add(q.method);
  const seen=new Set();
  for(const mode of ['learn','practice','mock']){
    for(let run=0;run<(mode==='learn'?1:15);run++){
      const set=models.set(id,mode);
      assert.equal(set.length,mode==='learn'?lessons.length:20);
      assert.equal(new Set(set.map(q=>q.text+JSON.stringify(q.diagram))).size,set.length);
      assert.ok(set.every(q=>q.id===id));
      if(mode==='mock')seen.add(set.map(q=>q.text).join('|'));
    }
  }
  assert.ok(seen.size>1);
}
for(const method of methods){
  const cues=voice.methods[method];
  assert.equal(cues.length,3);
  for(const [text,f,start,len] of cues)assert.ok(text&&start>=0&&len>200&&start+len<duration[f],text);
  for(let seed=0;seed<90;seed++){
    const q=models.question('',method,seed);
    assert.equal(q.steps.length,3);
    assert.ok(q.choices.includes(q.answer));
    assert.equal(new Set(q.choices.map(canonical)).size,4,JSON.stringify(q));
    assert.doesNotMatch(JSON.stringify(q),/undefined|Infinity|NaN|\d{6,}\.\d{8}/);
    if(q.diagram?.type==='bar')for(const [d,n] of q.diagram.rows)assert.ok(n>0&&n<=d);
    if(method==='section'){
      const [width,depth,height]=q.diagram.edges;
      assert.ok(q.text.includes(`base ${width} cm by ${depth} cm and height ${height} cm`));
      assert.equal(width*depth,+q.answer);
    }
    if(method==='calendar'){
      const {start,gap}=q.diagram;
      let events=0;
      for(let i=start;i<=31;i+=gap)events++;
      assert.equal(+q.answer,events);
    }
  }
}
assert.equal(models.set('mixed','mock').length,35);
assert.equal(models.question('sel_time','calendar',21).answer,'8');
assert.equal(models.set('fractions','learn')[11].answer,'42');
console.log(ids.length,'topics,',total,'examples,',methods.size,'methods,',voice.files.length,'verified audio banks');

// Explore covers exactly the named topics. Mixed questions is a practice bank.
const {topics,files,rules}=await import('../js/explore-content.js');
const {figure}=await import('../js/explore-figures.js');
const {examples,recordings}=await import('../js/explore-worked.js');
assert.deepEqual(Object.keys(topics).filter(id=>!id.endsWith('Shape')).sort(),ids);
assert.deepEqual(Object.keys(rules).sort(),Object.keys(examples).sort());
function verifyAudio(bank,tracks){
  const lengths=bank.map(name=>{
    const data=readFileSync('assets/guide-voice/'+name);
    assert.ok(name.endsWith('-'+createHash('sha256').update(data).digest('hex').slice(0,10)+'.mp3'));
    return data.length/5; // 40 kb/s, mono
  });
  for(const [file,start,ms] of tracks){
    assert.ok(start>=0&&ms>=300&&start+ms<=lengths[file],JSON.stringify([file,start,ms]));
  }
}
verifyAudio(files,Object.values(topics).flatMap(t=>t.tracks));
verifyAudio(recordings,Object.values(examples).map(cue=>cue.slice(1)));
for(const id of ids){
  const t=topics[id];
  assert.ok(t.definition&&t.story&&t.question&&t.tracks.length===2,id);
  const states=[0,1,2].map(i=>figure(id,t.scene,i));
  assert.equal(new Set(states.map(s=>s.drawing)).size,3,id);
  assert.equal(new Set(states.map(s=>s.equation)).size,3,id);
  for(const s of states){
    assert.equal(s.choices.length,3);
    assert.doesNotMatch(JSON.stringify(s),/undefined|Infinity|NaN/);
  }
  for(const method of models.courses[id].split(' ')){
    const r=rules[method];
    assert.ok(r.title&&r.formula&&r.why&&r.prompt&&r.result&&examples[method][0],id+' '+method);
  }
}
assert.match(figure('sel_time','calendar',1).equation,/8 meetings/);
assert.match(figure('fractions','disc',2).equation,/4\/8/);
assert.match(figure('perimeterarea','room',2).equation,/15 m²/);
console.log(ids.length,'Explore lessons,',Object.keys(rules).length,'worked examples,',files.length+recordings.length,'Explore audio banks');

// Each source lesson remains addressable. Equal method sets in different
// orders used to produce duplicate topics in this menu.
const {catalogue,searchLesson}=await import('../js/reasoning-topics.js');
const {groups,index}=catalogue([...TY_YEARS345.topics[5],...TY_YEAR5_TESTS.topics,...TY_YEAR6.topics,...SKILLUP_MR_EXTRA.topics]);
const rows=groups.flatMap(group=>group.rows);
assert.deepEqual(rows.flatMap(row=>row.lessons.map(l=>l.id)).sort(),ids);
assert.equal(new Set(rows.map(row=>row.title.toLowerCase())).size,rows.length);
const methodSets=new Set();
for(const id of ids){
  const key=models.courses[id].split(' ').sort().join(' ');
  assert.ok(!methodSets.has(key),'Duplicate skills for '+id);
  methodSets.add(key);
  const {row}=index.get(id);
  assert.equal(searchLesson(row,'',id).id,id);
  assert.ok(searchLesson(row,row.title,'mixed'));
  assert.ok(row.lessons.length===1||row.lessons.every(l=>l.label));
}
assert.equal(index.get('angles').row,index.get('geometry').row);
assert.equal(index.get('perimeterarea').row,index.get('sel_perimeter_area').row);
assert.equal(searchLesson(index.get('symmetry').row,'symmetry','mixed').id,'symmetry');
assert.equal(searchLesson(index.get('sel_geometry').row,'Geometry & Angles','mixed').id,'sel_geometry');
assert.ok(groups.find(g=>g.name==='Geometry').rows.every(row=>searchLesson(row,'geometry','mixed')));
assert.ok(!searchLesson(index.get('perimeterarea').row,'angle','mixed'));
for(const id of ['angles','geometry'])assert.ok(models.set(id,'learn').every(q=>['line','around','triangle'].includes(q.method)));
console.log(groups.length,'sections,',rows.length,'topic rows,',index.size,'distinct lesson links');
for(const row of rows){
  const questions=row.lessons.flatMap(({id})=>models.set(id,'learn'));
  const distinct=new Set(questions.map(q=>JSON.stringify([q.text,q.diagram])));
  assert.equal(distinct.size,questions.length,'Repeated worked example in '+row.title);
}
