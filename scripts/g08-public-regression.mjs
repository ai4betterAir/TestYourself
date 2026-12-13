// Public pages only. No account data, no service worker or production writes.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium,firefox,webkit}=createRequire(import.meta.url)('playwright');
const engine=process.env.TEST_BROWSER||'chromium';
const browser=await ({chromium,firefox,webkit}[engine]).launch();
const base=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173';
try {
 for(const width of [360,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  await ctx.route('**/*',route=>{
   const u=new URL(route.request().url());
   if(u.origin!==new URL(base).origin)return route.abort();
   if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:'export const supabase=null,isSupabaseConfigured=false;export const getProfile=async()=>null,requireUser=async()=>null,showSetupNotice=()=>false,friendlyError=e=>e.message,formatDate=v=>String(v||"—");'});
   return route.continue();
  });
  for(const path of ['index.html','learning.html','learning.html?year=K','learning.html?year=6']){
   const page=await ctx.newPage();
   const response=await page.goto(base+'/'+path,{waitUntil:'load'});
   assert.ok(response.ok(),path);
   await page.waitForFunction(()=>!document.documentElement.classList.contains('preparing-section'));
   assert.equal(await page.locator('html').getAttribute('lang'),'en-AU');
   assert.equal(await page.locator('h1:visible').count(),1,path);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+3),path+' overflow');
   const canonical=await page.locator('link[rel=canonical]').getAttribute('href');
   assert.ok(canonical.startsWith('https://acornandshine.com/'),path);
   assert.ok(await page.locator('main#main-content').count(),path);
   const logo=page.locator('header .brand img').first();
   assert.ok(await logo.evaluate(i=>i.complete&&i.naturalWidth>0),path+' logo');
   assert.match(await logo.getAttribute('src'),/logo-display\.webp/);
   if(path.includes('?year=')){
    const change=page.getByRole('navigation',{name:'Learning breadcrumb'}).getByRole('link',{name:'Change year'});
    await change.click();
    await page.locator('#year-selector').waitFor({state:'visible'});
   }
   console.log(engine,width,path,'passed');
   await page.close();
  }
  await ctx.close();
 }
}finally{await browser.close();}
