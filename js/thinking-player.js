import {files,tracks} from './thinking-voice.js?v=2';

// A single transport owns the current prompt or explanation. A fresh selection
// invalidates pending loads as well as stopping the clip already playing.
let context,current;
const buffers=new Map();
function stop(){
  if(!current)return;
  const {source,button,caption,marked,host}=current;
  current=null;
  if(source)source.stop();
  marked?.classList.remove('tk-speaking');
  host.querySelector('.tk-caption').textContent='';
  button.innerHTML=caption;
  button.removeAttribute('aria-pressed');
}
window.addEventListener('pagehide',stop);
async function play(host,button,parts){
  const same=current?.button===button;
  stop();
  if(same)return;
  const job={host,button,caption:button.innerHTML};
  current=job;
  const note=host.querySelector('.tk-caption');
  button.setAttribute('aria-pressed','true');
  if(!button.matches('.tk-step'))button.textContent='■ Stop narration';
  note.textContent='Loading audio…';
  try{
    context??=new (window.AudioContext||window.webkitAudioContext)();
    await context.resume();
    for(const [cue,element] of parts){
      if(current!==job)return;
      const [words,id,start,length]=cue;
      const filename=typeof id==='string'?id:files[id];
      if(!buffers.has(filename)){
        buffers.set(filename,fetch('assets/guide-voice/'+filename).then(response=>{
          if(!response.ok)throw Error('Audio unavailable');
          return response.arrayBuffer();
        }).then(bytes=>context.decodeAudioData(bytes)).catch(error=>{buffers.delete(filename);throw error;}));
      }
      const clip=await buffers.get(filename);
      if(current!==job)return;
      const source=context.createBufferSource();
      source.buffer=clip;
      source.connect(context.destination);
      job.source=source;
      job.marked=element;
      element.classList.add('tk-speaking');
      note.textContent=words;
      await new Promise(done=>{
        source.onended=done;
        source.start(0,start/1000,length/1000);
      });
      if(current!==job)return;
      element.classList.remove('tk-speaking');
      job.source=null;
    }
    if(current===job)stop();
  }catch{
    if(current===job){
      stop();
      note.textContent='Audio could not load. Select Listen to try again.';
    }
  }
}

const sound='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>';
const listen=text=>`<button type="button" class="tk-audio">${sound} ${text}</button>`;
function solution(q,check){
  return `    <details><summary>${check}</summary>
      <div class="tk-line"><b>How it works</b>${listen('Listen to steps')}</div>
      <ol>${q.steps.map((line,i)=>`<li><button class="tk-step" type="button" aria-label="Play step ${i+1}. ${line}"><b>${i+1}</b><span>${line}</span>${sound}</button></li>`).join('')}</ol>
      <p class="tk-result">Answer · ${q.answer}</p>
    </details>
    <p class="tk-caption" aria-live="polite"></p>`;
}
export function card(q,heading,kind){
  const host=document.createElement('article');
  host.className='tk-card tk-'+kind;
  const cues=q.cues||tracks[q.voice];
  const example=kind==='worked';
  const check=example?'See the 3 steps':kind==='try'?'Show me how':'Check my idea';
  host.innerHTML=`<div class="tk-line"><h3>${heading}</h3>${listen('Listen to Masrur')}</div>
    <div class="tk-problem"><div class="tk-figure">${q.figure}</div>
    <p class="tk-question">${q.question}</p></div>
    <div class="tk-options" role="group" aria-label="Choose your answer">${q.options.map(answer=>
      `<button type="button" aria-pressed="false">${answer}</button>`).join('')}</div>
    <p class="tk-response" role="status"></p>
    ${solution(q,check)}`;
  bind(host,cues,host.querySelector('.tk-question'),q.full);
  const reply=host.querySelector('.tk-response');
  const choices=[...host.querySelectorAll('.tk-options button')];
  choices.forEach((button,j)=>button.onclick=()=>{
    stop();
    choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const ok=q.options[j]===q.answer;
    reply.classList.toggle('tk-ok',ok);
    reply.textContent=ok?'Correct! Can you explain why?':'Try again. '+(q.hint||cues[1][0]);
    if(!ok)host.querySelector('details').open=false;
  });
  return host;
}

function bind(host,cues,prompt,full=false){
  const detail=host.querySelector('details');
  const rows=[...detail.querySelectorAll('.tk-step')];
  const parts=rows.map((element,i)=>[cues[i+1],element]);
  const [ask,explain]=host.querySelectorAll('.tk-audio');
  const intro=[[cues[0],prompt]];
  if(full)intro.unshift([cues[1],host.querySelector('.tk-figure')]);
  ask.onclick=()=>play(host,ask,intro);
  explain.onclick=()=>play(host,explain,parts);
  rows.forEach((b,i)=>b.onclick=()=>play(host,b,[parts[i]]));
  detail.ontoggle=()=>{if(current?.host===host&&(!detail.open||current.button===ask))stop();};
}

// Keep the OC landing page's original radio form and its answer feedback.
export function bookSample(form){
  const q={answer:'Blue',steps:[
    'Put the blue book above the red book.',
    'Place the green book below the red book. Red must be in the middle.',
    'Both clues fit just one order from top to bottom. Blue, red, green.'
  ]};
  sampleGuide(form,q,tracks.book);
}

export function sampleGuide(form,q,cues){
  const host=document.createElement('div');
  host.className='tk-card tk-book';
  host.innerHTML=listen('Listen to Masrur')+solution(q,'See the 3 steps');
  form.append(host);
  bind(host,cues,form.querySelector('legend'));
}
