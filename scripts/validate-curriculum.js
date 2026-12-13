import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c={window:{},document:{getElementById:()=>null},Event:class Event{}};
vm.createContext(c);
vm.runInContext(read('js/science-bank.js'),c);
const science=c.window.SKILLUP_SCIENCE;
let scienceCount=0;
const scienceInventory=[];
for(const year of ['K','1','2','3','4','5','6']){
 const rows=science[year];assert.ok(rows.length>=30,year+' science minimum');
 scienceInventory.push({year,questions:rows.length,topics:[...new Set(rows.map(q=>q.topic))].sort()});
 for(const q of rows){assert.ok(q.text?.trim()&&q.topic?.trim()&&q.explanation?.trim(),year+' missing question metadata');assert.ok(q.options.length>=2&&q.options.every(x=>typeof x==='string'&&x.trim()),q.text);assert.equal(new Set(q.options.map(x=>x.trim().normalize('NFKC'))).size,q.options.length,q.text);assert.ok(q.options.includes(q.answer),q.text);scienceCount++;}
}
vm.runInContext(read('js/english-data.js'),c);vm.runInContext('window.__english=DATA',c);
let readingCount=0;
const englishInventory=[];
for(const year of ['1','2','3','4','5','6']){
 const rows=c.window.__english.reading[year];assert.ok(rows.length>=1);
 const data=c.window.__english;
 const grammar=data.grammar[year], spelling=data.spelling[year], writing=data.writing[year];
 for(const lesson of grammar)for(const [prompt,choices,answer,tip] of lesson.qs){
   assert.ok(prompt?.trim()&&tip?.trim(),year+' grammar explanation');
   assert.equal(choices.length,4,prompt);
   assert.equal(new Set(choices.map(x=>x.trim().normalize('NFKC'))).size,4,prompt);
   assert.ok(Number.isInteger(answer)&&answer>=0&&answer<4,prompt);
 }
 englishInventory.push({year,reading:rows.reduce((n,l)=>n+l.qs.length,0),grammar:grammar.reduce((n,l)=>n+l.qs.length,0),spelling:spelling.reduce((n,l)=>n+l.words.length,0),writing:writing.length});
 for(const lesson of rows){assert.ok(lesson.t&&lesson.p&&lesson.learn);for(const [prompt,choices,answer,tip] of lesson.qs){assert.ok(prompt&&tip,lesson.t);assert.equal(choices.length,4,prompt);assert.equal(new Set(choices).size,4,prompt);assert.ok(Number.isInteger(answer)&&answer>=0&&answer<choices.length,prompt);readingCount++;}}
}
// R08: report repeated prompts rather than silently dropping saved question IDs.
const repeatedScience=[];
for(const year of ['K','1','2','3','4','5','6']){
 const seen=new Map();
 for(const q of science[year]){
  const key=q.text.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
  if(seen.has(key))repeatedScience.push({year,prompt:q.text,topic:q.topic});
  seen.set(key,q.topic);
 }
}
console.log('R08 repeated science prompts for educator review: '+JSON.stringify(repeatedScience));
assert.ok(scienceCount>=231,'H03 science inventory minimum');
console.log('English core inventory: '+JSON.stringify(englishInventory));
console.log('Science inventory: '+JSON.stringify(scienceInventory));
const sample=['A','B','C','D'];c.sample=sample;
const permutations=new Set();for(let i=0;i<120;i++){const v=vm.runInContext('asShuffleChoices(sample)',c);assert.equal([...v].sort().join(''),sample.join(''));permutations.add(v.join(''));}
assert.ok(permutations.size>=8,'shuffle must vary order');assert.deepEqual(sample,['A','B','C','D']);
const guide=read('curriculum-guide.html');for(const year of ['K','1','2','3','4','5','6']){assert.ok(guide.includes('id="year-'+year+'"'));assert.ok(guide.includes('science-practice.html?year='+year));}
assert.equal((guide.match(/Show worked answer /g)||[]).length,14);
for(const name of ['oc.html','selective.html','naplan.html','oc-mock.html','selective-mock.html','naplan-practice.html'])assert.match(read(name),/independent|Independent/,name);
console.log('E13 curriculum: '+scienceCount+' core science questions, '+readingCount+' core reading questions, seven grade sections and 14 worked-answer links verified structurally.');
