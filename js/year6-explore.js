// The first two columns select an illustration and its worked rules. The
// final key belongs to this year's own question generator and voice tracks.
import {mount} from './explore-maths.js';
import {figure,label,range} from './explore-figures.js';
import {bank,introductions,strategies} from './year6-explore-content.js';

export const plans={
  '0':['sel_number','digit swap round placeSix','round'],
  add:['plusSix','add addParts addSix','addNear'],
  subtract:['minusSix','subtract subParts subSix','subNear'],
  multiply:['sel_multiplication','times multiSix','mult'],
  divide:['sel_division','divideint divSix pack','splitDivide'],
  factors:['factors','prime factor lcm','multiple'],
  '1':['sel_fraction_multdiv','equiv sum product divide','fracTimes'],
  decimals:['decimals','decimal decsub dectimes decimalSix','decDivide'],
  percent:['percentage','percent discount changeSix reverse','discount'],
  ratio:['ratio','scaleup share unitSix speed','ratio'],
  '3':['algebra','pattern order solve','unknown'],
  integers:['integerSix','coordSix negative temp','integer'],
  '4':['measureSix','length perimeter area areaSix volume capacitySix','volume'],
  '5':['shapeSix','line triangle areaSix circleSixRule','triangle'],
  '6':['graphs','graph mean chance expectedSix','mean'],
  '7':['sel_problem_solving','pack budget remain reverse','pack']
};

const ink='#14395a',teal='#007667',orange='#ae480f';
const line=(d,stroke=ink,width=2,fill='none')=>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const art=(drawing,equation,choices,description=equation)=>({drawing,equation,choices,description,viewBox:'0 0 440 240'});
const fmt=n=>n.toLocaleString('en-AU');

function jumps(i,plus){
  const dir=plus?1:-1,start=plus?2480:3000,distance=[180,270,360][i],jump=(i+2)*100;
  const over=jump-distance,turn=start+dir*jump,end=start+dir*distance;
  const x=v=>220+dir*(v-200)/200*162;
  const a=x(0),b=x(jump),c=x(distance);
  const arc=(from,to,h,colour)=>line(`M${from} 125 Q${(from+to)/2} ${125+h} ${to} 125`,colour,4)+
    line(`M${to} 125l${Math.sign(from-to)*(h<0?16:7)} ${Math.sign(h)*7}l${Math.sign(to-from)*10} ${Math.sign(h)*8}Z`,colour,2,colour);
  const drawing=line('M22 125H418',ink,3)+
    range(21,j=>line(`M${x(20*j)} 119v12`,ink,1.4))+
    arc(a,b,-148,teal)+arc(b,c,114,orange)+
    label((a+b)/2,36,(plus?'+':'−')+jump,23,teal)+label((b+c)/2,211,(plus?'−':'+')+over,22,orange)+
    dot(a,125,5,ink)+dot(b,125,5,teal)+dot(c,125,6,orange)+
    label(a,157,fmt(start),19)+label(b+dir*22,100,fmt(turn),19,teal)+label(c-dir*35,157,fmt(end),20,orange);
  const op=plus?' + ':' − ',undo=plus?' − ':' + ';
  return art(drawing,fmt(start)+op+distance+' = '+fmt(start)+op+jump+undo+over+' = '+fmt(end)+' m',
    ['180 m','270 m','360 m'],fmt(start)+op+distance+'. First jump to '+fmt(turn)+', then move back '+over+' to '+fmt(end)+'.');
}

