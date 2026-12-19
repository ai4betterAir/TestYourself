// Run in the existing local Playwright suite. No login or external requests.
import assert from 'node:assert/strict';

export async function checkEnglish2(localContext,base) {
  const context=await localContext({viewport:{width:360,height:820}});
  try{
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const open=async url=>{
      const response=await page.goto(new URL(url,base+'/').href);
      assert(response.ok(),url);
    };
    await open('subject.html?year=2&subject=english');
    await page.locator('.e4-choose button').nth(1).click();
    const urls=await page.locator('a.maths-topic:not(#english-reading)').evaluateAll(nodes=>nodes.map(n=>n.href));
    assert.equal(new Set(urls).size,16);
    for(const [i,url] of urls.entries()){
      const q=new URL(url).searchParams;
      assert.equal(q.get('mode'),'practice');
      assert.equal(q.get('lesson'),String(i));
      assert.equal(q.get('year'),'2');
      await page.setViewportSize({width:[360,768,1280][i%3],height:860});
      await open(url);
      await page.locator('.e4-options button').first().waitFor({timeout:8000});
      await page.evaluate(index=>{
        const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
        const check=(ok,reason)=>{if(!ok)throw Error('English 2 topic '+index+' '+reason);};
        const click=s=>{const button=$(s);check(button&&!button.disabled,s);button.click();};
        const width=()=>check(document.documentElement.scrollWidth<=innerWidth+3,'horizontal overflow');
        const u=window.English2Bank[index];
        check(u.title===$('#e4-title').textContent,'heading');
        check(all('.as-topic-strip a').length===16,'navigation');
        if(index===0){
          const prompts=new Set();
          for(const topic of window.English2Bank){
            for(const [key,n] of [['learn',10],['practice',20],['test',20]]){
              check(topic[key].length===n,key+' count');
              for(const q of topic[key]){
                check(q.why&&q.ask&&q.text&&q.options.length===4&&new Set(q.options).size===4&&q.options.includes(q.answer),'question format');
                prompts.add(q.text+'|'+q.ask);
              }
            }
          }
          check(prompts.size===800,'unique items');
        }
        const answer=(q,ok)=>all('.e4-options button').find(b=>(b.lastChild.textContent===q.answer)===ok).click();
        click('[data-mode=learn]');
        for(const q of u.learn){
          check($('.e4-response strong').textContent===q.answer,'example');
          width();
          click('.next');
        }
        for(const q of u.practice){
          answer(q,false);
          check($('.e4-response details')&&$('.next').disabled,'hint');
          answer(q,true);
          check($('.e4-response.hit'),'correct response');
          width();
          click('.next');
        }
        check($('.e4-score').textContent.startsWith('0 / 20'),'first try score');
        click('.next');
        const seen=new Set();
        for(let k=0;k<20;k++){
          const q=u.test.find(item=>item.text===$('.e4-stimulus').textContent);
          check(q&&!seen.has(q),'test item');
          seen.add(q);
          answer(q,k!==1);
          check(!$('.e4-response').textContent&&!$('.e4-options .hit')&&!$('.e4-options .miss'),'test feedback before submission');
          width();
          click('.next');
        }
        check($('.e4-score').textContent.startsWith('19 / 20'),'test score');
        click('.e4-grid .miss');
        check($('.e4-response.miss')&&$('.e4-options .hit'),'review');
      },i);
    }
    console.log('Year 2 English passed 16 lessons, 160 examples, 320 practice questions and 320 test questions.');
    await open('english-year2-reading.html?story=21');
    await page.evaluate(()=>{
      if(Y2_READINGS.length!==30||y2Current!==20)throw Error('Year 2 library link');
      let count=0;
      for(let i=0;i<30;i++){
        y2Current=i;
        y2Render();
        const row=Y2_READINGS[i];
        const questions=[['main',row.main[4]],['detail',row.detail[2]],['vocab',row.vocab[2]],['sequence',row.seq[2]],['infer',row.infer[2]]];
        if(i>=20)questions.push(['extra',row.extra[2]]);
        for(const [id,key] of questions){
          const buttons=Array.from(document.getElementById(id+'Choices').children);
          const right=buttons.find(b=>Number(b.dataset.i)===key);
          if(!right||buttons.length!==4)throw Error(row.t+' '+id);
          buttons.find(b=>b!==right).click();
          if(!right.classList.contains('correct'))throw Error(row.t+' correction');
          right.click();
          if(!document.getElementById(id+'Feedback').textContent.includes('Correct!'))throw Error(row.t+' feedback');
          count++;
        }
      }
      if(count!==160)throw Error('Year 2 reading total');
    });
    await open('english-practice.html?grade=2&skill=reading');
    await page.evaluate(()=>{
      for(const [key,start,count] of [['reading',9,19],['grammar',8,16],['spelling',9,14],['writing',0,100]]){
        document.querySelector('[data-skill="'+key+'"]').click();
        const items=DATA[key][2];
        if(items.length!==count)throw Error(key+' count');
        for(let j=start;j<items.length;j++){
          const item=items[j];
          if(key==='writing'){
            const picker=document.querySelector('#writingChoice');
            picker.value=j;
            picker.dispatchEvent(new Event('change'));
            if(document.getElementById('writingTitle').textContent!==item.title||item.check.length!==4||item.plan.length!==3)throw Error(item.t);
            continue;
          }
          document.querySelectorAll('#lessonGrid button')[j].click();
          const q=item.qs||item.exercises.map(x=>[x.text,x.options,0]);
          const cards=Array.from(document.querySelectorAll('.batch-question-list .question-card')).filter(n=>n.offsetWidth);
          if(cards.length!==q.length)throw Error(item.t+' missing questions');
          cards.forEach((card,k)=>{
            const answer=q[k][1][q[k][2]];
            Array.from(card.querySelectorAll('.answers button')).find(b=>b.textContent===answer).click();
            card.querySelector(':scope>button').click();
            if(card.querySelector('.wrong')||!card.querySelector('.correct'))throw Error(item.t+' answer');
          });
        }
      }
    });
    await open('early-topic.html?year=2&subject=english&lesson=0&intro=1');
    await page.locator('.guide-play').waitFor({timeout:8000});
    await open('early-topic.html?year=4&subject=english&lesson=0&mode=practice');
    await page.locator('.e4-options button').first().waitFor({timeout:8000});
    assert.equal(await page.locator('#e4-title').textContent(),'Complex sentences');
    assert.deepEqual(errors,[]);
    console.log('Year 2 reading, writing, activities and Year 4 English regression passed.');
  }finally{await context.close();}
}
