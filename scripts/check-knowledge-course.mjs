import {checkGKProfiles} from "./check-gk-profiles.mjs";
import './audit-gk.mjs';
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
   assert.equal(await page.locator('a.maths-topic[href*="general-knowledge.html?"]').count(),16);
   assert.ok(await page.locator('.maths-copy a[href*="pack=all"]').count());
   await visit(hub,'#project');
   assert.equal(await page.locator('.sc-grid a').count(),16);
   assert.equal(await page.locator('#sources li').count(),30);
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
       if(u.facts.length!==15||!u.story.options.includes(u.story.answer))throw Error(u.title);
       if(!id)continue;
       for(const i of window.ReadersVoice.ids[id].clips)check(window.ReadersVoice,i);
       check(window.HintsVoice,window.HintsVoice.ids[id]);
     }
     for(const i of [6,7,9,10])check(window.KnowledgeCues,i);
     return out;
   });
   for(const [file,end] of indices)tracks.set(file,Math.max(end,tracks.get(file)||0));
for(const kind of ['atlas','australia','flags','capitals','money','time','weekly',...(Number(y)>=4?['news']:[])]){
     await visit(hub+'&activity='+kind+'#discover','#gk-discovery h2');
     await page.evaluate(kind=>{
       const box=document.querySelector('#gk-discovery');
       const click=key=>{
         const btn=box.querySelector('[data-do="'+key+'"]');
         if(!btn||btn.disabled)throw Error('Missing '+key+' in '+kind);
         btn.click();
       };
       if(kind==='atlas'){
         const select=box.querySelector('select');
         if(select.options.length!==105)throw Error('Incomplete country list');
         for(const row of window.GKAtlas){
           if(!window.GKMap[row.code]||!row.flag||!row.cap||!row.money||!row.site)throw Error(row.code);
         }
         select.value='14';
         select.dispatchEvent(new Event('change'));
         if(!box.textContent.includes('Pretoria'))throw Error('Capital selector failed');
         box.querySelector('path[data-country="0"]').dispatchEvent(new MouseEvent('click',{bubbles:true}));
         if(!box.textContent.includes('Canberra'))throw Error('Map click failed');
         if(box.querySelector('#gkx-peer').options.length!==104)throw Error('Missing countries to compare');
         click('swap');
         if(box.querySelectorAll('.gkx-pair .atlas-flag').length!==2)throw Error('Country comparison');
       }else if(kind==='australia'){
         for(let j=0;j<8;j++)click('state'+j);
         if(!box.textContent.includes('Royal bluebell'))throw Error('Wrong ACT details');
       }else if(kind==='time'){
         for(let i=0;i<5;i++){
           const keys=Array.from(box.querySelectorAll('[data-do^=time]'),b=>b.dataset.do).sort((a,b)=>Number(a.slice(4))-Number(b.slice(4)));
           keys.forEach(click);click('advance');
         }
         if(!box.textContent.includes('5 of 5'))throw Error('Timeline results');
       }else if(kind==='news'){
         click('news0');if(!box.textContent.includes('Correct.'))throw Error('News check');
       }else{
         for(let j=0;j<10&&!box.querySelector('[data-do=again]');j++){
           click('answer0');click('next');
         }
         if(!box.querySelector('[data-do=again]'))throw Error('No badge for '+kind);
       }
       if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Overflow in '+kind);
     },kind);
   }
   for(let n=1;n<=16;n++){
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
       if(!document.querySelector('[data-clip="2"]'))throw Error('No explanation');
       click('cards');
       for(let i=0;i<15;i++){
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
         for(let i=0;i<30;i++){
           qs.push(document.querySelector('#gk-lesson h2').textContent);
           click('pick-0');
           if(!!document.querySelector('.sc-result')===test)throw Error('Feedback timing');
           if(!test&&document.querySelector('[data-do="retry"]')){
             const idx=document.querySelector('.sc-right').dataset.do;
             click('retry');click(idx);
             if(document.querySelector('[data-do="retry"]'))throw Error('Retry failed');
           }
           if(i===29)click('finish');
           else{click('next');document.querySelector('[data-do="continue"]')?.click()}
         }
         click('jump-0');
         if(!document.querySelector('.sc-result'))throw Error('No review');
         click('finish');click('restart');
         if(document.querySelector('.sc-result'))throw Error('Previous score visible on new attempt');
         return qs;
       },mode==='test');
       assert.equal(new Set(prompts).size,30,link);
       if(mode==='practice')prompts.forEach(p=>seen.add(p));
       assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),page.url());
     }
   }
   await visit(hub+'&pack=all','.gkp-list');
   assert.equal(await page.textContent('main h1'),'100 extra questions');
   assert.equal(await page.locator('.gkp-list article').count(),10);
   assert.equal(await page.locator('.gkp-list a').count(),20);
   for(const id of [...Array.from({length:10},(_,i)=>String(i+1)),'mix']){
     for(const mode of ['practice','test']){
       await visit(hub+'&pack='+id+'&mode='+mode,'#gkp-play h2');
       const prompts=await page.evaluate(({y,id,mode})=>{
         const test=mode==='test',size=id==='mix'?12:10;
         const pool=window.GKQuizPacks[y];
         const rows=(id==='mix'?pool:[pool[Number(id)-1]]).flatMap(p=>p.items);
         const box=document.querySelector('#gkp-play'),qs=[];
         const find=s=>box.querySelector(s);
         const act=k=>find('[data-action="'+k+'"]').click();
         if(rows.length!==(id==='mix'?100:10))throw Error('Quiz length');
         for(let i=0;i<size;i++){
           const q=find('h2').textContent;
           qs.push(q);
           const [art,,options,why]=rows.find(r=>r[1]===q);
           if(!why||new Set(options).size!==(y==='K'?2:Number(y)<3?3:4))throw Error(q);
           if(!find('[data-action=next]').disabled||find('.sc-result'))throw Error('Answer leaked');
           if(!!art!==!!find('.gkp-media'))throw Error('Illustration '+q);
           if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Overflow at '+q);
           const pick=n=>[...box.querySelectorAll('[data-choice]')].find(el=>el.textContent===options[n]).click();
           if(i===0){
             pick(1);
             if(test){
               if(find('.sc-result'))throw Error('Early test feedback');
               act('next');act('back');
               if(find('[aria-pressed=true]').textContent!==options[1])throw Error('Previous choice lost');
             }else{
               if(!find('.sc-result').textContent.includes(why))throw Error('Missing explanation');
               act('retry');
             }
           }
           pick(0);
           if(test?!!find('.sc-result'):!find('.sc-result').textContent.includes(why))throw Error('Feedback '+q);
           act('next');
         }
         if(!find('#gkp-score').textContent.endsWith((test?size:size-1)+'/'+size))throw Error('Score '+id);
         if(box.querySelectorAll('details.sc-word').length!==size)throw Error('Missing review');
         if(test&&Number(sessionStorage.getItem('as.gk.v2.0.'+y+'.first.extra.'+id+'.best'))!==size)throw Error('Best score');
         if(id==='mix'&&pool.some(p=>!p.items.some(r=>qs.includes(r[1]))))throw Error('Mixed round missed a topic');
         return qs;
       },{y,id,mode});
       assert.equal(new Set(prompts).size,id==='mix'?12:10);
       if(id!=='mix'&&mode==='practice')prompts.forEach(p=>seen.add(p));
     }
   }
