// Year 2 addition and subtraction. Examples and their two practice items share one model.
(() => {
  const groups=window.MentalMaths;
  const voice=window.MentalVoice;
  const hero=document.querySelector('.early-hero');
  if (!hero || !groups) return;
  const params=new URLSearchParams(location.search);
  const section=document.createElement('section');
  section.className='yp-lesson mental';
  section.setAttribute('aria-label','Year 2 mental maths');
  section.innerHTML=`
    <div class="yp-top">
      <div></div>
      <div class="yp-modes" role="group" aria-label="Activity">
        <button data-mode="learn">Learn</button>
        <button data-mode="practice">Practice</button>
        <button data-mode="test">Test</button>
      </div>
    </div>
    <div class="yp-book" id="activity"><div class="yp-scene">
      <div class="mm-tools">
        <div class="mm-switch" role="group" aria-label="Operation">
          <button data-op="0">+ Addition</button>
          <button data-op="1">− Subtraction</button>
        </div>
        <button class="yp-listen" aria-label="Listen to Masrur"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg><span>Listen</span></button>
      </div>
      <div class="mm-status"><span class="yp-stage" tabindex="-1"></span><div class="yp-progress"><div></div></div><span class="mm-timer"></span></div>
      <div class="mm-main"></div>
      <div class="yp-audio-note" role="status"></div>
    </div></div>
    <nav class="yp-links" aria-label="Lesson links"></nav>`;
  const find=s=>section.querySelector(s);
  find('.yp-top > div').append(hero.querySelector('.crumb'),hero.querySelector('h1'));
  const links=document.querySelector('.early-next');
  find('.yp-links').append(links.firstElementChild,links.lastElementChild);
  const home=document.querySelector('#lesson header a[href="practice.html"]');
  if(home) home.href='?year=2&subject=maths&lesson=1&mode=practice';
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
    const others=[...new Set([n+1,n-1,n-10,n+10,n-2,n+2].filter(v=>v>=0&&v<100))];
    return {q,id:all.indexOf(q),choices:shuffle([n,...shuffle(others).slice(0,2)]),picked:null,help:false};
  };
  const units=[0,1].map(op=>{
    const lessons=groups.slice(op*6,op*6+6);
    return {learn:lessons.map(g=>record(g[0])),practice:lessons.flatMap(g=>g.slice(1).map(record)),index:{learn:0,practice:0}};
  });
  let op=params.get('op')==='subtract'?1:0;
  let mode=['practice','test'].includes(params.get('mode'))?params.get('mode'):'learn';
  let test=[],at=0,running=false,review=false,deadline=0,timer;
  let queue=[],auto=false,muted=false,context,source,version=0;
  const cache=new Map();
  const feedback=voice?.feedback||[];
  function stop(){
    version++;
    if(source){source.stop();source=null;}
    listen.querySelector('span').textContent='Listen';
    listen.setAttribute('aria-label','Listen to Masrur');
    section.querySelectorAll('.speaking').forEach(el=>el.classList.remove('speaking'));
  }
  async function play(ids){
    if(!voice){label.textContent='Reload this page to hear Masrur.';return;}
    stop();
    const token=version;
    label.textContent='';
    listen.querySelector('span').textContent='Stop';
    listen.setAttribute('aria-label','Stop narration');
    try {
      context??=new (window.AudioContext||window.webkitAudioContext)();
      await context.resume();
      for(const id of ids){
        if(token!==version)return;
        const [file,start,length]=voice.tracks[id];
        if(!cache.has(file)){
          cache.set(file,fetch('assets/year2-voice/'+voice.files[file])
            .then(r=>{if(!r.ok)throw Error('Audio');return r.arrayBuffer();})
            .then(b=>context.decodeAudioData(b))
            .catch(e=>{cache.delete(file);throw e;}));
        }
        const buffer=await cache.get(file);
        if(token!==version)return;
        const row=find('[data-clip="'+id+'"]');
        row?.classList.add('speaking');
        source=context.createBufferSource();
        source.buffer=buffer;
        source.connect(context.destination);
        await new Promise(resolve=>{
          source.onended=resolve;
          source.start(context.currentTime+.12,start/1000,length/1000);
        });
        if(token!==version)return;
        row?.classList.remove('speaking');
        source=null;
      }
      if(token===version)stop();
    }catch{
      if(token===version){stop();label.textContent='Audio could not load. Tap Listen to try again.';}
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
  function showQuestion(item,worked){
    const q=item.q;
    const clips=voice?.ids[item.id]||[];
    queue=worked?[...clips]:clips.slice(0,1);
    main.innerHTML=(worked?'<h2>'+q.title+'</h2>':'')+
      diagram(q,worked)+
      (q.story?'<div class="mm-story">'+q.story+'</div>':'')+
      '<div class="mm-sum">'+(worked?q.question.replace('?',q.answer):q.question)+'</div>';
    if(worked){
      const rows=document.createElement('div');
      rows.className='mm-steps';
      q.steps.forEach(({label,sum},i)=>{
        const row=button(rows,'','mm-row',()=>play([clips[i+1]]));
        row.dataset.clip=clips[i+1];
        row.innerHTML='<span>'+(i+1)+'</span><span>'+label+'</span><b>'+sum+'</b>';
        row.setAttribute('aria-label','Listen to step '+(i+1)+'. '+label+'. '+sum);
      });
      main.append(rows);
    }
  }
  function button(parent,text,cls,fn){
    const b=document.createElement('button');
    b.type='button'; b.textContent=text; b.className=cls; b.onclick=fn;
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
    mode=to;
    if(index!==undefined){
      if(mode==='test')at=index;
      else units[op].index[mode]=index;
    }
    render();
    status.focus({preventScroll:true});
    if(find('.yp-book').getBoundingClientRect().top<0)find('.yp-book').scrollIntoView({block:'start'});
  }
  function learn(unit){
    const i=unit.index.learn;
    stage('Example '+(i+1)+' of 6',i+1,6);
    showQuestion(unit.learn[i],true);
    const controls=line('yp-buttons');
    if(i)button(controls,'← Back','',()=>move('learn',i-1));
    button(controls,'Your turn','yp-help',()=>{
      const first=i*2;
      const r=unit.practice[first];
      move('practice',r.picked===r.q.answer?first+1:first);
    });
    if(i<5)button(controls,'Next example →','yp-next',()=>move('learn',i+1));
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
      line('mm-sum','All 12 solved!');
      line('mm-story',independent+' on your own · '+(12-independent)+' with help');
      queue=[feedback[4]];
      const controls=line('yp-buttons');
      button(controls,'Try again','',()=>{
        unit.practice=items.map(r=>record(r.q));move('practice',0);
      });
      button(controls,op?'Mixed test →':'Learn subtraction →','yp-next',()=>{
        if(op)move('test');else{op=1;move('learn',0);}
      });
      return;
    }
    const item=items[i],solved=item.picked===item.q.answer;
    stage('Practice · '+(i+1)+' of 12',i+1,12);
    showQuestion(item,item.help||solved);
    if(solved)queue=[feedback[item.help?3:0],...queue.slice(1)];
    else if(item.help)queue=[feedback[1],...queue,feedback[2]];
    if(solved||item.help){
      const note=line('yp-feedback',solved?(item.help?'You did it!':'Well done!'):'Follow the steps, then try again.');
      note.setAttribute('role','status');
    }
    const choices=line('yp-options');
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
      button(controls,item.help?'Hear the steps':'Show me how','yp-help',()=>{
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
  function assess(){
    if(!running&&!review){
      stage('Mixed test',0,20);
      line('mm-sum','Addition and subtraction');
      line('mm-story','20 questions · 20 minutes');
      line('mm-story','Change any answer before you finish. Then explore the steps for each question.');
      button(line('yp-buttons'),'Start test','yp-next',()=>{
        test=shuffle(units.flatMap(u=>shuffle(u.practice).slice(0,10).map(r=>record(r.q))));
        running=true;
        deadline=Date.now()+1200000;
        timer=setInterval(clock,1000);
        move('test',0);
      });
      return;
    }
    const item=test[at];
    stage((review?'Review':'Test')+' · '+(at+1)+' of 20',at+1,20);
    showQuestion(item,review);
    if(review){
      const score=test.filter(r=>r.q.answer===r.picked).length;
      line('yp-feedback','Score '+score+' of 20 · Your answer was '+(item.picked??'blank')+' · Correct answer '+item.q.answer);
    }else{
      clock();
      if(!running)return;
      const choices=line('yp-options');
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
    const dots=line('mm-dots');
    test.forEach((r,i)=>{
      const b=button(dots,i+1,r.picked!==null?'answered':'',()=>move('test',i));
      b.setAttribute('aria-label','Question '+(i+1)+(r.picked===null?' unanswered':' answered'));
      if(i===at)b.setAttribute('aria-current','step');
    });
    const controls=line('yp-buttons');
    if(at)button(controls,'← Back','',()=>move('test',at-1));
    if(at<19)button(controls,'Next →','yp-next',()=>move('test',at+1));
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
  function render(speak=true){
    stop();
    main.replaceChildren();
    label.textContent='';
    queue=[];
    find('.mm-switch').hidden=mode==='test';
    find('.mm-timer').textContent='';
    find('.yp-book').dataset.operation=mode==='test'?'test':op?'subtract':'add';
    for(const b of section.querySelectorAll('[data-mode]')){
      b.setAttribute('aria-pressed',String(mode===b.dataset.mode));
      b.disabled=running&&b.dataset.mode!=='test';
    }
    for(const b of section.querySelectorAll('[data-op]')){
      b.setAttribute('aria-pressed',String(op===Number(b.dataset.op)));
    }
    if(mode==='learn')learn(units[op]);
    else if(mode==='practice')practice(units[op]);
    else assess();
    listen.hidden=!queue.length||!voice;
    if(speak&&auto&&queue.length)play(queue);
  }
  for(const b of section.querySelectorAll('[data-mode]'))b.onclick=()=>move(b.dataset.mode);
  for(const b of section.querySelectorAll('[data-op]'))b.onclick=()=>{op=Number(b.dataset.op);move(mode);};
  document.querySelector('.early-work').remove();
  links.remove();
  hero.replaceChildren(section);
  hero.classList.add('yp-host');
  render();
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',()=>{if(running)clock();});
  if(location.hash==='#activity')find('.yp-book').scrollIntoView();
})();
