// Year 3 topic routes, narrated opening, worked examples and independent check.
import {show as showSheet} from './year6-explore.js?v=3';
import * as primary from './naplan-three-content.js';
import * as middle from './naplan-five-content.js';
import * as next from './year4-explore-content.js';
import {rules} from './explore-content.js';
import {interactive} from './year3-explore-figures.js';
import {steps,focus} from './year3-explore-steps.js';
export {interactive,steps,focus};

export const plans={
  '0':['numeration','digit value4 compare3 round','tValue'],
  add:['npAdd','plusCols join4 add3 missing3','tBridge'],
  subtract:['sub','minusCols take4 sub3 start3','tUp'],
  multiply:['times3','rows3 multiple4 times split4','tFive'],
  divide:['npDivide','share3 fair3 remainder trip3','tLeft'],
  '3':['sel_fraction_sense','part equal4 sum frac4','tEquivalent'],
  '4':['mat','tile3 border3 ruler3 length grams3','tArea'],
  '6':['npAngles','turn3 classify readPoint slide','tAngle'],
  '5':['elapsed','tell3 finish3 coins3 money','tFinish'],
  '7':['graphs','scale4 graph likely3 chance','tBarGap'],
  stories:['wordproblems','story3 pack packs4 budget','tSell']
};

// Only index the recordings used in this course. Never renumber the originals.
const bank=[],introductions={},strategies={};
for(const source of [primary,middle,next]){
  function cue([index,start,length]){
    const file=source.bank[index];
    if(!bank.includes(file))bank.push(file);
    return [bank.indexOf(file),start,length];
  }
  for(const [id,methods] of Object.values(plans)){
    const intro=source.introductions[id];
    if(intro)introductions[id]={...intro,tracks:intro.tracks.map(cue)};
    for(const key of methods.split(' ')){
      const rule=source.strategies[key];
      if(!rule)continue;
      const [words,...track]=rule.example;
      strategies[key]={...rule,example:[words,...cue(track)]};
    }
  }
}

// Keep the recorded examples but express the rules in words before using letters.
const simpler={
  digit:['Find a digit’s value','Digit × value of its place'],
  round:['Round to the nearest ten','Halfway or more? Round up.'],
  plusCols:['Add tens, then ones','Start + tens + ones'],
  minusCols:['Take away tens, then ones','Start − tens − ones'],
  times:['Split a group of twelve','7 × 12 = 7 × 10 + 7 × 2'],
  sum:['Add equal pieces','Halves can be renamed as quarters.'],
  chance:['Count the chances','Chance of red = {red counters;all counters}'],
  pack:['Allow for an extra car','Full cars + a car for anyone left'],
  budget:['Stay within a budget','Spend only the money left.'],
  readPoint:['Read a grid','Across first, then up'],
  slide:['Slide to the right','Only the first number changes.'],
  compare3:['Compare numbers','Start at the left for equal-length numbers.']
};
for(const [key,[title,formula]] of Object.entries(simpler)){
  strategies[key]={...(strategies[key]||rules[key]),title,formula};
}
strategies.chance.why='Each counter is equally likely to come out. Count the red ones and then count all the counters.';
strategies.round.why='Find the tens just below and above the number. Choose the nearer ten. If both are equally close, choose the higher ten.';
export const content={bank,strategies,introductions};

// Hints ask children to look at the model before the full calculation appears.
export const hints={
  tValue:'Find the shaded column. Is the digit counting ones, tens, hundreds or thousands?',
  tBridge:'How many ones will take the first number to the next ten? Take those ones from the second number.',
  tUp:'Count up from the smaller number to 100. Then count from 100 to the larger number.',
  tFive:'Count five rows first. How many more rows do you still need to count?',
  tLeft:'Make as many full groups as you can. The counters left over must be fewer than one group.',
  tEquivalent:'Look straight down from the end of the blue strip. Count the small sections below the blue part.',
  tArea:'Count the little squares across the top row. How many rows of that size are there?',
  tAngle:'Imagine a square corner at the dot. Is the shaded opening smaller, equal or larger?',
  tFinish:'Count the minutes from the starting time to the next hour. Subtract those minutes from the trip time.',
  tBarGap:'Read the scale beside the bars. Count the spaces between the two tops and use the value of each space.',
  tSell:'Find the number of pencils in all the boxes first. Then take away the number sold.'
};

function disclosure(title,body){
  const details=document.createElement('details');
  details.className='three-detail';
  const summary=document.createElement('summary');
  summary.textContent=title;
  details.append(summary,body);
  return details;
}

export function show(options){
  const {panel,topic}=options;
  const record=options.question(plans[topic][2]);
  const picture=q=>'<div class="five-model">'+q.visual+'</div>';
  showSheet({...options,question:()=>record},{plans,interactive,content,picture});
  const get=s=>panel.querySelector(s);
  const [prediction,reason]=focus[topic];
  const prompt=document.createElement('div');
  prompt.className='three-predict';
  const label=document.createElement('strong');
  label.textContent='Think first';
  const answer=document.createElement('p');
  answer.textContent=reason;
  prompt.append(label,prediction,disclosure('Check my idea',answer));
  get('.xp-result').after(prompt);
  get('.xp-subhead h3').textContent='Worked examples';
  for(const card of panel.querySelectorAll('.xp article')){
    const list=document.createElement('ol');
    for(const text of steps[card.dataset.method]){
      const item=document.createElement('li');
      const words=document.createElement('span');
      words.textContent=text;
      item.append(words);
      list.append(item);
    }
    card.querySelector('.xp-example').after(disclosure('See the 3 steps',list));
  }

  // Preserve the student's choice, recording controls and the shared correct feedback.
  const buttons=panel.querySelectorAll('.challenge .choices button');
  const reply=get('#reply');
  let misses=0;
  for(const [index,button] of buttons.entries()){
    const answer=button.onclick;
    button.onclick=()=>{
      answer();
      if(record.choices[index]===record.q.answer){
        misses=0;
        return;
      }
      misses++;
      reply.textContent='Try again. '+hints[record.q.key]+(misses>1?' Open “Show me how” to see each step.':'');
    };
  }
}