await visit(hub+'&studio=challenges','.gkx-trails');
   assert.equal(await page.locator('.gkx-trails article').count(),4);
   assert.equal(await page.locator('.gkx-level a').count(),4);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   for(const [index,name] of ['people','wonders','country','visual'].entries()){
     for(const mode of ['practice','test']){
       await visit(hub+'&studio='+name+'&mode='+mode,'#gkp-play h2');
       await page.evaluate(async({index,y,mode})=>{
         const root=document.querySelector('#gkp-play'),find=s=>root.querySelector(s);
         const test=mode==='test',senior=Number(y)>=3;
         const rows=window.GKTrails[y][index].items;
         for(let i=0;i<6;i++){
           const q=find('h2').textContent,row=rows.find(r=>r[1]===q);
           if(!row||!!find('.gkx-think')!==(!test&&senior))throw Error('Prompt '+q);
           if(find('.gkx-photo img'))await find('.gkx-photo img').decode();
           if(document.documentElement.scrollWidth>innerWidth+2)throw Error('Overflow '+q);
           const pick=[...root.querySelectorAll('[data-choice]')].find(b=>b.textContent===row[2][0]);
           pick.click();
           if(!!find('.gkx-steps')!==(!test&&senior)||!!find('.sc-result')===test)throw Error('Feedback '+q);
           if(!test&&senior){
             find('summary').click();
             if(root.querySelectorAll('.gkx-steps[open] li').length!==3)throw Error('Steps '+q);
           }
           find('[data-action="next"]').click();
         }
         if(!find('#gkp-score').textContent.endsWith('6/6'))throw Error('Trail result');
       },{index,y,mode});
     }
   }
   for(const k of ['easy','medium','hard','challenge']){
     await visit(hub+'&studio='+k,'#gkp-play h2');
     assert.ok(await page.locator('#gkp-play [data-choice]').count()>=2);
   }
   await visit(hub+'&studio=visual','#gkp-play h2');
   const wrong=await page.evaluate(y=>{
     const q=document.querySelector('#gkp-play h2').textContent;
     const row=window.GKTrails[y][3].items.find(r=>r[1]===q);
     sessionStorage.removeItem('as.gk.v2.0.'+y+'.first.progress.2');
     [...document.querySelectorAll('[data-choice]')].find(b=>b.textContent===row[2][1]).click();
     return q;
   },y);
   await visit(hub+'&studio=revision','#gkp-play h2');
   assert.equal(await page.textContent('#gkp-play h2'),wrong);
   await visit(hub+'&studio=olympiad&round=timed','time[role=timer]');
   await page.evaluate(()=>{
     const t=Date.now();
     Date.now=()=>t+700000;
     document.dispatchEvent(new Event('visibilitychange'));
   });
   await page.waitForSelector('#gkp-score');
   assert.ok((await page.textContent('#gkp-play')).includes('Time is up'));
   await visit(hub+'&studio=progress','.gkx-report');
   const report=await page.textContent('.gkx-report');
   assert.ok(report.includes('1 due now')&&report.includes('Seedling')&&report.includes('0 of 1 answers correct'),y+' report');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   console.log('GK challenges '+y+' passed · 24 trail prompts, 4 levels, images, review, timed submission, badges and report');
   console.log('General Knowledge '+y+' passed • 16 units, 240 examples, 480 practice clues, 100 extra questions, mixed round, atlas, flags, capitals, timeline, badges, worksheets, narration links, projects and test review');
 }
 assert.equal(seen.size,4060);
 for(const [name,end] of tracks){
   const size=fs.statSync(path.join(root,'assets','guide-voice',name)).size;
   assert.ok(size>=end*5,name+' too short for indexed clips');
 }
 assert.deepEqual(errors,[]);
 await page.close();
 await checkGKProfiles(context,base);
}
