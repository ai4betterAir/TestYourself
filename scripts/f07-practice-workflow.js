// F07: exercise the actual practice pages using a synthetic Auth adapter.
// All external network requests are blocked; no production credentials or data.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium,firefox,webkit}=createRequire(import.meta.url)('playwright');
const engine=process.env.TEST_BROWSER||'chromium',engines={chromium,firefox,webkit};
if(!engines[engine])throw Error('Unsupported browser');
const base=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173',origin=new URL(base).origin;
const browser=await engines[engine].launch({headless:true});
const mock=`
let owner=sessionStorage.getItem('f07-account')||'a';
let role=sessionStorage.getItem('f07-role')==='denied'?null:'student';
// The account menu and the practice hub subscribe to the same client.
window.f07Clients=(window.f07Clients||0)+1;
const listeners=new Set();
const user=()=>owner?{id:owner}:null;
window.f07CloudWrites=0;
window.f07CloudReads=0;
window.f07ChangeAccount=(value)=>{
 owner=value;sessionStorage.setItem('f07-account',value);
 for(const notify of listeners)notify(value?'SIGNED_IN':'SIGNED_OUT',value?{user:user()}:null);
};
window.f07Suspend=()=>{role=null;sessionStorage.setItem('f07-role','denied');window.dispatchEvent(new Event('focus'));};
export const isSupabaseConfigured=true,showSetupNotice=()=>false,friendlyError=e=>e.message,formatDate=v=>String(v||'—');
export const requireUser=async()=>user();
export const getProfile=async id=>({id,role:'student',status:'active',full_name:id==='a'?'Sample Alpha':'Sample Beta',year_level:'2'});
export const supabase={
 auth:{getUser:async()=>({data:{user:user()},error:null}),onAuthStateChange:fn=>{listeners.add(fn);return {data:{subscription:{unsubscribe(){listeners.delete(fn);}}}};},signOut:async()=>{window.f07ChangeAccount('');return {error:null};}},
 rpc:async(name)=>{if(name==='current_role')return {data:role,error:null};if(name==='practice_cloud_allowed')return {data:false,error:null};window.f07CloudWrites++;throw Error('Unexpected cloud write');},
 from:()=>{window.f07CloudReads++;throw Error('Unexpected cloud read');}
};
`;
try{
 for(const width of [360,768,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript(()=>{
   if(localStorage.getItem('f07-seeded'))return;
   for(const [id,topic] of [['a','Sample Alpha practice'],['b','Sample Beta practice']]){
    const row={id:'session-'+id,student_id:id,year_level:'2',subject:'Maths',topic_ids:['g2facts'],topic_labels:[topic],version:0,updated_at:new Date().toISOString(),unsynced:true,state:{questions:Array.from({length:10},(_,i)=>({text:'Synthetic question '+(i+1),choices:['4','5'],answer:0,topic:'g2facts'})),answers:Array(10).fill(null),checked:Array(10).fill(false),cursor:0}};
    localStorage.setItem('acorn-practice:'+id+':'+row.id,JSON.stringify(row));
    localStorage.setItem('acorn-practice:'+id+':index',JSON.stringify([row.id]));
   }
   localStorage.setItem('f07-seeded','yes');
  });
  await context.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.origin!==origin)return route.abort();
   if(url.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:mock});
   return route.continue();
  });
  const first=await context.newPage();
  const errors=[];first.on('pageerror',e=>errors.push(e.message));
  await first.goto(base+'/practice.html');
  await first.locator('#continuePractice a.sp-primary').waitFor();
  assert.match(await first.locator('#continuePractice').textContent(),/Sample Alpha practice/);
  assert.doesNotMatch(await first.locator('#recentPractice').textContent(),/Sample Beta/);
  assert.ok(await first.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+3),engine+' hub overflow at '+width);
  await first.locator('#continuePractice a.sp-primary').click();
  await first.locator('#practiceCheck').waitFor();
  assert.match(await first.locator('.sp-session-question').textContent(),/Synthetic question 1/);
  await first.locator('input[name=practiceAnswer][value="0"]').check();
  await first.locator('#practiceCheck').click();
  assert.match(await first.locator('#practiceFeedback').textContent(),/Correct/);
  await first.locator('#practiceNext').click();
  await first.waitForFunction(()=>{const r=JSON.parse(localStorage.getItem('acorn-practice:a:session-a'));return r?.state.checked[0]&&r.state.cursor===1;});
  await first.reload();
  await first.locator('#practiceCheck').waitFor();
  assert.match(await first.locator('.sp-session-question').textContent(),/Synthetic question 2/);
  assert.ok(await first.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+3),engine+' practice overflow at '+width);
  const second=await context.newPage();second.on('pageerror',e=>errors.push(e.message));
  await second.goto(base+'/practice.html');
  await second.locator('#clearPracticeDevice').waitFor();
  await second.locator('#continuePractice a.sp-primary').waitFor();
  second.once('dialog',d=>d.accept());
  await second.locator('#clearPracticeDevice').click();
  await first.waitForFunction(()=>document.querySelector('#sessionSaveStatus')?.textContent.includes('No further practice will be saved'));
  await second.waitForFunction(()=>!localStorage.getItem('acorn-practice:a:session-a')&&!!localStorage.getItem('acorn-practice:b:session-b'));
  assert.equal(await first.locator('#practiceCheck').count(),0);
  await second.waitForFunction(()=>document.querySelector('#continuePractice')?.textContent.includes('Ready when you are'));
  assert.equal(await second.evaluate(()=>window.f07Clients),1,'one account client per practice page');
  await second.evaluate(()=>window.f07ChangeAccount('b'));
  await second.waitForFunction(()=>document.querySelector('#practiceHub').hidden);
  await second.reload();
  await second.locator('#continuePractice a.sp-primary').waitFor();
  assert.match(await second.locator('#continuePractice').textContent(),/Sample Beta practice/);
  assert.doesNotMatch(await second.locator('#recentPractice').textContent(),/Sample Alpha/);
  await second.evaluate(()=>window.f07Suspend());
  await second.waitForFunction(()=>document.querySelector('#practiceHub').hidden);
  assert.equal(await second.locator('#recentPractice').textContent(),'');
  assert.equal(await second.locator('#practiceStats').textContent(),'');
  await second.evaluate(()=>localStorage.removeItem('tyProfile'));
  await second.reload();
  await second.waitForFunction(()=>document.querySelector('#practiceGate')?.textContent.includes('Account access could not be confirmed'));
  assert.equal(await second.locator('#practiceHub').isVisible(),false);
  assert.equal(await second.evaluate(()=>localStorage.getItem('tyProfile')),null);
  for(const page of [first,second]){
   assert.deepEqual(await page.evaluate(()=>[window.f07CloudReads,window.f07CloudWrites]),[0,0]);
  }
  assert.deepEqual(errors,[]);
  await context.close();
  console.log(engine+' '+width+': signed-in synthetic practice, answer persistence, resume, cross-tab clear, account isolation and suspension passed');
 }
}finally{await browser.close();}
