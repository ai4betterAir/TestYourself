import {teacherGroups,teacherScope,groupLearners,teacherScopeSignature} from './teacher-dashboard-model.js';
import {parentScope,parentReportRecords,sameChildScope} from './parent-dashboard-model.js';
import {studentWorkSummary,studentWorkState,studentAssignmentHref,studentRows} from './student-dashboard-model.js';
import {summarizeReport} from './progress-report.js?v=20261212';
import {initAvatarEditor} from './profile-avatar.js';
import { ensureTeacherGroups } from './teacher-groups-api.js';
import { supabase, isSupabaseConfigured, showSetupNotice, requireUser, getProfile, formatDate, friendlyError } from './supabase-client.js?v=20260921';

const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
let user, profile, classes = [], classMembers = [], assignments = [], submissions = [], children = [], leaderboardRows = [];
let assignmentBoardRows=null, parentLinks=[], parentSelected='all', parentAccessLocked=false;
let teacherSelected='all',teacherLearner='all',teacherPeople=[],teacherLocked=false;
document.addEventListener('assignment-board-data',event=>{
 if(parentAccessLocked||teacherLocked)return;
 if(event.detail?.complete){assignmentBoardRows=event.detail.rows;applyAssignmentBoardSummary();}
 else if(profile?.role==='parent'){
  assignmentBoardRows=null;
  $('parentScopeStatus').textContent='Assignment activity could not be fully verified. Combined summaries are unavailable until refreshed.';
  renderParent();renderProgress();
 }else if(profile?.role==='teacher'){
  assignmentBoardRows=null;$('teacherScopeStatus').textContent='Assignment activity could not be fully verified. Refresh the assignment board.';renderTeacher();renderProgress();
 }
});
document.addEventListener('parent-access-invalidated',()=>lockParentAccess());
document.addEventListener('teacher-access-invalidated',()=>lockTeacherAccess());
function lockTeacherAccess(){
 if(profile?.role!=='teacher'||demoRole||teacherLocked)return;
 teacherLocked=true;classes=[];classMembers=[];teacherPeople=[];assignments=[];submissions=[];assignmentBoardRows=null;
 document.querySelectorAll('.dashboard-section,.modal,#teacherScopePanel').forEach(n=>{n.hidden=true;});
 for(const id of ['mainAction','workAction','addStudentAction','peopleAction'])$(id).hidden=true;
 $('setupNotice').hidden=false;$('setupNotice').textContent='Teaching access or group membership could not be confirmed. Reload the dashboard to view currently authorised records.';
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Reload dashboard';$('setupNotice').append(link);
}
function lockParentAccess(){
 if(profile?.role!=='parent'||demoRole||parentAccessLocked)return;
 parentAccessLocked=true;children=[];submissions=[];assignments=[];assignmentBoardRows=null;parentLinks=[];
 document.querySelectorAll('.dashboard-section,.modal,#parentScopePanel').forEach(n=>{n.hidden=true;});
 $('setupNotice').hidden=false;$('setupNotice').textContent='Family access could not be confirmed or has changed. Reload or sign in again to view currently authorised records.';
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Reload dashboard';$('setupNotice').append(link);
}

const requestedDemo = new URLSearchParams(location.search).get('demo');
const demoRole = ['student','teacher','parent'].includes(requestedDemo) ? requestedDemo : null;
const normalizeSkillupId = value => { const raw = String(value || '').trim().toUpperCase(); return /^\\d{8}$/.test(raw) ? `SU-${raw}` : raw; };

if (demoRole) {
  renderDemo(demoRole);
} else if (!isSupabaseConfigured || !supabase) {
  showFatal(new Error('Account service unavailable. Please try again later or use guest learning.'));
} else {
  init().catch(showFatal);
}

function renderDemo(role) {
  document.body.dataset.dashboardRole = role;
  const now = Date.now(), iso = offset => new Date(now + offset * 864e5).toISOString();
  const previewRole = role;
  user = {id: role === 'student' ? 'demo-student' : 'demo-user'};
  profile = {id:user.id,full_name:role==='teacher'?'Ms Taylor':role==='parent'?'Jordan’s family':'Jordan Lee',role,status:'active',year_level:'4',skillup_id:role==='student'?'SU-48291735':null,email:null,created_at:iso(-60)};
  classes = [{id:'class-4b',teacher_id:'demo-user',name:'4B Maths',subject:'Maths',year_level:'4',join_code:'UP4B26'},{id:'class-eng',teacher_id:'demo-user',name:'Year 4 English',subject:'English',year_level:'4',join_code:'READ42'}];
  classMembers = [
    {class_id:'class-4b',student_id:'demo-student'},{class_id:'class-4b',student_id:'student-2'},{class_id:'class-4b',student_id:'student-3'},
    {class_id:'class-4b',student_id:'student-4'},{class_id:'class-eng',student_id:'demo-student'},{class_id:'class-eng',student_id:'student-5'}
  ];
  assignments = [
    {id:'fractions-review',teacher_id:'demo-user',class_id:'class-4b',title:'Fractions review',subject:'Maths',resource_url:'practice.html?grade=4',opens_at:iso(-2),due_at:iso(1),allow_late:true,status:'published'},
    {id:'reading-main-idea',teacher_id:'demo-user',class_id:'class-eng',title:'Finding the main idea',subject:'English',resource_url:'english-practice.html?grade=4&skill=reading',opens_at:iso(-1),due_at:iso(4),allow_late:false,status:'published'},
    {id:'vocabulary-context',teacher_id:'demo-user',class_id:'class-eng',title:'Vocabulary in context',subject:'Vocabulary',resource_url:'vocabulary-year4.html',opens_at:iso(-8),due_at:iso(-3),allow_late:true,status:'published'}
  ];
  submissions = role === 'teacher' ? [
    {assignment_id:'fractions-review',student_id:'demo-student',status:'submitted',submitted_at:iso(-.2),score:17,max_score:20},
    {assignment_id:'fractions-review',student_id:'student-2',status:'submitted',submitted_at:iso(-.1),score:14,max_score:20},
    {assignment_id:'fractions-review',student_id:'student-3',status:'graded',submitted_at:iso(-1),score:19,max_score:20},
    {assignment_id:'vocabulary-context',student_id:'student-4',status:'submitted',submitted_at:iso(-3),score:5,max_score:6},
    {assignment_id:'vocabulary-context',student_id:'student-5',status:'submitted',submitted_at:iso(-4),score:4,max_score:6}
  ] : [
    {assignment_id:'vocabulary-context',student_id:'demo-student',status:'graded',submitted_at:iso(-4),score:5,max_score:6},
    {assignment_id:'reading-main-idea',student_id:'demo-student',status:'submitted',submitted_at:iso(-.4),score:4,max_score:6}
  ];
  if (previewRole === 'student') {
    const scored = submissions.filter(item => item.student_id === 'demo-student' && item.max_score);
    const answered = scored.reduce((sum, item) => sum + Number(item.max_score || 0), 0);
    const marks = scored.reduce((sum, item) => sum + Number(item.score || 0), 0);
    const mark = answered ? Math.round(marks / answered * 100) : 0;
    leaderboardRows = [
      {student_id:'student-2',display_name:'Aisha K.',average_percent:94,completed_tests:8,total_points:752,badge_level:'Platinum',rank_position:1},
      {student_id:'demo-student',display_name:profile.full_name,average_percent:mark || 85,completed_tests:scored.length || 2,total_points:marks || 17,badge_level:(mark || 85)>=90?'Platinum':(mark || 85)>=80?'Gold':'Silver',rank_position:2},
      {student_id:'student-3',display_name:'Noah R.',average_percent:81,completed_tests:6,total_points:486,badge_level:'Gold',rank_position:3},
      {student_id:'student-4',display_name:'Mia T.',average_percent:76,completed_tests:5,total_points:380,badge_level:'Silver',rank_position:4}
    ];
  } else if (previewRole === 'parent') {
    children = [{id:'demo-student',full_name:'Alex',year_level:'4'},{id:'demo-child-2',full_name:'Jamie',year_level:'5'}];parentLinks=children.map(c=>({student_id:c.id,status:'approved'}));
  } else children = [];
  if(previewRole==='teacher')teacherPeople=[{id:'demo-student',full_name:'Alex'},{id:'student-2',full_name:'Aisha'},{id:'student-3',full_name:'Noah'},{id:'student-4',full_name:'Mia'},{id:'student-5',full_name:'Jamie'}];
  $('userName').textContent = profile.full_name;
  $('userRole').textContent = previewRole === 'student' ? `Student preview · ${profile.skillup_id || 'ID pending'}` : previewRole === 'parent' ? 'Parent / guardian preview' : `${previewRole} preview`;
  $('profileName').value = profile.full_name;
  $('profileYear').value = profile.year_level || '4';
  $('profileYearField').hidden = previewRole !== 'student';
  renderStudentIdentity();
  configureRole();
  render();
  ['mainAction','workAction','addStudentAction'].forEach(id => { $(id).hidden = true; $(id).style.display = 'none'; });
  if (previewRole === 'teacher') {
    $('mainAction').hidden = false;
    $('mainAction').style.display = '';
    $('mainAction').disabled = true;
    $('mainAction').title = 'Create assignments from an active teacher account.';
  }
  $('peopleAction').hidden = false;
  $('peopleAction').style.display = '';
  if (previewRole === 'teacher') { $('peopleAction').hidden = true; $('peopleAction').style.display = 'none'; }
  $('setupNotice').hidden = true;
  $('statusBanner').hidden = false;
  $('statusBanner').className = 'status-banner preview';
  $('statusBanner').innerHTML = `<span><strong>Preview mode</strong> — realistic sample information, with no account or personal data.</span><span class="preview-switch"><a class="${role==='student'?'active':''}" href="dashboard.html?demo=student">Student</a><a class="${role==='teacher'?'active':''}" href="dashboard.html?demo=teacher">Teacher</a><a class="${role==='parent'?'active':''}" href="dashboard.html?demo=parent">Parent</a></span>`;
  document.querySelectorAll('.quick-action[type="button"], .quick-action:not(a)').forEach(button => { button.disabled = true; });
  document.querySelectorAll('#profileForm input,#profileForm select,#profileForm button').forEach(control => { control.disabled = true; });
  $('profileMessage').textContent = 'Profile editing is disabled in preview mode.';
  $('signOut').textContent = 'Exit preview';
  bindDemoEvents();
}

