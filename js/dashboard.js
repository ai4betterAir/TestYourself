import {mountRegion,regionValues} from './education-region.js';
import {reminderSummary,profileChanges} from './dashboard-finish-model.js';
import {progressAnalytics,recommendations,scoreValid,subjectName} from './learning-analytics.js';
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
let analyticsPeriod=0;
let atomicPublicationReady=false,activityCloseReady=false,activityManagementBusy=false;
let dashboardLocked=false,reminderConnections=null,reminderCheck=0,accountCheckBusy=false,modalReturn=null;
let assignmentBoardRows=null, parentLinks=[], parentSelected='all', parentAccessLocked=false;
let teacherSelected='all',teacherLearner='all',teacherPeople=[],teacherLocked=false;
document.addEventListener('assignment-board-data',event=>{
 if(dashboardLocked||parentAccessLocked||teacherLocked)return;
 if(event.detail?.complete){assignmentBoardRows=event.detail.rows;applyAssignmentBoardSummary();}
 else if(profile?.role==='student'){
  assignmentBoardRows=null;renderProgress();$('insightPanel').textContent='Combined assignment data is unavailable. Refresh your assignment board for personalised suggestions.';
 }else if(profile?.role==='parent'){
  assignmentBoardRows=null;
  $('parentScopeStatus').textContent='Assignment activity could not be fully verified. Combined summaries are unavailable until refreshed.';
  renderParent();renderProgress();
 }else if(profile?.role==='teacher'){
  assignmentBoardRows=null;$('teacherScopeStatus').textContent='Assignment activity could not be fully verified. Refresh the assignment board.';renderTeacher();renderProgress();
 }
 renderReminders();
});
document.addEventListener('parent-access-invalidated',()=>lockParentAccess());
document.addEventListener('teacher-access-invalidated',()=>lockTeacherAccess());
function lockTeacherAccess(){
 if(profile?.role!=='teacher'||demoRole||teacherLocked)return;
 teacherLocked=true;lockDashboard('Teaching access or group membership could not be confirmed. Reload the dashboard.');classes=[];classMembers=[];teacherPeople=[];assignments=[];submissions=[];assignmentBoardRows=null;
 document.querySelectorAll('.dashboard-section,.modal,#teacherScopePanel').forEach(n=>{n.hidden=true;});
 for(const id of ['mainAction','workAction','addStudentAction','peopleAction'])$(id).hidden=true;
 $('setupNotice').hidden=false;$('setupNotice').textContent='Teaching access or group membership could not be confirmed. Reload the dashboard to view currently authorised records.';
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Reload dashboard';$('setupNotice').append(link);
}
function lockParentAccess(){
 if(profile?.role!=='parent'||demoRole||parentAccessLocked)return;
 parentAccessLocked=true;lockDashboard('Family access could not be confirmed or has changed. Reload the dashboard.');children=[];submissions=[];assignments=[];assignmentBoardRows=null;parentLinks=[];
 document.querySelectorAll('.dashboard-section,.modal,#parentScopePanel').forEach(n=>{n.hidden=true;});
 $('setupNotice').hidden=false;$('setupNotice').textContent='Family access could not be confirmed or has changed. Reload or sign in again to view currently authorised records.';
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Reload dashboard';$('setupNotice').append(link);
}

