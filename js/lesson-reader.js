// Guided reading of the local K–6 lesson bank. Keep each hint, sound and
// follow-up question attached to the same year, subject and lesson.
(() => {
  const p=new URLSearchParams(location.search);
  const y=p.get('year'), subject=p.get('subject'), i=Number(p.get('lesson'));
  const key=[y,subject,i].join('-');
  const lesson=window.LessonClues?.[y]?.[subject]?.[i];
  const host=document.querySelector('.early-hero'), work=document.querySelector('.early-work');
  if(!lesson || !host || !work)return;
  const [target,other,hint]=lesson;
  const fish=key==='K-reading-0';
  const model=fish?'f · i · sh. Listen for the last sound.':
    work.querySelector('article p').textContent;
  const start=model.toLowerCase().indexOf(target.toLowerCase());
  if(start<0)return;
  const form=work.querySelector('form');
  const question=form.querySelector('legend').textContent;
  const choices=[...form.querySelectorAll('label span')].map(el=>el.textContent);
  const answer=choices[Number(form.dataset.key)];
  const readings=fish?window.EarlyVoice:window.ReadersVoice, hints=window.HintsVoice;
  const audio=fish&&readings?{clips:[0,1,2].map(i=>readings.ids['fish'+i]),reason:'The last two letters make one sound together.'}:readings?.ids[key];
  const explanation=audio?.reason||earlyTopicPage(y,subject,i).explanation;
  const nav=document.querySelector('.early-next');
  const page=document.createElement('section');
  page.className='guide';
  page.dataset.subject=subject;
  page.dataset.level=y==='K'||y==='1'||y==='2'?'early':'upper';
  page.innerHTML=`
    <div class="guide-top"><div></div><div class="guide-pages" role="group" aria-label="Lesson steps"></div></div>
    <article class="guide-frame" id="activity">
      <div class="guide-toolbar"><span></span><a href="index.html"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a>
      <button class="guide-play" aria-label="Listen to Masrur"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg> <span>Listen</span></button></div>
      <div class="guide-track"><span tabindex="-1"></span><progress max="3" value="1"></progress></div>
      <h1></h1>
      <div class="guide-content"></div>
      <div class="guide-status" role="status"></div>
    </article>`;
  const get=s=>page.querySelector(s);
  get('.guide-top>div').append(host.querySelector('.crumb'));
  get('h1').textContent=host.querySelector('h1').textContent;
  get('.guide-toolbar>span').textContent=get('.crumb a:last-child').textContent;
  const board=get('.guide-content'), play=get('.guide-play'), notice=get('.guide-status');
  const make=(parent,tag,cls,text)=>{
    const node=document.createElement(tag);node.className=cls;
    if(text!=null)node.textContent=text;parent.append(node);return node;
  };
  const button=(parent,label,fn,cls='')=>{
    const el=make(parent,'button',cls,label);el.type='button';el.onclick=fn;return el;
  };
  const memory=new Map();
  let ctx,source,revision=0,reading=false,autoplay=false,playlist=[];
  function stop(){
    ++revision;reading=false;
    if(source){source.stop();source=null;}
    play.querySelector('span').textContent='Listen';
    play.setAttribute('aria-label','Listen to Masrur');
    get('.reading')?.classList.remove('reading');
  }
  async function say(list){
    stop();notice.textContent='';
    if(!audio||!hints){notice.textContent='Reload to hear the lesson.';return;}
    const token=revision;
    reading=true;
    play.querySelector('span').textContent='Stop';
    play.setAttribute('aria-label','Stop narration');
    try{
      ctx??=new (window.AudioContext||window.webkitAudioContext)();
      await ctx.resume();
      for(const [id,part] of list){
        if(token!==revision)return;
        const bank=typeof id==='number'||(fish&&id===key)?readings:hints;
        const [file,from,len]=bank.tracks[fish&&id===key?bank.ids.fishHint:bank===readings?audio.clips[id]:hints.ids[id]];
        const url='assets/guide-voice/'+bank.files[file];
        if(!memory.has(url))memory.set(url,fetch(url).then(r=>{
          if(!r.ok)throw Error('Audio');return r.arrayBuffer();
        }).then(bytes=>ctx.decodeAudioData(bytes)).catch(e=>{memory.delete(url);throw e;}));
        const buffer=await memory.get(url);
        if(token!==revision)return;
        part?.classList.add('reading');
        source=ctx.createBufferSource();source.buffer=buffer;source.connect(ctx.destination);
        await new Promise(resolve=>{source.onended=resolve;source.start(ctx.currentTime+.05,from/1000,len/1000);});
        if(token!==revision)return;
        part?.classList.remove('reading');source=null;
      }
      if(token===revision)stop();
    }catch{
      if(token===revision){stop();notice.textContent='Audio could not load. Tap Listen to retry.';}
    }
  }
  play.onclick=()=>{
    autoplay=!reading;
    if(reading){stop();return;}
    // When listening from the beginning, teach the clue as well as reading the text.
    if(get('.guide-pages button:first-child[aria-pressed=true]')&&!states[0].clue){
      states[0].clue=true;
      show(0,'listen');
    }else say(playlist);
  };
  const steps=['Learn','Practice','Test'];
  const states=[{}, {}, {}];
  const shuffle=items=>{
    const values=[...items];
    for(let j=values.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[values[j],values[k]]=[values[k],values[j]];}
    return values;
  };
  const term=model.slice(start,start+target.length);
  const alternatives=[[],shuffle(choices),shuffle([term,other])];
  const blank=model.slice(0,start)+'____'+model.slice(start+term.length);
  function show(n,action='move'){
    stop();notice.textContent='';board.replaceChildren();
    const s=states[n],ok=s.done;
    const clue=n===0?s.clue:s.missed||ok;
    [...get('.guide-pages').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)));
    const track=get('.guide-track span');
    track.textContent=steps[n]+' · '+(n+1)+' of 3';
    get('progress').value=n+1;
    const scene=make(board,'div','guide-scene');
    const copy=make(scene,'p','passage');
    if(n===2&&!ok){
      copy.textContent=blank;
    }else{
      copy.append(model.slice(0,start));
      make(copy,'mark',clue?'marked':'',term);
      copy.append(model.slice(start+term.length));
    }
    playlist=n===2&&!ok?[]:[[0,copy]];
    const scaffold=()=>{
      const tip=make(board,'div','guide-tip',hint);
      if(n===0){
        const pair=make(board,'div','guide-pair');
        pair.append(scene,tip);
      }
      playlist.push([key,tip]);
    };
    if(n===0){
      if(clue)scaffold();
      const controls=make(board,'div','guide-actions');
      button(controls,clue?'Read again':'Show the clue',()=>{s.clue=!clue;show(0,'clue');},'clue-button');
      button(controls,'Practice →',()=>show(1),'forward');
    }else{
      const ask=make(board,'h2','ask',n===1?question:'Which words belong in the gap?');
      if(!ok)playlist.push([n===1?1:'recall',ask]);
      const options=make(board,'div','guide-options');
      const solution=n===1?answer:term;
      for(const choice of alternatives[n]){
        const b=button(options,choice,()=>{
          s.picked=choice;s.done=choice===solution;
          if(!s.done)s.missed=true;
          show(n,'answer');
        });
        b.disabled=!!ok;
        if(s.picked===choice)b.className=ok?'correct':'retry';
      }
      const result=make(board,'div','guide-response');
      result.setAttribute('role','status');
      if(ok){
        const note=make(result,'div','guide-why',n===1?explanation:'Well done. Now explain it in your own words.');
        playlist=n===1?[[2,note]]:[[0,copy],['well',note]];
      }else if(n===2 && s.missed){
        make(result,'div','guide-again','Look at the gap and try again.');
      }else if(s.missed){
        make(result,'div','guide-again',n===1?'Use the clue and try again.':'Use the clue to fill the gap.');
        playlist=n===1?[['again',copy]]:[];
        scaffold();
      }
      const controls=make(board,'div','guide-actions');
      button(controls,'← Back',()=>show(n-1));
      if(n===1&&!ok)button(controls,'Help me',()=>{s.missed=true;show(n,'help');},'clue-button');
      else if(n===1)button(controls,'Test →',()=>show(2),'forward');
      else if(ok){
        button(controls,'Try again',()=>{
          states[2]={};
          alternatives[2]=shuffle([term,other]);
          show(2);
        });
        const next=nav.lastElementChild;
        const link=make(controls,'a','forward','Next topic →');link.href=next.href;
      }
    }
    if(action!=='first'){
      if(action==='listen')play.focus({preventScroll:true});
      else if(action==='move')track.focus({preventScroll:true});
      else (get('.forward')||get('.guide-options button'))?.focus({preventScroll:true});
      if(get('article').getBoundingClientRect().top<0)get('article').scrollIntoView({block:'start'});
      if(action==='help'||autoplay)say(action==='clue'&&clue?playlist.slice(-1):playlist);
    }
  }
  steps.forEach((step,n)=>button(get('.guide-pages'),step,()=>show(n)));
  const header=document.querySelector('#lesson header');
  const home=header.querySelector('a[href="index.html"]');
  home.textContent='Home';get('.crumb').prepend(home,' / ');
  const signIn=header.querySelector('a[href="sign-in.html"]');
  if(signIn)nav.append(signIn);
  const next=nav.querySelector('a[href*="early-topic"]');
  if(next)nav.append(next);
  header.remove();host.replaceWith(page);work.remove();
  show(Math.max(0,['learn','practice','test'].indexOf(p.get('mode'))),'first');
  window.addEventListener('pagehide',stop);
  if(location.hash==='#activity')get('article').scrollIntoView();
})();