function bindDemoEvents() {
  document.querySelectorAll('.dashboard-nav button').forEach(button => button.addEventListener('click',()=>showSection(button.dataset.section, button.textContent)));
  $('mobileNav').onclick=()=> $('sidebar').classList.toggle('open');
  $('signOut').onclick=()=>{ location.href='accounts.html'; };
  if($('copySkillupId')) $('copySkillupId').onclick=copyStudentSkillupId;
  document.addEventListener('click', event => { const opener=event.target.closest('[data-open]'); if(opener) openModal(opener.dataset.open); const closer=event.target.closest('[data-close]'); if(closer) closeModal(closer.dataset.close); });
  if($('peopleAction')) $('peopleAction').onclick=()=>openModal('familyModal');
}

async function init() {
  user = await requireUser();
  if (!user) return;
  profile = await getProfile(user.id);
  if (profile.status !== 'active') throw new Error('Your account is not active. Contact Support.');
  if (['admin', 'masteradmin'].includes(user.app_metadata?.role)) {
    location.replace('masteradmin.html');
    return;
  }
  document.body.dataset.dashboardRole = profile.role || 'student';
  $('userName').textContent = profile.full_name;
  $('userRole').textContent = profile.role === 'student' ? `Student · ${profile.skillup_id || 'ID pending'}` : profile.role === 'parent' ? 'Parent / guardian' : profile.role;
  $('profileName').value = profile.full_name || '';
  $('profileYear').value = profile.year_level || '1';
  $('profileYearField').hidden = profile.role !== 'student';
  initAvatarEditor(user,profile,supabase);
  renderStudentIdentity();
  if (profile.role === 'teacher' && profile.status !== 'active') {
    $('statusBanner').className = 'status-banner pending';
    $('statusBanner').hidden = false;
    $('statusBanner').textContent = profile.status === 'suspended'
      ? 'Your teacher account is suspended. Contact the site owner for help.'
      : 'Your teacher account is not active. Contact support for assistance.';
  }
  if (profile.role === 'teacher' && profile.status === 'active') {
    try { await ensureTeacherGroups(supabase); }
    catch { $('statusBanner').hidden=false; $('statusBanner').className='status-banner pending'; $('statusBanner').textContent='Learning groups could not be prepared. Please contact support if this continues.'; }
  }
  await loadRoleData();
  configureRole(); render(); bindEvents();
  if(profile.role==='parent'){
    const verify=async()=>{if(parentAccessLocked)return;try{
      const auth=await supabase.auth.getUser();if(auth.error||auth.data?.user?.id!==user.id)throw new Error('Session changed');
      const links=studentRows(await supabase.from('guardian_links').select('student_id,status').eq('parent_id',user.id),'Family connections');
      const ids=links.filter(l=>l.status==='approved').map(l=>l.student_id);
      const active=ids.length?studentRows(await supabase.from('profiles').select('id').in('id',ids).eq('role','student').eq('status','active'),'Linked learners'):[];
      if(!sameChildScope(active.map(c=>c.id),children.map(c=>c.id)))lockParentAccess();
    }catch{lockParentAccess();}};
    window.addEventListener('focus',verify);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verify();});
    supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==user.id))lockParentAccess();});
  }
  if(profile.role==='teacher'){
    supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==user.id))lockTeacherAccess();});
  }
  if (new URLSearchParams(location.search).get('section') === 'people') showSection('people', $('peopleNav').textContent);
}

async function loadRoleData() {
  if (profile.role === 'teacher') {
    const groups = await supabase.from('classes').select('*').eq('teacher_id', user.id).is('archived_at',null).order('created_at');
    if(groups.error)throw groups.error;
    classes=groups.data||[];
    const classIds=classes.map(item=>item.id);
    if(classIds.length){
      const members=await supabase.from('class_members').select('class_id,student_id,joined_at').in('class_id',classIds);
      if(members.error)throw members.error;
      classMembers=studentRows(members,'Group membership');
      const ids=[...new Set(classMembers.map(m=>m.student_id))];
      if(ids.length)teacherPeople=studentRows(await supabase.from('profiles').select('id,full_name,year_level').in('id',ids).eq('role','student').eq('status','active'),'Current learners');
    }
    const work=await supabase.from('assignments').select('*').eq('teacher_id',user.id).order('due_at',{ascending:false});
    if(work.error)throw work.error;
    assignments=work.data||[];
    if(assignments.length){
      const scores=await supabase.from('submissions').select('*').in('assignment_id',assignments.map(item=>item.id));
      if(scores.error)throw scores.error;
      submissions=scores.data||[];
    }
  } else if (profile.role === 'student') {
    try { localStorage.setItem('tyProfile', JSON.stringify({
      studentName: profile.full_name,
      grade: profile.year_level || '1',
      guest: false,
      cloudAccount: true,
      createdAt: profile.created_at
    })); } catch { /* Optional local learning profile must not block cloud dashboard. */ }
    const [membership,work,results]=await Promise.all([
      supabase.from('class_members').select('class_id,student_id,joined_at').eq('student_id',user.id),
      supabase.from('assignments').select('*').order('due_at',{ascending:true}),
      supabase.from('submissions').select('*').eq('student_id',user.id)
    ]);
    classMembers=studentRows(membership,'Your classes');
    assignments=studentRows(work,'Your assignments');
    submissions=studentRows(results,'Your results');
    const classIds=classMembers.map(item=>item.class_id);
    classes=classIds.length?studentRows(await supabase.from('classes').select('*').in('id',classIds),'Your class details'):[];
    // Ranking is optional and never blocks access to assigned learning.
    try{const result=await supabase.rpc('get_student_leaderboard',{year_level_input:profile.year_level||'1',period_input:'all'});leaderboardRows=result.error?[]:(result.data||[]);}catch{leaderboardRows=[];}

  } else if (profile.role === 'parent') {
    const links = await supabase.from('guardian_links').select('student_id,status,created_at').eq('parent_id', user.id);
    parentLinks=studentRows(links,'Family connections');
    const ids = [...new Set(parentLinks.filter(item=>item.status==='approved').map(item => item.student_id))];
    if (ids.length) {
      const result = await supabase.from('profiles').select('id,full_name,year_level').in('id', ids).eq('role','student').eq('status','active');
      if (result.error) throw result.error;
      children = studentRows(result,'Linked children').filter(c=>ids.includes(c.id));
      if (children.length) {
        const work = await supabase.from('assignments').select('*').order('due_at', { ascending: true });
        if (work.error) throw work.error;
        assignments = work.data || [];
        const scores = await supabase.from('submissions').select('*').in('student_id', children.map(child=>child.id));
        if (scores.error) throw scores.error;
        submissions = scores.data || [];
      }
    }
  }
}

