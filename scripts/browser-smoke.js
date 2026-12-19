import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.SKILLUP_TEST_URL || 'http://127.0.0.1:4173';
const pages = fs.readdirSync(root).filter(file => file.endsWith('.html'));
const failures = [];
const origin=new URL(base).origin;
const externalFonts=new Set(['https://fonts.googleapis.com','https://fonts.gstatic.com']);
async function localContext(options){
 const context=await browser.newContext(options);
 await context.route('**/*',route=>{
  const u=new URL(route.request().url());
  if(u.origin===origin&&u.pathname.endsWith('/js/supabase-client.js'))return route.fulfill({contentType:'text/javascript',body:`export const supabase=null,isSupabaseConfigured=false,requireUser=async()=>null,getProfile=async()=>null,showSetupNotice=()=>false,friendlyError=e=>e.message,formatDate=v=>String(v||'—');`});
  // External fonts are deliberately omitted in the deterministic layout suite.
  // Unknown third-party resources and local failures still fail the checks.
  if(externalFonts.has(u.origin))return route.fulfill({status:200,contentType:route.request().resourceType()==='stylesheet'?'text/css':'application/octet-stream',body:''});
  return route.continue();
 });
 return context;
}
const browser = await chromium.launch({headless: true});

async function visit(context, file) {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()+' ['+(message.location().url||'unknown source')+']'); });
  const response = await page.goto(`${base}/${file}`, {waitUntil: 'networkidle'});
  if (!response?.ok()) failures.push(`${file}: HTTP ${response?.status()}`);
  if (errors.length) failures.push(`${file}: ${errors.join(' | ')}`);
  return page;
}

const {checkEnglish2}=await import('./check-english2.mjs');
await checkEnglish2(localContext,base);
const {checkWritingStudio}=await import('./check-writing4.mjs');
for (const year of [2,4,6]) await checkWritingStudio(localContext,base,year);
const {checkYear6}=await import('./check-year6-course.mjs');
await checkYear6(localContext,base);

const readingChecks=await localContext({viewport:{width:1280,height:880}});
const {checkReading}=await import('./check-reading-explore.mjs');
await checkReading(readingChecks,base);
await readingChecks.close();

const scienceChecks=await localContext({viewport:{width:1280,height:900}});
const {checkScience}=await import('./check-science-course.mjs');
await checkScience(scienceChecks,base);
await scienceChecks.close();

const knowledgeChecks=await localContext({viewport:{width:1280,height:900}});
const {checkKnowledge}=await import('./check-knowledge-course.mjs');
await checkKnowledge(knowledgeChecks,base);
await knowledgeChecks.close();

