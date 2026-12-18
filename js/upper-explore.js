import {steps,marks} from './upper-explore-steps.js';
import {examples,recordings} from './explore-worked.js';
import * as common from './year6-explore-content.js';

// Choose a narrated model from Learn, leaving the independent Your turn
// question for later. Each group starts with the model, then practice items.
export const prompts={
  4:{
    0:[2,'Count how many places the 6 sits to the left of the ones.'],
    add:[4,'Look at the ones. Will you need to carry a ten?'],
    subtract:[4,'Which neighbouring column can lend us ten ones?'],
    multiply:[3,'Which two parts of 208 could you multiply separately?'],
    divide:[5,'Could the remainder ever be as large as 6?'],
    factors:[5,'Will you count 6 × 6 once or twice?'],
    2:[1,'How many smaller pieces will each third become?'],
    decimals:[3,'Imagine both amounts on a hundred square. Which covers more?'],
    3:[2,'How many long sides and how many short sides will you count?'],
    4:[4,'Will the missing angle be bigger or smaller than 45°?'],
    5:[6,'Do you expect more or less than $5 in change?'],
    6:[2,'How many books does each step on the scale represent?'],
    7:[2,'Will 12 full packs be enough?']
  },
  5:{
    0:[1,'Count the places to the right of the 8 before you decide.'],
    add:[1,'If you add 10,000 instead, will your total be too high or too low?'],
    subtract:[1,'If you subtract 10,000 instead, which way must you adjust?'],
    multiply:[3,'Can you see two easier groups in each row of 14?'],
    divide:[2,'Will each group get more or less than 100?'],
    factors:[5,'Could half the smaller number divide the larger one too?'],
    2:[2,'Will the total be more or less than one whole?'],
    decimals:[2,'Compare the tenths first. Do you need to look any further?'],
    3:[2,'How could you find a quarter using only halves?'],
    ratio:[1,'What happened to the number of blue beads?'],
    algebra:[1,'Does the pattern rise or fall by the same amount each time?'],
    4:[6,'How many cubes fit in just one layer?'],
    5:[3,'Which end of the scale starts at zero on the base ray?'],
    6:[0,'How much does one vertical interval represent?'],
    7:[3,'How much of the budget has already been spent?']
  },
  // Year 6 recordings already include a reasoning question (q.focus).
  6:{0:[2],add:[1],subtract:[2],multiply:[4],divide:[3],factors:[6],1:[6],
    decimals:[5],percent:[3],ratio:[1],3:[6],integers:[5],4:[5],5:[7],6:[3],7:[6]}
};

const node=(tag,cls='',text='')=>{
  const el=document.createElement(tag);
  el.className=cls;
  el.textContent=text;
  return el;
};
function disclosure(title){
  const details=node('details','three-detail');
  details.append(node('summary','',title));
  return details;
}

export function exampleClip(key,content=common){
  const own=content.strategies[key]?.example;
  const [,index,start,length]=own||examples[key];
  return {external:[(own?content.bank:recordings)[index],start,length]};
}

