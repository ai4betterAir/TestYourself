import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const m=await import('data:text/javascript;base64,'+Buffer.from(readFileSync(new URL('../js/dashboard-finish-model.js',import.meta.url))).toString('base64'));
const now=Date.parse('2026-12-12T12:00:00Z'),at=d=>new Date(now+d*86400000).toISOString();
assert.deepEqual(m.reminderSummary([{due_at:at(1)},{due_at:at(-1),allow_late:true},{due_at:at(-1),allow_late:false},{opens_at:at(1),due_at:at(2)},{submitted_at:at(-1)},{submitted_at:at(-8)},{due_at:at(8)}],now),{overdue:1,dueSoon:1,scheduled:1,recent:1,closed:1});
assert.equal(m.reminderSummary(null),null);
assert.deepEqual(m.profileChanges('student','  Sample   Learner ','K'),{full_name:'Sample Learner',year_level:'K'});
assert.deepEqual(m.profileChanges('parent','Sample Parent','6'),{full_name:'Sample Parent'});
assert.throws(()=>m.profileChanges('admin','Name','4'));
assert.throws(()=>m.profileChanges('student','Name','8'));
assert.throws(()=>m.profileChanges('student','  ','4'));
const {chromium}=createRequire(import.meta.url)('playwright');
const base=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173',origin=new URL(base).origin;
const browser=await chromium.launch({headless:true});
try{
 for(const width of [360,390,768,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.route('**/*',route=>{
   const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();
   if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:"export const supabase=null,isSupabaseConfigured=false;export const formatDate=v=>String(v||'—');export const getProfile=async()=>null,requireUser=async()=>null,showSetupNotice=()=>false,friendlyError=e=>e.message;"});
   return route.continue();
  });
  for(const role of ['student','parent','teacher']){
   const page=await context.newPage();
   await page.goto(base+'/dashboard.html?demo='+role);
   await page.locator('#reminderPanel .reminder-tile').first().waitFor();
   await page.waitForFunction(()=>document.querySelector('#reminderContent').textContent.includes('Due in 7 days')&&document.querySelector('#overviewSection [data-family-homework-list] .assignment-board-card'));
   assert.equal(await page.locator('#reminderPanel .reminder-tile').count(),5);
   if(await page.locator('#mobileNav').isVisible()){
    await page.locator('#mobileNav').click();
    assert.equal(await page.locator('#mobileNav').getAttribute('aria-expanded'),'true');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#mobileNav').getAttribute('aria-expanded'),'false');
    await page.locator('#mobileNav').click();
   }
   await page.locator('.dashboard-nav [data-section="progress"]').click();
   assert.equal(await page.locator('.dashboard-nav [data-section="progress"]').getAttribute('aria-current'),'page');
   await page.locator('#learningHistoryPeriod').waitFor({state:'visible'});
   await page.locator('#learningHistoryPeriod').selectOption('7');
   assert.equal(await page.locator('#learningAnalyticsContent').isVisible(),true);
   if(await page.locator('#mobileNav').isVisible())await page.locator('#mobileNav').click();
   await page.locator('.dashboard-nav [data-section="settings"]').click();
   assert.equal(await page.locator('#profileForm button[type="submit"]').isDisabled(),true);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+3),role+' '+width+' horizontal overflow');
   await page.close();
  }
  await context.close();
 }
 console.log('E12.7–E12.10 dashboard model and 12 role/viewport browser scenarios passed.');
}finally{await browser.close();}
