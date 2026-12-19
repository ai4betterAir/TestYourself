'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const older = params.get('year') === '1';
  const year = /^[1-6]$/.test(params.get('year')) ? params.get('year') : 'K';
  const upper=Number(year)>=2;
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
    ['garden','🌱','Grow a Garden','Help a seed grow','Explore what plants need',garden],
    ['pizza','🍕','Pizza Maker','Add the toppings','Make halves and quarters',pizza],
    ['market','🛒','Little Supermarket','Fill a shopping basket','Pay with Australian coins',market],
    ['clock','🕒','Tick Tock Clock','Morning, afternoon and night','Read hours and half hours',clock],
    ['bee','🐝','Spelling Bee','Find the first letter','Fill the spelling gap',bee],
    ['rhyme','🐸','Rhyming Frog','Find a rhyming picture','Listen for matching endings',rhyme],
    ['treasure','🏴‍☠️','Treasure Hunt','Match words to pictures','Find sight words in sentences',treasure],
    ['sentence','🚃','Sentence Train','Put three words in order','Build a complete sentence',sentence],
    ['story','📖','Story Detective','Put pictures in order','Find clues in short stories',story],
    ['maze','🌀','Maze Adventure','Guide a rabbit home','Find the key and reach home',maze],
    ['spot','🦋','Spot the Difference','Find the changed picture','Spot two changes',spot],
    ['bridge','🌉','Build a Bridge','Fill a gap with blocks','Combine lengths to cross',bridge],
    ['animals','🐘','Animal Kingdom','Find each animal’s home','Match animals to habitats',animals],
    ['weather','🌦️','Weather Station','Dress for the weather','Explore Australian seasons',weather],
    ['recycle','♻️','Recycling Hero','Sort common materials','Reuse, compost and recycle',recycle],
    ['space','🪐','Space Explorer','Explore the sky','Discover the solar system',space],
    ['butterfly','🐛','Butterfly Adventure','Follow a butterfly’s life','Explore the life cycle',butterfly]
  ];
  if(upper) {
    for(const item of games){
      const key=item[0];
      item[5]=()=>window.AcornUpper.play(key,Number(year),round,{
        board,actions,ask,win,hint,choose,range,mix,make,line,button,big,tone,random,orderTiles,check
      });
    }
  }
  const tints = ['#dcf4dc','#ffebd3','#ffdfdc','#e6e5ff','#d5efff','#fce4ef'];
  const game = games.find(g => g[0]===params.get('game') && g[5]);
  const url = (level, key) => key === 'squirrel' && ['K','1'].includes(level) ? 'feed-the-squirrel.html?year='+level :
    'play-and-learn.html?year='+level+(key ? '&game='+key : '');
  $('home').href = 'learn.html?year='+year;
  $('K').href = url('K',game?.[0]);
  $('Y1').href = url('1',game?.[0]);
  for(let y=2;y<=6;y++){
    const a=make($('K').parentElement,'a','Year '+y);
    a.id='Y'+y;
    a.href=url(String(y),game?.[0]);
  }
  $(year==='K'?'K':'Y'+year).setAttribute('aria-current','page');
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
  const arcade=window.AcornArcade;
  const level=year==='K'?0:Number(year);
  const activity=game && arcade?.get(game[0]);
  const studio=(year!=='K' || activity) && window.AcornStudio;
  if(activity) document.body.classList.add('arcade');
  const senior=(year==='5'||year==='6') && !activity && !(studio && studio.special(game?.[0]));
  const enhanced=studio && !senior;
  if(enhanced) {
    document.body.classList.add('play-lab');
    studio.font();
  }
  if(senior || enhanced){
    if(senior) document.body.classList.add('senior-games');
    $('home').replaceChildren();
    const logo=make($('home'),'img');
    logo.src='assets/acorn-and-shine-logo-display.webp';
    logo.alt='Acorn & Shine home';
    const selector=make($('home').parentElement,'select','','year-select');
    selector.setAttribute('aria-label','Choose year');
    for(const link of $('K').parentElement.querySelectorAll('a')){
      selector.add(new Option(link.textContent,link.href,false,link.hasAttribute('aria-current')));
    }
    selector.onchange=()=>location.assign(selector.value);
  }
  if (!game) {
    const groups = {
      Maths: 'squirrel balloons train shapes fishing pizza market clock',
      English: 'alphabet phonics words bee rhyme treasure sentence story',
      Thinking: 'memory patterns robot maze spot bridge',
      Science: 'garden animals weather recycle space butterfly'
    };
    if(senior || enhanced) {
      const hero=$('library').querySelector('.hero');
      hero.querySelector('span').remove();
      hero.querySelector('small').textContent='YEAR '+year;
      $('intro').setAttribute('aria-live','polite');
      const together=$('togetherLink');
      together.removeAttribute('style');
      together.textContent='Play Together →';
      hero.append(together);
    }
    function filter(name) {
      const keys = groups[name]?.split(' ');
      for (const card of $('cards').children) card.hidden = !!keys && !keys.includes(card.dataset.key);
      for (const b of $('filters').querySelectorAll('button')) b.setAttribute('aria-pressed',b.textContent===name);
      $('intro').textContent = (senior||enhanced?'':(year==='K'?'Kindergarten':'Year '+year)+' · ')+(keys?.length || games.length)+(senior&&keys?' '+name.toLowerCase():'')+' games to explore';
    }
    for (const name of ['All',...Object.keys(groups)]) button($('filters'),name,()=>filter(name));
    games.forEach(([key,icon,title,k,y],i) => {
      const card = make($('cards'),'a','','card');
      card.dataset.key = key;
      card.href = url(year,key);
      card.style.setProperty('--tint',tints[i%6]);
      if(senior || enhanced){
        const subject=Object.keys(groups).find(name=>groups[name].split(' ').includes(key));
        card.dataset.subject=subject;
        const cover=make(card,'img','','game-cover');
        cover.alt='';
        cover.width=607;
        cover.height=296;
        if(i>=8)cover.loading='lazy';
        cover.src='assets/upper-games/'+key+'.webp';
        make(card,'span',subject,'game-subject');
      }else make(card,'span',icon,'icon').setAttribute('aria-hidden','true');
      make(make(card,'span',title),'small',arcade?.get(key)?.skills[level] || (upper?window.AcornUpper.describe(key,level):older?y:k));
    });
    filter('All');
    const garden=$('acornGarden');
    if(garden && !senior && !enhanced) $('filters').before(garden);
    if(senior || enhanced) make($('filters'),'a','My progress ↓','tree-link').href='#acornGarden';
    return;
  }
  $('library').hidden = true;
  $('game').hidden = false;
  $('games').href = url(year);
  $('panel').style.setProperty('--tint',tints[games.indexOf(game)%6]);
  $('title').textContent = game[1]+' '+game[2];
  if(senior){
    const stage=make($('game'),'div','','play-stage');
    stage.dataset.key=game[0];
    const scene=make(stage,'div','','play-scene');
    const art=make(scene,'img');
    art.alt='';
    art.src='assets/upper-games/'+game[0]+'.webp';
    const info=make(scene,'div','','play-info');
    make(info,'span','Year '+year,'play-year');
    $('title').textContent=game[2];
    info.append($('title'));
    make(info,'p',window.AcornUpper.describe(game[0],Number(year)));
    stage.append($('panel'));
  }
  if(enhanced){
    studio.mount(game[0],game[2],year,activity?.skills[level] || (upper?window.AcornUpper.describe(game[0],level):game[4]));
    if(activity && !level) document.querySelector('.lab-heading small').textContent='Kindergarten   /   '+activity.skills[0];
  }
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
    if (stopListening.muted() || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      notes.forEach((frequency,i) => {
        const osc = audio.createOscillator(), gain = audio.createGain();
        const t = audio.currentTime+i*.1;
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(.055,t);
        gain.gain.exponentialRampToValueAtTime(.001,t+.2);
        osc.connect(gain).connect(audio.destination);
        stopListening.trackEffect(osc);
        osc.start(t);
        osc.stop(t+.21);
      });
    } catch { /* The games also work without audio. */ }
  }
  const stopListening=window.acornListen($('listen'),()=>speech);
  function ask(text, spoken=text) {
    $('question').textContent = text;
    speech = spoken;
    stopListening.auto();
  }
  function hint(text) { $('hint').textContent = text; }
  function stars(n) {
    if(enhanced) return studio.stars(n);
    $('stars').textContent = '★'.repeat(n)+'☆'.repeat(5-n);
    $('stars').setAttribute('aria-label',n+' of 5 stars');
  }
  const correctVoice=new Audio('assets/shared-voice/b9b43058b52377.mp3');
  const praiseVoice=new Audio('assets/shared-voice/739a6e75bfe175.mp3');
  function win(text) {
    if (won) return;
    stopListening();
    won = true;
    if(enhanced) $('panel').classList.add('lab-won');
    board.querySelectorAll('button').forEach(b=>b.disabled=true);
    $('hint').className = 'good';
    if(senior) board.querySelectorAll('.share-bar span').forEach(part=>part.textContent=part.dataset.value);
    if(senior && !/^Correct!/i.test(text)) text='Correct! '+text;
    hint(text);
    stars(round+1);
    window.dispatchEvent(new CustomEvent('acorn-round',{detail:{game_key:game[0],year_code:year,round_no:round+1}}));
    stopListening.feedback(round%2 ? praiseVoice : correctVoice,()=>tone([523,659,784]));
    actions.replaceChildren();
    button(actions,round===4?(enhanced?'See my medal':'See my trophy'):'Next round →',()=>{round++;start();},'primary').focus({preventScroll:true});
  }
  function start() {
    stopListening();
    board.replaceChildren();
    actions.replaceChildren();
    $('hint').className = '';
    hint('');
    won = false;
    if(enhanced) $('panel').classList.remove('lab-won','lab-end');
    stars(round);
    $('round').textContent = round===5?'All done!':'Round '+(round+1)+' of 5';
    if (round===5) {
      ask('You earned five stars!');
      if(enhanced) studio.finish(board,game[0],game[2]);
      else make(board,'div','🏆','big');
      button(actions,'Play again',()=>{round=0;start();},'primary');
      make(actions,'a','Choose another game').href = url(year);
    } else if(activity){
      arcade.play(activity,level,round,{board,ask,win,hint,mix,make,button,tone,random});
    } else game[5]();
    $('question').focus({preventScroll:true});
  }
  const line = (cls='') => make(board,'div','','line '+cls);
  const big = text => make(board,'div',text,'big');
  const range = (lo,hi) => Array.from({length:hi-lo+1},(_,i)=>lo+i);
  // One image sheet keeps the same object on the shelf, in the basket and on the pizza.
  function piece(parent, index, name) {
    const item=make(parent,'b','','play-piece');
    item.style.backgroundPosition=(index%4*100/3)+'% '+(Math.floor(index/4)*100/3)+'%';
    item.setAttribute('role','img');
    item.setAttribute('aria-label',name);
    return item;
  }
  function choose(answer, pool, clue, praise, style='', count=3, draw=null) {
    const row = line('choices '+style);
    if(senior) row.classList.add('answers');
    const others = mix([...new Set(pool)].filter(x=>x!==answer)).slice(0,count-1);
    mix([answer,...others]).forEach((x,i)=>{
      const b = button(row,x,()=>{
        if (x===answer) {
          if (senior || year==='K') {
            row.querySelectorAll('.miss').forEach(item=>item.classList.remove('miss'));
            b.classList.add('hit');
            b.setAttribute('aria-label',(b.getAttribute('aria-label')||x)+' — correct');
          } else b.className = 'hit';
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
    const spelling=make(board,'h2',clue);
    button(actions,'Show word',()=>hint('The word is “'+word+'”.'));
    choose(sound,sets.map(x=>x[2]),'Say “'+word+'” slowly. Fill the gap in '+clue+'.',
      '🚀 '+word+' '+(last?'ends':'starts')+' with '+sound+'!', '',3,(b,x)=>{
        if (!older && x===sound) b.addEventListener('click',()=>{
          spelling.textContent=word;
          spelling.className='filled-word';
        });
      });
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
    if (!round && year==='K') deck.sort((a,b)=>Number(b[1]==='cat')-Number(a[1]==='cat'));
    const [pic,word]=deck[round];
    if (year==='K') {
      board.dataset.word=word;
      ask('Can you spell '+word+'?', 'Build the word '+word+'. Tap the letters in order.');
      big(pic);
      const rack=make(board,'div','','rack');
      const spaces=make(rack,'div','','spaces');
      const tiles=make(rack,'div','','letters');
      const used=[];
      const slots=[...word].map((_,i)=>{
        const slot=button(spaces,'',()=>{
          for(const tile of used.splice(i)) tile.disabled=false;
          paint();
        });
        slot.setAttribute('aria-label','Letter '+(i+1));
        return slot;
      });
      function paint(){
        slots.forEach((slot,i)=>{
          slot.textContent=used[i]?.textContent||'';
          slot.disabled=!used[i];
          slot.setAttribute('aria-label',used[i]?'Remove '+slot.textContent+' and following letters':'Letter '+(i+1));
        });
        hint('');
      }
      const letters=mix(word);
      if(letters.join('')===word) letters.reverse();
      letters.forEach(c=>button(tiles,c,tile=>{
        used.push(tile);
        tile.disabled=true;
        tone([380+used.length*60]);
        paint();
      }));
      button(actions,'↺ Reset',()=>{used.splice(0).forEach(t=>t.disabled=false);paint();});
      check('✓ Check',()=>{
        const i=slots.findIndex((s,j)=>s.textContent!==word[j]);
        if(i<0) win('You spelled '+word+'!');
        else hint(used.length<=i?'Choose another letter.':'Try “'+word[i]+'” in box '+(i+1)+'. Tap a letter to take it back.');
      });
      paint();
      return;
    }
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
      older?n+' + '+answer+' = '+total+'!':'You caught '+n+'!','pond',3,(b,x)=>{
        b.textContent='🐟 '+x;
        if(!older && x===answer) b.addEventListener('click',()=>{
          const bubbles=board.querySelector('.bubbles');
          bubbles.classList.add('caught');
          [...bubbles.children].forEach((bubble,i)=>bubble.textContent=i+1);
          b.textContent='🐟 ✓ '+x;
        });
      });
  }
  function patterns() {
    const symbols=mix(['apple','lemon','pear','banana']);
    const unit=(older?['012','001','011','0120','0012']:['01','10','01','001','011'])[round];
    const seq=[...unit.repeat(2)].map(i=>symbols[i]);
    const gap=older?seq.length-1-round%3:seq.length;
    if (!older) seq.push(seq[0]);
    const answer=seq[gap];
    const row=line('pattern');
    row.style.setProperty('--slots',seq.length);
    ask('Which fruit goes in the gap?');
    const fruit=(parent,name)=>{
      parent.replaceChildren();
      if(name==='apple') {
        const img=make(parent,'img','','pattern-fruit');
        img.alt=name;
        img.src='assets/k-maths/art/apple.webp';
      } else {
        piece(parent,{pear:0,banana:1,lemon:3}[name],name).classList.add('pattern-fruit');
      }
    };
    const slots=seq.map((name,i)=>{
      const tile=make(row,'span');
      if(i===gap) {
        tile.className='missing';
        tile.textContent='?';
      } else fruit(tile,name);
      return tile;
    });
    const choices=line('choices fruit-choices');
    for(const name of mix([answer,...mix(symbols.filter(x=>x!==answer)).slice(0,2)])) {
      const option=button(choices,'',()=>{
        if(won) return;
        if(name!==answer) {
          option.classList.add('miss');
          hint('Try again. Look at the first '+unit.length+' fruits.');
          tone([300]);
          return;
        }
        choices.querySelectorAll('.miss').forEach(el=>el.classList.remove('miss'));
        option.classList.add('hit');
        option.setAttribute('aria-label',name+' — correct');
        slots[gap].className='solved';
        fruit(slots[gap],name);
        win('Correct!');
      });
      option.setAttribute('aria-label',name);
      fruit(option,name);
    }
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
      if(!older) cells.forEach(c=>c.classList.remove('visited'));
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
        if(!older) cells[pos].classList.add('visited');
        pos=next;
        if(!older) cells[pos].classList.remove('visited');
        cells[pos].textContent='🤖';
        if (!older && pos===goal) cells[pos].classList.add('arrived');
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
    function grow(stage) {
      plant.replaceChildren();
      if(stage===0) plant.textContent='🪴';
      else if(stage===5) {
        for(let i=0;i<3;i++) piece(plant,8,'Sunflower seed');
      } else piece(plant,7+stage,['','Sunflower seed','Sprout','Young plant','Sunflower'][stage]);
      plant.classList.add('growth');
    }
    if(!older) grow(round);
    choose(answer,[answer,b,c],clue,clue+' '+(round===4?'Your garden is growing!':'✓'),'garden',3,(btn,x)=>{
      if (!older) {
        const icon=document.createElement('span');
        icon.textContent=icons[round][[answer,b,c].indexOf(x)];
        btn.prepend(icon);
      }
      if (x===answer) btn.addEventListener('click',()=>{
        if(!older) grow(round+1);
        else plant.textContent=stages[round+1]?.[0]||'🌻🌷🌻';
      });
    });
  }
  // Pick one of five distinct challenges per play-through.
  function drawRound(items) {
    if (!round) {
      deck=mix(items);
      if (year==='K' && game[0]==='animals') deck.sort((a,b)=>Number(b[2]==='Nest')-Number(a[2]==='Nest'));
    }
    return deck[round];
  }
  function check(label,run) {
    button(actions,label,run,'primary');
  }
  function pizza() {
    const parts=older ? [2,4,4,4,4][round] : 8;
    const needed=older ? [1,1,2,3,4][round] : 2+round;
    const fraction=['one half','one quarter','one half','three quarters','one whole pizza'][round];
    const food=['🍄','🍅','🫒','🫑','🍄'][round];
    ask(older?'Put toppings on '+fraction+'.':'Add '+needed+' toppings. Tap a slice to change it.');
    const pie=make(board,'div','','pie');
    for (let i=0;i<parts/2;i++) {
      const cut=make(pie,'i');
      cut.style.transform='rotate('+(i*360/parts)+'deg)';
    }
    const total=make(board,'div','0 of '+parts+' slices');
    total.setAttribute('role','status');
    let count=0;
    for(let i=0;i<parts;i++) {
      const angle=(i+.5)*Math.PI*2/parts;
      const b=button(pie,'+',()=>{
        const add=b.getAttribute('aria-pressed')!=='true';
        b.setAttribute('aria-pressed',add);
        b.textContent=add?food:'+';
        if(!older && add) {
          b.replaceChildren();
          piece(b,4+round%4,['Mushroom','Tomato','Olive','Pepper'][round%4]);
        }
        count+=add?1:-1;
        total.textContent=count+' of '+parts+' slices';
        hint('');
      });
      b.style.left=(50+33*Math.sin(angle))+'%';
      b.style.top=(50-33*Math.cos(angle))+'%';
      b.setAttribute('aria-label','Slice '+(i+1));
      b.setAttribute('aria-pressed','false');
    }
    check('Serve pizza',()=>{
      if(count===needed) win(older?needed+' out of '+parts+' makes '+fraction+'!':'Exactly '+needed+' toppings!');
      else hint((count<needed?'Add ':'Remove ')+Math.abs(needed-count)+' more.');
    });
  }
  function market() {
    const [pic,name]=drawRound([['🍎','apples'],['🍐','pears'],['🍌','bananas'],['🥕','carrots'],['🍋','lemons']]);
    if(!older) {
      const goal=2+round;
      ask('Put '+goal+' '+name+' in your basket.');
      const basket=make(board,'div','','shopping');
      piece(basket,15,'Shopping basket');
      const contents=make(basket,'div','','groceries '+name);
      const count=make(board,'output','','shopping-count');
      const shelf=line('choices');
      function fruit(parent) {
        if(name==='apples') return make(parent,'span',pic,'play-apple');
        return piece(parent,['pears','bananas','carrots','lemons'].indexOf(name),name.slice(0,-1));
      }
      function refresh() {
        const n=contents.childElementCount;
        count.textContent=n+' / '+goal;
        count.setAttribute('aria-label',n+' of '+goal+' '+name+' in the basket');
        undo.disabled=!n;
        add.disabled=n===goal+1;
        hint(n>goal?'One too many. Tap Undo.':'');
      }
      const add=button(shelf,'+ Add',()=>{fruit(contents);refresh();},'buy');
      add.setAttribute('aria-label','Add one '+name.slice(0,-1));
      fruit(add);
      const undo=button(actions,'Undo',()=>{contents.lastElementChild?.remove();refresh();});
      check('Check out',()=>{
        const diff=goal-contents.childElementCount;
        if(!diff) win('Exactly right! Your shopping is ready.');
        else hint(diff>0?'Add '+diff+' more.':'One too many. Tap Undo.');
      });
      refresh();
      return;
    }
    const price=[15,25,35,60,85][round];
    const unit='c';
    ask('Pay exactly '+price+' cents. Tap a coin to spend it.');
    make(board,'div',pic+' '+price+'c','goods');
    const till=make(board,'div','','receipt');
    const shelf=line('choices');
    const cart=[];
    function update() {
      const sum=cart.reduce((a,b)=>a+b,0);
      till.textContent='🧺 '+cart.map(n=>n+'c').join(' + ')+(sum?' = ':'')+sum+unit;
      hint('');
    }
    for(const value of [5,10,20,50]) {
      button(shelf,value+'c',()=>{
        if(cart.length>=18) return hint('Undo a few items first.');
        cart.push(value);
        update();
      },'coin');
    }
    update();
    button(actions,'Undo',()=>{cart.pop();update();});
    check('Check out',()=>{
      const diff=price-cart.reduce((a,b)=>a+b,0);
      if (!diff) win('Exactly right! Your shopping is ready.');
      else hint(diff>0?'Add '+diff+unit+' more.':'You have '+(-diff)+unit+' too much. Try Undo.');
    });
  }
  function clock() {
    if (!older) {
      const [pic,q,a]=drawRound([
        ['🌅','The sun is rising. What time of day is it?','Morning'],
        ['🌃','The sky is dark and stars are out. What time is it?','Night'],
        ['🏫','School ends at 3 pm. When is that?','Afternoon'],
        ['🥣','Pip eats breakfast at 7 am. When is that?','Morning'],
        ['🛝','We play at 2 pm after lunch. When is that?','Afternoon']
      ]);
      ask(q);big(pic);
      choose(a,['Morning','Afternoon','Night'],'Morning comes before noon. Afternoon follows noon.',a+' is right!','labels');
      return;
    }
    const h=drawRound(range(1,12)), half=round%2===1 || round===4;
    const time=(hour,minutes)=>hour+(minutes?':30':':00');
    const face=make(board,'div','','clock');
    face.setAttribute('aria-label','Long hand on '+(half?6:12)+', short hand '+(half?'halfway past ':'on ')+h);
    ask('What time does the clock show?');
    for(let i=1;i<=12;i++){
      const digit=make(face,'span',i);
      digit.style.left=(50+41*Math.sin(i*Math.PI/6))+'%';
      digit.style.top=(50-41*Math.cos(i*Math.PI/6))+'%';
    }
    make(face,'i','','short').style.transform='rotate('+(30*h+(half?15:0))+'deg)';
    make(face,'i','','long').style.transform='rotate('+(half?180:0)+'deg)';
    const answer=time(h,half);
    choose(answer,[time(h,!half),time(h%12+1,half)],'The long hand on 6 means half past. On 12 it means o’clock.',answer+' is correct.','labels');
  }
  function bee() {
    const [pic,word,index]=drawRound(older?[
      ['🐝','bee',1],['🌧️','rain',1],['🐑','sheep',1],['🦆','duck',2],['🐸','frog',1]
    ]:[['⚽','ball',0],['🐈','cat',0],['🐕','dog',0],['🐟','fish',0],['🌞','sun',0]]);
    const letter=word[index];
    ask(older?'Which letter is missing?':'Which letter starts the word?', 'The word is '+word+'. Which letter is missing?');
    big(pic);
    const label=make(board,'div',word.slice(0,index)+'_'+word.slice(index+1),'letters');
    button(actions,'Show word',()=>hint(word));
    choose(letter,[...'bcdfrshkpa'],'Say “'+word+'” slowly.','🐝 You spelled '+word+'!', '',3,(b,x)=>{
      if(x===letter)b.addEventListener('click',()=>label.textContent=word);
    });
  }
  function rhyme() {
    const [word,match,x,y]=drawRound(older?[
      ['light','kite','lake','cat'],['blue','shoe','black','boat'],['tree','key','toy','car'],['cake','snake','sock','cup'],['play','day','dog','pen']
    ]:[['cat','hat','sun','dog'],['bee','tree','fish','star'],['car','star','hat','sun'],['log','dog','fish','bee'],['dish','fish','dog','hat']]);
    const pics={hat:'🎩',sun:'☀️',dog:'🐕',tree:'🌳',fish:'🐟',star:'⭐',bee:'🐝'};
    ask('Which word rhymes with “'+word+'”?','Which word rhymes with '+word+'? '+[match,x,y].sort().join(', '));
    big('🐸');
    choose(match,[x,y],'Listen for the same ending sound as “'+word+'”.',word+' and '+match+' rhyme!','labels',3,(b,v)=>{
      if(!older)b.textContent=pics[v]+' '+v;
    });
  }
  function treasure() {
    const [clue,a,b,c]=drawRound(older?[
      ['I ___ a red kite.','see','run','blue'],['We went ___ the park.','to','is','big'],
      ['The dog ___ asleep.','is','go','my'],['She ___ a pet duck.','has','are','the'],['They ___ at school.','are','my','a']
    ]:[['🔑','key','sun','dog'],['🗺️','map','cap','fox'],['⛵','boat','cat','hat'],['🐚','shell','ball','fish'],['🌴','tree','cup','hen']]);
    ask(older?'Find the word that completes the message.':'Find the word that matches the picture.',
      older?'Which word fits? '+clue.replace('___','blank'):'Which word means '+a+'?');
    const treasure=make(board,'div',clue,older?'goods':'big');
    choose(a,[b,c],older?'Read the sentence with each word.':'Listen for a word starting with '+a[0]+'.','You found the treasure! 💎','labels',3,(btn,v)=>{
      if(v===a)btn.addEventListener('click',()=>treasure.textContent=older?clue.replace('___',a):'💎');
    });
  }
  function orderTiles(items,labels,success) {
    const answer=line('assembly');
    const tray=line('choices labels');
    let pos=0;
    const shuffled=mix(items);
    if(shuffled.join()===items.join())shuffled.reverse();
    shuffled.forEach(item=>{
      const b=button(tray,item,()=>{
        if(item!==items[pos]) return hint('Try “'+(labels?.[pos]||items[pos])+'” next.');
        b.disabled=true;
        b.style.opacity='.35';
        make(answer,'span',item);
        tone([380+pos*70]);
        hint('');
        if(++pos===items.length)win(success);
      });
      if(labels)b.setAttribute('aria-label',labels[items.indexOf(item)]);
    });
  }
  function sentence() {
    const [pic,text]=drawRound(older?[
      ['🐇','The little rabbit eats carrots.'],['🦜','A green parrot can fly.'],['🚲','I ride my red bike.'],['🐳','The big whale swims fast.'],['☔','We need an umbrella today.']
    ]:[['🐈','The cat sleeps.'],['🐦','A bird sings.'],['🚂','Trains go fast.'],['🐠','Fish can swim.'],['🌙','The moon shines.']]);
    ask('Tap the words in order to build the sentence.','Build this sentence. '+text);
    make(board,'div',pic,'goods');
    orderTiles(text.split(' '),null,'🚂 '+text);
  }
  function story() {
    if(!older){
      const [pics,labels]=drawRound([
        [['🥚','🐣','🐔'],['Egg','Hatching chick','Grown hen']],
        [['🌱','🌳','🍎'],['Seedling','Tree','Apple']],
        [['🌱','🌷','💐'],['Sprout','Flower','Bouquet']],
        [['☀️','🌇','🌙'],['Day','Sunset','Night']],
        [['🌧️','🌈','☀️'],['Rain','Rainbow','Sunshine']]
      ]);
      const tale='First '+labels[0].toLowerCase()+', then '+labels[1].toLowerCase()+', finally '+labels[2].toLowerCase()+'.';
      ask('Retell the story by tapping the pictures.',tale);
      make(board,'div',tale,'story');
      orderTiles(pics,labels,'You put the story in order!');
      return;
    }
    const [text,q,a,b,c,clue]=drawRound([
      ['Mia took her umbrella. On the way home she jumped in puddles.','What was the weather like?','Rainy','Snowy','Dry','Look for puddles.'],
      ['Sam put a bowl of milk on the floor. A kitten lapped it up.','Who drank the milk?','The kitten','Sam','A puppy','Find who lapped it up.'],
      ['Ava made a sandwich. She packed it in her bag and walked to school.','What did Ava do first?','Made lunch','Packed her bag','Walked','Read the first sentence.'],
      ['Noah yawned and rubbed his eyes. He curled up under a blanket.','How did Noah feel?','Tired','Hungry','Excited','Think about why we yawn.'],
      ['Pip buried a nut beside the gate. Later he dug it up.','Where did Pip dig?','By the gate','In a pond','On a hill','Find where he buried the nut.']
    ]);
    ask(q,text+' '+q);
    make(board,'div',text,'story');
    choose(a,[b,c],clue,'You found the clue!','labels');
  }
  function maze() {
    const map=drawRound(older?[
      ['S.#.H','#.#.#','..K..','.###.','.....'],
      ['H...#','###..','K.#.#','..#..','#...S'],
      ['..K..','.#.#.','S#.#H','.#.#.','.....'],
      ['S...#','##.#H','...#.','.###.','K....'],
      ['K#..S','.#.##','...#.','.#...','...#H']
    ]:[
      ['S..','#..','.#H'],['H#.','...','.#S'],['..H','.#.','S..'],['.S#','#..','H..'],['..S','.#.','H#.']
    ]);
    const size=map.length, tiles=map.join('');
    const grid=line('grid maze');
    grid.style.setProperty('--cols',size);
    const cells=[...tiles].map(t=>make(grid,'span',t==='#'?'🌳':t==='H'?'🏡':t==='K'?'🔑':''));
    let pos=tiles.indexOf('S'), key=!older;
    cells[pos].textContent='🐇';
    ask(older?'Collect the key, then hop home.':'Help the rabbit hop home. Avoid the trees.');
    const pad=line('choices');
    ['↑','→','↓','←'].forEach((arrow,i)=>{
      button(pad,arrow,()=>{
        const next=pos+[-size,1,size,-1][i];
        if(!tiles[next] || Math.abs(next%size-pos%size)>1 || tiles[next]==='#') return hint('That way is blocked. Try another arrow.');
        if(tiles[next]==='H' && !key)return hint('Find the key first.');
        cells[pos].textContent='';
        if(!older) cells[pos].classList.add('visited');
        pos=next;
        if(!older) cells[pos].classList.remove('visited');
        cells[pos].textContent='🐇';
        if(!older && tiles[pos]==='H') cells[pos].classList.add('arrived');
        if(tiles[pos]==='H')return win('Home at last!');
        if(tiles[pos]==='K')key=true;
        hint(older && key?'🔑 You have the key!':'');
        tone([450]);
      }).setAttribute('aria-label',['Up','Right','Down','Left'][i]);
    });
  }
  function spot() {
    const size=older?4:3, count=size*2;
    const pics=mix(['🍎','🍐','🍋','🍇','🍓','🍉','🍒','🥝','🍍','🍊']);
    const changes=mix(range(0,count-1)).slice(0,older?2:1);
    const top=line('grid compare'), bottom=line('grid compare');
    top.style.setProperty('--cols',size);
    bottom.style.setProperty('--cols',size);
    ask('Tap '+(older?'both changed fruits':'the changed fruit')+' in the bottom box.');
    let left=changes.length;
    for(let i=0;i<count;i++){
      make(top,'span',pics[i]);
      const j=changes.indexOf(i);
      button(bottom,j<0?pics[i]:pics[count+j],b=>{
        if(j<0)return hint('That fruit is the same. Look at the next pair.');
        b.className='hit';
        if(!older) top.children[i].classList.add('paired');
        b.disabled=true;
        if(--left===0)win('You spotted every change!');
        else hint('One more to find!');
      });
    }
  }
  function bridge() {
    const goal=older?[5,7,8,9,10][round]:3+round;
    const pieces=older?[[2,3,4],[2,3,4],[2,3,5],[3,4,5],[2,3,5]][round]:Array(goal).fill(1);
    ask(older?'Build a bridge exactly '+goal+' blocks long. Use each piece once.':'Fill all '+goal+' spaces so the car can cross.');
    const river=line('river');
    const car=make(river,'span',older?'🚗':'');
    let vehicle;
    if(!older) {
      vehicle=piece(car,13,'Car');
      river.classList.add('crossing');
    }
    const slots=range(1,goal).map(()=>make(river,'span',''));
    make(river,'span','🏁');
    const controls=line('choices');
    let used=0;
    const history=[];
    function paint(){
      slots.forEach((s,i)=>s.className=i<used?'built':'');
      hint(used+' of '+goal+' blocks');
    }
    mix(pieces).forEach(n=>button(controls,older?'+'+n:'🧱',b=>{
      if(n+used>goal)return hint('Too long! Undo a piece and try a different length.');
      b.disabled=true;
      b.style.opacity='.35';
      history.push([n,b]);
      used+=n;
      paint();
      if (used===goal) {
        if(older) {
          car.textContent='🏁';
          river.lastChild.textContent='🚗';
        } else {
          const destination=river.lastElementChild;
          const distance=car.getBoundingClientRect().left-destination.getBoundingClientRect().left;
          destination.replaceChildren(vehicle);
          if(!matchMedia('(prefers-reduced-motion: reduce)').matches && vehicle.animate)
            vehicle.animate([{transform:'translateX('+distance+'px)'},{transform:'translateX(0)'}],
              {duration:950,easing:'ease-in-out'});
        }
        win('Across safely! '+history.map(p=>p[0]).join(' + ')+' = '+goal);
      } else tone([400+30*used]);
    }));
    button(actions,'Undo',()=>{
      if(!history.length)return;
      const [n,b]=history.pop();
      b.disabled=false;b.style.opacity='1';
      used-=n;paint();
    });
    paint();
  }
  // Each fact card includes an explanation for successful and unsuccessful attempts.
  function explore(cards, ordered=false) {
    const [pic,q,a,b,c,fact]=ordered?cards[round]:drawRound(cards);
    ask(q,q+' '+[a,b,c].sort().join('. ')+'.');
    const picture=big(pic);
    choose(a,[b,c],fact,fact,'labels',3,(btn,value)=>{
      if(older || value!==a) return;
      btn.addEventListener('click',()=>{
        switch(game[0]) {
          case 'recycle':
            picture.classList.add('sorted');
            make(picture,'strong',a);
            break;
          case 'weather':
            picture.textContent=({Raincoat:'🧥',Gloves:'🧤','Wide hat':'👒',Wind:'🪁',Gumboots:'👢'})[a];
            break;
          case 'butterfly':
            picture.replaceChildren();
            if(a==='Chrysalis') piece(picture,12,a);
            else if(a==='Egg') make(picture,'span','','leaf-egg').textContent='🍃';
            else picture.textContent=({Caterpillar:'🐛',Leaves:'🐛🍃',Butterfly:'🦋'})[a];
            break;
          case 'space':
            picture.classList.add('discovered');
            if(a==='Moon') picture.textContent='🌍 🌙';
            if(a==='Telescope') picture.textContent='🔭 🪐';
            break;
        }
      });
    });
  }
  function animals() {
    explore(older?[
      ['🐨','Where would a koala find its favourite leaves?','Eucalypt forest','Open ocean','Ice shelf','Koalas eat leaves from certain eucalypt trees.'],
      ['🐪','Which habitat suits a camel that can go days without drinking?','Dry desert','Coral reef','Icy sea','Water can be scarce in a desert.'],
      ['🐸','Where could a frog lay eggs that hatch into swimming tadpoles?','Freshwater pond','Dry sand','Hot pavement','Tadpoles need water to swim in.'],
      ['🐠','Where could a clownfish shelter among sea anemones?','Coral reef','Grassland','Snowfield','Clownfish live with sea anemones on reefs.'],
      ['🐻‍❄️','Where can a polar bear hunt seals on sea ice?','Arctic','Rainforest','Desert','Polar bears live in the far north.']
    ]:[
      ['🐝','Where does a honey bee live with other bees?','Hive','Kennel','Burrow','Honey bees live together in a hive.'],
      ['🐟','Where can a fish swim?','Water','Tree','Sand','Fish use their fins to swim in water.'],
      ['🐦','Where might a bird keep its eggs?','Nest','Web','Hive','Many birds build nests for their eggs.'],
      ['🐇','Where can a rabbit hide underground?','Burrow','Pond','Tree','A burrow is a tunnel in the ground.'],
      ['🕷️','What does a spider spin to catch flies?','Web','Nest','Shell','Many spiders spin sticky webs.']
    ]);
  }
  function weather() {
    explore(older?[
      ['🏖️','Which season is January in Sydney?','Summer','Winter','Spring','December, January and February are summer in Sydney.'],
      ['🍂','Which season follows summer in Sydney?','Autumn','Spring','Winter','Autumn runs from March to May.'],
      ['🧣','It is July in Sydney. Which season is it?','Winter','Summer','Autumn','June, July and August are winter months.'],
      ['🌷','Which season begins in September in Sydney?','Spring','Autumn','Summer','Spring comes after winter.'],
      ['📅','Which season comes between spring and autumn in Sydney?','Summer','Winter','Spring','Summer follows spring and comes before autumn.']
    ]:[
      ['🌧️','What will keep you dry in the rain?','Raincoat','Socks','Sandals','A raincoat keeps rain off your clothes.'],
      ['❄️','What keeps your hands warm in snow?','Gloves','Boots','Hat','Gloves cover your hands.'],
      ['☀️','What shades your face on a sunny day?','Wide hat','Mittens','Scarf','A wide brim gives your face shade.'],
      ['💨','What can make a kite fly?','Wind','Fog','Snow','Moving air helps lift a kite.'],
      ['🌧️','What keeps your feet dry in puddles?','Gumboots','Shorts','Cap','Gumboots keep out water.']
    ]);
  }
  function recycle() {
    explore(older?[
      ['🍌','What can a banana peel become in a compost heap?','Compost','Glass','Metal','Food scraps can break down into compost.'],
      ['🛍️','How can you reuse a strong shopping bag?','Take it shopping','Throw it out','Cut it up','Use the bag again on your next trip.'],
      ['📄','What saves paper when only one side is used?','Draw on the back','Bin it','Tear it up','Use both sides before recycling paper.'],
      ['🥫','What material can be recovered from a steel food can?','Metal','Paper','Glass','Steel is a metal that can be recycled.'],
      ['🧸','How can a clean toy you have outgrown be reused?','Pass it on','Bury it','Break it','Another child can play with it.']
    ]:[
      ['📰','What is a newspaper made of?','Paper','Metal','Glass','Newspapers are printed on paper.'],
      ['🥫','What is a steel can made of?','Metal','Paper','Fruit','Steel is a metal.'],
      ['🍎','Which group does an apple core belong to?','Food scraps','Glass','Metal','An apple core is leftover food.'],
      ['📦','What is a cardboard box made of?','Paper fibres','Glass','Metal','Cardboard is made from paper fibres.'],
      ['🍂','Where does a fallen leaf belong?','Garden scraps','Glass','Plastic','Leaves can become compost.']
    ]);
  }
  function space() {
    explore(older?[
      ['🪐','Which planet is famous for its bright rings?','Saturn','Mars','Earth','Saturn has wide rings made mostly of ice.'],
      ['🔴','Which planet is called the Red Planet?','Mars','Venus','Neptune','Rust in the dust gives Mars its red colour.'],
      ['🌍','What does Earth orbit?','Sun','Moon','Mars','Earth travels around the Sun once a year.'],
      ['🌙','Why can we see the Moon shine?','It reflects sunlight','It is a star','It burns wood','Sunlight bounces off the Moon.'],
      ['🌀','Which is the largest planet in our solar system?','Jupiter','Earth','Mars','Jupiter is the biggest of the eight planets.']
    ]:[
      ['🌍','Which planet do we live on?','Earth','Mars','Saturn','Earth is our home planet.'],
      ['☀️','What gives us daylight?','Sun','Moon','Cloud','The Sun gives Earth light and warmth.'],
      ['🌙','What goes around Earth and can look like a crescent?','Moon','Cloud','Star','The Moon travels around Earth.'],
      ['🚀','Which vehicle can fly into space?','Rocket','Car','Boat','A rocket can travel into space.'],
      ['🔭','What helps us see faraway planets?','Telescope','Clock','Radio','A telescope makes faraway objects look closer.']
    ]);
  }
  function butterfly() {
    explore(older?[
      ['🍃','Why do many butterflies lay eggs on particular plants?','Food for young','To grow roots','To make rain','Hatching caterpillars can eat the leaves.'],
      ['🐛','What is the name for a young butterfly in its feeding stage?','Larva','Adult','Egg','A caterpillar is a butterfly larva.'],
      ['🌿','What is a butterfly’s pupa called?','Chrysalis','Nest','Hive','Inside a chrysalis the caterpillar changes.'],
      ['🦋','Which stage has wings?','Adult','Larva','Egg','Adult butterflies use wings to fly.'],
      ['🔄','Which order is correct after the egg hatches?','Larva → pupa → adult','Adult → larva → pupa','Pupa → larva → adult','A caterpillar becomes a pupa before it becomes an adult.']
    ]:[
      ['🍃','A butterfly lays something tiny on a leaf. What is it?','Egg','Stone','Seed','A butterfly starts life as an egg.'],
      ['🐛','What hatches from the egg?','Caterpillar','Bird','Fish','A tiny caterpillar crawls out.'],
      ['🌿','What do many caterpillars eat as they grow?','Leaves','Stones','Sand','Many caterpillars munch on leaves.'],
      ['🐛','What does a caterpillar become before it grows into a butterfly?','Chrysalis','Egg','Flower','It changes inside a chrysalis.'],
      ['🦋','What comes out of the chrysalis?','Butterfly','Seed','Tadpole','An adult butterfly emerges and spreads its wings.']
    ],true);
  }
  // Offer a saved checkpoint without interrupting a round already in progress.
  window.addEventListener('acorn-checkpoint',({detail})=>{
    if(detail.key!==game[0] || detail.year!==year || round || won)return;
    detail.offer($('question'),completed=>{
      if(round || won)return;
      round=completed;
      start();
    });
  });
  start();
})();
