// Run with node scripts/check-english4.mjs from any working directory.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const context=vm.createContext({window:{},document:{getElementById(){return null;}}});
const run=name=>vm.runInContext(readFileSync(new URL('../js/'+name+'.js',import.meta.url),'utf8'),context);
for(const script of ['english-data','english-course-expansion','english4-topics','english4-bank'])run(script);
const data=vm.runInContext('DATA',context);
const original=JSON.parse(JSON.stringify(data));
run('english4-library');
const bank=context.window.English4Bank;
assert.equal(bank.length,16);
const unique=new Set();
for(const u of bank){
  assert.equal(u.groups.length,5);
  for(const [mode,count] of Object.entries({learn:10,practice:20,test:20})){
    assert.equal(u[mode].length,count);
    for(const q of u[mode]){
      const id=(q.ask+' '+q.text).replace(/\s+/g,' ').trim().toLowerCase();
      assert(!unique.has(id),id);
      unique.add(id);
      assert(q.name&&q.rule&&q.ask&&q.why&&q.text);
      assert.equal(q.options.length,4);
      assert.equal(new Set(q.options.map(s=>s.trim())).size,4);
      assert(q.options.includes(q.answer)&&q.options.every(o=>o.length));
      assert(!/undefined|NaN|[|~]/.test(JSON.stringify(q)),id);
    }
  }
}
assert.equal(unique.size,800);
for(const [skill,expected] of Object.entries({reading:16,grammar:17,spelling:14,writing:14})){
  const lessons=data[skill][4];
  assert.equal(lessons.length,expected);
  for(const y of Object.keys(original[skill])){
    const baseline=original[skill][y];
    const rows=data[skill][y];
    assert.deepEqual(JSON.parse(JSON.stringify(rows.slice(0,baseline.length))),baseline);
    if(y!=='4')assert.equal(rows.length,baseline.length);
  }
  assert.equal(new Set(lessons.map(l=>l.t)).size,expected);
  for(const l of lessons.slice(original[skill][4].length)){
    if(skill==='writing'){
      assert(l.title&&l.goal&&l.prompt&&l.check.length===4&&l.plan.length===3);
    }else if(skill==='spelling'){
      assert(l.exercises.length===5&&new Set(l.words).size===5);
      for(const q of l.exercises)assert(q.options.length===4&&new Set(q.options).size===4&&q.options.includes(q.answer));
    }else{
      assert.equal(l.qs.length,skill==='reading'?6:20);
      for(const [q,a,key,why] of l.qs)assert(q&&a.length===4&&new Set(a).size===4&&a[key]&&why);
    }
  }
}
console.log('16 topics, 800 distinct prompts, 8 extra passages, 8 extra writing tasks. Existing course order preserved.');
