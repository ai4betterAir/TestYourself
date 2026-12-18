import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export async function checkKnowledge(context,base){
 const page=await context.newPage(),errors=[],seen=new Set(),tracks=new Map();
 const root=fileURLToPath(new URL('../',import.meta.url));
 page.setDefaultTimeout(10000);
 page.on('pageerror',e=>errors.push(e.message));
 async function visit(route,ready){
   const r=await page.goto(base+'/'+route,{waitUntil:'domcontentloaded',timeout:25000});
   assert.ok(r.ok(),route);
   await page.waitForSelector(ready);
 }
 for(const y of 'K123456'){
   const hub='general-knowledge.html?year='+y;
   await page.setViewportSize({width:[360,430,768,1280]['K123456'.indexOf(y)%4],height:850});
   await visit('subject.html?year='+y+'&subject=general-knowledge','a.maths-topic');
   assert.equal(await page.locator('a.maths-topic[href*="general-knowledge.html?"]').count(),8);
   await visit(hub,'#project');
   assert.equal(await page.locator('.sc-grid a').count(),8);
   await page.evaluate(year=>{
     localStorage.setItem('as.gk.v1.'+year+'.mute','yes');
     document.querySelector('#gk-writing').value='Notebook '+year;
     document.querySelector('[data-do=save]').click();
   },y);
   await page.goto('about:blank'); // Leave the document so the next visit must restore the saved project.
   await visit(hub+'#project','#project');
   assert.equal(await page.inputValue('#gk-writing'),'Notebook '+y);
   const indices=await page.evaluate(()=>{
     const out=[];
     function check(bank,i){
       const [file,from,len]=bank.tracks[i];
       if(len<=0||from<0||!bank.files[file])throw Error('Bad audio segment');
       out.push([bank.files[file],from+len]);
     }
     for(const u of window.KnowledgeYear.units){
       const id=u.story.id;
       for(const i of window.ReadersVoice.ids[id].clips)check(window.ReadersVoice,i);
       check(window.HintsVoice,window.HintsVoice.ids[id]);
     }
     for(const i of [6,7,9,10])check(window.KnowledgeCues,i);
     return out;
   });
   for(const [file,end] of indices)tracks.set(file,Math.max(end,tracks.get(file)||0));
   for(let n=1;n<=8;n++){
     const link=hub+'&unit='+n;
     await visit(link,'#gk-lesson');
     await page.evaluate(()=>{
       const click=k=>{
         const b=document.querySelector('[data-do="'+k+'"]');
         if(!b||b.disabled)throw Error('Missing action '+k+' '+location.search);
         b.click();
       };
       for(let j=0;j<3;j++){
         click('case-'+j);click('idea-0');click('check');click('steps');
         if(document.querySelectorAll('.sc-steps li').length!==3)throw Error('Missing reasoning steps');
       }
       click('story');click('hint');click('storypick-0');
       if(!document.querySelector('[data-clip="2"]'))throw Error('No spoken explanation');
       click('cards');
       for(let i=0;i<10;i++){
         click('card-'+i);click('guess-0');
         if(!document.querySelector('.sc-result'))throw Error('Missing example result');
       }
       click('sheet');click('guide');
       if(!document.querySelector('#sc-guide:not([hidden])'))throw Error('Missing answer guide');
       click('close');
     });
     for(const mode of ['practice','test']){
       await visit(link+'&mode='+mode,'#gk-lesson');
       const prompts=await page.evaluate(test=>{
         const click=k=>document.querySelector('[data-do="'+k+'"]').click();
         const qs=[];
         for(let i=0;i<20;i++){
           qs.push(document.querySelector('#gk-lesson h2').textContent);
           click('pick-0');
           if(!!document.querySelector('.sc-result')===test)throw Error('Feedback timing');
           if(!test&&document.querySelector('[data-do="retry"]')){
             const idx=document.querySelector('.sc-right').dataset.do;
             click('retry');click(idx);
             if(document.querySelector('[data-do="retry"]'))throw Error('Retry failed');
           }
           if(i===19)click('finish');
           else{click('next');document.querySelector('[data-do="continue"]')?.click()}
         }
         click('jump-0');
         if(!document.querySelector('.sc-result'))throw Error('No review');
         click('finish');click('restart');
         if(document.querySelector('.sc-result'))throw Error('Previous score visible on new attempt');
         return qs;
       },mode==='test');
       assert.equal(new Set(prompts).size,20,link);
       if(mode==='practice')prompts.forEach(p=>seen.add(p));
       assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),page.url());
     }
   }
   console.log('General Knowledge '+y+' passed • 8 units, 80 examples, 160 practice clues, worksheets, narration links, projects and test review');
 }
 assert.equal(seen.size,1120);
 for(const [name,end] of tracks){
   const size=fs.statSync(path.join(root,'assets','guide-voice',name)).size;
   assert.ok(size>=end*5,name+' too short for indexed clips');
 }
 assert.deepEqual(errors,[]);
 await page.close();
}