function configureRole() {
  const teacher = profile.role === 'teacher', student = profile.role === 'student';
  $('profileNameLabel').textContent = student ? 'Preferred learning name' : 'Full name';
  $('profileName').autocomplete = student ? 'nickname' : 'name';
  $('profileNameHelp').textContent = student ? 'Use a first name or nickname rather than your full legal name.' : 'Enter your own name.';
  $('portalRole').textContent = profile.role === 'parent' ? 'Parent / guardian' : profile.role[0].toUpperCase() + profile.role.slice(1);
  const leaderboardLink = document.querySelector('.dashboard-resource[href="leaderboard.html"]');
  if (leaderboardLink) leaderboardLink.hidden = !student;
  $('portalSignOut').onclick = () => $('signOut').click();
  $('pageTitle').textContent = teacher ? 'Teacher dashboard' : student ? 'Student dashboard' : 'Parent dashboard';
  $('welcomeText').textContent = teacher
    ? 'See where your class is progressing and who needs support.'
    : student ? 'Your next learning step starts here.' : 'Follow your child’s progress and find their next learning step.';
  const overviewNav = document.querySelector('[data-section="overview"]');
  if (overviewNav) overviewNav.textContent = student ? 'Dashboard' : 'Overview';

  $('workNav').textContent = teacher ? 'Assignments' : student ? 'My work' : 'Children’s work';
  $('peopleNav').textContent = teacher ? 'Groups & students' : student ? 'My classes' : 'My children';
  $('mainAction').hidden = !teacher || profile.status !== 'active';
  $('mainAction').textContent = '＋ Create assignment';
  $('mainAction').dataset.open = 'assignmentModal';
  $('workAction').hidden = !teacher || profile.status !== 'active';
  $('workAction').textContent = '＋ Create assignment';
  $('workAction').dataset.open = 'assignmentModal';
  $('peopleAction').hidden = false;
  $('peopleAction').textContent = teacher ? '＋ Create group' : student ? 'Join a class' : 'Link a child';
  $('peopleAction').dataset.open = teacher ? 'classModal' : student ? 'joinModal' : 'familyModal';
  $('addStudentAction').hidden = !teacher || profile.status !== 'active';
  $('addStudentAction').textContent = '＋ Add student';
  $('addStudentAction').dataset.open = 'addStudentModal';
  $('workTitle').textContent = teacher ? 'Assignments' : student ? 'My work' : 'Children’s work';
  $('peopleTitle').textContent = teacher ? 'Groups and students' : student ? 'My classes' : 'My children';
  $('peopleSubtitle').textContent = teacher ? 'Manage classes, batches, subjects and student requests' : student ? 'Classes you have joined' : 'Read-only progress for linked children';
  configureParentScope();configureTeacherScope();
}

function configureParentScope(){
 const panel=$('parentScopePanel'),select=$('parentChildScope');
 panel.hidden=profile.role!=='parent';
 if(panel.hidden)return;
 if(parentSelected!=='all'&&!children.some(c=>c.id===parentSelected))parentSelected='all';
 select.replaceChildren(new Option('All linked children','all'),...children.map(c=>new Option(c.full_name||'Learner',c.id)));
 select.value=parentSelected;select.disabled=!children.length;
 $('parentScopeStatus').textContent=children.length?'Select a learner or view the family together. Writing inbox shows all linked learners.':'No active approved child connections yet.';
 select.onchange=()=>{parentSelected=select.value;
   document.dispatchEvent(new CustomEvent('parent-scope-changed',{detail:{childId:parentSelected}}));
   renderParent();renderProgress();applyAssignmentBoardSummary();
 };
}
function configureTeacherScope(){
 const panel=$('teacherScopePanel'),group=$('teacherGroupScope'),learner=$('teacherLearnerScope');
 panel.hidden=profile.role!=='teacher';if(panel.hidden)return;
 const owned=teacherGroups(classes,user.id);
 group.replaceChildren(new Option('All active groups','all'),...owned.map(g=>new Option(g.name||'Learning group',g.id)));
 group.value=teacherSelected;group.disabled=!owned.length;
 function populateLearners(){
   const ids=new Set(groupLearners(classMembers,classes,user.id,teacherSelected));
   const people=teacherPeople.filter(c=>ids.has(c.id));
   if(!people.some(c=>c.id===teacherLearner))teacherLearner='all';
   learner.replaceChildren(new Option('All learners','all'),...people.map(c=>new Option(c.full_name||'Learner',c.id)));
   learner.value=teacherLearner;learner.disabled=!people.length;
 }
 function changed(){
   document.dispatchEvent(new CustomEvent('teacher-scope-changed',{detail:{groupId:teacherSelected,studentId:teacherLearner}}));
   renderTeacher();renderProgress();applyAssignmentBoardSummary();
 }
 group.onchange=()=>{teacherSelected=group.value;teacherLearner='all';populateLearners();changed();};
 learner.onchange=()=>{teacherLearner=learner.value;changed();};populateLearners();
 $('teacherScopeStatus').textContent='Assignment summaries include your active groups and recorded results. Learner selector lists current active members; the writing inbox and connection roster remain unfiltered.';
}
function scopedTeacherRows(){
 if(!assignmentBoardRows)return null;
 return teacherScope(assignmentBoardRows,classes,user.id,teacherSelected,teacherLearner);
}
function scopedChildren(){return children.filter(c=>parentSelected==='all'||c.id===parentSelected);}
function render() {
  if (profile.role === 'teacher') renderTeacher();
  else if (profile.role === 'student') renderStudent();
  else renderParent();
  renderWork(); renderPeople(); renderProgress();
  applyAssignmentBoardSummary();
}

function applyAssignmentBoardSummary() {
  if(!profile||!assignmentBoardRows)return;
  const rows=profile.role==='parent'?parentScope(assignmentBoardRows,children,parentSelected):assignmentBoardRows,complete=rows.filter(r=>r.submitted_at),scored=complete.filter(r=>r.score!=null&&Number.isFinite(Number(r.score))&&Number.isFinite(Number(r.total))&&Number(r.total)>0&&Number(r.score)>=0&&Number(r.score)<=Number(r.total));
  const pending=rows.filter(r=>!r.submitted_at),overdue=pending.filter(r=>new Date(r.due_at)<new Date());
  const average=scored.length?Math.round(scored.reduce((sum,r)=>sum+Number(r.score)/Number(r.total)*100,0)/scored.length):0;
  const marks=scored.reduce((sum,r)=>sum+Number(r.score),0),total=scored.reduce((sum,r)=>sum+Number(r.total),0);
  const adapted=scored.map(r=>({assignment_id:r.id,student_id:r.student_id,subject:r.subject,score:r.score,max_score:r.total,submitted_at:r.submitted_at}));
  if(profile.role==='teacher'){
    renderTeacher();renderProgress();
    $('workContent').innerHTML='<p class="panel-subtitle">Use the assignment board above to review work for the selected group or learner. Closed and scheduled work are separate from work to do.</p>';
    return;
  }else if(profile.role==='parent'){
    renderParent();renderProgress();
    $('workContent').innerHTML='<p class="panel-subtitle">Use the assignment board above to filter and review work for the selected learner.</p>';
    return;
  }else{
    const summary=studentWorkSummary(rows);
    const rank=leaderboardRows.find(r=>r.student_id===user?.id)?.rank_position||'—';
    metrics([{label:'Acorn & Shine mark',value:total?Math.round(marks/total*100)+'/100':'—',note:'Reported accuracy — not independently verified'},{label:'Available marks',value:total,note:'Completed scored work'},{label:'Marks achieved',value:marks,note:'Recorded marks'},{label:'Leaderboard rank',value:rank,note:'Provisional year-level ranking'}]);
    $('insightPanel').innerHTML=total?`<strong>${Math.round(marks/total*100)}/100 Acorn & Shine mark</strong>Based on recorded scores; not a verified curriculum assessment. Keep going with the work on your board.`:'<strong>Your next learning step</strong>Open an assignment from your board to get started.';
  }
  if(profile.role==='student'){
    const summary=studentWorkSummary(rows);
    const outstanding=$('studentOutstanding');
    if(outstanding)outstanding.innerHTML='<h3>Outstanding assignments ('+summary.actionable.length+')</h3><p class="panel-subtitle">'+summary.scheduled+' scheduled · '+summary.closed+' closed · '+summary.overdue+' overdue</p>'+ (summary.actionable.length?'<div class="task-list">'+summary.actionable.slice(0,4).map(r=>'<article class="task-card"><div><h3>'+esc(r.title)+'</h3><p>Due '+esc(formatDate(r.due_at,true))+'</p></div><button type="button" class="secondary-button" data-show-student-work>My work</button></article>').join('')+'</div>':empty('You are all caught up','New work will appear on your assignment board.'));
    outstanding?.querySelectorAll('[data-show-student-work]').forEach(b=>b.onclick=()=>showSection('work',$('workNav').textContent));
    $('progressPanel').innerHTML=scoreSummary(adapted);
    $('fullProgress').innerHTML='<div class="metric-grid"><article class="metric"><span>Submitted</span><strong>'+summary.completed.length+'</strong><small>Recorded assignments</small></article><article class="metric"><span>Weighted accuracy</span><strong>'+(summary.accuracy===null?'—':summary.accuracy+'%')+'</strong><small>Reported marks</small></article><article class="metric"><span>To do</span><strong>'+summary.actionable.length+'</strong><small>Open or overdue</small></article><article class="metric"><span>Past due</span><strong>'+summary.overdue+'</strong><small>Still accepting work</small></article></div><h2>Progress by subject</h2>'+subjectProgress(adapted)+'<h2>Recent scored submissions</h2>'+scoreSummary(adapted)+'<p class="panel-subtitle">Recorded assignment scores only; practice history is separate and scores are not independently verified.</p>';
    $('workContent').innerHTML='<p class="panel-subtitle">Use the assignment board above to open work, filter submissions and review results.</p>';
    return;
  }
  if(profile.role!=='student'){
    $('primaryPanelTitle').textContent='Recent assignment activity';
    const recent=[...rows].sort((a,b)=>new Date(b.submitted_at||b.created_at||b.due_at)-new Date(a.submitted_at||a.created_at||a.due_at)).slice(0,6);
    $('primaryPanel').innerHTML=recent.length?`<div class="task-list">${recent.map(r=>`<article class="task-card"><div><h3>${esc(r.title)}</h3><p>${esc(r.student_name)} · ${r.submitted_at?'Submitted '+formatDate(r.submitted_at,true):'Due '+formatDate(r.due_at,true)}</p></div><strong>${r.submitted_at?(r.score!=null&&r.total?Number(r.score)+'/'+Number(r.total):'Received'):'To do'}</strong></article>`).join('')}</div>`:empty('No assigned work yet','Assignments and submitted results will appear here.');
  }
  $('progressPanel').innerHTML=profile.role==='student'?scoreSummary(adapted):subjectProgress(adapted);
  $('fullProgress').innerHTML=`<div class="metric-grid"><article class="metric"><span>Completed</span><strong>${complete.length}</strong><small>Submitted assignments</small></article><article class="metric"><span>Average accuracy</span><strong>${scored.length?average+'%':'—'}</strong><small>Scored work</small></article><article class="metric"><span>Still to do</span><strong>${pending.length}</strong><small>Assigned work</small></article><article class="metric"><span>Past due</span><strong>${overdue.length}</strong><small>Not submitted</small></article></div>${scoreSummary(adapted)}`;
  $('workContent').innerHTML='<p class="panel-subtitle">Use the assignment board above to open work, filter submissions and review results.</p>';
}

