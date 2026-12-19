import assert from 'node:assert/strict';

export async function checkWritingStudio(localContext, base, year) {
  const context = await localContext({viewport:{width:360,height:820}});
  try {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const url = base + '/english-practice.html?grade=' + year + '&skill=writing';
    const total=100;
    const firstNew = {2:17,4:15,6:7}[year];
    await page.goto(url + '&activity=' + firstNew);
    assert.deepEqual(errors, []);
    const picker = page.locator('#writingChoice');
    assert.equal(await picker.count(), 1);
    assert.equal(await picker.inputValue(), String(firstNew - 1));
    assert.equal(await picker.locator('option').count(), total);
    assert.equal(await picker.locator('optgroup').count(), {2:17,4:17,6:20}[year]);
    for (const width of [360,768,1280]) {
      if (width !== 360) await page.goto(url);
      await page.setViewportSize({width,height:850});
      await page.evaluate(year => {
        const el = id => document.getElementById(id);
        const titles = new Set(), prompts = new Set();
        const check = (x, msg) => { if (!x) throw Error('Year ' + year + ' writing ' + msg); };
        DATA.writing[year].forEach((item,i) => {
          const picker = el('writingChoice');
          picker.value = i;
          picker.dispatchEvent(new Event('change'));
          titles.add(item.title);
          prompts.add(item.prompt);
          check(el('writingTitle').textContent === item.title, 'title ' + i);
          check(el('writingPrompt').textContent === item.prompt, 'prompt ' + i);
          check(el('writingPlan').children.length === 3, 'plan ' + i);
          check(el('writingChecklist').children.length === 4, 'checklist ' + i);
          check(el('wordGoalCard').textContent === item.goal, 'goal ' + i);
          check(el('writingBox').dataset.lesson === String(i), 'draft key ' + i);
          check(el('writingExample').hidden === (year === 4 && i < 14 || year === 6 && i < 6), 'example ' + i);
          if (year === 2 || i >= (year===6?6:14)) {
            check(item.example && item.challenge && !el('writingChallenge').hidden, 'challenge ' + i);
            check(el('writingExample').querySelector('p').textContent === item.example, 'sample text ' + i);
            check(el('writingChallenge').querySelector('p').textContent === item.challenge, 'extension text ' + i);
            el('writingExample').open = true;
          }
          if (i>=50) {
            if (year!==6 && i<90) check(el('writingType').textContent.startsWith('WEEK '+(i-49)+' · '),'week '+i);
            check(el('learnText').textContent===item.focus && item.focus, 'focus '+i);
            const sources=el('writingSources').querySelectorAll('details');
            check(sources.length===item.refs.length+Number(i>=90 && i<95),'sources '+i);
            item.refs.forEach((number,j)=>{
              check(sources[j].querySelector('summary').textContent.includes(DATA.reading[year][number-1].t),'reading '+i);
              sources[j].open=true;
              check(sources[j].querySelector('p').textContent===DATA.reading[year][number-1].p.split('\n\n')[0],'passage '+i);
            });
          }
          check(document.documentElement.scrollWidth <= innerWidth+2, 'overflow ' + i + ' at ' + innerWidth);
          check(el('writingChoice').getBoundingClientRect().right <= innerWidth, 'picker ' + i);
        });
        const expected=100;
        check(titles.size === expected && prompts.size === expected, 'unique activities');
      }, year);
    }
    const draft = page.locator('#writingBox');
    assert(await page.locator('#writingNext').isDisabled());
    await picker.selectOption('0');
    assert(await page.locator('#writingPrev').isDisabled());
    await draft.fill('First story');
    await page.click('#saveWriting');
    await picker.selectOption(String(total-1));
    await draft.fill('Last story');
    await page.click('#saveWriting');
    await page.reload();
    assert.equal(await draft.inputValue(), 'Last story');
    await page.click('#writingPrev');
    await draft.fill('Work in progress');
    await page.click('#writingNext');
    await page.click('#writingPrev');
    assert.equal(await draft.inputValue(), 'Work in progress');
    await picker.selectOption('0');
    assert.equal(await draft.inputValue(), 'First story');
    assert.equal(await page.textContent('#completeCount'), '2/'+total);
    {
      await picker.selectOption('91');
      const copy=page.locator('#copyWritingPassage');
      await copy.click();
      assert.match(await draft.inputValue(),{2:/^She gave her the jar/,4:/^Zara gave Liv/,6:/^Nia handed Eva/}[year]);
      assert.doesNotMatch(await draft.inputValue(),/Verified roles|Facts to check/);
      assert(await copy.isDisabled());
      assert(Number(await page.textContent('#wordCount'))>0);
      await draft.fill('My revised version');
      await picker.selectOption('98');
      assert.equal(await page.locator('#writingSources details').count(),2);
      await picker.selectOption('91');
      assert.equal(await draft.inputValue(),'My revised version');
      assert(await copy.isDisabled());
      await page.click('#clearWriting');
      assert(await copy.isEnabled());
    }
    await page.click('[data-skill="reading"]');
    assert.equal(await picker.count(), 0);
    await page.click('[data-skill="writing"]');
    await picker.selectOption('0');
    await draft.fill('Unsaved idea');
    await page.selectOption('#gradeSelect', year === 2 ? '4' : '2');
    assert.equal(await draft.inputValue(), '');
    assert.equal(await page.textContent('#completeCount'), '0/100');
    await draft.fill('Other year');
    await page.selectOption('#gradeSelect', String(year));
    await picker.selectOption('0');
    assert.equal(await draft.inputValue(), 'Unsaved idea');
    await page.selectOption('#gradeSelect', '3');
    assert.equal(await picker.count(), 0);
    assert(await page.locator('#lessonGrid button').count() > 0);
    if (year===2 || year===4) {
      await page.goto(base+'/subject.html?year='+year+'&subject=english');
      await page.getByRole('link',{name:'Writing challenges',exact:true}).click();
      // The studio selects deep links on DOMContentLoaded, after the writing banks load.
      await page.waitForLoadState('load');
      assert.equal(await picker.inputValue(),'50');
      assert.equal(await page.textContent('#writingTitle'),year===2?'Under the cushion':'The drawing that escaped');
      assert.match(await page.textContent('#writingSources summary'),year===2?/The Missing Library Book/:/A seat by the window/);
    }
    await page.goto(url + '&activity=999');
    assert.equal(await picker.inputValue(), '0');
    assert.deepEqual(errors, []);
    console.log(`Passed all ${total} Year ${year} writing activities at three widths, separate drafts and navigation.`);
  } finally {
    await context.close();
  }
}
