// GK editorial regression tests. Run after a source review, never as a substitute for one.
// Capital / ISO 4217 baseline: github.com/datasets/country-codes, data/country-codes.csv.
// Exceptions: Sri Lanka's legislature (parliament.lk), Astana (gov.kz), US district suffix.
// For multiple currencies, check the national example displayed in the atlas.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const data={window:{}}, w=data.window;
const load=name=>vm.runInNewContext(readFileSync(new URL('../js/'+name+'.js',import.meta.url),'utf8'),data);
const countries=JSON.parse(readFileSync(new URL('gk-country-checks.json',import.meta.url)));
const key=s=>s.normalize('NFD').toLowerCase().replace(/[^a-z]/g,'');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0,20);
const filename=new URL('gk-review-index.json',import.meta.url);
const records={};
for(const name of ['gk-references','gk-atlas','gk-quiz-packs','gk-trails','gk-timeline'])load(name);
const {sources,groups}=w.GKReferences;
const used=new Set();
for(const [yIndex,y] of Array.from('K123456').entries()){
 load('knowledge-'+y);load('gk-bonus-'+y);
 const units=w.KnowledgeYear.units;
 const items=[...units.map(u=>u.facts),...w.GKQuizPacks[y].map(p=>p.items),...w.GKTrails[y].map(p=>p.items)];
 assert.equal(groups[y].length,items.length);
 let count=0;
 items.forEach((group,i)=>{
   const refs=groups[y][i].split(' ');
   for(const ref of refs){
     used.add(ref);
     assert.match(sources[ref][1],/^https:\/\/[^\s]+$/);
     assert.ok(new URL(sources[ref][1]).hostname);
   }
   const id=y+(i<16?'u'+i:i<26?'p'+(i-16):'t'+(i-26));
   group.forEach((row,j)=>{
     const mark=(k,v)=>{ records[id+'.'+j+k]=digest([v,refs]);count++; };
     if(i<16){for(const k of [1,2])mark('.'+k,[row[0],row[k]]);}
     else mark('',row);
   });
 });
 assert.equal(count,604);
 for(let i=0;i<15;i++){
   const c=w.GKAtlas[yIndex*15+i], [capital,iso]=countries[c.code];
   assert.equal(key(c.cap),key(capital),c.name+' capital');
   assert.equal(c.iso,iso,c.name+' currency');
   assert.deepEqual([...units[8].facts[i]],[c.name,c.kind+' · '+c.cap,'Flag · '+c.flag],c.code);
   assert.equal(units[12].facts[i][0],c.site);
   assert.equal(units[12].facts[i][2],c.detail);
   assert.equal(units[11].facts[i][0],w.GKTimeline[y][i][1]);
 }
 if(y==='4'){
   // UNESCO World Book Capital list, 2013–2027, in title-year order
   const cities='Bangkok|Port Harcourt|Incheon|Wrocław|Conakry|Athens|Sharjah|Kuala Lumpur|Tbilisi|Guadalajara|Accra|Strasbourg|Rio de Janeiro|Rabat|Medellín'.split('|');
   for(const [city,q] of units[15].facts)assert.equal(city,cities[Number(q.slice(-4))-2013]);
 }
}
assert.equal(Object.keys(records).length,4228);
assert.equal(Object.keys(countries).length,105);
const check=(y,p,q,expected)=>{
 const questions=p<=10?w.GKQuizPacks[y][p-1]:w.GKTrails[y][p-11];
 const row=questions.items[q-1];
 assert.equal(row[2][0],String(expected),row[1]);
};
// Recalculate values separately from displayed answers. Pack and question numbers are 1-based.
const rain=[6,0,12,3,9],sum=a=>a.reduce((a,b)=>a+b,0),mean=a=>sum(a)/a.length;
const june=[40,20,30],july=[50,30,20],watts=[1000,50,10],hours=[2,8,5];
const energy=watts.map((v,i)=>v*hours[i]);
const votes=[42,36,22],teams=[[2,1],[3,0],[1,2]].map(([wins,ties])=>3*wins+ties);
check(2,3,9,4*2+' km');check(2,5,9,3*2+' km');check(2,14,5,40-10);
check(3,5,3,june[1]+july[1]);check(3,5,4,july[0]-july[2]);check(3,5,10,96-38);
check(3,9,1,teams[0]);check(3,10,10,10*20/100+' m');check(3,14,5,30-20);
check(4,1,10,1900-1250+' m');check(4,4,10,24*.75/2);check(4,5,3,sum(rain)+' mm');
check(4,5,8,7-(-2)+'°C');check(4,6,8,1000+500+2*100);check(4,7,5,(18-2)*12);check(4,7,6,'$'+(20-2*4-2*2-3));
check(4,7,8,17-2+' kg');check(4,10,2,teams[0]-teams[2]);check(4,10,4,teams[2]+3);
check(4,10,6,5*4/2);check(4,10,8,480-408+' cm');
check(5,1,4,'£'+200/5);check(5,1,5,90*2+' cm');check(5,2,8,1500-900+' m');
check(5,2,10,(8-5)*25+' km');check(5,3,7,(100-95)+'%');check(5,6,1,10+5+'°');
check(5,6,6,(12+8)/4+' cm');check(5,7,3,'Up by '+(sum(july)-sum(june))+' loans');
check(5,8,3,energy[2]+' Wh');check(5,8,4,energy[2]-8*5+' Wh');
check(5,12,6,240*.8/6);check(5,14,6,sum(teams));
check(6,1,1,4*7+5+7);check(6,2,1,70+25-15+' L/s');check(6,2,7,240/4000*100+'%');
check(6,3,1,400*.9);check(6,3,3,100*(100*.8+400*.9+200*.95)/700+'%');
check(6,3,5,90-80+' points');check(6,3,9,6*500000/100000+' km');check(6,3,10,360-2*179+'°');
check(6,5,4,80/2+1);check(6,5,5,sum(votes)/2+1-votes[1]);check(6,6,2,18*2+' minutes');
check(6,6,10,150/100+' m');check(6,7,1,48/(5-2));check(6,7,2,'$'+(30*4-75-15));
check(6,7,4,'$'+50*.8*.9);check(6,7,8,100*(100-80)/80+'%');check(6,7,10,'$'+240*2/6);
check(6,8,1,mean(rain)+' mm and '+[...rain].sort((a,b)=>a-b)[2]+' mm');
check(6,8,2,mean(rain.filter(Boolean))+' mm');
check(6,8,4,(100*(june[2]/sum(june)-july[2]/sum(july))).toFixed(1)+' percentage points');
check(6,9,1,sum(energy)/1000+' kWh');check(6,9,2,energy[0]*40/1000+' cents');
check(6,9,4,energy[1]*25/1000+' kWh');check(6,9,7,80*10*.75+' L');
check(6,12,6,120/12*15);check(6,13,1,6*12+2*2);
check(6,14,4,mean([...rain].sort((a,b)=>b-a).slice(0,3))-mean(rain)+' mm');
check(6,14,5,100*(2-1)/2+'%');
// Never refresh automatically in CI. Any change calls for checking the affected IDs.
const index={items:records,atlas:digest(w.GKAtlas),timeline:digest(w.GKTimeline),sources:digest(sources)};
if(process.argv[1]?.endsWith('check-gk-evidence.mjs')&&process.argv.includes('--record-reviewed')&&!process.env.CI){
 writeFileSync(filename,JSON.stringify(index,null,1)+'\n');
}else{
 const old=JSON.parse(readFileSync(filename));
 const changes=Object.keys(records).filter(k=>old.items[k]!==records[k]);
 assert.equal(changes.length,0,'Review changed GK prompts before release: '+changes.slice(0,30).join(', '));
 for(const key of ['atlas','timeline','sources'])assert.equal(index[key],old[key],'Review updated '+key);
}
console.log('GK evidence checks passed · 4,228 reviewed prompts, 210 topic lists, '+used.size+' references, 105 capitals and currency codes');