function assignmentState(item, submission) {
  if (submission?.status === 'graded') return 'graded';
  if (submission?.submitted_at) return 'submitted';
  const now = Date.now(), opens = item.opens_at ? new Date(item.opens_at).getTime() : 0, due = item.due_at ? new Date(item.due_at).getTime() : Infinity;
  if (opens > now) return 'scheduled';
  if (due < now) return 'overdue';
  return 'open';
}

function metrics(items) { $('metricGrid').innerHTML = items.map(item => `<article class="metric"><span>${esc(item.label)}</span><strong>${esc(item.value)}</strong><small>${esc(item.note || '')}</small></article>`).join(''); }

function renderTeacher() {
 if(teacherLocked)return;
 const groups=teacherGroups(classes,user.id,teacherSelected);
 const learnerIds=new Set(groupLearners(classMembers,classes,user.id,teacherSelected));
 const activePeople=teacherPeople.filter(p=>learnerIds.has(p.id)&&(teacherLearner==='all'||p.id===teacherLearner));
 const rows=scopedTeacherRows(),summary=rows?studentWorkSummary(rows):null;
 metrics([{label:'Active groups',value:groups.length,note:'Selected learning groups'},{label:'Active learners',value:activePeople.length,note:'Current active members'},{label:'To complete',value:summary?summary.actionable.length:'—',note:'Open or overdue learner work'},{label:'Submissions',value:summary?summary.completed.length:'—',note:'Recorded results'}]);
 $('primaryPanelTitle').textContent='Learning group overview';
 $('primaryPanel').innerHTML=groups.length?'<div class="task-list">'+groups.map(g=>{
  const gr=rows?studentWorkSummary(rows.filter(r=>r.class_id===g.id)):null;
  const ids=new Set(groupLearners(classMembers,classes,user.id,g.id));
  const count=activePeople.filter(p=>ids.has(p.id)).length;
  return '<article class="task-card"><div><h3>'+esc(g.name)+'</h3><p>'+count+' active learners · '+(gr?gr.actionable.length+' to do · '+gr.completed.length+' submitted':'Assignment summary unavailable')+'</p><p>'+(gr?.accuracy==null?'No recorded scored results':gr.accuracy+'% weighted recorded accuracy')+'</p></div><button class="secondary-button" type="button" data-teacher-focus="'+esc(g.id)+'">View group</button></article>';
 }).join('')+'</div>':empty('No active learning groups','Create a group to organise learners.');
 $('primaryPanel').querySelectorAll('[data-teacher-focus]').forEach(b=>b.onclick=()=>{$('teacherGroupScope').value=b.dataset.teacherFocus;$('teacherGroupScope').onchange();showSection('work',$('workNav').textContent);});
 $('progressPanel').innerHTML=rows?subjectProgress(parentReportRecords(rows)):empty('Combined progress unavailable','Refresh the assignment board.');
 $('progressPanel').closest('.panel').querySelector('h2').textContent='Group progress by subject';
 $('quickActions').innerHTML='<button class="quick-action" data-open="assignmentModal"><strong>Create an assignment</strong><span>Choose content, group and due date</span></button><button class="quick-action" data-open="addStudentModal"><strong>Add connected student</strong><span>Place an already connected learner into a group</span></button><button class="quick-action" data-open="classModal"><strong>Create a learning group</strong><span>Set up a class, batch or subject group</span></button>';
 if(demoRole)$('quickActions').querySelectorAll('button').forEach(b=>b.disabled=true);
 $('insightPanel').innerHTML=summary?'<strong>'+summary.completed.length+' submitted · '+summary.overdue+' overdue</strong>Review individual results and support learners without ranking them.':'<strong>Assignment data unavailable</strong>Refresh the assignment board to view the combined results.';
}

function adaptiveSubjectSuggestions(records, year) {
  if(!year)return '<strong>Choose your school year</strong><p>Set your year level to explore suitable learning activities.</p><a class="primary-link" href="learning.html">Learning Hub</a>';
  const names={maths:'Maths',english:'English',science:'Science'};
  const groups={maths:[],english:[],science:[]};
  const latest=new Map();
  records.filter(validProgressScore).filter(x=>x.assignment_id && Number.isFinite(Date.parse(x.submitted_at))).forEach(x=>{
    const old=latest.get(x.assignment_id);
    if(!old||Date.parse(x.submitted_at)>Date.parse(old.submitted_at))latest.set(x.assignment_id,x);
  });
  for(const x of latest.values()){
    let key=String(x.subject||assignments.find(a=>a.id===x.assignment_id)?.subject||'').trim().toLowerCase();
    if(key==='mathematics')key='maths';
    if(Object.prototype.hasOwnProperty.call(groups,key))groups[key].push(x);
  }
  const suggestions=Object.keys(names).map(key=>{
    const rows=groups[key].sort((a,b)=>Date.parse(b.submitted_at)-Date.parse(a.submitted_at)).slice(0,5);
    const max=rows.reduce((s,x)=>s+Number(x.max_score),0);
    const score=max?rows.reduce((s,x)=>s+Number(x.score),0)/max*100:0;
    const enough=rows.length>=3 && max>=20;
    const priority=enough?(score<70?0:score<85?1:3):2;
    const message=!enough?'Explore this subject; more results are needed for a personalised suggestion.':score<70?'Review examples and practise familiar skills.':score<85?'Consolidate your skills with more practice.':'Try a new topic or a suitable challenge.';
    return {key,priority,message,count:rows.length};
  }).sort((a,b)=>a.priority-b.priority);
  return '<strong>Suggested subject activities</strong><div class="task-list">'+suggestions.map(x=>'<article class="task-card"><div><h3>'+names[x.key]+'</h3><p>'+esc(x.message)+'</p><small>'+x.count+' recent scored assignments</small></div><a class="primary-link" href="subject.html?year='+encodeURIComponent(year)+'&amp;subject='+x.key+'">Explore</a></article>').join('')+'</div><p>Suggestions use up to five recent distinct scored assignments per subject. They are optional, not a mastery assessment or a change to your year level.</p>';
}

