// Science Studio • seven year paths. Keep the source lesson and audio indices stable.
(() => {
'use strict';
const $=q=>document.querySelector(q);
const params=new URLSearchParams(location.search);
const year=document.body.dataset.year;
const photos=window.ScienceYear4?.enable(year);
const course=window.SciencePath[year];
if(!course)return;
const senior=Number(year)>=3, label=year==='K'?'Kindergarten':'Year '+year;
const hub='science.html?year='+year, number=Number(params.get('unit'));
const unit=course.units[number-1], main=$('#work'), bank=window.ScienceLessons;
const modes=senior||unit?.topic?['Explore','Learn','Practice','Test']:['Learn','Practice','Test'];
const first=modes[0].toLowerCase();
const dest=(index,mode=course.units[index-1]?.topic||senior?'explore':'learn')=>hub+'&unit='+index+'&mode='+mode;
const html=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const get=k=>{try{return localStorage.getItem('as.science.v1.'+year+'.'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('as.science.v1.'+year+'.'+k,v);return true}catch{return false}};
const link=(href,name,cls='')=>'<a class="sc-link '+cls+'" href="'+html(href)+'">'+html(name)+'</a>';
const button=(a,name,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-do="'+a+'" '+attrs+'>'+html(name)+'</button>';
const choose=(a,b)=>a===b?'aria-pressed="true"':'aria-pressed="false"';
const array=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const shuffle=list=>{
  const a=list.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
};
const words=id=>typeof id==='number'?bank.lines[id]:id;
const projectData={
 K:'The forecast shows rain, strong wind and cool air. Pick from boots, raincoat, warm jumper, sun hat and paper bag.',
 1:'Use the same toy at morning, midday and afternoon. Draw the Sun and shadow in each view. Never look directly at the Sun.',
 2:'Use your own observations or these model records. Day 1 • seed, 0 cm. Day 4 • root, 1 cm. Day 8 • shoot, 4 cm.',
 3:'Use Unit 5. Place the block 10, 20 and 30 cm from the lamp. Label both axes in centimetres. Predict a fourth result.',
 4:'Use Unit 7. Model a garden with the same rain, slope and soil. Compare the bare slope with grass or mulch.',
 5:'Table A · Equal brightness per lamp. LED 10 W, older lamp 40 W. Table B · Room A uses 10 lamps for 5 hours and room B uses 8 lamps for 6 hours. Compare both rooms before and after a switch to LED.',
 6:'Model results at noon on two days. Bare paving 42 and 39 °C, $0. Shade sail 34 and 32 °C, $520. Trees 33 and 30 °C, $650. Budget $600. Explain the cost constraint and the limits of two days of data.'
};
if(params.has('studio')){
  window.ScienceWorkshop.open({main,year,course,hub,label,params,link,html,shuffle,words,pairFor,save,get});
  return;
}
if(!unit){
  const hero=$('#scienceLessons');
  hero.textContent='Start Unit 1 →';hero.href=dest(1);
  $('#heroCopy').textContent=course.units.length+' science units • '+modes.join(' · ')+'. Choose a unit or try the year project.';
  main.insertAdjacentHTML('afterbegin','<section class="sc sc-index"><div class="sc-row"><h2>'+label+' Science</h2>'+
    link(hub+'#discovery','New topics')+link(hub+'&studio=labs','Experiments','primary')+
    link(hub+'&studio=field','Field notebook')+link(hub+'&studio=dictionary','Science words')+
    link(hub+'&studio=review','Revision')+link(hub+'&studio=exam','Year exam')+
    (Number(year)>=4?link(hub+'&studio=challenge','Olympiad challenges'):'')+
    link(hub+'#hazards','Natural hazards & climate')+link(hub+'#project','Year project')+link('subject.html?year='+year+'&subject=science&classic=1','Original animated lessons')+'</div>'+
    '<div class="sc-grid">'+course.units.map((u,i)=>{
      const best=get((i+1)+'.best');
      const section=u.discovery&&!course.units[i-1]?.discovery?'</div><h2 id="discovery">More science to discover</h2><div class="sc-grid">':u.topic&&!course.units[i-1]?.topic?'</div><h2 id="hazards">Natural hazards, climate and air</h2><div class="sc-grid">':'';
      const image=photos?photos.image(photos.unitKey(i+1),i>5,true):u.discovery?'<img class="hz-cover" src="'+window.SciencePicture(u.topic)+'" alt="">':u.topic?'<img class="hz-cover" src="assets/science-hazards/'+u.topic+'.svg" alt="">':'';
      return section+'<a href="'+html(dest(i+1))+'">'+image+'<small>'+(u.discovery?'DISCOVERY':u.topic?'EARTH SCIENCE':'TERM '+(1+(i>>1)))+' · UNIT '+(i+1)+'</small><h3>'+html(u.title)+'</h3><span>'+html(u.mission)+'</span><b>'+(best===null?'Start '+(u.topic?'explore':first)+' →':'Best test '+html(best)+'/20 →')+'</b></a>';
    }).join('')+'</div><section id="project" class="sc-card">'+(photos?photos.view('runoff'):'')+'<small>YEAR PROJECT</small><h2>'+html(course.project)+'</h2><p>'+html(projectData[year])+'</p>'+
    '<label for="sc-journal">'+(senior?'My decision, evidence and what I would check next':'My idea and what I noticed')+'</label><textarea rows="4" id="sc-journal" maxlength="2500"></textarea>'+
    '<div class="sc-row">'+button('save','Save on this device','primary')+button('print','Print project')+'<span role="status" id="sc-saved"></span></div><p class="sc-paper"></p></section></section>');
  const box=$('#sc-journal');
  box.value=get('project')||'';
  $('[data-do="save"]').onclick=()=>$('#sc-saved').textContent=save('project',box.value)?'Saved in this browser.':'Storage unavailable. Print to keep your notes.';
  $('[data-do="print"]').onclick=()=>{$('.sc-paper').textContent=box.value;document.body.classList.add('sc-print-project');window.print();document.body.classList.remove('sc-print-project')};
  if(location.hash==='#discovery')requestAnimationFrame(()=>$('#discovery')?.scrollIntoView());
  if(location.hash==='#hazards')requestAnimationFrame(()=>$('#hazards')?.scrollIntoView());
  if(location.hash==='#project')requestAnimationFrame(()=>$('#project').scrollIntoView());
  return;
}
function pairFor(key){
  return window.DiscoveryPairs?.[key]||window.ScienceHazardPairs?.[key]||window.ScienceModels[key]||bank.years[key[0]][key.charCodeAt(1)-97][Number(key[2])];
}
const pairs=unit.keys.map(pairFor);
const examples=pairs.flatMap(p=>[0,1].map(side=>({p,side,steps:[p[2+side*2],p[3+side*2],p[6]],other:p[5-side*2]})));
let mode=modes.map(x=>x.toLowerCase()).includes(params.get('mode'))?params.get('mode'):first;
$('.science-hero').hidden=true;
main.classList.add('sc','sc-unit');
document.title=unit.title+' • '+label+' Science | Acorn & Shine';
main.innerHTML='<div class="sc-top">'+link(hub,'← '+label+' Science')+
 '<select aria-label="Science unit" id="sc-unit">'+course.units.map((u,i)=>'<option value="'+(i+1)+'" '+(i+1===number?'selected':'')+'>'+(i+1)+' · '+html(u.title)+'</option>').join('')+'</select>'+
 button('sheet','Worksheet')+'</div><h1>'+html(unit.title)+'</h1><nav class="sc-row sc-modes" aria-label="Science activities">'+
 modes.map(m=>link(dest(number,m.toLowerCase()),m,m.toLowerCase()===mode?'primary':'')).join('')+'</nav>'+
 '<section class="sc-card" id="sc-lesson"></section><div id="sc-foot" class="sc-row">'+
 link(hub+'&studio=labs','Science workshop')+(number>1?link(dest(number-1),'← Previous unit'):'')+link(hub+'#project','Year project')+
 (number<course.units.length?link(dest(number+1),'Next unit →'):link(hub,'All units'))+'</div><section id="sc-sheet" hidden></section>';
$('#sc-unit').onchange=e=>location.assign(dest(Number(e.target.value),mode));
$('.sc-modes .primary').setAttribute('aria-current','page');
const area=$('#sc-lesson');
const split=s=>s.split('/');
// Matching recorded lines are used verbatim. Text-only diagrams use the short recorded observation cues.
let ctx,playing,token=0,sequence=[],muted=get('mute')==='yes',auto=!muted;
const cache=new Map();
function stop(){
  token++;
  if(playing){playing.stop();playing=null}
  if($('#sc-listen'))$('#sc-listen').textContent='Listen';
  area.querySelectorAll('.sc-speaking').forEach(el=>el.classList.remove('sc-speaking'));
}
async function play(){
  stop();
  const current=token;
  try{
    ctx??=new (window.AudioContext||window.webkitAudioContext)();
    $('#sc-listen').textContent='Stop';
    await ctx.resume();
    for(const id of sequence){
      if(current!==token)return;
      const [file,start,len]=bank.tracks[id];
      if(!cache.has(file)){
        if(cache.size>4)cache.delete(cache.keys().next().value);
        cache.set(file,fetch('assets/guide-voice/'+bank.files[file]).then(r=>{
          if(!r.ok)throw Error('Missing recording');
          return r.arrayBuffer();
        }).then(bytes=>ctx.decodeAudioData(bytes)).catch(e=>{cache.delete(file);throw e}));
      }
      const buffer=await cache.get(file);
      if(current!==token)return;
      const line=area.querySelector('[data-line="'+id+'"]');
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
    if(current===token){stop();$('#sc-note').textContent='Audio unavailable. Try Listen again.'}
  }
}
window.addEventListener('pagehide',stop);
function voice(ids){
  sequence=ids.filter(x=>typeof x==='number');
  const full=ids.length===sequence.length;
  if(!sequence.length)sequence=[10];
  return '<div class="sc-row sc-voice"><button type="button" id="sc-listen" data-do="listen">Listen</button>'+
    button('mute',muted?'Unmute':'Mute')+'<small id="sc-note" role="status">Masrur · '+(full?'Narration':'Spoken prompt · written details')+'</small></div>';
}
function show(content,read=true){
  stop();area.innerHTML=content;
  if(read&&auto&&!muted&&sequence.length&&$('#sc-listen')&&(ctx?.state==='running'||navigator.userActivation?.isActive))play();
}
function line(id){return '<span data-line="'+(typeof id==='number'?id:'text')+'">'+html(words(id))+'</span>'}
function steps(list){
  return '<ol class="sc-steps">'+list.map((s,i)=>'<li><small>'+(i+1)+' · '+['Set-up','What happens','Why'][i]+'</small>'+line(s)+'</li>').join('')+'</ol>';
}
function diagram({p,side}){
  if(unit.topic){
    if(unit.discovery&&p===pairs[0])return '<div class="lab-drawing">'+window.ScienceWorkshop.figure(unit,side*2,true,html)+'</div>';
    if(p===pairs[0])return '<div class="lab-drawing">'+window.HazardLab.render(unit,year,side*2,true)+'</div>';
    return '<div class="sc-flow hz-flow"><b>'+html(p[2+side*2])+'</b><i aria-hidden="true">→</i><b>'+html(p[3+side*2])+'</b></div>';
  }
  if(typeof p[2]==='number')return '<div class="lab-drawing">'+window.ScienceScene(p[0],side,p[1])+'</div>';
  if(p[0].startsWith('float')){
    const y=p[0][5+side]==='1'?66:143;
    return '<div class="lab-drawing"><svg viewBox="0 0 440 180" aria-hidden="true"><path d="M60 65H380V165H60Z" fill="#91ddee"/><path d="M60 18V165H380V18" fill="none" stroke="#245a7a" stroke-width="5"/><g class="ex-pop" style="--wait:0s"><rect x="184" y="'+(y-18)+'" width="72" height="36" rx="12" fill="#dd793b" stroke="#853f20" stroke-width="3"/></g></svg></div>';
  }
  const [a,b]=split(p[0])[side].split('>');
  return '<div class="sc-flow"><b>'+html(a)+'</b><i>→</i><b>'+html(b)+'</b></div>';
}

// Additional revision is optional and never changes a student's test score.
const extra=(window.SKILLUP_SCIENCE?.[year]||[]).concat(window.SKILLUP_SCIENCE_VISUALS?.enrich(year)||[])
  .filter(q=>window.ScienceRevision?.[year]?.[q.text]===number);
const notebook=number+'.response';
// Also retain the longer original investigations and the animated space player.
const related={
 '2-8':[5],'2-7':[6],'3-3':[1],'3-6':[2],'3-7':[3,4],'4-4':[1],'4-7':[3,6],
 '4-8':[4],'5-1':[0],'5-5':[2],'5-6':[3,6],'6-6':[3,6],'K-3':[5]
};
const labLinks=(related[year+'-'+number]||[]).map(i=>link(
  'early-topic.html?year='+year+'&subject=science&lesson='+i+'&v=studio1',
  i===6?'Animated space lab →':'Original lab · '+bank.years[year][i][0][1]+' →'
)).join('');
function extension(){
  return '<details class="sc-card sc-extra" id="sc-extra"><summary>Try a challenge · '+(senior?'Explain your evidence':'Draw or tell')+'</summary>'+
    '<label for="sc-reason">'+html(unit.question)+'</label><textarea id="sc-reason" rows="3" maxlength="1400" placeholder="Write here or use your worksheet"></textarea>'+
    '<div class="sc-row">'+button('note','Save on this device')+'<span role="status" id="sc-status"></span></div>'+
    '<details class="sc-word"><summary>Compare with a sample answer</summary>'+html(unit.key)+'</details>'+
    (labLinks?'<div class="sc-row">'+labLinks+'</div>':'')+
    (extra.length?'<h3>Extra revision · '+extra.length+'</h3><div id="sc-revision"></div>':'')+'</details>';
}
let revision=0,order=[],response=null;
function revise(){
  const q=extra[revision],box=$('#sc-revision');
  if(!q||!box)return;
  if(response===null)order=shuffle(q.options);
  const image=photos?.question(q)||window.SKILLUP_SCIENCE_VISUALS.illustrate(q);
  box.innerHTML='<small>QUESTION '+(revision+1)+' OF '+extra.length+'</small><p>'+html(q.text)+'</p>'+
    (image?'<img alt="'+html(image.alt.replace('GoThriveUp','Acorn & Shine'))+'" src="'+(image.src||'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(image.svg))+'">':'')+
    '<div class="sc-options">'+order.map((s,i)=>button('option-'+i,s,response!==null&&q.answer===s?'sc-right':'',choose(response,i)+(response===null?'':' disabled'))).join('')+'</div>'+
    (response===null?'':'<p class="sc-result" role="status">'+(order[response]===q.answer?'Correct. ':'Check again. ')+html(q.explanation)+'</p>'+
      button('another',revision+1===extra.length?'Try again':'Next revision →'));
}
if(mode!=='test'){
  area.insertAdjacentHTML('afterend',extension());
  $('#sc-reason').value=get(notebook)||'';
  revise();
}else $('[data-do="sheet"]').hidden=true;

// Three settings per investigation. Preserve observed results as the child changes one condition.
let workedOptions=[];
let condition=0,idea=null,checked=false,revealed=false,record=new Set(),example=0,guess=null,shown=false;
const key=year+'-'+number;
const answer=i=>Number(unit.order[i]);
const observation=i=>unit.results[answer(i)];
const chartLabels={
 '1-4':'Rainy days','1-7':'Distance (cm)','2-6':'Rainfall (mm)','3-4':'Temperature (°C)',
 '3-5':'Shadow height (cm)','3-8':'Distance rolled (cm)','4-5':'Temperature (°C)','4-7':'Soil loss (g)',
 '5-3':'Pulse (beats per minute)','5-6':'Orbit (Earth days)','5-7':'Energy (Wh)',
 '6-3':'Final mass (g)','6-4':'Other outputs (J)','6-5':'Turning effect (N cm)','6-7':'Ten-year cost ($)'
};
function chart(){
  const values=unit.conditions.map((_,i)=>parseFloat(observation(i).replace('$','')));
  const top=Math.max(...values);
  return '<figure class="sc-chart"><figcaption>'+html(chartLabels[key])+' · model results</figcaption>'+
   array(3,i=>'<div><span>'+html(unit.conditions[i])+'</span><div class="sc-track"><i style="width:'+
   (record.has(i)?100*values[i]/top:0)+'%"></i></div><strong>'+(record.has(i)?values[i]:'?')+'</strong></div>')+'</figure>';
}
// Short visual cues for beginning readers. Results are revealed only after a prediction.
const pictures={
 'K-1':['🌳','🚗','🐾'],'K-2':['🌱','🍃','🪺'],'K-3':['🔔','🧶','🍎'],'K-4':['🌧️','☀️','💨'],
 'K-5':['🧻','🧺','🌂'],'K-6':['🪵','🔑','⛵'],'K-7':['⚽','📦','⚽'],'K-8':['🔦','🔦','🔦'],
 '1-1':['🪴','🌱','🍃'],'1-2':['🌊','🌰','🧶'],'1-3':['🥁','🥁','🥁'],'1-4':['💧','💧💧💧💧','💧💧'],
 '1-5':['🧽','💧','🧻'],'1-6':['🎸','🎸','📕'],'1-7':['🚗','🚗','🚗'],'1-8':['🌅','☀️','🌇'],
 '2-1':['🥚','🥚','🌱'],'2-2':['🌊','🌳','🌼'],'2-3':['⠿','⠶','⠒'],'2-4':['🧊','💧','🟤'],
 '2-5':['📎','⬜','🪵'],'2-6':['🌦️','🌧️','🌧️'],'2-7':['🌑','🌓','🌕'],'2-8':['🚗','🚙','🚗']
};
function conditionButton(name,i){
  const icon=pictures[key]?.[i];
  return '<button type="button" data-do="case-'+i+'" '+choose(condition,i)+'>'+
   (icon?'<span aria-hidden="true" class="sc-icon">'+icon+'</span>':'')+
   '<span>'+(record.has(i)?'✓ ':'')+html(name)+'</span></button>';
}
function earlyModel(i){
  if(key==='K-7'){
    const move=checked&&i<2;
    const x=move?320:92,y=38+x*.30;
    return '<svg class="sc-model" viewBox="0 0 440 180" aria-hidden="true"><path d="M35 68L380 172H35Z" fill="#d3a871"/>'+
      (i===2?'<path d="M123 94v-60" stroke="#915132" stroke-width="12"/>':'')+
      '<g transform="translate('+x+' '+y+') rotate(17)">'+(i===1?'<rect x="-21" y="-20" width="42" height="40" rx="4" fill="#cb6835"/>':'<circle r="20" fill="#0a8b85"/><path d="M-16 -12Q0 6 16 -12" fill="none" stroke="#a7efe5" stroke-width="4"/>')+'</g></svg>';
  }
  if(key==='K-6'){
    const y=checked?(i===1?143:65):24;
    return '<svg class="sc-model" viewBox="0 0 440 180" aria-hidden="true"><path d="M60 65H380V165H60Z" fill="#8edaf0"/><path d="M60 15V165H380V15" fill="none" stroke="#235778" stroke-width="5"/><g transform="translate(220 '+y+')">'+
      ['<rect x="-54" y="-21" width="108" height="35" rx="7" fill="#b67034"/>','<circle cx="-9" cy="0" r="9" fill="none" stroke="#314c60" stroke-width="5"/><path d="M0 0H19v7M11 0v6" stroke="#314c60" stroke-width="6"/>','<path d="M-70 -9H70L46 12H-46Z" fill="#b9552b"/><path d="M0 -8V-24L28 -9" fill="#267d95"/>'][i]+'</g></svg>';
  }
  if(key==='2-5'){
    return '<svg viewBox="0 0 440 150" class="sc-model" aria-hidden="true"><rect x="42" y="45" width="86" height="60" rx="6" fill="#b34436"/><rect x="125" y="45" width="86" height="60" rx="6" fill="#206594"/><g fill="white" font-size="28" font-weight="800"><text x="75" y="84">S</text><text x="174" y="84">N</text></g><g transform="translate('+(checked&&i===0?253:351)+' 75)">'+
     ['<rect x="-38" y="-15" width="74" height="30" rx="15" stroke="#234865" stroke-width="5" fill="none"/>','<path d="M-38 -28H38L34 27H-34Z" fill="#aebbc5" stroke="#84909a"/>','<rect x="-48" y="-17" width="49" height="34" fill="#a66743"/><rect x="7" y="-14" width="40" height="28" rx="9" fill="#de7b23"/>'][i]+'</g></svg>';
  }
  return '';
}

function model(){
  if(unit.discovery)return window.ScienceWorkshop.figure(unit,condition,checked,html);
  if(unit.topic)return window.HazardLab.render(unit,year,condition,checked);
  const i=condition;
  const early=earlyModel(i);
  if(early)return early;
  let drawing='';
  if(key==='3-5'){
    const x=42+60*(i+1),end=72/(i+1);
    drawing='<circle cx="42" cy="90" r="10" fill="#e9a416"/><path d="M402 10V170" stroke="#7391ab" stroke-width="5"/>'+
     '<path d="M42 90L'+x+' 78V102Z" fill="#fad461"/>'+
     (checked?'<path d="M42 90L402 '+(90-end)+'V'+(90+end)+'Z" fill="#415277" opacity=".23"/><path d="M402 '+(90-end)+'v'+2*end+'" stroke="#162544" stroke-width="8"/>':'')+
     '<path d="M'+x+' 78v24" stroke="#00776e" stroke-width="9"/><text x="'+x+'" y="138">'+(i+1)*10+' cm</text>';
  }else if(key==='K-8'){
    drawing='<circle cx="'+[50,390,220][i]+'" cy="'+[68,68,22][i]+'" r="18" fill="#ffb629"/><path d="M40 141H400" stroke="#598a71" stroke-width="6"/>'+
      (checked?'<ellipse cx="'+[295,145,220][i]+'" cy="143" rx="'+(i===2?32:90)+'" ry="12" fill="#2c4768"/>':'')+
      '<rect x="190" y="78" width="60" height="62" fill="#ea7b47" rx="7"/>';
  }else if(key==='5-5'){
    const wire=d=>'<path d="'+d+'" stroke="#13425a" stroke-width="4" fill="none"/>';
    drawing=wire('M70 95V45H130M170 45H196M240 45H365V145H70V111M50 95H90M60 111H80')+
      wire(i===2?'M130 45L163 23':'M130 45H170')+wire(i===0?'M293 45H340':'M180 45V108H300V45')+
      '<text x="218" y="29">A · gap</text><circle cx="'+(i===0?317:237)+'" cy="'+(i===0?45:108)+'" r="19" fill="'+(checked&&i===1?'#ffca35':'#fff')+'" stroke="#153854" stroke-width="3"/><text x="'+(i===0?317:237)+'" y="'+(i===0?51:114)+'">B</text>';
  }else if(key==='3-8'||key==='1-7'){
    const h=key==='3-8'?[38,68,98][i]:68;
    drawing='<path d="M16 144v-'+h+'L150 144Z" fill="#c98246"/><path d="M150 144H425" stroke="#107a79" stroke-width="6"/>'+
     array(9,n=>'<path d="M'+(150+n*32)+' 148v10" stroke="#164251" stroke-width="2"/>')+
     '<g transform="translate('+(checked?(150+parseFloat(observation(i))*3.2)+' 135':'39 '+(135-h*.84)+' ) rotate('+Math.atan(h/134)*180/Math.PI)+')"><rect x="-20" y="-15" width="40" height="15" rx="6" fill="#d24b32"/><circle cx="-11" cy="3" r="6"/><circle cx="11" cy="3" r="6"/></g>';
  }else if(key==='6-5'){
    const x=150+70*(i+1);
    drawing='<path d="M150 108L117 153H183Z" fill="#39727e"/><path d="M36 102H410" stroke="#8f603b" stroke-width="12"/><path d="M'+x+' 32v54m-10 -12l10 12 10 -12" stroke="#b94225" stroke-width="5" fill="none"/><text x="'+x+'" y="23">4 N</text><text x="'+x+'" y="139">'+(i+1)*5+' cm</text>';
  }
  return drawing?'<svg class="sc-model" aria-hidden="true" viewBox="0 0 440 180" text-anchor="middle" font-size="16" font-weight="800">'+drawing+'</svg>':'';
}
function guidance(){
  if(!unit.topic)return '';
  const [name,url,note]=unit.discovery?window.ScienceWorkshop.resource(unit):window.HazardLab.resources[unit.topic];
  return '<aside class="hz-guide"><strong>Classroom model</strong> · '+html(note)+' <a href="'+html(url)+'" target="_blank" rel="noopener noreferrer">'+html(name)+' ↗</a></aside>';
}
function observations(){
  if(!unit.topic||!record.size)return '';
  return '<table class="hz-data"><caption>My observations</caption><thead><tr><th>Setting</th><th>Result</th></tr></thead><tbody>'+
    unit.conditions.map((item,i)=>record.has(i)?'<tr><th scope="row">'+html(item)+'</th><td>'+html(observation(i))+'</td></tr>':'').join('')+'</tbody></table>';
}
function investigate(speak=true){
  const settings=unit.conditions.map(conditionButton).join("");
  const result=observation(condition);
  const slider=key==='3-5'||key==='6-5'?'<label class="sc-slide">Position <input aria-label="Position" id="sc-position" type="range" min="0" max="2" value="'+condition+'"></label>':'';
  show('<div class="sc-row"><small>'+(senior||unit.topic?'EXPLORE · UNIT '+number:'LEARN · MAKE A PREDICTION')+'</small>'+button('examples','10 examples →')+'</div>'+
   (photos?photos.lesson(number):'')+'<h2>'+(senior?'Think first':'What do you think?')+'</h2><p>'+html(unit.mission)+'</p>'+
   voice([checked?10:9,unit.mission])+'<div class="sc-lab"><small>Choose a setting · '+record.size+' of 3 checked</small><div class="sc-row sc-cases">'+settings+'</div>'+slider+model()+'</div>'+
   '<h3>'+html(unit.conditions[condition])+'</h3><div class="sc-options">'+unit.results.map((s,i)=>button('idea-'+i,s,'',choose(idea,i)+(checked?' disabled':''))).join('')+'</div>'+
   (!checked?button('check',senior?'Check my idea':'Try it','primary',idea===null?'disabled':''):
   '<div class="sc-result" role="status"><b>'+(idea===answer(condition)?'You predicted it. ':'Look again. ')+html(result)+'</b></div>'+
   '<div class="sc-row">'+button('steps',senior?'See the 3 steps':'Show me why','primary','aria-expanded="'+revealed+'"')+
   button('reset','Replay')+button('nextcase','Change setting →')+'</div>'+
   (revealed?steps([unit.conditions[condition],result,unit.why]):''))+
   (record.size&&chartLabels[key]?chart():'')+observations()+(record.size===3?'<p>'+html(unit.question)+'</p>'+button('examples','Continue to examples →','primary'):'')+guidance(),speak);
}
function meaning(){
  return '<details class="sc-word"><summary>Word check · What does '+html(unit.word.toLowerCase())+' mean?</summary>'+(unit.sound?'<p>Say it · '+html(unit.sound)+'</p>':'')+html(unit.meaning)+'</details>';
}
function learn(speak=true){
  const ex=examples[example],p=ex.p,ids=ex.steps,choices=workedOptions=shuffle([p[3],p[5]]);
  const reading=shown?[...ids]:[ids[0],0,...choices];
  show('<div class="sc-row"><small>LEARN · EXAMPLE '+(example+1)+' OF 10</small>'+(!senior&&!unit.topic?button('lab','Back to prediction'):'')+'</div>'+
    (photos?photos.lesson(number,unit.keys[Math.floor(example/2)]):'')+'<h2>'+html(p[1])+'</h2>'+voice(unit.discovery&&!shown?[ids[0],...choices]:reading)+
    (shown?diagram(ex)+steps(ids)+'<p class="sc-result"><strong>'+(guess===ids[1]?'That matches. ':guess===null?'Notice the result. ':'Look again. ')+'</strong>'+(guess===ids[1]?'Compare the other setting.':'Compare the two settings or replay the example.')+'</p>'+
      '<details class="sc-word"><summary>Common mix-up</summary>It would be a mistake to say “'+html(words(p[7]))+'”<br>'+html(words(p[6]))+'</details>':
     '<p>'+line(ids[0])+'</p><h3>'+(unit.discovery?'Which answer fits?':unit.topic?'Which result fits?':'What happens next?')+'</h3><div class="sc-options">'+choices.map((s,i)=>button('guess-'+i,words(s))).join('')+'</div>')+
    '<div class="sc-row">'+button('previous','← Back','',example===0?'disabled':'')+(shown?button('replay','Replay'):button('show','Show example'))+
    (example===9?link(dest(number,'practice'),'Start practice →','primary'):button('next','Next example →','primary'))+'</div>'+
    '<div class="sc-row sc-dots">'+array(10,i=>button('ex-'+i,String(i+1),'',choose(example,i)))+'</div>'+meaning(),speak);
}

// Practise prediction, reverse inference, reasoning and checking claims.
// A test mixes directions and challenges students to check one claim per investigation.
function makeQuestions(test){
  const groups=pairs.map((p,i)=>{
    const a=examples[2*i],b=examples[2*i+1];
    function make(ex,kind){
      const [setup,result,why]=ex.steps,other=ex===a?b:a,match=Math.random()<.5;
      const [cue,correct,wrong]=[
        [[setup,unit.discovery?'Which answer fits?':unit.topic?'Which result fits?':0],result,other.steps[1]],
        [[unit.topic?p[1]+' · '+result:result,1],setup,other.steps[0]],
        [[setup,result,11],why,p[7]],
        [[setup,match?result:other.steps[1],3],match?4:5,match?5:4]
      ][kind];
      return {ex,kind,cue,correct,choices:shuffle([correct,wrong])};
    }
    if(!test){
      // Revisit a shared example with a different reasoning task in later years.
      const ref=unit.keys[i];
      const prior=[...'K123456'].slice(0,'K123456'.indexOf(year))
        .filter(y=>window.SciencePath[y].units.some(u=>u.keys.includes(ref))).length;
      const claim=(ex,valid)=>{
        const paired=valid?ex:ex===a?b:a;
        return {...make(ex,3),cue:[ex.steps[0],paired.steps[1],3],correct:valid?4:5};
      };
      const both={...make(a,2),cue:[p[3],p[5],2]};
      if(prior===2)return [claim(a,true),claim(b,false),both,{...make(b,2),cue:[p[2],p[3],p[4],p[5],2]}];
      if(prior===1)return [claim(a,false),claim(b,true),make(b,1),make(a,2)];
      const reverse=ref==='2g2'||ref==='5c1'?make(b,1):make(a,1);
      return [make(a,0),make(b,0),reverse,make(b,2)];
    }
    const mix=shuffle([a,a,b,b]);
    return mix.map(make);
  });
  return test?shuffle(groups.flat()):[...groups.flatMap(g=>g.slice(0,2)),...groups.flatMap(g=>g.slice(2))];
}
const testing=mode==='test';
let questions=makeQuestions(testing),at=0,submitted=false;
const score=()=>questions.filter(q=>q.pick===q.correct).length;
function quiz(speak=true){
  const q=questions[at],done=q.pick!==undefined,review=submitted||(!testing&&done);
  const ids=review?[q.pick===q.correct?7:6,...q.ex.steps]:[...q.cue,...q.choices];
  const remaining=questions.filter(s=>s.pick===undefined).length;
  const last=at===questions.length-1;
  const batch=!senior&&!testing?' · SET '+(1+Math.floor(at/5))+' OF 4':'';
  show('<small>'+(submitted?'REVIEW':testing?'TEST':'PRACTICE')+batch+' · '+(at+1)+' OF 20</small>'+
    '<progress aria-label="Answered" value="'+(20-remaining)+'" max="20"></progress>'+
    (photos?photos.lesson(number,unit.keys[pairs.indexOf(q.ex.p)]):'')+'<h2>'+q.cue.map(line).join(' ')+'</h2>'+voice(ids)+
    '<div class="sc-options">'+q.choices.map((s,i)=>button('answer-'+i,words(s),review&&s===q.correct?'sc-right':'',choose(q.pick,s)+(review?' disabled':''))).join('')+'</div>'+
    (review?'<div class="sc-result" role="status"><b>'+(q.pick===q.correct?'Correct. ':'Check the evidence. ')+'</b>'+html(words(q.correct))+'</div>'+diagram(q.ex)+steps(q.ex.steps):
      testing?'<p>'+remaining+' unanswered · You can change your answers until you submit.</p>':'<p>Choose an answer to see the explanation.</p>')+
    '<div class="sc-row">'+button('prevq','← Previous','',at===0?'disabled':'')+
    (!testing&&!submitted&&done&&q.pick!==q.correct?button('retry','Try this again'):'')+
    (last?button('finish',submitted?'Results':testing?'Submit test':'See results','primary',remaining?'disabled':''):
     button('nextq','Next →','primary',!done&&!testing?'disabled':''))+
    (testing&&remaining&&last?button('missing','Find unanswered'):'')+(submitted?button('finish','Score'):'')+'</div>'+
    (testing?'<div class="sc-row sc-dots">'+questions.map((r,i)=>button('q-'+i,(r.pick===undefined?'':'✓')+(i+1),'',choose(at,i))).join('')+'</div>':''),speak);
}
function finish(){
  if(questions.some(q=>q.pick===undefined))return;
  const n=score();
  submitted=true;
  const stored=testing&&save(number+'.best',Math.max(Number(get(number+'.best'))||0,n));
  if(testing)$('[data-do="sheet"]').hidden=false;
  show('<small>'+(testing?'TEST':'PRACTICE')+' COMPLETE</small><h2>'+n+' out of 20</h2>'+
    (stored?'<p>Best test on this device · '+html(get(number+'.best'))+'/20</p>':'')+
    '<h3>Review the evidence</h3><div class="sc-row sc-dots">'+questions.map((r,i)=>button('q-'+i,(r.pick===r.correct?'✓ ':'× ')+(i+1),r.pick===r.correct?'sc-right':'','aria-label="Question '+(i+1)+(r.pick===r.correct?' correct':' to revisit')+'"')).join('')+'</div>'+
    '<div class="sc-row">'+button('again',testing?'New test':'Practise again','primary')+(testing?link(dest(number,'learn'),'Revisit Learn'):link(dest(number,'test'),'Try a test →'))+'</div>',false);
}
function worksheet(){
  stop();
  const sheet=$('#sc-sheet');
  const tasks=examples.filter((_,i)=>i%2===0);
  sheet.innerHTML='<div class="sc-row">'+button('close','← Back to lesson')+button('print','Print worksheet','primary')+button('guide','Show answer guide')+'</div>'+
    '<small>ACORN &amp; SHINE · '+label+' SCIENCE · UNIT '+number+'</small><h2>'+html(unit.title)+'</h2>'+
    '<p>Name ______________________ &nbsp; Date ____________</p><h3>1. Explain or draw the word “'+html(unit.word)+'”.</h3><div class="sc-space"></div>'+
    '<h3>2. Predict, then check in the model</h3><p>'+html(unit.mission)+'</p><p>Choices · '+unit.results.map(html).join(' / ')+'</p>'+
    '<table><thead><tr><th>Setting</th><th>Prediction</th><th>Observation</th></tr></thead><tbody>'+
    unit.conditions.map(s=>'<tr><td>'+html(s)+'</td><td></td><td></td></tr>').join('')+'</tbody></table>'+
    '<h3>3. '+(unit.discovery?'Complete each example.':unit.topic?'Write a matching result for each case.':'What happens next?')+'</h3>'+tasks.map(ex=>'<p class="sc-task">'+html(words(ex.steps[0]))+'</p>').join('')+
    '<h3>4. '+html(unit.question)+'</h3><div class="sc-space"></div>'+
    '<section id="sc-guide" hidden><h2>'+html(unit.title)+' · Answer guide</h2><h3>1. '+html(unit.word)+'</h3><p>'+html(unit.meaning)+'</p><h3>2. Model observations</h3>'+
    unit.conditions.map((s,i)=>'<p>'+html(s)+' → '+html(observation(i))+'</p>').join('')+'<p>'+html(unit.why)+'</p>'+
    '<h3>3. Explanations</h3><ol>'+tasks.map(e=>'<li>'+html(words(e.steps[1]))+' '+html(words(e.steps[2]))+'</li>').join('')+'</ol>'+
    '<h3>4. Sample response</h3><p>'+html(unit.key)+'</p></section>';
  main.classList.add('sc-print');sheet.hidden=false;
  sheet.scrollIntoView({block:'start'});
}
function setCase(i){
  condition=i;idea=null;checked=false;revealed=false;investigate(false);
}
function changeExample(i){
  example=i;guess=null;shown=false;
  if(mode!=='learn'){
    mode='learn';history.replaceState(null,'',dest(number,'learn'));
    $('.sc-modes .primary').classList.remove('primary');
    $('.sc-modes [aria-current]').removeAttribute('aria-current');
    const a=$('.sc-modes a[href$="mode=learn"]');a.classList.add('primary');a.setAttribute('aria-current','page');
  }
  learn();
}
main.addEventListener('change',e=>{if(e.target.id==='sc-position'){setCase(+e.target.value);$('#sc-position').focus({preventScroll:true})}});
main.addEventListener('click',e=>{
  const target=e.target.closest('button[data-do]');
  if(!target||target.disabled)return;
  const [action,v]=target.dataset.do.split('-'),i=Number(v);
  const follow=()=>{if(area.getBoundingClientRect().top<0)area.scrollIntoView({block:'start'})};
  switch(action){
    case 'note':
      $('#sc-status').textContent=save(notebook,$('#sc-reason').value)?'Saved in this browser.':'Storage unavailable.';
      return;
    case 'option':response=i;revise();$('#sc-revision .sc-result').scrollIntoView({block:'nearest'});return;
    case 'another':response=null;revision=(revision+1)%extra.length;revise();$('#sc-revision').scrollIntoView({block:'start'});return;
    case 'retry':delete questions[at].pick;quiz();follow();return;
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
    case 'case':setCase(i);break;
    case 'idea':idea=i;investigate(false);break;
    case 'check':if(idea!==null){checked=true;record.add(condition);investigate()}break;
    case 'reset':setCase(condition);break;
    case 'steps':revealed=!revealed;investigate(false);break;
    case 'nextcase':setCase((condition+1)%3);break;
    case 'lab':investigate();break;
    case 'examples':changeExample(0);break;
    case 'ex':changeExample(i);break;
    case 'previous':changeExample(example-1);break;
    case 'next':changeExample(example+1);break;
    case 'replay':changeExample(example);break;
    case 'guess':guess=workedOptions[i];shown=true;learn();break;
    case 'show':shown=true;learn();break;
    case 'answer':questions[at].pick=questions[at].choices[i];quiz(!testing);break;
    case 'prevq':at--;quiz();break;
    case 'q':at=i;quiz();break;
    case 'nextq':
      at++;
      if(!testing&&!senior&&!submitted&&at%5===0)
        show('<h2>Five more finished!</h2><p>'+at+' of 20 completed. Take a short break or keep going.</p>'+button('continue','Start next five →','primary'),false);
      else quiz();
      break;
    case 'continue':quiz();break;
    case 'missing':at=questions.findIndex(q=>q.pick===undefined);quiz();break;
    case 'finish':finish();break;
    case 'again':if(testing)$('[data-do="sheet"]').hidden=true;questions=makeQuestions(testing);submitted=false;at=0;quiz();break;
  }
  const replacement=area.querySelector('[data-do="'+target.dataset.do+'"]');
  if(replacement&&!replacement.disabled)replacement.focus({preventScroll:true});
  else{area.tabIndex=-1;area.focus({preventScroll:true})}
  if(['idea','answer','steps','check','guess','show'].includes(action)){
    const node=area.querySelector(action==='steps'?'.sc-steps':action==='idea'?'[data-do="check"]':'.sc-result')||area.querySelector('[data-do="nextq"]');
    node?.scrollIntoView({block:'nearest'});
  }else follow();
});
if(mode==='explore'||(!senior&&!unit.topic&&mode==='learn'))investigate();
else if(mode==='learn')learn();
else quiz();
})();
