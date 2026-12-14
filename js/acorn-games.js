'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const older = params.get('year') === '1';
  const year = older ? '1' : 'K';
  const games = [
    ['squirrel','🐿️','Feed the Squirrel','Count acorns','Find the missing number',null],
    ['balloons','🎈','Balloon Pop Maths','Find numbers to 10','Add and subtract to 20',balloons],
    ['alphabet','🍎','Alphabet Catcher','Match capital and small letters','Find the next letter',alphabet],
    ['memory','🃏','Memory Match','Match animal pairs','Match sums to answers',memory],
    ['train','🚂','Number Train','Count forwards','Skip count by 2, 5 and 10',train],
    ['phonics','🚀','Phonics Rocket','First sounds','Two letters, one sound',phonics],
    ['shapes','🏰','Shape Castle','Name flat shapes','Count sides and corners',shapes],
    ['words','🧩','Word Builder','Build three-letter words','Spell with blends and digraphs',words],
    ['fishing','🎣','Fishing Adventure','Count the bubbles','Make 10 or 20',fishing],
    ['patterns','🔍','Pattern Detective','Find the repeating pattern','Complete longer patterns',patterns],
    ['robot','🤖','Robot Coding','Plan a path','Navigate around rocks',robot],
    ['garden','🌱','Grow a Garden','Help a seed grow','Explore what plants need',garden]
  ];
  const tints = ['#dcf4dc','#ffebd3','#ffdfdc','#e6e5ff','#d5efff','#fce4ef'];
  const game = games.find(g => g[0]===params.get('game') && g[5]);
  const url = (level, key) => key === 'squirrel' ? 'feed-the-squirrel.html?year='+level :
    'play-and-learn.html?year='+level+(key ? '&game='+key : '');
  $('home').href = 'learning.html?year='+year;
  $('K').href = url('K',game?.[0]);
  $('Y1').href = url('1',game?.[0]);
  $(older?'Y1':'K').setAttribute('aria-current','page');
  function make(parent, tag, value='', style='') {
    const item = document.createElement(tag);
    item.className = style;
    item.textContent = value;
    parent.append(item);
    return item;
  }
  function button(parent, label, action, style='') {
    const b = make(parent,'button',label,style);
    b.onclick = () => action(b);
    return b;
  }
  if (!game) {
    $('intro').textContent = (older?'Year 1':'Kindergarten')+' · Choose one of 12 adventures.';
    games.forEach(([key,icon,title,k,y],i) => {
      const card = make($('cards'),'a','','card');
      card.href = url(year,key);
      card.style.setProperty('--tint',tints[i%6]);
      make(card,'span',icon,'icon').setAttribute('aria-hidden','true');
      make(make(card,'span',title),'small',older?y:k);
    });
    return;
  }
  $('library').hidden = true;
  $('game').hidden = false;
  $('games').href = url(year);
  $('panel').style.setProperty('--tint',tints[games.indexOf(game)%6]);
  $('title').textContent = game[1]+' '+game[2];
  document.title = game[2]+' | Acorn & Shine';
  const board = $('board'), actions = $('actions');
  let round = 0, won = false, audio, speech, deck;
  const random = n => Math.floor(Math.random()*n);
  function mix(list) {
    const copy = [...list];
    for (let i=copy.length-1;i>0;i--) {
      const j = random(i+1);
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  }
  function tone(notes) {
    if (!window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      notes.forEach((frequency,i) => {
        const osc = audio.createOscillator(), gain = audio.createGain();
        const t = audio.currentTime+i*.1;
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(.055,t);
        gain.gain.exponentialRampToValueAtTime(.001,t+.2);
        osc.connect(gain).connect(audio.destination);
        osc.start(t);
        osc.stop(t+.21);
      });
    } catch { /* The games also work without audio. */ }
  }
  $('listen').hidden = !window.speechSynthesis || !window.SpeechSynthesisUtterance;
  $('listen').onclick = () => {
    speechSynthesis.cancel();
    const msg = new SpeechSynthesisUtterance(speech);
    msg.lang = 'en-AU';
    msg.rate = .82;
    msg.onerror = e => {
      if (!['interrupted','canceled'].includes(e.error)) $('listen').textContent = 'Voice unavailable';
    };
    speechSynthesis.speak(msg);
  };
  function ask(text, spoken=text) {
    $('question').textContent = text;
    speech = spoken;
  }
  function hint(text) { $('hint').textContent = text; }
  function stars(n) {
    $('stars').textContent = '★'.repeat(n)+'☆'.repeat(5-n);
    $('stars').setAttribute('aria-label',n+' of 5 stars');
  }
  function win(text) {
    if (won) return;
    won = true;
    board.querySelectorAll('button').forEach(b=>b.disabled=true);
    $('hint').className = 'good';
    hint(text);
    stars(round+1);
    tone([523,659,784]);
    actions.replaceChildren();
    button(actions,round===4?'See my trophy':'Next round →',()=>{round++;start();},'primary').focus({preventScroll:true});
  }
  function start() {
    window.speechSynthesis?.cancel();
    board.replaceChildren();
    actions.replaceChildren();
    $('hint').className = '';
    hint('');
    won = false;
    stars(round);
    $('round').textContent = round===5?'All done!':'Round '+(round+1)+' of 5';
    if (round===5) {
      ask('You earned five stars!');
      make(board,'div','🏆','big');
      button(actions,'Play again',()=>{round=0;start();},'primary');
      make(actions,'a','Choose another game').href = url(year);
    } else game[5]();
    $('question').focus({preventScroll:true});
  }
  const line = (cls='') => make(board,'div','','line '+cls);
  const big = text => make(board,'div',text,'big');
  const range = (lo,hi) => Array.from({length:hi-lo+1},(_,i)=>lo+i);
  function choose(answer, pool, clue, praise, style='', count=3, draw=null) {
    const row = line('choices '+style);
    const others = mix([...new Set(pool)].filter(x=>x!==answer)).slice(0,count-1);
    mix([answer,...others]).forEach((x,i)=>{
      const b = button(row,x,()=>{
        if (x===answer) {
          b.className = 'hit';
          if (style==='sky') b.textContent = '✦';
          win(praise);
        } else {
          b.classList.add('miss');
          hint(typeof clue==='function'?clue(x):clue);
          tone([300]);
        }
      });
      b.style.setProperty('--paint',['#ff9087','#ffd365','#87d9bf','#b9b1ff'][i]);
      if (draw) draw(b,x);
    });
  }
  function balloons() {
    if (!round) deck = mix(range(1,10));
    const a = older ? 6+round+random(6) : deck[round];
    const subtract = round%2===1;
    const b = older ? 1+random(Math.min(6,subtract?a:20-a)) : 0;
    const value = subtract?a-b:a+b;
    const sum = a+(subtract?' − ':' + ')+b;
    if (older) ask('Pop the answer to '+sum+'.','What is '+a+(subtract?' minus ':' plus ')+b+'?');
    else ask('Pop the balloon with the number '+a+'.');
    choose(value,range(Math.max(older?0:1,value-4),Math.min(older?20:10,value+4)),
      x=>older?'Start at '+a+' and count '+(subtract?'back ':'forwards ')+b+' steps.':
      'Look for a '+(x<value?'larger':'smaller')+' number.',older?sum+' = '+value+'!':'Pop! You found '+a+'.','sky',older?4:3);
  }
  function alphabet() {
    if (!round) deck = mix([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].slice(0,older?25:26));
    const letter = deck[round];
    const answer = older?String.fromCharCode(letter.charCodeAt(0)+1):letter.toLowerCase();
    ask(older?'Which letter comes after '+letter+'?':'Find the small letter for capital '+letter+'.');
    big(letter);
    choose(answer,[...(older?'ABCDEFGHIJKLMNOPQRSTUVWXYZ':'abcdefghijklmnopqrstuvwxyz')],
      older?'Say the alphabet up to '+letter+'. What comes next?':'Look for the lowercase form of '+letter+'.',
      older?letter+' comes before '+answer+'.':letter+' and '+answer+' are a pair!','',older?4:3);
  }
  function memory() {
    ask(older?'Match each addition to its answer.':'Turn over two cards. Find matching animals!');
    const pairs = older || round>=2 ? 4 : 3;
    const values = mix(older?range(3,10+round*2):['🐨','🦊','🐸','🦋','🦄','🐼','🐬','🐝']).slice(0,pairs);
    const cards = mix(values.flatMap((v,i)=>{
      const a = older ? 1+random(v-1) : 0;
      return [[i,v],[i,older?a+'+'+(v-a):v]];
    }));
    const grid = line('grid');
    grid.style.setProperty('--cols',pairs);
    let first, busy=false, matches=0;
    cards.forEach(([id,value],index)=>{
      const card = button(grid,'?',()=>{
        if (busy || card===first?.card) return;
        card.textContent = value;
        card.className = 'face';
        card.removeAttribute('aria-label');
        if (!first) { first={card,id}; hint('Find its partner.'); return; }
        const other = first.card;
        if (first.id===id) {
          other.disabled=card.disabled=true;
          other.className=card.className='hit';
          matches++;
          if (matches===pairs) win('You found every pair!');
          else { hint('A match! Keep looking.'); tone([523,659]); }
        } else {
          busy=true;
          hint('Remember those cards and try again.');
          setTimeout(()=>{hide();other.resetFace();busy=false;},1350);
        }
        first=null;
      });
      function hide() {
        card.textContent='?';
        card.className='memory';
        card.setAttribute('aria-label','Turn over card '+(index+1));
      }
      card.resetFace=hide;
      hide();
    });
  }
  function train() {
    const step = older?[2,5,10,2,5][round]:1;
    const base = older?step*random(7):random(6)+1;
    const seq = range(0,4).map(i=>base+i*step);
    const gap = 4-round%4;
    ask('Which number belongs in the empty carriage?');
    const track = line('train');
    make(track,'div','🚂');
    const cars = seq.map((n,i)=>make(track,'span',i===gap?'?':n));
    choose(seq[gap],range(Math.max(0,seq[gap]-3),seq[gap]+3),'Count forwards by '+step+'.',
      'The train counts by '+step+'!', '',3,(b,x)=>{
        if (x===seq[gap]) b.addEventListener('click',()=>cars[gap].textContent=x);
      });
  }
  function phonics() {
    const sets = older?
      [['🚢','ship','sh'],['🐥','chick','ch'],['👍','thumb','th'],['🐟','fish','sh'],['🔔','ring','ng'],['🦆','duck','ck'],['🧀','cheese','ch']]:
      [['☀️','sun','s'],['🐈','cat','c'],['🐕','dog','d'],['🐟','fish','f'],['🍎','apple','a'],['🐖','pig','p'],['🌙','moon','m']];
    if (!round) deck=mix(sets);
    const [pic,word,sound]=deck[round];
    const last = word.endsWith(sound);
    const prompt='Which '+(older?'two letters':'letter')+' spell'+(older?'':'s')+' the '+(last?'last':'first')+' sound';
    ask(prompt+'?',prompt+' in '+word+'?');
    big(pic);
    const clue = last?word.slice(0,-sound.length)+'__':'_'.repeat(sound.length)+word.slice(sound.length);
    make(board,'h2',clue);
    button(actions,'Show word',()=>hint('The word is “'+word+'”.'));
    choose(sound,sets.map(x=>x[2]),'Say “'+word+'” slowly. Fill the gap in '+clue+'.',
      '🚀 '+word+' '+(last?'ends':'starts')+' with '+sound+'!');
  }
  function shapes() {
    const paths = {
      circle:'M50 8a42 42 0 1 0 .1 0Z', triangle:'M50 7L95 88H5Z',
      square:'M10 10H90V90H10Z', rectangle:'M5 20H95V80H5Z',
      pentagon:'M50 5L95 39L78 92H22L5 39Z',hexagon:'M25 8H75L98 50L75 92H25L2 50Z'
    };
    const sides = {circle:0,triangle:3,square:4,rectangle:4,pentagon:5,hexagon:6};
    if (!round) deck=mix(older?['triangle','square','pentagon','hexagon','rectangle']:['circle','square','triangle','rectangle','circle']);
    const shape=deck[round], n=sides[shape];
    const pool=Object.keys(paths).filter(s=>older?sides[s]!==n:sides[s]<=4 && !(shape==='rectangle' && s==='square'));
    ask(older?'Find the shape with '+n+(round%2?' corners.':' straight sides.'):'Find the '+shape+'.');
    choose(shape,pool,older?'Trace the edge and count each side once.':
      n===0?'Find a round shape with no corners.':shape==='square'?'Look for four equal sides and four square corners.':'Look for '+n+' straight sides.',
      '🏰 You found the '+shape+'!','',3,(b,s)=>{
        b.classList.add('shape');
        b.setAttribute('aria-label',older?s+' shape':s);
        b.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="var(--paint)" stroke="#294859" stroke-width="4" d="'+paths[s]+'"/></svg>';
      });
  }
  function words() {
    if (!round) deck=mix(older?
      [['🐸','frog'],['🐟','fish'],['🦆','duck'],['⭐','star'],['🚢','ship'],['🦀','crab'],['🌽','corn']]:
      [['🐈','cat'],['☀️','sun'],['🐕','dog'],['🐖','pig'],['🚌','bus'],['🎩','hat'],['🐔','hen']]);
    const [pic,word]=deck[round];
    ask('What is in the picture? Build the word.', 'Build the word '+word+'. Tap the letters in order.');
    big(pic);
    button(actions,'Show word',()=>hint('The word is “'+word+'”.'));
    const row=line();
    const slots=[...word].map(()=>make(row,'span','_','slot'));
    const tray=line('choices');
    let i=0;
    const letters=mix(word);
    if (letters.join('')===word) letters.reverse();
    letters.forEach(c=>button(tray,c,b=>{
      if (c!==word[i]) { hint('Try the letter “'+word[i]+'” next.'); return; }
      slots[i++].textContent=c;
      b.disabled=true;
      b.style.opacity='.4';
      hint('');
      if (i===word.length) win('You spelled '+word+'!');
      else tone([380+i*60]);
    }));
  }
  function fishing() {
    if (!round) deck=mix(range(1,10));
    const total=round<2?10:20;
    const n=older?1+random(total-1):deck[round];
    const answer=older?total-n:n;
    if (older) {
      ask('Catch the number that makes '+total+'.',n+' plus what makes '+total+'?');
      make(board,'h2',n+' + ? = '+total);
    } else {
      ask('Count the bubbles. Catch the matching fish!');
      const bubbles=make(board,'div','','bubbles');
      bubbles.setAttribute('aria-label',n+' bubbles');
      for(let i=0;i<n;i++) make(bubbles,'span');
    }
    choose(answer,range(1,older?total-1:10),older?'Count on from '+n+' to '+total+'.':'Count one bubble at a time.',
      older?n+' + '+answer+' = '+total+'!':'You caught '+n+'!','pond',3,(b,x)=>{b.textContent='🐟 '+x;});
  }
  function patterns() {
    const symbols=mix(['🍎','🍋','🍇','🍓']);
    const unit=(older?['012','001','011','0120','0012']:['01','10','01','001','011'])[round];
    const seq=[...unit.repeat(2)].map(i=>symbols[i]);
    const gap=older?seq.length-1-round%3:seq.length;
    const answer=seq[gap]||seq[0];
    const row=line('pattern');
    ask('Which fruit goes in the gap?');
    if (!older) seq.push(answer);
    const slots=seq.map((x,i)=>make(row,'span',i===gap?'?':x));
    choose(answer,symbols,'Find the group that repeats. Look at the first '+unit.length+' fruits.',
      'The repeating group is '+seq.slice(0,unit.length).join(' ')+'!','',3,(b,x)=>{
        if (x===answer) b.addEventListener('click',()=>slots[gap].textContent=x);
      });
  }
  function robot() {
    const size=older?4:3;
    const paths=older?[[12,3,[8,9,6]],[0,15,[2,5,10]],[15,0,[11,9,6]],[3,12,[7,5,10]],[12,3,[13,5,10,6]]]:
      [[6,8,[]],[6,0,[]],[0,5,[]],[8,1,[]],[6,2,[]]];
    const [origin,goal,rocks]=paths[round];
    const grid=line('grid route');
    grid.style.setProperty('--cols',size);
    const cells=range(0,size*size-1).map(i=>make(grid,'span',rocks.includes(i)?'🪨':i===goal?'⭐':''));
    cells[origin].textContent='🤖';
    const program=make(board,'div','Your steps','steps');
    const pad=line('choices');
    const arrows=['↑','→','↓','←'], moves=[-size,1,size,-1];
    let steps=[], pos=origin;
    ask('Plan a path to the star. Tap arrows, then Run.'+(older?' Avoid rocks.':''));
    function reset() {
      cells[pos].textContent='';
      pos=origin;
      cells[pos].textContent='🤖';
      steps=[];
      program.textContent='Your steps';
    }
    arrows.forEach((arrow,i)=>{
      button(pad,arrow,()=>{
        if (steps.length===12) return hint('Run your steps or clear them first.');
        steps.push(i);
        program.textContent=steps.map(j=>arrows[j]).join(' ');
        hint('');
      }).setAttribute('aria-label',['Up','Right','Down','Left'][i]);
    });
    button(actions,'Clear',()=>{reset();hint('');});
    button(actions,'Run ▶',async()=>{
      if (!steps.length) return hint('Choose an arrow first.');
      const controls=[...pad.children,...actions.children];
      controls.forEach(b=>b.disabled=true);
      for(const i of steps) {
        await new Promise(resolve=>setTimeout(resolve,320));
        const next=pos+moves[i];
        if (next<0 || next>=cells.length || (i===1 && pos%size===size-1) || (i===3 && pos%size===0) || rocks.includes(next)) {
          hint(rocks.includes(next)?'A rock blocks that step. Try another path.':'Stay inside the garden. Try another path.');
          break;
        }
        cells[pos].textContent='';
        pos=next;
        cells[pos].textContent='🤖';
        if (pos===goal) return win('Your robot reached the star!');
        tone([440]);
      }
      if (!$('hint').textContent) hint('Keep going from here or tap Clear to restart.');
      steps=[];
      program.textContent='Your steps';
      controls.forEach(b=>b.disabled=false);
    },'primary');
  }
  function garden() {
    const stages=older?[
      ['🌰','Which part usually grows out of a germinating seed first?','Root','Flower','Fruit','It grows down to take up water.'],
      ['🌱','The seedling is in a dark cupboard. What does it need to make food?','Light','More soil','A bigger pot','Move it near a sunny window.'],
      ['🪴','The roots are sitting in water. What helps excess water escape?','Drainage holes','More water','A lid','Let water flow out of the pot.'],
      ['🌼','What can carry pollen between flowers?','A bee','A stone','A pot','Think of a visiting insect.'],
      ['🍅','Where are the seeds in a tomato plant’s ripe crop?','Inside the fruit','On the roots','In the stem','Think about cutting open a tomato.']
    ]:[
      ['🪴','What can you plant to grow a sunflower?','Seed','Pebble','Button','A tiny plant can grow inside it.'],
      ['🌰','The soil is dry. What should we add?','Water','Salt','Paint','Give the seed a drink.'],
      ['🌱','Where will the little plant get sunlight?','By a window','In a box','Under a bed','Choose a bright place.'],
      ['🌿','Which green part catches sunlight?','Leaf','Root','Seed','Look for the flat green part.'],
      ['🌻','What can we collect from a sunflower to grow more?','Seeds','Stones','Water','Look in the middle of the flower.']
    ];
    const [pic,q,answer,b,c,clue]=stages[round];
    const icons=[['🌰','🪨','🔘'],['💧','🧂','🎨'],['🪟','📦','🛏️'],['🍃','🥕','🌰'],['🌰','🪨','💧']];
    ask(q);
    const plant=big(pic);
    choose(answer,[answer,b,c],clue,clue+' '+(round===4?'Your garden is growing!':'✓'),'garden',3,(btn,x)=>{
      if (!older) {
        const icon=document.createElement('span');
        icon.textContent=icons[round][[answer,b,c].indexOf(x)];
        btn.prepend(icon);
      }
      if (x===answer) btn.addEventListener('click',()=>plant.textContent=stages[round+1]?.[0]||'🌻🌷🌻');
    });
  }
  start();
})();
