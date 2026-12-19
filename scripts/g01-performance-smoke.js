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
   const valid=['K','1','2','3','4','5','6'].includes(year);
   await page.goto(base+'/learn.html'+(year?'?year='+year:''),{waitUntil:'commit'});
   if (!valid) await page.waitForURL('**/index.html#grades');
   await page.waitForLoadState('load');
   await page.waitForFunction(()=>!document.documentElement.classList.contains('preparing-section'));
   assert.equal(await page.locator('#year-hub').isVisible(),valid);
   assert.equal(await page.locator('#grades').isVisible(),!valid);
   // The K–6 hub now shares one theme and loads artwork for the selected year.
   // Retired reference styles must stay out of the request budget, even on K and 1.
   const theme='/css/year-home-refresh.css';
   if(valid) assert.equal(urls.has(theme),true,'Shared year theme requested');
   assert.equal(await page.evaluate(path=>Array.from(document.styleSheets).some(s=>s.href&&new URL(s.href).pathname===path),theme),valid,'Shared year theme loaded');
   assert.deepEqual([...urls].filter(p=>p.startsWith('/css/')&&p.endsWith('-reference.css')),[],'Retired stylesheets requested');
   const art=[...urls].filter(p=>p.startsWith('/assets/year-homes/'));
   assert.deepEqual(art,valid?['/assets/year-homes/'+year+'.webp']:[],'Only request the selected year artwork');
   if(valid){
    assert.equal(await page.locator('body').getAttribute('data-year'),year);
    const links=await page.locator('#year-hub .adventure-cards a:visible').evaluateAll(items=>items.map(a=>a.getAttribute('href')));
    const subjects=['maths','english','reading','vocabulary','science','general-knowledge'];
    assert.deepEqual(links.sort(),subjects.map(id=>'subject.html?year='+year+'&subject='+id).sort(),'Shared K–6 subjects for '+year);
    assert.equal(await page.locator('#year-pathways a[href="oc.html"]:visible').count(),Number(year==='4'));
    assert.equal(await page.locator('#year-pathways a[href="selective.html"]:visible').count(),Number(['5','6'].includes(year)));
    assert.equal(await page.locator('#year-pathways a[href^="naplan.html"]:visible').count(),Number(['3','5'].includes(year)));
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
