import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const m=await import('data:text/javascript;base64,'+Buffer.from(readFileSync(new URL('../js/admin-planning-model.js',import.meta.url))).toString('base64'));
assert.equal(m.validCount(0),0);assert.equal(m.validCount(null),null);assert.equal(m.validCount(-1),null);
assert.equal(m.sumCounts([2,3]),5);assert.equal(m.sumCounts([2,null]),null);
assert.equal(m.otherYears(10,[2,3]),5);assert.equal(m.otherYears(2,[3]),null);
assert.deepEqual(m.windowBounds(7,Date.parse('2026-12-12T12:00:00Z')),{start:'2026-12-05T12:00:00.000Z',end:'2026-12-12T12:00:00.000Z'});
assert.throws(()=>m.windowBounds(30));
const {chromium}=createRequire(import.meta.url)('playwright');
const base=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173',origin=new URL(base).origin;
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext();
 await ctx.route('**/*',route=>{
  const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();
  if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:`
const user={id:'synthetic-admin',app_metadata:{role:'admin'}};
export const isSupabaseConfigured=true,getProfile=async()=>({role:'admin',status:'active'});
export const supabase={auth:{getUser:async()=>({data:{user},error:null}),onAuthStateChange:()=>({}),mfa:{getAuthenticatorAssuranceLevel:async()=>({data:{currentLevel:'aal2',nextLevel:'aal2'},error:null}),listFactors:async()=>({data:{all:[{id:'synthetic-factor',status:'verified',factor_type:'totp'}]},error:null})}},rpc:async()=>({data:window.denyAdmin?null:'admin',error:null}),from:(name)=>{const q={select:(fields,opts)=>{if(fields!=='id'||!opts?.head||opts.count!=='exact')throw Error('Unexpected row download');return q;},eq:()=>q,in:()=>q,gte:()=>q,lte:()=>q,is:()=>q,then:(resolve)=>resolve({count:name==='family_homework'?3:name==='submissions'?2:1,error:null})};return q;}};
`});
 return route.continue();});
 const page=await ctx.newPage();await page.goto(base+'/masteradmin.html');
 await page.locator('.admin-planning-kpi').first().waitFor();
 assert.equal(await page.locator('.admin-planning-kpi').count(),4);
 assert.match(await page.locator('#planningReport').textContent(),/Combined submission records5/);
 assert.match(await page.locator('#planningReport').textContent(),/no profile country field/);
 await page.locator('#planningPeriod').selectOption('1');
 await page.getByRole('heading',{name:'Activity · Last 24 hours',exact:true}).waitFor();
 await page.evaluate(()=>window.denyAdmin=true);
 await page.getByRole('button',{name:'Refresh',exact:true}).click();
 await page.locator('#adminWorkspace').waitFor({state:'hidden'});
 assert.equal(await page.locator('#adminContent').textContent(),'');
 await ctx.close();
 console.log('E12.4 admin analytics model and synthetic session tests passed.');
}finally{await browser.close();}
