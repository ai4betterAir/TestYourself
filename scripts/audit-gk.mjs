import "./check-gk-evidence.mjs";
// Run with node scripts/audit-gk.mjs from a checkout. Factual review is separate.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const root=new URL('../',import.meta.url);
const window={};
function read(name){
 const src=readFileSync(new URL('js/'+name+'.js',root),'utf8');
 vm.runInNewContext(src,{window},{filename:name});
}
for(const n of ['gk-atlas','gk-map','gk-timeline','gk-quiz-packs'])read(n);
const key=s=>s.normalize('NFKD').toLowerCase().replace(/[^\p{Letter}\d]/gu,'');
const prompts=new Map(),codes=new Set(),warnings=[];
function distinct(values,msg){
 assert(values.every(s=>typeof s==='string'&&s.trim()===s&&s.length),msg);
 assert.equal(new Set(values.map(s=>s.toLowerCase().replace(/\s+/g," "))).size,values.length,msg);
}
function prompt(q,ref){
 assert(!prompts.has(key(q)),ref+' repeats '+prompts.get(key(q))+' '+q);
 prompts.set(key(q),ref);
}
assert.equal(window.GKAtlas.length,105);
window.GKAtlas.forEach((c,i)=>{
 assert(c.i===i&&c.name&&c.cap&&c.money&&c.site&&c.flag&&window.GKMap[c.code]&&!codes.has(c.code),c.code);
 codes.add(c.code);
});
const years='K123456';
for(const y of years){
 read('knowledge-'+y);read('gk-bonus-'+y);
 const {units}=window.KnowledgeYear;
 assert.equal(units.length,16);
 assert.equal(window.GKTimeline[y].length,15);
 const size=y==='K'?2:+y<3?3:4;
 units.forEach((u,i)=>{
   const name=y+' unit '+(i+1);
   assert.equal(u.facts.length,15,name);
   assert.equal(u.settings.length,3,name);
   assert(u.story.options.includes(u.story.answer),name);
   distinct(u.story.options,name);
   for(const j of [0,1])distinct(u.settings.map(r=>r[j]),name);
   for(const j of [0,1,2])distinct(u.facts.map(r=>r[j]),name);
   for(const [answer,a,b] of u.facts){
     prompt(a,name);prompt(b,name);
     if(/entirely south of Bass Strait/.test(a+b))warnings.push(name+' · check islands in Bass Strait');
   }
 });
 const packs=window.GKQuizPacks[y];
 assert.equal(packs.length,10);
 let long=0,longest=0,pics=0;
 for(const p of packs){
   assert.equal(p.items.length,10);
   for(const [art,q,options,why] of p.items){
     prompt(q,y+' '+p.title);
     distinct(options,q);assert.equal(options.length,size,q);assert(why.trim(),q);
     if(/^[A-Z]{2}$/.test(art))assert(codes.has(art),art);
     if(art)pics++;
     if(options.slice(1).every(o=>o.length<options[0].length))long++;
     longest=Math.max(longest,q.split(/\s+/).length);
   }
 }
 console.log(y,'480 unit clues + 100 extra · visuals',pics,'· max prompt words',longest,'· key uniquely longest',long+'/100');
}
assert.equal(prompts.size,4060);
console.log(prompts.size,'distinct core and extra prompts');
warnings.forEach(w=>console.warn(w));
assert.equal(warnings.length,0);
// Challenge bank, review schedule, grade separation and weekly badge checks.
read('gk-trails');read('gk-session');
for(const y of years){
 read('knowledge-'+y);
 const groups=window.GKTrails[y];
 assert.equal(groups.length,4);
 const expected=y==='K'?2:+y<3?3:4;
 for(const p of groups){
   assert.equal(p.items.length,6);
   for(const [art,q,options,why] of p.items){
     prompt(q,y+' '+p.title);distinct(options,q);
     assert.equal(options.length,expected,q);assert(why.trim(),q);
     if(art.startsWith('map'))assert(codes.has(art.slice(3)),art);
     if(/^[A-Z]{2}$/.test(art))assert(codes.has(art),art);
   }
 }
 let today=0;
 class FakeDate extends Date{
   constructor(...args){super(...(args.length?args:[2026,11,21+today,10]))}
 }
 const module={...window};
 vm.runInNewContext(readFileSync(new URL('js/gk-session.js',root),'utf8'),{window:module,Date:FakeDate});
 const storage=new Map();
 const create=()=>module.GKSession({year:y,hub:'course',label:y,course:module.KnowledgeYear,
   get:k=>storage.get(k),save:(k,v)=>{storage.set(k,v);return true},
   shuffle:a=>a.slice().reverse(),link:()=>'',params:new URLSearchParams()});
 const session=create(),first=session.weekly();
 assert.equal(new Set(session.ranks.flat()).size,124);
 assert.equal(session.bank.size,649);
 for(const rows of session.ranks)assert(rows.length>=session.length,y+' short level');
 assert.equal(new Set(first).size,session.length);
 const id=session.byRow.get(first[0]);
 assert.equal(session.due().length,0);
 session.record([[id,false]]);assert.equal(create().due()[0].id,id);
 session.record([[id,true]]);assert.equal(create().due().length,0);
 session.record([[id,true]]);today=1;
 assert.equal(create().due()[0].id,id);
 create().record([[id,true]]);today=3;assert.equal(create().due().length,0);
 today=4;assert.equal(create().due()[0].id,id);
 create().record([[id,true]]);today=6;assert.equal(create().due().length,0);
 assert.deepEqual(first,create().weekly());today=7;
 assert.notDeepEqual(first,create().weekly());
 assert.equal(create().award(0,10),'Seedling');assert.equal(create().award(5,10),'Bronze');
 assert.equal(create().award(8,10),'Silver');assert.equal(create().award(10,10),'Gold');
}
assert.equal(prompts.size,4228);
for(const file of ['rocket.jpg','hubble_deep_field.jpg'])assert(existsSync(new URL('assets/gk/'+file,root)));
console.log('GK checks passed · 4,228 distinct prompts, 105 country records, seven review schedules, levels and rotating weeks');