function grid(i){
  const points=[[-3,2],[4,3],[3,-2],[-4,-3]], [x,y]=points[i];
  const dx=x*26,dy=-y*26;
  const drawing=range(13,j=>line(`M${64+26*j} 16v208`,'#b5cfdf',1))+
    range(9,j=>line(`M64 ${16+j*26}h312`,'#b5cfdf',1))+
    line('M50 120H390l-7 -4m7 4l-7 4M220 229V10l-4 7m4 -7l4 7')+
    label(407,125,'x',16)+label(235,15,'y',16)+label(209,137,'0',14)+
    range(11,j=>j===5?'':label(90+26*j,y>0?138:110,j-5,14))+
    range(7,j=>j===3?'':label(x>0?202:236,47+j*26,3-j,14))+
    line(`M220 120h${dx}l${-Math.sign(dx)*9} -5m0 10l${Math.sign(dx)*9} -5`,teal,4)+
    line(`M${220+dx} 120v${dy}l-5 ${-Math.sign(dy)*9}m10 0l-5 ${Math.sign(dy)*9}`,orange,4)+
    line(`M${220+dx} ${120+dy}m-14 0l14 -24 14 24Z`,ink,2,'#ffc752')+
    dot(220+dx,120+dy,4,ink);
  return art(drawing,`${Math.abs(x)} ${x<0?'left':'right'}, then ${Math.abs(y)} ${y<0?'down':'up'}`,
    points.map(([a,b])=>`(${a}, ${b})`),`Tent at x = ${x}, y = ${y}. Start at zero and follow both arrows.`);
}

function garden(i){
  const r=[2,3,4][i],size=r*25;
  const drawing=dot(220,113,size+5,'#9c6328')+dot(220,113,size+2,'#ffcf78')+
    dot(220,113,size,'#81d4b1')+dot(220,113,size-15,'#c6edbd')+
    range(8*r,j=>{
      const a=Math.PI*2*j/(8*r);
      return dot(220+Math.cos(a)*(size-8),113+Math.sin(a)*(size-8),4,j%2?'#ffffed':'#ffbd53');
    })+line(`M${220-size} 113h${size*2}`,ink,2)+line(`M220 113h${size}`,orange,5)+
    dot(220,113,5,ink)+label(220,97,'r = '+r+' m',16)+label(220,143,'d = '+2*r+' m',16)+
    label(220,237,'π ≈ 3.14',16);
  return art(drawing,`C ≈ ${+(6.28*r).toFixed(2)} m · A ≈ ${+(3.14*r*r).toFixed(2)} m²`,
    ['2 m radius','3 m radius','4 m radius'],`Garden with radius ${r} metres and diameter ${2*r} metres.`);
}

function placeChart(i){
  const places=[100,1000,10000,100000,1000000],value=places[i];
  const digits=String(210365).split('');
  digits.splice(4-i,0,'4');
  const highlighted=4-i;
  const drawing=label(220,47,fmt(Number(digits.join(''))),30)+
    range(7,j=>{
      const x=46+58*j;
      return `<rect x="${x-24}" y="77" rx="8" width="48" height="86" fill="${j===highlighted?'#ffda82':'white'}"/>`+
        label(x,133,digits[j],37,j===highlighted?'#853c0a':ink);
    })+label(220,210,`4 groups of ${fmt(value)}`,21,teal);
  return art(drawing,`4 × ${fmt(value)} = ${fmt(4*value)}`,places.map(fmt),`Digit 4 in ${fmt(Number(digits.join('')))} is worth ${fmt(4*value)}.`);
}

function seats(i){
  const rows=[7,12,16][i],extra=[2,5,8][i],width=10+extra;
  const seats=range(rows,j=>range(width,k=>{
    const x=220+(k-(width-1)/2)*14+(k<10?-8:8);
    return line(`M${x-4} ${40+11*j}h8v6h-8Z`,k<10?teal:'#ae580c',1.5,k<10?'#68d6ce':'#ffd46b');
  }));
  return art(seats+label(220,24,'10 + '+extra+' seats per row',19),
    `${rows} × (10 + ${extra}) = ${10*rows} + ${extra*rows} = ${width*rows} seats`,
    ['7 × 12','12 × 15','16 × 18'],`${rows} rows with 10 green seats and ${extra} gold seats in each row.`);
}

