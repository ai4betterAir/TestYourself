// Run against a local static server with Playwright installed.
// Only the local site and the in-memory test client are reachable in this test.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='http://127.0.0.1:4173';
const browser=await chromium.launch({headless:true});
try {
  const context=await browser.newContext({viewport:{width:320,height:850},reducedMotion:'reduce'});
  const records=[];
  let disconnected=false,identity='student-a';
  await context.exposeFunction('testRead',id=>records.filter(row=>row.student_id===id));
  await context.exposeFunction('testInsert',row=>{
    assert.equal(row.student_id,identity);
    if(disconnected)return {error:{message:'Interrupted write'}};
    records.push(row);
    return {error:null};
  });
  await context.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin)return route.abort();
    if(url.pathname==='/js/supabase-client.js'){
      return route.fulfill({contentType:'text/javascript',body:`
        export const supabase={
          auth:{getSession:async()=>({data:{session:{user:{id:'${identity}'}}}}),onAuthStateChange(){}},
          rpc:async()=>({data:'student'}),
          from:()=>({
            insert:row=>window.testInsert(row),
            select:()=>({eq:(_,id)=>({order:()=>({limit:async()=>({data:await window.testRead(id)})})})})
          })
        };`});
    }
    return route.continue();
  });
  async function visit(path){
    const page=await context.newPage();
    await page.addInitScript(()=>{if(location.protocol==='http:')localStorage.setItem('acorn-games-muted','yes');});
    await page.goto(origin+'/'+path);
    await page.waitForFunction(()=>document.querySelector('#acStatus').textContent.includes('Saved to your student'));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    return page;
  }
  const pizza='play-and-learn.html?year=3&game=pizza';
  const serve=async(page,count)=>{
    for(let i=0;i<count;i++)await page.locator('.ax-pie button').nth(i).click();
    await page.click('.ax-bar .primary');
  };
  let p=await visit(pizza);
  await serve(p,0);
  assert.equal(records.length,0);
  disconnected=true;
  await serve(p,3);
  await p.waitForFunction(()=>document.querySelector('#acStatus').textContent.includes('Waiting'));
  await p.close();
  disconnected=false;
  identity='student-b';
  p=await visit(pizza);
  assert.equal(records.length,0);
  assert.equal(await p.locator('.ac-growth-total strong').textContent(),'0 acorns');
  await p.close();
  identity='student-a';
  p=await visit(pizza);
  await p.getByText('Continue at round 2 of 5').click();
  assert.equal(await p.locator('#round').textContent(),'Round 2 of 5');
  assert.equal(await p.locator('#stars .earned').count(),1);
  assert.equal(await p.locator('.ac-growth-total strong').textContent(),'5 acorns');
  await serve(p,6);
  await p.waitForFunction(()=>document.querySelector('.ac-growth-total strong').textContent==='10 acorns');
  await p.close();
  p=await visit(pizza);
  await serve(p,3);
  assert.deepEqual(records.map(x=>x.round_no),[1,2]);
  assert.equal(await p.locator('.ac-growth-total strong').textContent(),'10 acorns');
  await p.close();
  p=await visit('play-and-learn.html?year=3');
  assert.match(await p.locator('[data-key=pizza] .ac-mark').textContent(),/2\/5/);
  console.log('Game progress passed: interrupted save, account separation, resume, replay and library.');
} finally {await browser.close();}