const desktop = await localContext({viewport: {width: 1280, height: 900}});
// The homepage is the single year chooser. Check every year and subject link.
{
  const page = await desktop.newPage();
  await page.goto(base + '/index.html#grades');
  const cards = await page.locator('#grades .home-years-grid a').evaluateAll(nodes => nodes.map(a => a.href));
  if (cards.length !== 7) failures.push('Expected seven school years on the homepage');
  for (const year of 'K123456') {
    const url = base + '/learn.html?year=' + year;
    if (!cards.includes(url)) {
      failures.push('Missing homepage link for ' + year);
      continue;
    }
    await page.goto(url);
    const links = await page.locator('#year-hub .adventure-cards a:visible').evaluateAll(nodes => nodes.map(a => a.href));
    if (links.length !== 6 || links.some(link => new URL(link).searchParams.get('year') !== year)) {
      failures.push('Incorrect subjects for ' + year);
    }
  }
  await page.getByLabel('Change year').selectOption('');
  await page.waitForURL('**/index.html#grades');
  await page.close();
}
// Exercise legacy bookmarks and the student homework review without an account.
{
  const page = await desktop.newPage();
  for (const [from, to] of [
    ['maths.html', 'subject.html?year=1&subject=maths'],
    ['year1-english.html', 'subject.html?year=1&subject=english'],
    ['year1-reading.html', 'subject.html?year=1&subject=reading'],
    ['year1-vocabulary.html', 'subject.html?year=1&subject=vocabulary'],
    ['YR5/index.html', 'maths-practice.html?grade=5'],
    ['YR5/fractions.html', 'maths-practice.html?grade=5&topic=fractions'],
    ['algebra.html', 'maths-practice.html?grade=5&topic=equations'],
    ['word-problems.html', 'maths-practice.html?grade=5&topic=wordproblems']
  ]) {
    await page.goto(base + '/' + from, {waitUntil:'commit'});
    await page.waitForURL(url => url.href === base + '/' + to, {timeout:15000});
    await page.locator('main').first().waitFor({state:'visible'});
  }
  await page.goto(base + '/family-homework.html?preview=review');
  await page.getByRole('link', {name:'Continue learning', exact:true}).click();
  await page.waitForURL(base + '/index.html#grades');
  await page.close();
}
const accessibilityReport = [];
for (const file of pages) {
  const page = await visit(desktop, file);
  const findings = await page.evaluate(() => {
    const visible = node => !!(node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden');
    const main = document.querySelector('main, [role="main"]');
    const heading = [...document.querySelectorAll('h1')].filter(visible);
    const images = [...document.querySelectorAll('img:not([alt])')].filter(visible);
    const fields = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter(visible).filter(node => {
      if (['button', 'submit', 'reset', 'image'].includes(node.type)) return false;
      return !node.getAttribute('aria-label')?.trim() && !node.getAttribute('aria-labelledby')?.trim() && ![...node.labels || []].some(label => label.textContent.trim());
    });
    return { main: !!main, h1: heading.length, missingAlt: images.length,
      unlabelled: fields.map(node => node.id || node.name || node.tagName.toLowerCase()) };
  });
  if (!findings.main || !findings.h1 || findings.missingAlt || findings.unlabelled.length) {
    accessibilityReport.push({page: file, ...findings});
  }
  await page.close();
}
console.log('E08 accessibility audit (visible elements, unauthenticated desktop; review findings): ' + JSON.stringify(accessibilityReport));
for (const file of ['index.html','learn.html?year=2','about.html','resources.html','mobile-app.html','sign-in.html','sign-up.html','english-practice.html','maths-practice.html','vocabulary-year3.html','vocabulary-year4.html','vocabulary-year5.html','vocabulary-year6.html','early-topic.html','early-topic.html?year=2&subject=maths&lesson=1']) {
  const page = await visit(desktop, file);
  const result = await page.evaluate(() => {
    const main = document.querySelector('main, [role="main"]');
    const skip = [...document.querySelectorAll('a[href^="#"]')].find(a => main && a.getAttribute('href') === '#' + main.id && /skip/i.test(a.textContent));
    if (!main || !skip || main.getAttribute('tabindex') !== '-1') return false;
    skip.focus();
    return document.activeElement === skip;
  });
  if (!result) failures.push(file + ': E08 skip navigation setup missing');
  else {
    await page.keyboard.press('Enter');
    if (!await page.evaluate(() => document.activeElement === document.querySelector('main, [role="main"]'))) failures.push(file + ': E08 skip navigation did not focus main content');
  }
  await page.close();
}
await desktop.close();

for (const device of [
  {name: 'small mobile', viewport: {width: 360, height: 740}, isMobile: true},
  {name: 'large mobile', viewport: {width: 430, height: 932}, isMobile: true},
  {name: 'tablet', viewport: {width: 768, height: 1024}, isMobile: true}
]) {
  const mobile = await localContext({viewport: device.viewport, isMobile: device.isMobile});
  for (const file of pages) {
    const page = await visit(mobile, file);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 2) failures.push(`${file}: ${device.name} has ${overflow}px horizontal overflow`);
    const nav = page.locator('body > header nav').first();
    if (await nav.count()) {
      const menu = page.locator('.site-menu-button, .home-menu-btn, .menu-toggle, .course-menu').first();
      if (!await menu.count() || !await menu.isVisible()) {
        failures.push(`${file}: ${device.name} menu button is not visible`);
      } else {
        await menu.click();
        if (!await nav.isVisible()) failures.push(`${file}: ${device.name} navigation did not open`);
        await page.keyboard.press('Escape');
        if (await nav.isVisible()) failures.push(`${file}: ${device.name} navigation did not close with Escape`);
      }
    }
    await page.close();
  }
  for (const route of ['exam=oc&stream=thinking&topic=symmetry', 'stream=thinking&topic=logic']) {
    const file = 'selective-practice.html?' + route + '&view=explore';
    const page = await visit(mobile,file);
    const sections = page.locator('.tk-card details');
    if (await sections.count() !== 4 || await page.locator('.tk-card details[open]').count()) {
      failures.push(file + ': expected four closed Thinking Skills solutions on ' + device.name);
    } else {
      for (const section of await sections.all()) {
        await section.locator('summary').click();
        if (await section.locator('.tk-step:visible').count() !== 3) failures.push(file + ': expected three reasoning steps');
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 2) failures.push(file + ': expanded solutions overflow on ' + device.name);
      if (await page.locator('body > header .as-mobile-trigger:visible').count() !== 1) failures.push(file + ': mobile menu missing');
    }
    await page.close();
  }
  await mobile.close();
}

const interaction = await localContext({viewport: {width: 1100, height: 900}});
{
  const page = await visit(interaction, 'english-practice.html?grade=4&skill=reading');
  await page.locator('.english-test-launch').click();
  if (!await page.locator('.english-test-panel').isVisible()) failures.push('english-practice.html: year test did not open');
  if ((await page.locator('#englishTestCount').textContent()) !== 'Question 1 of 20') failures.push('english-practice.html: year test does not contain 20 questions');
  await page.close();
}

for (const file of ['vocabulary-year1-stories.html','vocabulary-year2.html','vocabulary-year3.html','vocabulary-year4.html','vocabulary-year4-reading.html','vocabulary-year5.html','vocabulary-year6.html']) {
  const page = await visit(interaction, file);
  let dialog = '';
  page.on('dialog', async event => { dialog = event.message(); await event.dismiss(); });
  await page.locator('.vocabulary-test-launch').click();
  await page.waitForTimeout(30);
  if (dialog) failures.push(`${file}: ${dialog}`);
  else if (!await page.locator('#vocabularyYearTest').isVisible()) failures.push(`${file}: year test did not open`);
  else if ((await page.locator('#vocabularyTestCount').textContent()) !== 'Question 1 of 20') failures.push(`${file}: year test does not contain 20 questions`);
  await page.close();
}
await interaction.close();
await import('./check-thinking-explore.mjs');
await browser.close();

if (failures.length) {
  console.error(`Browser smoke test failed with ${failures.length} issue(s):`);
  failures.forEach(failure => console.error(` - ${failure}`));
  process.exit(1);
}
console.log(`✓ Browser smoke test passed for ${pages.length} desktop pages, three responsive sizes, English testing and seven Vocabulary tests.`);

// Run isolated synthetic auth checks after existing responsive checks succeed.
await import('./auth-smoke.js');

await import('./student-dashboard-smoke.js');

await import('./parent-dashboard-smoke.js');

await import('./teacher-dashboard-smoke.js');

await import('./admin-planning-smoke.js');

await import('./learning-analytics-smoke.js');

await import('./homework-session-smoke.js');

await import('./dashboard-finish-smoke.js');
