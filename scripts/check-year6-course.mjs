import assert from 'node:assert/strict';

export async function checkYear6(localContext, base) {
  const ctx = await localContext({viewport:{width:360,height:840}});
  try {
    const page = await ctx.newPage(), errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    for (const subject of ['english','maths','reading']) {
      await page.goto(base+'/subject.html?year=6&subject='+subject+'&week=35#year6-course');
      await page.waitForSelector('#y6-current h3',{timeout:9000});
      assert.equal(await page.inputValue('#y6-week'),'34');
      await page.click('#y6-all');
      assert.equal(await page.locator('#y6-map li').count(),40);
      assert.equal(await page.locator('#y6-map section').count(),4);
      await page.click('#y6-all');
      if(subject==='reading')continue;
      if(subject==='maths'){
        await page.click('#y6-current button');
        assert.match(await page.textContent('#y6-current output'),/out of 80/);
      }
      await page.click('#y6-terms button:first-child');
      await page.evaluate(subject=>{
        const $=s=>document.querySelector(s);
        const seen=new Set();
        for(let i=0;i<40;i++){
          const name=$('#y6-current h3').textContent;
          if(seen.has(name))throw Error('Duplicate weekly lesson '+name);
          seen.add(name);
          if($('#year6-course').scrollWidth>$('#year6-course').clientWidth+2)throw Error('Course width '+name);
          const links=Array.from(document.querySelectorAll('#y6-current a')).map(a=>new URL(a.href));
          if(subject==='maths'){
            if(!links.every(u=>u.searchParams.get('year')==='6'&&u.searchParams.get('subject')==='maths'))throw Error(name);
            if(document.querySelectorAll('#y6-current details').length!==2)throw Error('Method and extension '+name);
          }else{
            if(!links.some(u=>u.searchParams.get('skill')==='writing'&&Number(u.searchParams.get('activity'))===i+7))throw Error('Draft link '+name);
            if(!links.some(u=>u.searchParams.get('skill')==='writing'&&Number(u.searchParams.get('activity'))===i+51))throw Error('Writing challenge '+name);
            if(!links.some(u=>u.searchParams.get('skill')==='reading'&&Number(u.searchParams.get('activity'))===9+Math.floor(i/5)))throw Error('Source '+name);
            const bonus=links.filter(u=>u.searchParams.get('skill')==='reading'&&Number(u.searchParams.get('activity'))>=17);
            if(bonus.length!==2||bonus.some((u,j)=>Number(u.searchParams.get('activity'))!==17+2*Math.floor(i/5)+j))throw Error('Challenge links '+i);
            for (const [skill,start] of [['grammar',17],['spelling',18]]) {
              const extra=links.filter(u=>u.searchParams.get('skill')===skill && Number(u.searchParams.get('activity'))>=start);
              if(extra.length!==2||extra.some((u,j)=>Number(u.searchParams.get('activity'))!==start+2*Math.floor(i/5)+j))throw Error(skill+' extension links '+i);
            }
            const answers=Array.from(document.querySelectorAll('.y6-answer button'));
            if(answers.length!==4)throw Error('Options '+name);
            let count=0;
            for(const b of answers){b.click();if($('.y6-ok'))count++;}
            if(count!==1)throw Error('Answer '+name);
          }
          if(i<39)$('#y6-next').click();
        }
      },subject);
      assert(await page.locator('#y6-next').isDisabled());
    }
    const url=base+'/english-practice.html?grade=6&skill=';
    await page.goto(url+'reading');
    assert.equal(await page.inputValue('#skillChoice'),'8');
    await page.evaluate(()=>{
      for(const [skill,first,n] of [['reading',8,6],['grammar',8,5],['spelling',9,5]]){
        document.querySelector('[data-skill="'+skill+'"]').click();
        const lessons=DATA[skill][6];
        if(lessons.length!==first+24)throw Error(skill+' count');
        for(let k=first;k<lessons.length;k++){
          const sel=document.querySelector('#skillChoice');
          sel.value=k;
          sel.dispatchEvent(new Event('change'));
          const item=lessons[k];
          const questions=item.qs||item.exercises.map(q=>[q.text,q.options,0,q.why]);
          const cards=document.querySelectorAll('#'+(skill==='reading'?'reading':'quiz')+'Activity .batch-question-list .question-card');
          const expected = k>=first+8 ? 8 : n;
          if(expected===8 && skill==='reading'){
            const host=document.querySelector('#readingActivity');
            if(!item.genre||item.p.split(/\s+/).length<350||!item.prompt||!item.model)throw Error(item.t);
            if(host.querySelectorAll('.question-card details').length!==8)throw Error('Revisit '+k);
            const sample=host.querySelector('.y6-response details');
            if(sample.open||!sample.textContent.includes(item.model))throw Error('Model '+k);
            if(host.scrollWidth>host.clientWidth+2)throw Error('Reading width '+k);
          }
          if(expected===8 && skill!=='reading'){
            const host=document.querySelector('#quizActivity');
            if(!item.challenge || host.scrollWidth>host.clientWidth+2)throw Error('Language challenge '+skill+' '+k);
          }
          if(cards.length!==expected||questions.length!==expected)throw Error('Question count '+item.t);
          questions.forEach(([ask,options,a,why],i)=>{
            if(!why||!ask||new Set(options).size!==4||options.some(o=>!o))throw Error('Invalid item '+ask);
            const card=cards[i];
            Array.from(card.querySelectorAll('.answers button')).find(b=>b.textContent===options[a]).click();
            card.querySelector(':scope>button').click();
            if(!card.querySelector('.feedback').textContent.includes(why))throw Error('Missing reason '+ask);
            if(!card.querySelector('.correct')||card.querySelector('.wrong'))throw Error(ask);
          });
        }
      }
    });
    await page.goto(url+'spelling&activity=18#lessonGrid');
    assert.equal(await page.inputValue('#skillChoice'),'17');
    const box=page.locator('#quizActivity .y6-mode input');
    await box.check();
    const cards=page.locator('#quizActivity .question-card');
    const first=cards.first();
    assert(!(await first.locator('.answers').isVisible()));
    await first.locator('input').fill('  ADMITTED  ');
    await first.locator('input').press('Enter');
    assert.equal(await first.locator('.correct').count(),1);
    await cards.nth(1).locator('input').fill('performming');
    await cards.nth(1).locator('.y6-try button').click();
    assert(await cards.nth(1).locator('.answers').isVisible());
    await cards.nth(1).getByRole('button',{name:'performing',exact:true}).click();
    await cards.nth(1).getByRole('button',{name:'Check answer'}).click();
    await box.uncheck();
    assert.equal(await page.textContent('#quizActivity .batch-summary'),'2 of 8 questions answered.');
    await page.goto(url+'reading&activity=32#lessonGrid');
    assert.equal(await page.inputValue('#skillChoice'),'31');
    await page.click('.question-card:first-child .y6-revisit summary');
    assert(await page.isVisible('.question-card:first-child .y6-scroll'));
    await page.click('.question-card:first-child .answers button:first-child');
    await page.click('.question-card:first-child > button');
    assert.equal(await page.locator('.question-card:first-child .correct').count(),1);
    await page.click('.y6-response summary');
    assert(await page.isVisible('.y6-response details p'));
    await page.goto(url+'writing&activity=46');
    assert.equal(await page.locator('#writingSources details').count(),2);
    await page.click('#writingSources summary');
    assert.equal(await page.locator('#writingSources table').count(),2);
    await page.click('#english-test-start');
    await page.evaluate(()=>{
      const counts={},sets=new Set(),topics={GRAMMAR:new Set(),SPELLING:new Set()};
      for(let i=0;i<20;i++){
        const type=document.getElementById('englishTestSkill').textContent;
        counts[type]=(counts[type]||0)+1;
        if(i===4 && !window.Year6Challenges.some(s=>s.qs.some(q=>q[0]===document.getElementById('englishTestQuestion').textContent)))throw Error('Missing challenge in test');
        if(topics[type]) {
          const prompt=document.getElementById('englishTestQuestion').textContent;
          const unit=window.Year6Extension[type.toLowerCase()].find(u=>type==='GRAMMAR'?
            u.qs.some(q=>q[0]===prompt):u.exercises.some(q=>prompt===q.text+' · '+q.ask));
          if(unit)topics[type].add(unit.t);
        }
        if(type==='READING')sets.add(document.getElementById('englishTestContext').textContent);
        document.querySelector('#englishTestAnswers button').click();
        document.getElementById('englishTestNext').click();
      }
      if(topics.GRAMMAR.size!==4 || topics.SPELLING.size!==4)throw Error('Extension topic mix');
      if(sets.size!==2||counts.READING!==8||counts.SPELLING!==6||counts.GRAMMAR!==6)throw Error('Unbalanced test');
    });
    assert.deepEqual(errors,[]);
    console.log('Year 6 passed 40 English and Maths weeks, 512 questions including 256 new grammar and spelling questions, typed recall, paired sources and 20-item test.');
  } finally {await ctx.close();}
}
