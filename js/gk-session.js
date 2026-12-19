// Aggregate student events in memory, guest results in the selected storage area.
window.GKSession=function({main,year,hub,label,yearPicker,params,link,shuffle,html:h,get,save,course,identity={}}){
 const grade=Number(year)||0, size=grade===0?2:grade<3?3:4;
 const packs=window.GKQuizPacks[year],trails=window.GKTrails[year];
 const names=['people','wonders','country','visual'];
 const titles=['People & discoveries','World wonders','Australia & Country','Visual detective'];
 const href=k=>hub+'&studio='+k;
 const home=href('challenges');
 const clock=()=>{
   const d=new Date();
   return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 };
 const day=clock(),monday=day-((day+3)%7);
 const date=n=>new Date(n*86400000).toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
 const bag='progress.2';
 function read(){
   try{
     const r=JSON.parse(get(bag));
     if(r?.items&&r?.awards&&typeof r.items==='object'&&typeof r.awards==='object')return r;
   }catch{}
   return {items:{},awards:{}};
 }
 let data=identity.cloud?{items:{},awards:{}}:read(),stored=true;
 const bank=new Map(),byRow=new Map();
 function add(id,topic,url,row){
   bank.set(id,{id,topic,url,row});
   byRow.set(row,id);
 }
 packs.forEach((p,i)=>p.items.forEach((r,j)=>add('p'+i+'.'+j,p.title,hub+'&pack='+(i+1)+'&mode=practice',r)));
 trails.forEach((p,i)=>p.items.forEach((r,j)=>add('t'+i+'.'+j,p.title,href(names[i]),r)));
 const factId=(u,i,k)=>'u'+u+'.'+i+'.'+k;
 // Keep each clue separately. A reverse test returns to the forward version during revision.
 for(const [u,unit] of course.units.entries()){
   unit.facts.forEach((r,i)=>{
     for(const k of [1,2]){
       const choices=Array.from({length:size},(_,j)=>unit.facts[(i+7*j)%15][0]);
       add(factId(u,i,k),unit.title,hub+'&unit='+(u+1)+'&mode=practice',['',r[k],choices,r[3-k]]);
     }
   });
 }
 const featured=window.GKAtlas.slice(grade*15,grade*15+15);
 for(const [id,field,title] of [['flags','name','Flags'],['capitals','cap','Capitals'],['money','money','Currencies']]){
   for(const c of featured){
     const options=[...new Set([c[field],...featured.map(a=>a[field])])].slice(0,size);
     const q=id==='flags'?'Whose flag is this?':id==='money'?'Which currency is used in '+c.name+'?':c.name+' · Which '+c.kind.toLowerCase()+'?';
     add(id+c.code,title,hub+'&activity='+id+'#discover',[id==='capitals'?'':c.code,q,options,c.name+' · '+c.kind+' · '+c.cap+' · '+c.money]);
   }
 }
 function persist(){if(identity.cloud)return true;stored=save(bag,JSON.stringify(data));return stored}
 function apply(batch,today){
   for(const [id,ok] of batch){
     if(!bank.has(id))continue;
     const rec=data.items[id]||{n:0,c:0};
     rec.n++;rec.c+=Number(ok);rec.last=today;
     if(!ok){rec.due=today;rec.stage=0}
     else if(rec.due!=null&&rec.due<=today){
       rec.stage++;
       if(rec.stage>=3){delete rec.due;delete rec.stage}
       else rec.due=today+(rec.stage===1?1:3);
     }
     data.items[id]=rec;
   }
 }
 for(const event of identity.history||[]){
   const result=event.result;
   if(result.startsWith('badge.')){
     const [id,n]=result.slice(6).split('=');
     data.awards[id]=Math.max(data.awards[id]||0,+n);
   }else{
     apply(result.split(',').map(str=>{
       const [id,ok]=str.split('=');
       return [id,ok==='1'];
     }),event.day_no);
   }
 }
 function record(batch){
   if(identity.readonly)return false;
   if(stored&&!identity.cloud)data=read();
   const today=clock();
   const known=batch.filter(([id])=>bank.has(id));
   apply(known,today);
   if(known.length)identity.submit?.(today,known.map(([id,ok])=>id+'='+Number(!!ok)).join(','));
   return persist();
 }
 const pending=()=>[...bank.values()].filter(r=>data.items[r.id]?.due!=null).sort((a,b)=>data.items[a.id].due-data.items[b.id].due||data.items[a.id].last-data.items[b.id].last);
 const due=()=>pending().filter(r=>data.items[r.id].due<=clock());
 const priority=rows=>{
   const ids=new Set(due().map(q=>q.id));
   return shuffle(rows).sort((a,b)=>Number(ids.has(byRow.get(b)))-Number(ids.has(byRow.get(a))));
 };
 const help=()=>'<div class="sc-row gkx-nav">'+link(home,'GK challenges','primary')+
   link(href('revision'),'Smart revision · '+due().length+' due')+link(href('olympiad'),'Weekly Olympiad')+link(href('progress'),'Parent report')+'</div>';
 const warning=()=>stored?'':'<p role="alert">This browser could not save progress. Keep this page open to review your answers.</p>';
 const bar='<div class="sc-row">'+link(hub,'← All units')+yearPicker+link(home,'GK challenges')+'</div><small>'+label.toUpperCase()+' · GENERAL KNOWLEDGE</small>';
 function display(title,body){
   document.title=title+' · '+label+' General Knowledge | Acorn & Shine';
   main.innerHTML=bar+'<h1>'+h(title)+'</h1>'+body;
   main.querySelector('#gk-year').onchange=e=>location.assign('general-knowledge.html?year='+e.target.value+'&studio='+active);
 }
 const active=params.get('studio');
 const review=()=>{
   const waiting=pending(),now=due();
   if(now.length)return {title:'Smart revision',rows:now.slice(0,10).map(r=>r.row)};
   display('Smart revision','<section class="sc-card"><h2>'+(waiting.length?'All caught up for today':'No questions waiting')+'</h2><p>'+
     (waiting.length?'Your next review is on '+date(data.items[waiting[0].id].due)+'.':'Missed questions from practice and submitted tests will appear here.')+
     '</p><p>Get a missed question right today, again tomorrow and once more three days later to clear it.</p>'+
     link(home,'Choose a challenge','primary')+'</section>');
 };
 const activity=k=>({title:trails[names.indexOf(k)].title,rows:trails[names.indexOf(k)].items});
 const api={factId,bank,byRow,help,home,record,warning,priority,href,due,active};
// Each digit assigns a question to a level within its year. These are editorial
 // judgements about recall, interpretation, linked clues and multi-step reasoning.
 const ratings={
   K:['1122132212','1112122323','1222112343','2212312342','3222213223','2312331223','1232234334','1223313343','1241123242','1221221333'],
   1:['2212421231','2122322413','3121232223','2313212142','2323421233','2433221314','2123233344','2312132423','3313232142','2342123213'],
   2:['1322231323','1223212323','3231132131','2232112323','1212443234','3223431233','2112223224','1123331224','2223222312','1222321333'],
   3:['1212222233','2223132323','1212222223','2321342232','1233431123','1232432324','2322123333','2223121223','3423212234','1222333223'],
   4:['1122323233','2222322333','1222222334','2321121234','2443321331','3222222344','2222344333','1212223332','2332334133','3344223343'],
   5:['1233232223','2323233234','1222333133','3223232324','1212122333','3212342333','4332343434','3213232332','1323333333','2222232333'],
   6:['3243232124','4313234233','3444122343','1332323213','3322432233','1212333333','3344323444','3444333443','3334433444','2323333333']
 }[year];
 const levels=['Easy','Medium','Hard','Challenge'];
 const ranks=[[],[],[],[]];
 packs.forEach((p,i)=>p.items.forEach((row,j)=>ranks[Number(ratings[i][j])-1].push(row)));
 trails.forEach(p=>p.items.forEach((row,j)=>ranks[[0,1,1,2,2,3][j]].push(row)));
 const length=grade===0?5:grade<3?8:10;
 const levelName=levels.map(n=>n.toLowerCase());
 function level(i){
   return {title:levels[i]+' practice',rows:priority(ranks[i]).slice(0,length)};
 }
 Object.assign(api,{levels,ranks,levelName,length});
 // The same weekly sample is used for every attempt. No server or personal details required.
 function weekly(){
   let seed=(monday+17)*127+(grade+1)*89;
   const rnd=n=>{seed=seed*16807%2147483647;return seed%n};
   const bags=ranks.map(a=>a.slice()),out=[];
   for(let i=0;i<length;i++){
     const pool=bags[i%4];
     out.push(pool.splice(rnd(pool.length),1)[0]);
   }
   return out;
 }
 const limit=[300,420,420,480,480,600,600][grade];
 const trophies=['Seedling','Bronze','Silver','Gold'];
 const award=(n,total)=>trophies[n===total?3:n*5>=total*4?2:n*2>=total?1:0];
 function medal(n,total,timed){
   const id=monday+(timed?'.timed':'.open');
   const result=data.awards[id]=Math.max(Number(data.awards[id])||0,n);
   identity.submit?.(clock(),'badge.'+id+'='+n);
   persist();
   return '<p class="gkx-award"><strong>'+award(n,total)+' badge</strong> · '+(timed?'Timed':'Untimed')+' · Best this week '+result+'/'+total+'</p>';
 }
 function olympiad(){
   const mode=params.get('round');
   if(['timed','open'].includes(mode))return {title:'Weekly GK Olympiad',rows:weekly(),exam:true,seconds:mode==='timed'?limit:0};
   display('Weekly GK Olympiad','<section class="sc-card"><small>WEEK OF '+date(monday)+'</small><h2>'+length+' questions · Four levels</h2>'+
     '<p>A new round opens each Monday. Practise without a clock or try the timed round. The timer starts when you open it and submits your answers when time runs out.</p>'+
     '<p>Earn Seedling for finishing, Bronze for at least half, Silver for 80% and Gold for full marks. Skipped questions score zero.</p>'+
     ['open','timed'].map((m,i)=>{
       const best=data.awards[monday+'.'+m];
       return '<div class="sc-row">'+link(href('olympiad')+'&round='+m,i?'Start timed · '+limit/60+' min':'Start untimed',i?'':'primary')+
         (best!=null?'<b>'+award(best,length)+' · '+Number(best)+'/'+length+'</b>':'')+'</div>';
     }).join('')+'<p>See your badges in the parent report. Leaving an unfinished round starts it over.</p></section>');
 }
 Object.assign(api,{weekly,medal,award,monday});
function report(){
   const topics=new Map();let n=0,c=0,latest=0;
   for(const {id,topic,url} of bank.values()){
     const r=data.items[id];if(!r)continue;
     const t=topics.get(topic)||{topic,url,n:0,c:0,seen:0,open:0};
     t.seen++;t.n+=Number(r.n);t.c+=Number(r.c);t.open+=Number(r.due!=null);
     topics.set(topic,t);n+=Number(r.n);c+=Number(r.c);latest=Math.max(latest,r.last);
   }
   const rows=[...topics.values()].sort((a,b)=>a.c/a.n-b.c/b.n||b.open-a.open);
   const pct=t=>Math.round(t.c*100/t.n)+'%';
   const list=(set,none)=>set.length?set.map(t=>'<li><a href="'+h(t.url)+'">'+h(t.topic)+'</a> · '+t.c+'/'+t.n+' correct ('+pct(t)+') · '+t.open+' to revisit</li>').join(''):'<li>'+none+'</li>';
   const medals=Object.entries(data.awards).sort().reverse().slice(0,10);
   const next=pending().find(r=>data.items[r.id].due>day);
   const missed=due();
   display('Parent report','<section class="sc-card gkx-report"><small>'+label.toUpperCase()+' · GENERAL KNOWLEDGE</small>'+
     '<p><strong>'+h(identity.label||label)+'</strong> · '+(identity.cloud?'Progress across signed-in devices. Refresh to see new results.':'Guest activity stays separate from signed-in accounts.')+'</p>'+
     (identity.legacy?link(href('progress')+'&archive=1','Earlier shared report'):'')+
     (n?'<h2>'+c+' of '+n+' answers correct · '+pct({c,n})+'</h2><p>'+rows.reduce((s,t)=>s+t.seen,0)+' distinct clues tried · Latest activity '+date(latest)+'</p>':
       '<h2>No attempts recorded yet</h2><p>Complete a practice question or submit a test to start your report.</p>')+
     '<p>Counts first choices in practice, submitted test answers and later review attempts. Immediate retries and unanswered questions are excluded. A topic needs three distinct clues before it is rated.</p>'+
     '<h3>Strengths · 80% or more</h3><ul>'+list(rows.filter(t=>t.seen>=3&&t.c/t.n>=.8).reverse(),'More evidence needed for a strength.')+'</ul>'+
     '<h3>Practise next · below 80%</h3><ul>'+list(rows.filter(t=>t.seen>=3&&t.c/t.n<.8),'No topics in this group yet.')+'</ul>'+
     '<h3>Still gathering evidence</h3><ul>'+list(rows.filter(t=>t.seen<3),'No partially sampled topics.')+'</ul>'+
     '<h3>Smart revision</h3><p>'+missed.length+' due now · '+pending().length+' in the review cycle.'+(next?' Next scheduled review '+date(data.items[next.id].due)+'.':'')+'</p>'+
     (missed.length?'<ul>'+missed.slice(0,5).map(r=>'<li>'+h(r.topic)+' · '+h(r.row[1])+'</li>').join('')+'</ul>':'')+
     (medals.length?'<h3>Recent Olympiad badges</h3><ul>'+medals.map(([k,v])=>'<li>Week of '+date(+k.split('.')[0])+' · '+(k.endsWith('.timed')?'Timed':'Untimed')+' · '+award(+v,length)+' · '+Number(v)+'/'+length+'</li>').join('')+'</ul>':'')+
     '<div class="sc-row">'+(identity.readonly?'':link(href('revision'),'Open smart revision','primary'))+'<button id="gkx-print">Print report</button></div>'+
     (identity.readonly?'':'<details><summary>Manage this year’s report</summary><p>Clear this report, revision queue and Olympiad badges '+(identity.cloud?'across this student’s signed-in devices':'for this guest')+'. Original quiz scores and project notes stay in place.</p><button id="gkx-clear">Clear this year’s report</button><p role="status"></p></details>')+'</section>');
   main.querySelector('#gkx-print').onclick=()=>window.print();
   if(identity.readonly)return;
   main.querySelector('#gkx-clear').onclick=async e=>{
     if(!window.confirm('Clear the '+label+' GK report, revision queue and badges '+(identity.cloud?'on all signed-in devices':'for this guest')+'? This cannot be undone.'))return;
     if(identity.cloud){
       if(!await identity.clear())e.target.nextElementSibling.textContent='Could not clear the report. Check sync and retry.';
       return;
     }
     if(save(bag,JSON.stringify({items:{},awards:{}}))){data=read();report()}
     else e.target.nextElementSibling.textContent='Could not clear this browser’s data.';
   };
 }
 function menu(){
   display('GK challenges',help()+
     '<section class="sc-card gkx-level"><h2>Choose your level</h2><p>'+length+' questions from this year’s quizzes. Due questions at your level come first.</p>'+
     '<div class="gkx-grid">'+levels.map((l,i)=>'<a href="'+h(href(levelName[i]))+'"><strong>'+l+'</strong><span>'+['Recognise a clue','Connect ideas','Interpret evidence','Solve a puzzle'][i]+'</span></a>').join('')+'</div></section>'+
     '<h2>Explore a topic</h2><div class="gkx-grid gkx-trails">'+names.map((k,i)=>'<article class="sc-card"><small>'+h(titles[i])+'</small><h3>'+h(trails[i].title)+'</h3><p>6 questions'+(get('extra.'+k+'.best')!==null?' · Best '+h(get('extra.'+k+'.best'))+'/6':'')+'</p><div class="sc-row">'+link(href(k),'Practice','primary')+link(href(k)+'&mode=test','Test')+'</div></article>').join('')+'</div>'+
     '<div class="sc-row">'+link(hub+'&activity=atlas#discover','Compare countries')+link(hub+'&activity=money#discover','Currency quiz')+link(hub+'&pack=all','100 extra questions')+link(hub+'#sources','Sources and answer checks')+'</div>'+
     '<details class="sc-word"><summary>About these challenges and sources</summary><p>Difficulty levels are suggested for this year. Missed questions return until answered correctly on three scheduled days. Guest scores stay on this device. Active student accounts sync their reports.</p>'+
     [['NASA history','https://www.nasa.gov/image-article/liftoff-of-john-glenns-friendship-7-feb-20-1962/'],['World Heritage Centre','https://whc.unesco.org/en/list/'],['AIATSIS','https://aiatsis.gov.au/explore/welcome-country'],['Parks Australia','https://parksaustralia.gov.au/news/statement-uluru-kata-tjuta-national-park-board-management/'],['Parliamentary Education Office','https://peo.gov.au/'],['National Museum of Australia','https://www.nma.gov.au/defining-moments/resources/mabo-decision'],['Photos by SpaceX and NASA via scikit-image','https://scikit-image.org/docs/stable/api/skimage.data.html']].map(([t,url])=>'<a href="'+url+'">'+t+'</a>').join(' · ')+'</details>');
 }
 api.open=()=>{
   if(names.includes(active))return activity(active);
   if(levelName.includes(active))return level(levelName.indexOf(active));
   if(active==='revision')return review();
   if(active==='olympiad')return olympiad();
   if(active==='progress')return report();
   menu();
 };
 return api;
};
