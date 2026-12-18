import './year6-texts.js?v=1';
import './year6-challenges.js?v=1';
import './year6-writing.js?v=3';
import './year6-language.js?v=1';
import './year6-extension.js?v=1';
import './year6-maths.js?v=1';

const {Year6Texts:texts, Year6Language:language, Year6Writing:writing, Year6Maths:maths} = window;
const subject = document.body.dataset.subject;
const numeric = subject === 'maths';
const terms = [
  ['Voice, memory and poetry','Number, operations and patterns'],
  ['Information and evidence','Fractions, percentages and ratio'],
  ['Perspective and argument','Measurement, space and geometry'],
  ['Performance and synthesis','Statistics, probability and modelling']
];
const routes = window.mathsPath('6');
const root = document.createElement('section');
root.id = 'year6-course';
root.setAttribute('aria-label','Year 6 course');
root.innerHTML = `
  <div class="y6-top"><div><small>YEAR 6 · 40 WEEKS</small><h2>Weekly syllabus</h2></div>
    <button type="button" id="y6-all" aria-controls="y6-overview" aria-expanded="false">Full year plan</button></div>
  <div id="y6-overview" hidden>
    <h2>Year 6 English and Maths</h2>
    <p>Each term has two five-week text studies. Revisit each set for a different purpose. Read a complete novel alongside the short texts, keeping a weekly evidence journal. Include works by First Nations Australian, other Australian and world authors. In Maths, sketch or estimate before calculating, then justify an extension.</p>
    <div id="y6-map"></div>
    <h3>How to check progress</h3>
    <p>At the end of each term, keep a first draft, the edited piece and a recording or notes from a short talk. For each area, mark “needs support”, “independent” or “can explain and transfer”.</p>
    <ul><li>Read fluently and support an inference with two relevant details. Compare a second source and identify uncertainty.</li>
    <li>Write for a real reader. Organise paragraphs, choose precise vocabulary, control complex sentences and explain an edit.</li>
    <li>Present and listen. Explain a visual, paraphrase a different view and respond to a question.</li>
    <li>Solve a new problem. Show a model, name units and assumptions, check the result, then change a condition and defend the new answer.</li></ul>
    <button type="button" id="y6-print">Print year plan</button>
  </div>
  <div class="y6-controls"><div id="y6-terms" role="group" aria-label="Term"></div>
  <select id="y6-week" aria-label="Choose a week"></select></div>
  <div id="y6-current"></div>
  <div class="y6-pager"><button type="button" id="y6-back">← Previous</button>
  <a id="y6-switch"></a><button type="button" id="y6-next">Next →</button></div>`;
const get = id => root.querySelector('#y6-'+id);
const make = (parent,tag,content,cls) => {
  const el = document.createElement(tag);
  if (content != null) el.textContent = content;
  if (cls) el.className = cls;
  parent.append(el);
  return el;
};
function link(parent, label, href) {
  const a = make(parent,'a',label);
  a.href = href;
  return a;
}
function activity(skill,n){
  return 'english-practice.html?grade=6&skill='+skill+'&activity='+n+'#lessonGrid';
}
function languageLinks(parent, start, count) {
  const extra = make(parent, 'details');
  make(extra, 'summary', 'Grammar and spelling challenges');
  for (let i=start; i<start+count; i++) {
    const row = make(extra, 'p');
    link(row, 'Grammar · '+window.Year6Extension.grammar[i].t, activity('grammar',17+i));
    make(row, 'br');
    link(row, 'Spelling · '+window.Year6Extension.spelling[i].t, activity('spelling',18+i));
  }
}
function page(subject,n){
  return 'subject.html?year=6&subject='+subject+'&week='+n+'#year6-course';
}
const title = i => numeric ? maths[i][1] : writing[i].title;
const entry = i => Math.floor(i/5);
const hero = document.querySelector('.maths-hero');
hero.after(root);
const banner = hero.querySelector('.maths-copy p');
banner.textContent = numeric ? 'Make a model, test a method and solve a harder version each week.' :
  'Read closely, compare sources and develop your own voice across four terms.';
