import {draftKey,restoreAnswers,completeAnswers,savedResult,validReview} from './homework-session-model.js';
import {renderHomeworkReview, sampleHomeworkReview} from './homework-review.js?v=nav2';
import {supabase, requireUser, getProfile, friendlyError, formatDate} from './supabase-client.js?v=profile-setup-fix';
const host=document.getElementById('homeworkApp');
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let work, answers=[],index=0,busy=false,ownerId=null,locked=false;
function lockHomework(){
 locked=true;answers=[];if(work&&ownerId){try{sessionStorage.removeItem(draftKey(ownerId,work.id));}catch{}}
 work=null;host.textContent='Your homework access could not be confirmed. Return to the dashboard and sign in again.';
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Back to dashboard';host.append(link);
}
async function verifyOwner(){
 const {data,error}=await supabase.auth.getUser();
 if(locked||error||data?.user?.id!==ownerId){lockHomework();throw new Error('Homework session changed.');}
 const role=await supabase.rpc('current_role');
 if(locked||role.error||role.data!=='student'){lockHomework();throw new Error('Student access unavailable.');}
}
async function readWork(id){
 await verifyOwner();
 const {data,error}=await supabase.from('family_homework').select('*').eq('id',id).eq('student_id',ownerId).maybeSingle();
 if(error)throw error;if(!data){lockHomework();throw new Error('Homework no longer available.');}
 if(locked)throw new Error('Homework session changed.');
 return data;
}
const status=text=>{const out=document.getElementById('homeworkStatus');if(out)out.textContent=text;};
function saveDraft(){try{sessionStorage.setItem(draftKey(ownerId,work.id),JSON.stringify(answers));}catch{}}
async function result() {
  if(locked||!savedResult(work))return;
  const submitted=work;
  host.innerHTML=`<p>HOMEWORK COMPLETE</p><h1>${esc(work.title)}</h1><p class="homework-score">${work.score} / ${work.questions.length}</p><p>Your result is saved. Loading your question review…</p><p id="homeworkReviewStatus" role="status"></p><button type="button" id="retryHomeworkReview" class="secondary-button" hidden>Load question review</button><a class="primary-button" href="dashboard.html">Back to dashboard</a>`;
  try {
    await verifyOwner();
    const {data,error}=await supabase.rpc('review_family_homework',{homework_input:submitted.id});
    await verifyOwner();
    if(error)throw error;
    if(!validReview(submitted,data))throw new Error('Question review could not load.');
    if(!locked)renderHomeworkReview(host,submitted,data);
  } catch(error) {
    if(locked)return;
    const missing=error.code==='PGRST202'||/review_family_homework.*(not|find|exist)/i.test(error.message||'');
    document.getElementById('homeworkReviewStatus').textContent=missing?'Your score is saved. Question review needs the homework-question-review SQL setup from the site owner.':'Your score is saved, but the question review could not load. Please try again.';
    const retry=document.getElementById('retryHomeworkReview');retry.hidden=false;retry.onclick=result;
  }
}
function render(focus=false) {
  if(work.submitted_at)return result();
  const q=work.questions[index],answered=answers.filter(Number.isInteger).length;
  host.innerHTML=`<p>${work.teacher_id?'TEACHER HOMEWORK':'FAMILY HOMEWORK'} · ${esc(work.subject)} · ${work.year_level==='K'?'Kindergarten':'Year '+esc(work.year_level)} · ${['OC','Selective'].includes(work.subject)?'Original exam-style practice':(work.topic_ids.length>1?'Mixed topics':'Topic homework')}</p><h1>${esc(work.title)}</h1>${work.instructions?`<p class="homework-notice">${esc(work.instructions)}</p>`:''}<div class="homework-progress"><span>Question ${index+1} of ${work.questions.length} · ${answered} answered</span><span>Due ${esc(formatDate(work.due_at,true))}</span></div>${q.passage?`<p class="homework-passage">${esc(q.passage)}</p>`:''}${['OC','Selective'].includes(work.subject)?`<p class="homework-section-tag">${esc(({reading:'Reading',maths:'Mathematical reasoning',thinking:'Thinking skills'})[q.topic]||q.topic)}</p>`:''}<h2 class="homework-question" tabindex="-1">${esc(q.text)}</h2><fieldset style="border:0;padding:0;margin:0"><legend class="panel-subtitle">Choose one answer</legend><div class="homework-answers">${q.choices.map((choice,i)=>`<label class="homework-answer"><input type="radio" name="answer" value="${i}" ${answers[index]===i?'checked':''}><span>${esc(choice)}</span></label>`).join('')}</div></fieldset><div class="homework-actions">${q.hint?'<button type="button" class="secondary-button" id="homeworkHint">Show hint</button>':''}<button class="secondary-button" id="homeworkPrevious" type="button" ${index===0?'disabled':''}>Previous</button><button class="primary-button" id="homeworkNext" type="button" ${index===work.questions.length-1?'disabled':''}>Next question</button></div><p id="homeworkHintText" class="homework-hint" hidden>${esc(q.hint)}</p><nav class="homework-nav" aria-label="Homework questions">${work.questions.map((_,i)=>`<button type="button" data-question="${i}" class="${Number.isInteger(answers[i])?'answered':''}" aria-current="${index===i}" aria-label="Question ${i+1}${Number.isInteger(answers[i])?', answered':''}">${i+1}</button>`).join('')}</nav><button type="button" class="primary-button" id="homeworkSubmit">Submit homework</button><p id="homeworkStatus" role="status"></p><p class="panel-subtitle">You can move between questions. Your answers are saved in this tab during this session, not across devices. Closing the tab may discard your draft.</p>`;
  host.querySelectorAll('[name="answer"]').forEach(input=>input.onchange=()=>{
    answers[index]=Number(input.value);saveDraft();
    const nav=host.querySelector(`[data-question="${index}"]`);nav.classList.add('answered');nav.setAttribute('aria-label','Question '+(index+1)+', answered');
    host.querySelector('.homework-progress span').textContent=`Question ${index+1} of ${work.questions.length} · ${answers.filter(Number.isInteger).length} answered`;
  });
  host.querySelectorAll('[data-question]').forEach(button=>button.onclick=()=>{index=Number(button.dataset.question);render(true);});
  document.getElementById('homeworkPrevious').onclick=()=>{index--;render(true);};
  document.getElementById('homeworkNext').onclick=()=>{index++;render(true);};
  const hint=document.getElementById('homeworkHint');if(hint)hint.onclick=()=>{const text=document.getElementById('homeworkHintText');text.hidden=!text.hidden;hint.textContent=text.hidden?'Show hint':'Hide hint';};
  document.getElementById('homeworkSubmit').onclick=submit;
  if(focus)host.querySelector('.homework-question').focus();
}
async function submit() {
  if(busy||locked)return;
  if(!completeAnswers(work.questions,answers))return status('Answer all questions before submitting. Use the numbered buttons to find unanswered questions.');
  busy=true;host.querySelectorAll('button,input').forEach(n=>n.disabled=true);status('Saving your result…');
  const id=work.id;
  try{
    await verifyOwner();
    const {error}=await supabase.rpc('submit_family_homework',{homework_input:id,answers_input:[...answers]});
    if(error)throw error;
    work=await readWork(id);
    if(!savedResult(work))throw new Error('Saved result could not be confirmed.');
    try{localStorage.setItem('acorn-assignment-updated',String(Date.now()));sessionStorage.removeItem(draftKey(ownerId,id));}catch{}
    await result();
  }catch(error){
    if(locked)return;
    // Recover from a lost response without submitting a second time automatically.
    try{
      const saved=await readWork(id);
      if(savedResult(saved)){work=saved;try{sessionStorage.removeItem(draftKey(ownerId,id));localStorage.setItem('acorn-assignment-updated',String(Date.now()));}catch{}await result();return;}
    }catch{if(locked)return;}
    render();status('Submission could not be confirmed. Refresh or check your dashboard before retrying. '+friendlyError(error));
  }
  finally{busy=false;}
}
async function init(){
  if(new URLSearchParams(location.search).get('preview')==='review'){renderHomeworkReview(host,{title:'Addition & subtraction · Assignment review'},sampleHomeworkReview(),{preview:true});return;}
  if(!supabase)throw new Error('The account service is not configured.');
  const user=await requireUser();if(!user)return;
  ownerId=user.id;
  const profile=await getProfile(user.id);
  if(profile.role!=='student'||profile.status!=='active')throw new Error('Sign in with the student account assigned this homework.');
  const id=new URLSearchParams(location.search).get('id');
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id||''))throw new Error('Open your homework from the dashboard.');
  work=await readWork(id);
  if(!Array.isArray(work.questions)||!work.questions.length||work.questions.some(q=>!Array.isArray(q.choices)||!q.choices.length))throw new Error('Homework questions could not load.');
  if(work.submitted_at&&!savedResult(work))throw new Error('Saved result could not be verified.');
  if(!work.submitted_at&&!work.allow_late&&new Date(work.due_at)<new Date())throw new Error('The due date has passed and this homework is closed.');
  answers=Array(work.questions.length).fill(null);
  try{answers=restoreAnswers(work.questions,JSON.parse(sessionStorage.getItem(draftKey(ownerId,work.id))));}catch{}
  supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==ownerId))lockHomework();});
  window.addEventListener('focus',async()=>{if(locked||busy)return;try{const latest=await readWork(id);if(locked)return;if(latest.submitted_at){work=latest;await result();}}catch{lockHomework();}});
  render();
}
init().catch(error=>{host.replaceChildren();const title=document.createElement('h1');title.textContent='Homework unavailable';const text=document.createElement('p');text.textContent=friendlyError(error);host.append(title,text);});
