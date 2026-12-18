const $=id=>document.getElementById(id);let params=new URLSearchParams(location.search),grade=params.get('grade')||'1',skill=params.get('skill')||'reading',lesson=0,qIndex=0,selected=null,answered=false;
const skillNames={reading:'Reading',grammar:'Grammar',spelling:'Spelling',writing:'Writing'};
const intros={reading:'Read age-appropriate passages, find evidence, identify main ideas and make inferences.',grammar:'Learn a grammar rule, then apply it in short questions with immediate feedback.',spelling:'Study a spelling pattern or word group, then identify correct spellings.',writing:'Plan, draft and improve writing with a clear purpose, structure and checklist.'};
function storageKey(){return `skillup-english-${grade}-${skill}`}function getProgress(){try{return JSON.parse(localStorage.getItem(storageKey()))||{done:[]}}catch(e){return{done:[]}}}function setDone(i){const p=getProgress();if(!p.done.includes(i))p.done.push(i);localStorage.setItem(storageKey(),JSON.stringify(p));updateProgress()}function updateProgress(){const p=getProgress(),total=currentLessons().length;$('completeCount').textContent=`${p.done.length}/${total}`;$('englishMark').textContent=`Year ${grade} · ${p.done.length}/${total} ${skillNames[skill]}`;}function currentLessons(){return DATA[skill][grade]||[]}
const requestedActivityAnchor = location.hash === '#lessonGrid';
function hasWritingPicker() {
  return ['2','4','6'].includes(grade) && skill === 'writing';
}
function activityPicker() {
  return grade === '6' || hasWritingPicker();
}
function firstLesson() {
  if (grade !== '6' || !window.Year6Texts) return 0;
  return {reading:8,grammar:8,spelling:9,writing:6}[skill] || 0;
}
function setURL() {
  const query = new URLSearchParams({grade, skill});
  if (activityPicker()) query.set('activity', lesson + 1);
  history.replaceState(null, '', 'english-practice.html?' + query);
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]))}
function spellingVariants(word){const set=new Set([word]),vowels='aeiou';if(word.length>3){set.add(word.slice(0,1)+word.slice(2));set.add(word.slice(0,-1)+word.at(-1)+word.at(-1));let a=word.split(''),i=Math.min(2,a.length-2);[a[i],a[i+1]]=[a[i+1],a[i]];set.add(a.join(''))}for(let i=0;i<word.length&&set.size<4;i++){if(vowels.includes(word[i].toLowerCase())){for(const v of vowels){if(v!==word[i].toLowerCase()){set.add(word.slice(0,i)+v+word.slice(i+1));break}}}}while(set.size<4)set.add(word+'e'.repeat(set.size-1));return asShuffleChoices([...set].slice(0,4))}
function spellingQuestions(l){return l.words.map(w=>({q:'Which spelling is correct?',a:w,c:spellingVariants(w),hint:`Say “${w}” slowly and look for the spelling pattern from this lesson.`}))}
function renderTabs(){$('gradeSelect').value=grade;document.querySelectorAll('#skillTabs button').forEach(b=>b.classList.toggle('active',b.dataset.skill===skill));$('yearSkillTag').textContent=`YEAR ${grade} · ${skillNames[skill].toUpperCase()}`;$('workspaceTitle').textContent=`Year ${grade} ${skillNames[skill]}`;$('workspaceIntro').textContent=intros[skill]}
function renderWritingPicker(host, lessons, progress) {
  const label = document.createElement('label');
  label.htmlFor = skill === 'writing' ? 'writingChoice' : 'skillChoice';
  label.textContent = `${skillNames[skill]} activity ${lesson + 1} of ${lessons.length}`;
  const picker = document.createElement('select');
  picker.id = label.htmlFor;
  let group;
  lessons.forEach((item, i) => {
    const name = item.group || 'Original activities';
    if (group?.label !== name) {
      group = document.createElement('optgroup');
      group.label = name;
      picker.append(group);
    }
    const done = progress.done.includes(i) ? ' ✓' : '';
    group.append(new Option(`${i + 1}. ${item.title || item.t}${done}`, i));
  });
  picker.value = lesson;
  const choose = (i, focusId) => {
    lesson = i;
    renderAll();
    const target = $(focusId);
    (target.disabled ? $(picker.id) : target).focus({preventScroll:true});
  };
  picker.onchange = () => choose(Number(picker.value), picker.id);
  function step(id, caption, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = id;
    button.textContent = caption;
    button.disabled = index < 0 || index >= lessons.length;
    button.onclick = () => choose(index, id);
    return button;
  }
  host.append(label, picker, step('writingPrev','← Previous',lesson - 1), step('writingNext','Next →',lesson + 1));
}
function renderLessons(){const ls=currentLessons(),p=getProgress(),host=$('lessonGrid');host.innerHTML='';
  host.classList.toggle('writing-picker', activityPicker());
  if (activityPicker()) return renderWritingPicker(host,ls,p);
  ls.forEach((x,i)=>{const b=document.createElement('button');b.className=(i===lesson?'active ':'')+(p.done.includes(i)?'done':'');b.textContent=`${i+1}. ${x.t||x.title}`;b.onclick=()=>{lesson=i;qIndex=0;selected=null;answered=false;renderAll()};host.appendChild(b)});if(grade==='1'&&skill==='reading'){const a=document.createElement('a');a.href='english-year1-reading.html';a.className='library-link';a.textContent='📚 Open 30-passage Year 1 library →';host.appendChild(a)}}
