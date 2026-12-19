(() => {
  'use strict';
  const host=document.getElementById('acTree'), status=document.getElementById('acStatus');
  const library=document.getElementById('library');
  const queued=[];
  // Cards and checkpoint handlers are created by the deferred game scripts.
  const mounted=new Promise(resolve=>document.addEventListener('DOMContentLoaded',resolve,{once:true}));
  let client, model, student, pending=[], rows=[], account, ready=false, saving=false, stopped=false;
  const visitor='acorn-guest-v1';
  const pendingKey=()=> 'acorn-unsent-v1:'+student;
  // Use a separate entry per unsent round so two tabs never overwrite each other.
  // The account ID always comes from the authenticated session, never the queue.
  const prefix=()=> 'acorn-pending-v2:'+student+':';
  const keyFor=row=>prefix()+model.starId(row);
  const clean=row=>({game_key:row.game_key,year_code:row.year_code,round_no:row.round_no});
  const known=row=>rows.some(r=>model.starId(r)===model.starId(row));
  let checkpoint, attempted=false, notice='', refreshing=false;
  function remember(row){
    try{
      localStorage.setItem(keyFor(row),JSON.stringify([clean(row)]));
      return true;
    }catch{return false;}
  }
  function forget(row){
    try{localStorage.removeItem(keyFor(row));}catch{}
  }
  function recover(){
    const all=load('sessionStorage',pendingKey());
    try{
      for(const key of Object.keys(localStorage)){
        if(!key.startsWith(prefix()))continue;
        for(const row of load('localStorage',key)){
          if(key===keyFor(row))all.push(row);
        }
      }
    }catch{}
    for(const row of all){
      if(known(row)){forget(row);continue;}
      if(!pending.some(r=>model.starId(r)===model.starId(row))){
        pending.push(clean(row));
        remember(row);
      }
    }
    save('sessionStorage',pendingKey(),pending);
  }
  function load(store,key) {
    try {
      const list=JSON.parse(window[store].getItem(key)||'[]');
      return Array.isArray(list)?list.filter(r=>r && typeof r.game_key==='string' && /^[K1-6]$/.test(r.year_code) && Number.isInteger(r.round_no) && r.round_no>=1 && r.round_no<=5):[];
    } catch {return [];}
  }
  function save(store,key,list){
    try {
      if(list.length)window[store].setItem(key,JSON.stringify(list));
      else window[store].removeItem(key);
    } catch { /* Browser storage can be disabled. */ }
  }
  function show(text,retry){
    const summary=host.closest('.lab-tree')?.querySelector('summary');
    if(summary){
      const update=retry?'Save needs attention':saving && pending.length?'Saving…':notice;
      summary.textContent='My Acorn Tree & rewards'+(update?' · '+update:'');
    }
    status.textContent=text;
    if(retry){
      const button=document.createElement('button');
      button.textContent='Retry';
      button.onclick=retry;
      status.append(button);
    }
    if(!student && ready && !account && !stopped){
      const link=document.createElement('a');
      link.href='sign-in.html?next='+encodeURIComponent(location.pathname.split('/').pop()+location.search);
      link.textContent='Student sign in';
      status.append(link);
    }
  }
  function render(){
    const year=new URLSearchParams(location.search).get('year')||'K';
    model.renderTree(host,rows,{compact:!library || library.hidden,year});
  }
  // A checkpoint requires a continuous run of confirmed stars from round one.
  function offerCheckpoint(){
    if(!student || attempted || stopped || (library && !library.hidden))return;
    const query=new URLSearchParams(location.search);
    const key=library?query.get('game'):'squirrel', year=query.get('year')||'K';
    let count=0;
    while(count<5 && known({game_key:key,year_code:year,round_no:count+1}))count++;
    checkpoint?.remove();
    if(!count || count===5)return;
    const offer=(anchor,resume)=>{
      checkpoint=document.createElement('button');
      checkpoint.type='button';
      checkpoint.textContent='Continue at round '+(count+1)+' of 5';
      checkpoint.className='primary';
      checkpoint.style.cssText='display:block;margin:8px auto 16px;max-width:100%;min-height:44px';
      checkpoint.onclick=()=>{
        if(attempted || stopped)return;
        checkpoint.remove();
        attempted=true;
        resume(count);
      };
      anchor.before(checkpoint);
    };
    window.dispatchEvent(new CustomEvent('acorn-checkpoint',{detail:{key,year,offer}}));
  }
  function stop(){
    stopped=true;
    checkpoint?.remove();
    queued.length=0;
    notice='';
    host.replaceChildren();
    document.querySelectorAll('.ac-mark').forEach(el=>el.remove());
    show('Account changed. Reload to continue tracking.',()=>location.reload());
  }
  function idle(){
    if(student){
      show('Saved to your student account.');
      const link=document.createElement('a');
      link.href='dashboard.html';
      link.textContent='My dashboard';
      status.append(link);
    }
    else show(account?'Practice only. Use a student account to save stars.':'Guest stars stay in this tab. Sign in to save future stars.');
  }
  async function flush(){
    if(saving || !student || stopped)return;
    saving=true;
    try {
      while(pending.length && !stopped){
        show('Saving your star…');
        const row=pending[0];
        const {error}=await client.from('acorn_game_stars').insert({...row,student_id:student});
        if(stopped)return;
        if(error && error.code!=='23505')throw error;
        pending.shift();
        forget(row);
        notice=error?'Already saved':'+5 acorns saved';
        save('sessionStorage',pendingKey(),pending);
        if(!known(row))rows.unshift(row);
        render();
        offerCheckpoint();
      }
      if(!stopped)idle();
    }catch{
      if(!stopped){
        const durable=pending.every(remember);
        show(durable?'Waiting to save. Reconnect or retry on this device.':'Star not saved yet. Keep this tab open and retry.',flush);
      }
    }finally{saving=false;}
  }
  function record(row){
    if(stopped)return;
    if(!ready){queued.push(row);return;}
    if(known(row)){
      if(student && !pending.length){notice='Already saved';idle();}
      return;
    }
    if(pending.some(r=>model.starId(r)===model.starId(row))){flush();return;}
    if(student){
      pending.push(clean(row));
      remember(row);
      save('sessionStorage',pendingKey(),pending);
      flush();
    }else{
      rows.push(row);
      if(!account)save('sessionStorage',visitor,rows);
      render();
    }
  }
  window.addEventListener('acorn-round',e=>{
    attempted=true;
    checkpoint?.remove();
    record(e.detail);
  });
  // Do not silently discard a win if the user leaves before account detection.
  window.addEventListener('beforeunload',e=>{
    if(queued.length && !stopped){e.preventDefault();e.returnValue=true;}
  });
  async function refresh(){
    if(!ready || !student || stopped || refreshing)return;
    refreshing=true;
    try{
      if(pending.length)await flush();
      const latest=await model.readStars(client,student);
      if(stopped)return;
      // A concurrent save can finish while this read is in flight.
      for(const row of latest)if(!known(row))rows.push(row);
      render();
      offerCheckpoint();
      if(!pending.length)idle();
    }catch{
      if(!stopped && !pending.length)show('Cannot refresh progress right now.',refresh);
    }finally{refreshing=false;}
  }
  window.addEventListener('online',()=>ready?refresh():connect());
  window.addEventListener('focus',refresh);
  let syncTimer;
  window.addEventListener('storage',e=>{
    if(!student || !e.key?.startsWith(prefix()) || e.newValue!==null)return;
    clearTimeout(syncTimer);
    syncTimer=setTimeout(refresh,250);
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
  window.addEventListener('pagehide',()=>{host.replaceChildren();});
  let connecting=false;
  async function connect(){
    if(connecting || stopped || ready)return;
    connecting=true;
    show('Checking game progress…');
    try{
      model=await import('./acorn-tree.js?v=growth1');
      const service=await import('./supabase-client.js?v=20260921');
      client=service.supabase;
      const {data,error}=await client.auth.getSession();
      if(error)throw error;
      const id=data.session?.user?.id||null;
      if(account!==undefined && account!==id)return stop();
      account=id;
      if(account){
        const role=await client.rpc('current_role');
        if(role.error || !role.data)throw Error('Account unavailable');
        if(role.data==='student'){
          student=account;
          rows=await model.readStars(client,student);
          recover();
        }
        save('sessionStorage',visitor,[]);
      }else rows=load('sessionStorage',visitor);
      await mounted;
      if(stopped)return;
      client.auth.onAuthStateChange((event,session)=>{
        if((session?.user?.id||null)!==account)stop();
      });
      ready=true;
      render();
      idle();
      queued.splice(0).forEach(record);
      if(pending.length)flush();
      else offerCheckpoint();
    }catch{
      if(!stopped)show('Progress unavailable. Wins are not saved yet.',connect);
    }finally{connecting=false;}
  }
  connect();
})();