function lockDashboard(message){
 if(dashboardLocked)return;
 dashboardLocked=true;++reminderCheck;assignmentBoardRows=null;reminderConnections=null;
 document.querySelectorAll('.dashboard-section,.modal,#teacherScopePanel,#parentScopePanel,#studentIdentityCard,#mainAction').forEach(n=>n.hidden=true);
 $('userName').textContent='Account unavailable';$('userRole').textContent='Sign in again';
 $('reminderContent').replaceChildren();
 $('activityManagement').hidden=true;
 $('activityManagementContent').replaceChildren();
 $('activityManagementStatus').textContent='';
 $('refreshActivityManagement').disabled=true;
 document.dispatchEvent(new CustomEvent('dashboard-access-invalidated'));
 $('setupNotice').hidden=false;$('setupNotice').textContent=message;
 const link=document.createElement('a');link.href='dashboard.html';link.textContent=' Reload dashboard';$('setupNotice').append(link);
}
async function verifyDashboardAccount(){
 if(dashboardLocked||!user||!profile)throw new Error('Account access unavailable.');
 const auth=await supabase.auth.getUser();
 if(dashboardLocked||auth.error||auth.data?.user?.id!==user.id)throw new Error('Your account session changed.');
 const result=await supabase.rpc('current_role');
 if(dashboardLocked||result.error||result.data!==profile.role)throw new Error('Account role or status could not be confirmed.');
}
async function recheckAccount(){
 if(demoRole||dashboardLocked||accountCheckBusy)return;
 accountCheckBusy=true;
 try{await verifyDashboardAccount();await refreshConnectionReminders();}
 catch{lockDashboard('Account access could not be confirmed. Sign in again.');}
 finally{accountCheckBusy=false;}
}
function reminderRows(){
 if(!assignmentBoardRows)return null;
 if(profile.role==='parent')return parentScope(assignmentBoardRows,children,parentSelected);
 if(profile.role==='teacher')return scopedTeacherRows();
 return assignmentBoardRows.filter(r=>r.student_id===user.id);
}
function renderReminders(){
 if(!profile||dashboardLocked||parentAccessLocked||teacherLocked)return;
 $('reminderPanel').hidden=false;
 const result=reminderSummary(reminderRows());
 const host=$('reminderContent');host.replaceChildren();
 const grid=document.createElement('div');grid.className='reminder-grid';
 const items=[['Due in 7 days',result?.dueSoon,'work'],['Overdue · still open',result?.overdue,'work'],['Scheduled work',result?.scheduled,'work'],['Submitted in 7 days',result?.recent,'progress'],['Pending connection requests',reminderConnections,'people']];
 for(const [label,value,section] of items){
  const button=document.createElement('button');button.type='button';button.className='reminder-tile';button.dataset.reminderSection=section;
  const title=document.createElement('strong');title.textContent=value==null?'—':String(value);
  const desc=document.createElement('span');desc.textContent=label;button.append(title,desc);grid.append(button);
  button.onclick=()=>{if(dashboardLocked)return;const nav=document.querySelector('.dashboard-nav [data-section="'+section+'"]');nav?.click();if(section==='people'&&profile.role==='student'&&!demoRole)openModal('familyModal');};
 }
 host.append(grid);
 const note=document.createElement('p');note.className='panel-subtitle';note.textContent=(demoRole?'Sample reminders only. ':'')+'Counts reflect the current assignment scope. Connection counts are account-wide. — means unavailable. No email, push or background alerts.';host.append(note);
}
async function refreshConnectionReminders(){
 if(!profile||dashboardLocked)return;
 if(demoRole){reminderConnections=0;renderReminders();return;}
 const v=++reminderCheck;
 try{
  const result=profile.role==='student'?await supabase.rpc('list_pending_guardian_requests'):profile.role==='teacher'?await supabase.rpc('list_teacher_connection_requests'):await supabase.from('guardian_links').select('student_id',{count:'exact',head:true}).eq('parent_id',user.id).eq('status','pending');
  if(v!==reminderCheck||dashboardLocked)return;
  reminderConnections=result.error?null:profile.role==='parent'?(Number.isSafeInteger(result.count)?result.count:null):(Array.isArray(result.data)?result.data.length:null);
 }catch{if(v===reminderCheck)reminderConnections=null;}
 renderReminders();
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
  bindDemoEvents();setupDashboardNavigation();refreshConnectionReminders();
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
  const regionForm=$('profileRegionForm');
  if(regionForm){
    mountRegion(regionForm,user.user_metadata);regionForm.hidden=false;
    regionForm.addEventListener('submit',async event=>{
      event.preventDefault();const button=regionForm.querySelector('button'),out=$('profileRegionMessage');
      if(button.disabled||demoRole||dashboardLocked)return;
      const region=regionValues(regionForm);if(!region.education_country){out.textContent='Choose your country.';return;}
      button.disabled=true;
      try{await verifyDashboardAccount();const {data,error}=await supabase.auth.updateUser({data:region});if(error)throw error;
        if(data?.user?.id!==user.id||data.user.user_metadata?.education_country!==region.education_country||data.user.user_metadata?.education_state!==region.education_state)throw Error('Learning location could not be confirmed.');
        await verifyDashboardAccount();out.textContent='Learning location saved.';location.reload();
      }catch(error){out.textContent=friendlyError(error);}finally{button.disabled=dashboardLocked;}
    });
  }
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
  await verifyDashboardAccount();
  await loadRoleData();
  if(profile.role==='teacher'){
    try{const probe=await supabase.from('assignments').select('audience',{head:true,count:'exact'}).limit(1);atomicPublicationReady=!probe.error; if(atomicPublicationReady){const closeProbe=await supabase.from('assignments').select('teacher_closed_at',{head:true,count:'exact'}).limit(1);activityCloseReady=!closeProbe.error;}}catch{atomicPublicationReady=false;}
  }
  configureRole(); render(); bindEvents();setupDashboardNavigation();renderReminders();
  if (!demoRole && ['student','parent'].includes(profile.role) && $('gameTrees')) {
    import('./acorn-tree.js?v=k6').then(({mountReports})=>{
      if(dashboardLocked || parentAccessLocked)return;
      const self=profile.role==='student';
      mountReports(supabase,$('gameTrees'),()=>self?[{id:user.id,year_level:profile.year_level}]:scopedChildren(),verifyDashboardAccount,self);
    }).catch(()=>{
      if(dashboardLocked || parentAccessLocked)return;
      $('gameTrees').hidden=false;
      $('gameTrees').textContent='Game progress is unavailable. Reload to try again.';
    });
  }
  if(profile.role==='teacher'&&activityCloseReady){$('refreshActivityManagement').onclick=refreshActivityManagement;await refreshActivityManagement();}
  await refreshConnectionReminders();
  supabase.auth.onAuthStateChange((event,session)=>{if(event==='SIGNED_OUT'||(session?.user?.id&&session.user.id!==user.id))lockDashboard('Your account session ended. Sign in again.');});
  window.addEventListener('focus',recheckAccount);document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheckAccount();});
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
  if (new URLSearchParams(location.search).get("section") === "progress") showSection("progress", "Progress");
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
    leaderboardRows=[]; // Peer rankings paused; no cohort lookup.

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
   renderParent();renderProgress();applyAssignmentBoardSummary();renderReminders();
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
   renderTeacher();renderProgress();applyAssignmentBoardSummary();renderReminders();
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
  const adapted=parentReportRecords(rows);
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
    const analytics=progressAnalytics(adapted);
    const rank=leaderboardRows.find(r=>r.student_id===user?.id)?.rank_position||'—';
    metrics([{label:'Acorn & Shine mark',value:analytics.accuracy===null?'—':analytics.accuracy+'/100',note:'Reported accuracy — not independently verified'},{label:'Available marks',value:analytics.max,note:'Completed scored work'},{label:'Marks achieved',value:analytics.marks,note:'Recorded marks'},{label:'Leaderboard rank',value:rank,note:demoRole?'Sample year-level ranking':'Peer rankings paused'}]);
    $('insightPanel').innerHTML=adaptiveSubjectSuggestions(adapted,profile.year_level);
  }
  if(profile.role==='student'){
    const summary=studentWorkSummary(rows);
    const outstanding=$('studentOutstanding');
    if(outstanding)outstanding.innerHTML='<h3>Outstanding assignments ('+summary.actionable.length+')</h3><p class="panel-subtitle">'+summary.scheduled+' scheduled · '+summary.closed+' closed · '+summary.overdue+' overdue</p>'+ (summary.actionable.length?'<div class="task-list">'+summary.actionable.slice(0,4).map(r=>'<article class="task-card"><div><h3>'+esc(r.title)+'</h3><p>Due '+esc(formatDate(r.due_at,true))+'</p></div><button type="button" class="secondary-button" data-show-student-work>My work</button></article>').join('')+'</div>':empty('You are all caught up','New work will appear on your assignment board.'));
    outstanding?.querySelectorAll('[data-show-student-work]').forEach(b=>b.onclick=()=>showSection('work',$('workNav').textContent));
    $('progressPanel').innerHTML=scoreSummary(adapted);
    renderProgress();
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

function adaptiveSubjectSuggestions(records,year){
 if(!['K','1','2','3','4','5','6'].includes(String(year)))return '<strong>Choose your school year</strong><p>Set your year level to explore suitable activities.</p><a class="primary-link" href="index.html#grades">Choose a year</a>';
 const suggestions=recommendations(records.map(r=>({...r,subject:r.subject||assignments.find(a=>a.id===r.assignment_id)?.subject})));
 return '<strong>Suggested subject activities</strong><div class="task-list">'+suggestions.map(x=>'<article class="task-card"><div><h3>'+esc(x.subject)+'</h3><p>'+esc(x.message)+'</p><small>'+x.count+' recent scored assignments</small></div><a class="primary-link" href="subject.html?year='+encodeURIComponent(year)+'&amp;subject='+x.subject.toLowerCase()+'">Explore</a></article>').join('')+'</div><p>Optional suggestions use up to five recent distinct scored assignments per subject; at least three and 20 available marks are needed for a personalised suggestion. Not a mastery assessment.</p>';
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
  metrics([{label:'Acorn & Shine mark',value:questionsAnswered ? `${weightedMark}/100` : '—',note:'Reported accuracy — not independently verified'},{label:'Questions answered',value:questionsAnswered,note:'Reported maximum marks'},{label:'Marks achieved',value:marksAchieved,note:'Total correct marks'},{label:'Leaderboard rank',value:rank,note:demoRole?'Sample year-level ranking':'Peer rankings paused'}]);
  const year = ['K','1','2','3','4','5','6'].includes(String(profile.year_level)) ? String(profile.year_level) : '';
  const learningUrl = year ? 'learn.html?year='+encodeURIComponent(year) : 'index.html#grades';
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

function validProgressScore(item) { return !!item.submitted_at && scoreValid(item); }

function subjectProgress(list) {
 const records=list.map(r=>({...r,subject:r.subject||assignments.find(a=>a.id===r.assignment_id)?.subject}));
 const result=progressAnalytics(records);
 if(!result.subjects.length)return empty('No recorded work yet','Subject results will appear after submission.');
 return '<p class="panel-subtitle">Weighted recorded accuracy by subject</p>'+result.subjects.map(r=>'<div class="subject-progress-row"><b>'+esc(r.subject)+' <small>('+r.scored+' scored / '+r.completed+' submitted)</small></b><div class="progress-bar" role="img" aria-label="'+esc(r.accuracy===null?'No scored work':r.accuracy+' percent')+'"><span style="width:'+(r.accuracy??0)+'%"></span></div><strong>'+(r.accuracy===null?'—':r.accuracy+'%')+'</strong></div>').join('');
}

function scoreSummary(list) {
  const scored = list.filter(item => item.submitted_at && item.score != null && Number.isFinite(Number(item.score)) && Number.isFinite(Number(item.max_score)) && Number(item.max_score)>0 && Number(item.score)>=0 && Number(item.score)<=Number(item.max_score)).sort((a,b)=>new Date(b.submitted_at)-new Date(a.submitted_at)).slice(0,6);
  if (!scored.length) return empty('No scored work yet','Accuracy and progress will appear after a scored submission.');
  return `<div class="task-list">${scored.map(item=>{const pct=Math.round(Number(item.score)/Number(item.max_score)*100);return `<div><div class="panel-heading"><span class="item-title">${formatDate(item.submitted_at)}</span><strong>${pct}%</strong></div><div class="progress-bar"><span style="width:${pct}%"></span></div></div>`}).join('')}</div>`;
}

async function refreshActivityManagement(){
 const panel=$('activityManagement'),host=$('activityManagementContent'),status=$('activityManagementStatus'),refresh=$('refreshActivityManagement');
 if(!activityCloseReady||demoRole||profile?.role!=='teacher'||dashboardLocked||teacherLocked||activityManagementBusy)return;
 activityManagementBusy=true;panel.hidden=false;refresh.disabled=true;host.replaceChildren();status.textContent='Loading your activity assignments…';
 try{
   await verifyDashboardAccount();
   const groups=studentRows(await supabase.from('classes').select('id,name').eq('teacher_id',user.id).is('archived_at',null),'Learning groups');
   const groupIds=groups.map(g=>g.id);
   const rows=groupIds.length?studentRows(await supabase.from('assignments').select('id,teacher_id,class_id,title,status,audience,due_at,teacher_closed_at').eq('teacher_id',user.id).in('class_id',groupIds).in('status',['published','closed']).order('due_at').limit(100),'Activity assignments'):[];
   await verifyDashboardAccount();if(dashboardLocked||teacherLocked)return;
   const owned=rows.filter(a=>a.teacher_id===user.id&&groupIds.includes(a.class_id));
   host.innerHTML=owned.length?'<div class="task-list">'+owned.map(a=>'<article class="task-card"><div><h3>'+esc(a.title)+'</h3><p>'+esc(groups.find(g=>g.id===a.class_id)?.name)+' · '+esc(a.audience==='selected'?'Selected students':'Whole class')+' · '+esc(a.status)+'</p><p>Due '+esc(formatDate(a.due_at,true))+(a.teacher_closed_at?' · Closed '+esc(formatDate(a.teacher_closed_at,true)):'')+'</p></div>'+(a.status==='published'?'<button type="button" class="secondary-button" data-close-activity="'+esc(a.id)+'">Close assignment</button>':'<span>Closed</span>')+'</article>').join('')+'</div>':empty('No activity assignments','Create an activity assignment to manage it here.');
   status.textContent='Showing up to 100 assignments across your active groups. This management list is not filtered by individual learner.';
   host.querySelectorAll('[data-close-activity]').forEach(button=>button.onclick=async()=>{
     if(activityManagementBusy||dashboardLocked||teacherLocked)return;
     const a=owned.find(row=>row.id===button.dataset.closeActivity);
     if(!a||a.status!=='published'||!window.confirm('Close "'+a.title+'" for its entire original audience? New submissions will stop. Existing results stay saved. This cannot be undone here.'))return;
     activityManagementBusy=true;refresh.disabled=true;host.querySelectorAll('button').forEach(b=>b.disabled=true);
     try{
       await verifyDashboardAccount();if(dashboardLocked||teacherLocked)return;
       const result=await supabase.rpc('close_activity_assignment',{assignment_input:a.id});
       if(result.error||!Number.isFinite(Date.parse(result.data)))throw Error('Closure could not be confirmed');
       await verifyDashboardAccount();
       status.textContent='Assignment closed. Refreshing the dashboard…';location.reload();
     }catch{if(!dashboardLocked&&!teacherLocked){status.textContent='Closure could not be confirmed. Refresh this list before retrying.';host.replaceChildren();}}
     finally{activityManagementBusy=false;refresh.disabled=dashboardLocked||teacherLocked;}
   });
 }catch{if(!dashboardLocked&&!teacherLocked)status.textContent='Activity management could not be loaded. Refresh to retry.';}
 finally{activityManagementBusy=false;refresh.disabled=dashboardLocked||teacherLocked;}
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
  const completed = progressAnalytics(records.filter(x=>x.student_id===user.id)).rows;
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

function renderProgress(){
 if(parentAccessLocked||teacherLocked)return;
 const rows=profile.role==='teacher'?scopedTeacherRows():profile.role==='parent'?(assignmentBoardRows?parentScope(assignmentBoardRows,children,parentSelected):null):assignmentBoardRows;
 const host=$('fullProgress');
 if(!rows){
  host.innerHTML=empty('Combined progress unavailable','Refresh the assignment board to load your recorded results.');
  renderAdultReports();return;
 }
 const records=parentReportRecords(rows),all=progressAnalytics(records),work=studentWorkSummary(rows);
 host.innerHTML='<div class="panel-heading"><div><h2>Learning history</h2><p class="panel-subtitle">Teacher and family assignments · recorded results</p></div><label>Reporting period<select id="learningHistoryPeriod"><option value="0">All available dates</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select></label></div><div id="learningAnalyticsContent"></div><p class="panel-subtitle">Current workload: '+work.actionable.length+' to do · '+work.overdue+' overdue · '+work.scheduled+' scheduled · '+work.closed+' closed. Workload is not restricted by the history period.</p>'+ (profile.role==='student'?learningMilestones(all.rows):'')+'<p class="panel-subtitle">Latest recorded submission per learner and assignment within the period. Scores are not independently verified; practice history is separate. Different topics and task difficulty limit comparisons over time.</p>';
 const select=$('learningHistoryPeriod');select.value=String(analyticsPeriod);
 const draw=()=>{
  const result=progressAnalytics(records,analyticsPeriod);
  $('learningAnalyticsContent').innerHTML='<div class="metric-grid"><article class="metric"><span>Submitted</span><strong>'+result.completed+'</strong><small>Distinct learner assignments</small></article><article class="metric"><span>Weighted accuracy</span><strong>'+(result.accuracy===null?'—':result.accuracy+'%')+'</strong><small>'+result.marks+' / '+result.max+' scored marks</small></article><article class="metric"><span>Scored</span><strong>'+result.scored+'</strong><small>Valid recorded marks</small></article><article class="metric"><span>Unscored</span><strong>'+result.unscored+'</strong><small>Awaiting valid marks</small></article></div><h2>Progress by subject</h2>'+subjectProgress(result.rows)+'<h2>Daily performance history</h2><p class="panel-subtitle">Sydney calendar dates; most recent 14 submission days within the selected period.</p>'+(result.days.length?'<div class="data-table-wrap"><table class="data-table"><thead><tr><th scope="col">Date</th><th scope="col">Submitted</th><th scope="col">Scored</th><th scope="col">Accuracy</th></tr></thead><tbody>'+result.days.slice(-14).reverse().map(d=>'<tr><td>'+esc(d.day)+'</td><td>'+d.completed+'</td><td>'+d.scored+'</td><td>'+(d.accuracy===null?'—':d.accuracy+'%')+'</td></tr>').join('')+'</tbody></table></div>':empty('No submissions in this period','Choose a different period or complete some work.'))+'<h2>Recent scored submissions</h2>'+scoreSummary(result.scoredRows);
 };
 select.onchange=()=>{analyticsPeriod=Number(select.value);draw();};draw();renderAdultReports();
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

function setMobileMenu(open){
 $('sidebar').classList.toggle('open',open);$('mobileNav').setAttribute('aria-expanded',String(open));
 $('mobileNav').setAttribute('aria-label',open?'Close dashboard menu':'Open dashboard menu');
 if(open)$('sidebar').querySelector('.dashboard-nav button.active')?.focus();
}
function setupDashboardNavigation(){
 $('mobileNav').onclick=()=>setMobileMenu(!$('sidebar').classList.contains('open'));
 $('refreshReminders').onclick=async()=>{if(dashboardLocked)return;if(demoRole){renderReminders();return;}await recheckAccount();if(!dashboardLocked)document.dispatchEvent(new CustomEvent('assignment-board-refresh'));};
 document.querySelectorAll('.dashboard-nav button').forEach(b=>{b.type='button';b.setAttribute('aria-current',b.classList.contains('active')?'page':'false');});
 document.querySelectorAll('.modal[id] .modal-card').forEach(card=>{card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');const h=card.querySelector('h2');if(h){if(!h.id)h.id=card.parentElement.id+'Heading';card.setAttribute('aria-labelledby',h.id);}});
 document.addEventListener('keydown',event=>{
  const dialog=[...document.querySelectorAll('.modal:not([hidden])')].at(-1);
  if(event.key==='Escape'){if(dialog&&dialog.querySelector('[data-close]')){event.preventDefault();closeModal(dialog.id);}else if($('sidebar').classList.contains('open')){setMobileMenu(false);$('mobileNav').focus();}}
  if(event.key==='Tab'&&dialog&&dialog.querySelector('[data-close]')){
   const items=[...dialog.querySelectorAll('button,a[href],input,select,textarea,[tabindex="0"]')].filter(n=>!n.disabled&&n.getClientRects().length);
   if(!items.length)return;
   const first=items[0],last=items.at(-1);
   if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first.focus();}
  }
 });
 document.addEventListener('click',event=>{if($('sidebar').classList.contains('open')&&!$('sidebar').contains(event.target)&&!$('mobileNav').contains(event.target))setMobileMenu(false);});
}
function showSection(name,title){
 if(dashboardLocked||parentAccessLocked||teacherLocked||!$(name+'Section'))return;
 document.querySelectorAll('.dashboard-section').forEach(x=>x.classList.toggle('active',x.id===name+'Section'));
 document.querySelectorAll('.dashboard-nav button').forEach(x=>{const active=x.dataset.section===name;x.classList.toggle('active',active);x.setAttribute('aria-current',active?'page':'false');});
 $('pageTitle').textContent=title;setMobileMenu(false);
}
function openModal(id){
 if(dashboardLocked||parentAccessLocked||teacherLocked||!$(id))return;
 modalReturn=document.activeElement;$(id).hidden=false;
 if(id==='assignmentModal')prepareAssignment();if(id==='addStudentModal')prepareAddStudent();if(id==='familyModal')renderFamilyModal();
 $(id).querySelector('button:not([disabled]),input:not([disabled])')?.focus();
}
function closeModal(id){if(!$(id))return;$(id).hidden=true;if(modalReturn?.isConnected)modalReturn.focus();modalReturn=null;}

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

function prepareAssignment(){ $('recipientMode').value='class'; $('recipientMode').querySelector('option[value="selected"]').disabled=!atomicPublicationReady; $('recipientMode').querySelector('option[value="selected"]').textContent=atomicPublicationReady?'Selected students':'Selected students (secure publication pending)'; $('assignmentAudienceHelp').textContent=atomicPublicationReady?'Whole class includes current and future eligible members. Selected students are limited to your explicit selection.':'Whole-class publication is available. Individual publication is not yet enabled.'; $('assignmentClass').innerHTML='<option value="">Choose a class</option>'+classes.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('');const due=new Date(Date.now()+7*864e5);due.setMinutes(due.getMinutes()-due.getTimezoneOffset());$('assignmentDue').value=due.toISOString().slice(0,16);renderRecipients() }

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
    const allowed=people.filter(x=>ids.includes(x.id)&&teacherPeople.some(p=>p.id===x.id));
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
  const mode=$('recipientMode').value;
  if(dashboardLocked||teacherLocked||!['class','selected'].includes(mode)||mode==='selected'&&!atomicPublicationReady){out.textContent='Secure selected-student publication is unavailable.';return;}
  const recipients=mode==='selected'?[...new Set([...$('recipientList').querySelectorAll('input[name=recipient]:checked')].map(n=>n.value))]:[];
  const eligible=new Set(classMembers.filter(m=>m.class_id===classId&&teacherPeople.some(p=>p.id===m.student_id)).map(m=>m.student_id));
  if(mode==='selected'&&(!recipients.length||recipients.length>100||recipients.some(id=>!eligible.has(id)))){out.textContent='Choose eligible learners in this group.';return;}
  if(!window.confirm(mode==='class'?'Publish to everyone eligible in '+cls.name+'?':'Publish only to '+recipients.length+' selected learner(s) in '+cls.name+'?'))return;
  button.disabled=true;let attempted=false;
  try{
    await verifyDashboardAccount();if(dashboardLocked||teacherLocked)throw Error('Account access changed');
    if(atomicPublicationReady){
      const request=crypto.randomUUID();
      attempted=true;
      const result=await supabase.rpc('publish_activity_assignment',{request_input:request,class_input:classId,title_input:title,instructions_input:$('assignmentInstructions').value.trim(),resource_input:$('assignmentResource').value,opens_input:opens.toISOString(),due_input:due.toISOString(),late_input:$('allowLate').checked,audience_input:mode,students_input:recipients});
      if(result.error||result.data!==request)throw result.error||Error('Publication not confirmed');
      await verifyDashboardAccount();
    }else{
      if(mode!=='class')throw Error('Selected publishing unavailable');
      attempted=true;
      const {error}=await supabase.from('assignments').insert({teacher_id:user.id,class_id:classId,title,instructions:$('assignmentInstructions').value.trim(),subject:cls.subject||'Acorn & Shine',resource_url:$('assignmentResource').value,opens_at:opens.toISOString(),due_at:due.toISOString(),allow_late:$('allowLate').checked,status:'published'});
      if(error)throw error;
    }
    out.classList.add('success');out.textContent='Assignment published.';location.reload();
  }catch(error){out.textContent=attempted?'Publication could not be confirmed. Check your assignment board and reload before creating another assignment.':friendlyError(error);}
  finally{button.disabled=attempted||dashboardLocked||teacherLocked;}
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
        await renderFamilyModal();await refreshConnectionReminders();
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
 event.preventDefault();const button=$('profileForm').querySelector('button[type="submit"]'),out=$('profileMessage');
 if(button.disabled||demoRole||dashboardLocked)return;
 out.classList.remove('success');button.disabled=true;
 try{
  const updates=profileChanges(profile.role,$('profileName').value,$('profileYear').value);
  await verifyDashboardAccount();
  const {data,error}=await supabase.from('profiles').update({...updates,updated_at:new Date().toISOString()}).eq('id',user.id).select('id,full_name,year_level').maybeSingle();
  if(error)throw error;
  await verifyDashboardAccount();
  if(!data||data.id!==user.id||data.full_name!==updates.full_name||(profile.role==='student'&&data.year_level!==updates.year_level))throw Error('Profile save could not be confirmed.');
  out.textContent='Profile updated. Refreshing your dashboard…';out.classList.add('success');location.reload();
 }catch(error){out.textContent=friendlyError(error);}
 finally{button.disabled=dashboardLocked;}
}
function showFatal(error){lockDashboard(friendlyError(error)||'Account service unavailable.');}
