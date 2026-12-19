// General Knowledge • keep narrated activities, examples, personal notes and tests separate.
(() => {
'use strict';
const $=q=>document.querySelector(q),main=$('#work');
const params=new URLSearchParams(location.search);
const years=['K','1','2','3','4','5','6'];
let year=params.get('year')||params.get('grade');
if(!year)try{year=localStorage.getItem('skillupYear')}catch{}
if(!years.includes(year))year='K';
const extra=params.has('pack')||params.has('studio');
function load(src){
 return new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=src;script.onload=resolve;script.onerror=reject;document.head.append(script);
 });
}
Promise.all([load('js/knowledge-'+year+'.js?v=gk22'),load('js/gk-bonus-'+year+'.js?v=gk22'),window.GKIdentity.open(year,params)])
 .then(([, ,identity])=>{if(identity)start(window.KnowledgeYear,identity)})
 .catch(()=>{main.innerHTML='<h1>General Knowledge</h1><p role="alert">Unable to load this profile or its lessons. Check your connection and refresh to retry.</p><button id="gk-retry">Try again</button>';$('#gk-retry').onclick=()=>location.reload()});
function start(course,identity){
const senior=Number(year)>=3,label=year==='K'?'Kindergarten':'Year '+year;
const hub='general-knowledge.html?year='+year,number=Number(params.get('unit')),unit=course?.units[number-1];
const modes=senior?['Explore','Learn','Practice','Test']:['Learn','Practice','Test'];
const first=modes[0].toLowerCase(),dest=(index,mode=first)=>hub+'&unit='+index+'&mode='+mode;
const mode=modes.some(m=>m.toLowerCase()===params.get('mode'))?params.get('mode'):first;
const html=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const {get,save}=identity;
const link=(href,name,cls='')=>'<a class="sc-link '+cls+'" href="'+html(href)+'">'+html(name)+'</a>';
const button=(a,name,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-do="'+a+'" '+attrs+'>'+html(name)+'</button>';
const chosen=(a,b)=>'aria-pressed="'+(a===b)+'"';
const array=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const shuffle=list=>{
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
};
const cover=u=>'<img class="gk-art" alt="" src="assets/general-knowledge-homepages/'+year+'-'+u.art+'.webp" width="480" height="132">';
const yearPicker='<select id="gk-year" aria-label="Choose year">'+years.map(y=>'<option value="'+y+'" '+(year===y?'selected':'')+'>'+(y==='K'?'Kindergarten':'Year '+y)+'</option>').join('')+'</select>';
const classic='subject.html?year='+year+'&subject=general-knowledge&classic=1';
document.body.dataset.year=year;
$('#gk-home').href=hub;
$('#knowledge-year').href='learn.html?year='+year;
document.title=(unit?unit.title+' · ':'')+label+' General Knowledge | Acorn & Shine';
const sources={
  '4-6':['Local, state and federal services','https://peo.gov.au/understand-our-parliament/how-parliament-works/three-levels-of-government/three-levels-of-government-governing-australia'],
  '6-1':['Australian Parliament','https://peo.gov.au/understand-our-parliament/introducing-our-parliament/australian-parliament'],
  '6-3':['Map of Indigenous Australia · AIATSIS','https://aiatsis.gov.au/explore/map-indigenous-australia'],
  '6-8':['United Nations organisations','https://www.un.org/about-us/un-system'],
  '2-1':['Geoscience Australia · states and territories','https://www.ga.gov.au/scientific-topics/national-location-information/geography/areas-of-australia']
};
const key=year+'-'+number;
function notebook(name,question,answer){
 return '<label for="gk-writing">'+html(question)+'</label><textarea id="gk-writing" rows="4" maxlength="3000"></textarea>'+
  '<div class="sc-row">'+button('save','Save on this device')+'<span id="saved" role="status"></span></div>'+
  (answer?'<details class="sc-word"><summary>Compare with a sample answer</summary>'+html(answer)+'</details>':'')+
  '<p class="sc-paper"></p>';
}
function wireNotes(id){
 const field=$('#gk-writing');if(!field)return;
 field.value=get(id)||'';
 field.oninput=()=>$('#saved').textContent='Unsaved changes';
 $('[data-do="save"]').onclick=()=>$('#saved').textContent=save(id,field.value)?'Saved in this browser.':'Storage unavailable. Copy your notes to keep them.';
}
const context={main,year,hub,label,yearPicker,params,link,shuffle,html,get,save,course,identity};
const session=window.GKSession(context);
if(extra){
 const custom=params.has('studio')?session.open():null;
 if(!params.has('studio')||custom)window.gkPacks({...context,session,custom});
 return;
}
if(!unit){
 main.classList.remove('sc-unit');main.classList.add('sc-index');
 main.innerHTML='<div class="sc-row">'+link('learn.html?year='+year,'← All subjects')+yearPicker+link(hub+'&pack=all','100 extra questions','primary')+link('#project','Year project')+link(classic,'Original lessons')+'</div>'+
  '<h1>'+label+' General Knowledge</h1><p>Four units per term · '+modes.join(' · ')+'</p>'+
  '<div class="sc-grid">'+course.units.map((u,i)=>{
   const best=get((i+1)+'.best30');
   return '<a href="'+html(dest(i+1))+'">'+cover(u)+'<small>TERM '+(1+(i%8>>1))+' · UNIT '+(i+1)+'</small><h3>'+html(u.title)+'</h3><span>'+html(u.mission)+'</span><b>'+(best===null?'Start '+first+' →':'Best test '+html(best)+'/30 →')+'</b></a>';
  }).join('')+'</div><section id="project" class="sc-card"><small>YEAR PROJECT</small><h2>'+html(course.project)+'</h2><p>'+html(course.brief)+'</p>'+
  notebook('project',senior?'My explanation, evidence and what I would check next':'My ideas and drawings')+button('print','Print project','primary')+'</section>';
 $('#gk-year').onchange=e=>location.assign('general-knowledge.html?year='+e.target.value);
 wireNotes('project');
 window.gkDiscover({host:main,year,course,html,get,save,shuffle,button,link,hub,session});
 $('#discover').insertAdjacentHTML('beforebegin',session.help());
 main.insertAdjacentHTML('beforeend',window.gkReferences(context));
 if(location.hash==='#sources'){
   $('#sources').open=true;
   requestAnimationFrame(()=>$('#sources').scrollIntoView());
 }
 $('[data-do="print"]').onclick=()=>{document.body.classList.add('gk-project');$('.sc-paper').textContent=$('#gk-writing').value;window.print();document.body.classList.remove('gk-project')};
 if(location.hash==='#project')requestAnimationFrame(()=>$('#project').scrollIntoView());
 return;
}
const testing=mode==='test',story=unit.story,rec=window.ReadersVoice.ids[story.id];
const related=sources[key]||({
  '4-16':['UNESCO World Book Capitals','https://www.unesco.org/en/world-book-capital'],
  '5-16':['All 17 global goals','https://sdgs.un.org/goals'],
  '5-14':['United Nations system','https://www.un.org/en/about-us/un-system'],
  '6-10':['Welcome and Acknowledgement','https://www.reconciliation.org.au/reconciliation/acknowledgement-of-country-and-welcome-to-country/'],
  '2-10':['Floral emblems','https://www.anbg.gov.au/emblems/'],
  '5-12':['Defining moments','https://www.nma.gov.au/defining-moments']
 })[key]||([9,13].includes(number)?['World map',hub+'&activity=atlas#discover']:number===12?['Try the timeline',hub+'&activity=time#discover']:number===15?['NASA Solar System','https://science.nasa.gov/solar-system/']:null);
main.innerHTML='<div class="sc-top">'+link(hub,'← '+label+' GK')+'<select id="gk-unit" aria-label="General Knowledge unit">'+
 course.units.map((u,i)=>'<option value="'+(i+1)+'" '+(i+1===number?'selected':'')+'>'+(i+1)+' · '+html(u.title)+'</option>').join('')+'</select>'+
 button('sheet','Worksheet','',testing?'hidden':'')+'</div><small>GENERAL KNOWLEDGE · TERM '+Math.ceil(((number-1)%8+1)/2)+' · UNIT '+number+'</small><h1>'+html(unit.title)+'</h1>'+
 '<nav class="sc-row sc-modes" aria-label="Activities">'+modes.map(m=>link(dest(number,m.toLowerCase()),m,m.toLowerCase()===mode?'primary':'')).join('')+'</nav>'+
 '<section class="sc-card" id="gk-lesson" tabindex="-1"></section>'+
 (testing?'':'<details class="sc-card sc-extra"><summary>'+(senior?'Written challenge':'Draw or tell')+'</summary>'+notebook('note',unit.task,unit.guide)+
  (related?link(related[1],related[0]+' ↗'):'')+'</details>')+
 '<div id="sc-foot" class="sc-row">'+(number>1?link(dest(number-1),'← Previous unit'):'')+link(hub+'&pack=all','Extra quizzes')+link(hub+'#project','Year project')+
 (number<16?link(dest(number+1),'Next unit →'):link(hub,'All units'))+'</div>'+
 (!testing?'<div class="sc-row">'+link(classic,'Original lessons')+(key==='2-3'?link('country-capitals.html','Country capitals game'):'')+'</div>':'')+
 (testing?'':window.gkReferences(context,number))+'<section id="sc-sheet" hidden></section>';
wireNotes(number+'.response');
$('#gk-unit').onchange=e=>location.assign(dest(Number(e.target.value),mode));
$('.sc-modes .primary').setAttribute('aria-current','page');
const area=$('#gk-lesson');
const clips=(rec?.clips||[]).map(id=>[window.ReadersVoice,id]);
if(rec)clips.push([window.HintsVoice,window.HintsVoice.ids[story.id]]);
const cue=id=>[window.KnowledgeCues,id];
let ctx,playing,token=0,sequence=[],muted=get('mute')==='yes',auto=!muted;
const cache=new Map();
function stop(){
 token++;
 if(playing){playing.stop();playing=null}
 if($('#gk-listen'))$('#gk-listen').textContent='Listen';
 area.querySelectorAll('.sc-speaking').forEach(el=>el.classList.remove('sc-speaking'));
}
async function play(){
 stop();
 const current=token;
 try{
  ctx??=new (window.AudioContext||window.webkitAudioContext)();
  $('#gk-listen').textContent='Stop';
  await ctx.resume();
  for(const [bank,id] of sequence){
   if(current!==token)return;
   const [file,start,len]=bank.tracks[id],url='assets/guide-voice/'+bank.files[file];
   if(!cache.has(url)){
    if(cache.size>4)cache.delete(cache.keys().next().value);
    cache.set(url,fetch(url).then(r=>{
     if(!r.ok)throw Error('Missing audio');
     return r.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).catch(e=>{cache.delete(url);throw e}));
   }
   const buffer=await cache.get(url);
   if(current!==token)return;
   const line=area.querySelector('[data-clip="'+clips.findIndex(([b,n])=>b===bank&&id===n)+'"]');
   line?.classList.add('sc-speaking');
   const audio=playing=ctx.createBufferSource();
   audio.buffer=buffer;audio.connect(ctx.destination);
   await new Promise(done=>{audio.onended=done;audio.start(0,start/1000,len/1000)});
   line?.classList.remove('sc-speaking');
   if(current!==token)return;
   playing=null;
  }
  if(current===token)stop();
 }catch{
  if(current===token){stop();$('#gk-note').textContent='Audio unavailable. Try Listen again.'}
 }
}
window.addEventListener('pagehide',stop);
function voice(ids,full=false){
 sequence=ids;
 return '<div class="sc-row sc-voice"><button type="button" id="gk-listen" data-do="listen">Listen</button>'+
  button('mute',muted?'Unmute':'Mute')+'<small id="gk-note" role="status">Masrur · '+(full?'Narrated activity':'Spoken prompt · written clues')+'</small></div>';
}
const scripts=window.gkScript(unit);
function recorded(fallback,keys){
 const pack=course.audio;
 if(!pack)return voice(fallback);
 const ids=keys.map(k=>pack.byText?.[scripts[k]]);
 if(!ids.every(id=>Number.isInteger(id)&&pack.tracks[id]))return voice(fallback);
 return voice(ids.map(id=>[pack,id]),true);
}
function show(content,read=true){
 stop();area.innerHTML=content;
 if(read&&auto&&!muted&&$('#gk-listen')&&(ctx?.state==='running'||navigator.userActivation?.isActive))play();
}
function steps(items,labels=['Find the clue','Make the match','Explain why']){
 return '<ol class="sc-steps">'+items.map((v,i)=>'<li><small>'+(i+1)+' · '+html(labels[i])+'</small>'+html(v)+'</li>').join('')+'</ol>';
}
function actions(){
 return '<div class="sc-row gk-activities">'+button('lab',senior?'Think first':'Try a clue')+button('story',rec?'Listen with Masrur':'Clue challenge')+button('cards','15 examples')+'</div>';
}
function word(){
 return '<details class="sc-word"><summary>Word check · What does “'+html(unit.word)+'” mean?</summary>'+html(unit.definition)+'</details><details class="sc-word"><summary>Common mix-up · Is this true?</summary><p>“'+html(unit.mix)+'”</p><strong>Check the idea</strong><p>'+html(unit.fix)+'</p></details>';
}
function options(list,action,pick,correct){
 return '<div class="sc-options gk-options">'+list.map((s,i)=>button(action+'-'+i,s,correct===i?'sc-right':'',chosen(pick,i)+(correct!=null?' disabled':''))).join('')+'</div>';
}

// Each of the three positions changes both the evidence and the conclusion.
const pictures={
 K:['📚 🔧 📦','🌾 ⚓ 🪸','🪶 🌊 🐚','💧 ☁️ 🌊','💌 🚪 ✉️','🎂 🕒 ✏️','🚆 ⛴️ ✈️','🍎 🥕 🍇'],
 1:['🎭 🪸 🏜️','↑ → ↓','🧶 🌾 ⛰️','🌲 🌾 🏜️','📚 ✉️ 🏺','🐚 🌊 🪨','💧 🍃 ☁️','🌅 ☀️ 🌇'],
 2:['🌉 🚋 🌴','➡️ ⬅️ ⬅️','🇦🇺 🇯🇵 🇳🇿','🌿 🪸 💧','📖 📐 🥕','🖼️ 📓 🎟️','8 6 10','📅 📍 🎒'],
 3:['🏛️ 🌉 🌊','📏 📏 📏','🎤 🧺 🗺️','🌱 🪨 🌊','🍃 🪐 🌡️','💬 📆 📜','🌅 🌙 🌇','12 20 25'],
 4:['🏞️ ⚓ 🏜️','↘ ↗ ←','⚖️ 🎙️ 📒','🌳 🍃 🍄','🌧️ 🧭 🌬️','🛤️ 💬 🧾','🥤 🪧 ♻️','📢 🕘 📝'],
 5:['🏞️ 📐 🌊','🌐 🌐 🌐','📔 📅 📚','C A D','⚙️ ⚡ 🌬️','🏀 ✏️ 📥','30 40 25','🚲 🚗 🔎'],
 6:['🛡️ 🏫 🗑️','🌐 🌐 🌐','📅 👥 📜','A B C','⏱️ 🔎 🔁','🔍 📊 📑','A B C','📦 % ⚙️']
};
const smallPictures=[
 '📖 🍞 🔧 ✉️ 🌾 🦷 📚 🚌 🩺 🚒','🌾 🍂 🌿 🪶 🕳️ 💧 🌉 🇦🇺 🪸 🌳','🪶 🐟 🐚 🌿 🌳 🦓 🍯 🕸️ 🦋 💧',
 '⛰️ 🏞️ 🌊 🏖️ 🏝️ ☁️ 🌈 💧 🌲 🏞️','💌 🎟️ 🏠 👋 🎁 🎈 🥁 🎵 🎊 ✉️','🕒 📅 📏 ☂️ 🔦 🔑 🪮 🧹 ✂️ 🥛',
 '🚆 🚲 ⛴️ ✈️ 🚁 🚌 🚛 🛶 🛴 🚋','🍎 🍌 🥕 🍇 🫛 🌽 🎃 🥬 🍞 🥛'
];
const measures={
 '2-7':[[8,6,10],'Items grouped in twos'],'3-2':[[2,4,7],'Map length in cm'],'3-8':[[12,20,25],'Litter count · baseline 20'],
 '5-2':[[2,18,42],'Degrees from the equator'],'5-7':[[30,40,25],'Wrappers counted'],'6-4':[[12,4,8],'Sediment in mg/L'],
 '6-7':[[7000,8500,9500],'Construction cost in dollars']
};
const featured=i=>window.GKAtlas[(Number(year)||0)*15+i];
function visual(i,open){
 const badge=pictures[year][number-1]?.split(' ')[i]||['🌐','🗺️','🏅','📆','🏛️','💰','🔭','📰'][number-9];
 if(number===9)return '<div class="gk-evidence">'+window.gkFlag(featured(i*5),true)+'<h3>'+html(unit.settings[i][0])+'</h3></div>';
 let art='<span class="gk-symbol" aria-hidden="true">'+badge+'</span>';
 if(measures[key]){
  const [values,title]=measures[key];
  art='<div class="gk-bars"><small>'+title+'</small>'+values.map((n,j)=>'<div class="'+(j===i?'active':'')+'"><b>'+'ABC'[j]+'</b><div><i style="width:'+n/Math.max(...values)*100+'%"></i></div><b>'+n+'</b></div>').join('')+'</div>';
 }else if(key==='1-2'||key==='4-2'){
  const a=(key==='1-2'?[0,90,180]:[135,45,270])[i];
  art='<svg class="gk-dial" viewBox="0 0 190 190" aria-label="Compass showing the selected route" role="img"><circle cx="95" cy="95" r="70" fill="white" stroke="#93c7bd" stroke-width="3"/><g text-anchor="middle" font-size="16" fill="#163451"><text x="95" y="18">N</text><text x="179" y="101">E</text><text x="95" y="186">S</text><text x="11" y="101">W</text></g><g transform="rotate('+a+' 95 95)"><path d="M95 32L80 97L95 90L110 97Z" fill="#c35128"/><path d="M95 158L80 97L95 90L110 97Z" fill="'+(open?'#00695c':'#ccdce8')+'"/></g><circle cx="95" cy="95" r="6" fill="#234668"/></svg>';
 }else if(key==='5-4'){
  art='<svg class="gk-stream" viewBox="0 0 310 135" role="img" aria-label="A and B flow into C, then to D"><path d="M24 22L145 67L24 112M145 67H280" stroke="#71bad8" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M76 30l13 16-20 1M69 86l20 1-13 16M218 57l15 10-15 10" fill="#145679"/>'+['A','B','C','D'].map((v,j)=>'<g transform="translate('+[24,24,145,280][j]+' '+[22,112,67,67][j]+')"><circle r="19" fill="'+(v===badge?'#ffc34d':'white')+'" stroke="#206383"/><text text-anchor="middle" y="6" font-weight="800">'+v+'</text></g>').join('')+'</svg>';
 }
 return '<div class="gk-evidence">'+art+'<div><small>CLUE '+'ABC'[i]+'</small><h3>'+html(unit.settings[i][0])+'</h3></div></div>';
}
let setting=0,idea=null,checked=false,expanded=false;
const visited=new Set(),outcomes=shuffle(unit.settings.map(s=>s[1]));
function explore(read=true){
 const [clue,result]=unit.settings[setting],answer=outcomes.indexOf(result);
 show(actions()+'<h2>'+(senior?'Think first':'What do you think?')+'</h2><p>'+html(unit.mission)+'</p>'+
  recorded([cue(checked?(idea===answer?7:6):10)],checked?['result'+setting,'why'+setting]:['mission','clue'+setting])+
  '<div class="sc-lab"><small>Choose a clue · '+visited.size+' of 3 checked</small><div class="sc-row sc-cases">'+
  unit.settings.map(([name],i)=>button('case-'+i,(visited.has(i)?'✓ ':'')+'ABC'[i]+' · '+name,'',chosen(setting,i))).join('')+
  '</div>'+visual(setting,checked)+'</div>'+options(outcomes,'idea',idea,checked?answer:null)+
  (!checked?button('check',senior?'Check my idea':'Try it','primary',idea===null?'disabled':''):
  '<div class="sc-result" role="status"><b>'+(idea===answer?'That fits. ':'Look again. ')+'</b>'+html(clue)+' → '+html(result)+'</div>'+
  '<div class="sc-row">'+button('steps',senior?'See the 3 steps':'Show me why','primary','aria-expanded="'+expanded+'"')+
  button('reset','Replay')+button('change','Next clue →')+'</div>'+
  (expanded?steps([clue,result,unit.explain?.[setting]||unit.why]):''))+
  (visited.size===3?'<div class="sc-row">'+button('story',rec?'Continue with Masrur →':'Clue challenge →','primary')+'</div>':'')+word(),read);
}
function setClue(i){
 setting=i;idea=null;expanded=false;checked=false;explore(false);
}
const storyChoices=shuffle(story.options);
let storyPick=null,hint=false;
const line=(i,text)=>'<span data-clip="'+i+'">'+html(text)+'</span>';
function listen(read=true){
 const correct=storyChoices.indexOf(story.answer),done=storyPick!==null;
 show(actions()+'<small>'+(rec?'LISTEN WITH MASRUR':'CLUE CHALLENGE')+'</small>'+
  (rec?voice(done?[clips[2]]:hint?[clips[3]]:[clips[0],clips[1]],true):recorded([cue(done?(storyPick===correct?7:6):10)],done?['reason']:hint?['hint']:['model','question']))+
  '<blockquote>'+line(0,story.model)+'</blockquote><h2>'+line(1,story.question)+'</h2>'+
  options(storyChoices,'storypick',storyPick,done?correct:null)+
  (!done?button('hint',hint?'Replay hint':'Hear a hint'):'')+
  (hint?'<p class="sc-word">'+line(3,story.hint)+'</p>':'')+
  (done?'<div class="sc-result" role="status"><b>'+(storyPick===correct?'Correct. ':'Check the clue. ')+html(story.answer)+'</b><p>'+line(2,story.reason)+'</p></div>'+
   '<div class="sc-row">'+button('restory','Replay activity')+button('cards','Go to examples →','primary')+'</div>':''),read);
}
const facts=unit.facts;
const choicesFor=(index,count)=>shuffle([index,...shuffle(facts.map((_,i)=>i).filter(i=>i!==index)).slice(0,count-1)]);
const optionCount=year==='K'?2:senior?4:3;
let cardIndex=0,guess=null,reveal=false,cardOptions=[];
function newCard(index){
 cardIndex=index;guess=null;reveal=false;cardOptions=choicesFor(index,optionCount);card();
}
function card(){
 const [name,clue,detail]=facts[cardIndex],correct=cardOptions.indexOf(cardIndex);
 const morePics=['🖌️ 🧵 🧹 🩺 🚘','🪶 🐾 🐾 🌼 🪨','🥕 🐢 🧶 🪷 🧊','⛰️ 🛶 🌊 💧 🏖️','🎂 🎈 🏮 🥁 🎉','🥄 🍴 ✏️ 📏 🧺','🚕 🛹 ⛵ ⚓ 🏍️','🍊 🍓 🥔 🥚 🍯','','🦘 🪶 🌿 🐾 💧 🕳️ 🌳 🪶 🌙 🐾 🌱 🌼 🌳 🪸 🕳️','⚽ 🎵 🏫 🏀 🍲 ✈️ 🗺️ 📖 🖍️ 🎤 🎶 🧱 🌷 🔬 🎨','🌅 👕 🍞 🪥 🎒 🚶 🏫 📖 🍎 🥪 🎨 🚌 ⚽ 🍲 🌙','','🪙 💵 👛 🏷️ 🏪 🧾 🧺 🛒 📃 🪙 🏦 💳 🎁 💧 🧸','🌍 ☀️ 🌙 ⭐ 🚀 🧑‍🚀 🧤 🔭 🕳️ 🌤️ 🌃 🌳 🪐 💍 ☄️','💬 💐 💭 👋 👋 🎧 ⌛ ✉️ 🧺 🧹 📦 💧 🧵 ♻️ 🍂'];
 const icon=smallPictures[number-1]?.split(' ')[cardIndex]||morePics[number-1].split(' ')[number<9?cardIndex-10:cardIndex];
 const picture=[9,13].includes(number)?window.gkFlag(featured(cardIndex),true):year==='K'&&icon?'<span class="gk-symbol" aria-hidden="true">'+icon+'</span>':'<b class="gk-badge">'+(cardIndex+1)+'</b>';
 show(actions()+'<small>EXAMPLE '+(cardIndex+1)+' OF 15</small><h2>Which answer fits?</h2>'+
  recorded([cue(!reveal?10:guess===null?9:guess===correct?7:6)],reveal?['fact'+cardIndex+'-0','fact'+cardIndex+'-2']:['match','fact'+cardIndex+'-1'])+
  '<div class="gk-evidence">'+picture+'<h3>'+html(clue)+'</h3></div>'+
  options(cardOptions.map(j=>facts[j][0]),'guess',guess,reveal?correct:null)+
  (reveal?'<div class="sc-result" role="status">'+(guess===null?'The match is ':guess===correct?'Correct. ':'Look again. ')+'<b>'+html(name)+'</b></div>'+
  steps([clue,name,detail],['Notice','Connect','Remember']):'')+
  '<div class="sc-row">'+button('prevcard','← Back','',cardIndex===0?'disabled':'')+(reveal?button('cardsame','Replay'):button('reveal','Show example'))+
  (cardIndex<14?button('nextcard','Next example →','primary'):link(dest(number,'practice'),'Start practice →','primary'))+'</div>'+
  '<div class="sc-row sc-dots">'+array(15,i=>button('card-'+i,String(i+1),'',chosen(cardIndex,i)))+'</div>'+word());
}

// The two rounds use independent clue sets. Tests vary the direction, choice set and order.
function build(test){
 const reverseRound=facts.map(()=>1+Math.floor(Math.random()*2));
 const rounds=[1,2].map(round=>facts.map((row,i)=>{
  const reverse=test&&reverseRound[i]===round;
  const which=choicesFor(i,optionCount);
  return {i,round,reverse,stem:reverse?row[0]:row[round],choices:which.map(j=>facts[j][reverse?round:0]),correct:which.indexOf(i),pick:null};
 }));
 return test?shuffle(rounds.flat()):rounds.flat();
}
let items=build(testing),position=0,submitted=false;
function quiz(read=true){
 const item=items[position],done=item.pick!==null,right=item.pick===item.correct;
 const review=submitted||(!testing&&done),missing=items.filter(q=>q.pick===null).length;
 const row=facts[item.i];
 const part=!senior&&!testing&&!submitted?' · SET '+(1+Math.floor(position/5))+' OF 6':'';
 const title=item.reverse?'Which clue matches this answer?':item.round===1?'Find the match':'What does this clue describe?';
 show('<small>'+(submitted?'REVIEW':testing?'TEST':'PRACTICE')+part+' · '+(position+1)+' OF 30</small>'+
  '<progress max="30" value="'+(30-missing)+'" aria-label="Answered"></progress>'+
  '<p>'+title+'</p><h2>'+html(item.stem)+'</h2>'+
  (senior&&!review&&!testing?window.GKCoach.think(html,item.stem):'')+
  recorded([cue(review?right?7:6:10)],review?[0,1,2].map(k=>'fact'+item.i+'-'+k):[item.reverse?'reverse':'match','fact'+item.i+'-'+(item.reverse?0:item.round)])+options(item.choices,'pick',item.pick,review?item.correct:null)+
  (review?'<div class="sc-result" role="status"><strong>'+(right?'Correct. ':'Look again. ')+'</strong>'+html(item.choices[item.correct])+'</div>'+
   (senior?window.GKCoach.steps(html,row[item.round],row[0],row[3-item.round]):steps([row[item.round],row[0],row[3-item.round]],['Clue','Answer','Another connection'])):
   testing?'<p>'+missing+' unanswered · You may change your answers before submitting.</p>':'<p>Choose an answer to see both clues.</p>')+
  '<div class="sc-row">'+button('prev','← Previous','',position===0?'disabled':'')+
  (review&&!right&&!submitted?button('retry','Try again'):'')+
  (position===29?button('finish',submitted?'Results':testing?'Submit test':'See results','primary',missing?'disabled':''):
    button('next','Next →','primary',!done&&!testing?'disabled':''))+
  (position===29&&missing&&testing?button('missing','Find unanswered'):'')+(submitted&&position!==29?button('finish','Results'):'')+'</div>'+
  (testing?'<div class="sc-row sc-dots">'+items.map((v,i)=>button('jump-'+i,(v.pick===null?'':'✓')+(i+1),'',chosen(position,i))).join('')+'</div>':''),read);
}
function finish(){
 if(items.some(q=>q.pick===null))return;
 if(testing&&!submitted)session.record(items.map(t=>[session.factId(number-1,t.i,t.round),t.pick===t.correct]));
 submitted=true;
 const score=items.filter(q=>q.pick===q.correct).length;
 const saved=testing&&save(number+'.best30',Math.max(Number(get(number+'.best30'))||0,score));
 $('[data-do="sheet"]').hidden=false;
 show('<small>'+(testing?'TEST':'PRACTICE')+' COMPLETE</small><h2>'+score+' out of 30</h2>'+
  (saved?'<p>Best test on this device · '+html(get(number+'.best30'))+'/30</p>':'')+
  session.warning()+session.help()+'<h3>Review any question</h3><div class="sc-row sc-dots">'+items.map((q,i)=>button('jump-'+i,
   (q.pick===q.correct?'✓ ':'× ')+(i+1),q.pick===q.correct?'sc-right':'','aria-label="Question '+(i+1)+(q.pick===q.correct?' correct':' to revisit')+'"')).join('')+'</div>'+
  '<div class="sc-row">'+button('restart',testing?'New test':'Practise again','primary')+
  (testing?link(dest(number,'learn'),'Return to Learn'):link(dest(number,'test'),'Try a test →'))+'</div>',false);
}
function worksheet(){
 stop();
 const sheet=$('#sc-sheet'),selected=facts.filter((_,i)=>i%3===0);
 sheet.innerHTML='<div class="sc-row">'+button('close','← Back to unit')+button('print','Print worksheet','primary')+button('guide','Show answer guide')+'</div>'+
  '<small>ACORN &amp; SHINE · '+label+' GENERAL KNOWLEDGE · UNIT '+number+'</small><h2>'+html(unit.title)+'</h2>'+
  '<p>Name ______________________ &nbsp; Date ____________</p><h3>1. Explain or draw “'+html(unit.word)+'”.</h3><div class="sc-space"></div>'+
  '<h3>2. '+html(unit.mission)+'</h3><p>Choices · '+outcomes.map(html).join(' / ')+'</p>'+
  '<table><thead><tr><th>Clue</th><th>Your answer</th><th>Reason</th></tr></thead><tbody>'+
  unit.settings.map(([name])=>'<tr><td>'+html(name)+'</td><td></td><td></td></tr>').join('')+'</tbody></table>'+
  '<h3>3. Match each clue to a word.</h3><p>'+shuffle(selected.map(f=>f[0])).map(html).join(' · ')+'</p>'+
  selected.map(f=>'<p class="sc-task">'+html(f[1])+'</p>').join('')+
  '<h3>4. '+html(unit.task)+'</h3><div class="sc-space"></div>'+
  '<section id="sc-guide" hidden><h2>'+html(unit.title)+' · Answer guide</h2><h3>1. '+html(unit.word)+'</h3><p>'+html(unit.definition)+'</p><h3>2. Matches</h3>'+
  unit.settings.map(([a,b],i)=>'<p>'+html(a)+' → '+html(b)+(unit.explain?' · '+html(unit.explain[i]):'')+'</p>').join('')+'<p>'+html(unit.explain?unit.definition:unit.why)+'</p>'+
  '<h3>3. Explanations</h3><ol>'+selected.map(f=>'<li><b>'+html(f[0])+'</b> · '+html(f[2])+'</li>').join('')+'</ol>'+
  '<h3>4. Sample response</h3><p>'+html(unit.guide)+'</p></section>';
 main.classList.add('sc-print');sheet.hidden=false;
 sheet.scrollIntoView({block:'start'});
}
main.addEventListener('click',e=>{
 const target=e.target.closest('button[data-do]');
 if(!target||target.disabled)return;
 const [act,val]=target.dataset.do.split('-'),i=Number(val);
 switch(act){
  case 'listen':
   if(target.textContent==='Stop'){auto=false;stop()}
   else{auto=true;muted=false;save('mute','no');$('[data-do="mute"]').textContent='Mute';play()}
   return;
  case 'mute':muted=!muted;auto=!muted;save('mute',muted?'yes':'no');target.textContent=muted?'Unmute':'Mute';if(muted)stop();else play();return;
  case 'sheet':worksheet();return;
  case 'close':main.classList.remove('sc-print');$('#sc-sheet').hidden=true;$('[data-do="sheet"]').focus();return;
  case 'guide':{
    const guide=$('#sc-guide');guide.hidden=!guide.hidden;
    target.textContent=guide.hidden?'Show answer guide':'Hide answer guide';
    $('[data-do="print"]').textContent=guide.hidden?'Print worksheet':'Print with answers';
    if(!guide.hidden)guide.scrollIntoView();return;
  }
  case 'print':window.print();return;
  case 'lab':explore();break;
  case 'case':setClue(i);break;
  case 'idea':idea=i;explore(false);break;
  case 'check':if(idea!==null){visited.add(setting);checked=true;explore()}break;
  case 'steps':expanded=!expanded;explore(false);break;
  case 'reset':setClue(setting);break;
  case 'change':setClue((setting+1)%3);break;
  case 'story':case 'restory':storyPick=null;hint=false;listen();break;
  case 'hint':hint=true;listen();break;
  case 'storypick':storyPick=i;listen();break;
  case 'cards':newCard(0);break;
  case 'cardsame':newCard(cardIndex);break;
  case 'card':newCard(i);break;
  case 'prevcard':newCard(cardIndex-1);break;
  case 'nextcard':newCard(cardIndex+1);break;
  case 'guess':guess=i;reveal=true;card();break;
  case 'reveal':reveal=true;card();break;
  case 'pick':{
   const t=items[position];
   if(!testing&&!t.counted){
     t.counted=true;
     session.record([[session.factId(number-1,t.i,t.round),i===t.correct]]);
   }
   t.pick=i;quiz(!testing);break;
  }
  case 'retry':items[position].pick=null;quiz();break;
  case 'jump':position=i;quiz();break;
  case 'prev':position--;quiz();break;
  case 'next':
   position++;
   if(!testing&&!senior&&!submitted&&position%5===0)
    show('<h2>Set complete!</h2><p>'+position+' of 30 finished. Take a break or continue.</p>'+button('continue','Start next five →','primary'),false);
   else quiz();
   break;
  case 'continue':quiz();break;
  case 'missing':position=items.findIndex(q=>q.pick===null);quiz();break;
  case 'finish':finish();break;
  case 'restart':items=build(testing);position=0;submitted=false;$('[data-do="sheet"]').hidden=testing;quiz();break;
  default:return;
 }
 const replacement=area.querySelector('[data-do="'+target.dataset.do+'"]');
 if(replacement&&!replacement.disabled)replacement.focus({preventScroll:true});
 else area.focus({preventScroll:true});
 if(['idea','pick','steps','check','guess','reveal','storypick','hint'].includes(act)){
  const node=area.querySelector(act==='steps'?'.sc-steps':act==='idea'?'[data-do="check"]':act==='hint'?'.sc-word':'.sc-result')||area.querySelector('[data-do="next"]');
  node?.scrollIntoView({block:'nearest'});
 }else if(area.getBoundingClientRect().top<0)area.scrollIntoView({block:'start'});
});
if(mode==='explore'||(!senior&&mode==='learn'))explore();
else if(mode==='learn')listen();
else quiz();
}
})();
