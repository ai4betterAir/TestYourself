// A guest can deliberately pick a device slot. An account never imports guest history.
(() => {
 'use strict';
 const key = 'as.gk.slot';
 const guests = ['This tab', 'Wattle', 'Banksia', 'Waratah', 'Bluebell', 'Acacia', 'Orchid'];
 const table = 'gk_student_events';
 const read = (store,k) => { try { return window[store].getItem(k); } catch { return null; } };
 const write = (store,k,v) => {
   try { window[store].setItem(k,String(v)); return true; } catch { return false; }
 };
 function switchTo(k,value) {
   if(write('sessionStorage',k,value)) location.reload();
   else alert('This browser has blocked profile selection.');
 }
 function chooser(root,name,choices,current,change) {
   const label=document.createElement('label'), select=document.createElement('select');
   label.textContent=name+' ';
   choices.forEach((title,i)=>select.add(new Option(title,String(i))));
   select.value=String(current);
   select.onchange=()=>change(Number(select.value));
   label.appendChild(select);root.appendChild(label);
 }
 function guest(year,bar,archive,notice) {
   let slot=Number(read('sessionStorage',key));
   if(!Number.isInteger(slot)||!guests[slot])slot=0;
   const storage=slot?'localStorage':'sessionStorage';
   const prefix='as.gk.v2.'+slot+'.'+year+'.';
   const old='as.gk.v1.'+year+'.';
   const legacy=read('localStorage',old+'progress.2');
   if(archive&&legacy){
     bar.textContent='Earlier shared report · Read only. This history cannot be assigned to an individual.';
     const back=document.createElement('a');
     back.href='general-knowledge.html?year='+year+'&studio=progress';
     back.textContent='Current report';bar.append(back);
     return {get:k=>read('localStorage',old+k),save:()=>false,readonly:true,label:'Earlier shared history'};
   }
   if(notice)bar.append(document.createTextNode(notice+' '));
   chooser(bar,'Guest profile',guests,slot,i=>switchTo(key,i));
   const status=document.createElement('span');
   status.textContent=slot?'On this device · Anyone here can select this profile.':'Temporary · Pick a plant to save separately on this device.';
   const sign=document.createElement('a');
   sign.href='sign-in.html?next='+encodeURIComponent('general-knowledge.html'+location.search);
   sign.textContent='Sign in to sync';
   bar.append(status,sign);
   if(!slot){
     const fresh=document.createElement('button');
     fresh.type='button';fresh.textContent='New guest';
     fresh.onclick=()=>switchTo('as.gk.tab',crypto.randomUUID());
     bar.append(fresh);
   }
   const base=slot?prefix:prefix+(read('sessionStorage','as.gk.tab')||'first')+'.';
   return {
     label:'Guest · '+guests[slot]+(slot?' · Saved on this device':' · Temporary session'),
     legacy:!!legacy,
     get:k=>read(k==='mute'?'localStorage':storage,k==='mute'?old+k:base+k),
     save:(k,v)=>write(k==='mute'?'localStorage':storage,k==='mute'?old+k:base+k,v)
   };
 }
 function stop(){
   document.getElementById('work').textContent='Account changed. Reopening General Knowledge…';
   location.reload();
 }
 async function open(year,params){
   const bar=document.getElementById('gk-profile');
   const report=params.get('studio')==='progress';
   const archive=report&&params.has('archive');
   let host='';
   try{host=new URL(window.SKILLUP_SUPABASE.url).hostname.split('.')[0];}catch{}
   const authKey='sb-'+host+'-auth-token';
   const present=()=>!!read('localStorage',authKey);
   const signed=present();
   window.addEventListener('storage',e=>{
     if((e.key===authKey||e.key===null)&&signed!==present())stop();
   });
   window.addEventListener('pageshow',e=>{if(e.persisted&&(signed||present()))stop();});
   if(!signed)return guest(year,bar,archive);
   bar.textContent='Opening your General Knowledge profile…';
   let db,me,profile;
   try{
     db=(await import('./supabase-client.js?v=20260927')).supabase;
     const auth=await db.auth.getUser();
     me=auth.data.user.id;
     db.auth.onAuthStateChange((event,s)=>{
       if(event==='SIGNED_OUT'||(s?.user&&s.user.id!==me))stop();
     });
     const p=await db.from('profiles').select('role,status').eq('id',me).single();
     if(p.error)throw p.error;
     profile=p.data;
   }catch{
     return guest(year,bar,false,'Account unavailable. Guest answers stay separate.');
   }
   if(profile.status!=='active'||(profile.role!=='student'&&!(profile.role==='parent'&&report))){
     return guest(year,bar,false,'Guest practice · Only active student accounts sync.');
   }
   const parent=profile.role==='parent';
   let student=me,label='My student account';
   bar.replaceChildren();
   if(parent){
     const links=await db.from('guardian_links').select('student_id').eq('parent_id',me).eq('status','approved');
     if(links.error)throw links.error;
     const ids=links.data.map(l=>l.student_id);
     const children=ids.length?await db.from('profiles').select('id,full_name,year_level,skillup_id')
       .in('id',ids).eq('status','active').eq('role','student').order('full_name'):{data:[]};
     if(children.error)throw children.error;
     if(!children.data.length){
       bar.textContent='No approved student links.';
       document.getElementById('work').innerHTML='<h1>Parent report</h1><p>Link an active student and wait for approval to view their progress.</p><a href="dashboard.html">Family dashboard</a>';
       return null;
     }
     const k='as.gk.child.'+me;
     const i=Math.max(0,children.data.findIndex(c=>c.id===read('sessionStorage',k)));
     const names=children.data.map(c=>c.full_name+' · '+(c.skillup_id||'Year '+(c.year_level||'–')));
     student=children.data[i].id;label=names[i];
     chooser(bar,'Student',names,i,index=>switchTo(k,children.data[index].id));
     bar.append('Read only · Approved family link');
   }else bar.append('Student account');
   const status=document.createElement('span');
   status.setAttribute('role','status');bar.append(status);
   const prefix='as.gk.user.'+student+'.'+year+'.';
   const qKey=prefix+'pending';
   let pending=parent?[]:JSON.parse(read('sessionStorage',qKey)||'[]');
   const saveQueue=()=>write('sessionStorage',qKey,JSON.stringify(pending));
   let running=null,blocked=false;
   async function send(){
     while(pending.length){
       status.textContent='Saving…';
       const row=pending[0];
       if(row.student_id!==me||row.year_code!==year)throw Error('Unexpected GK queue');
       const r=await db.from(table).insert(row);
       if(r.error&&r.error.code!=='23505')throw r.error;
       pending.shift();saveQueue();
     }
     status.textContent='Synced';
   }
   function flush(){
     if(!running)running=send().catch(()=>{
       status.textContent='Sync paused. Stay in this tab and retry.';
     }).finally(()=>{running=null;retry.hidden=!pending.length;});
     return running;
   }
   const retry=document.createElement('button');
   retry.type='button';retry.hidden=true;retry.textContent='Retry sync';
   retry.onclick=()=>flush().then(()=>{if(!pending.length)location.reload()});
   bar.append(retry);
   if(pending.length)await flush();
   const history=[],seen=new Set();
   let cursor=0;
   for(;;){
     const {data,error}=await db.from(table).select('seq,day_no,event_id,result').eq('student_id',student)
       .eq('year_code',year).gt('seq',cursor).order('seq').limit(400);
     if(error)throw error;
     for(const r of data){history.push(r);seen.add(r.event_id);cursor=r.seq;}
     if(data.length<400)break;
   }
   for(const e of pending)if(!seen.has(e.event_id))history.push(e);
   if(!pending.length)status.textContent=parent?'Latest saved results':'Synced';
   if(!parent)window.addEventListener('online',()=>{if(pending.length)flush()});
   if(parent)window.addEventListener('pageshow',e=>{if(e.persisted)stop()});
   return {
     label,readonly:parent,history,cloud:true,
     get:k=>read('localStorage',prefix+k),
     save:(k,v)=>!parent&&write('localStorage',prefix+k,v),
     submit(day_no,result){
       if(parent||blocked||!result)return;
       pending.push({student_id:student,year_code:year,event_id:crypto.randomUUID(),day_no,result});
       saveQueue();flush();
     },
     async clear(){
       if(parent||blocked)return false;
       blocked=true;
       try{
         await flush();
         if(pending.length)return false;
         const {error}=await db.from(table).delete().eq('student_id',student).eq('year_code',year);
         if(error)return false;
         location.reload();return true;
       }finally{blocked=false;}
     }
   };
 }
 window.GKIdentity={open};
})();
