import assert from 'node:assert/strict';
import {readings} from '../js/reading-examples.js';
import {clips} from '../js/reading-cues.js';

const passages=new Set(), limits=new Map();
for(const [caption,file,start,duration] of Object.values(clips)){
  assert(caption && file.endsWith('.mp3') && start>=0 && duration>0);
  limits.set(file,Math.max(limits.get(file)||0,start+duration));
}
for(const [exam,topics] of Object.entries(readings)){
  assert.equal(Object.keys(topics).length,9);
  for(const tasks of Object.values(topics)){
    assert.equal(tasks.length,4);
    for(const item of tasks){
      const {question,passage,clue,steps,choices,voice,full}=item;
      assert(question && passage.includes(clue) && !passages.has(passage));
      passages.add(passage);
      assert.equal(choices.length,exam==='oc'?3:4);
      assert.equal(new Set(choices).size,choices.length);
      assert(steps.length===3 && steps.every(s=>s.trim()));
      assert(voice.length===4 && voice.every(key=>clips[key]));
      if(full){
        assert.equal(clips[voice[1]][0],passage);
        assert.equal(clips[voice[0]][0],question);
      }
    }
  }
}
assert.equal(passages.size,72);

async function verifyAudio(page){
  // Verify each recording decodes and covers the last referenced cue.
  const problems=await page.evaluate(async entries=>{
    const ctx=new AudioContext(), bad=[];
    try{
      for(const [file,end] of entries){
        const res=await fetch('assets/guide-voice/'+file);
        if(!res.ok){bad.push(file+' missing');continue}
        const buffer=await ctx.decodeAudioData(await res.arrayBuffer());
        if(buffer.duration*1000+120<end)bad.push(file+' too short');
      }
    } finally {await ctx.close()}
    return bad;
  },[...limits]);
  assert.deepEqual(problems,[]);
}

export async function checkReading(context,base){
  const page=await context.newPage();
  page.setDefaultTimeout(6000);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  async function go(path){
    const resp=await page.goto(base+'/'+path,{waitUntil:'load'});
    assert(resp?.ok(),path);
    await page.evaluate(()=>window.topicLayoutReady);
  }
  await go('oc-reading.html');
  await page.locator('input[value="0"][type=radio]').first().check();
  await page.locator('form[data-correct] button[type=submit],form[data-correct] button.primary').first().click();
  assert.match(await page.locator('form[data-correct] [role=status]').innerText(),/Correct/);
  await page.locator('.tk-book summary').click();
  assert.equal(await page.locator('.tk-book .tk-step:visible').count(),3);
  await verifyAudio(page);
  for(const [course,topics] of Object.entries(readings)){
    const oc=course==='oc';
    const root=oc?'selective-practice.html?exam=oc&stream=reading':'selective-reading-practice.html';
    const prefix=root+(oc?'&':'?');
    for(const [id,tasks] of Object.entries(topics)){
      await go(id==='quick'?root:prefix+'topic='+id+'&view=explore');
      const cards=page.locator('.tk-card');
      await cards.first().waitFor();
      assert.equal(await cards.count(),4,id);
      assert.equal(await page.locator('.mr-tabs a').count(),4);
      assert.equal(await page.locator('aside nav a').count(),9);
      assert.equal(await page.locator('.tk-card details[open]').count(),0);
      for(const [i,item] of tasks.entries()){
        const card=cards.nth(i);
        assert.equal(await card.locator('.rd-evidence').textContent(),item.clue);
        const pick=word=>card.getByRole('button',{name:word,exact:true}).click();
        await pick(item.choices[1]);
        assert.match(await card.locator('.tk-response').textContent(),/Try again/);
        await pick(item.choices[0]);
        assert.match(await card.locator('.tk-response').textContent(),/Correct/);
        await card.locator('summary').click();
        assert.equal(await card.locator('.tk-step:visible').count(),3);
        assert.equal(await card.locator('.tk-result').textContent(),'Answer · '+item.choices[0]);
      }
      if(id==='quick'){
        const first=cards.first();
        await first.getByRole('button',{name:'Listen to Masrur'}).click();
        await first.locator('.tk-speaking').waitFor();
        await first.locator('.tk-audio[aria-pressed=true]').click();
        await first.getByRole('button',{name:'Listen to steps'}).click();
        await first.locator('.tk-step.tk-speaking').waitFor();
        await first.locator('summary').click();
        await first.locator('.tk-speaking').waitFor({state:'detached'});
        await first.locator('summary').click();
        await first.locator('.tk-step').nth(2).click();
        await first.locator('.tk-step.tk-speaking').waitFor();
      }
      for(const width of [360,430,768,1280]){
        await page.setViewportSize({width,height:880});
        await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
        const excess=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
        assert(excess<=2,course+' '+id+' overflows '+width+' by '+excess);
        if(width<800)assert.equal(await page.locator('body > header .as-mobile-trigger:visible').count(),1,id+' mobile navigation');
      }
      if(id==='quick'){
        await page.setViewportSize({width:360,height:740});
        await page.locator('body > header .as-mobile-trigger.site-menu-button').click();
        await page.locator('body > header nav').waitFor();
        await page.keyboard.press('Escape');
        await page.locator('body > header nav').waitFor({state:'hidden'});
        await page.setViewportSize({width:1280,height:880});
      }
    }
    for(const [view,selector] of [['learn','.worked-solution'],['practice','#answers button'],['mock','#startMock']]){
      await go(prefix+'topic=inference&view='+view);
      await page.locator(selector).first().waitFor();
      assert.equal(await page.locator('.sl-activities a').first().innerText().then(s=>s.toLowerCase()),'explore');
    }
  }
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('Reading Explore passed: 18 topic pages, 72 answers and solutions, four widths, audio controls and '+limits.size+' decoded Masrur recordings.');
}