function boxes(i){
  const books=[47,48,49][i],rows=Math.ceil(books/12),spare=rows*12-books;
  const drawing=range(rows,j=>{
    const y=6+46*j;
    return range(12,k=>{
      const x=60+k*27;
      if(j*12+k>=books)return `<rect x="${x}" y="${y}" width="21" height="32" fill="white" stroke="#98b9ce" stroke-dasharray="4 3" rx="3"/>`;
      return `<rect x="${x}" y="${y}" width="21" height="32" rx="3" fill="${['#196596',teal,'#b45b21'][k%3]}"/>`+
        line(`M${x+4} ${y+7}h13m-13 5h13`,'white',1.6);
    })+line(`M51 ${y+22}v13h335v-13`,'#ab7038',5)+label(29,y+27,j+1,18);
  })+(rows===4?label(220,212,'12 books per box',20):'');
  return art(drawing,`${books} ÷ 12 → ${rows} boxes · ${spare} free ${spare===1?'space':'spaces'}`,
    ['47 books','48 books','49 books'],`${books} books with room for twelve per box. We need ${rows} boxes.`);
}


export function interactive(scene,i,topic){
  if(scene==='packs'){
    if(topic==='divide')return boxes(i);
    const f=figure('sel_problem_solving',scene,i);
    const people=9+i,vans=Math.ceil(people/5),extra=vans*5-people;
    f.equation=f.description=vans+' × 5 − '+people+' = '+extra+(extra===1?' empty seat':' empty seats');
    return f;
  }
  if(scene==='digits')return placeChart(i);
  if(scene==='split')return seats(i);
  if(scene==='plusJumps'||scene==='minusJumps')return jumps(i,scene==='plusJumps');
  if(scene==='gridSix')return grid(i);
  if(scene==='circleSix')return garden(i);
  if(scene==='boxSix'){
    const f=figure('volume','box',i);
    f.equation=f.description=`4 × 3 × ${i+1} = ${12*(i+1)} cm³`;
    return f;
  }
}


const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const listenButton=()=>`<button class="mr-listen" aria-label="Listen to Masrur">
  <svg class="mr-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>
  <span>Listen</span></button>`;

export function show({panel,title,topic,voice,learn,play,stop,question,onLearn},course={plans,interactive}){
  const [,methods,key]=course.plans[topic];
  const {q,choices}=question(key);
  const models={
    courses:{[topic]:methods},
    explore:{plans:course.plans,...(course.content||{bank,introductions,strategies}),
      interactive:(scene,i)=>course.interactive(scene,i,topic)},
    question:()=>({...q,text:q.prompt,choices,steps:q.steps.map(s=>s.sum)})
  };
  function narrate(host,tracks,files,activate,reset){
    const button=host.querySelector('.mr-listen');
    if(button.dataset.playing){stop();return;}
    const clips=tracks.map(id=>typeof id==='number'?id:{external:[files[id[1]],id[2],id[3]]});
    play(clips,{activate,start(){
      button.dataset.playing='true';
      button.setAttribute('aria-label','Stop narration');
      button.querySelector('span').textContent='Stop';
      return ()=>{
        reset();
        delete button.dataset.playing;
        button.setAttribute('aria-label','Listen to Masrur');
        button.querySelector('span').textContent='Listen';
      };
    }});
  }
  const picture=()=>course.picture?course.picture(q):q.key==='mean'?q.visual:'';
  function explain(_,host){
    host.innerHTML=`<summary>Show me how</summary>
      <div class="six-question"><strong>${esc(q.prompt)}</strong>${listenButton()}</div>
      ${course.picture?picture():''}
      <ol>${q.steps.map(s=>`<li><b>${esc(s.sum)}</b><span>${esc(s.label)}</span></li>`).join('')}</ol>
      <strong>Answer &nbsp; ${esc(q.answer)}</strong>`;
    const targets=[host.querySelector('.six-question'),...host.querySelectorAll('li')];
    const reset=()=>targets.forEach(el=>el.classList.remove('xp-reading'));
    const btn=host.querySelector('.mr-listen');
    btn.onclick=()=>narrate(host,voice.ids[q.narration],null,i=>{
      reset();targets[i]?.classList.add('xp-reading');
    },reset);
    host.ontoggle=()=>{if(!host.open&&btn.dataset.playing)stop();};
  }
  mount({topic,title,panel,models,esc,picture,listenButton,play:narrate,explain,learn});
  // The check may practise a later rule, e.g. rounding after place value.
  panel.querySelector('.challenge .label').textContent='Your turn · '+q.title;
  panel.querySelector('.xp-next a').onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    onLearn();
  };
}
