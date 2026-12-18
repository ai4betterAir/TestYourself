// Run with node scripts/check-year4-extra.mjs
import assert from 'node:assert/strict';
globalThis.window={};
for(const script of ['maths-path','maths-guides','year4-models','year4-guides','year4-extra']){
  await import('../js/'+script+'.js');
}
const {mathsPath,MathsGuide,year4Extra,Year4Extra,checkMathsEntry}=window;
const core=mathsPath('4');
const signature=q=>q.prompt+'|'+q.visual;
const value=s=>s.includes('/')?Number(s.split('/')[0])/Number(s.split('/')[1]):Number(s);
function verify(q){
  const {g,op,answer,visual,prompt,choices}=q;
  assert.equal(q.steps.length,3);
  assert.equal(q.frames.length,4);
  assert.equal(choices.length,3);
  assert.equal(new Set(choices).size,3);
  assert.equal(choices[0],answer);
  assert(!/NaN|undefined|Infinity/.test(JSON.stringify(q)));
  if(Number.isFinite(value(answer))){
    assert(checkMathsEntry(answer,answer));
    assert(choices.slice(1).every(x=>!checkMathsEntry(x,answer)));
  }
  const shown=visual.replace(/<[^>]+>/g,' ').replaceAll(',','').trim();
  const numbers=s=>s.match(/\d+(?:\.\d+)?/g)?.map(Number)||[];
  const [a,b,c,d]=numbers(prompt.replaceAll(',',''));
  const [x,y,z]=numbers(shown);
  if(op==='notation'&&g>=2&&g<5)assert.equal(+answer,Math.round(x/a)*a);
  if(op==='strategies'){
    if(g>=8)assert.equal(+answer,Math.round(x/100)*100*y);
    else assert.equal(+answer,shown.includes('÷')?x/y:x*y);
  }
  if(op==='rules'){
    if(g<3)assert.equal(+answer,g===0?y-x:g===1?x-y:y+z-x);
    else {
      let n=a;
      for(let j=0;j<3;j++)n=g<6||n%2?n+x:n*y;
      assert.equal(+answer,n);
    }
  }
  if(op==='unlike'&&g>=3){
    const [f,h]=shown.match(/\d+\/\d+/g).map(value);
    assert(Math.abs(value(answer)-(shown.includes('−')?f-h:f+h))<1e-9);
  }
  if(op==='places'&&(g===2||g===3))assert(Math.abs(value(answer)-(g===2?x/y:x))<1e-9);
  if(op==='decimalops'){
    const result=shown.includes('×')?x*y:x/y;
    assert.equal(Math.round(result*100+1e-8),Math.round(+answer*100));
  }
  if(op==='scales'&&g>=6)assert.equal(+answer,(z%12+12-x)*60+dFromClock(shown)-y);
  if(op==='construct'&&g>=6){
    const w=g<8?+answer:y;
    assert.equal(g%2?2*(w+Number(answer)):w*answer,x);
  }
  if(op==='trials'&&g>=6)assert.equal(+answer,a*c/b);
  if(op==='challenge4'){
    if(g<3)assert.equal(+answer*(c+1)+b,a);
    else if(g<5)assert.equal(+answer,(c+d)*b);
    else if(g<8)assert.equal(+answer,(a+2*c)*(b+2*c)-a*b);
    else assert.equal(a*2+3*answer,b);
  }
}
function dFromClock(s){return +s.match(/:(\d+) pm/)[1];}
assert.equal(new Set([...core,...year4Extra].map(t=>t.href)).size,26);
let total=0;
const practice=new Set();
for(const unit of [...core,...year4Extra]){
  const extra=year4Extra.includes(unit);
  const guide=extra?Year4Extra.guide(unit):MathsGuide('4',unit.i,unit.op);
  assert.equal(guide.groups.length,10);
  assert(guide.groups.every(g=>g.length===3));
  for(const group of guide.groups)for(const q of group.slice(1))practice.add(signature(q));
  const seen=guide.groups.flat();
  if(extra){seen.push(guide.check);seen.forEach(verify);}
  assert.equal(new Set(seen.map(signature)).size,seen.length);
  for(let j=0;j<(extra?100:5);j++){
    const test=guide.test();
    assert.equal(test.length,20);
    assert.equal(new Set([...seen,...test].map(signature)).size,seen.length+20);
    if(extra)test.forEach(verify);
    total+=test.length;
  }
}
assert.equal(practice.size,520);
console.log('Checked 26 Year 4 topics, 260 models, 520 practice questions and '+total+' generated test questions.');
