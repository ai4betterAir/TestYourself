(function(){
const $=id=>document.getElementById(id),shuffle=a=>[...a].sort(()=>Math.random()-.5);
const pageParams=new URLSearchParams(location.search);
const exam=pageParams.get('exam')==='oc'?'oc':'selective';
const lockedStream=document.body.dataset.practiceStream;
const requestedStream=lockedStream||pageParams.get('stream');
const requestedView=pageParams.get('view')==='mock'?'mock':'practice';
const thinkingRoute=requestedStream==='thinking';
const thinkingView=pageParams.get('view');
const readingRoute=requestedStream==='reading';
const hasExplore=thinkingRoute||readingRoute;
const readingTopic=readingRoute && (window.SKILLUP_READING?.topics||[]).some(t=>t[0]===pageParams.get('topic'));
const topicWorkspace = (exam === 'selective' && Boolean(requestedStream)) ||
  (readingTopic && !pageParams.has('start')) ||
  (thinkingRoute && thinkingView==='learn' && pageParams.has('topic'));
const visualTopicIds=new Set(['visual','cube','ocfigures','symmetry','figurematch','visualpatterns','figureodd','shapecount']);
const thinkingTopicIds=new Set((window.SKILLUP_THINKING?.topics||[]).map(t=>t[0]));
let stream=['math','thinking','reading','writing'].includes(requestedStream)?requestedStream:'math',mode='mix',topic=(requestedStream==='thinking'&&thinkingTopicIds.has(pageParams.get('topic')))?pageParams.get('topic'):'mixed',current=null,selected=null,score=0,attempted=0,qnum=1,view=requestedView;
const y5base=()=>window.TY_YEARS345?.topics?.['5']||[],y5extra=()=>window.TY_YEAR5_TESTS?.topics||[],y6=()=>window.TY_YEAR6?.topics||[],thinking=()=>window.SKILLUP_THINKING?.topics||[],writing=()=>window.SKILLUP_WRITING_VOCAB?.topics||[],mrExtra=()=>window.SKILLUP_MR_EXTRA?.topics||[],reading=()=>window.SKILLUP_READING?.topics||[];
function unique(list){const seen=new Set();return list.filter(x=>{if(seen.has(x[0]))return false;seen.add(x[0]);return true})}
let readingItems=[],readingIndex=0;
function practiceTarget(){if(readingItems.length)return Math.min(10,readingItems.length);if(topicWorkspace && topic!=='mixed')return 10;return stream==='writing'?16:stream==='thinking'||stream==='reading'?30:20}
function mockTarget(){if(readingItems.length)return Math.min(20,readingItems.length);if(topicWorkspace && topic!=='mixed')return mockQs.length||20;if(stream==='writing')return 20;if(stream==='math')return 35;return 30}
function mockDuration(){if(readingItems.length)return mockTarget()*75;if(topicWorkspace && topic!=='mixed')return 1200;if(stream==='writing')return 1200;if(stream==='math')return 2400;if(stream==='reading')return 2100;return 1800}
function modeLabel(){
 if(exam==='oc'){
   if(stream==='thinking')return mode==='5'?'Core Thinking':mode==='6'?'Challenge Thinking':'Mixed OC Thinking';
   if(stream==='reading')return mode==='5'?'Reading Core':mode==='6'?'Reading Challenge':'Mixed OC Reading';
   return 'OC Practice';
 }
 if(stream==='writing')return 'Writing vocabulary';
 if(stream==='thinking')return mode==='5'?'Foundation Thinking':mode==='6'?'Challenge Thinking':'Mixed Thinking';
 if(stream==='reading')return mode==='5'?'Reading Core':mode==='6'?'Reading Challenge':'Mixed Reading';
 return mode==='5'?'Year 5':mode==='6'?'Year 6':'Year 5–6';
}
function topicsFor(m){
 if(stream==='writing')return writing();
 if(stream==='thinking')return thinking();
 if(stream==='reading')return reading();
 if(m==='5')return unique([...y5base(),...y5extra(),...mrExtra()]);
 if(m==='6')return unique([...y6(),...mrExtra()]);
 return unique([...y5base(),...y5extra(),...y6(),...mrExtra()].filter(x=>x[0]!=='mixed'));
}
function sourceFor(id,preferred){
 if(mrExtra().some(x=>x[0]===id))return['Selective',window.SKILLUP_MR_EXTRA];
 if(preferred==='6')return['6',window.TY_YEAR6];
 if(preferred==='5'){const ex=new Set(y5extra().map(x=>x[0]));return ex.has(id)?['5',window.TY_YEAR5_TESTS]:['5',window.TY_YEARS345]}
 const candidates=[];
 if(y5base().some(x=>x[0]===id))candidates.push(['5',window.TY_YEARS345]);
 if(y5extra().some(x=>x[0]===id))candidates.push(['5',window.TY_YEAR5_TESTS]);
 if(y6().some(x=>x[0]===id))candidates.push(['6',window.TY_YEAR6]);
 if(mrExtra().some(x=>x[0]===id))candidates.push(['Selective',window.SKILLUP_MR_EXTRA]);
 return candidates[Math.floor(Math.random()*candidates.length)]||['Selective',window.SKILLUP_MR_EXTRA];
}
function make(id=topic){
 if(stream==='writing'){
   const q=window.SKILLUP_WRITING_VOCAB.question(id==='mixed'?'mixed':id);
   return {...q,_year:'Writing vocabulary',_topic:q.topic,_name:q.name||writing().find(x=>x[0]===q.topic)?.[2]||q.topic};
 }
 if(stream==='thinking'){
   const q=window.SKILLUP_THINKING.question(id==='mixed'?'mixed':id,mode);
   return {...q,_year:modeLabel(),_topic:q.topic,_name:q.name||thinking().find(x=>x[0]===q.topic)?.[2]||q.topic};
 }
 if(stream==='reading'){
   const original=window.SKILLUP_READING.question(id==='mixed'?'mixed':id,mode);
   const marker='\n\nQUESTION\n',cut=original.text.indexOf(marker);
   const q={...original,passage:original.passage||(cut>=0?original.text.slice(0,cut):''),text:cut>=0?original.text.slice(cut+marker.length):original.text};
   return {...q,_year:modeLabel(),_topic:q.topic,_name:q.name||reading().find(x=>x[0]===q.topic)?.[2]||q.topic};
 }
 let use=id;
 if(use==='mixed'){const pool=topicsFor(mode).filter(x=>x[0]!=='mixed');use=pool[Math.floor(Math.random()*pool.length)][0]}
 const [yr,src]=sourceFor(use,mode==='mix'?null:mode);
 let q;
 if(src===window.SKILLUP_MR_EXTRA)q=src.question(use);
 else q=yr==='5'&&src===window.TY_YEARS345?src.question('5',use):src.question(use);
 q={...q,_year:yr==='Selective'?'Selective':('Year '+yr),_topic:use,_name:(topicsFor(mode).find(x=>x[0]===use)?.[2]||q.name||use)};
 return q;
}
// Reading opens on the selected skill. Preserve explicit quiz, timer and start links.
if(readingRoute && (!thinkingView || thinkingView==='explore') && !pageParams.has('start')){
  window.topicLayoutReady=import('./reading-explore.js?v=1')
    .then(module=>module.mount(reading(),exam==='oc',pageParams.get('topic')))
    .catch(error=>{
      console.error(error);
      const fallback=new URL(location.href);
      fallback.searchParams.set('view','practice');
      location.replace(fallback.href);
    });
  return;
}
// Both exams enter Thinking through Explore. Explicit practice and mock
// links continue to use the existing question banks, timer and scoring.
if(thinkingRoute && (!thinkingView || thinkingView==='explore') && !pageParams.has('start')){
  window.topicLayoutReady=import('./thinking-explore.js?v=2')
    .then(module=>module.mount(thinking(),exam==='oc',topic))
    .catch(error=>{
      console.error(error);
      const fallback=new URL(location.href);
      fallback.searchParams.set('view','practice');
      location.replace(fallback.href);
    });
  return;
}
if(topicWorkspace&&stream==='math'&&requestedStream==='math'&&window.openReasoning){
  window.topicLayoutReady=window.openReasoning(topicsFor('mix'),()=>make('mixed'));
  return;
}
function paintLearn(){
 const box=$('vocabLearn');
 if(!box)return;
 if(stream!=='writing'||!window.SKILLUP_WRITING_VOCAB){box.hidden=true;return}
 const card=window.SKILLUP_WRITING_VOCAB.learn();
 box.hidden=false;
 box.innerHTML=`<span class="kicker">LEARN THIS WORD</span><h3>${card.title}</h3><p><b>Meaning:</b> ${card.meaning}</p><p><b>In a sentence:</b> ${card.example}</p><p><b>How to use it:</b> ${card.use}</p><p><b>Tone:</b> ${card.tone}</p>`;
}
function updateHeader(){
 document.body.dataset.stream=stream;
 const isThinking=stream==='thinking',isReading=stream==='reading',isWriting=stream==='writing';
 if(exam==='oc'){
   document.title='OC Practice | Acorn & Shine';
   document.body.dataset.exam='oc';
   const home=$('examHome');if(home){home.href='oc.html';home.textContent='OC';}
   const sw=$('examSwitch');if(sw){sw.hidden=false;sw.querySelectorAll('[data-oc-stream]').forEach(a=>a.classList.toggle('active',a.dataset.ocStream===stream));}
   const streambar=$('streambar');if(streambar)streambar.setAttribute('aria-hidden','true');
   $('heroTag').textContent=isThinking?'OC · THINKING SKILLS':isReading?'OC · READING':'OC · MATHEMATICAL REASONING';
   $('heroTitle').innerHTML=isThinking?'Think clearly.<br><span>Reason carefully.</span>':isReading?'Read closely.<br><span>Find the evidence.</span>':'Build reasoning.<br><span>Then test it.</span>';
   $('heroDesc').textContent=isThinking?'OC Thinking Skills includes logical reasoning, figure patterns, symmetry, shape puzzles and cube rotations.':isReading?'Focused OC reading practice with original Acorn & Shine passages, inference and vocabulary in context.':'Use the dedicated OC mathematical reasoning pool.';
   $('mockTabLabel').textContent=isThinking||isReading?'30-question OC Mock':'OC Mock';
   $('mode5').textContent=isThinking?'Core Thinking':isReading?'Reading Core':'Core';
   $('mode6').textContent=isThinking?'Challenge Thinking':isReading?'Reading Challenge':'Challenge';
   $('modeMix').textContent=isThinking?'Mixed OC Thinking':isReading?'Mixed OC Reading':'Mixed OC';
   $('notice').innerHTML='Use <b>Practice</b> to learn from hints. Use <b>Mock</b> when you are ready to work without hints.';
   $('practiceHeading').textContent=isThinking?'Choose an OC Thinking Skills topic':isReading?'Choose an OC Reading skill':'Choose an OC reasoning skill';
   $('practiceSub').textContent=isThinking?'Logic, evidence, ordering, visual sequences, figure matching, symmetry and cube rotations.':isReading?'Paired texts, inference and vocabulary in context.':'Focused OC reasoning practice.';
   $('mockTitle').textContent=isThinking?'30-question OC Thinking Skills Mock':isReading?'30-question OC Reading Mock':'OC Mathematical Reasoning Mock';
   $('mockIntroText').textContent='Mixed OC practice questions. No hints. Move between questions before finishing.';
   $('sourceNote').textContent='Acorn & Shine OC practice is independent and does not reproduce official NSW Opportunity Class test questions.';
 }else{
   document.body.dataset.exam='selective';
   const sw=$('examSwitch');if(sw)sw.hidden=true;
   const streambar=$('streambar');if(streambar)streambar.removeAttribute('aria-hidden');
   document.title=lockedStream==='reading'?'Selective Reading Practice | Acorn & Shine':'Selective Practice | Acorn & Shine';
   const home=$('examHome');if(home){home.href='selective.html';home.textContent='Selective';}
   $('heroTag').textContent=isWriting?'SELECTIVE · WRITING VOCABULARY':isThinking?'SELECTIVE · THINKING SKILLS':isReading?'SELECTIVE · READING':'NSW SELECTIVE · MATHEMATICAL REASONING';
   $('heroTitle').innerHTML=isWriting?'Use precise words.<br><span>Then write with them.</span>':isThinking?'Think clearly.<br><span>Reason carefully.</span>':isReading?'Read closely.<br><span>Find the evidence.</span>':'Build reasoning.<br><span>Then test it.</span>';
   $('heroDesc').textContent=isWriting?'Learn high-value writing words such as cognitive, fascination, convey and evaluate. See the meaning, a model sentence and how to use the word, then practice.' :isThinking?'Selective Thinking Skills includes logic, non-verbal figure patterns, cube rotations, symmetry and visual reasoning.':isReading?'Selective-style reading practice with original Acorn & Shine passages.':'Focused Year 5–6 mathematical reasoning practice.';
   $('mockTabLabel').textContent=isWriting?'20-word Mock':isThinking||isReading?'30-question Mock':'35-question Mock';
   $('mode5').textContent=isWriting?'Core words':isThinking?'Foundation Thinking':isReading?'Reading Core':'Year 5 Foundation';
   $('mode6').textContent=isWriting?'Challenge words':isThinking?'Challenge Thinking':isReading?'Reading Challenge':'Year 6 Textbook + Selective';
   $('modeMix').textContent=isWriting?'Mixed words':isThinking?'Mixed Thinking':isReading?'Mixed Reading':'Mixed Year 5–6';
   $('notice').innerHTML=isWriting?'First read the <b>Learn this word</b> card. Then answer the practice question. The mock has 20 questions and 20 minutes.':'Use <b>Practice</b> to learn from hints. Use <b>Mock</b> when you are ready.';
   $('practiceHeading').textContent=isWriting?'Choose a writing-vocabulary skill':isThinking?'Choose a Thinking Skills topic':isReading?'Choose a Reading skill':'Choose a skill, or use Mixed Selective';
   $('practiceSub').textContent=isWriting?'Meaning, model sentences, fill-the-blank and tone.':isThinking?'Logic, evidence, ordering, visual sequences, figure matching, symmetry and cube rotations.':isReading?'Paired texts, inference and vocabulary in context.':'Practice one topic at a time with a short hint after each question.';
   $('mockTitle').textContent=isWriting?'20-question Writing Vocabulary Mock':isThinking?'30-question Thinking Skills Mock':isReading?'30-question Selective Reading Mock':'35-question Mathematical Reasoning Mock';
   $('mockIntroText').textContent=isWriting?'20 mixed writing-vocabulary questions. 20 minutes. No learn card during the mock.':'Mixed questions. No hints. Move between questions before finishing.';
   $('sourceNote').textContent=isWriting?'Writing Vocabulary uses original Acorn & Shine word cards and sentences for precise written language.':'Acorn & Shine Selective practice is independent and does not reproduce official NSW test questions.';
 }
 document.querySelectorAll('.streambar button').forEach(b=>b.classList.toggle('active',b.dataset.stream===stream));
}
function buildTopics(){
 const list=topicsFor(mode),target=practiceTarget(),host=$('topics');
 const entries=list.filter(x=>x[0]!=='mixed');
 $('topicCount').textContent=entries.length;
 host.replaceChildren();
 const mixed=document.createElement('button');
 mixed.type='button';
 mixed.className='topic '+(topic==='mixed'?'active':'');
 mixed.dataset.topic='mixed';
 const mixedName=stream==='writing'?'Mixed writing words':stream==='thinking'?(exam==='oc'?'Mixed OC Thinking':'Mixed Thinking'):stream==='reading'?(exam==='oc'?'Mixed OC Reading':'Mixed Reading'):(exam==='oc'?'Mixed OC':'Mixed Selective');
 const title=document.createElement('b');title.textContent='⚡ '+mixedName;
 const sub=document.createElement('span');sub.textContent=stream==='writing'?'Meaning, usage, context and tone':stream==='thinking'?'Logic and figure reasoning together':'Random questions across available skills';
 mixed.append(title,sub);
 mixed.setAttribute('aria-pressed',String(topic==='mixed'));
 mixed.onclick=()=>choose('mixed');
 host.appendChild(mixed);
 function appendTopic(entry){
  const b=document.createElement('button');b.type='button';b.dataset.topic=entry[0];
  b.className='topic '+(topic===entry[0]?'active':'');
  const label=document.createElement('b');label.textContent=entry[1]+' '+entry[2];
  const desc=document.createElement('span');desc.textContent=entry[3];
  b.append(label,desc);
  b.setAttribute('aria-pressed',String(topic===entry[0]));
  b.onclick=()=>choose(entry[0]);host.appendChild(b);
 }
 function addGroup(name,description){
  const group=document.createElement('div');group.className='thinking-topic-heading';
  const heading=document.createElement('h3');heading.textContent=name;
  const desc=document.createElement('p');desc.textContent=description;
  group.append(heading,desc);host.appendChild(group);
 }
 if(stream==='thinking'){
  addGroup('Verbal & Logical Reasoning','Logic, evidence, ordering, family relationships, assumptions and numerical thinking');
  entries.filter(x=>!visualTopicIds.has(x[0])).forEach(appendTopic);
  addGroup('Visual & Non-verbal Reasoning','Figure patterns, rotations, cube and dice puzzles, symmetry, matching, odd one out and counting shapes');
  entries.filter(x=>visualTopicIds.has(x[0])).forEach(appendTopic);
 }else entries.forEach(appendTopic);
 $('qnum').textContent=`${qnum} / ${target}`;
}
function saveSelectionToUrl(){
 const params=new URLSearchParams(location.search);
 params.set('stream',stream);
 if(topic==='mixed')params.delete('topic');
 else params.set('topic',topic);
 history.replaceState(null,'',location.pathname+'?'+params.toString()+location.hash);
}
function choose(id){topic=id;qnum=1;score=attempted=0;saveSelectionToUrl();buildTopics();nextQ();showQuiz()}
function renderAnswers(hostId,q,clickHandler){
 const host=$(hostId);host.replaceChildren();
 (q.image?q.choices:shuffle(q.choices)).forEach((v,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=v;
  b.dataset.key=String(i+1);
  b.setAttribute('aria-keyshortcuts',String(i+1));
  b.setAttribute('aria-pressed','false');
  b.title='Press '+(i+1)+' to choose this answer';
  b.onclick=()=>clickHandler(b,v);
  host.appendChild(b);
 });
}
function renderVisual(figureId,imageId,q){
 const figure=$(figureId),img=$(imageId);
 if(!figure||!img)return;
 // Only locally maintained SVG/PNG assets may be displayed by this component.
 const source=(q?.imageMobile && window.matchMedia('(max-width:650px)').matches) ? q.imageMobile : q?.image;
 if(typeof source!=='string'||!/^assets\/selective\/thinking\/[a-zA-Z0-9_-]+\.(svg|png)$/.test(source)){
   figure.hidden=true;
   figure.closest('.quiz')?.classList.remove('visual-problem');
   img.removeAttribute('src');
   img.alt='';
   figure.querySelector('.visual-full-link')?.removeAttribute('href');
   return;
 }
 img.alt=q.imageAlt||'Visual reasoning diagram';
 img.onerror=()=>{figure.hidden=true;};
 figure.closest('.quiz')?.classList.add('visual-problem');
 img.src=source;
 const zoom=figure.querySelector('.visual-full-link');
 if(zoom)zoom.href=source;
 figure.hidden=false;
}
let lastPracticePageScroll=0,lastPracticeTopic='mixed',dialogWasOpen=false;
let answerLocked=false;
function updateDynamicProgress(){
 const total=practiceTarget(),meter=$('practiceDialogMeter'),fill=$('practiceDialogMeterFill');
 const scoreLabel=$('practiceDialogScore');
 if(meter){meter.setAttribute('aria-valuemax',String(total));meter.setAttribute('aria-valuenow',String(qnum))}
 if(fill)fill.style.width=Math.max(0,Math.min(100,qnum/total*100))+'%';
 if(scoreLabel)scoreLabel.textContent=attempted?score+' / '+attempted+' correct':'0 correct';
}
function renderReasoningCue(q){
 const cue=$('reasoningCue');
 if(!cue)return;
 cue.replaceChildren();cue.hidden=true;
 // Display only when the wording clearly describes repeated meetings.
 // The unknown day count is intentionally not supplied.
 if(q?.image)return;
 const sentence=q?.text||'';
 const period=sentence.match(/meets? every (\d+) days?/i);
 const ordinal=sentence.match(/(\d+)(?:st|nd|rd|th) meeting/i);
 const first=sentence.match(/first meeting is on (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)/i);
 const gap=Number(period?.[1]),count=Number(ordinal?.[1]);
 if(!gap||!count||count<3||count>7||gap>30)return;
 const header=document.createElement('div');header.className='reasoning-cue-head';
 const title=document.createElement('strong');title.className='reasoning-cue-title';title.textContent='Visualise the meeting schedule';
 const helper=document.createElement('span');helper.className='reasoning-cue-helper';helper.textContent='Count the gaps between meetings';
 header.append(title,helper);
 const stages=document.createElement('div');stages.className='reasoning-steps';
 for(let n=1;n<=count;n++){
  const stage=document.createElement('div');stage.className='reasoning-stage';
  const marker=document.createElement('span');marker.className='reasoning-stage-marker';marker.textContent=n===count?'?':String(n);
  const label=document.createElement('span');label.className='reasoning-stage-label';label.textContent='Meet '+n;
  const day=document.createElement('span');day.className='reasoning-stage-day';day.textContent=n===1&&first?first[1]:'';
  stage.append(marker,label,day);stages.appendChild(stage);
  if(n<count){const connector=document.createElement('div');connector.className='reasoning-step-connector';connector.textContent='+'+gap+' d';stages.appendChild(connector)}
 }
 cue.append(header,stages);cue.hidden=false;
}
function updateAnswerInteraction(){
 const answers=$('answers');
 if(!answers)return;
 answers.classList.toggle('locked',answerLocked);
 [...answers.querySelectorAll('button')].forEach(b=>{
  b.setAttribute('aria-pressed',String(b===selected));
 });
 $('check').disabled=answerLocked||!selected;
}

function practiceDialogState(){return !!$('practiceDialog')?.open}
function updatePracticeDialogHeader(){
 const title=$('practiceDialogTitle'),eyebrow=$('practiceDialogHelp'),progress=$('practiceDialogProgress');
 if(title)title.textContent=current?._name||((stream==='thinking')?'Thinking Skills':'Practice');
 if(eyebrow)eyebrow.textContent='SKILLUP · '+(exam==='oc'?'OC':'SELECTIVE')+' · '+(stream==='thinking'?'THINKING SKILLS':stream.toUpperCase());
 if(progress)progress.textContent='Question '+qnum+' of '+practiceTarget();
 updateDynamicProgress();
}
function restorePracticeScreen(){
 const holder=$('practiceDialogQuestionHost');
 const quiz=holder?.querySelector('.quiz');
 if(quiz)$('practiceView').appendChild(quiz);
 document.body.classList.remove('practice-dialog-active');
 $('practiceView')?.classList.remove('answering');
 const close=$('backToTopics');if(close)close.hidden=true;
 if(!dialogWasOpen)return;
 dialogWasOpen=false;
 const target=[...document.querySelectorAll('#topics button[data-topic]')].find(b=>b.dataset.topic===lastPracticeTopic);
 if(target)target.focus({preventScroll:true});
 window.scrollTo({top:lastPracticePageScroll,behavior:'instant'});
}
function closePracticeDialog(){
 const dialog=$('practiceDialog');
 if(dialog?.open)dialog.close();
 restorePracticeScreen();
}
function renderReadingPassage(id,q,beforeId){
 let box=$(id);
 if(!box){box=document.createElement('div');box.id=id;box.className='reading-passage';box.setAttribute('aria-label','Reading passage');$(beforeId).before(box);}
 box.textContent=stream==='reading'?(q.passage||''):'';box.hidden=!box.textContent;
}
function reasoningFor(q){
 if(!q)return '';
 if(q.explanation)return q.explanation;
 const mean=q.text.match(/^Find the mean of (\d+), (\d+), (\d+)/i);
 if(mean){const values=mean.slice(1).map(Number),sum=values.reduce((a,b)=>a+b,0);return values.join(' + ')+' = '+sum+'. Divide by 3: '+sum+' ÷ 3 '+(sum%3?'≈ ':'= ')+q.answer+'.'}
 return q.why||q.tip||'';
}
function nextQ(){
 current=readingItems.length?readingItems[readingIndex++%readingItems.length]:make();selected=null;answerLocked=false;paintLearn();
 $('question').textContent=current.text;
 renderReadingPassage('readingPassage',current,'question');
 renderReasoningCue(current);
 renderVisual('questionFigure','questionImage',current);
 const worked=$('cubeExplanation');if(worked){worked.hidden=true;worked.textContent='';}
 $('tip').textContent='💡 '+(current.tip||'Use your best reasoning.');
 $('feedback').textContent='';
 $('feedback').classList.remove('is-correct','is-wrong');
 $('badge').textContent=topic==='mixed'?(stream==='writing'?'Mixed writing words':stream==='thinking'?(exam==='oc'?'Mixed OC Thinking':'Mixed Thinking'):stream==='reading'?(exam==='oc'?'Mixed OC Reading':'Mixed Reading'):(exam==='oc'?'Mixed OC':'Mixed Selective')):current._name;
 $('level').textContent=current._year||modeLabel();
 $('qnum').textContent=`${qnum} / ${practiceTarget()}`;
 $('score').textContent=`${score} / ${attempted}`;
 updatePracticeDialogHeader();
 if(practiceDialogState())$('practiceDialogScroll').scrollTop=0;
 renderAnswers('answers',current,(b)=>{
  if(answerLocked)return;
  const host=$('answers');
  host.querySelectorAll('button').forEach(z=>z.classList.remove('selected'));
  b.classList.add('selected');selected=b;updateAnswerInteraction();
 });
 updateAnswerInteraction();
 const quiz=$('question')?.closest('.quiz');
 if(quiz){
  quiz.classList.remove('dynamic-quiz');
  void quiz.offsetWidth;
  quiz.classList.add('dynamic-quiz');
  quiz.scrollLeft=0;
 }
}
function setView(v){
 if(v!=='practice'&&practiceDialogState())closePracticeDialog();
 view=v;
 document.querySelectorAll('.top-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.view===v));
 $('practiceView').hidden=v!=='practice';$('mockView').hidden=v!=='mock';
 if(v==='mock')showMockIntro();else $('timerText').textContent='—';
}
function showTopics(){closePracticeDialog()}
function showQuiz(){
 const dialog=$('practiceDialog'),holder=$('practiceDialogQuestionHost');
 const quiz=$('practiceView').querySelector('.quiz')||holder?.querySelector('.quiz');
 if(!dialog||!holder||!quiz)return;
 if(!dialog.open){
  lastPracticePageScroll=window.scrollY;
  lastPracticeTopic=topic;
  holder.appendChild(quiz);
  dialog.showModal();
  dialogWasOpen=true;
  document.body.classList.add('practice-dialog-active');
 }
 $('practiceView').classList.add('answering');
 $('backToTopics').hidden=false;
 updatePracticeDialogHeader();
 $('practiceDialogScroll').scrollTop=0;
 $('backToTopics').focus({preventScroll:true});
}
function setStream(s){
 if(s==='reading'&&!lockedStream){
   location.assign(exam==='oc'?'selective-practice.html?exam=oc&stream=reading':'selective-reading-practice.html');
   return;
 }
 if(s==='thinking'&&!lockedStream){
   location.assign('selective-practice.html?'+(exam==='oc'?'exam=oc&':'')+'stream=thinking');
   return;
 }
 if(lockedStream&&s!==lockedStream)return;
 if(exam==='oc'&&s==='math'){location.href='assessment-practice.html?mode=oc4';return}
 stream=s;topic='mixed';score=attempted=0;qnum=1;mode='mix';
 saveSelectionToUrl();
 document.querySelectorAll('.modebar button').forEach(b=>b.classList.toggle('active',b.dataset.mode==='mix'));
 updateHeader();buildTopics();nextQ();showMockIntro();setView('practice');showTopics();
}
function ensureWritingButton(){
 if(exam==='oc'||lockedStream)return;
 const bar=document.querySelector('.streambar');
 if(!bar||bar.querySelector('[data-stream="writing"]'))return;
 const b=document.createElement('button');b.dataset.stream='writing';b.textContent='✍️ Writing Vocabulary';bar.appendChild(b);b.onclick=()=>setStream('writing');
 if(!$('vocabLearn')){const box=document.createElement('aside');box.id='vocabLearn';box.className='vocab-learn';box.hidden=true;const quiz=document.querySelector('#practiceView .quiz')||document.querySelector('.quiz');if(quiz)quiz.parentNode.insertBefore(box,quiz)}
}
document.querySelectorAll('.streambar button').forEach(b=>{
 if(exam==='oc'&&b.dataset.stream==='math'){b.textContent='🔢 OC Mathematical Reasoning';b.onclick=()=>location.href='assessment-practice.html?mode=oc4';}
 else b.onclick=()=>setStream(b.dataset.stream);
});
{const _bt=$('backToTopics');if(_bt)_bt.onclick=showTopics;}
{const dialog=$('practiceDialog');if(dialog){
 dialog.addEventListener('cancel',e=>{e.preventDefault();closePracticeDialog()});
 dialog.addEventListener('close',restorePracticeScreen);
}}
{const dialog=$('practiceDialog');
 if(dialog)dialog.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey||event.isComposing)return;
  const target=event.target;
  if(target?.matches?.('input,textarea,select,[contenteditable="true"]'))return;
  if(/^[1-4]$/.test(event.key)){
   const button=$('answers')?.children[Number(event.key)-1];
   if(!button||answerLocked)return;
   event.preventDefault();button.click();button.focus({preventScroll:true});return;
  }
  if(event.key==='Enter'&&target?.id!=='backToTopics'&&target?.id!=='next'&&target?.id!=='check'){
   event.preventDefault();
   if(answerLocked)$('next').click();else if(selected)$('check').click();
  }
 });
}
document.querySelectorAll('.top-tabs button').forEach(b=>b.onclick=()=>setView(b.dataset.view));
document.querySelectorAll('.modebar button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.modebar button').forEach(x=>x.classList.remove('active'));b.classList.add('active');mode=b.dataset.mode;topic='mixed';score=attempted=0;qnum=1;updateHeader();buildTopics();nextQ();showMockIntro();showTopics()});
$('check').onclick=()=>{
 if(!selected||answerLocked)return;
 attempted++;answerLocked=true;
 const ok=String(selected.textContent)===String(current.answer);
 const feedback=$('feedback');
 if(ok){
  score++;
  selected.classList.add('correct');
  feedback.textContent='✓ Correct — well reasoned!';
  feedback.classList.add('is-correct');
  const scoreElement=$('practiceDialogScore');
  if(scoreElement){scoreElement.classList.remove('score-pop');void scoreElement.offsetWidth;scoreElement.classList.add('score-pop')}
 }else{
  selected.classList.add('wrong');
  [...$('answers').children].find(b=>String(b.textContent)===String(current.answer))?.classList.add('correct');
  feedback.textContent='Correct answer: '+current.answer;
  feedback.classList.add('is-wrong');
 }
 selected.dataset.checked='1';
 $('score').textContent=score+' / '+attempted;
 updateAnswerInteraction();updateDynamicProgress();
};
$('check').addEventListener('click',()=> {
  const box=$('cubeExplanation');
  if(!box || !selected?.dataset.checked) return;
  const explanation=reasoningFor(current);
  box.textContent=explanation||'';
  box.hidden=!explanation;
});
$('next').onclick=()=>{const target=practiceTarget();qnum=qnum>=target?1:qnum+1;nextQ()};
let mockQs=[],mockAnswers=[],mockIndex=0,mockSeconds=1500,mockTimer=null,mockDeadline=0;
function showMockIntro(){clearInterval(mockTimer);mockSeconds=mockDuration();$('mockIntro').hidden=false;$('mockQuiz').hidden=true;$('mockResult').hidden=true;tick()}
function buildMock(){
 if(readingItems.length){mockQs=shuffle(readingItems).slice(0,mockTarget());mockAnswers=Array(mockQs.length).fill(null);mockIndex=0;mockSeconds=mockDuration();return;}
 if(topicWorkspace && topic!=='mixed'){
   mockQs=[];const seen=new Set();
   for(let attempt=0;attempt<180 && mockQs.length<20;attempt++){
     const q=make(topic);
     if(!seen.has(q.text)){seen.add(q.text);mockQs.push(q)}
   }
   mockAnswers=Array(mockQs.length).fill(null);mockIndex=0;mockSeconds=mockDuration();return;
 }
 const total=mockTarget();mockQs=[];mockAnswers=Array(total).fill(null);mockIndex=0;mockSeconds=mockDuration();const seen=new Set();let guard=0;while(mockQs.length<total&&guard++<1200){const q=make(stream==='thinking'&&topic!=='mixed'?topic:'mixed'),key=q.text+'|'+q.answer;if(seen.has(key))continue;seen.add(key);mockQs.push(q)}while(mockQs.length<total)mockQs.push(make(stream==='thinking'&&topic!=='mixed'?topic:'mixed'))}
