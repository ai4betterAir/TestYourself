import {sameChildScope} from './parent-dashboard-model.js';
import {loadAssignmentActivity, renderAssignmentBoard} from './assignment-board.js?v=pilot-20261213';
import {ensureTeacherGroups} from './teacher-groups-api.js';
import {supabase, getProfile, friendlyError, formatDate} from './supabase-client.js?v=profile-setup-fix';
import {examProgrammes, getExamHomeworkBank, makeExamHomework} from './exam-homework-bank.js';
import {subjects, getHomeworkBank, makeHomework} from './homework-bank.js';
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let profile, children = [], classList = [], classMembers = [], bank, bankVersion = 0, busy = false, publishUnconfirmed=false;
const assignmentPreview = new URLSearchParams(location.search).has('homework-preview');
const isExam = () => ['OC','Selective'].includes($('homeworkProgramme')?.value);
const isTeacher = () => profile?.role === 'teacher';
const target = () => isTeacher() ? classList.find(c => c.id === $('homeworkClass')?.value) : children.find(c => c.id === $('homeworkChild')?.value);
function renderClassRecipients() {
  const ids = new Set(classMembers.filter(m => m.class_id === $('homeworkClass').value).map(m => m.student_id));
  const students = children.filter(c => ids.has(c.id));
  $('homeworkStudents').innerHTML = students.length ? students.map(c => `<label class="homework-topic"><input type="checkbox" name="homeworkStudent" value="${c.id}" checked><span>${esc(c.full_name)}</span></label>`).join('') : '<p>No active students enrolled in this class yet.</p>';
}
const $ = id => document.getElementById(id);
const yearLabel = year => year === 'K' ? 'Kindergarten' : 'Year ' + year;
function dueValue() { const date = new Date(Date.now() + 7*864e5); date.setMinutes(date.getMinutes()-date.getTimezoneOffset()); return date.toISOString().slice(0,16); }
function openForm() {
  $('familyHomeworkModal').hidden = false;
  $('homeworkMessage').textContent = '';
  if (isTeacher() ? !classList.length : !children.length) { $('homeworkMessage').textContent = isTeacher() ? 'Create a class and enrol students first.' : 'Link a child and have the connection approved first.'; return; }
  if (isTeacher()) renderClassRecipients();
  updateProgrammes();
  updateTopics();
}
function updateProgrammes() {
  const select=$('homeworkProgramme'),previous=select.value;
  select.innerHTML='<option value="curriculum">School topics</option>'+examProgrammes(target()?.year_level).map(p=>`<option value="${p}">${p==='OC'?'OC preparation':'Selective preparation'}</option>`).join('');
  if([...select.options].some(o=>o.value===previous))select.value=previous;
}
function updateAssignmentDesign() {
  const exam=isExam();
  $('homeworkSubject').closest('label').hidden=exam;
  const mode=$('homeworkMode'),previous=mode.value;
  mode.innerHTML=exam?'<option value="topic">One section</option><option value="mixed">Selected sections</option><option value="full">Full practice set</option>':'<option value="topic">One topic</option><option value="mixed">Mixed topics</option>';
  if([...mode.options].some(o=>o.value===previous))mode.value=previous;
  const count=$('homeworkCount'),oldCount=count.value;
  count.innerHTML=exam&&mode.value==='full'?'<option value="30">30 questions · 10 per section</option>':'<option value="10">10 questions</option><option value="20">20 questions</option>';
  if([...count.options].some(o=>o.value===oldCount))count.value=oldCount;
  $('homeworkBankNote').textContent=exam?'Original Acorn & Shine exam-style questions, not official past papers. A full practice set covers reading, mathematical reasoning and thinking skills; writing is assigned separately.':'Mixed homework combines selected topics within this subject. Small question banks may repeat questions for revision.';
  $('homeworkTopicsLegend').textContent=exam?'Choose your sections':'Choose your topics';
  $('familyHomeworkModal').dataset.programme=exam?$('homeworkProgramme').value:'curriculum';
}
async function updateTopics() {
  updateAssignmentDesign();
  const version = ++bankVersion; bank = null;
  const child = target();
  $('homeworkTopics').textContent = 'Loading topics…'; $('homeworkPublish').disabled = true;
  $('homeworkYear').textContent = child?.year_level ? yearLabel(child.year_level) : 'Set a school year in the student profile or class first.';
  if (!child?.year_level) { $('homeworkTopics').textContent = ''; return; }
  try {
    const loaded = isExam() ? getExamHomeworkBank(child.year_level,$('homeworkProgramme').value) : await getHomeworkBank(child.year_level, $('homeworkSubject').value);
    if (version !== bankVersion) return;
    bank = loaded; const full=isExam()&&$('homeworkMode').value==='full',mixed = $('homeworkMode').value === 'mixed'||full;
    $('homeworkTopics').innerHTML = bank.topics.map((topic,index) => `<label class="homework-topic"><input type="${mixed?'checkbox':'radio'}" name="homeworkTopic" value="${esc(topic.id)}" ${full||index===0?'checked':''} ${full?'disabled':''}><span>${esc(topic.label)}${topic.note?`<small>${esc(topic.note)}</small>`:''}</span></label>`).join('');
    $('homeworkPublish').disabled = !bank.topics.length || busy || publishUnconfirmed || boardLocked;
  } catch(error) { if (version===bankVersion) $('homeworkTopics').textContent=error.message; }
}
async function publish(event) {
  event.preventDefault(); if (busy || !bank || publishUnconfirmed || boardLocked) return;
  const out = $('homeworkMessage'); out.classList.remove('success'); out.textContent='';
  const child = target();
  const topicIds = [...document.querySelectorAll('[name="homeworkTopic"]:checked')].map(node=>node.value);
  const count = Number($('homeworkCount').value), due = new Date($('homeworkDue').value);
  if (!child?.year_level) return out.textContent='Choose a child or class with a school year set.';
  const students = isTeacher() ? [...document.querySelectorAll('[name="homeworkStudent"]:checked')].map(n=>n.value) : [];
  if (isTeacher() && !students.length) return out.textContent='Choose at least one enrolled student.';
  if (!topicIds.length || topicIds.length > count) return out.textContent='Choose 1 to '+count+' topics.';
  if ($('homeworkMode').value==='mixed' && topicIds.length<2) return out.textContent='Choose at least two topics for mixed homework.';
  if (!Number.isFinite(due.getTime()) || due<=new Date()) return out.textContent='Choose a future due date.';
  if(!assignmentPreview&&!window.confirm('Assign '+count+' questions to '+(isTeacher()?students.length+' selected learner(s)':child.full_name||'this learner')+'? Check the recipients and due date before publishing.'))return;
  busy=true; $('homeworkPublish').disabled=true; out.textContent='Preparing homework…';
  try {
    const questions=isExam()?makeExamHomework(bank,topicIds,count):makeHomework(bank,topicIds,count);
    if(assignmentPreview){out.textContent=`Preview ready: ${questions.length} questions · ${isExam()?$('homeworkProgramme').value:$('homeworkSubject').value}. Nothing has been assigned.`;out.classList.add('success');return;}
    const auth=await supabase.auth.getUser();if(auth.error||auth.data?.user?.id!==boardUserId||boardLocked)throw new Error('Your account access changed. Reload the dashboard.');
    const {data,error}=await supabase.rpc(isTeacher() ? 'create_teacher_homework' : 'create_family_homework', {
      ...(isTeacher() ? {class_input:child.id,students_input:students} : {child_input:child.id}), year_input:child.year_level, subject_input:isExam()?$('homeworkProgramme').value:$('homeworkSubject').value,
      topics_input:topicIds, title_input:$('homeworkTitle').value.trim(), instructions_input:$('homeworkInstructions').value.trim(),
      due_input:due.toISOString(), allow_late_input:$('homeworkAllowLate').checked, questions_input:questions
    });
    if(error){if(!error.code||error.status===0||/^PGRST00/.test(error.code))publishUnconfirmed=true;throw error;}
    if(isTeacher()?data!==students.length:typeof data!=='string'||!data){publishUnconfirmed=true;throw new Error('Publication response could not be confirmed.');}
    publishUnconfirmed=true;
    out.classList.add('success'); out.textContent=isTeacher() ? 'Homework assigned to '+students.length+' students. Results will appear here as they submit.' : 'Homework assigned. It is now on your child’s dashboard.';
    await refresh();
    out.textContent+=' Reload the dashboard to create another assignment.';
  } catch(error) { if(publishUnconfirmed){out.textContent='Publication could not be confirmed. Check your assignment board and reload before creating another assignment.';return;} out.textContent=isExam()&&/supported subject|subject_check|questions_check|10 or 20/.test(error.message||'')?'Exam assignments need the exam-homework leaderboard SQL setup. Ask the site owner to apply 202611170002_exam_homework_leaderboard.sql.':friendlyError(error); }
  finally { busy=false; $('homeworkPublish').disabled=!bank||publishUnconfirmed||boardLocked; }
}
function setupModal() {
  const modal=document.createElement('div'); modal.id='familyHomeworkModal'; modal.className='modal'; modal.hidden=true;
  modal.innerHTML=`<section class="modal-card homework-assignment-card" role="dialog" aria-modal="true" aria-labelledby="familyHomeworkTitle"><div class="modal-heading"><h2 id="familyHomeworkTitle">Assign homework</h2><button class="modal-close" id="closeFamilyHomework" type="button" aria-label="Close homework form">×</button></div><div class="homework-builder-intro"><span class="homework-eyebrow">A LITTLE PRACTICE. A BIG STEP FORWARD.</span><p>Choose the right challenge, set a due date and follow their progress.</p></div><form id="familyHomeworkForm" class="dashboard-form"><label>Child<select id="homeworkChild" required>${children.map(c=>`<option value="${c.id}">${esc(c.full_name)}</option>`).join('')}</select></label><p class="notice">School year: <strong id="homeworkYear"></strong> · From the student’s profile.</p><label>Learning pathway<select id="homeworkProgramme"><option value="curriculum">School topics</option></select></label><label>Title<input id="homeworkTitle" required maxlength="120" placeholder="This week’s homework"></label><div class="form-row"><label>Subject<select id="homeworkSubject">${subjects.map(s=>`<option>${s}</option>`).join('')}</select></label><label>Homework type<select id="homeworkMode"><option value="topic">One topic</option><option value="mixed">Mixed topics</option></select></label></div><fieldset><legend id="homeworkTopicsLegend">Choose your topics</legend><div id="homeworkTopics" class="homework-topics"></div></fieldset><p id="homeworkBankNote" class="panel-subtitle">Mixed homework combines selected topics within this subject. Small question banks may repeat questions for revision.</p><div class="form-row"><label>Questions<select id="homeworkCount"><option value="10">10 questions</option><option value="20">20 questions</option></select></label><label>Due date<input id="homeworkDue" type="datetime-local" value="${dueValue()}" required></label></div><label>Instructions<textarea id="homeworkInstructions" maxlength="1000" rows="3"></textarea></label><label class="checkbox-row"><input id="homeworkAllowLate" type="checkbox" checked><span>Allow completion after the due date</span></label><button id="homeworkPublish" class="primary-button" type="submit">Assign to child</button><p id="homeworkMessage" class="form-message" role="status" aria-live="polite"></p></form></section>`;
  document.body.append(modal);
  if (isTeacher()) {
    $('familyHomeworkTitle').textContent='Assign class homework';
    $('homeworkChild').disabled=true; $('homeworkChild').closest('label').hidden=true;
    const classField=document.createElement('label');classField.innerHTML=`Class<select id="homeworkClass" required>${classList.map(c=>`<option value="${c.id}">${esc(c.name)} · ${yearLabel(c.year_level)}</option>`).join('')}</select>`;
    $('familyHomeworkForm').prepend(classField);
    const recipients=document.createElement('fieldset');recipients.innerHTML='<legend>Students · uncheck anyone you do not want to assign</legend><div id="homeworkStudents" class="homework-topics"></div>';
    classField.after(recipients);
    $('homeworkPublish').textContent='Assign to selected students';
    $('homeworkYear').parentElement.lastChild.textContent=' · From the selected class.';
    $('homeworkClass').onchange=()=>{renderClassRecipients();updateProgrammes();updateTopics();};
  }
  $('closeFamilyHomework').onclick=()=>{if(!busy){modal.hidden=true;document.querySelector('[data-family-homework-open]')?.focus();}};
  modal.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!busy){modal.hidden=true;document.querySelector('[data-family-homework-open]')?.focus();}
    if(event.key==='Tab'){const focusable=[...modal.querySelectorAll('button,input,select,textarea,a[href]')].filter(n=>!n.disabled&&!n.closest('[hidden]'));const first=focusable[0],last=focusable.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
  });
  $('homeworkChild').onchange=()=>{updateProgrammes();updateTopics();};
  for(const id of ['homeworkProgramme','homeworkSubject','homeworkMode']) $(id).onchange=updateTopics;
  $('familyHomeworkForm').onsubmit=publish;
}
document.addEventListener('dashboard-access-invalidated',()=>{boardLocked=true;boardRows=[];document.querySelectorAll('[data-family-homework-list]').forEach(n=>n.replaceChildren());});
let boardUserId,refreshing=false,boardRows=[],boardSignature='',boardNotice='',boardChildIds=null,boardLocked=false,boardTeacherKey=null;
function paintBoards(preview=false){
 const selected=$('parentChildScope')?.value||'all';
 const group=$('teacherGroupScope')?.value||'all',learner=$('teacherLearnerScope')?.value||'all';
 const rows=profile.role==='parent'&&selected!=='all'?boardRows.filter(r=>r.student_id===selected):profile.role==='teacher'?boardRows.filter(r=>(group==='all'||r.class_id===group)&&(learner==='all'||r.student_id===learner)):boardRows;
 document.querySelectorAll('[data-family-homework-list]').forEach(host=>renderAssignmentBoard(host,rows,profile.role,{notice:boardNotice,filter:host.dataset.boardFilter||'all',preview}));
}
document.addEventListener('teacher-scope-changed',()=>{if(profile?.role==='teacher'&&!boardLocked)paintBoards(new URLSearchParams(location.search).get('demo')==='teacher');});
document.addEventListener('parent-scope-changed',()=>{if(profile?.role==='parent'&&!boardLocked)paintBoards(new URLSearchParams(location.search).get('demo')==='parent');});