const heroActions = hero.querySelector('.maths-actions');
const shortcut = link(heroActions,'Weekly syllabus','#year6-course');
heroActions.prepend(shortcut);
if (!numeric) {
  link(heroActions, 'Reading library',activity('reading',9));
  link(heroActions, 'Reading challenges',activity('reading',17));
  link(heroActions, 'Writing studio',activity('writing',7));
  link(heroActions, 'Writing challenges',activity('writing',51));
  const projects=make(root,'details',null,'y6-longread');
  make(projects,'summary','Editing workshops and independent projects · 91–100');
  writing.slice(84).forEach((task,j)=>{
    link(make(projects,'p'),(91+j)+' · '+task.t+' · '+task.title,activity('writing',91+j));
  });
}
if (subject==='english') {
  document.querySelector('.maths-library h2').textContent='Short introductory lessons';
}
for (let t=0;t<4;t++) {
  const b=make(get('terms'),'button','Term '+(t+1));
  b.type='button';
  b.onclick=()=>draw(t*10);
  const section=make(get('map'),'section');
  make(section,'h3','Term '+(t+1)+' · '+terms[t][0]+' / '+terms[t][1]);
  const list=make(section,'ol');
  list.start=t*10+1;
  for (let i=t*10;i<t*10+10;i++) {
    const li=make(list,'li');
    li.dataset.week=String(i+1);
    link(li,writing[i].t+' · '+writing[i].title,page('english',i+1));
    make(li,'span',texts[entry(i)].t+' · '+language[entry(i)].grammar.t);
    link(li,maths[i][1],page('maths',i+1));
  }
  if (!numeric) {
    const extra = make(section,'details');
    make(extra,'summary','Four reading challenges');
    window.Year6Challenges.slice(t*4,t*4+4).forEach((item,j) => {
      link(make(extra,'p'), item.genre+' · '+item.t, activity('reading',17+t*4+j));
    });
  }
  if (!numeric) languageLinks(section, 4*t, 4);
  link(section,'Assessment · '+writing[40+t].title,activity('writing',47+t));
}
get('all').onclick=()=>{
  const ov=get('overview');
  ov.hidden=!ov.hidden;
  get('all').setAttribute('aria-expanded', String(!ov.hidden));
  get('all').textContent=ov.hidden?'Full year plan':'Close plan';
};
get('print').onclick=()=>window.print();
function reveal(parent,label,value){
  const d=make(parent,'details');
  make(d,'summary',label);
  make(d,'p',value);
}
function check(parent,q) {
  const [ask,choices,answer,why] = q;
  make(parent,'h4',ask);
  const opts=make(parent,'div',null,'y6-answer');
  const feedback=make(parent,'p','');
  feedback.setAttribute('role','status');
  const pool=choices.slice();
  for(let i=pool.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  for (const option of pool) {
    const btn=make(opts,'button',option);
    btn.type='button';
    btn.onclick=()=>{
      const ok=option===choices[answer];
      for (const b of opts.children) b.setAttribute('aria-pressed',String(b===btn));
      feedback.textContent=(ok?'Correct. ':'Try again. ')+why;
      feedback.className=ok?'y6-ok':'y6-retry';
    };
  }
}
function experiment(box,i) {
  const result=make(box,'output','');
  result.setAttribute('aria-live','polite');
  if(i===34){
    const controls=make(box,'div',null,'y6-buttons');
    for (const count of [80,800]) {
      const run=make(controls,'button','Spin '+count+' times');
      run.type='button';
      run.onclick=()=>{
        let hits=0;
        for(let k=0;k<count;k++) if(Math.random()<3/8) hits++;
        const value=100*hits/count;
        make(result,'div',hits+' gold out of '+count+' ('+value.toFixed(2)+'%). Expected '+3*count/8+'. Gap '+Math.abs(value-37.5).toFixed(2)+' percentage points.');
      };
    }
  }else{
    const start=make(box,'select');
    start.setAttribute('aria-label','Starting number');
    for(const n of [3,2,5,7])start.add(new Option('Start at '+n,n));
    const run=make(box,'button','Run rule');
    run.type='button';
    run.onclick=()=>{
      const kept=[];
      for(let n=Number(start.value);n<30;n+=4) if(n%2)kept.push(n);
      result.textContent=kept.join(', ')||'No odd numbers kept.';
    };
  }
}
let week;
function draw(i,update=true){
  week=i;
  const term=Math.floor(i/10), block=entry(i);
  Array.from(get('terms').children).forEach((b,index)=>b.setAttribute('aria-pressed',String(index===term)));
  const sel=get('week');
  sel.replaceChildren();
  for(let n=term*10;n<term*10+10;n++)sel.add(new Option('Week '+(n+1)+' · '+title(n),n));
  sel.value=i;
  get('back').disabled=i===0;
  get('next').disabled=i===39;
  get('switch').textContent=numeric?'English':'Maths';
  get('switch').href=page(numeric?'english':'maths',i+1);
  const current=get('current');
  current.replaceChildren();
  const topline=make(current,'div');
  topline.setAttribute('aria-live','polite');
  make(topline,'small','WEEK '+(i+1)+'  ·  '+terms[term][numeric?1:0].toUpperCase());
  make(topline,'h3',title(i));
  const grid=make(current,'div',null,'y6-grid');
  const left=make(grid,'article'), right=make(grid,'article');
  if(numeric){
    const [route,,task,model,stretch,solution]=maths[i];
    make(left,'small','SOLVE AND EXPLAIN');
    make(left,'p',task);
    if(i===9||i===34)experiment(left,i);
    reveal(left,'Show the method',model);
    link(left,'Explore '+routes[route].topic[0]+' →',routes[route].href+'&mode=explore');
    make(right,'small','EXTENSION');
    make(right,'p',stretch);
    reveal(right,'Check your reasoning',solution);
    link(right,'Practise the skill →',routes[route].href+'&mode=practice');
  } else {
    const piece=writing[i], reading=texts[block], {grammar,spelling}=language[block];
    make(left,'small','READ  ·  '+reading.t);
    make(left,'p',reading.learn);
    link(left,'Read and answer six questions →',activity('reading',9+block));
    const more = make(left,'details');
    make(more,'summary','Try two longer readings');
    for (const n of [2*block, 2*block+1]) {
      const extra = window.Year6Challenges[n];
      link(make(more,'p'), extra.genre+' · '+extra.t, activity('reading',17+n));
    }
    make(left,'h4',grammar.t);
    check(left,grammar.qs[i%5]);
    const links=make(left,'div',null,'y6-buttons');
    link(links,'Language practice',activity('grammar',9+block));
    link(links,'Word study',activity('spelling',10+block));
    languageLinks(left, 2*block, 2);
    make(right,'small',piece.t.toUpperCase());
    make(right,'p',piece.prompt);
    const plan=make(right,'ol');
    for(const part of piece.plan)make(plan,'li',part);
    reveal(right,'See an example',piece.example);
    make(right,'h4','Extension');
    make(right,'p',piece.challenge);
    link(right,'Open writing studio →',activity('writing',7+i));
    make(right,'p',piece.goal);
    const alternative=writing[44+i];
    const harder=make(right,'details');
    make(harder,'summary','Try a harder writing task');
    link(make(harder,'p'),alternative.t+' · '+alternative.title,activity('writing',51+i));
    make(harder,'p',alternative.goal);
    if(i%10===9)link(right,'Term assessment →',activity('writing',47+term));
    const note=make(current,'details',null,'y6-longread');
    make(note,'summary','Longer reading and listening this week');
    make(note,'p',[
      'Read a chapter from a complete book. Mark a change in viewpoint or expectation. Note the page and two clues.',
      'Read a paragraph aloud. Have a listener paraphrase it. Adjust your pace and emphasis, then read it again.',
      'Listen to a partner read an unseen page. Retell the main idea, ask one clarifying question and check your summary against the text.',
      'Compare a scene from your book with the weekly text. Give evidence for one difference in voice, purpose or cultural context.',
      'Review the chapter sequence. Give a two-minute interpretation, listen to a different reading and revise one sentence of your response.'
    ][i%5]);
  }
  if (update) {
    const url=new URL(location.href);
    url.searchParams.set('week',i+1);
    url.hash='year6-course';
    url.searchParams.delete('view');
    history.replaceState(null,'',url);
  }
}
get('week').onchange=e=>draw(Number(e.target.value));
get('back').onclick=()=>draw(week-1);
get('next').onclick=()=>draw(week+1);
const requested=Number(new URLSearchParams(location.search).get('week'));
draw(Number.isInteger(requested)&&requested>0&&requested<=40?requested-1:0,false);
if(new URLSearchParams(location.search).get("view")==="plan")get("all").click();
if(location.hash==='#year6-course')requestAnimationFrame(()=>root.scrollIntoView());