function renderStudent() {
  const byAssignment = new Map(submissions.map(item => [item.assignment_id, item]));
  const open = assignments.filter(item => ['waiting','overdue'].includes(studentWorkState({...item,submitted_at:byAssignment.get(item.id)?.submitted_at})));
  const complete = submissions.filter(item => item.submitted_at);
  const scored = complete.filter(item => item.score != null && Number.isFinite(Number(item.score)) && Number.isFinite(Number(item.max_score)) && Number(item.max_score)>0 && Number(item.score)>=0 && Number(item.score)<=Number(item.max_score));
  const questionsAnswered = scored.reduce((sum,item) => sum + Number(item.max_score || 0), 0);
  const marksAchieved = scored.reduce((sum,item) => sum + Number(item.score || 0), 0);
  const weightedMark = questionsAnswered ? Math.round(marksAchieved / questionsAnswered * 100) : 0;
  const average = scored.length ? Math.round(scored.reduce((sum,item) => sum + Number(item.score)/Number(item.max_score)*100,0)/scored.length) : 0;
  const ownRow = leaderboardRows.find(row => row.student_id === user.id);
  const rank = ownRow?.rank_position || '—';
  metrics([{label:'Acorn & Shine mark',value:questionsAnswered ? `${weightedMark}/100` : '—',note:'Reported accuracy — not independently verified'},{label:'Questions answered',value:questionsAnswered,note:'Reported maximum marks'},{label:'Marks achieved',value:marksAchieved,note:'Total correct marks'},{label:'Leaderboard rank',value:rank,note:'Year-level ranking'}]);
  const year = ['K','1','2','3','4','5','6'].includes(String(profile.year_level)) ? String(profile.year_level) : '';
  const learningUrl = year ? 'learning.html?year='+encodeURIComponent(year) : 'learning.html';
  $('primaryPanelTitle').textContent = 'Your next learning step';
  $('primaryPanel').innerHTML = '<div class="task-list"><article class="task-card"><div><h3>Continue your practice</h3><p>Resume a saved session or choose a new topic.</p></div><a class="primary-link" href="'+(demoRole?'practice.html?preview=1':'practice.html')+'">Open practice</a></article><article class="task-card"><div><h3>'+esc(year==='K'?'Kindergarten learning':year?'Year '+year+' learning':'Choose your school year')+'</h3><p>Explore Maths, English and Science.</p></div><a class="primary-link" href="'+learningUrl+'">Learn</a></article></div><div id="studentOutstanding"><h3>Outstanding assignments ('+open.length+')</h3>'+taskCards(open.slice(0,4),byAssignment)+'</div>';
  $('progressPanel').innerHTML = scoreSummary(scored);
  $('quickActions').innerHTML = `<a class="quick-action" href="${learningUrl}"><strong>My year-level learning</strong><span>Explore subjects for your school year</span></a><a class="quick-action" href="${demoRole?'practice.html?preview=1':'practice.html'}"><strong>My practice</strong><span>Continue a saved session or choose another topic</span></a><button class="quick-action" data-open="joinModal"><strong>Join a class</strong><span>Use the code from your teacher</span></button><button class="quick-action" data-open="familyModal"><strong>Parent connections</strong><span>Share your Acorn & Shine ID and approve parent requests</span></button>`;
  $('insightPanel').innerHTML = adaptiveSubjectSuggestions(scored, year);
}
function renderParent() {
  if(parentAccessLocked)return;
  const learners=scopedChildren();
  const rows=assignmentBoardRows?parentScope(assignmentBoardRows,children,parentSelected):null;
  const summary=rows?studentWorkSummary(rows):null;
  const mark=summary?.accuracy==null?'—':summary.accuracy+'%';
  metrics([{label:'Linked children',value:learners.length,note:parentSelected==='all'?'Active approved connections':'Selected learner'},{label:'To do',value:summary?summary.actionable.length:'—',note:'Open or overdue work'},{label:'Submitted',value:summary?summary.completed.length:'—',note:'Family and class work'},{label:'Weighted accuracy',value:mark,note:'Recorded marks; not verified assessment'}]);
  $('primaryPanelTitle').textContent='Family learning overview';
  $('primaryPanel').innerHTML=learners.length?'<div class="task-list">'+learners.map(c=>{
    const data=rows?studentWorkSummary(rows.filter(r=>r.student_id===c.id)):null;
    return '<article class="task-card"><div><h3>'+esc(c.full_name||'Learner')+'</h3><p>'+esc(c.year_level==='K'?'Kindergarten':c.year_level?'Year '+c.year_level:'Year not set')+' · '+(data?data.actionable.length+' to do · '+data.completed.length+' submitted':'Assignment summary unavailable')+'</p><p>'+ (data?.accuracy==null?'No scored results available':data.accuracy+'% weighted recorded accuracy')+'</p></div><button class="secondary-button" type="button" data-parent-focus="'+esc(c.id)+'">View learner</button></article>';
  }).join('')+'</div>':empty('No child linked yet','Ask your child for their Acorn & Shine ID and send a connection request.');
  $('primaryPanel').querySelectorAll('[data-parent-focus]').forEach(b=>b.onclick=()=>{$('parentChildScope').value=b.dataset.parentFocus;$('parentChildScope').onchange();showSection('work',$('workNav').textContent);});
  $('progressPanel').innerHTML=rows?subjectProgress(parentReportRecords(rows)):empty('Combined progress unavailable','Refresh the assignment board to load family and teacher work.');
  $('progressPanel').closest('.panel').querySelector('h2').textContent='Learning progress';
  $('quickActions').innerHTML='<button class="quick-action" data-open="familyModal"><strong>Link a child by Acorn &amp; Shine ID</strong><span>Enter the ID shown in your child’s dashboard</span></button><a class="quick-action" href="parents.html"><strong>Parent guide</strong><span>Help with learning without adding pressure</span></a>';
  $('insightPanel').innerHTML=learners.length?'<strong>'+esc(learners.length===1?learners[0].full_name:'Family summary')+'</strong>Focus first on open or overdue work, then celebrate completion and effort.':'<strong>Connect securely</strong>Use your child’s ID to request a connection. Approval is not independent verification of parental responsibility.';
}

function assignmentTable(list, teacher = false) {
  if (!list.length) return empty('No assignments yet', teacher ? 'Create the first assignment for a class.' : 'New work from your teacher will appear here.');
  return `<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Assignment</th><th>Due</th><th>Status</th>${teacher?'<th>Submitted</th>':'<th>Score</th>'}</tr></thead><tbody>${list.map(item => { const related = submissions.filter(x=>x.assignment_id===item.id), own = related.find(x=>x.student_id===user.id); const state=assignmentState(item,own); return `<tr><td><div class="item-title">${esc(item.title)}</div><div class="item-sub">${esc(item.subject || 'Acorn & Shine activity')}</div></td><td>${formatDate(item.due_at,true)}</td><td><span class="status-pill ${state}">${state}</span></td><td>${teacher?`${related.filter(x=>x.submitted_at).length} received`:(own?.max_score?`${own.score}/${own.max_score}`:'—')}</td></tr>`}).join('')}</tbody></table></div>`;
}

function taskCards(list, byAssignment, parentView = false) {
  if (!list.length) return empty('You are all caught up','There is no current work needing attention.');
  return `<div class="task-list">${list.map(item => { const sub=byAssignment.get(item.id), state=assignmentState(item,sub); const href=parentView||demoRole?null:studentAssignmentHref(item.resource_url,item.id,location.href); return `<article class="task-card"><div><h3>${esc(item.title)}</h3><p>${formatDate(item.due_at,true)} · <span class="status-pill ${state}">${state}</span></p></div>${parentView||!href?'':`<a class="primary-link" href="${esc(href)}">${sub?.submitted_at?'Review':'Start'}</a>`}</article>`}).join('')}</div>`;
}

function validProgressScore(item) {
  return !!item.submitted_at && item.score != null && Number.isFinite(Number(item.score)) && Number.isFinite(Number(item.max_score)) && Number(item.max_score)>0 && Number(item.score)>=0 && Number(item.score)<=Number(item.max_score);
}

function subjectProgress(list) {
  const groups = new Map();
  list.filter(validProgressScore).forEach(item => {
    const assignment = assignments.find(row => row.id === item.assignment_id);
    const subject = item.subject || assignment?.subject || 'Learning';
    const group = groups.get(subject) || {score: 0, total: 0, count: 0};
    group.score += Number(item.score || 0);
    group.total += Number(item.max_score);
    group.count++;
    groups.set(subject, group);
  });
  if (!groups.size) return empty('No scored work yet', 'Subject results will appear after a completed activity.');
  return '<p class="panel-subtitle">Weighted accuracy from recorded submissions</p>' + [...groups].map(([subject, result]) => {
    const percent = Math.max(0, Math.min(100, Math.round(result.score / result.total * 100)));
    return `<div class="subject-progress-row"><b>${esc(subject)} <small>(${result.count})</small></b><div class="progress-bar"><span style="width:${percent}%"></span></div><strong>${percent}%</strong></div>`;
  }).join('');
}

function scoreSummary(list) {
  const scored = list.filter(item => item.submitted_at && item.score != null && Number.isFinite(Number(item.score)) && Number.isFinite(Number(item.max_score)) && Number(item.max_score)>0 && Number(item.score)>=0 && Number(item.score)<=Number(item.max_score)).sort((a,b)=>new Date(b.submitted_at)-new Date(a.submitted_at)).slice(0,6);
  if (!scored.length) return empty('No scored work yet','Accuracy and progress will appear after a scored submission.');
  return `<div class="task-list">${scored.map(item=>{const pct=Math.round(Number(item.score)/Number(item.max_score)*100);return `<div><div class="panel-heading"><span class="item-title">${formatDate(item.submitted_at)}</span><strong>${pct}%</strong></div><div class="progress-bar"><span style="width:${pct}%"></span></div></div>`}).join('')}</div>`;
}

function renderWork() { $('workContent').innerHTML = assignmentTable(assignments, profile.role === 'teacher'); }