export function enhance({panel,guide,year,voice,play,stop,content}){
  const [index,prediction]=prompts[year][guide.route];
  const q=guide.groups[index][0];
  const [ask,...answer]=voice?.ids[q.narration]||[];
  const listen=()=>panel.querySelector('.xp-actions .mr-listen').cloneNode(true);

  function bind(button,clips,targets,label,details,cues){
    if(!voice||clips[0]===undefined){button.hidden=true;return;}
    const caption=button.querySelector('span');
    const resetLabel=()=>{
      caption.textContent=cues&&details.open?'Listen to steps':'Listen';
      button.setAttribute('aria-label','Listen to Masrur · '+label);
    };
    resetLabel();
    if(details)details.ontoggle=()=>{
      if(button.dataset.playing)stop();
      resetLabel();
    };
    const original=button.onclick;
    button.onclick=()=>{
      if(button.dataset.playing){stop();return;}
      if(cues&&!details.open){original();return;}
      let frame,active;
      const highlight=i=>{
        if(active===targets[i])return;
        active?.classList.remove('xp-reading');
        active=targets[i];
        active.classList.add('xp-reading');
      };
      play(clips,{
        start(){
          button.dataset.playing='true';
          caption.textContent='Stop';
          button.setAttribute('aria-label','Stop narration');
          return ()=>{
            if(frame)cancelAnimationFrame(frame);
            active?.classList.remove('xp-reading');
            delete button.dataset.playing;
            resetLabel();
          };
        },
        activate(i,clock,startsAt){
          if(!cues){highlight(i);return;}
          // Follow the audio clock, including when a mobile browser suspends it.
          const tick=()=>{
            const t=clock.currentTime-startsAt;
            highlight(t<cues[0]?0:t<cues[1]?1:2);
            if(t<cues[1])frame=requestAnimationFrame(tick);
          };
          tick();
        }
      });
    };
  }

  const box=node('section','three-predict');
  const body=node('div','think-body');
  const heading=node('div','six-question');
  const questionButton=listen();
  heading.append(node('strong','','Think first'),questionButton);
  const question=node('div','think-question');
  question.append(node('p','',q.prompt));
  if(prediction||(q.focus!==q.prompt&&q.key!=='place'&&q.key!=='discount'))question.append(node('p','think-hint',prediction||q.focus));
  body.append(heading,question);
  // Some graphs and place-value charts supply information missing from the text.
  if(year!=='6'||q.key==='place'||q.key==='mean'){
    const model=node('div','five-model');
    model.innerHTML=q.visual;
    if(guide.route==='0'){
      const digit=model.querySelector('.lit, .gold');
      if(digit)digit.append(node('span','think-accessible',' (highlighted)'));
    }
    box.append(model);
  }
  const check=disclosure('Check my idea');
  const explanation=node('ol');
  // Show the trades in the order heard, instead of revealing the finished
  // column layout during the first exchange.
  const workings={
    'ridge-1-4':['7 + 8 = 15 ones','15 ones = 1 ten + 5 ones','3,267 + 1,548 = 4,815'],
    'ridge-2-4':['7 tens + 2 ones = 6 tens + 12 ones','12 − 6 = 6 ones','13 hundreds − 8 hundreds = 5 hundreds. 5,372 − 2,856 = 2,516'],
    'ridge-4-5':['2,357 ÷ 6','392 × 6 = 2,352','2,357 − 2,352 = 5 left'],
    'ridge-8-2':['18 cm + 7 cm','18 + 7 = 25 cm','25 × 2 = 50 cm'],
    'ridge-9-4':['90°','35°','90° − 35° = 55°'],
    'summit-11-6':['8 × 5 = 40 cubes','4 layers','40 × 4 = 160 cm³']
  };
  const rows=q.steps.map(({label,sum},i)=>{
    const row=node('li');
    row.append(node('b','',workings[q.narration]?.[i]||sum),node('span','',label));
    explanation.append(row);
    return row;
  });
  const checkButton=listen();
  check.append(checkButton,explanation);
  box.append(body,check);
  panel.querySelector('.xp-lab').after(box);
  bind(questionButton,[ask],[question],'Think first');
  bind(checkButton,answer,rows,'Check my idea',check);

  for(const card of panel.querySelectorAll('.xp article')){
    const key=card.dataset.method;
    const detail=disclosure('See the 3 steps');
    const list=node('ol');
    const lines=steps[key].map(text=>{
      const line=node('li');
      line.append(node('span','',text));
      list.append(line);
      return line;
    });
    detail.append(list);
    card.querySelector('.xp-example').after(detail);
    bind(card.querySelector('.xp-voice .mr-listen'),[exampleClip(key,content)],lines,
      card.querySelector('h3').textContent,detail,marks[key]);
  }
}