function mountBoards() {
  for(const section of ['overviewSection','workSection']){
    const panel=document.createElement('article');panel.className='panel family-homework-panel';
    panel.innerHTML=`<div class="panel-heading"><div><h2>Assignment board</h2><p class="panel-subtitle">${profile.role==='student'?'See who sent your work, what is due and what you have submitted.':'See new assignments and completed submissions together.'}</p></div>${profile.role!=='student'?'<button class="primary-button" data-family-homework-open type="button">＋ Assign homework</button>':''}</div><p data-assignment-setup role="status"></p><div data-family-homework-list>Loading assignment activity…</div>`;
    $(section)?.prepend(panel);
    panel.querySelector('[data-family-homework-open]')?.addEventListener('click',()=>{if(!$('familyHomeworkModal'))return;openForm();$('closeFamilyHomework').focus();});
  }
}
async function refresh(force=true) {
  if(refreshing||boardLocked)return;refreshing=true;
  try{
    const result=await loadAssignmentActivity(profile.role,boardUserId);
    if(boardLocked)return;
    if(profile.role==='parent'){
      if(boardChildIds!==null&&!sameChildScope(boardChildIds,result.childIds)){boardLocked=true;boardRows=[];document.dispatchEvent(new CustomEvent('parent-access-invalidated'));return;}
      boardChildIds=result.childIds;
      if(result.notice)result.rows=[];
    }
    if(profile.role==='teacher'){
      if(boardTeacherKey!==null&&boardTeacherKey!==result.teacherScopeKey){boardLocked=true;boardRows=[];document.dispatchEvent(new CustomEvent('teacher-access-invalidated'));return;}
      boardTeacherKey=result.teacherScopeKey;
      if(result.notice)result.rows=[];
    }
    const signature=JSON.stringify(result);
    if(force||signature!==boardSignature){
      boardRows=result.rows;boardNotice=result.notice;boardSignature=signature;
      document.dispatchEvent(new CustomEvent('assignment-board-data',{detail:{rows:boardRows,complete:!boardNotice}}));
      paintBoards();
    }
  }catch(error){
    if(profile.role==='parent'||profile.role==='teacher'){boardLocked=true;boardRows=[];document.dispatchEvent(new CustomEvent(profile.role==='parent'?'parent-access-invalidated':'teacher-access-invalidated'));return;}
    boardRows=[];document.dispatchEvent(new CustomEvent('assignment-board-data',{detail:{rows:[],complete:false}}));
    document.querySelectorAll('[data-family-homework-list]').forEach(host=>renderAssignmentBoard(host,[],profile.role,{notice:'Could not refresh assignment activity. Try Refresh.',filter:host.dataset.boardFilter||'all'}));
  }finally{refreshing=false;}
}
async function init() {
  if(assignmentPreview){
    profile={role:'parent',status:'active'};
    children=[{id:'preview-year5',full_name:'Alex · Sample student',year_level:'5'},{id:'preview-year4',full_name:'Jamie · Sample student',year_level:'4'}];
    setupModal();$('familyHomeworkTitle').textContent='Preview an assignment';$('homeworkPublish').textContent='Preview question set';openForm();return;
  }
  const demo=new URLSearchParams(location.search).get('demo');
  if(['student','parent','teacher'].includes(demo)){
    profile={role:demo,status:'active'};mountBoards();
    const samples=[{id:'sample-1',key:'sample-1',kind:'homework',student_id:'sample',student_name:'Alex',teacher_id:'sample-teacher',sender_name:'Ms Taylor',title:'Selective · Reading and reasoning',subject:'Selective',year_level:'5',total:20,due_at:new Date(Date.now()+864e5).toISOString(),allow_late:true},{id:'sample-2',key:'sample-2',kind:'homework',student_id:'sample',student_name:'Alex',...(demo==='teacher'?{teacher_id:'sample-teacher',sender_name:'Ms Taylor'}:{parent_id:'sample-parent',sender_name:'Sam · Guardian'}),title:'Fractions review',subject:'Maths',year_level:'5',total:10,score:8,due_at:new Date(Date.now()+864e5).toISOString(),submitted_at:new Date().toISOString()}];
    if(demo==='student'){samples.forEach(row=>row.student_id='demo-student');}
    if(demo==='parent'){
      samples[0].student_id='demo-student';samples[0].student_name='Alex';
      samples[1].student_id='demo-child-2';samples[1].student_name='Jamie';
    }
    if(demo==='teacher'){
      samples[0].class_id='class-eng';samples[0].teacher_id='demo-user';samples[0].student_id='student-5';samples[0].student_name='Jamie';
      samples[1].class_id='class-4b';samples[1].teacher_id='demo-user';samples[1].student_id='demo-student';samples[1].student_name='Alex';
    }
    boardRows=samples;paintBoards(true);
    document.dispatchEvent(new CustomEvent('assignment-board-data',{detail:{rows:samples,complete:true}}));
    document.querySelectorAll('[data-family-homework-open]').forEach(button=>{button.disabled=true;button.title='Use the assignment builder preview to try this form.';});return;
  }
  if(!supabase)return;
  const {data,error}=await supabase.auth.getUser(); if(error||!data.user)return;
  profile=await getProfile(data.user.id);if(!['student','parent','teacher'].includes(profile.role)||profile.status!=='active')return;
  boardUserId=data.user.id;mountBoards();await refresh();
  document.addEventListener('assignment-board-refresh',()=>refresh());
  window.addEventListener('focus',()=>refresh(false));
  window.addEventListener('storage',event=>{if(event.key==='acorn-assignment-updated')refresh(false);});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh(false);});
  document.querySelectorAll('[data-section="overview"],[data-section="work"]').forEach(button=>button.addEventListener('click',()=>refresh(false)));
  setInterval(()=>{if(!document.hidden)refresh(false);},30000);
  try {
  if(isTeacher()){
    try{await ensureTeacherGroups(supabase);}catch(error){console.warn('Learning groups unavailable:',error.message);}
    const classes=await supabase.from('classes').select('id,name,year_level').eq('teacher_id',data.user.id).is('archived_at',null);if(classes.error)throw classes.error;
    classList=classes.data;
    if(classList.length){
      const members=await supabase.from('class_members').select('class_id,student_id').in('class_id',classList.map(c=>c.id));if(members.error)throw members.error;classMembers=members.data;
      const ids=[...new Set(classMembers.map(m=>m.student_id))];
      if(ids.length){const people=await supabase.from('profiles').select('id,full_name,year_level').in('id',ids).eq('role','student').eq('status','active');if(people.error)throw people.error;children=people.data;}
    }
    setupModal();
  }
  if(profile.role==='parent'){
    const links=await supabase.from('guardian_links').select('student_id').eq('parent_id',data.user.id).eq('status','approved');if(links.error)throw links.error;
    const ids=links.data.map(l=>l.student_id);
    if(ids.length){const result=await supabase.from('profiles').select('id,full_name,year_level').in('id',ids).eq('role','student').eq('status','active');if(result.error)throw result.error;children=result.data;}
    setupModal();
  }
  } catch(error) {
    document.querySelectorAll('[data-assignment-setup]').forEach(node=>node.textContent='The assignment form could not load. Existing assignment results remain available below. '+friendlyError(error));
    document.querySelectorAll('[data-family-homework-open]').forEach(button=>button.disabled=!$('familyHomeworkModal'));
  }
  await refresh();
}
init().catch(error=>{console.error('Family homework:',error.message);});
