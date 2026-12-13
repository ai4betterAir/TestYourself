// G01 deterministic local request budgets, not production Core Web Vitals.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {statSync} from 'node:fs';
const {chromium}=createRequire(import.meta.url)('playwright');
const base=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173',origin=new URL(base).origin;
const browser=await chromium.launch({headless:true});
const kindy='/css/kindy-reference.css',yearOne='/css/year-one-reference.css';
const earlyBytes=Object.fromEntries([kindy,yearOne].map(p=>[p,statSync(new URL('..'+p,import.meta.url)).size]));
try{
 for(const width of [390,1280]){
  for(const year of ['', 'K','1','2','3','4','5','6','invalid']){
   const context=await browser.newContext({viewport:{width,height:900}});
   const urls=new Set(),errors=[];
   await context.route('**/*',route=>{
    const u=new URL(route.request().url());
    if(u.origin!==origin)return route.abort();
    urls.add(u.pathname);
    if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:'export const supabase=null,isSupabaseConfigured=false;export const getProfile=async()=>null,requireUser=async()=>null,showSetupNotice=()=>false,friendlyError=e=>e.message,formatDate=v=>String(v||"—");'});
    return route.continue();
   });
   const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
   await page.goto(base+'/learning.html'+(year?'?year='+year:''),{waitUntil:'load'});
   await page.waitForFunction(()=>!document.documentElement.classList.contains('preparing-section'));
   const valid=['K','1','2','3','4','5','6'].includes(year);
   assert.equal(await page.locator('#year-hub').isVisible(),valid);
   assert.equal(await page.locator('#year-selector').isVisible(),!valid);
   assert.equal(urls.has(kindy),year==='K','Kindergarten stylesheet scope');
   assert.equal(urls.has(yearOne),year==='1','Year 1 stylesheet scope');
   if(year==='K'||year==='1'){
    const link=year==='K'?kindy:yearOne;
    assert.equal(await page.evaluate(path=>Array.from(document.styleSheets).some(s=>s.href&&new URL(s.href).pathname===path),link),true,'Selected stylesheet must be loaded');
    assert.equal(await page.locator('body').getAttribute('data-year'),year);
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+3),year+' '+width+' overflow');
   assert.deepEqual(errors,[]);
   const omitted=[kindy,yearOne].filter(p=>!urls.has(p)).reduce((n,p)=>n+earlyBytes[p],0);
   console.log(JSON.stringify({year:year||'selector',width,avoidedUncompressedCSSBytes:omitted,localResourceRequests:urls.size}));
   await context.close();
  }
 }
 console.log('G01: 18 year/viewport request-scope and layout checks passed.');
}finally{await browser.close();}
