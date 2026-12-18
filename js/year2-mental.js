// One topic per page. Questions retain their original clip IDs when filtered or shuffled.
(() => {
  const params=new URLSearchParams(location.search);
  const lesson=Number(params.get('lesson'));
  const year=params.get('year');
  const upper=!!window.MathsGuide;
  const extension=year==='4'?window.Year4Extra:window.Year2Extra;
  const extraSet=upper && window.extraMaths?.(year).find(t=>t.i===lesson && t.op===params.get('op'));
  if(extraSet && !extension){
    const hero=document.querySelector('.early-hero');
    hero.querySelector('h1').textContent=extraSet.topic[0];
    hero.querySelector('p').textContent='This lesson could not load. Please try again.';
    hero.querySelector('.action').textContent='Reload lesson';
    hero.querySelector('.action').href=extraSet.href;
    document.querySelector('.early-work')?.remove();
    return;
  }
  const guide=extraSet?extension.guide(extraSet):upper?window.MathsGuide?.(year,lesson,params.get('op')):null;
  const canExplore=!!guide?.explore;
  const arithmetic=!upper && lesson===1;
  const subtract=arithmetic && params.get('op')==='subtract';
  const groups=upper?guide?.groups:arithmetic?window.MentalMaths:window.OrchardData?.[lesson];
  const hero=document.querySelector('.early-hero');
  if (!hero || !groups || (!upper && !arithmetic && !window.orchardFigure)) return;
  const title=upper?guide.title:arithmetic?(subtract?'Subtraction':'Addition'):hero.querySelector('h1').textContent;
  function narration(base,extra){
    if(!base||!extra)return null;
    const ids={...base.ids};
    for(const [key,clips] of Object.entries(extra.ids))ids[key]=clips.map(i=>i+base.tracks.length);
    return {ids,files:[...base.files,...extra.files],tracks:[...base.tracks,...extra.tracks.map(([f,s,l])=>[f+base.files.length,s,l])]};
  }
  const coursePlayer=upper?({K:window.KPictures,1:window.YearOne,2:window.YearTwo,3:window.YearThree,4:window.YearFour,5:window.YearFive})[year]:null;
  const bank=({K:window.SproutsVoice,1:window.BranchesVoice,2:window.GroveVoice,3:window.CanopyVoice,4:window.RidgeVoice,5:window.SummitVoice})[year];
  const shared=()=>narration(narration(window.GuideVoice,window.SpiralVoice),window.PilotVoice);
  const voice=upper?(year==='5'&&lesson===1&&params.get('op')==='divide'?narration(shared(),bank):bank||shared()):
    arithmetic?window.MentalVoice:window.OrchardVoice;
  const feedback=(window.MentalVoice?.feedback||[]).map(shared=>({shared}));
  document.title=title+' · '+(year==='K'?'Kindergarten':'Year '+year)+' Maths | Acorn & Shine';
  const section=document.createElement('section');
  section.className='yp-lesson mental'+(upper?' upper':'');
  section.dataset.year=year;
  section.setAttribute('aria-label','Year '+year+' Maths');
  section.innerHTML=`
    <div class="yp-top">
      <div></div>
      <div class="yp-modes" role="group" aria-label="Activity">
        ${canExplore?'<button data-mode="explore">Explore</button>':''}
        <button data-mode="learn">Learn</button>
        <button data-mode="practice">Practice</button>
        <button data-mode="test">Test</button>
      </div>
    </div>
    <div class="yp-book" id="activity"><div class="yp-scene">
      <div class="mm-tools">
        <h1 class="mm-topic"></h1>
        <a href="index.html" class="mm-logo"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a>
        <button class="yp-listen" aria-label="Listen to Masrur"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg><span>Listen</span></button>
      </div>
      <div class="mm-status"><span class="yp-stage" tabindex="-1"></span><div class="yp-progress"><div></div></div><span class="mm-timer"></span></div>
      <div class="mm-main"></div>
      <div class="yp-audio-note" role="status"></div>
    </div></div>
    <nav class="yp-links" aria-label="Lesson links"></nav>`;
  const find=s=>section.querySelector(s);
  find('.mm-topic').textContent=(arithmetic?(subtract?'− ':'+ '):'')+title;
  const crumb=hero.querySelector('.crumb');
  crumb.insertAdjacentHTML('afterbegin','<a href="index.html">Home</a> / ');
  find('.yp-top > div').append(crumb);
  const currentUrl=new URL(location.href);
  currentUrl.searchParams.delete('pictures');
  currentUrl.searchParams.delete('mode');
  currentUrl.searchParams.delete('example');
  currentUrl.searchParams.delete('question');
  currentUrl.hash='';
  if(extraSet)section.classList.add('y2-extra');
  if(!extraSet&&(year==='K'||year==='1'||year==='2')){
    const extra=document.createElement('a');
    if(year==='K'){
      const start=params.get('op')==='subtract'?31:params.get('op')==='share'?34:[1,23,29,35,40,43][lesson];
      extra.href=start===1?'kindergarten-number-one.html':'kindergarten-maths.html?lesson='+start;
      extra.textContent='Picture lessons';
    }else{
      extra.href=currentUrl.href+(upper?'&pictures=1':'');
      extra.textContent=upper?'Picture lessons':'Worked examples';
    }
    if(!upper||!['multiply','divide','patterns','stories'].includes(params.get('op'))){
      find('.yp-modes').before(extra);
      extra.className='sg-extra';
    }
  }
  const links=document.querySelector('.early-next');
  const next=links.lastElementChild;
  if(upper){
    if(year==='2' && params.get('op')==='stories' && window.year2Extra)guide.next=window.year2Extra[0];
    if(year==='4' && lesson===7 && !extraSet && window.year4Extra)guide.next=window.year4Extra[0];
    next.href=guide.next.href;
    next.textContent='Next · '+guide.next.topic[0]+' →';
  }else if(lesson===0 || (arithmetic && !subtract)){
    next.href='early-topic.html?year=2&subject=maths&lesson=1&op='+(arithmetic?'subtract':'add');
    next.textContent='Next · '+(arithmetic?'Subtraction':'Addition')+' →';
  }
  find('.yp-links').append(links.firstElementChild,next);
  const header=document.querySelector('#lesson header');
  const signIn=header.querySelector('a[href="sign-in.html"]');
  if(signIn)find('.yp-links').append(signIn);
  header.remove();
  const listen=find('.yp-listen'), status=find('.yp-stage'), main=find('.mm-main');
  const label=find('.yp-audio-note');
  const shuffle=list=>{
    const a=[...list];
    for(let i=a.length-1;i;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  const all=groups.flat();
  const record=(q)=>{
    const n=q.answer;
    const others=q.choices?[]:[...new Set([n+1,n-1,n-10,n+10,n-2,n+2].filter(v=>v>=0&&v<=1000))];
    return {q,id:all.indexOf(q),choices:shuffle(q.choices||[n,...shuffle(others).slice(0,2)]),picked:null,help:false};
  };
  const lessons=arithmetic?groups.slice(subtract?6:0,subtract?12:6):groups;
  const requested=Number(params.get('example'))-1;
  const unit={
    learn:lessons.map(g=>record(g[0])),
    practice:lessons.flatMap(g=>g.slice(1).map(record)),
    index:{learn:lessons[requested]?requested:0,practice:0}
  };
  const question=Number(params.get('question'));
  if(params.get('mode')==='practice'&&Number.isInteger(question)&&question>=1&&question<=unit.practice.length){
    unit.index.practice=question-1;
  }
  let mode=['practice','test'].includes(params.get('mode'))?params.get('mode'):'learn';
  if(canExplore && (params.get('mode')==='explore' ||
    (!params.has('mode') && !params.has('example') && !params.has('question'))))mode='explore';
  const starter=params.get('mode')==='check'?
    coursePlayer?.startingCheck():null;
  if(starter)mode='check';
  let startAt=0;
  let test=[],at=0,running=false,review=false,deadline=0,timer,timed=false;
  let queue=[],auto=false,muted=false,context,source,version=0;
  const cache=new Map();

  // A clip can be a fixed lesson recording, shared encouragement, or one
  // spoken calculation from the column diagram. Load only the files in use.
  const clipBank=key=>key.startsWith('ga:')?window.GroupVoice:window.CarryVoice;
  function loadClip(id){
    const bank=id.audioKey!==undefined?clipBank(id.audioKey):id.shared!==undefined?window.MentalVoice:voice;
    const index=id.audioKey!==undefined?bank.ids[id.audioKey]:id.shared??id;
    const [file,start,length]=id.external||bank.tracks[index];
    const src=id.external?'assets/guide-voice/'+file:(upper&&bank!==window.MentalVoice?'assets/guide-voice/':'assets/year2-voice/')+bank.files[file];
    if(!cache.has(src)){
      if(cache.size>=12)cache.delete(cache.keys().next().value);
      cache.set(src,fetch(src)
        .then(r=>{if(!r.ok)throw Error('Audio');return r.arrayBuffer();})
        .then(b=>context.decodeAudioData(b))
        .catch(e=>{cache.delete(src);throw e;}));
    }
    return cache.get(src).then(buffer=>({buffer,start,length}));
  }
  let finishStep,showWords=false;
  function readAlong(on){
    const work=find('.visual-work');
    if(!work)return;
    work.classList.toggle('with-words',on);
    const toggle=find('.step-words');
    toggle.setAttribute('aria-pressed',String(on));
    toggle.textContent=on?'Hide words':'Show words';
  }
  let resetExplore;
  function stop(){
    version++;
    resetExplore?.();
    resetExplore=null;
    finishStep?.();
    finishStep=null;
    if(source){source.stop();source=null;}
    listen.querySelector('span').textContent='Listen';
    listen.setAttribute('aria-label','Listen to Masrur');
    section.querySelectorAll('.speaking').forEach(el=>el.classList.remove('speaking'));
  }
  async function play(ids,reading){
    if(!ids.length || ids.some(id=>id==null))return;
    if(!voice){label.textContent='Reload this page to hear Masrur.';return;}
    stop();
    resetExplore=reading?.start();
    const token=version;
    label.textContent='';
    listen.querySelector('span').textContent='Stop';
    listen.setAttribute('aria-label','Stop narration');
    try {
      context??=new (window.AudioContext||window.webkitAudioContext)();
      await context.resume();
      if(token!==version)return;
      const sequence=ids.flatMap(id=>id.cues||[id]);
      if(sequence.some(id=>id.stage)){
        const rows=find('.ca-work .mm-steps');
        const count=rows.querySelectorAll('.mm-row:not([hidden])').length;
        if(!sequence[0].stage)rows.reveal(count,0,{focus:-1,worked:0,written:0,moved:0});
        finishStep=()=>rows.reveal(count,count);
      }
      for(const [i,id] of sequence.entries()){
        if(token!==version)return;
        const clip=loadClip(id);
        // Warm the next few phrases while the current one plays.
        for(const next of sequence.slice(i+1,i+4))loadClip(next).catch(()=>{});
        const {buffer,start,length}=await clip;
        if(token!==version)return;
        const row=id.stage?find('.ca-work .mm-steps').children[id.stage-1]:
          typeof id==='number'?find('[data-clip="'+id+'"]'):null;
        if(row?.classList.contains('mm-row') && row.parentNode.reveal){
          const rows=row.parentNode;
          const step=[...rows.children].indexOf(row)+1;
          const count=Math.max(step,rows.querySelectorAll('.mm-row:not([hidden])').length);
          rows.reveal(count,step,id.stage?id:null);
          if(id.stage)finishStep=()=>rows.reveal(count,step);
        }
        const startsAt=context.currentTime+(id.audioKey!==undefined ? .025 : .12);
        reading?.activate(i,context,startsAt);
        row?.classList.add('speaking');
        source=context.createBufferSource();
        source.buffer=buffer;
        source.connect(context.destination);
        await new Promise(resolve=>{
          source.onended=resolve;
          source.start(startsAt,start/1000,length/1000);
        });
        if(token!==version)return;
        row?.classList.remove('speaking');
        source=null;
      }
      if(token===version)stop();
    }catch{
      if(token===version){stop();readAlong(true);label.textContent='Audio could not load. Tap Listen to try again.';}
    }
  }
  listen.onclick=()=>{
    if(listen.textContent.trim()==='Stop'){auto=false;muted=true;stop();}
    else{auto=true;muted=false;play(queue);}
  };
  // A strip contains ten equal cells. Loose counters show individual ones.
  function blocks(n,trade=false){
    const tens=Math.floor(n/10)-(trade?1:0),ones=n-10*tens;
    const pieces=(count,cls)=>('<i class="'+cls+'"></i>').repeat(count);
    return '<div class="mm-number"><div class="mm-blocks" aria-hidden="true">'+
      pieces(tens,'mm-ten')+'<div class="mm-ones">'+pieces(ones,'mm-one')+'</div></div>'+
      '<div class="mm-value">'+(tens?n+' = <em>'+tens*10+'</em> + <strong>'+ones+'</strong>':n)+'</div></div>';
  }
  function diagram(q,solve){
    const {a,b,sign,name,path}=q;
    if(name==='missing'){
      return '<div class="mm-parts"><b>'+a+' altogether</b><div><span style="flex:'+q.answer+'">'+(solve?q.answer:'?')+'</span><span style="flex:'+b+'">'+b+'</span></div></div>';
    }
    if(solve && path){
      // An open number line uses labelled, schematic jumps. Smaller numbers go on the left.
      const values=[...path].sort((x,y)=>x-y);
      const pos=n=>[65,320,575][values.indexOf(n)];
      const arc=(from,to,i)=>{
        const x=pos(from),end=pos(to),mid=(x+end)/2,d=Math.sign(to-from);
        const y=name==='nine'?(i?104:-20):50;
        const labelX=name==='nine'&&i ? mid-38 : mid;
        const diff=(d>0?'+':'−')+Math.abs(to-from);
        return '<g class="jump-'+i+'"><path d="M'+x+' 126 Q '+mid+' '+y+' '+end+' 126"/>'+
          '<path d="M'+(end-18*d)+' 129 L'+end+' 126 L'+(end-6*d)+' 109"/>'+
          '<text x="'+labelX+'" y="'+(name==='nine'?(i?100:38):74)+'">'+diff+'</text></g>';
      };
      return '<svg class="mm-line" viewBox="0 0 640 184" role="img" aria-label="Jumps from '+path.join(' to ')+'">'+
        '<path class="mm-base" d="M30 138H610"/>'+arc(path[0],path[1],0)+arc(path[1],path[2],1)+
        values.map(n=>'<circle cx="'+pos(n)+'" cy="138" r="6"/><text x="'+pos(n)+'" y="176">'+n+'</text>').join('')+'</svg>';
    }
    if(solve && name==='double'){
      return '<div class="mm-pair">'+blocks(a)+'<b>+</b>'+blocks(a)+'<b>+ 1</b></div>';
    }
    return '<div class="mm-pair">'+blocks(a,solve&&name==='exchange')+'<b>'+sign+'</b>'+blocks(b)+'</div>';
  }
  function model(q,worked){
    if(upper)return worked?q.solved:q.visual;
    if(q.visual)return window.orchardFigure(q.visual,worked);
    if(!worked || (!q.path && q.name!=='double' && q.name!=='parts' && q.name!=='take'))return diagram(q,worked);
    const path=q.path;
    const values=path?[path[0],path[1]-path[0],path[2]-path[1]]:
      q.name==='double'?[q.a,q.a,1]:[q.a-q.a%10,(q.name==='parts'?1:-1)*(q.b-q.b%10),q.a%10+(q.name==='parts'?1:-1)*(q.b%10)];
    return '<div class="mm-tiles">'+values.map((v,i)=>
      (i?(v<0?'−':'+'):'')+'<b class="'+(i===0||(i===1&&q.name==='double')?'mint':'gold')+'">'+Math.abs(v)+'</b>'
    ).join('')+'</div>';
  }
  function showQuestion(item,worked){
    const q=item.q;
    const grouping=worked&&q.grouping&&window.GroupArithmetic?.create(q);
    const column=grouping||q.column&&window.ColumnArithmetic?.create(q);
    const clips=(upper?voice?.ids[q.narration]:arithmetic?voice?.ids[item.id]:voice?.ids[lesson][item.id])||[];
    const bank=window.CarryVoice;
    const guided=column && bank && column.speech.every(group=>group.every(cue=>clipBank(cue.audioKey)?.ids[cue.audioKey]!==undefined));
    const prompt=guided&&q.key===q.narration&&bank.ids[column.promptKey]!==undefined?
      {audioKey:column.promptKey}:clips[0];
    const tracks=guided?[prompt,...column.speech.map(cues=>({cues}))]:clips;
    queue=worked?[...tracks]:tracks.slice(0,1);
    const sum=upper?q.prompt:q.visual?q.prompt+(worked?' <strong>'+q.answer+'</strong>':''):
      q.question.replace(/[?□]/,worked?'<strong>'+q.answer+'</strong>':'?');
    main.innerHTML='<div class="mm-showcase">'+
      (worked?'<h2>'+(grouping?.title||q.title)+'</h2>':'')+
      '<div class="mm-figure">'+(column?column.render(worked&&mode!=='learn'?3:0):model(q,worked))+'</div>'+
      (q.story?'<div class="mm-story">'+q.story+'</div>':'')+
      '<div class="'+(q.visual?'mm-prompt':'mm-sum')+'">'+sum+'</div></div>';
    if(column){
      find('.mm-showcase').classList.add('ca-lesson');
      if(grouping)find('.mm-showcase').classList.add('ga-lesson');
      else if(q.key!=='zLibrary')find('.mm-prompt').hidden=true;
    }
    // Keep the child's count when a step appears or a voice clip replays.
    const counted=new Set();
    function touchCounters(stepIndex=worked&&mode!=='learn'?3:0,figure=find('.mm-figure')){
      if(coursePlayer?.mount){
        coursePlayer.mount(figure,q,stepIndex,review?'review':mode);
        return;
      }
      if(year==='K'){
        if(mode==='test'&&!review)return;
        figure.querySelectorAll('.covered').forEach(cover=>{
          if(mode==='check'){cover.disabled=true;return;}
          cover.onclick=()=>{
            const lifted=document.createElement('span');
            lifted.className='kp-card start';
            lifted.append(figure.querySelector('img').cloneNode());
            cover.replaceWith(lifted);
            figure.querySelector('.covered')?.focus({preventScroll:true});
          };
        });
        if(q.activity){
          const {label,frames,toggle}=q.activity;
          let pos=Math.max(0,frames.indexOf(q.frames[stepIndex]));
          const body=document.createElement('div');
          body.className='kp-deal';
          body.append(...figure.childNodes);
          figure.append(body);
          const action=button(figure,!toggle&&pos===frames.length-1?'Start again':label,'kp-action',()=>{
            pos=(pos+1)%frames.length;
            body.innerHTML=frames[pos];
            if(toggle)bindCounterButtons(figure);
            action.textContent=!toggle&&pos===frames.length-1?'Start again':label;
          });
        }
        if(!['kCount','kMove','kJoin','kTen','kRows','kSort','kMeasure','kVote','kLead','kDifference','kCompare','kFewer'].includes(q.key))return;
        bindCounterButtons(figure);
        function bindCounterButtons(figure){
          figure.querySelectorAll('.kp-card:has(img),.kp-card:has(svg),.kp-match .kp-card,.kp-blocks span').forEach((el,i)=>{
            if(el.closest('.kp-pair')&&!el.closest('.kp-match'))return;
            el.tabIndex=0;
            el.setAttribute('role','button');
            el.setAttribute('aria-label',(el.querySelector('img')?.alt||el.querySelector('svg')?.getAttribute('aria-label')||'Counter')+' '+(i+1));
            const update=()=>el.setAttribute('aria-pressed',String(counted.has(i)));
            el.onclick=()=>{if(counted.has(i))counted.delete(i);else counted.add(i);update();};
            el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}};
            update();
          });
        }
        return;
      }
      if(!upper||!['count','join','share','take'].includes(q.key))return;
      const pictures=find('.sg-pictures');
      if(!pictures)return;
      pictures.setAttribute('role','group');
      pictures.setAttribute('aria-label','Tap the pictures as you count');
      [...pictures.children].forEach((el,i)=>{
        if(el.classList.contains('removed'))return;
        el.setAttribute('role','button');
        el.setAttribute('aria-label','Picture '+(i+1));
        el.tabIndex=0;
        const refresh=()=>el.setAttribute('aria-pressed',String(counted.has(i)));
        refresh();
        el.onclick=()=>{
          if(counted.has(i))counted.delete(i);
          else counted.add(i);
          refresh();
        };
        el.onkeydown=e=>{
          if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}
        };
      });
    }
    if(!column)touchCounters();
    if(year==='K'&&mode==='test'&&!review){
      main.querySelectorAll('.covered').forEach(el=>el.disabled=true);
    }
    if(worked){
      if(upper&&(grouping||q.narration!==q.key||q.focus===q.prompt)){
        find('.mm-prompt').dataset.clip=clips[0];
      }else if(upper){
        const focus=line('mg-focus',q.focus);
        focus.dataset.clip=clips[0];
      }
      const rows=document.createElement('div');
      rows.className='mm-steps';
      q.steps.forEach(({label,sum},i)=>{
        const row=button(rows,'','mm-row',()=>{
          if(column)stop();
          if(column || upper && mode==='learn')reveal(Math.max(i+1,rows.querySelectorAll('.mm-row:not([hidden])').length),i+1);
          if(tracks[i+1]!=null)play([tracks[i+1]]);
        });
        row.dataset.clip=clips[i+1];
        row.innerHTML='<span>'+(i+1)+'</span>'+(column?'<b>'+column.steps[i]+'</b>':'<span>'+label+'</span><b>'+sum+'</b>');
        const description=guided?column.speech[i].map(({audioKey})=>{
          const clips=clipBank(audioKey);
          return clips.text[clips.ids[audioKey]];
        }).join(' '):
          label+'. '+(column?Array.from(row.lastElementChild.children,v=>v.textContent).join('. '):row.lastElementChild.textContent);
        row.setAttribute('aria-label',(extraSet?'Show step ':'Listen to step ')+(i+1)+'. '+description);
      });
      if(column){
        const work=document.createElement('div');
        work.className='ca-work';
        const figure=find('.mm-figure');
        figure.before(work);
        work.append(figure,rows);
        rows.reveal=reveal;
        // Keep the hands-on exchange activity available behind a separate control.
        if(q.activity||grouping&&(year==='K'||coursePlayer?.mount)){
          const extra=document.createElement('details');
          extra.className='ca-extra';
          extra.innerHTML='<summary>'+(grouping?'Try the model':year==='2'?'Explore blocks':'Explore exchanges')+'</summary><div>'+(q.activity?.frames[0]||q.visual)+'</div>';
          touchCounters(0,extra.lastElementChild);
          if(!q.activity&&!extra.querySelector('button,[role=button]'))extra.hidden=true;
          main.append(extra);
        }
      }else if(q.steps.every((step,i)=>step.sum!=null && String(step.sum).trim() &&
          Number.isInteger(tracks[i+1]) && voice?.tracks[tracks[i+1]])){
        const figure=find('.mm-figure');
        const work=document.createElement('div');
        work.className='visual-work';
        if(q.key==='yClock')work.classList.add('clock-work');
        figure.before(work);
        work.append(figure,rows);
        const toggle=button(main,'Show words','step-words',()=>{
          showWords=!work.classList.contains('with-words');
          readAlong(showWords);
        });
        toggle.setAttribute('aria-label','Show explanation words');
        readAlong(showWords);
      }else main.append(rows);
      function reveal(count,active=count,cue=null){
        rows.querySelectorAll('.mm-row').forEach((r,j)=>r.hidden=j>=count);
        const show=find('.mg-reveal');
        if(show){
          show.hidden=count===q.steps.length;
          const words=find('.step-words');
          if(words)words.hidden=!count;
          show.textContent='Show step '+(count+1)+' →';
        }
        if(column){
          const figure=find('.mm-figure');
          const frame=String(cue?.frame??('step'+active));
          if(!grouping||figure.dataset.frame!==frame){
            figure.innerHTML=column.render(active,cue);
            figure.dataset.frame=frame;
          }
          rows.querySelectorAll('.mm-row').forEach((r,j)=>{
            const current=j+1===active;
            r.classList.toggle('ca-current',current);
            r.classList.toggle('ca-waiting',!!cue&&j+1>active);
            r.querySelectorAll('b span').forEach((formula,k)=>{
              if(grouping){
                formula.dataset.full??=formula.textContent;
                formula.textContent=current&&cue?.line===k?grouping.partial(cue):formula.dataset.full;
              }
              formula.classList.toggle('ca-reading',current&&cue?.line===k);
              formula.classList.toggle('ca-later',!!cue&&current&&k>Math.max(0,cue.line));
            });
          });
          return;
        }
        find('.mm-figure').innerHTML=q.frames?q.frames[active]:count===q.steps.length?q.solved:q.visual;
        touchCounters(count);
      }
      if(upper&&mode==='learn'){
        const toggle=button(main,'Show step 1 →','mg-reveal',()=>{
          if(column)stop();
          const n=rows.querySelectorAll('.mm-row:not([hidden])').length+1;
          reveal(n);
          if(auto)play([tracks[n]]);
          if(n===q.steps.length)rows.lastElementChild.focus({preventScroll:true});
        });
        toggle.dataset.method=q.key;
        rows.reveal=reveal;
        reveal(0);
      }
      if(extraSet && mode==='learn')extension.activity(main,q);
      if(year==='1'&&mode==='learn'&&['yMake','yNear','yDouble','yDistance','yBack','yPlus','yMinus'].includes(q.key)){
        const figure=find('.mm-figure');
        const toggle=button(main,'Hide picture','yf-mental',()=>{
          figure.hidden=!figure.hidden;
          toggle.textContent=figure.hidden?'Show picture':'Hide picture';
        });
      }
      if(q.path || ['double','parts','take'].includes(q.name)){
        const figure=find('.mm-figure');
        const toggle=button(main,q.path?'Show number line':'Show blocks','mm-toggle',()=>{
          const alt=toggle.getAttribute('aria-pressed')!=='true';
          figure.innerHTML=alt?diagram(q,true):model(q,true);
          toggle.setAttribute('aria-pressed',String(alt));
          toggle.textContent=alt?'Show numbers':q.path?'Show number line':'Show blocks';
        });
        toggle.setAttribute('aria-pressed','false');
      }
    }
  }
  function button(parent,text,cls,fn){
    const b=document.createElement('button');
    b.type='button'; b.textContent=text; b.className=cls; b.onclick=fn;
    if(['K','1'].includes(year)&&parent.classList.contains('yp-options')){
      const symbol=(year==='K'?window.KPictures:window.YearOne).iconFor(String(text));
      if(symbol)b.insertAdjacentHTML('afterbegin','<span aria-hidden="true">'+symbol+'</span>');
    }
    parent.append(b);
    return b;
  }
  function line(cls,text=''){
    const el=document.createElement('div');el.className=cls;el.textContent=text;main.append(el);return el;
  }
  function stage(text,n,total){
    status.textContent=text;
    find('.yp-progress div').style.width=100*n/total+'%';
  }
  function move(to,index){
    if(!upper && to!=='learn'){
      location.assign(currentUrl.href+'&mode='+to);
      return;
    }
    if(canExplore && mode!==to){
      const url=new URL(currentUrl);
      url.searchParams.set('mode',to);
      history.replaceState(history.state,'',url);
    }
    mode=to;
    if(index!==undefined){
      if(mode==='test')at=index;
      else unit.index[mode]=index;
    }
    render();
    status.focus({preventScroll:true});
    if(find('.yp-book').getBoundingClientRect().top<0)find('.yp-book').scrollIntoView({block:'start'});
  }
  function learn(unit){
    const i=unit.index.learn;
    stage('Example '+(i+1)+' of '+unit.learn.length,i+1,unit.learn.length);
    showQuestion(unit.learn[i],true);
    if(upper){
      const jump=document.createElement('select');
      jump.className='sg-jump';
      jump.setAttribute('aria-label','Choose an example');
      unit.learn.forEach(({q},j)=>jump.add(new Option((j+1)+' · '+(q.grouping&&window.GroupArithmetic?
        window.GroupArithmetic.titleFor(q):q.title),j)));
      if(year==='K'){
        const links={
          kNext:24,kBack:25,kBefore:23,kCompare:26,kFewer:27,kDifference:28,kJoin:i<4?29:30,kHidden:33,
          kTake:i<4?31:32,kGone:32,kShare:34,kRows:34,kLeft:34,kSolid:38,kSides:37,kPosition:39,kRoute:39,
          kSort:49,kTriple:42,kPattern:i<5?40:41,kMeasure:47,kLonger:43,kMass:45,kDay:48,kVote:50,kLead:50
        };
        const picture=lesson===0?[11,2,3,4,22,7,9,10,14,21][i]:links[unit.learn[i].q.key];
        find('.sg-extra').href=picture===1?'kindergarten-number-one.html':'kindergarten-maths.html?lesson='+picture;
      }
      jump.value=String(i);
      jump.onchange=()=>move('learn',Number(jump.value));
      find('.mm-status').append(jump);
    }
    const controls=line('yp-buttons');
    if(i)button(controls,'← Back','',()=>move('learn',i-1));
    button(controls,'Your turn','yp-help',()=>{
      const first=i*2;
      const r=unit.practice[first];
      move('practice',r.picked===r.q.answer?first+1:first);
    });
    if(i+1<unit.learn.length)button(controls,'Next example →','yp-next',()=>move('learn',i+1));
    else button(controls,'Practise all →','yp-next',()=>{
      if(unit.practice.every(r=>r.picked===r.q.answer))unit.practice=unit.practice.map(r=>record(r.q));
      move('practice',0);
    });
  }
  function practice(unit){
    const i=unit.index.practice,items=unit.practice;
    if(i===items.length){
      const independent=items.filter(r=>!r.help).length;
      stage('Practice complete',1,1);
      line('mm-sum','All '+items.length+' solved!');
      line('mm-story',independent+' on your own · '+(items.length-independent)+' with help');
      queue=[feedback[4]];
      const controls=line('yp-buttons');
      button(controls,'Try again','',()=>{
        unit.practice=items.map(r=>record(r.q));move('practice',0);
      });
      button(controls,'Take the test →','yp-next',()=>move('test'));
      return;
    }
    const item=items[i],solved=item.picked===item.q.answer;
    stage('Practice · '+(i+1)+' of '+items.length,i+1,items.length);
    showQuestion(item,item.help||solved);
    if(solved)queue=[feedback[item.help?3:0],...queue.slice(1)];
    else if(item.help)queue=[feedback[1],...queue,feedback[2]];
    if(solved||item.help){
      const note=line('yp-feedback',solved?(item.help?'You did it!':'Well done!'):'Follow the steps, then try again.');
      note.setAttribute('role','status');
    }
    const choices=line('yp-options');
    if(extraSet && item.choices.some(c=>c.length>16))choices.classList.add('gx-long');
    for(const choice of item.choices){
      const cls=choice===item.picked?(solved?'yp-right':'yp-retry'):'';
      const b=button(choices,choice,cls,()=>{
        item.picked=choice;
        if(choice!==item.q.answer)item.help=true;
        render(false);
        if(voice&&!muted)play(queue);
        (find('.mm-continue')||find('.yp-options button')).focus({preventScroll:true});
        if(find('.yp-book').getBoundingClientRect().top<0)find('.yp-book').scrollIntoView();
      });
      b.disabled=solved;
    }
    const controls=line('yp-buttons');
    if(i)button(controls,'← Back','',()=>move('practice',i-1));
    if(!solved){
      button(controls,item.help?(extraSet?'See example steps':'Hear the steps'):'Show me how','yp-help',()=>{
        if(extraSet && item.help){move('learn',Math.floor(i/2));return;}
        item.help=true;render(false);play(queue);
        if(find('.yp-book').getBoundingClientRect().top<0)find('.yp-book').scrollIntoView();
      });
      button(controls,'See example','',()=>move('learn',Math.floor(i/2)));
    }else{
      const next=items.findIndex((r,j)=>j>i&&r.picked!==r.q.answer);
      const first=items.findIndex(r=>r.picked!==r.q.answer);
      button(controls,first<0?'Finish →':'Next →','yp-next mm-continue',
        ()=>move('practice',next>=0?next:first>=0?first:items.length));
    }
  }
  function clock(){
    const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    find('.mm-timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
    if(!left&&running)finish();
  }
  function finish(){
    running=false;
    clearInterval(timer);
    review=true;
    move('test',0);
  }
  function inputSpec(answer){
    const match=answer.match(/^(\$?)(-?[0-9,]+(?:[./]\d+)?)(%|°|°C| cm[²³]?| km)?$/);
    return match&&{prefix:match[1],value:match[2].replaceAll(',',''),suffix:match[3]||''};
  }
  function correct(item){
    if(!item.typed)return item.picked===item.q.answer;
    if((item.q.decimal || item.q.key==='decimal'||['rDecimal','vReadDec','vToDec'].includes(item.q.key))&&item.picked?.includes('/'))return false;
    return window.checkMathsEntry(item.picked,inputSpec(item.q.answer).value);
  }
  function answerInput(item,spec){
    const entry=line('sg-entry');
    const input=document.createElement('input');
    input.type='text';
    input.autocomplete='off';
    input.setAttribute('aria-label','Your answer '+spec.suffix);
    input.inputMode=/[/-]/.test(spec.value)?'text':'decimal';
    input.placeholder=spec.value.includes('/')?'e.g. 2/3':'Your answer';
    input.maxLength=28;
    input.value=item.picked??'';
    item.typed=true;
    input.oninput=()=>{
      item.picked=input.value.trim()||null;
      const dot=find('.mm-dots').children[at];
      dot.classList.toggle('answered',item.picked!==null);
      dot.setAttribute('aria-label','Question '+(at+1)+(item.picked===null?' unanswered':' answered'));
    };
    input.onkeydown=e=>{
      if(e.key==='Enter'&&at+1<test.length){e.preventDefault();move('test',at+1);find('.sg-entry input')?.focus();}
    };
    entry.append(spec.prefix,input,spec.suffix);
  }
  function assess(){
    if(!running&&!review){
      const count=20;
      stage('Test',0,count);
      line('mm-sum',title);
      line('mm-story',count+' questions · Try a new set whenever you like.');
      const timing=line('sg-timer');
      const timerLabel=document.createElement('label');
      const checkbox=document.createElement('input');
      checkbox.type='checkbox';
      checkbox.checked=timed;
      checkbox.onchange=()=>timed=checkbox.checked;
      timerLabel.append(checkbox,' Use a 20-minute timer');
      timing.append(timerLabel);
      line('mm-story','Change any answer before you finish. Then explore the steps for each question.');
      button(line('yp-buttons'),'Start test','yp-next',()=>{
        test=guide.test().map(record);
        running=true;
        deadline=Date.now()+count*60000;
        if(timed)timer=setInterval(clock,1000);
        move('test',0);
      });
      return;
    }
    const item=test[at];
    stage((review?'Review':'Test')+' · '+(at+1)+' of '+test.length,at+1,test.length);
    showQuestion(item,review);
    if(review){
      const score=test.filter(correct).length;
      line('yp-feedback','Score '+score+' of '+test.length+' · Your answer was '+(item.picked??'blank')+' · Correct answer '+item.q.answer);
    }else{
      if(timed)clock();
      if(!running)return;
      const field=Number(year)>=3 && inputSpec(item.q.answer);
      if(field)answerInput(item,field);
      else {
      const choices=line('yp-options');
      if(extraSet && item.choices.some(c=>c.length>16))choices.classList.add('gx-long');
      item.choices.forEach(v=>{
        const b=button(choices,v,'',()=>{
          item.picked=v;
          for(const el of choices.children)el.setAttribute('aria-pressed',String(el===b));
          const dot=find('.mm-dots').children[at];
          dot.classList.add('answered');
          dot.setAttribute('aria-label','Question '+(at+1)+' answered');
        });
        b.setAttribute('aria-pressed',String(item.picked===v));
      });
      }
    }
    const dots=line('mm-dots');
    test.forEach((r,i)=>{
      const b=button(dots,i+1,r.picked!==null?'answered':'',()=>move('test',i));
      b.setAttribute('aria-label','Question '+(i+1)+(r.picked===null?' unanswered':' answered'));
      if(i===at)b.setAttribute('aria-current','step');
    });
    const controls=line('yp-buttons');
    if(at)button(controls,'← Back','',()=>move('test',at-1));
    if(at+1<test.length)button(controls,'Next →','yp-next',()=>move('test',at+1));
    if(review){
      button(controls,'New test','',()=>{review=false;move('test',0);});
    }else{
      button(controls,'Submit test','',()=>{
        const left=test.filter(r=>r.picked===null).length;
        if(!left)return finish();
        controls.replaceChildren();
        const prompt=line('yp-feedback',left+' unanswered. Finish anyway?');
        button(controls,'Keep going','',()=>render(false)).focus();
        button(controls,'Finish now','yp-next',finish);
        controls.before(prompt);
      });
    }
  }
  function checkStart(){
    find('.mm-topic').textContent='Where to start';
    if(startAt===starter.length){
      stage('All done',starter.length,starter.length);
      const missed=starter.find(item=>item.picked!==item.q.answer);
      line('mm-sum',missed?'Let’s try this together':'Ready for more!');
      const [topic,example,name]={
        K:[4,10,'Share nine apples'],1:[2,10,'Jump from 38 to 52'],
        2:[1,6,'Exchange ten ones'],3:[4,8,'Pack the seedlings'],4:[3,6,'Count the seats'],
        5:[6,6,'Explore the tank']
      }[year];
      const route=missed?.url||window.mathsPath(year)[topic].href+'&example='+example;
      const controls=line('yp-buttons');
      button(controls,missed?.q.title||name,'yp-next',()=>location.assign(route));
      button(controls,year==='K'?'Start counting':Number(year)>=3?'Place value':'Build numbers','',()=>location.assign(window.mathsPath(year)[0].href));
      return;
    }
    const item=starter[startAt];
    stage('Question '+(startAt+1)+' of '+starter.length,startAt+1,starter.length);
    showQuestion(item,false);
    const options=line('yp-options');
    for(const value of shuffle(item.q.choices)){
      button(options,value,'',()=>{
        item.picked=value;
        startAt++;
        render();
        status.focus({preventScroll:true});
      });
    }
  }
  // Load the topic sheet only when requested. A detached sheet must never
  // replace a lesson if the student changes tabs during the download.
  let checkQuestion;
  async function explore(){
    if(extraSet && extension.explore){extension.explore(main,guide,()=>move('learn',0));return;}
    const panel=document.createElement('div');
    panel.className='mr';
    panel.textContent='Loading Explore…';
    main.append(panel);
    try{
      const [sheet,extra]=await Promise.all([
        year==='3'?import('./year3-explore.js?v=1')
          :year==='4'?import('./year4-explore.js?v=1')
          :year==='5'?import('./year5-explore.js?v=1'):import('./year6-explore.js?v=2'),
        year==='3'?null:import('./upper-explore.js?v=1')
      ]);
      if(!panel.isConnected)return;
      sheet.show({panel,title,topic:guide.route,voice,learn:currentUrl.href+'&mode=learn',play,stop,
        question:key=>checkQuestion??=record(guide.explore(key)),
        onLearn:()=>move('learn')});
      extra?.enhance({panel,guide,year,voice,play,stop,content:sheet.content});
    }catch(error){
      console.error(error);
      panel.textContent='Explore could not load. Select Explore to retry or open Learn.';
    }
  }
  function render(speak=true){
    stop();
    main.replaceChildren();
    find('.sg-jump')?.remove();
    label.textContent='';
    queue=[];
    find('.mm-timer').textContent='';
    for(const b of section.querySelectorAll('[data-mode]')){
      b.setAttribute('aria-pressed',String(mode===b.dataset.mode));
      b.disabled=running&&b.dataset.mode!=='test';
    }
    if(starter&&mode!=='check')find('.mm-topic').textContent=title;
    if(canExplore)section.classList.toggle('exploring',mode==='explore');
    if(mode==='explore')explore();
    else if(mode==='check')checkStart();
    else if(mode==='learn')learn(unit);
    else if(mode==='practice')practice(unit);
    else assess();
    if(year==='K'&&find('.yp-options')&&[...find('.yp-options').children].every(b=>/^\d+$/.test(b.textContent)))
      find('.yp-options').classList.add('kp-numbers');
    const toggle=find('.mm-toggle');
    if(toggle)main.append(toggle);
    listen.hidden=!!extraSet||!queue.length||!voice;
    if(speak&&auto&&queue.length)play(queue);
  }
  for(const b of section.querySelectorAll('[data-mode]'))b.onclick=()=>move(b.dataset.mode);
  document.querySelector('.early-work').remove();
  links.remove();
  hero.replaceChildren(section);
  hero.classList.add('yp-host');
  render();
  window.addEventListener('km-song-open',stop);
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',()=>{if(running&&timed)clock();});
  if(location.hash==='#activity')find('.yp-book').scrollIntoView();
})();
