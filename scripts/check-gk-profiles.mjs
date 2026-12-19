// Simulated sign-in transport, real GK screens. No user records or network writes.
import assert from 'node:assert/strict';
export async function checkGKProfiles(context,base){
 const page=await context.newPage();
 page.setDefaultTimeout(7000);
 const visit=async (studio,ready)=>{
   await page.goto(base+'/general-knowledge.html?year=3&studio='+studio,{waitUntil:'domcontentloaded'});
   await page.waitForSelector(ready);
 };
 await visit('progress','.gkx-report');
 const select=async (value)=>{
   await Promise.all([page.waitForEvent('domcontentloaded'),page.selectOption('#gk-profile select',String(value))]);
   await page.waitForSelector('.gkx-report');
 };
 await select(1);
 await visit('visual','#gkp-play h2');
 await page.locator('[data-choice]').first().click();
 await visit('progress','.gkx-report');
 assert.match(await page.innerText('.gkx-report'),/of 1 answers correct/);
 await select(2);
 assert.match(await page.innerText('.gkx-report'),/No attempts recorded/);
 await select(1);
 assert.match(await page.innerText('.gkx-report'),/of 1 answers correct/);
 await page.route('**/js/supabase-client.js*',route=>route.fulfill({contentType:'text/javascript',body:`
 const id=sessionStorage.mockRole;
 const kids=[{id:'first',full_name:'A',skillup_id:'one'},{id:'second',full_name:'B',skillup_id:'two'}];
 export const getProfile=async()=>null;
 export const supabase={
   auth:{getUser:async()=>({data:{user:{id}}}),onAuthStateChange(){}},
   from(table){
     const query={};
     let result;
     return {
       eq(k,v){query[k]=v;return this},in(){return this},gt(){return this},order(){return this},
       single:async()=>({data:{role:id==='parent'?'parent':'student',status:'active'}}),
       select(){return this},
       insert:async row=>{
         const data=JSON.parse(sessionStorage.gkTest||'[]');
         data.push({...row,seq:data.length+1});sessionStorage.gkTest=JSON.stringify(data);return {};
       },
       limit:async()=>({data:JSON.parse(sessionStorage.gkTest||'[]').filter(e=>e.student_id===query.student_id&&e.year_code===query.year_code)}),
       then(resolve){resolve({data:table==='guardian_links'?kids.map(k=>({student_id:k.id})):kids})}
     }
   }
 };`}));
 await page.evaluate(()=>{
   const host=new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0];
   sessionStorage.mockRole='first';
   localStorage.setItem('sb-'+host+'-auth-token','test-only');
 });
 try{
   await visit('progress','.gkx-report');
   assert.match(await page.innerText('.gkx-report'),/No attempts recorded/);
   await visit('visual','#gkp-play h2');
   await page.locator('[data-choice]').first().click();
   await page.waitForFunction(()=>!!sessionStorage.gkTest);
   await page.evaluate(()=>{sessionStorage.mockRole='parent'});
   await visit('progress','.gkx-report');
   assert.match(await page.innerText('.gkx-report'),/of 1 answers correct/);
   assert.equal(await page.locator('#gkx-clear').count(),0);
   await select(1);
   assert.match(await page.innerText('.gkx-report'),/No attempts recorded/);
   console.log('GK profiles passed · two guests, simulated student sync and read-only child selection');
 }finally{
   await page.evaluate(()=>{
     const host=new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0];
     localStorage.removeItem('sb-'+host+'-auth-token');
   });
   await page.close();
 }
}
