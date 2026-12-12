// Legacy activity links record self-reported completion only; no browser-score interception.
(async()=>{
 const assignmentId=new URLSearchParams(location.search).get('assignment');
 if(!assignmentId||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(assignmentId))return;
 const root=location.pathname.includes('/YR5/')?'../':'';
 const announce=text=>{let n=document.querySelector('.assignment-bridge-message');if(!n){n=document.createElement('div');n.className='assignment-bridge-message';n.setAttribute('role','status');document.body.append(n);}n.textContent=text;};
 try{
 if(!window.SKILLUP_SUPABASE)await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=root+'js/supabase-config.js';s.onload=resolve;s.onerror=reject;document.head.append(s);});
 const m=await import(root+'js/supabase-client.js?v=profile-setup-fix'),client=m.supabase;if(!client)throw Error('Account service unavailable');
 const auth=await client.auth.getUser();if(auth.error||!auth.data?.user)throw Error('Sign in to submit your assignment');
 const owner=auth.data.user.id;
 const verify=async()=>{const a=await client.auth.getUser();const r=await client.rpc('current_role');if(a.error||a.data?.user?.id!==owner||r.error||r.data!=='student')throw Error('Student access could not be confirmed.');};
 await verify();
 const a=await client.from('assignments').select('id,title,opens_at,due_at,closes_at,allow_late,status').eq('id',assignmentId).single();if(a.error||!a.data)throw Error('Assignment unavailable');
 const work=a.data,bar=document.createElement('aside');bar.className='assignment-bridge';bar.setAttribute('aria-label','Current assignment');
 const copy=document.createElement('div');copy.className='assignment-bridge-copy';const title=document.createElement('strong');title.textContent=work.title;
 const note=document.createElement('span');note.textContent='Legacy activity · self-reported completion only. No assessment mark is submitted.';
 const link=document.createElement('a');link.href=root+'dashboard.html';link.textContent='Dashboard';
 const button=document.createElement('button');button.type='button';button.id='assignmentSubmit';button.textContent='Confirm completed work';
 copy.append(title,note);bar.append(copy,link,button);document.body.append(bar);
 const read=async()=>{const r=await client.from('submissions').select('id,submitted_at').eq('assignment_id',assignmentId).eq('student_id',owner).eq('attempt_no',1).maybeSingle();if(r.error)throw r.error;return r.data;};
 const done=()=>{button.disabled=true;button.textContent='Completion recorded';};
 let locked=false;const lock=()=>{locked=true;bar.remove();announce('Assignment account access changed. Return to your dashboard.');};
 client.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==owner))lock();});
 const existing=await read();if(existing?.submitted_at){done();return;}
 if(work.status!=='published'||Date.parse(work.opens_at)>Date.now()||(work.closes_at&&Date.parse(work.closes_at)<Date.now())||(!work.allow_late&&Date.parse(work.due_at)<Date.now())){button.disabled=true;note.textContent='This assignment is not open for new submissions.';return;}
 button.onclick=async()=>{
 if(locked||button.disabled||!window.confirm('Confirm that you have completed this activity? This records completion, not a verified score.'))return;
 button.disabled=true;
 try{await verify();if(locked)return;
 // Check existing record before RPC: older database versions may overwrite; do not intentionally repeat.
 const before=await read();if(before?.submitted_at){done();return;}
 const result=await client.rpc('record_assignment_submission',{assignment_uuid:assignmentId,score_input:null,max_score_input:null});if(result.error)throw result.error;
 await verify();const after=await read();if(!after?.submitted_at||after.id!==result.data)throw Error('Completion could not be confirmed');
 if(!locked){done();announce('Completion recorded. No mark submitted.');try{localStorage.setItem('acorn-assignment-updated',String(Date.now()));}catch{}}
 }catch{if(!locked){try{await verify();if((await read())?.submitted_at){done();announce('Completion already recorded.');return;}}catch{}announce('Completion could not be confirmed. Check your dashboard or reload before retrying.');button.textContent='Reload to check status';button.disabled=true;}}
 };
 }catch{announce('Assignment could not be loaded. Return to the dashboard or sign in again.');}
})();
