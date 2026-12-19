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
 // Touch-oriented and landscape viewport checks; Firefox does not support isMobile.
 for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}]){
  const ctx=await browser.newContext({viewport,hasTouch:true,reducedMotion:'reduce',...(engine==='firefox'?{}:{isMobile:true})});
  await ctx.route('**/*',route=>{
   const u=new URL(route.request().url());
   if(u.origin!==origin)return route.abort();
   if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:'export const supabase=null,isSupabaseConfigured=false;export const requireUser=async()=>null,getProfile=async()=>null,showSetupNotice=()=>false,friendlyError=e=>e.message,formatDate=v=>String(v||"—");'});
   return route.continue();
  });
  try{
   for(const path of ['index.html','index.html#grades','privacy.html','support.html']){
    const page=await ctx.newPage();
    try{
     const label=engine+' '+viewport.width+'x'+viewport.height+' '+path;
     assert.ok((await page.goto(base+'/'+path)).ok(),label+' HTTP');
     await page.waitForFunction(()=>document.querySelector('main, [role="main"]')?.getAttribute('tabindex')==='-1');
     const overflow=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,offenders:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>document.documentElement.clientWidth+3}).slice(0,12).map(e=>({tag:e.tagName,id:e.id,classes:typeof e.className==='string'?e.className:'',right:Math.round(e.getBoundingClientRect().right)}))}));
     assert.ok(overflow.scroll<=overflow.width+3,label+' overflow '+JSON.stringify(overflow));
     const skip=page.getByRole('link',{name:/skip to (main )?content/i}).first();
     await skip.focus();
     await page.keyboard.press('Enter');
     assert.ok(await page.evaluate(()=>document.activeElement===document.querySelector('main, [role="main"]')),label+' skip focus');
     const menu=page.locator('body > header .as-mobile-trigger').first();
     await menu.waitFor({state:'visible'});
     assert.ok(await menu.evaluate(b=>b.getBoundingClientRect().width>=44&&b.getBoundingClientRect().height>=44),label+' touch target');
     await menu.tap();
     assert.equal(await menu.getAttribute('aria-expanded'),'true',label+' menu open');
     const panel=page.locator('body > header .as-mobile-panel').first();
     assert.ok(await panel.isVisible(),label+' visible navigation');
     await page.keyboard.press('Escape');
     assert.equal(await menu.getAttribute('aria-expanded'),'false',label+' menu closed');
     assert.ok(await menu.evaluate(b=>document.activeElement===b),label+' restored menu focus');
     assert.equal(await panel.isVisible(),false,label+' hidden navigation');
    }finally{await page.close();}
   }
  }finally{await ctx.close();}
 }
 console.log(engine+': 12 extra touch, landscape and keyboard-navigation scenarios passed.');
}finally{await browser.close();}
