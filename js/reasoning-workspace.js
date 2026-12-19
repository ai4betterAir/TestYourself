// Shared lesson controls. Each exam profile supplies its own topic map,
// models and recordings. The default remains Selective Maths.
window.openReasoning=async function(entries,randomQuestion,profile=null){
  const oc=profile?.exam==='oc',naplan=Boolean(profile)&&!oc;
  const year=profile?.year===3?3:5;
  const heading=oc?'OC Mathematical Reasoning':naplan?'Year '+year+' Numeracy':'Mathematical Reasoning';
  const base=oc?'oc-practice.html':naplan?'naplan-practice.html?year='+year:'selective-practice.html?stream=math';
  const find=(s,host=document)=>host.querySelector(s);
  const all=(s,host=document)=>[...host.querySelectorAll(s)];
  const params=new URLSearchParams(location.search);
  let menu;
  try{
    menu=profile||await import('./reasoning-topics.js?v=1');
  }catch{
    const error=document.createElement('p');
    error.innerHTML='Maths topics could not load. <a href="">Reload this page</a>';
    document.body.replaceChildren(error);return;
  }
  const {groups,index}=menu.catalogue(entries);
  const requested=profile?.resolveTopic(params)||params.get('topic');
  const topic=index.has(requested)?requested:'mixed';
  const selected=index.get(topic),mixed=!selected;
  const title=mixed?'Mixed questions':selected.row.title;
  const lessonName=id=>{
    const match=index.get(id);
    return match?match.row.title+(match.label?' · '+match.label:''):'Mixed questions';
  };
  const view=params.get('view');
  const mode=['mock','test'].includes(view)?'mock':mixed||view==='practice'?'practice':view==='learn'||(!view&&params.has('example'))?'learn':'explore';
  const url=(id,section)=>{
    const link=new URL(base,location.href);
    if(id!=='mixed'||profile)link.searchParams.set('topic',id);
    if(section)link.searchParams.set('view',section);
    return link.pathname.split('/').pop()+link.search;
  };
  const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const icons={
    explore:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16.5 7.5l-3 6-6 3 3-6z',
    pie:'M10 3a9.4 9.4 0 1 0 11 11H10zM14 2v8h8a9 9 0 0 0-8-8z',
    triangle:'M12 3 2 21h20z',graph:'M3 14h4v7H3zM10 9h4v12h-4zM17 3h4v18h-4z',
    cube:'M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10',
    ratio:'M12 2v19M7 21h10M3 6h18M5 6l-4 9h8L5 6M19 6l-4 9h8l-4-9M1 15q4 6 8 0M15 15q4 6 8 0',
    line:'M3 18 10 10l4 4 7-10m-6 0h6v6',angle:'M16 3 2 20h20M9 12q4 3 4 8',
    grid:'M3 3h18v18H3zM3 12h18M12 3v18',plus:'M2 7h8M6 3v8M14 7h8M3 15l6 6m0-6-6 6M14 18h8M18 15h.1M18 21h.1',
    menu:'M3 5h18M3 12h18M3 19h18',left:'M20 12H3m8-8-8 8 8 8',
    next:'M4 12h17m-8-8 8 8-8 8',
    mix:'M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3c5 0 6-12 12-12h3m-3-3 3 3-3 3',
    listen:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 4q8 8 0 16',
    hint:'M9 18v-2a7 7 0 1 1 6 0v2zM10 21h4M1 10h1m20 0h1M3 2l1 1m16 0 1-1',
    book:'M12 6Q6 2 2 5v15q5-3 10 0 5-3 10 0V5q-4-3-10 1v14',
    mark:'M6 3h12v18l-6-4-6 4z',time:'M12 2a10 10 0 1 0 .01 0M12 6v6l4 2',
    search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6',test:'M5 4h14v17H5zM9 2h6v4H9zM9 13l2 2 5-5',
    practice:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',right:'M9 5l7 7-7 7'
  };
  const icon=key=>`<svg class="mr-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[key]}"/></svg>`;
  const crop=(rect,cls)=>`<svg class="${cls}" aria-hidden="true" viewBox="${rect}" preserveAspectRatio="xMidYMid slice" overflow="hidden"><image href="assets/exam-hubs/reasoning.webp" width="1536" height="1024"/></svg>`;
  const css=document.createElement('link');
  const loaded=new Promise(resolve=>{css.onload=css.onerror=resolve});
  css.rel='stylesheet';css.href='css/reasoning.css?v=8';document.head.append(css);
  document.title=lessonName(topic)+' · '+(naplan?'NAPLAN ':'')+heading+' | Acorn & Shine';
  document.body.classList.add('mr');
  if(oc)document.body.classList.add('oc-mr');
  if(naplan)document.body.classList.add('np'+year);
  const header=document.createElement('header'),main=document.createElement('main');
  header.className='mr-head';
  header.innerHTML=`<a class="mr-logo" href="index.html"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a>
    <nav><a href="index.html">Home</a><a href="index.html#grades">Learn</a><a href="practice.html" aria-current="page">Practice</a><a href="index.html#pathways">Tests</a></nav>
    <div class="nav-actions"><a href="sign-in.html">Sign in</a></div>`;
  if(oc){
    find('nav',header).innerHTML=`
      <a href="oc-reading.html">Reading</a>
      <a href="oc-practice.html" aria-current="page">Maths</a>
      <a href="oc-thinking.html">Thinking Skills</a>
      <a href="oc-mock.html">Full OC mock</a>`;
    await loaded;
  }else if(naplan){
    find('nav',header).innerHTML=`
      <a href="subject.html?year=${year}&amp;subject=reading">Reading</a>
      <a href="subject.html?year=${year}&amp;subject=english">Writing</a>
      <a href="subject.html?year=${year}&amp;subject=vocabulary">Language Conventions</a>
      <a href="${base}" aria-current="page">Numeracy</a>`;
    await loaded;
  }
  document.body.replaceChildren(header,main);
  main.id='main-content';
  const item=(id,symbol,name,i,detail='')=>`<a href="${url(id)}" data-topic="${id}" ${id===topic?'aria-current="page"':''}>
    <i aria-hidden="true" style="--h:${[254,10,163,268,35,166,222][i%7]}">${icons[symbol]?icon(symbol):esc(symbol)}</i>
    <span>${esc(name)}${detail?`<small>${esc(detail)}</small>`:''}</span>${icon('right')}</a>`;
  function contents(query=''){
    const mixedLink='mixed questions'.includes(query.trim().toLowerCase())?item('mixed','mix','Mixed questions',0):'';
    return mixedLink+groups.map(({name,rows},g)=>{
      const links=rows.map((row,i)=>{
        const lesson=menu.searchLesson(row,query,topic);
        if(!lesson)return '';
        return item(lesson.id,row.symbol,row.title,i+g,query.trim()?lesson.label:'');
      }).join('');
      return links?`<div class="mr-group" role="group" aria-label="${esc(name)}">
        <div class="mr-strand">${esc(name)}</div>${links}</div>`:'';
    }).join('');
  }
  const focuses=selected?.row.lessons.length>1?`<nav class="mr-focus" aria-label="Lesson focus">
    <span>Focus</span>${selected.row.lessons.map(({id,label})=>`<a href="${url(id,mode)}"
      ${id===topic?'aria-current="page"':''}>${esc(label)}</a>`).join('')}</nav>`:'';
  main.innerHTML=`<div class="mr-hero">${crop('735 78 745 153','mr-photo')}<a href="${oc?'oc.html':naplan?'naplan.html?year='+year:'selective.html'}">${icon('left')} ${oc?'Opportunity Class':naplan?'Year '+year+' NAPLAN':'Selective test preparation'}</a><h1>${heading}</h1></div>
    <div class="mr-grid"><aside><details><summary>Choose topic · ${esc(title)}</summary>
    <h2>Maths topics</h2><label>${icon('search')}<input type="search" placeholder="Search topics…" aria-label="Search Maths topics"></label>
    <nav aria-label="Maths topics">${contents()}</nav>
    <p hidden>No matching topics</p></details><button class="mr-saved">${icon('mark')} Saved questions</button></aside>
    <section class="mr-work"><div class="mr-tabs">
    <h2>${esc(title)}</h2><nav aria-label="Topic activities">${(mixed?['practice','mock']:['explore','learn','practice','mock']).map(key=>`<a href="${url(topic,key)}" ${key===mode?'aria-current="page"':''}>${icon(key==='learn'?'book':key==='mock'?'test':key)}${{explore:'Explore',learn:'Learn',practice:'Practice',mock:'Test'}[key]}</a>`).join('')}</nav></div>
    ${focuses}<div class="mr-panel" tabindex="-1">Loading…</div><div class="mr-extra"></div></section></div>
    <footer>${oc?'Independent OC practice by Acorn &amp; Shine. These are original practice questions. <a href="oc-maths.html#activity">Sample question</a> <a href="oc-practice.html?bank=original">Extra question bank</a>':naplan?`Independent Year ${year} practice from Acorn &amp; Shine. These activities are not official NAPLAN tests. <a href="${base}&amp;bank=original">Extra question bank</a>`:'Acorn &amp; Shine Selective practice is independent and does not reproduce official NSW test questions.'}</footer>`;
  const side=find('aside details'),list=find('aside nav'),panel=find('.mr-panel'),extra=find('.mr-extra');
  const wide=matchMedia('(min-width: 821px)');
  function resize(){side.open=wide.matches}
  resize();wide.addEventListener('change',resize);
  const search=find('aside input');
  search.oninput=()=>{
    list.innerHTML=contents(search.value);
    list.scrollTop=0;
    find('aside p').hidden=!!list.querySelector('a');
    if(!search.value)centre();
  };
  try{
    await Promise.all([loaded,import('./reasoning-models.js?v=3'),import('./reasoning-voice.js?v=3')]);
  }catch{
    panel.innerHTML='The lesson did not load. <a href="">Reload this page</a>';return;
  }
  // This view replaces the original header, including its menu button.
  await import('./mobile-navigation.js?v=numeracy5');
  function drawMenu(){
    const menu=find('.as-menu-trigger');
    if(menu && !menu.querySelector('svg'))menu.innerHTML=icon('menu');
  }
  drawMenu();
  if(document.readyState!=='complete')window.addEventListener('load',drawMenu,{once:true});
  function centre(){
    const link=find('[aria-current]',list);
    if(link&&!search.value)list.scrollTop=link.offsetTop-list.clientHeight*.45;
  }
  centre();side.ontoggle=()=>{if(side.open)centre()};
  const {models,voice}=profile?.prepare(window.ReasoningModels,window.ReasoningVoice)||
    {models:window.ReasoningModels,voice:window.ReasoningVoice};
  const cues=q=>q.method==='decimal'&&q.text===voice.example.question?voice.example.cues:voice.methods[q.method];
  const instructions=q=>voice.methods[q.method];
  const label=q=>lessonName(q.id);
  let playing=null;
  const cache=new Map();
  function stop(){
    const btn=playing?.button;
    const {markup,name}=playing||{};
    playing?.reset?.();
    playing=null;
    if(btn){btn.innerHTML=markup;btn.setAttribute('aria-label',name)}
  }
  function highlight(host,i){
    all('.mr-step',host).forEach((node,j)=>node.setAttribute('aria-pressed',String(i===j)));
    all('.mr-strip',host).forEach((node,j,L)=>node.classList.toggle('emphasis',L.length===1||j===(i===0?0:1)));
    const bars=find('.mr-bars',host);
    if(bars)bars.dataset.step=i;
  }
  // Decode the same-origin audio once, then schedule exact offsets. Abandon
  // pending loads when a student changes steps or navigates away.
  let context,source;
  function silence(){
    if(source){source.stop();source=null}
    stop();
  }
  async function speak(q,host,from=0,one=false,tracks=cues(q),files=voice.files,activate=i=>highlight(host,i),reset){
    silence();
    const button=find(host.matches('article')?'.xp-voice .mr-listen':'.mr-listen',host);
    const token={host,button,reset,markup:button.innerHTML,name:button.getAttribute('aria-label')};playing=token;
    find('.mr-audio-note',host).textContent='';
    button.textContent='■  Stop';button.setAttribute('aria-label','Stop narration');
    try{
      context??=new AudioContext();await context.resume();
      for(let i=from;i<(one?from+1:tracks.length);i++){
        if(playing!==token)return;
        const [,index,start,duration]=tracks[i],file=files[index];
        if(!cache.has(file)){
          const response=await fetch('assets/guide-voice/'+file);
          if(!response.ok)throw Error('Voice file');
          if(cache.size>=3)cache.delete(cache.keys().next().value);
          cache.set(file,await context.decodeAudioData(await response.arrayBuffer()));
        }
        if(playing!==token)return;
        activate(i,context,context.currentTime);
        source=context.createBufferSource();source.buffer=cache.get(file);source.connect(context.destination);
        await new Promise(resolve=>{
          source.onended=resolve;source.start(0,start/1000,duration/1000);
        });
        if(playing!==token)return;
        source=null;
      }
      stop();
    }catch{
      if(playing===token){silence();find('.mr-audio-note',host).textContent='Audio unavailable. Try Listen again.'}
    }
  }
  window.addEventListener('pagehide',silence);
  function picture(q,worked=false){
    const extraDiagram=models.illustration?.(q,worked);
    if(extraDiagram)return extraDiagram;
    const diagram=q.diagram;
    if(!diagram)return '';
    const {type,rows,start,gap}=diagram;
    if(type==='prism'||type==='rectangle'||type==='triangle'){
      let drawing;
      if(type==='prism'){
        const [a,b,h]=diagram.edges;
        drawing=`<path d="M53 50h145v78H53z" fill="#afe6ff"/>
          <path d="M53 50l45-30h145l-45 30z" fill="#d8f7ea"/>
          <path d="M198 50l45-30v78l-45 30z" fill="#ffd874"/>
          <text x="125" y="154">${a}</text><text x="233" y="140">${b}</text><text x="27" y="99">${h}</text>`;
      }else if(type==='triangle'){
        const {a,b}=diagram,ta=Math.tan(a*Math.PI/180),tb=Math.tan(b*Math.PI/180);
        const height=Math.min(102,236/(1/ta+1/tb));
        const left=143-height*(1/ta+1/tb)/2,right=286-left,peak=left+height/ta;
        drawing=`<path d="M${left} 128 L${peak} ${128-height} L${right} 128Z" fill="#b5e7ff"/>
          <text x="${peak}" y="${119-height}">?</text><text x="${left}" y="154">${a}°</text><text x="${right}" y="154">${b}°</text>`;
      }else{
        drawing=`<path d="M56 30H${q.method==='cut'?'181V71H':' '}243V131H56Z" fill="#c1f0da"/><text x="150" y="155">${diagram.w}</text><text x="29" y="88">${diagram.h}</text>`;
      }
      return `<svg class="mr-figure" viewBox="0 0 286 165" aria-hidden="true"><g stroke="#124c73" stroke-width="2.5" text-anchor="middle" fill="#10274e">${drawing}</g></svg>`;
    }
    if(type==='bar'){
      if(!worked&&q.method!=='part')return '';
      return '<div class="mr-bars">'+rows.map(([d,n])=>`<div class="mr-strip" role="img" aria-label="${n} of ${d} equal parts shaded" style="--parts:${d}">${Array.from({length:d},(_,i)=>`<i class="${i<n?'fill':''}" style="--wait:${i*12}ms"></i>`).join('')}</div>`).join('')+'</div>';
    }
    if(type==='venn'&&worked)return `<svg class="mr-venn" viewBox="0 0 400 174" role="img" aria-label="Tennis only ${rows[0]}, both ${rows[1]}, cricket only ${rows[2]}, neither ${rows[3]}"><circle cx="153" cy="86" r="72" stroke="#2b72b1" fill="#9ddcff"/><circle cx="247" cy="86" r="72" stroke="#c08717" fill="#ffd365aa"/><g fill="#10274e" text-anchor="middle"><text x="51" y="25">Tennis</text><text x="349" y="25">Cricket</text><text x="130" y="91">${rows[0]}</text><text x="200" y="91">${rows[1]}</text><text x="270" y="91">${rows[2]}</text><text x="345" y="164">Neither ${rows[3]}</text></g></svg>`;
    if(type==='charts')return `<table><tr><th>Park</th><th>Sat</th><th>Sun</th></tr><tr><td>A</td><td>${rows[0]}</td><td>${rows[1]}</td></tr><tr><td>B</td><td>${rows[2]}</td><td>${rows[3]}</td></tr></table>`;
    if(type==='table')return `<table><tr><th>Item</th><th>Price each</th></tr><tr><td>Pen</td><td>$${rows[0]}</td></tr><tr><td>Folder</td><td>$${rows[1]}</td></tr></table>`;
    if(type==='graph')return '<div class="mr-graph">'+rows.map((n,j)=>`<div>Class ${j?'B':'A'}<span role="img" aria-label="${n} squares">${'<i></i>'.repeat(n)}</span></div>`).join('')+'</div>';
    if(type==='calendar'&&worked)return '<div class="mr-days">'+Array.from({length:Math.floor((31-start)/gap)+1},(_,i)=>`<b>${start+i*gap}</b>`).join('')+'</div>';
    return '';
  }
  // The question stays in the DOM throughout playback. A single control
  // pairs each calculation with its explanation, including on small screens.
  function teaching(q,repeatQuestion=true){
    const diagram=picture(q,true);
    return `<div class="mr-solution">
      ${repeatQuestion?`<h3>${esc(q.text)}</h3>`:''}
      ${diagram?`<div class="mr-model">${diagram}</div>`:''}
      <div class="mr-steps">${instructions(q).map(([cue],i)=>`
        <button type="button" class="mr-step" aria-label="Play step ${i+1}. ${esc(q.steps[i])}. ${esc(cue)}">
          <span class="mr-workline"><span class="mr-arrow">${icon('next')}</span>
            <strong class="mr-eq"><span>${esc(q.steps[i]).split('   ·   ').join('<br>')}</span></strong>
          </span>
          <span class="mr-instruction"><b>${i+1}</b><span>${esc(cue)}</span></span>
        </button>`).join('')}</div>
      <div class="mr-result">Answer &nbsp; <strong>${esc(q.answer)}</strong></div>
    </div>`;
  }
  function listenButton(){return '<button class="mr-listen" aria-label="Listen to Masrur">'+icon('listen')+' Listen</button><small class="mr-audio-note" role="status"></small>'}
  function bindSteps(q,host=panel){
    highlight(host,0);
    find('.mr-listen',host).onclick=()=>playing?.host===host?silence():speak(q,host);
    all('.mr-step',host).forEach((btn,i)=>btn.onclick=()=>speak(q,host,i,true));
    if(host.matches('details'))host.ontoggle=()=>{if(!host.open&&playing?.host===host)silence()};
  }
  function reset(){
    silence();extra.replaceChildren();panel.replaceChildren();
    if(panel.getBoundingClientRect().top<0)find('.mr-work').scrollIntoView({block:'start'});
  }
  const progress=(i,count)=>`<progress aria-label="Progress" value="${i+1}" max="${count}"></progress>`;
  const actions=(...buttons)=>'<div class="mr-actions">'+buttons.join('')+'</div>';
  const button=(id,text,cls='')=>`<button type="button" id="${id}" class="${cls}">${text}</button>`;
  function lesson(){
    const examples=models.set(topic,'learn');
    let at=Math.max(0,Math.min(examples.length-1,Number.parseInt(params.get('example'),10)-1||0));
    function show(){
      reset();
      const q=examples[at];
      panel.innerHTML=`<div class="mr-row"><select aria-label="Worked example">${examples.map((_,i)=>`<option ${at===i?'selected':''}>Example ${i+1} of ${examples.length}</option>`).join('')}</select>${progress(at,examples.length)}${listenButton()}</div>
        ${teaching(q)}`+
        actions(button('prev','Back'),`<a class="gold" href="${url(topic,'practice')}">Practise ${esc(title)}</a>`,button('next',at===examples.length-1?'Start again ↻':'Next example','navy'));
      find('select',panel).onchange=e=>{at=e.target.selectedIndex;show()};
      find('#prev').disabled=!at;find('#prev').onclick=()=>{at--;show()};
      find('#next').onclick=()=>{at=(at+1)%examples.length;show()};
      const here=new URL(location.href);here.searchParams.set('example',at+1);history.replaceState(null,'',here);
      bindSteps(q);
    }
    show();
  }
  const storageKey=oc?'acorn-oc-maths-saved-v1':naplan?'acorn-naplan-'+year+'-saved-v1':'acorn-mr-saved-v1';
  let saved=[];
  try{const data=JSON.parse(localStorage.getItem(storageKey));if(Array.isArray(data))saved=data.filter(q=>q&&index.has(q.id)&&Array.isArray(q.choices))}catch{}
  const key=q=>q.id+'|'+q.text+'|'+JSON.stringify(q.diagram);
  function savedLabel(){
    find('.mr-saved').innerHTML=icon('mark')+' Saved questions ('+saved.length+')';
  }
  savedLabel();
  function bookmark(q){
    const mark=find('#saveQ');
    function update(){
      const on=saved.some(item=>key(item)===key(q));
      mark.setAttribute('aria-pressed',String(on));
      mark.title=on?'Remove from saved questions':'Save question on this device';
      mark.setAttribute('aria-label',mark.title);savedLabel();
    }
    update();
    mark.onclick=()=>{
      const i=saved.findIndex(row=>key(row)===key(q));
      if(i<0)saved.push(q);else saved.splice(i,1);
      try{localStorage.setItem(storageKey,JSON.stringify(saved))}
      catch{find('.mr-feedback').textContent='Saved changes will last only until you leave this page.'}
      update();
    };
  }
  find('.mr-saved').onclick=()=>{
    silence();
    const dlg=document.createElement('dialog');dlg.className='mr-dialog';
    dlg.innerHTML='<button autofocus>Close</button><h2>Saved on this device</h2>'+
      (saved.length?saved.map(q=>`<details><summary>${esc(label(q))} · ${esc(q.text)}</summary>${q.method?`<div class="mr-row">${listenButton()}</div>${teaching(q)}`:`<p>${esc(q.reason||'')}</p><strong>Answer &nbsp; ${esc(q.answer)}</strong>`}<a href="${url(q.id,'learn')}">Learn this topic →</a><button>Remove</button></details>`).join(''):'<p>Use the bookmark beside a practice question to save it here.</p>');
    document.body.append(dlg);dlg.onclose=()=>{if(dlg.contains(playing?.button))silence();dlg.remove()};find('button',dlg).onclick=()=>dlg.close();
    all('details',dlg).forEach((host,i)=>{
      const row=saved[i],btn=find(':scope > button',host);
      if(row.method)bindSteps(row,host);
      btn.onclick=()=>{
        if(playing?.host===host)silence();
        if(find('#saveQ')&&current&&key(current)===key(row))find('#saveQ').click();
        else{
          saved=saved.filter(q=>key(q)!==key(row));
          try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}
          savedLabel();
        }
        btn.closest('details').remove();if(!saved.length)dlg.close();
      };
    });
    dlg.showModal();
  };
  function prompt(q){
    const showDate=q.diagram?.type==='calendar'&&q.diagram.start===10||q.text.includes('first is on 10 March');
    const figure=['prism','rectangle','triangle'].includes(q.diagram?.type);
    return `<div class="mr-question"><h3>${esc(q.text)}</h3>${showDate?crop('1121 339 361 225','mr-date'):figure?picture(q):''}</div>${figure?'':picture(q)}`;
  }
  function choices(q,index=-1){
    return `<div class="mr-choices">${q.choices.map((v,i)=>`<button aria-pressed="${index===i}"><b>${'ABCDE'[i]}</b><span>${esc(v)}</span></button>`).join('')}</div>`;
  }
  function bindChoices(onPick){
    const buttons=all('.mr-choices button');
    buttons.forEach((btn,i)=>btn.onclick=()=>{
      buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));onPick(i);
    });
    return buttons;
  }
  function mixedItem(){
    if(profile)return models.set('mixed','mock')[0];
    // Retain the original mixed question banks alongside the new topic sets.
    for(let i=0;i<10;i++){
      const q=randomQuestion();
      if(!q.text||q.image||!Array.isArray(q.choices))continue;
      const choices=[...new Set(q.choices.map(String))],answer=String(q.answer);
      if(choices.length!==4||!choices.includes(answer))continue;
      if(q.text.includes('first is on 10 March'))return models.question('sel_time','calendar',21);
      return {id:q._topic,text:q.text,answer,choices,hint:q.tip,reason:q.explanation||q.why||q.tip};
    }
    return models.set('mixed','mock')[0];
  }
  let current=null;
  function practice(){
    let at=0,score=0,items=mixed?[]:models.set(topic,'practice');
    if(topic==='sel_time'){
      const example=models.question(topic,'calendar',21);
      const index=items.findIndex(q=>q.text===example.text);
      if(index>0)items[index]=items[0];
      items[0]=example;
    }
    function show(){
      reset();
      let picked=-1;
      const q=current=mixed?mixedItem():items[at];
      panel.innerHTML=`<div class="mr-row"><b>${icon(mixed?'mix':'practice')}${mixed?'Random question':'Question '+(at+1)+' of 20'}</b>
        <span class="mr-badge">${mixed?esc(label(q)):score+' correct'}</span>${button('saveQ',icon('mark'))}</div>
        ${mixed?'':progress(at,20)}${prompt(q)}${choices(q)}
        <div class="mr-hint" hidden></div><div class="mr-feedback" role="status"></div>
        ${actions(button('hint',icon('hint')+' Show hint'),button('check','Check answer','gold'),button('next',!mixed&&at===19?'Finish':'Next'))}
        <div class="mr-explain"></div>`;
      if(mixed)extra.innerHTML=`<div class="mr-explore"><strong>${icon('book')} ${esc(label(q))}</strong>
        <a href="${url(q.id,'explore')}">Explore</a>
        <a href="${url(q.id,'learn')}">Learn</a><a class="navy" href="${url(q.id,'practice')}">Practice</a><a href="${url(q.id,'mock')}">Test</a></div>`;
      bookmark(q);
      const check=find('#check'),next=find('#next'),feedback=find('.mr-feedback'),hint=find('#hint'),note=find('.mr-hint');
      next.disabled=!mixed;
      note.textContent=q.method?instructions(q)[0][0]:q.hint||'Identify the known amounts and the missing value.';
      hint.setAttribute('aria-expanded','false');
      hint.onclick=()=>{
        note.hidden=!note.hidden;hint.innerHTML=icon('hint')+(note.hidden?' Show hint':' Hide hint');
        hint.setAttribute('aria-expanded',String(!note.hidden));
      };
      const buttons=bindChoices(i=>{picked=i;feedback.textContent=''});
      check.onclick=()=>{
        if(picked===-1){feedback.textContent='Choose an answer first.';return}
        const ok=q.choices[picked]===q.answer;
        if(ok)score++;
        if(!mixed)find('.mr-badge').textContent=score+' correct';
        buttons.forEach((el,i)=>{
          el.disabled=true;
          if(q.choices[i]===q.answer)el.classList.add('right');
          else if(picked===i)el.classList.add('wrong');
        });
        feedback.textContent=ok?'Correct!':'The correct answer is '+q.answer+'.';
        feedback.classList.add(ok?'right':'wrong');
        check.disabled=true;next.disabled=false;hint.hidden=true;note.hidden=true;
        const box=find('.mr-explain');
        if(q.method){
          box.innerHTML=`<div class="mr-row"><b>How it works</b>${listenButton()}</div>${teaching(q)}`;
          bindSteps(q,box);
          if(!ok){
            box.scrollIntoView({block:box.offsetHeight>innerHeight?'start':'nearest'});
            speak(q,box);
          }
        }else box.textContent=q.reason||'';
        if(!ok&&!q.method)feedback.scrollIntoView({block:'nearest'});
      };
      next.onclick=()=>{
        if(!mixed&&++at===20){
          reset();
          panel.innerHTML=`<h3>Practice complete</h3><p>${score} of 20 correct</p>`+
            actions(button('again','Practise again'),`<a class="gold" href="${url(topic,'mock')}">Take a test →</a>`);
          find('#again').onclick=practice;
        }else show();
      };
    }
    show();
  }
  function test(){
    const count=mixed&&!profile?35:20,minutes=mixed&&!profile?40:20;
    let at=0,items,picks,deadline,interval,active=false;
    function intro(){
      reset();
      panel.innerHTML=`<h3>${esc(lessonName(topic))} test</h3><p>${count} questions. Check or change any answer before you submit. You can review every solution afterwards.</p>
        <label class="mr-timed"><input type="checkbox" checked> Use a ${minutes}-minute timer</label>
        ${button('startMock','Start test →','navy')}`;
      find('#startMock').onclick=()=>{
        items=models.set(topic,'mock');picks=items.map(()=>-1);at=0;active=true;
        deadline=find('.mr-timed input').checked?Date.now()+minutes*60000:null;
        find('.mr-saved').disabled=true;
        if(deadline)interval=setInterval(tick,250);
        show();
      };
    }
    function tick(){
      if(!active||!deadline)return;
      const seconds=Math.ceil((deadline-Date.now())/1000);
      if(seconds<=0){finish(true);return}
      find('#mockTimer').textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    }
    function show(){
      reset();
      const q=items[at];
      panel.innerHTML=`<div class="mr-row"><b>Question ${at+1} of ${count}</b><span>${esc(label(q))}</span><time id="mockTimer">${deadline?'':'Untimed'}</time></div>${prompt(q)}${choices(q,picks[at])}`+
        actions(button('prev','Back'),button('submit','Submit test','gold'),button('next','Next','navy'))+
        `<div class="mr-jump">${items.map((_,i)=>`<button class="${picks[i]===-1?'':'done'}" ${i===at?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><div class="mr-confirm"></div>`;
      bindChoices(i=>{picks[at]=i;all('.mr-jump button')[at].classList.add('done');find('.mr-confirm').replaceChildren()});
      all('.mr-jump button').forEach((el,i)=>el.onclick=()=>{at=i;show()});
      find('#prev').disabled=at===0;find('#prev').onclick=()=>{at--;show()};
      find('#next').disabled=at===count-1;find('#next').onclick=()=>{at++;show()};
      find('#submit').onclick=()=>{
        const blank=picks.filter(v=>v<0).length;
        find('.mr-confirm').innerHTML=`<p>${blank?blank+' unanswered. ':''}Submit your answers now?</p>${button('cancel','Keep working')} ${button('finish','Finish now','navy')}`;
        find('#cancel').onclick=()=>find('.mr-confirm').replaceChildren();
        find('#finish').onclick=()=>finish(false);
        find('#finish').focus();
      };
      tick();
    }
    function finish(expired){
      if(!active)return;
      active=false;clearInterval(interval);reset();find('.mr-saved').disabled=false;
      const correct=(q,i)=>q.choices[picks[i]]===q.answer;
      const score=items.filter(correct).length;
      try{localStorage.setItem(oc?'acorn-oc-maths-last':naplan?'acorn-naplan-'+year+'-last':'skillup-selective-math-last',JSON.stringify({score,total:count,pct:Math.round(score/count*100),date:new Date().toISOString(),topic}))}catch{}
      panel.innerHTML=`<div class="mr-row"><b>${expired?'Time’s up · ':''}${score} of ${count} correct</b>${button('retryMock','Another test','navy')}</div>
        ${items.map((q,i)=>`<details class="mr-review"><summary>${i+1}. ${correct(q,i)?'Correct':picks[i]<0?'Unanswered':'Incorrect'} · ${esc(label(q))}</summary>
        <div class="mr-row"><b>Your answer &nbsp; ${esc(q.choices[picks[i]]??'—')}</b>${listenButton()}</div>
        ${teaching(q)}</details>`).join('')}`;
      all('.mr-review',panel).forEach((host,i)=>bindSteps(items[i],host));
      find('#retryMock').onclick=intro;
    }
    window.addEventListener('beforeunload',e=>{if(active){e.preventDefault();e.returnValue=''}});
    window.addEventListener('pageshow',tick);
    intro();
  }
  if(mode==='explore'){
    try{
      const [module,exam]=await Promise.all([import('./explore-maths.js?v=3'),import('./exam-explore.js?v=1')]);
      const play=(host,tracks,files,activate,reset)=>playing?.host===host?silence():
        speak(null,host,0,false,tracks,files,activate,reset);
      const explain=(q,host)=>{
        host.innerHTML=`<summary>Show me how</summary>
          <div class="mr-row"><b>Step by step</b>${listenButton()}</div>${teaching(q,false)}`;
        bindSteps(q,host);
      };
      module.mount({topic,title,panel,models,esc,picture,listenButton,play,explain,learn:url(topic,'learn')});
      const course=oc?'oc':naplan?'n'+year:'sel';
      const stopHost=host=>{if(playing?.host===host)silence();};
      exam.enhance({panel,course,topic,models,voice,esc,picture,listenButton,teaching,bindSteps,play,stopHost});
    }catch(error){
      console.error(error);
      panel.innerHTML='Explore could not load. <a href="">Reload this page</a>';
    }
  }else if(mode==='learn')lesson();else if(mode==='practice')practice();else test();
};
