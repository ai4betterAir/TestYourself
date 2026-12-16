'use strict';
window.acornListen=(button,question)=>{
  const engine=window.speechSynthesis;
  const label=button.textContent;
  const panel=document.createElement('div');
  panel.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:5px;max-width:100%';
  button.before(panel);
  panel.append(button);
  panel.className='game-voice';
  const key='acorn-games-muted';
  const effects=new Set();
  let muted=false, waiting=false, feedback=null;
  try { muted=localStorage.getItem(key)==='yes'; } catch {}
  const mute=document.createElement('button');
  mute.type='button';
  mute.className='voice-switch';
  panel.append(mute);
  function updateControls(){
    mute.textContent=muted?'🔇 Unmute':'🔊 Mute';
    mute.title=muted?'Turn sound on and read this question':'Mute game sounds until you turn them back on';
    button.hidden=muted;
  }
  updateControls();
  const status=document.createElement('span');
  status.setAttribute('role','status');
  status.style.cssText='font-size:14px;max-width:240px;line-height:1.4';
  panel.append(status);
  const alternate=document.createElement('button');
  alternate.type='button';
  alternate.textContent='Try another voice';
  alternate.style.fontSize='14px';
  alternate.hidden=true;
  panel.append(alternate);
  let active=false,sequence=0,utterance,worker,context,source,timeout,pending,cached;
  function voices(){
    try{return engine?.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang))||[];}
    catch{return [];}
  }
  voices(); // Some devices populate the list asynchronously.
  function stop(){
    waiting=false;
    if(feedback){
      feedback.onended=null;
      feedback.pause();
      feedback=null;
    }
    sequence++;
    active=false;
    pending?.abort();
    pending=null;
    clearTimeout(timeout);
    if(utterance){
      utterance.onstart=utterance.onend=utterance.onerror=null;
      utterance=null;
      try{engine.cancel();}catch{}
    }
    if(source){
      source.onended=null;
      try{source.stop();}catch{}
      source.disconnect();
      source=null;
    }
    status.textContent='';
    button.textContent=label;
    alternate.hidden=true;
  }
  function fail(id){
    if(id!==sequence)return;
    worker?.terminate();
    worker=null;
    stop();
    status.textContent='Audio could not start. Check your connection and media volume, then tap Listen again.';
  }
  function unlock(){
    // Resume synchronously during the tap so a later voice download can play on mobile.
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!context || context.state==='closed'){
        context=new Audio();
        context.onstatechange=tryStart;
      }
      if(context.state!=='running')context.resume().catch(()=>{});
    }catch{}
  }
  function backup(text){
    stop();
    const id=sequence;
    active=true;

    button.textContent='■ Stop';
    status.textContent='Preparing voice…';
    timeout=setTimeout(()=>fail(id),30000);
    try{
      if(!context)return fail(id);
      worker??=new Worker('js/acorn-speech-worker.js?v=1');
      worker.onerror=()=>fail(id);
      worker.onmessage=async({data})=>{
        if(id!==sequence || data.id!==id)return;
        if(data.error)return fail(id);
        try{
          const audio=await context.decodeAudioData(data.wav);
          if(id!==sequence)return;
          if(context.state!=='running')return fail(id);
          clearTimeout(timeout);
          status.textContent='';
          source=context.createBufferSource();
          source.buffer=audio;
          source.connect(context.destination);
          source.onended=()=>{if(id===sequence)stop();};
          source.start();
        }catch{fail(id);}
      };
      worker.postMessage({id,text});
    }catch{fail(id);}
  }
  function spoken(){
    return promptText().replace(/[“”]/g,'')
      .replace(/(\d+)\s*\/\s*(\d+)/g,'$1 over $2')
      .replace(/cm²/g,'square centimetres').replace(/cm³/g,'cubic centimetres')
      .replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ')
      .replace(/\+/g,' plus ').replace(/=/g,' equals ').replace(/%/g,' percent ')
      .replace(/\s+/g,' ').trim();
  }
  function promptText(){
    return String(question()||'').replace(/\s+/g,' ').trim();
  }
  async function recording([file,start,duration]){
    const id=++sequence;
    active=true;
    button.textContent='■ Stop';
    status.textContent='Preparing voice…';
    const fallback=()=>{
      if(id!==sequence)return;
      stop();
      deviceVoice();
    };
    timeout=setTimeout(fallback,10000);
    try{
      if(cached?.file!==file){
        pending=new AbortController();
        const response=await fetch('assets/game-voice/clear-'+file+'.mp3',{signal:pending.signal});
        if(!response.ok)throw new Error('Recording unavailable');
        const buffer=await context.decodeAudioData(await response.arrayBuffer());
        if(id!==sequence)return;
        cached={file,buffer};
        pending=null;
      }
      if(context.state!=='running')await context.resume();
      if(id!==sequence)return;
      if(context.state!=='running' || cached.buffer.duration*1000+80<start+duration)return fallback();
      clearTimeout(timeout);
      status.textContent='';
      source=context.createBufferSource();
      source.buffer=cached.buffer;
      source.connect(context.destination);
      source.onended=()=>{if(id===sequence)stop();};
      source.start(0,start/1000,duration/1000);
    }catch{fallback();}
  }
  function play(){
    if(muted || document.hidden)return;
    if(active)return stop();
    waiting=false;
    status.textContent='';
    unlock();
    const clip=window.acornNarration?.[promptText()];
    if(context && Array.isArray(clip))return recording(clip);
    deviceVoice();
  }
  function deviceVoice(){
    const text=spoken();
    if(!text)return;
    const list=voices();
    if(!engine || !window.SpeechSynthesisUtterance)return backup(text);
    const id=++sequence;
    active=true;
    button.textContent='■ Stop';
    alternate.hidden=false;
    const fallback=()=>{if(sequence===id)backup(text);};
    try{
      const msg=utterance=new SpeechSynthesisUtterance(text);
      const choice=list.find(v=>/natural|premium|enhanced|neural/i.test(v.name))||
        list.find(v=>/^en[-_]US$/i.test(v.lang))||list.find(v=>v.localService)||list[0];
      if(choice)msg.voice=choice;
      msg.lang=choice?.lang||'en-US';
      msg.rate=.9;
      msg.volume=1;
      let started=0;
      msg.onstart=()=>{
        if(id!==sequence)return;
        started=performance.now();
        clearTimeout(timeout);
        timeout=setTimeout(()=>{if(sequence===id)stop();},Math.max(30000,text.length*250));
      };
      msg.onend=()=>{
        if(sequence!==id)return;
        if(!started || performance.now()-started<150)return fallback();
        stop();
        alternate.hidden=false;
      };
      msg.onerror=fallback;
      timeout=setTimeout(fallback,list.length?3500:1500);
      if(engine.paused)engine.resume();
      engine.speak(msg);
    }catch{fallback();}
  }
  // Some browsers keep Web Audio suspended until a trusted tap or key press.
  // Queue only the current question, never an old round or a stopped prompt.
  function tryStart(){
    if(waiting && !muted && !document.hidden && (!context || context.state==='running'))play();
  }
  function auto(){
    stop();
    if(muted || !promptText())return;
    waiting=true;
    if(document.hidden)return;
    unlock();
    tryStart();
    if(waiting)button.textContent='🔊 Tap to listen';
  }
  function onGesture(event){
    if(!waiting || muted || panel.contains(event.target) || event.target.closest?.('a,select'))return;
    unlock();
    tryStart();
  }
  for(const type of ['pointerup','click','keydown']){
    document.addEventListener(type,onGesture,true);
  }
  function setMuted(value){
    muted=value;
    if(muted)for(const effect of effects)effect.disconnect();
    stop();
    updateControls();
    if(!muted)auto();
  }
  mute.onclick=()=>{
    setMuted(!muted);
    try {localStorage.setItem(key,muted?'yes':'no');} catch {}
  };
  window.addEventListener('storage',event=>{
    if(event.key===key)setMuted(event.newValue==='yes');
  });
  stop.trackEffect=node=>{
    effects.add(node);
    node.addEventListener('ended',()=>effects.delete(node),{once:true});
  };
  stop.auto=auto;
  stop.muted=()=>muted;
  stop.feedback=(clip,fallback)=>{
    stop();
    if(muted || document.hidden)return;
    const id=sequence;
    feedback=clip;
    active=true;
    button.textContent='■ Stop';
    clip.onended=()=>{if(id===sequence)stop();};
    clip.currentTime=0;
    clip.play().catch(()=>{if(id===sequence){stop();fallback();}});
  };
  button.onclick=play;
  alternate.onclick=()=>{unlock();backup(spoken());};
  window.addEventListener('pagehide',()=>{stop();worker?.terminate();worker=null;});
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop();
    else if(waiting)auto();
  });
  return stop;
};
