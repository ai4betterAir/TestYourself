'use strict';
// The existing round controller owns narration, score events and progression.
window.AcornStudio=(()=>{
  const $=id=>document.getElementById(id);
  const special=key=>['squirrel','clock','sentence','space'].includes(key);
  const art=key=>'url("'+new URL('assets/upper-games/'+key+'.webp',document.baseURI).href+'")';
  const use=(id,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function mount(key,title,year,skill){
    document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gold" x2=".2" y2="1"><stop stop-color="#ffeb7e"/><stop offset=".6" stop-color="#ffc12b"/><stop offset="1" stop-color="#f6920a"/></linearGradient>
<symbol id="star" viewBox="0 0 32 32"><path d="M14 3Q16 -1 18 3L21 10L29 11Q33 12 30 15L24.5 20L26 28Q26.4 32 23 30L16 26L9 30Q5.6 32 6 28L7.5 20L2 15Q-1 12 3 11L11 10Z" stroke-width="1.5" stroke-linejoin="round"/></symbol>
<radialGradient id="honey" cx=".3" cy=".23" r=".74"><stop stop-color="#ffdc85"/><stop offset=".6" stop-color="#de8130"/><stop offset=".93" stop-color="#a34419"/><stop offset="1" stop-color="#762a0b"/></radialGradient>
<linearGradient id="cap" x2="1" y2=".3"><stop stop-color="#632701"/><stop offset=".25" stop-color="#c57937"/><stop offset=".65" stop-color="#894117"/><stop offset="1" stop-color="#4d1d07"/></linearGradient>
<symbol id="nut" viewBox="0 0 50 60">
<g transform="rotate(17 25 30)"><path fill="url(#honey)" stroke="#6a340d" d="M6 23Q3 48 21 54L25 58L29 54Q47 49 44 23Z"/><path d="M12 26Q9 36 16 44" stroke="#ffe8a4" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M25 13Q25 7 31 4" stroke="#673114" fill="none" stroke-width="5" stroke-linecap="round"/>
<path d="M3 25C1 3 49 3 47 25Q28 34 3 25Z" fill="url(#cap)" stroke="#5b2c0a" stroke-width="1.4"/>
<path d="M7 20L12 24L18 19L24 24L30 19L36 24L42 20M13 15L18 18L24 14L30 18L36 15" fill="none" stroke="#ffc177" opacity=".58" stroke-width="1.8"/></g></symbol>
<pattern id="weave" width="20" height="16" patternUnits="userSpaceOnUse"><rect width="20" height="16" fill="#8a4014"/><path d="M0 4H20M0 12H20" stroke="#d88132" stroke-width="7"/><path d="M0 2H20M0 10H20" stroke="#ffb954" stroke-width="2"/><path d="M4 0V8M14 8V16" stroke="#9c461f" stroke-width="6"/><path d="M3 0V7M13 8V15" stroke="#ef9a41" stroke-width="4"/></pattern>
<linearGradient id="rim" x2="1" y2="0"><stop stop-color="#611e08"/><stop offset=".2" stop-color="#ffb54a"/><stop offset=".56" stop-color="#f99b31"/><stop offset="1" stop-color="#723311"/></linearGradient>
<symbol id="basket" viewBox="0 0 172 138">
<path d="M15 84C-8 -17 180 -17 157 84" stroke="#6d3309" stroke-width="12" fill="none"/><path d="M15 84C-8 -17 180 -17 157 84" stroke="url(#rim)" stroke-width="9" fill="none"/>
<ellipse cx="86" cy="78" rx="79" ry="11" fill="#431e08" stroke="#e69749" stroke-width="5"/>
<path d="M7 78L19 123Q86 142 153 123L165 78Q86 95 7 78" fill="url(#weave)" stroke="#77390d" stroke-width="3"/>
<path d="M8 79Q86 96 164 79M21 122Q86 139 151 122" stroke="url(#rim)" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M8 76Q86 93 164 76" fill="none" stroke="#ffe9a0" stroke-width="2"/></symbol>
</defs></svg>`);
    const panel=$('panel'),garden=$('acornGarden');
    panel.dataset.game=key;
    panel.style.setProperty('--cover',art(key));
    $('title').textContent=title;
    const heading=document.createElement('div');
    heading.className='lab-heading';
    const name=document.createElement('div');
    const label=document.createElement('small');
    label.textContent='Year '+year+'   /   '+skill;
    name.append(label,$('title'));
    heading.append(name,panel.querySelector('.progress'));
    panel.prepend(heading);
    const detail=document.createElement('details');
    detail.className='lab-tree';
    detail.innerHTML='<summary>My Acorn Tree &amp; rewards</summary>';
    garden.before(detail);
    detail.append(garden);
    $('listen').textContent='Listen';
  }
  function font(){
    const fonts=document.createElement('link');
    fonts.rel='stylesheet';
    fonts.href='https://fonts.googleapis.com/css2?family=Nunito:wght@700;800;900&display=swap';
    document.head.append(fonts);
  }
  function stars(n){
    $('stars').setAttribute('role','img');
    $('stars').setAttribute('aria-label',n+' of 5 stars');
    $('stars').innerHTML=row(5,i=>use('star',i<n?'earned':''));
  }
  function finish(board,key,title){
    $('panel').classList.add('lab-end');
    $('question').textContent=title+' complete!';
    const medal=document.createElement('div');
    medal.className='lab-medal';
    medal.innerHTML=`<div class="crest">${use('star','earned')}</div><strong>Five stars earned!</strong>
      <span>${({clock:'You mastered the time challenges.',squirrel:'Pip’s acorns are all sorted.',sentence:'All five trains are on their way.',space:'You completed all five missions.'})[key]||'You finished all five rounds.'}</span>`;
    board.append(medal);
  }
  function baskets(ui,year,groups,n,extra,answer,why){
    const {make,board,button,hint,win,tone}=ui;
    const count=year===2?1:year===6?groups+1:groups;
    const goal=year===2?n+answer:year===4?n*groups+extra:n*count;
    const scene=make(board,'div','','lab-forest lab-scene');
    const tray=make(scene,'div','','lab-crates');
    tray.style.setProperty('--cols',count<4?count:count===4?2:count<7?3:4);
    const equation=make(scene,'div','','lab-equation');
    const parts=year===2?`${goal} − ${n}`:year===3?`${groups} × ${n}`:year===4?`${goal} ÷ ${groups}`:`${goal} ÷ ${count} × ${count-1}`;
    const explanation=year===4?`${groups} × ${n} = ${groups*n}. That leaves ${answer} acorn${answer===1?'':'s'}.`:parts+' = '+answer+' acorns.';
    let filled=0;
    const update=()=>{equation.textContent=year===2?`${n} collected • Goal ${goal}`:year===3?`${filled} of ${groups} baskets filled   •   ${n} in each`:year===4?`${goal} acorns   •   ${groups} equal shares`:`${goal} acorns   •   ${count} equal parts`};
    update();
    const reveal=b=>{
      if(b.classList.contains('full'))return;
      b.classList.add('full');
      b.setAttribute('aria-pressed','true');
      b.setAttribute('aria-label',b.dataset.label+', '+n+' acorns');
      b.querySelector('b').textContent=n;
      filled++;
      update();
    };
    const baskets=[];
    for(let i=0;i<count;i++){
      const label=year===6?(i===groups?'Dot':'Pip'):year===5?(i===groups-1?'Left':'Stored'):'Basket '+(i+1);
      const b=button(tray,'',()=>{
        if(b.classList.contains('full'))return;
        reveal(b);
        tone([420+filled*42]);
        hint(filled===count?'All baskets filled. '+why:'');
      },'lab-basket');
      baskets.push(b);
      const across=Math.min(n,5);
      b.innerHTML=use('basket','wicker')+`<span class="nuts" style="--across:${across}">${row(n,i=>use('nut'))}</span><b>+</b>`;
      b.dataset.label=label;
      b.setAttribute('aria-pressed','false');
      b.setAttribute('aria-label',label+', tap to fill');
      if(year>4)make(b,'small',label);
      if(year===2){reveal(b); b.disabled=true;}
    }
    const form=make(board,'form','','lab-controls');
    const prompt=make(form,'label',year===4?'Remainder':year===2?'Missing acorns':year===3?'Total acorns':'Pip’s acorns');
    const input=make(form,'input');
    input.id='lab-answer'; input.inputMode='numeric'; input.maxLength=3;
    input.placeholder='?';input.autocomplete='off';prompt.htmlFor=input.id;
    make(form,'button','Check answer','primary').type='submit';
    form.onsubmit=e=>{
      e.preventDefault();
      if(input.disabled)return;
      if(!/^\d+$/.test(input.value.trim()))return hint('Enter a whole number.');
      if(Number(input.value)===answer){
        baskets.forEach(reveal);input.disabled=true;
        equation.textContent=explanation;
        win('Correct! '+explanation);
      }else{
        hint((filled<count?'Tap each basket to see one group. ':'')+why);
        input.select();
      }
    };
    if(year!==2)hint('Tap the baskets to fill them, or work it out in your head.');
  }
  function clock(ui,start,duration,elapsed,time){
    const {make,board,button,hint,win,tone}=ui;
    const scene=make(board,'div','','lab-scene lab-time');
    function dial(label,t){
      const face=make(scene,'div','','lab-dial');
      make(face,'small',label);
      const svg=make(face,'div','','lab-face');
      svg.innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="96" fill="#f7fcff" stroke="#ffcb58" stroke-width="7"/>
        ${row(60,i=>`<path d="M100 10v${i%5===0?10:5}" stroke="#31506c" stroke-width="${i%5===0?3:1}" transform="rotate(${i*6} 100 100)"/>`)}
        ${row(12,i=>`<text x="${100+67*Math.sin(i*Math.PI/6)}" y="${106-67*Math.cos(i*Math.PI/6)}" fill="#0a3349" font-size="18" text-anchor="middle">${i||12}</text>`)}
        <g stroke-linecap="round"><path d="M100 106V54" stroke="#0a3349" stroke-width="8"/>
        <path d="M100 109V25" stroke="#d64822" stroke-width="5"/></g>
        <circle cx="100" cy="100" r="6" fill="#0a3349" stroke="#fff" stroke-width="2"/></svg>`;
      const read=make(face,'strong');
      const draw=v=>{
        svg.querySelectorAll('g path').forEach((p,i)=>p.style.transform=`rotate(${v*(i?6:.5)}deg)`);
        read.textContent=elapsed||v===start?time(v):'?:??';
      };
      draw(t);return draw;
    }
    const draw=dial('Your clock',start);
    const centre=make(scene,'div','','lab-jump');
    make(centre,'small','Time added');
    const change=make(centre,'strong','0 min');
    make(centre,'span','⟶');
    if(elapsed)dial(start+duration>=1440?'Next day':'Target',start+duration);
    else{
      const target=make(scene,'div','','lab-dial');
      make(target,'small','Add');
      make(target,'b',duration+' min');
      make(target,'strong','?:??');
      target.dataset.goal='true';
    }
    const controls=make(board,'div','','lab-controls');
    let finish;
    if(!elapsed){
      const label=make(board,'label','Finish time ','lab-read');
      finish=make(label,'input');
      finish.type='time';
    }
    let total=0;
    const adjust=v=>{
      total=Math.max(0,Math.min(240,v));
      draw(start+total);change.textContent=total+' min';
      hint('');tone([320+total*2]);
    };
    button(controls,'Reset',()=>adjust(0));
    for(const step of (duration%5?[ -1,1,5,10,30]:[-5,5,10,30])){
      const b=button(controls,(step>0?'+':'−')+Math.abs(step),()=>adjust(total+step));
      b.setAttribute('aria-label',(step<0?'Subtract ':'Add ')+Math.abs(step)+' minutes');
    }
    const submit=button(controls,'Check time',()=>{
      if(total!==duration)return hint(total>duration?'You moved too far. Take a smaller step back.':'Keep moving forward. Remember that 60 minutes make an hour.');
      if(!elapsed){
        if(finish.value!==time(start+total))return hint('Read the new clock. Enter the hour and minutes it shows.');
        finish.disabled=true;
        scene.querySelector('[data-goal] strong').textContent=time(start+total);
      }
      const rest=60-start%60;
      win('Correct! '+(total>rest?`${rest} min to ${time(start+rest)}, then ${total-rest} more. `:'')+`${time(start)} → ${time(start+total)} takes ${total} minutes.`);
    },'primary');
    if(finish){
      const end=make(board,'div','','lab-controls');
      end.append(finish.parentElement,submit);
    }
    hint(elapsed?'Use the minute buttons to match the target clock.':'Move the hands, then enter the finish time on a 24-hour clock.');
  }
  function train(ui,sentence){
    const {board,make,button,ask,hint,mix,win,tone}=ui;
    const words=sentence.split(' '),placed=[];
    ask('Build the sentence, one carriage at a time.',sentence);
    const scene=make(board,'div','','lab-scene lab-station');
    const sign=make(scene,'div','','lab-sign');
    const line=make(scene,'div','','lab-track');
    const tray=make(board,'div','','lab-words');
    const controls=make(board,'div','','lab-controls');
    const undo=button(controls,'Undo',()=>remove(placed.length-1));
    const listenHint=button(controls,'Word clue',()=>{
      const i=words.findIndex((word,j)=>placed[j]?.textContent!==word);
      hint(i<0?'Ready to depart!':`Word ${i+1} is “${words[i]}”.`);
    });
    const check=button(controls,'Send train →',()=>{
      const i=words.findIndex((word,j)=>placed[j]?.textContent!==word);
      if(i!==-1){
        line.children[i].classList.add('off-track');
        return hint(i===0?'Start with a capital letter. Listen for the first word.':`Listen again from word ${i+1}. Tap a carriage to take its word back.`);
      }
      scene.classList.add('depart');
      win(sentence);
    },'primary');
    function remove(i){
      if(i<0)return;
      const [b]=placed.splice(i,1);
      b.disabled=false;
      paint();b.focus({preventScroll:true});
    }
    function paint(){
      hint('');
      sign.textContent=placed.length+' / '+words.length+' carriages';
      check.disabled=placed.length!==words.length;undo.disabled=placed.length===0;
      listenHint.disabled=false;
      line.replaceChildren();
      words.forEach((word,i)=>{
        const carriage=button(line,placed[i]?.textContent||String(i+1),()=>remove(i),'lab-car');
        carriage.disabled=!placed[i];
        carriage.setAttribute('aria-label',placed[i]?'Remove '+placed[i].textContent:'Empty carriage '+(i+1));
        if(i===placed.length)carriage.classList.add('next-car');
      });
    }
    const shuffled=mix(words);
    if(shuffled.join(' ')===sentence)shuffled.reverse();
    shuffled.forEach(word=>button(tray,word,b=>{
      placed.push(b);b.disabled=true;paint();tone([380+placed.length*35]);
    }));
    paint();
    hint('Tap words in order. Tap a carriage to return its word.');
  }
  const rocket=`<svg class="lab-ship" aria-hidden="true" viewBox="0 0 112 60">
    <path fill="#fc772b" d="M36 18L1 30L36 42Z"/><path fill="#ffed7e" d="M37 22L12 30L37 38Z"/>
    <path fill="#eb5144" d="M32 21L19 2Q48 1 65 18V42Q48 59 19 58L32 39Z"/>
    <path d="M26 17Q78 -2 109 30Q78 62 26 43Z" fill="#f6fcff"/>
    <path fill="#deebff" d="M26 30H109Q78 62 26 43Z"/>
    <path fill="#fc7354" d="M85 15Q100 20 109 30Q100 40 85 45Z"/>
    <circle cx="65" cy="30" r="12" fill="#185d94" stroke="#80e5ff" stroke-width="4"/><circle cx="62" cy="26" r="4" fill="white"/></svg>`;
  function orbit(ui,prompt,correct,other,index){
    const facts=[
      'Sunlight reaches Earth in about eight minutes.',
      'As Earth turns, each place moves into sunlight and then into shadow.',
      'One trip around the Sun takes about 365 days.',
      'The Moon orbits Earth. We see its sunlit part from different angles.',
      'When a hemisphere tilts towards the Sun, its days are longer and sunlight is more direct.',
      'Gravity pulls the satellite towards Earth as it travels sideways.'
    ];
    const {ask,board,make,choose}=ui;
    ask(prompt);
    const scene=make(board,'div','','lab-scene lab-space');
    scene.innerHTML=rocket+`<div class="lab-flight"></div><div class="lab-globe"></div>`;
    make(scene,'div','Flight mission  •  Reach Earth','lab-sign');
    choose(correct,other,['Look for the star in our solar system.','Think of a globe turning on its axis.','A day is one spin. An orbit takes much longer.','The Moon reflects sunlight. Think about the angle of view.','Australia and Europe have opposite seasons at the same time.','An orbit needs a pull towards Earth and motion across the sky.'][index],facts[index],'labels');
  }
  function rovers(ui,names,values,key,unit,title){
    const {make,board}=ui;
    const scene=make(board,'div','','lab-scene lab-space lab-race');
    make(scene,'strong',title+' · '+unit);
    names.forEach((name,i)=>{
      const lane=make(scene,'div','','lab-lane');
      make(lane,'b',name);
      const track=make(lane,'div');
      const bar=make(track,'i');
      bar.style.width=100*values[i]/Math.max(...values)+'%';
      if(key==='space') bar.insertAdjacentHTML('beforeend','<svg class="lab-ship" aria-hidden="true" viewBox="0 0 70 40"><path d="M13 28L7 13H50L62 27Z" fill="#ffbd43"/><path d="M44 15V5H54" stroke="#fff" fill="none" stroke-width="5"/><g fill="#17263c" stroke="#fff" stroke-width="3"><circle cx="17" cy="31" r="7"/><circle cx="36" cy="31" r="7"/><circle cx="55" cy="31" r="7"/></g></svg>');
      make(lane,'b',values[i]+(key==='space'?' m':''));
    });
  }
  function rectangle({board,make},n,m,y){
    const grid=make(board,'div','','lab-grid');
    grid.style.setProperty('--w',n);
    grid.style.setProperty('--h',m);
    make(grid,'b',n+' cm');
    make(grid,'strong',m+' cm');
    grid.setAttribute('aria-label',n+' by '+m+' centimetres');
    if(y===3)grid.classList.add('perimeter');
  }
  function receipt({board,make},y,price,qty){
    const scene=make(board,'div','','lab-scene lab-shop');
    const slip=make(scene,'div','','lab-slip');
    make(slip,'strong','Market receipt');
    make(slip,'div',y===2?'Snack  ·  '+price:qty+(y===3?' apples':' rolls')+' × '+price);
    make(slip,'div',y===2?'Paid  ·  $5.00':y===4?'Drink  ·  $1.35':'');
    make(slip,'strong',y===2?'Change  ·  ?':'Total  ·  ?');
  }
  return {special,mount,font,stars,finish,baskets,clock,train,orbit,rovers,rectangle,receipt};
})();