function renderPeople() {
  if (profile.role === 'teacher') {
    $('peopleContent').innerHTML = classes.length ? `<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Learning group</th><th>Year</th><th>Students</th><th>Join code</th></tr></thead><tbody>${classes.map(c=>`<tr><td class="item-title">${esc(c.name)}<small class="item-sub">${esc(c.group_type || 'class')} · ${esc(c.programme || 'K6')}</small></td><td>Year ${esc(c.year_level)}</td><td>${classMembers.filter(m=>m.class_id===c.id).length}</td><td><strong>${esc(c.join_code)}</strong></td></tr>`).join('')}</tbody></table></div>` : empty('No classes yet','Create a class to receive a private student join code.');
  } else if (profile.role === 'student') {
    $('peopleContent').innerHTML = classes.length ? `<div class="task-list">${classes.map(c=>`<article class="task-card"><div><h3>${esc(c.name)}</h3><p>${esc(c.subject)} · Year ${esc(c.year_level)}</p></div><span class="status-pill active">Joined</span></article>`).join('')}</div>` : empty('You have not joined a class','Ask your teacher for a six-character class code.');
  } else {
    $('peopleContent').innerHTML=(children.length?'<div class="task-list">'+children.map(c=>'<article class="task-card"><div><h3>'+esc(c.full_name)+'</h3><p>'+esc(c.year_level==='K'?'Kindergarten':c.year_level?'Year '+c.year_level:'Year not set')+'</p></div><span class="status-pill active">Linked</span></article>').join('')+'</div>':empty('No active child linked','Enter your child’s Acorn & Shine ID to send a connection request.'))+
    '<h3>Connection status</h3><p class="panel-subtitle">'+parentLinks.filter(l=>l.status==='pending').length+' pending · '+parentLinks.filter(l=>l.status==='revoked').length+' withdrawn or declined</p><p>Only approved active learners appear in reports. Contact Support for help managing a connection.</p>';

  }
}

function learningMilestones(records) {
  const completed = records.filter(x=>x.student_id===user.id && x.submitted_at && Number.isFinite(Date.parse(x.submitted_at)));
  const unique = new Map();
  completed.forEach(x=>{if(x.assignment_id){const old=unique.get(x.assignment_id);if(!old||Date.parse(x.submitted_at)>Date.parse(old.submitted_at))unique.set(x.assignment_id,x);}});
  const work=[...unique.values()];
  const scored=work.filter(validProgressScore);
  const days=new Set(work.map(x=>new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(x.submitted_at))));
  const subjects=new Set(scored.map(x=>String(x.subject||assignments.find(a=>a.id===x.assignment_id)?.subject||'').trim().toLowerCase()).filter(x=>['maths','mathematics','english','science'].includes(x)).map(x=>x==='mathematics'?'maths':x));
  const badgeIds=['first-steps','learning-explorer','steady-learner','learning-routine','subject-explorer','careful-thinker'];
  const badges=[
    ['First steps','Complete your first assignment',work.length,1],
    ['Learning explorer','Complete 5 different assignments',work.length,5],
    ['Steady learner','Complete 10 different assignments',work.length,10],
    ['Learning routine','Submit work on 3 different days',days.size,3],
    ['Subject explorer','Record scored work in Maths, English and Science',subjects.size,3],
    ['Careful thinker','Achieve at least 80% on 3 different assignments',scored.filter(x=>Number(x.score)/Number(x.max_score)>=0.8).length,3]
  ];
  return '<article class="panel"><h2>My learning milestones</h2><p class="panel-subtitle">Personal milestones from recorded assignments. Learn at your own pace.</p><div class="task-list">'+badges.map(([name,description,count,target],i)=>'<article class="task-card"><div><h3>'+esc(name)+'</h3><p>'+esc(description)+'</p><div class="progress-bar"><span style="width:'+Math.min(100,count/target*100)+'%"></span></div><small>'+Math.min(count,target)+' / '+target+'</small></div><span class="status-pill '+(count>=target?'graded':'open')+'">'+(count>=target?'Earned':'In progress')+'</span>'+(count>=target?'<a href="achievement-certificate.html?milestone='+badgeIds[i]+(demoRole?'&amp;demo=1':'')+'">'+(demoRole?'Sample certificate':'Print celebration certificate')+'</a>':'')+'</article>').join('')+'</div><p class="panel-subtitle">Calculated from current records; not permanent awards or verified mastery. Certificates are optional personal keepsakes, not verified credentials.</p></article>';
}

function reportSummary(records,days,now) {
  const result=summarizeReport(records,days,now);
  return '<p class="panel-subtitle">'+result.rows.length+' distinct learner assignments · '+result.scored.length+' scored · '+(result.accuracy===null?'No scored results':result.accuracy+'% weighted accuracy ('+result.marks+' / '+result.max+' marks)')+'</p>'+subjectProgress(result.scored);
}
function roleProgressReports(days,now) {
  if(profile.role==='parent'){
    const learners=scopedChildren();
    if(!assignmentBoardRows)return empty('Combined report unavailable','Refresh the assignment board first.');
    const records=parentReportRecords(parentScope(assignmentBoardRows,children,parentSelected));
    return learners.length?learners.map(child=>'<section class="report-unit"><h3>'+esc(child.full_name||'Learner')+'</h3><p>'+esc(child.year_level==='K'?'Kindergarten':child.year_level?'Year '+child.year_level:'Year not set')+'</p>'+reportSummary(records.filter(x=>x.student_id===child.id),days,now)+'</section>').join(''):empty('No linked children','Approved active child connections will appear here.');
  }
  if(profile.role==='teacher'){
    const rows=scopedTeacherRows();
    if(!rows)return empty('Combined report unavailable','Refresh the assignment board first.');
    return teacherGroups(classes,user.id,teacherSelected).map(group=>{
      const ids=new Set(groupLearners(classMembers,classes,user.id,group.id));
      const current=teacherPeople.filter(p=>ids.has(p.id)&&(teacherLearner==='all'||p.id===teacherLearner));
      const records=parentReportRecords(rows.filter(r=>r.class_id===group.id));
      const individual=current.map(p=>'<section class="report-unit"><h4>'+esc(p.full_name||'Learner')+'</h4>'+reportSummary(records.filter(r=>r.student_id===p.id),days,now)+'</section>').join('');
      return '<section class="report-unit"><h3>'+esc(group.name)+'</h3><p>'+current.length+' current active learners · recorded group work includes historical submissions where still authorised</p>'+reportSummary(records,days,now)+individual+'</section>';
    }).join('')||empty('No active groups','Create a learning group to view its progress.');
  }
  return '';
}
function renderAdultReports(){
  const panel=$('adultReports');
  if(!panel)return;
  panel.hidden=!['parent','teacher'].includes(profile.role);
  if(panel.hidden){$('adultReportContent').replaceChildren();return;}
  const select=$('adultReportPeriod');
  const render=()=>{
    const days=[0,7,30].includes(Number(select.value))?Number(select.value):7;
    const now=Date.now();
    $('adultReportContent').innerHTML='<h2>Acorn &amp; Shine — '+(profile.role==='parent'?'Individual child reports':'Learning group reports')+'</h2><p>'+ (demoRole?'DEMONSTRATION — fictional data · ':'')+ (days?'Last '+days+' days (rolling)':'All available dates')+' · Prepared '+esc(new Date(now).toLocaleDateString('en-AU'))+'</p>'+roleProgressReports(days,now)+'<p class="panel-subtitle">Latest submission per learner and assignment within the selected period. Only available assignment records; not all learning activity, curriculum mastery or verified assessment. Keep this report private.</p>';
  };
  select.onchange=render;
  $('printAdultReport').onclick=()=>{
    if(panel.hidden||parentAccessLocked||teacherLocked||(['parent','teacher'].includes(profile.role)&&!assignmentBoardRows)||!document.getElementById('progressSection').classList.contains('active'))return;
    document.body.classList.add('print-adult-report');
    try{window.print();}finally{document.body.classList.remove('print-adult-report');}
  };
  render();
}

