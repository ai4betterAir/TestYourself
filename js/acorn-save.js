(() => {
  'use strict';
  const host=document.getElementById('acTree'), status=document.getElementById('acStatus');
  const library=document.getElementById('library');
  const queued=[];
  let client, model, student, pending=[], rows=[], account, ready=false, saving=false, stopped=false;
  const visitor='acorn-guest-v1';
  const pendingKey=()=> 'acorn-unsent-v1:'+student;
  function load(store,key) {
    try {
      const list=JSON.parse(window[store].getItem(key)||'[]');
      return Array.isArray(list)?list.filter(r=>r && typeof r.game_key==='string' && ['K','1'].includes(r.year_code) && Number.isInteger(r.round_no) && r.round_no>=1 && r.round_no<=5):[];
    } catch {return [];}
  }
  function save(store,key,list){
    try {
      if(list.length)window[store].setItem(key,JSON.stringify(list));
      else window[store].removeItem(key);
    } catch { /* Browser storage can be disabled. */ }
  }
  function show(text,retry){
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
    const year=new URLSearchParams(location.search).get('year')==='1'?'1':'K';
    model.renderTree(host,rows,{compact:!library || library.hidden,year});
  }
  function stop(){
    stopped=true;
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
    else show(account?'Practice only. Use a student account to save stars.':'Guest practice in this tab. Sign in before playing to save new stars.');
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
        save('sessionStorage',pendingKey(),pending);
        if(!rows.some(r=>model.starId(r)===model.starId(row)))rows.push(row);
        render();
      }
      if(!stopped)idle();
    }catch{
      if(!stopped)show('Star not saved yet. Keep this tab open and retry.',flush);
    }finally{saving=false;}
  }
  function record(row){
    if(stopped)return;
    if(!ready){queued.push(row);return;}
    if([...rows,...pending].some(r=>model.starId(r)===model.starId(row)))return;
    if(student){
      pending.push(row);
      save('sessionStorage',pendingKey(),pending);
      flush();
    }else{
      rows.push(row);
      if(!account)save('sessionStorage',visitor,rows);
      render();
    }
  }
  window.addEventListener('acorn-round',e=>record(e.detail));
  window.addEventListener('online',flush);
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
  window.addEventListener('pagehide',()=>{host.replaceChildren();});
  async function connect(){
    show('Checking game progress…');
    try{
      model=await import('./acorn-tree.js?v=1');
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
          pending=load('sessionStorage',pendingKey());
        }
        save('sessionStorage',visitor,[]);
      }else rows=load('sessionStorage',visitor);
      if(stopped)return;
      client.auth.onAuthStateChange((event,session)=>{
        if((session?.user?.id||null)!==account)stop();
      });
      ready=true;
      render();
      idle();
      queued.splice(0).forEach(record);
      if(pending.length)flush();
    }catch{
      if(!stopped)show('Progress unavailable. Wins are not saved yet.',connect);
    }
  }
  connect();
})();
