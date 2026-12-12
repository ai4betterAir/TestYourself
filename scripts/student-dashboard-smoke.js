import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const m=await import('data:text/javascript;base64,'+Buffer.from(readFileSync(new URL('../js/student-dashboard-model.js',import.meta.url))).toString('base64'));
const now=Date.parse('2026-12-12T12:00:00Z'),past='2026-12-11T12:00:00Z',future='2026-12-13T12:00:00Z';
const rows=[{due_at:future},{due_at:past,allow_late:true},{due_at:past,allow_late:false},{opens_at:future,due_at:future},{status:'closed',due_at:future},{submitted_at:past,score:8,total:10},{submitted_at:past,score:10,total:20},{submitted_at:past,score:99,total:10}];
const r=m.studentWorkSummary(rows,now);
assert.equal(r.actionable.length,2);assert.equal(r.overdue,1);assert.equal(r.scheduled,1);assert.equal(r.closed,2);assert.equal(r.completed.length,3);assert.equal(r.scored.length,2);assert.equal(r.accuracy,60);
assert.equal(m.studentWorkSummary([],now).accuracy,null);
assert.equal(m.studentWorkState({closed:true,opens_at:future},now),'closed');
const base='https://acornandshine.com/dashboard.html';
for(const url of ['https://example.invalid/a.html','javascript:alert(1)','//example.invalid/a.html',null,'https://acornandshine.com/a.js'])assert.equal(m.studentAssignmentHref(url,'x',base),null);
assert.equal(m.studentAssignmentHref('practice.html?grade=4&demo=student&assignment=old','new',base),'/practice.html?grade=4&assignment=new');
assert.throws(()=>m.studentRows({error:new Error('network'),data:null},'Your classes'),/could not load/);
assert.throws(()=>m.studentRows({data:null},'Your results'),/could not load/);
assert.deepEqual(m.studentRows({data:[]},'Your results'),[]);
console.log('E12.1 student dashboard model tests passed.');

 // Focused actual board rendering tests, with an inert SDK and no live requests.
const {createRequire}=await import('node:module');
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const server=process.env.SKILLUP_TEST_URL||'http://127.0.0.1:4173';
const origin=new URL(server).origin;
const browser=await chromium.launch({headless:true});
try{
 const context=await browser.newContext({viewport:{width:1100,height:900}});
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin!==origin)return route.abort();
  if(u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:"export const supabase=null,isSupabaseConfigured=false;export const formatDate=v=>String(v||'—');export const getProfile=async()=>null,requireUser=async()=>null,showSetupNotice=()=>false,friendlyError=e=>e.message;"});
  return route.continue();
 });
 const page=await context.newPage();
 await page.goto(server+'/dashboard.html?demo=student');
 const host=page.locator('#overviewSection [data-family-homework-list]');
 await host.locator('.assignment-board-card').first().waitFor();
 assert.equal(await page.locator('#portalRole').textContent(),'Student');
 assert.equal(await host.locator('.assignment-board-actions a').count(),0);
 await page.evaluate(async()=>{
  const {renderAssignmentBoard}=await import('/js/assignment-board.js?v=e12-1b-20261212');
  const future=new Date(Date.now()+86400000).toISOString(),past=new Date(Date.now()-86400000).toISOString();
  const base={kind:'homework',subject:'Maths',due_at:future,sender_name:'Sample teacher',total:10};
  renderAssignmentBoard(document.querySelector('#overviewSection [data-family-homework-list]'),[
    {...base,id:'open',title:'Open sample'},
    {...base,id:'late',title:'Late sample',due_at:past,allow_late:true},
    {...base,id:'scheduled',title:'Scheduled sample',opens_at:future},
    {...base,id:'closed',title:'Closed sample',closed:true},
    {...base,id:'complete',title:'Submitted sample',submitted_at:past,score:8}
  ],'student',{preview:true});
 });
 for(const [filter,expected] of [['all',5],['waiting',2],['scheduled',1],['closed',1],['completed',1]]){
  await host.locator('[data-board-filter="'+filter+'"]').click();
  assert.equal(await host.locator('.assignment-board-card').count(),expected,filter);
  assert.equal(await host.locator('.assignment-board-actions a').count(),0,'Preview must not link to real assignments');
 }
 await context.close();
 console.log('E12.1 student dashboard browser filter tests passed.');
}finally{await browser.close();}
