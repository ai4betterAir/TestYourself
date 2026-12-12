import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium,firefox,webkit}=createRequire(import.meta.url)('playwright');
const base=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173',origin=new URL(base).origin;
const engine=process.env.TEST_BROWSER;
const choices={chromium,firefox,webkit};
if(!choices[engine])throw Error('Choose TEST_BROWSER=chromium, firefox or webkit');
const browser=await choices[engine].launch({headless:true});
try{
 for(const width of [360,390,768,1280]){
  const ctx=await browser.newContext({viewport:{width,height:900}});
  await ctx.route('**/*',route=>{
    const u=new URL(route.request().url());
    if(u.origin!==origin)return route.abort();
    if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:`
export const isSupabaseConfigured=true,showSetupNotice=()=>false,friendlyError=e=>e.message,requireUser=async()=>null,getProfile=async()=>null,formatDate=v=>String(v||'—');
export const supabase={auth:{getUser:async()=>({data:{user:null}}),onAuthStateChange:()=>({}),signUp:async()=>{window.unexpectedSignup=true;throw Error('Unexpected signup');}},rpc:async()=>{window.unexpectedRPC=true;throw Error('Unexpected RPC');}};
`});
    return route.continue();
  });
  for(const route of ['safe-learning.html','curriculum-guide.html','sign-up.html','leaderboard.html','dashboard.html?demo=student','dashboard.html?demo=parent','dashboard.html?demo=teacher']){
   const page=await ctx.newPage(),response=await page.goto(base+'/'+route);
   assert.equal(response.ok(),true,route);
   if(route==='safe-learning.html'){await page.getByRole('heading',{name:'Learn safely',exact:true}).waitFor();assert.equal(await page.locator('a[href="support.html"]').count()>0,true);}
   if(route==='curriculum-guide.html'){await page.locator('#year-K details summary').first().click();assert.equal(await page.locator('#year-K details').first().getAttribute('open'),'');}
   if(route==='sign-up.html'){await page.waitForFunction(()=>document.querySelector('#signUpForm').dataset.authReady==='true');assert.equal(await page.locator('#createAccountButton').isDisabled(),true);await page.evaluate(()=>document.querySelector('#signUpForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));assert.equal(await page.evaluate(()=>!!window.unexpectedSignup),false);}
   if(route==='leaderboard.html'){await page.waitForFunction(()=>document.querySelector('#lbModeBanner').textContent.includes('paused'));assert.equal(await page.evaluate(()=>!!window.unexpectedRPC),false);}
   if(route.startsWith('dashboard')){await page.locator('#reminderPanel .reminder-tile').first().waitFor();assert.equal(await page.locator('#reminderPanel .reminder-tile').count(),5);}
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+3),engine+' '+width+' '+route+' horizontal overflow');
   await page.close();
  }
  await ctx.close();
 }
 console.log(engine+': 28 release scenarios passed across four viewport widths.');
}finally{await browser.close();}
