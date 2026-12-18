import assert from 'node:assert/strict';

export async function checkWriting4(localContext, base) {
  const context = await localContext({viewport:{width:360,height:820}});
  try {
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const url = base + '/english-practice.html?grade=4&skill=writing';
    await page.goto(url + '&activity=15');
    assert.deepEqual(errors, []);
    const picker = page.locator('#writingChoice');
    assert.equal(await picker.count(), 1);
    assert.equal(await picker.inputValue(), '14');
    assert.equal(await picker.locator('option').count(), 50);
    assert.equal(await picker.locator('optgroup').count(), 7);
    for (const width of [360,768,1280]) {
      if (width !== 360) await page.goto(url);
      await page.setViewportSize({width,height:850});
      await page.evaluate(() => {
        const el = id => document.getElementById(id);
        const titles = new Set(), prompts = new Set();
        const check = (x, msg) => { if (!x) throw Error('Year 4 writing ' + msg); };
        DATA.writing[4].forEach((item,i) => {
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
          check(el('writingExample').hidden === (i < 14), 'example ' + i);
          if (i >= 14) {
            check(item.example && item.challenge && !el('writingChallenge').hidden, 'challenge ' + i);
            el('writingExample').open = true;
          }
          check(document.documentElement.scrollWidth <= innerWidth+2, 'overflow ' + i + ' at ' + innerWidth);
          check(el('writingChoice').getBoundingClientRect().right <= innerWidth, 'picker ' + i);
        });
        check(titles.size === 50 && prompts.size === 50, 'unique activities');
      });
    }
    const draft = page.locator('#writingBox');
    assert(await page.locator('#writingNext').isDisabled());
    await picker.selectOption('0');
    assert(await page.locator('#writingPrev').isDisabled());
    await draft.fill('First story');
    await page.click('#saveWriting');
    await picker.selectOption('49');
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
    assert.equal(await page.textContent('#completeCount'), '2/50');
    await page.click('[data-skill="reading"]');
    assert.equal(await picker.count(), 0);
    await page.click('[data-skill="writing"]');
    await page.selectOption('#gradeSelect','2');
    assert.equal(await page.locator('#lessonGrid button').count(), 16);
    await page.goto(url + '&activity=999');
    assert.equal(await picker.inputValue(), '0');
    assert.deepEqual(errors, []);
    console.log('Passed all 50 Year 4 writing activities at three widths, separate drafts and navigation.');
  } finally {
    await context.close();
  }
}