function tick(){const m=Math.floor(mockSeconds/60),s=mockSeconds%60;$('mockTimer').textContent=`${m}:${String(s).padStart(2,'0')}`;$('timerText').textContent=$('mockTimer').textContent}
function renderMock(){const q=mockQs[mockIndex],total=mockTarget();$('mockCount').textContent=`Question ${mockIndex+1} of ${total} · ${q._year||modeLabel()} · ${q._name}`;$('mockQuestion').textContent=q.text;renderReadingPassage('mockReadingPassage',q,'mockQuestion');renderVisual('mockQuestionFigure','mockQuestionImage',q);$('mockAnswers').innerHTML='';q.choices.forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;if(mockAnswers[mockIndex]===i)b.classList.add('selected');b.onclick=()=>{mockAnswers[mockIndex]=i;renderMock()};$('mockAnswers').appendChild(b)});$('mockPrev').disabled=mockIndex===0;$('mockNext').textContent=mockIndex===total-1?'Finish Mock':'Next →'}
function startMock(){clearInterval(mockTimer);buildMock();$('mockIntro').hidden=true;$('mockResult').hidden=true;$('mockQuiz').hidden=false;renderMock();tick();mockDeadline=Date.now()+mockSeconds*1000;mockTimer=setInterval(()=>{mockSeconds=Math.max(0,Math.ceil((mockDeadline-Date.now())/1000));tick();if(mockSeconds<=0)finishMock()},1000)}
function finishMock(){clearInterval(mockTimer);let totalScore=0;const by={},wrong=[];mockQs.forEach((q,i)=>{const ci=q.choices.findIndex(v=>String(v)===String(q.answer)),ok=mockAnswers[i]===ci;totalScore+=ok?1:0;by[q._name]??={r:0,t:0};by[q._name].t++;if(ok)by[q._name].r++;else wrong.push({passage:q.passage,q:q.text,a:q.answer,c:mockAnswers[i]===null?'No answer':q.choices[mockAnswers[i]],n:q._name,image:q.image||null,imageMobile:q.imageMobile||null,imageAlt:q.imageAlt||'',explanation:q.explanation||''})});const total=mockTarget(),pct=Math.round(totalScore/total*100);$('mockQuiz').hidden=true;$('mockResult').hidden=false;$('mockMark').textContent=`${totalScore}/${total}`;$('mockMessage').textContent=pct>=85?'Excellent. Review any missed words, then write two of them in a paragraph.':pct>=70?'Strong result — review the missed words below.':pct>=50?'Revisit the Learn card, then try again.':'Return to Practice with the learn cards first.';$('mockBreakdown').innerHTML=Object.entries(by).sort((a,b)=>(a[1].r/a[1].t)-(b[1].r/b[1].t)).map(([n,v])=>`<p><b>${n}</b> — ${v.r}/${v.t}</p>`).join('');$('mockReview').innerHTML=wrong.length?wrong.map((x,i)=>`<details><summary>${i+1}. ${x.n}: ${x.q}</summary><p>Your answer: <b>${x.c}</b></p><p>Correct answer: <b>${x.a}</b></p></details>`).join(''):'<p>✓ No mistakes.</p>';// Show the actual diagram alongside a missed visual question in mock review.
wrong.forEach((w,i)=>{
  const reviewed=$('mockReview').querySelectorAll('details')[i];
  if(w.passage && reviewed){const passage=document.createElement('p');passage.className='reading-passage';passage.textContent=w.passage;reviewed.querySelector('summary').after(passage);}
  if(!w.image||!/^assets\/selective\/thinking\/[a-zA-Z0-9_-]+\.(svg|png)$/.test(w.image))return;
  const detail=$('mockReview').querySelectorAll('details')[i];
  if(!detail)return;
  const img=document.createElement('img');
  img.className='review-figure';
  img.src=(w.imageMobile&&window.matchMedia('(max-width:650px)').matches)?w.imageMobile:w.image;
  img.alt=w.imageAlt||'Visual reasoning diagram';
  detail.appendChild(img);
  if(w.explanation){
    const explanation=document.createElement('p');
    explanation.className='cube-review-explanation';
    explanation.textContent=w.explanation;
    detail.appendChild(explanation);
  }
});
if(topicWorkspace && topic!=='mixed'){
 $('mockMessage').textContent=totalScore===total?'You answered every question correctly.':'Open a missed question below to review your answer.';
}
localStorage.setItem(`skillup-${exam}-${stream}-last`,JSON.stringify({score:totalScore,total,pct,date:new Date().toISOString()}))}
$('startMock').onclick=startMock;$('retryMock').onclick=startMock;$('mockPrev').onclick=()=>{if(mockIndex){mockIndex--;renderMock()}};$('mockNext').onclick=()=>{if(mockIndex===mockTarget()-1)finishMock();else{mockIndex++;renderMock()}};
if(exam==='oc'&&stream==='writing')stream='thinking';
if (stream === 'reading' && reading().some(entry => entry[0] === pageParams.get('topic'))) {
  topic = pageParams.get('topic');
}
if(topicWorkspace && topicsFor(mode).some(entry=>entry[0]===pageParams.get('topic'))) topic=pageParams.get('topic');
function setupTopicWorkspace(){
 const names={math:'Mathematical Reasoning',thinking:'Thinking Skills',reading:'Reading',writing:'Writing Vocabulary'};
 const entry=topicsFor(mode).find(item=>item[0]===topic && topic!=='mixed');
 const panel=$('practiceView'), quiz=panel.querySelector('.quiz');
 document.body.classList.add('topic-workspace');
 const style=document.createElement('style');
 style.textContent='.topic-workspace [hidden]{display:none!important}.topic-workspace .sel-head,.topic-workspace #notice,.topic-workspace .stats{display:none!important}.topic-workspace #practiceView:not([hidden])>.quiz{display:block!important}.topic-nav{display:flex;flex-wrap:wrap;gap:.6rem;margin:1rem 0}.topic-nav a,.topic-back{display:inline-block;padding:.55rem .9rem;color:#153c68;font-weight:800}.topic-nav a[aria-current]{background:#173f64;color:white;border-radius:.65rem}.topic-workspace #practiceHeading{margin-top:2rem}.topic-workspace .topic-intro{padding:1rem 0}.topic-workspace .worked-solution{background:#eef6ef;border-radius:.75rem;padding:1rem;white-space:pre-line}';
 document.head.append(style);
 function link(label,id,section){
   const url=new URL(location.href);url.searchParams.delete('start');
   for(const [key,value] of Object.entries({topic:id,view:section})){
     if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);
   }
   const a=document.createElement('a');a.href=url.href;a.textContent=label;return a;
 }
 const intro=document.createElement('header');intro.className='topic-intro';panel.before(intro);
 const back=entry?link('← All '+names[stream]+' topics'):document.createElement('a');
 if(!entry){back.href='selective.html';back.textContent='← Selective preparation'}
 back.className='topic-back';intro.append(back);
 const heading=document.createElement('h1');heading.textContent=entry?entry[2]:names[stream];intro.append(heading);
 if(!entry){
   if(stream==='writing'){
     const workshop=document.createElement('button');workshop.className='next';workshop.textContent='Open writing workshop';
     workshop.onclick=()=>document.querySelector('[data-stream="essay"]')?.click();intro.append(workshop);
   }
   panel.prepend(quiz);$('practiceHeading').textContent='Choose a subtopic';
   $('practiceSub').textContent='Select a skill to learn it, practise questions or take a timed test.';
   for(const button of $('topics').querySelectorAll('[data-topic]')){
     if(button.dataset.topic==='mixed'){button.remove();continue}
     button.onclick=()=>location.assign(link('',button.dataset.topic,'learn').href);
   }
   return;
 }
 const desc=document.createElement('p');desc.textContent=entry[3];intro.append(desc);
 const section=pageParams.get('view')||'learn';
 const nav=document.createElement('nav');nav.className='topic-nav';nav.setAttribute('aria-label','Topic activities');
 for(const [key,label] of [['learn','Learn'],['practice','Practice'],['mock','Test']]){
   const a=link(label,topic,key);if(section===key)a.setAttribute('aria-current','page');nav.append(a);
 }
 intro.append(nav);
 for(const id of ['practiceHeading','practiceSub','topics'])$(id).style.display='none';
 if(section==='mock'){
   $('mockTitle').textContent=entry[2]+' test';
   $('mockIntroText').textContent=readingItems.length?mockTarget()+' questions · '+Math.floor(mockDuration()/60)+' min '+mockDuration()%60+' sec. Review your answers when you finish.':'Answer up to 20 different questions on this topic in 20 minutes. Review your answers when you finish.';
   $('startMock').textContent='Start topic test';$('retryMock').textContent='Try another topic test';return;
 }
 if(section==='practice'){
   const progress=document.createElement('p');intro.append(progress);
   function status(){progress.textContent='Question '+qnum+' of '+practiceTarget()+' · '+score+' correct'}
   status();$('check').addEventListener('click',status);
   $('next').onclick=()=>{if(!answerLocked)return;if(qnum===practiceTarget()){quiz.hidden=true;quiz.style.setProperty('display','none','important');progress.textContent='Practice complete · '+score+' of '+practiceTarget()+' correct';return}qnum++;nextQ();status()};return;
 }
 const title=document.createElement('h2');title.textContent='Worked example';intro.append(title);
 for(const el of [$('answers'),$('check').parentElement,$('tip')])if(el)el.hidden=true;
 const solution=document.createElement('p');solution.className='worked-solution';
 solution.textContent=[current.tip,reasoningFor(current),'Answer: '+current.answer].filter((v,i,a)=>v&&a.indexOf(v)===i).join('\n\n');
 quiz.append(solution,link('Practise this skill →',topic,'practice'));
}
function applySidebar(){
 const {mount,activities,node}=window.SelectiveLayout;
 const names={math:'Mathematical Reasoning',reading:'Reading',thinking:'Thinking Skills',writing:'Writing Vocabulary'};
 const entries=topicsFor(mode).filter(row=>row[0]!=='mixed');
 function url(id,section){
   const u=new URL(location.href);u.searchParams.delete('start');
   if(id==='mixed'){
     u.searchParams.delete('topic');
     if(hasExplore)u.searchParams.set('view','practice');else u.searchParams.delete('view');
   }
   else{u.searchParams.set('topic',id);u.searchParams.set('view',section)}
   return u.href;
 }
 const panel=$('practiceView'),intro=document.querySelector('.topic-intro');
 const main=mount(panel.parentNode,names[stream],[['mixed','Mixed questions'],...entries.map(row=>[row[0],row[2]])],topic,id=>url(id,hasExplore?'explore':'learn'));
 if(hasExplore){
   const crumb=document.querySelector('.sl-crumb a');
   crumb.textContent=exam==='oc'?'OC':'Selective';
   crumb.href=exam==='oc'?'oc.html':'selective.html';
   if(exam==='oc'){
     document.querySelector('.sl-title').textContent='OC '+names[stream];
     document.title='OC '+names[stream]+' | Acorn & Shine';
     document.querySelector('.sel-header nav').children[1].href='oc.html';
   }
 }
 main.append(intro,panel,$('mockView'));intro.querySelector('.topic-back')?.remove();intro.querySelector('h1')?.remove();
 intro.querySelector('.topic-nav')?.remove();
 for(const id of ['practiceHeading','practiceSub','topics'])$(id).hidden=true;
 const phase=pageParams.get('view')||(topic==='mixed'?'practice':'learn');
 const hint=node('button','Show hint','sl-hint');hint.type='button';hint.setAttribute('aria-controls','tip');
 $('check').parentNode.prepend(hint);
 hint.onclick=()=>{const el=$('tip');el.hidden=!el.hidden;hint.textContent=el.hidden?'Show hint':'Hide hint';hint.setAttribute('aria-expanded',String(!el.hidden))};
 let foot;
 function refresh(){
   const id=topic==='mixed'?current._topic:topic;
   $('badge').textContent=phase==='learn'?'Worked example':stream==='reading'?'Read the passage':topic==='mixed'?'Random question':'Practice question';
   $('level').textContent=current._name;
   $('tip').hidden=true;hint.textContent='Show hint';hint.setAttribute('aria-expanded','false');
   const nav=activities(current._name,key=>url(id,key),topic==='mixed'?'':phase);
   if(hasExplore){
     const explore=node('a','Explore');explore.href=url(id,'explore');
     nav.querySelector('strong').after(explore);
     if(topic==='mixed'){
       const mixed=node('a','Mixed test');
       mixed.href=readingRoute?'selective-reading-practice.html?view=mock':'selective-practice.html?stream=thinking&view=mock';
       nav.append(mixed);
     }
   }
   if(foot)foot.replaceWith(nav);else main.append(nav);foot=nav;
 }
 refresh();$('next').addEventListener('click',refresh);
 if(phase==='learn')intro.querySelector('h2')?.remove();
}
if(topicWorkspace && stream==='reading' && topic!=='mixed'){
 readingItems=shuffle(window.SKILLUP_READING.items?.(topic)||[]).map(q=>({...q,_name:q.name,_year:'Reading',_topic:q.topic}));
}
if(hasExplore && exam==='oc' && !topicWorkspace){
 const tabs=document.querySelector('.top-tabs');
 const link=document.createElement('button');
 link.type='button';link.textContent='Explore';
 link.onclick=()=>location.assign('selective-practice.html?exam=oc&stream='+stream+'&view=explore&topic='+encodeURIComponent(topic));
 tabs.prepend(link);
}
ensureWritingButton();
updateHeader();buildTopics();nextQ();setView(requestedView);
if(topicWorkspace){
 setupTopicWorkspace();
 if(window.SelectiveLayout) applySidebar();
}
else if(requestedView === 'practice' && (topic !== 'mixed'||(lockedStream==='reading'&&pageParams.get('start')==='1')))showQuiz();
})();
