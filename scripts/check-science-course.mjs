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
    const count=({K:19,1:21,2:23})[year]||26;
    await page.setViewportSize({width:[360,430,768,1280][('K123456'.indexOf(year))%4],height:850});
    await visit('subject.html?subject=science&year='+year);
    assert.equal(await page.locator('a.maths-topic[href*="science.html?"]').count(),count);
    if(year==='4'){
      const cards=page.locator('.maths-topic img.s4-image');
      assert.equal(await cards.count(),26);
      assert.equal(new Set(await cards.evaluateAll(nodes=>nodes.map(n=>n.src))).size,26);
      for(const width of [360,768,1360]){
        await page.setViewportSize({width,height:850});
        await fit();
      }
      await page.locator('.maths-practice button').last().click();
      assert.equal(await page.locator('.maths-topic[href$="mode=test"]').count(),26);
      await page.setViewportSize({width:360,height:850});
    }else assert.equal(await page.locator('body.s4').count(),0);
    await visit('science.html?year='+year);
    assert.equal(await page.locator('.sc-grid a').count(),count);
    assert.ok(await page.locator('#project textarea').count());
    await fit();
    await page.evaluate(y=>localStorage.setItem('as.science.v1.'+y+'.mute','yes'),year);
    for(let n=1;n<=count;n++){
      await visit('science.html?year='+year+'&unit='+n);
      if(year==='4'){
        const photo=page.locator('#sc-lesson .s4-picture');
        assert.equal(await photo.count(),1);
        await photo.locator('img').evaluate(img=>img.decode());
        if(n===1){
          for(const width of [1360,360]){
            await page.setViewportSize({width,height:850});
            await fit();
            await photo.click();
            await page.locator('dialog.s4-detail[open] img').evaluate(img=>img.decode());
            await fit();
            await page.keyboard.press('Escape');
            await page.locator('dialog.s4-detail').waitFor({state:'detached'});
          }
        }
      }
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
        if(year==='4')await page.locator('#sc-lesson .s4-picture img').evaluate(img=>img.decode());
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
    const studio=key=>'science.html?year='+year+'&studio='+key;
    await visit(studio('labs'));
    const links=await page.locator('.sd-shelf a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
    assert.equal(links.length,({K:2,1:5,2:8})[year]||10);
    await fit();
    for(const path of links){
      await visit(path);
      await page.evaluate(()=>{
        const el=document.querySelector('#sd-work select');
        el.selectedIndex=1;
        el.dispatchEvent(new Event('change',{bubbles:true}));
        document.querySelector('[data-predict="1"]').click();
        document.querySelector('#sd-run').click();
        if(!document.querySelector('#sd-result svg')||!document.querySelector('#sd-scene svg'))throw Error('Missing experiment drawing');
        if(!document.querySelector('#sd-result details')||document.querySelectorAll('.sd-track').length!==2)throw Error('Missing comparison');
        document.querySelector('#sd-result details').open=true;
      });
      await fit();
    }
    await visit(studio('dictionary'));
    assert.equal(await page.locator('#sd-work details').count(),count);
    await visit(studio('field'));
    await page.locator('#sd-note').fill('My observations');
    await page.locator('#sd-save').click();
    await page.reload({waitUntil:'domcontentloaded'});
    assert.equal(await page.locator('#sd-note').inputValue(),'My observations');
    if(Number(year)>=4){
      await visit(studio('challenge'));
      assert.equal(await page.locator('#sd-work textarea').count(),3);
    }
    for(const view of ['review','exam']){
      await visit(studio(view));
      await page.evaluate(({count,view})=>{
        const area=document.querySelector('#sd-work');
        area.querySelector('[data-level="3"]').click();
        for(let i=0;i<count;i++){
          area.querySelector('[data-pick="0"]').click();
          if(Boolean(area.querySelector('.sc-result'))!==(view==='review'))throw Error('Wrong workshop feedback timing');
          area.querySelector('#sd-next').click();
        }
        if(area.querySelectorAll('details').length!==count||/undefined|NaN/.test(area.textContent))throw Error('Incomplete workshop review');
      },{count,view});
      await fit();
    }
    console.log('Science '+year+' passed • '+count+' units, '+links.length+' simulations, worksheets, practice, quiz review, dictionary, field notebook and exam');
  }
  assert.equal(unique.size,3340,'Duplicate prompt in the K–6 practice bank');
  assert.deepEqual(errors,[]);
  await page.close();
}
