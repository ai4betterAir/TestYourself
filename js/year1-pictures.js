// Year 1 picture lessons. Query parameters only select a local lesson.
(() => {
  const hub = !document.getElementById('lesson');
  const params = new URLSearchParams(location.search);
  const subject = hub ? document.body.dataset.subject : params.get('subject');
  const hero = document.querySelector(hub ? '.maths-hero' : '.early-hero');
  if (!hero) return;

  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const objects = ['apple', 'flower', 'star', 'ball', 'fish', 'unit'];
  const art = (name, i = 0, effect = '') =>
    `<img class="yp-object ${effect}" style="--i:${i}" alt="" src="assets/${objects.includes(name) ? 'k-maths/art' : 'k-art'}/${name}.webp">`;
  const scene = (bg, alt, content, type = '') => ({ bg, alt, content, type });
  const meadow = (alt, content, bg = 'orchard') => scene(bg, alt, content, 'yp-outdoors');
  const group = (name, n, gone = 0) =>
    `<div class="yp-group">${repeat(n, i => art(name, i, i >= n - gone ? 'yp-away' : ''))}</div>`;
  const frame = (count, start) => `<div class="yp-stack"><div class="yp-frame">
    ${repeat(10, i => `<span>${i < count ? art('apple', i + start) : ''}</span>`)}
    </div><b>${count === 10 ? '1 ten' : count + ' ones'}</b></div>`;
  const tens = (n, ones) => scene('orchard', n + ' full groups of ten apples' + (ones ? ' and ' + ones + ' extra apples' : ''),
    repeat(n, i => frame(10, i * 10)) + (ones ? frame(ones, n * 10) : ''), 'yp-tens');
  const shapes = (sequence) => scene('desk', sequence.join(', ').replace('?', 'blank'),
    sequence.map((shape, i) => `<span style="--i:${i}" class="yp-shape yp-${shape === '?' ? 'missing' : shape}">${shape === '?' ? '?' : ''}</span>`).join(''), 'yp-row');
  const ribbons = (top, bottom) => scene('desk', `A red ribbon ${top} blocks long and a blue ribbon ${bottom} blocks long, with matching starting points`,
    [top, bottom].map(n => `<div class="yp-length"><div style="width:${n * 20}%"></div>${repeat(n, i => art('unit', i))}</div>`).join(''), 'yp-ribbons');
  const coins = (...values) => scene('desk', values.map(v => v + ' cents').join(', '),
    values.map((v, i) => `<span class="yp-coin yp-c${v}" style="--i:${i}">${v}c</span>`).join(''), 'yp-row');
  const clock = (h, half = false) => {
    const angle = (h + (half ? .5 : 0)) * 30;
    return scene('desk', `Long hand at ${half ? 6 : 12}, short hand ${half ? 'halfway from ' + h + ' to ' + (h + 1) : 'at ' + h}`,
      `<svg viewBox="-105 -105 210 210" aria-hidden="true">
        <circle r="99" fill="white" stroke="#08796c" stroke-width="9"/>
        ${repeat(12, i => `<text text-anchor="middle" x="${77 * Math.sin(i*Math.PI/6)}" y="${6-77 * Math.cos(i*Math.PI/6)}">${i||12}</text>`)}
        <g stroke-linecap="round"><path stroke="#c5411c" stroke-width="9" d="M0 0V-45" transform="rotate(${angle})"/>
        <path stroke="#104176" stroke-width="6" d="M0 0V-63" transform="rotate(${half ? 180 : 0})"/></g>
        <circle r="6" fill="#102950"/></svg>`, 'yp-clock');
  };
  const chart = (cats, dogs) => scene('desk', `${cats} cat pictures and ${dogs} dog pictures`,
    [['cat', cats], ['dog', dogs]].map(([pet,n]) =>
      `<div><b>${pet === 'cat' ? 'Cats' : 'Dogs'}</b>${repeat(5, i => `<span>${i < n ? art(pet,i) : ''}</span>`)}</div>`).join(''), 'yp-chart');
  const pond = (n, more = 0) => meadow(`${n} ducks` + (more ? ` and ${more} more joining them` : '') + ' at the pond',
    repeat(n + more, i => art('duck',i,i >= n ? 'yp-join' : '')), 'pond');
  const step = (picture, model, line, voice) => ({ picture, model, line, voice });
  const quiz = (picture, line, choices, answer, hint, why) => ({ picture, line, choices, answer, hint, why });
  const maths = [
    [
      step(tens(1,0), '10', 'Tap the box to count. Two rows of five make one ten.'),
      step(tens(2,0), '10 + 10 = 20', 'Count the full boxes. Ten, twenty.', 'Ten plus ten is twenty. We have two tens.'),
      step(tens(2,3), '20 + 3 = 23', 'Count on from 20. Say 21, 22, 23.', 'Twenty plus three is twenty-three. Count on from twenty. Twenty-one, twenty-two, twenty-three.'),
      quiz(tens(1,4), 'How many apples are here?', ['41','14','10'], '14', 'Start at ten. Count the extra apples.', 'One ten and four ones make 14.')
    ],
    [
      step(scene('orchard','Three apples',group('apple',3)), '3 apples', 'Point to each apple. Count with me.'),
      step(scene('orchard','Three apples and two more apples',group('apple',3)+'<strong>+</strong>'+group('apple',2)), '3 + 2', 'Two more apples join the group.', 'Three plus two. Two more apples join the group.'),
      step(scene('orchard','Five apples together',group('apple',5)), '3 + 2 = 5', 'Start at three. Count on. Four, five!', 'Three plus two makes five. Start at three. Four, five!'),
      quiz(scene('orchard','Four apples and two more',group('apple',4)+'<strong>+</strong>'+group('apple',2)), 'What is four plus two?', ['5','7','6'], '6', 'Start at four. Count two more.', 'Four, five, six! There are six apples.')
    ],
    [
      step(scene('desk','Six balls',group('ball',6)), '6 balls', 'Six balls are on the table.'),
      step(scene('desk','Two of six balls roll away',group('ball',6,2)), '6 − 2', 'Two roll away. Count the balls still here.', 'Six take away two. Two roll away. Count the balls still here.'),
      step(scene('desk','Four balls left',group('ball',4)), '6 − 2 = 4', 'Count back from six. Five, four.', 'Six take away two leaves four. Count back from six. Five, four.'),
      quiz(scene('desk','Five balls with two rolling away',group('ball',5,2)), 'Two of five balls roll away. How many are left?', ['3','2','4'], '3', 'Count only the balls that stay.', 'Five take away two leaves three.')
    ],
    [
      step(shapes(['circle','square']), 'Circle, square', 'A circle is round. A square has four equal sides.'),
      step(shapes(['circle','square','circle','square']), 'Say it twice', 'Circle, square. Circle, square. The pair repeats.'),
      step(shapes(['circle','square','circle','square','circle']), 'Circle again!', 'After each square comes a circle.'),
      quiz(shapes(['square','circle','square','circle','?']), 'Which shape comes next?', ['Circle','Square'], 'Square', 'Say the first pair. Then start it again.', 'Square, circle. Square, circle. Square!')
    ],
    [
      step(ribbons(3,2), 'Line them up', 'Start both ribbons at the same line.'),
      step(ribbons(5,3), '5 blocks', 'Count the blocks under the red ribbon. Leave no gaps.'),
      step(ribbons(5,3), '5 is more than 3', 'The red ribbon reaches further. It is longer.'),
      quiz(ribbons(2,4), 'Which ribbon is longer?', ['Red','Blue'], 'Blue', 'Start at the line. Which reaches further?', 'Blue is four blocks long. Red is only two.')
    ],
    [
      step(coins(5), '5 cents', 'Look for the number on the coin.'),
      step(coins(5,5), '5 + 5 = 10', 'Count by fives. Five cents, ten cents.', 'Five plus five makes ten. Count by fives. Five cents, ten cents.'),
      step(coins(10,5), '15 cents', 'Start at ten cents. Add five more cents.'),
      quiz(coins(5,5,5), 'How much money is here?', ['10 cents','20 cents','15 cents'], '15 cents', 'Count each coin in fives.', 'Five, ten, fifteen cents!')
    ],
    [
      step(clock(3), '3 o’clock', 'The long hand points to 12. The short hand points to 3.'),
      step(clock(4), '4 o’clock', 'The short hand has moved to 4. A whole hour has passed.'),
      step(clock(4,true), 'Half past 4', 'The long hand points to 6. The short hand is halfway to 5.'),
      quiz(clock(2,true), 'What time is it?', ['Half past 2','2 o’clock'], 'Half past 2', 'Look at the long hand. Is it at 12 or 6?', 'The long hand is at 6. The short hand has passed 2.')
    ],
    [
      step(chart(3,0), '3 votes', 'Each picture stands for one vote. Three children chose cats.'),
      step(chart(3,2), '2 more votes', 'Two children chose dogs. Put their votes in a new row.'),
      step(chart(3,2), '3 is more than 2', 'Match each dog to a cat above it. One cat has no match.'),
      quiz(chart(2,4), 'Which pet got more votes?', ['Cats','Dogs'], 'Dogs', 'Count the pictures in each row.', 'Dogs got four votes. Cats got two.')
    ],
    [
      step(pond(3), '3 ducks', 'Three ducks swim in a pond.'),
      step(pond(3,2), '2 more ducks', 'Two friends swim over. Do we have more ducks or fewer?'),
      step(pond(5), '3 + 2 = 5', 'They joined us, so we add. Now there are five.', 'Three plus two is five. They joined us, so we add.'),
      quiz(pond(4,2), 'Four ducks swim. Two more join in. How many now?', ['6','4','2'], '6', 'Count the first four, then the two friends.', 'Four and two more make six ducks.')
    ]
  ];

  const rabbit = (jump = false) => meadow(jump ? 'A rabbit hopping' : 'A white rabbit', art('rabbit',0,jump ? 'yp-hop' : ''));
  const frog = (jump = false) => meadow(jump ? 'A frog jumping' : 'A frog by a pond', art('frog',0,jump ? 'yp-hop' : ''), 'pond');
  const cat = (ball = false) => meadow(ball ? 'A cat beside a ball' : 'A cat by a window', ball ? art('ball',0,'yp-roll') : '', 'nook');
  const bird = (fly = false) => meadow(fly ? 'A blue bird flying up' : 'A blue bird at its nest', art('bird',0,fly ? 'yp-fly' : ''), 'nest');
  const pet = name => scene('desk', 'A ' + name, art(name), 'yp-pet');
  const english = [
    [
      step(rabbit(), 'The rabbit', 'Who can you see? Tap a word to hear it.'),
      step(rabbit(true), 'hops', 'What does the rabbit do? Say the action.'),
      step(rabbit(true), 'The rabbit hops.', 'Now we know who and what they do. Read it with me.'),
      quiz(rabbit(true), 'Which one tells the whole idea?', ['The rabbit','The rabbit hops.'], 'The rabbit hops.', 'Look for the word that tells what the rabbit does.', 'The rabbit hops. That is a whole sentence!')
    ],
    [
      step(frog(), 'frog', 'A noun names something. Frog names this animal.'),
      step(frog(true), 'jumps', 'A verb can tell us what happens. Watch the frog jump.'),
      step(frog(true), 'The frog jumps.', 'Frog names the animal. Jumps tells what it does.'),
      quiz(rabbit(true), 'The rabbit hops. Which word shows the action?', ['hops','rabbit'], 'hops', 'Which word tells what the rabbit does?', 'Hops is the action word.')
    ],
    [
      step(pet('cat'), 'cat', 'Say cat slowly. Listen for three sounds.'),
      step(pet('cat'), 'c a t', 'Tap each letter to hear its sound. Then blend the sounds.', 'Tap each letter to hear its sound. Then blend the sounds. Cat.'),
      step(pet('bat'), 'b a t', 'Swap the first letter. Cat becomes bat.', 'Swap the first letter. Cat becomes bat.'),
      quiz(pet('cat'), 'Which word says cat?', ['bat','cut','cat'], 'cat', 'Look for c at the start and a in the middle.', 'C, A, T spells cat.')
    ],
    [
      step(cat(), 'I see a cat.', 'Look at the picture. Say what you see.'),
      step(cat(), 'I see a cat.', 'Write your idea. Start with a capital. End with a full stop.'),
      step(cat(true), 'A ball rolls by.', 'Something new happens. Add one more sentence.'),
      quiz(cat(true), 'Which sentence could come next in our cat story?', ['The cat taps the ball.','I pack my bag.'], 'The cat taps the ball.', 'Keep the cat and the ball in your story.', 'Now read your story from the start.')
    ],
    [
      step(pet('dog'), 'dog', 'Listen to the start of dog.'),
      step(pet('duck'), 'duck', 'Duck starts with the same sound as dog.'),
      step(scene('desk','A dog and a duck',art('dog')+art('duck',1),'yp-pet'), 'dog duck', 'Both start with d. Tap the words and say them slowly.', 'Dog. Duck. Both start with the same sound. Tap the words and say them slowly.'),
      quiz(scene('desk','A duck and a cat',art('duck')+art('cat',1),'yp-pet'), 'Which word starts like dog?', ['cat','duck'], 'duck', 'Say dog. Now say duck and cat.', 'Dog and duck both begin with d.')
    ],
    [
      step(bird(), 'A bird sits.', 'Start with a capital letter. A full stop ends this telling sentence.'),
      step(bird(true), 'Can it fly?', 'This asks something. End it with a question mark.'),
      step(bird(true), 'It can fly.', 'This tells us the answer. Use a full stop.'),
      quiz(bird(), 'Can you see the bird? Which mark ends a question?', ['?','.'], '?', 'Find the mark with a curve and a dot.', 'A question ends with a question mark.')
    ]
  ];

  const bee = (n = 1) => meadow(n === 1 ? 'One bee near a pink flower' : 'Two bees near a pink flower',
    art('flower') + repeat(n,i => art('bee',i,'yp-buzz')));
  const dog = (ball = false) => meadow(ball ? 'A dog and a ball by a kennel' : 'A dog by a kennel',
    art('dog') + (ball ? art('ball',0,'yp-roll') : ''), 'kennel');
  const reading = [
    [
      step(dog(), 'This is Pip.', 'Read with me. Point to Pip.'),
      step(dog(true), 'Pip sees a ball.', 'Point to the word ball. Tap it to hear it.'),
      step(dog(true), 'The ball rolls.', 'What happened to the ball? Show me with your hand.'),
      quiz(dog(true), 'What did Pip see?', ['A ball','A hat'], 'A ball', 'Read it again. Pip sees a ball.', 'Pip saw a ball. You found the clue!')
    ],
    [
      step(bee(), 'A bee visits a flower.', 'Who is this about?'),
      step(bee(2), 'More bees come.', 'What animal do we keep reading about?'),
      step(bee(2), 'Bees sip nectar.', 'Nectar is sweet juice in a flower.'),
      quiz(bee(2), 'What is the whole story about?', ['Birds in a nest','Bees at a flower'], 'Bees at a flower', 'Think about what you saw on every page.', 'The bees visit a flower for nectar.')
    ],
    [
      step(rabbit(), 'Meet Dot.', 'Dot is a rabbit. She is in our story.'),
      step(bird(), 'Meet Blue.', 'Blue is a bird. He is in the story too.'),
      step(meadow('A bird and a rabbit',art('bird')+art('rabbit',1)), 'Dot and Blue play.', 'The people or animals in a story are its characters.'),
      quiz(bird(), 'Who is the bird in our story?', ['Dot','Blue'], 'Blue', 'Dot is the rabbit. Who is her friend?', 'Blue is the bird. Dot is the rabbit.')
    ],
    [
      step(bird(), 'First, a bird sits.', 'First tells us how the story starts.'),
      step(bird(true), 'Next, it flies up.', 'Next tells us what happens after that.'),
      step(bird(), 'Last, it comes back.', 'Last tells us how the story ends.'),
      quiz(bird(), 'What did the bird do last?', ['It came back.','It flew up.'], 'It came back.', 'Think about the end of the story.', 'The bird came back to the nest.')
    ],
    [
      step(pond(2), 'Two ducks swim.', 'Let’s find out how many ducks there are.'),
      step(pond(2), 'Two ducks swim.', 'Find the word that tells how many. Tap it to hear it.'),
      step(pond(2), 'Two', 'The first word gives us the answer.'),
      quiz(pond(3), 'Three ducks swim. Which word tells how many?', ['swim','ducks','Three'], 'Three', 'Look at the first word.', 'Three tells us how many ducks swim.')
    ],
    [
      step(meadow('A small ant beside a large flower',art('ant',0,'yp-tiny')+art('flower')), 'A tiny ant runs.', 'What could tiny mean?'),
      step(meadow('A small ant next to a big apple',art('ant',0,'yp-tiny')+art('apple')), 'It is so small!', 'Small is a clue. The ant is much smaller than the apple.'),
      step(meadow('A small ant and a big elephant',art('ant',0,'yp-tiny')+art('elephant')), 'The ant is tiny.', 'Tiny means very small.'),
      quiz(meadow('A small ant and a big elephant',art('ant',0,'yp-tiny')+art('elephant')), 'Which animal is tiny?', ['The elephant','The ant'], 'The ant', 'Look for the very small animal.', 'The ant is tiny. The elephant is huge!')
    ]
  ];

  const index = hub ? 0 : Number(params.get('lesson'));
  const pages = { maths, english, reading }[subject]?.[index];
  if (!pages) return;
  const isMaths = subject === 'maths';
  const heading = hero.querySelector('h1');
  const crumbs = hero.querySelector(hub ? '.maths-crumb' : '.crumb');
  const action = hero.querySelector(hub ? '.maths-primary' : '.action');
  const destination = hub ? document.querySelector('.maths-topic[href*="lesson=0"]').href + '#activity' : '#activity';
  const section = document.createElement('section');
  section.className = 'yp-lesson';
  section.setAttribute('aria-label', 'Picture lesson');
  section.innerHTML = `
    <div class="yp-top"><div></div></div>
    <div class="yp-book">
      <div class="yp-scene"></div>
      <div class="yp-panel">
        <div class="yp-bar">
          <span class="yp-stage"></span>
          <button type="button" class="yp-listen">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>
            <span>Listen</span>
          </button>
        </div>
        <div class="yp-content" aria-live="polite" aria-atomic="true"></div>
        <div class="yp-options"></div>
        <div class="yp-feedback" role="status"></div>
        <div class="yp-audio-note" role="status"></div>
        <div class="yp-buttons">
          <button type="button" class="yp-back">← Back</button>
          <button type="button" class="yp-replay">Replay</button>
          <button type="button" class="yp-next">Next →</button>
          <a class="yp-finish" href="#activity">Try more →</a>
        </div>
      </div>
    </div>`;
  const find = selector => section.querySelector(selector);
  const top = find('.yp-top');
  top.firstChild.append(crumbs,heading);
  if (hub) {
    const topic = document.createElement('span');
    topic.textContent = ' · ' + (isMaths ? 'Tens and ones' : 'Sentences');
    heading.append(topic);
  }
  action.classList.add('yp-skip');
  top.append(action);
  const display = find('.yp-scene');
  const listen = find('.yp-listen');
  const next = find('.yp-next');
  const back = find('.yp-back');
  const finish = find('.yp-finish');
  finish.href = destination;
  const options = find('.yp-options');
  const note = find('.yp-feedback');
  const audioNote = find('.yp-audio-note');
  let position = 0;
  let spoken = '';
  let playId = 0;
  let audio;
  let autoRead = false;
  let context, counting, sourceNode;
  // The shared narration track stores individual numbers as timed segments.
  async function countAloud(number, id, done) {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    await context.resume();
    await import('./k-narration.js?v=9510feba3eac');
    const [file, offset, length] = window.kVoice['n' + number];
    counting ??= fetch('assets/k-maths/' + file + '.mp3')
      .then(response => response.arrayBuffer())
      .then(bytes => context.decodeAudioData(bytes))
      .catch(error => { counting = null; throw error; });
    const buffer = await counting;
    if (id !== playId) return;
    sourceNode = context.createBufferSource();
    sourceNode.buffer = buffer;
    sourceNode.connect(context.destination);
    sourceNode.onended = done;
    sourceNode.start(0, offset, length);
  }
  const synth = window.speechSynthesis;
  function stop() {
    playId++;
    sourceNode?.stop();
    sourceNode = null;
    audio?.pause();
    audio = null;
    if (listen.querySelector('span').textContent === 'Stop') synth?.cancel();
    listen.querySelector('span').textContent = 'Listen';
    section.querySelector('.yp-speaking')?.classList.remove('yp-speaking');
  }
  // Reuse Kindergarten recordings for isolated sounds, especially short a.
  // Never read a letter name in place of its sound.
  async function say(text, tile, sound = false) {
    stop();
    audioNote.textContent = '';
    const id = playId;
    const done = () => { if (id === playId) stop(); };
    const unavailable = () => {
      if (id !== playId) return;
      done();
      audioNote.textContent = 'Sound is unavailable. Read along with a grown-up.';
    };
    tile?.classList.add('yp-speaking');
    listen.querySelector('span').textContent = 'Stop';
    const word = text.toLowerCase().replace(/[.,?!]$/,'');
    const clip = { dog:['d','one'], duck:['d','two'], cat:['c','one'], rabbit:['r','one'], frog:['f','two'], ball:['b','one'] }[word];
    if (/^(?:[1-9]|10)$/.test(text)) {
      try {
        return await countAloud(text, id, done);
      } catch {
        if (id !== playId) return;
      }
    }
    if (text.startsWith('Well done! ')) {
      try {
        audio = new Audio('assets/shared-voice/739a6e75bfe175.mp3');
        audio.onended = () => { if (id === playId) say(text.slice(11)); };
        await audio.play();
        return;
      } catch {
        if (id !== playId) return;
      }
    }
    if (sound || clip) {
      try {
        let source = 'assets/k-english/a/short.mp3';
        if (word !== 'a') {
          const [letter,key] = sound ? [word,'sound'] : clip;
          const pack = await fetch('assets/k-english/letters/' + letter + '.json').then(r => r.json());
          if (id !== playId) return;
          source = 'data:audio/mpeg;base64,' + pack[key];
        }
        audio = new Audio(source);
        audio.onended = done;
        await audio.play();
        return;
      } catch {
        if (id !== playId) return;
        if (sound) return unavailable();
      }
    }
    if (!synth || !window.SpeechSynthesisUtterance) return unavailable();
    const msg = new SpeechSynthesisUtterance(text);
    const voices = synth.getVoices().filter(v => /^en[-_]/i.test(v.lang));
    const rank = v => (/natural|enhanced|premium|neural/i.test(v.name) ? 6 : 0) +
      (/en.AU/i.test(v.lang) ? 3 : /en.GB/i.test(v.lang) ? 2 : v.default ? 1 : 0);
    const voice = voices.sort((a,b) => rank(b) - rank(a))[0];
    if (voice) msg.voice = voice;
    msg.lang = voice?.lang || 'en-AU';
    msg.rate = .86;
    msg.onend = done;
    msg.onerror = unavailable;
    synth.speak(msg);
  }
  function draw() {
    const page = pages[position];
    const { bg, alt, content, type } = page.picture;
    display.style.backgroundImage = 'url("assets/k-games/' + bg + '.webp")';
    display.innerHTML = `<div role="img" aria-label="${alt}" class="yp-board ${type}">${content}</div>`;
    if (isMaths && index === 0 && position === 0) {
      const board = find('.yp-board');
      board.removeAttribute('role');
      board.removeAttribute('aria-label');
      const frame = find('.yp-frame');
      const apples = frame.querySelectorAll('span');
      const label = find('.yp-stack b');
      label.setAttribute('aria-live', 'polite');
      const counter = document.createElement('button');
      counter.type = 'button';
      counter.className = 'yp-count';
      counter.setAttribute('aria-label', 'Count the next apple');
      frame.replaceWith(counter);
      counter.append(frame);
      let n = 0;
      counter.onclick = () => {
        if (n === apples.length) {
          apples.forEach(cell => cell.classList.remove('yp-counted'));
          n = 0;
        }
        apples[n++].classList.add('yp-counted');
        label.textContent = n === 10 ? '10 apples = 1 ten' : n + (n === 1 ? ' apple' : ' apples');
        say(String(n));
      };
    }
  }
  function render() {
    stop();
    draw();
    const page = pages[position];
    const last = position === pages.length - 1;
    find('.yp-stage').textContent = (last ? 'Your turn' : 'Picture lesson') + ' · ' + (position + 1) + ' of ' + pages.length;
    const box = find('.yp-content');
    box.replaceChildren();
    options.replaceChildren();
    note.textContent = audioNote.textContent = '';
    back.hidden = position === 0;
    next.hidden = last;
    finish.hidden = true;
    const sound = subject === 'english' && index === 2 && (position === 1 || position === 2);
    if (page.model) {
      const model = document.createElement('div');
      model.className = 'yp-model';
      if (isMaths) model.textContent = page.model;
      else page.model.split(' ').forEach((word,i) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.textContent = word;
        tile.style.setProperty('--i',i);
        tile.onclick = () => {
          say(word, tile, sound);
          if (subject === 'reading' && index === 4 && position === 1) {
            note.textContent = word === 'Two' ? 'Yes! Two tells us how many.' : 'Try the first word.';
          }
        };
        model.append(tile);
      });
      box.append(model);
    }
    const prompt = document.createElement('p');
    prompt.textContent = page.line;
    box.append(prompt);
    spoken = page.voice || (page.model ? page.model.replace(/[.!?]$/, '') + '. ' : '') + page.line;
    if (last) {
      const names = page.choices.map(c => c === '?' ? 'question mark' : c === '.' ? 'full stop' : c);
      spoken += ' ' + names.join('. Or ') + '.';
      page.choices.forEach(choice => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = choice;
        if (choice === '?' || choice === '.') button.setAttribute('aria-label', choice === '?' ? 'Question mark' : 'Full stop');
        button.onclick = () => {
          const ok = choice === page.answer;
          button.classList.add(ok ? 'yp-right' : 'yp-retry');
          note.textContent = ok ? 'Well done! ' + page.why : 'Try again. ' + page.hint;
          if (ok) {
            for (const b of options.children) b.disabled = true;
            finish.hidden = false;
            finish.focus({preventScroll:true});
          }
          if (ok) spoken = note.textContent;
          if (autoRead) say(note.textContent);
          else stop();
        };
        options.append(button);
      });
    }
    if (autoRead) say(spoken);
  }
  listen.onclick = () => {
    autoRead = listen.querySelector('span').textContent === 'Listen';
    if (autoRead) say(spoken);
    else stop();
  };
  find('.yp-replay').onclick = () => {
    render();
  };
  function change(delta) {
    position += delta;
    render();
    if (next.hidden) options.firstChild.focus({preventScroll:true});
    if (back.hidden) next.focus({preventScroll:true});
    if (display.getBoundingClientRect().top < 0) display.scrollIntoView({block:'start'});
  }
  next.onclick = () => change(1);
  back.onclick = () => change(-1);
  section.addEventListener('click', e => { if (e.target.closest('a')) stop(); });
  document.addEventListener('focusin', e => {
    if (!section.contains(e.target)) stop();
  });
  window.addEventListener('pagehide', stop);
  render();
  // Preserve the original activity link and its maths modal listener.
  hero.replaceChildren(section);
  hero.classList.add('yp-host');
  if (!hub && isMaths) window.topicLayoutReady?.then(() => { action.textContent = 'More examples'; });
})();
