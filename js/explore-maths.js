import {files,topics,rules} from './explore-content.js';
import {figure} from './explore-figures.js';
import {areaLab} from './explore-area.js';
import {examples,recordings} from './explore-worked.js';

const css=document.createElement('link');
css.rel='stylesheet';
css.href='css/explore-maths.css?v=1';
document.head.append(css);

function lessonTracks(t){
  return t.tracks.map((cue,i)=>[i?t.question+' '+t.story:t.definition,...cue]);
}

export function mount({topic,title,panel,models,esc,picture,listenButton,play,explain,learn}){
  const local=models.explore;
  const lessonId=local?.plans[topic][0]||topic;
  const custom=local?.introductions[lessonId];
  const lesson=custom||topics[lessonId],area=lesson.scene==='room';
  const ruleFor=method=>local?.strategies[method]||rules[method];
  const methods=models.courses[topic].split(' ');
  const formula=text=>esc(text).replace(/\{([^;{}]+);([^{}]+)\}/g,
    '<span class="half"><span>$1</span><span>$2</span></span>');
  const heading={
    perimeterarea:'What is area?',sel_perimeter_area:'Perimeter or area?',
    fractions:'What is a fraction?',angles:'Angles on a line and in a triangle',
    geometry:'How far has it turned?',sel_geometry:'Angles, perimeter and area'
  }[lessonId]||'Explore '+title;
  const card=method=>{
    const r=ruleFor(method);
    return `<article data-method="${method}">
      <h3>${esc(r.title)}</h3>
      <div class="xp-formula">${formula(r.formula)}</div>
      <p>${esc(r.why)}</p>
      <div class="xp-example">
        <div class="worklabel">Example</div>
        <div>${esc(r.prompt)}</div>
        <div class="working">${formula(r.result)}</div>
      </div>
    </article>`;
  };
  panel.innerHTML=`<div class="xp">
    <div class="xp-intro">
      <div class="xp-heading"><h3>${esc(heading)}</h3>
        <div class="xp-actions">${listenButton()}
        <button class="xp-print" aria-label="Print page"><svg class="mr-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 13h12v8H6zM18 10h2"/></svg>Print page</button></div>
      </div>
      <p class="xp-lead">${esc(lesson.definition)}${area?' A square measuring 1 metre on each side covers <b>1 square metre (1 m²)</b>.':''}</p>
      <section class="xp-lab">
        <figure><div class="xp-scene"></div><div class="xp-switch" role="group" aria-label="Change the diagram"></div></figure>
        <div class="xp-story">
          <div class="label">${area?'Area in everyday life':'See how it works'}</div>
          <h3>${esc(lesson.question)}</h3>
          <p>${esc(lesson.story)}</p>
          <div class="xp-result" role="status"></div>
          ${area?'<div class="xp-key">Length <i>a</i> = 5 m, width <i>b</i> = 3 m.<br>Perimeter <i>P</i> = 2(a + b) = 16 m.<br>Area <i>A</i> = ab = 5 × 3 = 15 m².</div>':''}
        </div>
      </section>
    </div>
    <div class="xp-subhead"><h3>${area?'How do we find the area of each shape?':'Formulas and worked examples'}</h3>
      ${area?'<span>Use − and + to change a measurement.</span>':''}</div>
    <div class="xp-content">${area?'':`<div class="xp-rules">${methods.map(card).join('')}</div><section class="challenge"></section>`}</div>
    <details class="xp-help"></details>
    <div class="xp-next"><a class="navy" href="${learn}">Continue to Learn →</a></div>
  </div>`;
  const get=s=>panel.querySelector(s);
  get('.xp-print').onclick=()=>window.print();
  const controls=get('.xp-switch');
  function draw(i){
    const f=local?.interactive(lesson.scene,i)||figure(lessonId,lesson.scene,i);
    get('.xp-scene').innerHTML=`<svg class="xp-diagram" role="img" aria-label="${esc(f.description)}" viewBox="${f.viewBox}">${f.drawing}</svg>`;
    get('.xp-result').textContent=f.equation;
    if(!controls.childElementCount)f.choices.forEach((text,j)=>{
      const btn=document.createElement('button');
      btn.textContent=text;btn.onclick=()=>draw(j);controls.append(btn);
    });
    [...controls.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  }
  draw(topic==='perimeterarea'?1:0);
  function narrate(host,tracks,bank,targets){
    const reset=()=>targets.forEach(el=>el.classList.remove('xp-reading'));
    host.querySelector('.mr-listen').onclick=()=>play(host,tracks,bank,i=>{
      reset();targets[i].classList.add('xp-reading');
    },reset);
  }
  narrate(get('.xp-intro'),lessonTracks(lesson),custom?local.bank:files,[get('.xp-lead'),get('.xp-story')]);
  if(area)areaLab(get('.xp-content'));
  panel.querySelectorAll('.xp article').forEach((el,i)=>{
    el.insertAdjacentHTML('beforeend','<div class="xp-voice">'+listenButton()+'</div>');
    if(area){
      const shape=topics[['rectShape','squareShape','triShape','circleShape'][i]];
      narrate(el,lessonTracks(shape),files,[el.querySelector('.formula'),el.querySelector('p')]);
    }else{
      const example=local?.strategies[el.dataset.method]?.example;
      narrate(el,[example||examples[el.dataset.method]],example?local.bank:recordings,[el.querySelector('.xp-example')]);
    }
  });
  if(area){
    explain({method:'cut',steps:['5 × 3 = 15 m²','2 × 1 = 2 m²','15 − 2 = 13 m²'],answer:'13 m²'},get('.xp-help'));
    return;
  }

  // Keep the question visible during retries. Use the same generator and
  // diagrams as Learn so every check belongs to the current topic.
  const checkMethod=local?methods[0]:{
    number:'times',data:'chance',algebra:'solve',equations:'back',rate:'travel',
    geometry:'around',wordproblems:'pack',angles:'line',sel_estimation:'estimate',
    sel_fraction_sense:'equiv',sel_division:'pack',sel_factors:'prime',sel_percent:'profit',
    sel_geometry:'triangle',sel_measure_time:'clock',sel_coords_scale:'map',sel_probability:'without',
    sel_algebra:'pattern',sel_problem_solving:'remain',sel_exponents_order:'order',
    sel_number_enrichment:'binary',sel_rational_numbers:'mid',sel_solid_views:'section',
    sel_comparative_graphs:'charts',sel_density_fractions:'between',sel_measure:'tank',sel_spatial:'rotate'
  }[topic]||methods[0];
  const q=models.question(topic,checkMethod,37);
  explain(q,get('.xp-help'));
  const box=get('.challenge');
  box.innerHTML=`<div class="label">Your turn · ${esc(ruleFor(checkMethod).title)}</div>
    <h3>${esc(q.text)}</h3>${picture(q)}
    <div class="choices">${q.choices.map(a=>`<button aria-pressed="false">${esc(a)}</button>`).join('')}</div>
    <div id="reply" role="status"></div><div class="print">Answer &nbsp; ____________________</div>`;
  const buttons=[...box.querySelectorAll('.choices button')];
  buttons.forEach((button,j)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const right=q.choices[j]===q.answer;
    const reply=get('#reply');
    reply.innerHTML=`<b>${right?'Correct!':'Try again.'}</b> ${esc(right?q.steps.join(' → '):q.steps[0])}`;
  });
}
