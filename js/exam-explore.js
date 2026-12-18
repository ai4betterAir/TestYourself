// Only loaded by the exam workspace in Explore mode. The K–6 lesson
// player and timed exams do not use this module.
import {working} from './exam-steps.js';
import {prediction,coach} from './exam-prompts.js';
import {questions,alternatives} from './exam-recordings.js';
import {topics,files} from './explore-content.js';
import {examples,recordings} from './explore-worked.js';

const sheet=document.createElement('link');
sheet.rel='stylesheet';
sheet.href='css/exam-explore.css?v=1';
document.head.append(sheet);

const nodes=(el,selector)=>[...el.querySelectorAll(selector)];
const named=(cue,bank)=>[cue[0],bank[cue[1]],cue[2],cue[3]];
const tracksFor=(key,voice)=>voice.methods[key==='unitsum'?'sum':key].map(c=>named(c,voice.files));
const shapeKeys=['rectShape','squareShape','triShape','circleShape'];

// Use the original continuous worked narration where the generic method
// teaches a different question (e.g. counting evens in a range).
const continuous={
  even:[1.4,2.8],power:[2.35,4.05],pack:[2,4],circleShape:[3.35,5.04]
};
export function worked(key,voice,n){
  let lines=working[key];
  if(key==='rectShape')lines=[n+' squares across','3 rows of squares',n+' × 3 = '+n*3+' cm²'];
  if(key==='squareShape')lines=[n+' squares along each side',n+' × '+n+' = '+n*n,'Area = '+n*n+' cm²'];
  if(key==='triShape')lines=['Base '+n+' cm, height 4 cm',n+' × 4 = '+4*n+' cm²',4*n+' ÷ 2 = '+2*n+' cm²'];
  if(key==='circleShape')lines=['Radius = '+n+' cm',n+' × '+n+' = '+n*n,'Area = '+n*n+'π cm² ≈ '+(n*n*Math.PI).toFixed(2)+' cm²'];
  if(continuous[key]){
    const cue=key==='circleShape'?named(['Radius and area',...topics.circleShape.tracks[1]],files):
      named(examples[key],recordings);
    return {lines,audio:[cue],marks:continuous[key]};
  }
  const method=({rectShape:'area',squareShape:'square'})[key]||key;
  const audio=alternatives[key]||tracksFor(method,voice);
  if(key==='decimal')return {lines,audio:voice.example.cues.map(c=>named(c,voice.files)),labels:audio};
  return {lines,audio,labels:audio};
}

export function enhance({panel,course,topic,models,voice,esc,picture,listenButton,teaching,bindSteps,play,stopHost}){
  const q=prediction(models,course,topic);
  const prompt=questions[q.method];
  const hint=prompt||tracksFor(q.method,voice)[0];
  const diagram=picture(q);
  const box=document.createElement('section');
  box.className='exam-think';
  box.innerHTML=`<div class="exam-task">
    <div class="exam-ask"><div class="exam-row"><strong>Think first</strong>${listenButton()}</div>
    <p>${esc(q.text)}</p>${coach[q.method]?'<p class="exam-guide">'+esc(coach[q.method])+'</p>':''}</div>
    ${diagram?'<div class="exam-model">'+diagram+'</div>':''}
    </div><details class="exam-check"><summary>Check my idea</summary>
      <div class="exam-row"><b>How it works</b>${listenButton()}</div>${teaching(q,false)}
    </details>`;
  panel.querySelector('.xp-lab').after(box);
  bindSteps(q,box.querySelector('details'));

  function listen(host,label,caption){
    const b=host.querySelector('.mr-listen');
    b.setAttribute('aria-label','Listen to Masrur · '+label);
    b.lastChild.textContent=' '+caption;
    return b;
  }
  function narrate(host,audio,rows,marks){
    const bank=audio.map(track=>track[1]);
    const cues=audio.map(([words,,start,length],i)=>[words,i,start,length]);
    let frame,current;
    function activate(i){
      if(current===rows[i])return;
      current?.classList.remove('xp-reading');
      current=rows[i];
      current.classList.add('xp-reading');
    }
    play(host,cues,bank,(i,clock,start)=>{
      if(!marks){activate(i);return;}
      const tick=()=>{
        const elapsed=clock.currentTime-start;
        activate(elapsed<marks[0]?0:elapsed<marks[1]?1:2);
        if(elapsed<marks[1])frame=requestAnimationFrame(tick);
      };
      tick();
    },()=>{
      if(frame)cancelAnimationFrame(frame);
      current?.classList.remove('xp-reading');
    });
  }
  const ask=box.querySelector('.exam-ask');
  listen(ask,prompt?'Think first':'Think first hint',prompt?'Listen':'Listen to a hint').onclick=()=>{
    narrate(ask,[hint],[ask.querySelector('.exam-guide')||ask.querySelector('p')]);
  };

  nodes(panel,'.xp article').forEach((card,i)=>{
    const key=card.dataset.method||shapeKeys[i];
    const sizes=card.querySelector('.sizes');
    const detail=document.createElement('details');
    detail.className='exam-detail';
    detail.innerHTML='<summary>See the 3 steps</summary><div class="exam-audio">'+listenButton()+'</div><ol></ol>';
    card.querySelector('.xp-voice').before(detail);
    const button=listen(detail,card.querySelector('h3').textContent+' steps','Listen to steps');
    const list=detail.querySelector('ol');
    function update(){
      // The area lab updates its dimension label in the button handler
      // before the click bubbles here. Rebuild even when currently closed.
      const size=sizes?Number(sizes.querySelector('span').textContent.match(/\d+/)[0]):null;
      const {lines,audio,labels,marks}=worked(key,voice,size);
      list.innerHTML=lines.map((line,j)=>{
        const parts='<b>'+esc(line)+'</b>'+(labels?'<span>'+esc(labels[j][0])+'</span>':'');
        return '<li>'+(marks?'<div>'+parts+'</div>':
          '<button type="button" aria-label="Play step '+(j+1)+'. '+esc(line)+'. '+esc(labels[j][0])+'">'+parts+'</button>')+'</li>';
      }).join('');
      const rows=nodes(list,'li');
      button.onclick=()=>narrate(detail,audio,rows,marks);
      nodes(list,'button').forEach((b,j)=>b.onclick=()=>{
        stopHost(detail);
        narrate(detail,[audio[j]],[rows[j]]);
      });
    }
    detail.ontoggle=()=>stopHost(detail.open?card:detail);
    sizes?.addEventListener('click',()=>{stopHost(detail);stopHost(card);update();});
    update();
  });
}