function showOnly(id){['readingActivity','quizActivity','writingActivity'].forEach(x=>$(x).hidden=x!==id)}
function renderReading(){showOnly('readingActivity');const l=currentLessons()[lesson];$('learnTitle').textContent='Reading strategy';$('learnText').textContent=l.learn;$('passageLevel').textContent=`YEAR ${grade} READING`;$('passageTitle').textContent=l.t;$('passageText').textContent=l.p;qIndex=Math.max(0,Math.min(qIndex,l.qs.length-1));const original=l.qs[qIndex],ordered=asShuffleChoices(original[1]),q=[original[0],ordered,ordered.indexOf(original[1][original[2]]),original[3]];$('questionCount').textContent=`Question ${qIndex+1} of ${l.qs.length}`;$('questionType').textContent=qIndex===l.qs.length-1?'THINK ABOUT THE WHOLE TEXT':'FIND EVIDENCE';$('readingQuestion').textContent=q[0];$('readingFeedback').textContent='';selected=null;answered=false;const host=$('readingAnswers');host.innerHTML='';q[1].forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;b.onclick=()=>{if(answered)return;selected=i;answered=true;if(i===q[2]){b.classList.add('correct');$('readingFeedback').textContent='✓ Correct — well read.'}else{b.classList.add('wrong');host.children[q[2]].classList.add('correct');$('readingFeedback').textContent=`Not quite. ${q[3]}`}if(qIndex===l.qs.length-1)setDone(lesson)};host.appendChild(b)});$('readingPrev').disabled=qIndex===0;$('readingNext').textContent=qIndex===l.qs.length-1?'Finish lesson ✓':'Next →'}
function renderQuiz(){showOnly('quizActivity');const l=currentLessons()[lesson],isSpell=skill==='spelling',qs=isSpell?spellingQuestions(l):l.qs;$('learnTitle').textContent=l.t;$('learnText').textContent=l.learn;qIndex=Math.max(0,Math.min(qIndex,qs.length-1));const q=qs[qIndex];$('quizCount').textContent=`Question ${qIndex+1} of ${qs.length}`;$('quizType').textContent=isSpell?'SPELLING CHECK':'APPLY THE RULE';$('quizQuestion').textContent=isSpell?q.q:q[0];$('quizFeedback').textContent='';$('quizHint').textContent=isSpell?q.hint:q[3];selected=null;answered=false;const choices=asShuffleChoices(isSpell?q.c:q[1]),answer=choices.indexOf(isSpell?q.a:q[1][q[2]]),host=$('quizAnswers');host.innerHTML='';choices.forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;b.onclick=()=>{if(answered)return;answered=true;selected=i;if(i===answer){b.classList.add('correct');$('quizFeedback').textContent='✓ Correct!'}else{b.classList.add('wrong');host.children[answer].classList.add('correct');$('quizFeedback').textContent='Review the rule above and compare the correct answer.'}if(qIndex===qs.length-1)setDone(lesson)};host.appendChild(b)});$('quizPrev').disabled=qIndex===0;$('quizNext').textContent=qIndex===qs.length-1?'Finish lesson ✓':'Next →'}
// Keep work in progress while switching activities. Save draft still controls persistence.
const writingEdits = new Map();
function draftKey() {
  return `skillup-writing-${grade}-${lesson}`;
}
$('writingBox').addEventListener('input', () => {
  if (hasWritingPicker()) writingEdits.set(draftKey(), $('writingBox').value);
});
function renderWriting(){
  showOnly('writingActivity');
  const l=currentLessons()[lesson];
  $('writingBox').dataset.lesson = lesson;
  $('wordGoalCard').textContent = l.goal;
  $('writingCloudStatus').textContent = '';
  $('writingExample').open = false;
  for (const [id, value] of [['writingExample', l.example], ['writingChallenge', l.challenge]]) {
    $(id).hidden = !value;
    $(id).querySelector('p').textContent = value || '';
  }
  $('learnTitle').textContent='Writing focus';$('learnText').textContent=l.focus ? l.focus : l.group ? l.check[0] + '. ' + l.check[1] + '.' : `Plan before you draft. ${l.check[0]}. Then reread and improve your work.`;$('writingType').textContent=(l.week ? 'WEEK '+l.week+' · ' : '') + `YEAR ${grade} · ${l.t.toUpperCase()}`;$('writingTitle').textContent=l.title;$('writingPrompt').textContent=l.prompt;$('writingPlan').innerHTML=l.plan.map((x,i)=>`<div><b>${i+1}. Plan</b><span>${escapeHTML(x)}</span></div>`).join('');$('writingChecklist').innerHTML=l.check.map((x,i)=>`<label><input type="checkbox" data-check="${i}"> ${escapeHTML(x)}</label>`).join('');$('wordGoal').textContent=l.goal;const key=draftKey();$('writingBox').value=(hasWritingPicker() ? writingEdits.get(key) : undefined) ?? localStorage.getItem(key) ?? '';countWords();$('writingFeedback').textContent='';
  window.showWritingSource?.(l, grade);
}
function countWords(){const n=$('writingBox').value.trim()?$('writingBox').value.trim().split(/\s+/).length:0;$('wordCount').textContent=n}function renderActivity(){if(skill==='reading')renderReading();else if(skill==='writing')renderWriting();else renderQuiz()}function renderAll(){renderTabs();renderLessons();renderActivity();updateProgress();setURL()}
$('gradeSelect').onchange=e=>{grade=e.target.value;lesson=firstLesson();qIndex=0;renderAll()};document.querySelectorAll('#skillTabs button').forEach(b=>b.onclick=()=>{skill=b.dataset.skill;lesson=firstLesson();qIndex=0;renderAll()});$('readingPrev').onclick=()=>{if(qIndex){qIndex--;renderReading()}};$('readingNext').onclick=()=>{const l=currentLessons()[lesson];if(qIndex<l.qs.length-1){qIndex++;renderReading()}else{setDone(lesson);if(lesson<currentLessons().length-1){lesson++;qIndex=0;renderAll()}}};$('quizPrev').onclick=()=>{if(qIndex){qIndex--;renderQuiz()}};$('quizNext').onclick=()=>{const l=currentLessons()[lesson],qs=skill==='spelling'?spellingQuestions(l):l.qs;if(qIndex<qs.length-1){qIndex++;renderQuiz()}else{setDone(lesson);if(lesson<currentLessons().length-1){lesson++;qIndex=0;renderAll()}}};$('writingBox').addEventListener('input',countWords);$('clearWriting').onclick=()=>{$('writingBox').value='';if(hasWritingPicker())writingEdits.delete(draftKey());countWords();$('writingFeedback').textContent='Draft cleared.'};$('saveWriting').onclick=()=>{
  if (!$('writingBox').value.trim()) {
    $('writingFeedback').textContent='Write something before saving.';
    return;
  }
  localStorage.setItem(draftKey(),$('writingBox').value);setDone(lesson);
  if (hasWritingPicker()) {
    writingEdits.delete(draftKey());
    renderLessons();
  }
  $('writingFeedback').textContent='✓ Saved on this device. Use the checklist to edit and improve it.'};$('courseMenu').onclick=()=>$('courseNav').classList.toggle('open');if(!DATA[skill]||!DATA[skill][grade]){grade='1';skill='reading'}renderAll();

// The extra activities arrive after the initial course render. Only open an
// activity from the link once all writing banks have loaded.
document.addEventListener('DOMContentLoaded', () => {
  if (!activityPicker() || grade !== params.get('grade') || skill !== (params.get('skill') || 'reading')) return;
  if (grade==='6' && !params.has('activity')) {
    lesson=firstLesson();
    renderAll();
    return;
  }
  const activity = Number(params.get('activity'));
  if (Number.isInteger(activity) && activity > 0 && activity <= currentLessons().length) {
    lesson = activity - 1;
    renderAll();
    if (requestedActivityAnchor) requestAnimationFrame(() => $('lessonGrid').scrollIntoView());
  }
}, {once: true});