function renderProgress() {
  if(profile.role==='teacher'){
    const rows=scopedTeacherRows(),data=rows?studentWorkSummary(rows):null;
    $('fullProgress').innerHTML=data?'<div class="metric-grid"><article class="metric"><span>Submitted</span><strong>'+data.completed.length+'</strong></article><article class="metric"><span>Weighted accuracy</span><strong>'+(data.accuracy===null?'—':data.accuracy+'%')+'</strong></article><article class="metric"><span>To do</span><strong>'+data.actionable.length+'</strong></article><article class="metric"><span>Overdue</span><strong>'+data.overdue+'</strong></article></div><h2>Progress by subject</h2>'+subjectProgress(parentReportRecords(rows))+'<p class="panel-subtitle">Combined teacher-assigned homework and activity results; recorded marks, not independent assessments.</p>':empty('Progress unavailable','Refresh the assignment board.');
    renderAdultReports();return;
  }
  if(profile.role==='parent'){
    const rows=assignmentBoardRows?parentScope(assignmentBoardRows,children,parentSelected):null;
    const data=rows?studentWorkSummary(rows):null;
    $('fullProgress').innerHTML=data?'<div class="metric-grid"><article class="metric"><span>Submitted</span><strong>'+data.completed.length+'</strong></article><article class="metric"><span>Weighted accuracy</span><strong>'+(data.accuracy===null?'—':data.accuracy+'%')+'</strong></article><article class="metric"><span>To do</span><strong>'+data.actionable.length+'</strong></article><article class="metric"><span>Overdue</span><strong>'+data.overdue+'</strong></article></div><h2>Progress by subject</h2>'+subjectProgress(parentReportRecords(rows))+'<p class="panel-subtitle">Family and teacher assignment results. Scores are recorded, not independently verified.</p>':empty('Progress unavailable','Refresh the assignment board.');
    renderAdultReports();return;
  }
  const completed = submissions.filter(item=>item.submitted_at);
  const list = completed.filter(validProgressScore);
  const total = list.reduce((s,x)=>s+Number(x.max_score),0);
  const marks = list.reduce((s,x)=>s+Number(x.score),0);
  const average = total ? Math.round(marks/total*100) : 0;
  const dueById = new Map(assignments.map(x=>[x.id,x.due_at]));
  const dated = completed.filter(x=>dueById.get(x.assignment_id) && Number.isFinite(Date.parse(dueById.get(x.assignment_id))) && Number.isFinite(Date.parse(x.submitted_at)));
  const onTime = dated.filter(x=>Date.parse(x.submitted_at)<=Date.parse(dueById.get(x.assignment_id))).length;
  const student = profile.role==='student';
  const focus = !student?'—':total?(average>=80?'Extend':'Review'):'Start';
  $('fullProgress').innerHTML = `<div class="metric-grid"><article class="metric"><span>Completed</span><strong>${completed.length}</strong><small>Recorded submissions</small></article><article class="metric"><span>Weighted accuracy</span><strong>${total?average+'%':'—'}</strong><small>${marks} of ${total} available marks</small></article><article class="metric"><span>On-time submissions</span><strong>${dated.length?Math.round(onTime/dated.length*100)+'%':'—'}</strong><small>${dated.length?onTime+' of '+dated.length+' dated submissions':'No dated submissions'}</small></article><article class="metric"><span>Current focus</span><strong>${focus}</strong><small>${student?'Suggested next step':'See learner results'}</small></article></div><article class="panel"><h2>Progress by subject</h2>${subjectProgress(list)}</article><article class="panel"><h2>Recent scored submissions</h2>${scoreSummary(list)}</article>${student?learningMilestones(submissions):''}<p class="panel-subtitle">Based on available recorded submissions, not all learning activity or a curriculum mastery assessment. On-time rate excludes unsubmitted work.</p>`;
  renderAdultReports();
}

function empty(title,text){return `<div class="empty-state"><strong>${esc(title)}</strong>${esc(text)}</div>`}

function bindEvents() {
  document.querySelector('#assignmentModal .secondary-button').textContent = 'Cancel';
  document.querySelectorAll('.dashboard-nav button').forEach(button => button.addEventListener('click',()=>showSection(button.dataset.section, button.textContent)));
  document.addEventListener('click', event => {
    const opener=event.target.closest('[data-open]'); if(opener) openModal(opener.dataset.open);
    const closer=event.target.closest('[data-close]'); if(closer) closeModal(closer.dataset.close);
  });
  $('mobileNav').onclick=()=> $('sidebar').classList.toggle('open');
  $('signOut').onclick=async()=>{const b=$('signOut');b.disabled=true;try{const {error}=await supabase.auth.signOut();if(error)throw error;location.replace('sign-in.html');}catch{showFatal(new Error('Sign-out could not be confirmed. Please retry before leaving a shared device.'));}finally{b.disabled=false;}};
  $('profileForm').addEventListener('submit', saveProfile);
  $('classForm').addEventListener('submit', createClass);
  const updateGroupYear = () => { const programme=$('classProgramme').value; const allowed=programme==='Selective'?['5','6']:programme==='NAPLAN3'?['3']:programme==='NAPLAN5'?['5']:programme==='OC4'?['4']:['K','1','2','3','4','5','6']; for(const option of $('classYear').options){option.disabled=!allowed.includes(option.value);option.hidden=option.disabled;} if(!allowed.includes($('classYear').value)) $('classYear').value=allowed[0]; };
  $('classProgramme').addEventListener('change',updateGroupYear); updateGroupYear();
  $('assignmentForm').addEventListener('submit', createAssignment);
  $('assignmentClass').addEventListener('change', renderRecipients);
  $('recipientMode').addEventListener('change', renderRecipients);
  $('joinForm').addEventListener('submit', joinClass);
  $('addStudentForm').addEventListener('submit', addStudentBySkillupId);
  $('copySkillupId').addEventListener('click', copyStudentSkillupId);
}

function showSection(name,title){document.querySelectorAll('.dashboard-section').forEach(x=>x.classList.toggle('active',x.id===`${name}Section`));document.querySelectorAll('.dashboard-nav button').forEach(x=>x.classList.toggle('active',x.dataset.section===name));$('pageTitle').textContent=title;$('sidebar').classList.remove('open')}
function openModal(id){$(id).hidden=false;if(id==='assignmentModal')prepareAssignment();if(id==='addStudentModal')prepareAddStudent();if(id==='familyModal')renderFamilyModal()}
function closeModal(id){$(id).hidden=true}

function renderStudentIdentity(){
  const card=$('studentIdentityCard');
  if(!card)return;
  const isStudent=profile?.role==='student';
  card.hidden=!isStudent;
  if(!isStudent)return;
  $('studentSkillupId').textContent=profile.skillup_id || 'ID pending';
}

async function copyStudentSkillupId(){
  const value=profile?.skillup_id;
  if(!value)return;
  try{
    await navigator.clipboard.writeText(value);
    $('copySkillupId').textContent='Copied';
    setTimeout(()=>$('copySkillupId').textContent='Copy ID',1200);
  }catch{
    window.prompt('Copy your Acorn & Shine ID:',value);
  }
}

function prepareAddStudent(){
  $('addStudentClass').innerHTML='<option value="">Choose a class</option>'+classes.map(c=>`<option value="${c.id}">${esc(c.name)} · Year ${esc(c.year_level)}</option>`).join('');
  $('addStudentSkillupId').value='';
  $('addStudentMessage').textContent='';
}

async function addStudentBySkillupId(event){
  event.preventDefault();
  const out=$('addStudentMessage'),button=event.currentTarget.querySelector('button[type="submit"]');
  if(button.disabled)return;
  out.classList.remove('success');out.textContent='';
  if(profile.role!=='teacher'||profile.status!=='active'){out.textContent='An active teacher account is required.';return;}
  const group=$('addStudentClass').value,identifier=$('addStudentSkillupId').value.trim();
  if(!classes.some(item=>item.id===group)||!identifier){out.textContent='Choose your learning group and enter a student email or ID.';return;}
  button.disabled=true;
  try{
    // Convenience check only: server-side enforcement is required independently.
    const {data: roster,error: rosterError}=await supabase.rpc('list_teacher_students');
    if(rosterError)throw rosterError;
    const typed=identifier.toLowerCase();
    const normalId=/^\d{8}$/.test(typed)?'su-'+typed:typed;
    if(!Array.isArray(roster)||!roster.some(row=>String(row.email||'').toLowerCase()===typed||String(row.skillup_id||'').toLowerCase()===normalId)){
      out.textContent='No connected student matches. Ask the learner to invite you or join using your class code.';return;
    }
    const {error}=await supabase.rpc('add_student_to_group_by_identifier',{class_input:group,identifier_input:identifier});
    if(error)throw error;
    out.classList.add('success');out.textContent='Student added to the class.';
    location.reload();
  }catch(error){out.textContent=friendlyError(error);}
  finally{button.disabled=false;}
}

