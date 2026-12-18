// Run with node scripts/check-year2-extra.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const sandbox={window:{}};
for(const name of ['maths-path','maths-guides','year2-models','year2-guides','year2-extra']){
  vm.runInNewContext(fs.readFileSync(new URL('../js/'+name+'.js',import.meta.url),'utf8'),sandbox);
}
const {mathsPath,MathsGuide,year2Extra,Year2Extra}=sandbox.window;
const core=mathsPath('2');
assert.equal(core.length,12);
assert.equal(year2Extra.length,12);
assert.equal(new Set([...core,...year2Extra].map(t=>t.href)).size,24);
const fraction=value=>{const [n,d]=value.split('/').map(Number);return n/d;};
const sig=q=>q.prompt+'|'+q.visual;
function verify(q){
  const {op,g,answer,visual,prompt,steps,choices}=q;
  assert.equal(steps.length,3);
  assert.equal(q.frames.length,4);
  assert.equal(choices.length,3);
  assert.equal(new Set(choices).size,3);
  assert(choices.includes(answer));
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)));
  const numbers=prompt.match(/\d+/g)?.map(Number)||[];
  const display=visual.replace(/<[^>]+>/g,' ').trim();
  const [a,b,c]=numbers;
  if(op==='compare'){
    if(g===8)assert.equal(+answer,a/8);
    else {
      const sorted=choices.map(fraction).sort((x,y)=>x-y);
      assert.equal(new Set(sorted).size,3);
      assert.equal(fraction(answer),sorted[g<3?2:g<6?0:1]);
    }
  }
  if(op==='combine'){
    const expr=display.replace('?',answer),parts=expr.match(/\d+\/\d+/g).map(fraction);
    assert(parts.every(x=>x>=0&&x<=1));
    assert(Math.abs(parts[0]+(expr.includes('−')?-1:1)*parts[1]-(parts[2]??fraction(answer)))<1e-8);
  }
  if(op==='mental'||op==='tables'){
    const [l,r,total]=display.replace('?',answer).match(/\d+/g).map(Number);
    const result=display.includes('×')?l*r:display.includes('÷')?l/r:display.includes('−')?l-r:l+r;
    assert.equal(result,total??+answer);
  }
  if(op==='prices'&&g>=8)assert.equal(Math.round(100*Number(answer.slice(1))),500-a*c);
  if(op==='minutes'&&g>=7){
    if(g===7)assert.equal(answer,new Date(Date.UTC(2027,2,a)).toLocaleDateString('en-AU',{weekday:'long',timeZone:'UTC'}));
    else assert.equal(+answer,b-a);
  }
  if(op==='puzzles'){
    if(g<2)assert.equal(+answer,(a-1+g)*b);
    else if(g<4)assert.equal(2*answer+(g===2?b:-b),a);
    else if(g<6)assert.equal(a*answer-b,c);
    else if(g<8)assert.equal(+answer,c+(g===6?a-b:b-a));
    else assert.equal(2*a+(g===8?+answer:a-answer),b);
  }
}
let total=0;
for(const unit of [...core,...year2Extra]){
  const extra=year2Extra.includes(unit);
  const guide=extra?Year2Extra.guide(unit):MathsGuide('2',unit.i,unit.op);
  assert.equal(guide.title,unit.topic[0]);
  assert.equal(guide.groups.length,10);
  assert(guide.groups.every(g=>g.length===3));
  const taught=guide.groups.flat();
  assert.equal(new Set(taught.map(sig)).size,30);
  if(extra)taught.forEach(verify);
  for(let k=0;k<(extra?100:5);k++){
    const items=guide.test();
    assert.equal(items.length,20);
    assert.equal(new Set([...taught,...items].map(sig)).size,50);
    if(extra)items.forEach(verify);
    total+=items.length;
  }
}
console.log('Year 2 passed: 24 topics, 240 models, 480 practice items and '+total+' generated test items.');
