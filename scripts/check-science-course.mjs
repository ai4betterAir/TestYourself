import assert from 'node:assert/strict';

export async function checkScience(context,base){
  const unique=new Set();
  const page=await context.newPage(),errors=[];
  page.setDefaultTimeout(8500);
  page.on('pageerror',e=>errors.push(e.message));
  async function visit(path){
    const r=await page.goto(base+'/'+path,{waitUntil:'domcontentloaded',timeout:25000});
    assert.ok(r.ok(),path);
  }
  const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Overflow at '+page.url());
  for(const year of 'K123456'){
    await page.setViewportSize({width:[360,430,768,1280][('K123456'.indexOf(year))%4],height:850});
    await visit('subject.html?subject=science&year='+year);
    assert.equal(await page.locator('a.maths-topic[href*="science.html?"]').count(),14);
    await visit('science.html?year='+year);
    assert.equal(await page.locator('.sc-grid a').count(),14);
    assert.ok(await page.locator('#project textarea').count());
    await fit();
    await page.evaluate(y=>localStorage.setItem('as.science.v1.'+y+'.mute','yes'),year);
    for(let n=1;n<=14;n++){
      await visit('science.html?year='+year+'&unit='+n);
      if(n>8)assert.equal(await page.locator('.hz-figure').count(),1);
      await page.evaluate(()=>{
        const click=k=>{
          const btn=document.querySelector('[data-do="'+k+'"]');
          if(!btn||btn.disabled)throw Error('Unavailable control '+k+' in '+location.search);
          btn.click();
        };
        if(document.querySelector('.hz-figure')){
          const unit=window.SciencePath[document.body.dataset.year].units[Number(new URLSearchParams(location.search).get('unit'))-1];
          for(let i=0;i<3;i++){
            click('case-'+i);click('idea-'+unit.order[i]);click('check');click('steps');
            const rows=document.querySelectorAll('.hz-data tbody tr');
            if(rows.length!==i+1||rows[i].cells[1].textContent!==unit.results[unit.order[i]]||
              !document.querySelector('.sc-result').textContent.includes('You predicted it')||
              !document.querySelector('.sc-steps').textContent.includes(unit.why))throw Error('Incorrect observation in '+location.search);
            if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Explore overflow in '+location.search);
          }
          click('case-0');
        }
        click('idea-1');click('check');click('steps');
        if(document.querySelectorAll('.sc-steps li').length!==3)throw Error('Expected three steps');
        click('case-2');click('idea-0');click('check');click('examples');
        for(let i=0;i<10;i++){
          click('ex-'+i);click('show');
          if(!document.querySelector('.sc-flow,.lab-drawing svg')||!document.getElementById('sc-listen'))throw Error('Missing scene or Listen');
        }
        const extra=document.querySelector('#sc-extra');
        extra.open=true;
        if(extra.querySelector('[data-do="option-0"]')){
          click('option-0');click('another');
        }
        click('sheet');click('guide');
        if(!document.querySelector('#sc-guide:not([hidden])'))throw Error('Missing key');
        click('close');
      });
      await fit();
      for(const mode of ['practice','test']){
        await visit('science.html?year='+year+'&unit='+n+'&mode='+mode);
        const items=await page.evaluate(test=>{
          const click=k=>document.querySelector('[data-do="'+k+'"]').click();
          const prompts=new Set();
          for(let i=0;i<20;i++){
            prompts.add(document.querySelector('#sc-lesson h2').textContent);
            click('answer-1');
            if(!!document.querySelector('.sc-result')===test)throw Error('Incorrect feedback timing');
            if(!test&&document.querySelector('[data-do="retry"]')){
              click('retry');click('answer-0');
              if(document.querySelector('[data-do="retry"]'))throw Error('Retry failed');
            }
            if(i===19)click('finish');
            else {click('nextq');document.querySelector('[data-do="continue"]')?.click()}
          }
          click('q-0');
          if(!document.querySelector('.sc-result'))throw Error('No feedback after submission');
          return [...prompts];
        },mode==='test');
        if(mode==='practice'){assert.equal(items.length,20);items.forEach(item=>unique.add(item))}
        await fit();
      }
    }
    console.log('Science '+year+' passed • 14 units, 6 hazard and climate labs, 140 examples, printable guides, practice and test review');
  }
  assert.equal(unique.size,1960,'Duplicate prompt in the K–6 practice bank');
  assert.deepEqual(errors,[]);
  await page.close();
}