function prepareAssignment(){ $('assignmentClass').innerHTML='<option value="">Choose a class</option>'+classes.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');const due=new Date(Date.now()+7*864e5);due.setMinutes(due.getMinutes()-due.getTimezoneOffset());$('assignmentDue').value=due.toISOString().slice(0,16);renderRecipients() }

async function getStudentProfiles(ids){if(!ids.length)return[];const {data=[]}=await supabase.from('profiles').select('id,full_name,year_level').in('id',ids);return data}
let recipientRenderVersion=0;
async function renderRecipients(){
  const version=++recipientRenderVersion,box=$('recipientList'),classId=$('assignmentClass').value;
  box.hidden=true;box.innerHTML='';
  if($('recipientMode').value!=='selected'||!classId)return;
  const ids=[...new Set(classMembers.filter(x=>x.class_id===classId).map(x=>x.student_id))];
  box.hidden=false;box.textContent='Loading students…';
  try{
    const people=await getStudentProfiles(ids);
    if(version!==recipientRenderVersion||$('assignmentClass').value!==classId||$('recipientMode').value!=='selected')return;
    const allowed=people.filter(x=>ids.includes(x.id));
    box.innerHTML=allowed.length?allowed.map(x=>`<label><input type="checkbox" name="recipient" value="${esc(x.id)}"><span>${esc(x.full_name)}</span></label>`).join(''):empty('No students in this class','Share the class code first.');
  }catch(error){if(version===recipientRenderVersion)box.textContent='Could not load students. Choose the class again.';}
}

async function createClass(event){
  event.preventDefault();
  const out=$('classMessage'),button=event.currentTarget.querySelector('button[type="submit"]');
  if(button.disabled)return;
  out.classList.remove('success');out.textContent='';
  if(profile.role!=='teacher'||profile.status!=='active'){out.textContent='An active teacher account is required.';return;}
  const name=$('className').value.trim();
  if(!name||name.length>80){out.textContent='Enter a group name of 1 to 80 characters.';return;}
  button.disabled=true;
  try{
    const {error}=await supabase.from('classes').insert({teacher_id:user.id,name,subject:$('classSubject').value,year_level:$('classYear').value,group_type:$('classGroupType').value,programme:$('classProgramme').value});
    if(error)throw error;
    out.classList.add('success');out.textContent='Learning group created.';location.reload();
  }catch(error){out.textContent=friendlyError(error);}
  finally{button.disabled=false;}
}

async function createAssignment(event){
  event.preventDefault();
  const out=$('assignmentMessage'),button=event.currentTarget.querySelector('button[type="submit"]');
  if(button.disabled)return;
  out.classList.remove('success');out.textContent='';
  if(profile.role!=='teacher'||profile.status!=='active'){out.textContent='An active teacher account is required.';return;}
  const classId=$('assignmentClass').value,cls=classes.find(item=>item.id===classId),title=$('assignmentTitle').value.trim();
  const opens=$('assignmentOpens').value?new Date($('assignmentOpens').value):new Date(),due=new Date($('assignmentDue').value);
  if(!cls||!title||title.length>120){out.textContent='Choose your class and enter an assignment title.';return;}
  if(!Number.isFinite(+opens)||!Number.isFinite(+due)||due<=opens||due<=new Date()){out.textContent='The due date must be in the future and after the opening date.';return;}
  if($('recipientMode').value!=='class'){out.textContent='Individual-recipient publishing is temporarily unavailable while secure assignment publishing is reviewed. Use the homework builder if available, or choose the whole class only if intended.';return;}
  if(!window.confirm('Publish this assignment to everyone in '+cls.name+'?'))return;
  button.disabled=true;
  try{
    const {error}=await supabase.from('assignments').insert({teacher_id:user.id,class_id:classId,title,instructions:$('assignmentInstructions').value.trim(),subject:cls.subject||'Acorn & Shine',resource_url:$('assignmentResource').value,opens_at:opens.toISOString(),due_at:due.toISOString(),allow_late:$('allowLate').checked,status:'published'});
    if(error)throw error;
    out.classList.add('success');out.textContent='Assignment published.';location.reload();
  }catch(error){out.textContent=friendlyError(error);}
  finally{button.disabled=false;}
}

async function joinClass(event){event.preventDefault();const out=$('joinMessage');const {error}=await supabase.rpc('join_class_by_code',{code_input:$('joinCode').value.trim().toUpperCase()});if(error)return out.textContent=friendlyError(error);out.classList.add('success');out.textContent='Class joined.';setTimeout(()=>location.reload(),500)}

async function renderFamilyModal(){
  const box=$('familyContent');
  if (demoRole) {
    box.innerHTML = '<p>Family links are managed from your signed-in account.</p><a class="primary-button" href="sign-in.html">Sign in</a>';
    return;
  }
  if(!supabase){box.textContent='Account service unavailable.';return;}

  if(profile.role==='student'){
    const id=profile.skillup_id || 'ID pending';
    const {data:requests,error}=await supabase.rpc('list_pending_guardian_requests');
    const links=await supabase.from('guardian_links').select('parent_id,created_at').eq('student_id',user.id).eq('status','approved');
    const approved=links.data||[];
    box.innerHTML=`
      <div class="skillup-share-card">
        <span>YOUR PERMANENT SKILLUP ID</span>
        <strong>${esc(id)}</strong>
        <p>Keep this ID private. Ask a trusted parent or guardian before sharing it with an adult you know.</p>
        <button class="secondary-button" id="copyFamilySkillupId" type="button">Copy Acorn & Shine ID</button>
      </div>
      <div class="connection-requests">
        <h3>Parent connection requests</h3><p>Ask a trusted adult to help you check each request. Approval lets the linked account see your learning information; it does not verify parental responsibility.</p>
        ${error?'<p class="form-message">'+esc(friendlyError(error))+'</p>':(requests||[]).length?requests.map(r=>`<article class="connection-request"><div><b>${esc(r.full_name||'Parent account')}</b><span>Wants to connect to your learning progress</span></div><div><button class="secondary-button approve-parent" data-parent="${esc(r.parent_id)}" type="button">Approve</button><button class="danger-button decline-parent" data-parent="${esc(r.parent_id)}" type="button">Decline</button></div></article>`).join(''):'<p class="panel-subtitle">No pending requests.</p>'}
      </div><div class="connection-requests"><h3>Approved family connections</h3><p>Ask a trusted adult for help if you no longer want an account to see your learning information. Removing a connection does not delete school records.</p>${links.error?'<p>Connections could not load. Try reopening this panel.</p>':approved.length?approved.map((r,i)=>`<article class="connection-request"><div><b>Approved parent connection ${i+1}</b><span>Linked ${esc(formatDate(r.created_at))} · Reference ending ${esc(String(r.parent_id).slice(-6))}</span></div><button class="danger-button revoke-parent" data-parent="${esc(r.parent_id)}" type="button">Withdraw access</button></article>`).join(''):'<p>No approved family connections.</p>'}<p>For help identifying an account, <a href="support.html">contact Support</a>.</p></div>`;
    const copy=$('copyFamilySkillupId');
    if(copy)copy.onclick=copyStudentSkillupId;
    box.querySelectorAll('.approve-parent,.decline-parent,.revoke-parent').forEach(button=>{
      button.onclick=async()=>{
        if(button.disabled)return;
        if(button.classList.contains('approve-parent')&&!window.confirm('Only approve an adult you know and trust, with help from your parent or guardian. Allow this account to see your learning progress?'))return;
        if(button.classList.contains('revoke-parent')&&!window.confirm('Withdraw this family connection? This account will no longer be able to access your learning records through this link.'))return;
        const controls=button.closest('.connection-request').querySelectorAll('button');
        controls.forEach(control=>control.disabled=true);
        const {error:respondError}=await supabase.rpc('respond_guardian_link',{
          parent_uuid_input:button.dataset.parent,
          approve_input:button.classList.contains('approve-parent')
        });
        if(respondError){controls.forEach(control=>control.disabled=false);return alert(friendlyError(respondError));}
        await renderFamilyModal();
      };
    });
  }else if(profile.role==='parent'){
    box.innerHTML=`
      <form id="claimFamilyForm" class="dashboard-form">
        <div class="skillup-id-help"><span>SKILLUP ID</span><strong>Ask your child for the ID shown on their dashboard.</strong><p>Example: SU-48291735. For this request method, the learner must approve the connection. Only request access if you have parental responsibility or appropriate authorisation. Approval is not independent verification.</p></div>
        <label>Child’s Acorn & Shine ID<input id="familySkillupId" required maxlength="11" autocomplete="off" style="text-transform:uppercase" placeholder="SU-48291735"></label>
        <button class="primary-button" type="submit">Send connection request</button>
        <p id="familyMessage" class="form-message"></p>
      </form>`;
    $('claimFamilyForm').onsubmit=async event=>{
      event.preventDefault();
      const out=$('familyMessage');
      out.classList.remove('success');
      const button=event.currentTarget.querySelector('button[type="submit"]');
      if(button.disabled)return;
      const id=normalizeSkillupId($('familySkillupId').value);
      if(!/^SU-[0-9]{8}$/.test(id)){out.textContent='Enter a valid Acorn & Shine ID, such as SU-48291735.';return;}
      button.disabled=true;
      try{
        const {error}=await supabase.rpc('request_guardian_link_by_skillup_id',{skillup_id_input:id});
        if(error)throw error;
        out.textContent='Request sent. Your child needs to approve it from their dashboard.';
        out.classList.add('success');
      }catch(error){out.textContent=friendlyError(error);}
      finally{button.disabled=false;}
    };
  }else{
    box.innerHTML='<p>Family connections are available from student and parent accounts.</p>';
  }
}

async function saveProfile(event){
  event.preventDefault();
  const button=$('profileForm').querySelector('button[type="submit"]'), out=$('profileMessage');
  if(button.disabled)return;
  const name=$('profileName').value.trim();
  out.classList.remove('success');
  if(!name || name.length>80){out.textContent='Enter a name of 1 to 80 characters.';return;}
  const updates={full_name:name,updated_at:new Date().toISOString()};
  if(profile.role==='student'){
    const year=$('profileYear').value;
    if(!['K','1','2','3','4','5','6'].includes(year)){out.textContent='Choose a valid school year.';return;}
    updates.year_level=year;
  }
  button.disabled=true;
  try{
    const {data,error}=await supabase.from('profiles').update(updates).eq('id',user.id).select('id').maybeSingle();
    if(error)throw error;
    if(!data)throw new Error('Profile could not be updated. Please sign in again.');
    out.textContent='Profile updated. Refreshing your dashboard…';
    out.classList.add('success');
    location.reload();
  }catch(error){out.textContent=friendlyError(error);}
  finally{button.disabled=false;}
}
function showFatal(error){$('setupNotice').hidden=false;$('setupNotice').textContent=friendlyError(error)}
