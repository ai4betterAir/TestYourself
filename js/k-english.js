// Kindergarten English. All authored text is local. URL input only selects known units.
(() => {
  const query = new URLSearchParams(location.search);
  const home = 'subject.html?year=K&subject=english';
  const book = 'subject.html?year=K&subject=reading';
  const main = document.querySelector('main');
  const topic = query.get('lesson');
  const reading = query.get('subject') === 'reading';
  const hub = !document.getElementById('lesson');
  if (!main || (!hub && !/^[0-5]$/.test(topic))) return;
  const units = [];
  const icons = {};
  const add = (id, title, group, steps, items, tag) => units.push({ id, title, group, steps, items, tag });
  const step = (label, model, copy, voice = copy) => ({ label, model, copy, voice });
  const task = (prompt, model, answers, why, voice = prompt) => ({ prompt, model, answers, why, voice });
  const shuffle = (a) => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const picture = (w) => '<span class="ke-picture" aria-hidden="true">' + (icons[w] || '') + '</span>' + w;
  const art = (w) => '<span class="ke-art" aria-hidden="true">' + icons[w] + '</span>';
  const letters = {
    a: ['🍎apple', '🐜ant', '🪓axe', 'Open your mouth for the short sound in apple.'],
    b: ['⚽ball', '🐻bear', '🚌bus', 'Press your lips together. Let them pop open with your voice on.'],
    c: [
      '🐱cat',
      '🚗car',
      '☕cup',
      'Listen to the quick sound at the back of your mouth in cat. It is the same first sound as kite.',
    ],
    d: ['🐶dog', '🦆duck', '🚪door', 'Tap your tongue just behind your top teeth. Use your voice.'],
    e: [
      '🥚egg',
      '🐘elephant',
      '✉️envelope',
      'Listen for the short sound in egg. Let your jaw drop a little.',
    ],
    f: ['🐟fish', '🐸frog', '🪶feather', 'Rest your top teeth on your lower lip. Let air flow out.'],
    g: ['🐐goat', '🍇grapes', '🎁gift', 'Start goat at the back of your mouth. Feel your voice switch on.'],
    h: ['🎩hat', '🏠house', '🐴horse', 'Breathe out gently as if you were warming your hands.'],
    i: ['🐛insect', '📥inbox', '🖋️ink', 'Listen for the short sound at the start of insect and ink.'],
    j: ['🫙jar', '🧃juice', '🪼jellyfish', 'Listen to the quick buzzing sound at the start of jar.'],
    k: [
      '🔑key',
      '🪁kite',
      '🐨koala',
      'A quick puff at the back of your mouth starts key. Cat starts that way too.',
    ],
    l: ['🍃leaf', '🦁lion', '🍋lemon', 'Lift the tip of your tongue just behind your top teeth.'],
    m: ['🌙moon', '🥛milk', '🐒monkey', 'Close your lips and hum. Feel the gentle buzz.'],
    n: ['👃nose', '🪺nest', '🌃night', 'Touch your tongue behind your top teeth and hum through your nose.'],
    o: [
      '🐙octopus',
      '🦦otter',
      '🍊orange',
      'Round your lips a little for the short sound at the start of octopus.',
    ],
    p: ['🐷pig', '🖊️pen', '🍐pear', 'Close your lips. Open them with a little puff of air.'],
    r: ['🐇rabbit', '🌈rainbow', '🚀rocket', 'Pull your tongue back a little as you begin rabbit.'],
    s: ['☀️sun', '🧦sock', '🐍snake', 'Let air hiss gently like a snake.'],
    t: [
      '🐯tiger',
      '🐢turtle',
      '🍅tomato',
      'Touch behind your top teeth with your tongue. Release a quick puff.',
    ],
    u: ['☂️umbrella', '⬆️up', '🔓unlock', 'Relax your mouth for the short sound at the start of up.'],
    v: [
      '🎻violin',
      '🚐van',
      '🌋volcano',
      'Touch your bottom lip with your top teeth. Feel a buzz as air moves out.',
    ],
    w: ['🐳whale', '🌊wave', '🍉watermelon', 'Round your lips. Open them as you start wave.'],
    x: [
      '📦box',
      '🦊fox',
      '6️⃣six',
      'Listen at the end this time. You hear two quick sounds together, as in the end of box.',
    ],
    y: ['🧶yarn', '🟡yellow', '🪀yo-yo', 'Start with a small smile and glide into the rest of yellow.'],
    z: ['🦓zebra', '🤐zip', '0️⃣zero', 'Make a gentle buzzing sound like a bee.'],
    q: [
      '👑queen',
      '❓question',
      '🛏️quilt',
      'Look for q with u. In queen they work together. Start like key and move straight into the start of wave.',
    ],
  };
  const groups = ['satp', 'inmd', 'gock', 'eurh', 'bflj', 'vwxzyq'];
  const blends = [
    [
      ['at', 'sat', 'tap', 'pat'],
      ['pat', 'tap', 'sat', 'at', 'pat'],
    ],
    [
      ['mat', 'pin', 'sit', 'pan'],
      ['sit', 'mat', 'pin', 'pan', 'sit'],
    ],
    [
      ['cat', 'dog', 'cot', 'pig'],
      ['dog', 'cot', 'pig', 'cat', 'dog'],
    ],
    [
      ['hen', 'run', 'red', 'cup'],
      ['cup', 'red', 'hen', 'run', 'cup'],
    ],
    [
      ['bat', 'fan', 'leg', 'jam'],
      ['fan', 'jam', 'leg', 'bat', 'fan'],
    ],
    [
      ['van', 'wet', 'box', 'zip'],
      ['box', 'van', 'zip', 'wet', 'box'],
    ],
  ];
  Object.assign(icons, {
    mat: '🟫',
    pin: '📌',
    cot: '🛏️',
    hen: '🐔',
    red: '🔴',
    bat: '🦇',
    fan: '🪭',
    leg: '🦵',
    jam: '🫙',
    wet: '💦',
    run: '🏃',
    tap: '🚰',
    sit: '🪑',
    pan: '🍳',
    pat: '👋',
    sat: '🪑',
    at: '📍',
  });
  const letterNames =
    'ay bee see dee ee eff gee aitch eye jay kay ell em en oh pee cue are ess tee you vee double-you ex why zed'.split(
      ' ',
    );
  const sayName = (c) => letterNames[c.charCodeAt(0) - 97];
  for (const [c, data] of Object.entries(letters)) {
    for (let i = 0; i < 3; i++) {
      const word = data[i].match(/[a-z-]+$/)[0];
      icons[word] = data[i].slice(0, -word.length);
      data[i] = word;
    }
  }
  const tile = (t) => '<span class="ke-tile">' + t + '</span>';
  const line = (w) => [...w].map(tile).join('');
  const mark = (w, c) =>
    c === 'x'
      ? w.slice(0, -1) + '<mark>x</mark>'
      : '<mark>' + w.slice(0, c === 'q' ? 2 : 1) + '</mark>' + w.slice(c === 'q' ? 2 : 1);
  const alphabet = groups.join('');
  for (const [index, chars] of groups.entries()) {
    const group = 'Set ' + (index + 1);
    for (const c of chars) {
      const [a, b, d, hint] = letters[c],
        cap = c.toUpperCase(),
        pair = cap + ' ' + c;
      const others = shuffle(
        [...chars].filter((x) => x !== c && !(c === 'c' && x === 'k') && !(c === 'k' && x === 'c')),
      ).slice(0, 2);
      const pos = c === 'x' ? 'ends' : 'starts';
      const sound = c === 'q' ? 'qu' : c;
      const repeat = 'Say ' + a + ', ' + b + ', ' + d + '. ' + hint;
      const pick = (target, i, j) => {
        const words = [target, ...others.map((x, k) => letters[x][k ? i : j])];
        return task(
          'Which word ' + pos + ' like ' + a + '?',
          art(a) + a,
          words.map(picture),
          [a, target].join(' and ') + ' share the ' + (c === 'x' ? 'ending' : 'beginning') + '. ' + hint,
          'Which word ' + pos + ' like ' + a + '?',
        );
      };
      const forms = others.map((x) => x.toUpperCase());
      add(
        c,
        pair,
        group,
        [
          step(
            'Meet the letter',
            tile(cap) + tile(c),
            'Capital ' + cap + ' and small ' + c + '. Point to each one.',
            'This letter is called ' +
              sayName(c) +
              '. The capital is on the left. Find its little partner on the right.',
          ),
          step(
            'Listen closely',
            art(a) + '<span>' + mark(a, c) + '</span>',
            hint,
            'The letter is called ' + sayName(c) + '. Say ' + a + '. ' + hint + ' Try it with me. ' + a + '.',
          ),
          step(
            'Say them with me',
            [a, b, d].map((w) => '<span>' + art(w) + mark(w, c) + '</span>').join(''),
            c === 'x' ? 'Listen to the end of each word.' : 'Listen to the beginning of each word.',
            repeat,
          ),
          step(
            'Trace both shapes',
            pair,
            'Follow each shape with your finger. Then try it on paper.',
            'Trace the capital first. Try the small letter next. You can draw in the air too.',
          ),
        ],
        [
          task(
            'Find the small partner.',
            cap,
            [c, ...others],
            'Look at the small partner in this pair. ' + pair + '.',
            'Find the little partner of capital ' + sayName(c) + '.',
          ),
          task(
            'Find the capital.',
            c,
            [cap, ...forms],
            'The capital and the small letter have the same name.',
            'Find the capital for ' + sayName(c) + '.',
          ),
          pick(b, 0, 1),
          pick(d, 2, 0),
          task(
            'Fill the gap.',
            art(a) + (c === 'x' ? 'bo_' : '_' + a.slice(sound.length)),
            [sound, ...others.map((x) => (x === 'q' ? 'qu' : x))],
            'Look at ' + a + '. ' + hint,
            'What is missing in ' + a + '? Say the word first.',
          ),
        ],
        art(a),
      );
    }
    const [ws, checks] = blends[index];
    const questions = checks.map((w, i) => {
      const choices = ws.filter((v) => v !== w);
      if (i === 1 || i === 3) {
        const at = i === 1 ? 0 : w.length - 1;
        const l = w[at],
          foils = [...new Set(alphabet.slice(0, alphabet.indexOf(chars.at(-1)) + 1))]
            .filter((x) => x !== l && !('ck'.includes(l) && 'ck'.includes(x)))
            .slice(0, 2);
        return task(
          'Complete “' + w + '”.',
          w.slice(0, at) + '_' + w.slice(at + 1),
          [l, ...foils],
          'Read from left to right. ' + w + '.',
          'Listen to the word ' + w + '. Which letter is missing? ' + w + '.',
        );
      }
      return task(
        'Put the sounds together.',
        line(w),
        [w, ...choices.slice(0, 2)],
        'Slide across all the letters. Say ' + w + '.',
        'Say each sound from left to right. Choose the whole word.',
      );
    });
    add(
      'blend' + index,
      'Build words',
      group,
      ws.map((w) =>
        step(
          'Slide and read',
          line(w),
          'Point to each letter. Say its sound, then slide across the word.',
          'Say the sounds from left to right. Now join them. ' + w + '. Your turn.',
        ),
      ),
      questions,
      '🧩',
    );
  }
  const later = 'Words to messages';
  const multi = (id, title, tag, lessons, questions) =>
    add(
      id,
      title,
      later,
      lessons.map(([label, model, copy]) =>
        step(label, model, copy, model.replace(/<[^>]+>/g, '') + '. ' + copy),
      ),
      questions.map(([prompt, model, answer, b, c, why]) =>
        task(prompt, model, [answer, b, c], why, model + ' . ' + prompt),
      ),
      tag,
    );
  multi(
    'ideas',
    'Sentences',
    '💬',
    [
      ['Who?', 'The dog', 'Point to the dog. What could it do?'],
      [
        'What happens?',
        'The dog <mark>runs.</mark>',
        'Runs tells us what happens. Now we have a whole idea.',
      ],
      [
        'Tap the words',
        '<mark>Sam</mark> <mark>can</mark> <mark>sit.</mark>',
        'Tap once for each word. Listen for three taps.',
      ],
      ['Your turn', 'The cat …', 'Finish this idea aloud. You could say, The cat sleeps.'],
    ],
    [
      ['Who hops?', 'The frog hops.', 'The frog', 'The cat', 'The dog', 'Look before the action word hops.'],
      ['What does Sam do?', 'Sam runs.', 'runs', 'hops', 'sits', 'Runs tells us the action.'],
      ['How many words?', 'Pip can sit.', '3', '2', '4', 'Tap once for Pip, once for can and once for sit.'],
      [
        'Which is a whole idea?',
        '🐱',
        'The cat sleeps.',
        'The cat',
        'A little',
        'Sleeps tells us what the cat does.',
      ],
      [
        'Choose the words with spaces.',
        '🐶',
        'A dog sits.',
        'Adogsits.',
        'A dogsits.',
        'Leave a gap between each of the three words.',
      ],
    ],
  );
  multi(
    'names',
    'Capital letters',
    '🔠',
    [
      ['Meet Sam', '<mark>S</mark>am', 'Sam is a name. Start it with a capital S.'],
      [
        'Start a sentence',
        '<mark>T</mark>he cat sits.',
        'The first word gets a capital, even when it is not a name.',
      ],
      ['Keep the capital', '<mark>W</mark>e see <mark>P</mark>ip.', 'Pip is still a name at the end.'],
      ['A word for me', 'Sam and <mark>I</mark> sit.', 'Always write the word I as a capital.'],
    ],
    [
      ['Which is a name written correctly?', 'M m', 'Mia', 'mia', 'miA', 'Start Mia with a capital M.'],
      [
        'Choose the first word.',
        '… dog runs.',
        'The',
        'the',
        'tHe',
        'The first letter of a sentence is a capital.',
      ],
      ['Finish with a name.', 'We see …', 'Pip', 'pip', 'piP', 'Pip keeps its capital wherever it goes.'],
      ['Which word means me?', 'Sam and … sit.', 'I', 'i', 'l', 'The word I is always a capital.'],
      [
        'Which sentence is ready?',
        '🐱',
        'Sam sits.',
        'sam sits.',
        'Sam Sits.',
        'Sam starts the sentence. The action word needs a small s.',
      ],
    ],
  );
  multi(
    'dots',
    'Full stops',
    '🟠',
    [
      [
        'Find the dot',
        'Pip sits<mark>.</mark>',
        'A telling sentence ends with a full stop. Let your voice rest.',
      ],
      [
        'Wait for the whole idea',
        'The pig runs<mark>.</mark>',
        'Read to the last word. Put one dot after runs.',
      ],
      ['Two ideas', 'I run<mark>.</mark> I sit<mark>.</mark>', 'Tap the air when each idea ends.'],
      ['Ask or tell', 'Is it a cat?', 'A question gets a question mark. It is a cat gets a full stop.'],
    ],
    [
      ['Choose the full stop.', 'Sam sits', '.', ',', '?', 'A full stop is one dot down low.'],
      [
        'After which word does the dot go?',
        'The pig runs',
        'runs',
        'The',
        'pig',
        'Wait until the whole idea is finished.',
      ],
      ['How many full stops?', 'Sam runs. Pip sits.', '2', '1', '3', 'Each of the two ideas has one ending.'],
      [
        'Which one tells us something?',
        '🐶',
        'It is a dog.',
        'Is it a dog?',
        'A dog',
        'The telling sentence has a full stop.',
      ],
      [
        'Which line is ready?',
        '🍎',
        'I like apples.',
        'I. like apples',
        'I like. apples',
        'Put one dot after apples.',
      ],
    ],
  );
  multi(
    'write',
    'Early writing',
    '✏️',
    [
      ['Draw first', '☀️', 'Draw a sun. Tell someone about your picture.'],
      ['Give it a label', 'sun', 'Say sun. Listen for each sound. Copy the letters one by one.'],
      ['Make a message', 'To Sam', 'Choose a friend. Write their name after To.'],
      [
        'Read it back',
        'I like you.',
        'Try writing these three words. Leave a finger space after each word. Sign your name below.',
      ],
    ],
    [
      ['Choose a label.', '☀️', 'sun', 'pig', 'hat', 'The picture shows the sun.'],
      ['What starts sun?', '_un', 's', 'm', 't', 'Listen for the hiss in sun.'],
      ['Which label fits?', '🚗 🚗', 'Cars', 'Hats', 'Cups', 'Cars tells a friend what is inside the box.'],
      ['Start a note to Sam.', '✉️', 'To Sam', 'To sam', 'ToSam', 'Leave a space and give Sam a capital.'],
      [
        'Which note has spaces and a full stop?',
        '❤️',
        'I like you.',
        'Ilikeyou.',
        'I like you',
        'Leave two gaps and put a dot at the end.',
      ],
    ],
  );
  const entry = ['s', 'blend0', 'ideas', 'names', 'dots', 'write'];
  const unit =
    units.find((u) => u.id === query.get('unit')) || units.find((u) => u.id === entry[topic]) || units[0];
  const idx = units.indexOf(unit);
  function url(u, mode = 'learn') {
    const lesson =
      alphabet.includes(u.id) && u.id.length === 1 ? 0 : u.id.startsWith('blend') ? 1 : entry.indexOf(u.id);
    return 'early-topic.html?year=K&subject=english&lesson=' + lesson + '&unit=' + u.id + '&mode=' + mode;
  }
  const link = (u, m, label) => '<a href="' + url(u, m) + '">' + label + '</a>';
  const speech = window.speechSynthesis;
  function speak(t) {
    const note = main.querySelector('.ke-notice');
    const unavailable = () => {
      if (note) note.textContent = 'Sound is unavailable here. Ask a grown-up to read with you.';
    };
    if (!speech || !window.SpeechSynthesisUtterance) return unavailable();
    speech.cancel();
    const msg = new SpeechSynthesisUtterance(t);
    msg.lang = 'en-AU';
    msg.rate = 0.9;
    msg.onerror = (e) => {
      if (!['canceled', 'interrupted'].includes(e.error)) unavailable();
    };
    speech.speak(msg);
  }
  window.addEventListener('pagehide', () => speech?.cancel());
  const listen = '<button type="button" class="ke-speak">🔊 Listen</button>';
  const notice = '<div class="ke-notice" role="status"></div>';
  const key = 'acorn.kindergarten.english.v1';
  // Session-only, anonymous results. No learner names or account records.
  let saved = {};
  try {
    const record = JSON.parse(sessionStorage.getItem(key));
    for (const { id } of units) {
      const v = record?.[id];
      if (Number.isInteger(v) && v >= 0 && v <= 5) saved[id] = v;
    }
  } catch {}
  main.dataset.fractionDisplay = 'off';
  if (hub) {
    const library = main.querySelector('#topics'),
      actions = main.querySelector('.maths-actions');
    if (!library || !actions) return;
    const next = units.find((u) => saved[u.id] !== 5) || units[0];
    actions.innerHTML =
      '<a class="maths-button maths-primary" href="' +
      url(next) +
      '">' +
      (next === units[0] ? 'Start here' : 'Continue') +
      ' · ' +
      next.title +
      '</a><a class="maths-button maths-secondary" href="#topics">All lessons</a>';
    library.className = 'ke ke-library';
    library.innerHTML =
      '<h2>My English path</h2><p>Learn each pair. Try the sounds. Build a word.</p>' +
      listen +
      notice +
      [...new Set(units.map((u) => u.group))]
        .map(
          (g, i) =>
            '<section><h3>' +
            g +
            '</h3><div class="ke-grid">' +
            units
              .filter((u) => u.group === g)
              .map(
                (u) =>
                  '<a href="' +
                  url(u) +
                  '"><span>' +
                  u.tag +
                  '</span><strong>' +
                  u.title +
                  '</strong><small>' +
                  (saved[u.id] != null
                    ? 'Best this visit · ' + saved[u.id] + ' of 5'
                    : u.id.startsWith('blend')
                      ? blends[i][0].join(' · ')
                      : u.id.length === 1
                        ? letters[u.id][0]
                        : 'Learn together') +
                  '</small></a>',
              )
              .join('') +
            '</div></section>',
        )
        .join('') +
      '<div class="ke-links">' +
      link(next, 'practice', 'Practice · ' + next.title) +
      link(next, 'test', 'Test · ' + next.title) +
      '<a id="english-reading" href="' +
      book +
      '">Reading together →</a></div>';
    library.querySelector('button').onclick = () =>
      speak(
        'Start with the first letter. Choose a picture to learn its letter. After each set, try building words.',
      );
    return;
  }
  const mode = ['practice', 'test'].includes(query.get('mode')) ? query.get('mode') : 'learn';
  const test = mode === 'test';
  const title =
    unit.id.length === 1
      ? 'Letter ' + unit.title
      : unit.id.startsWith('blend')
        ? 'Build words · ' + unit.group
        : unit.title;
  document.title = title + ' | Kindergarten English | Acorn & Shine';
  main.className = 'ke ke-room';
  const practice = document.querySelector('header a[href="practice.html"]');
  if (practice) practice.href = url(unit, 'practice');
  main.innerHTML =
    '<nav class="ke-crumb" aria-label="Breadcrumb"><a href="learning.html?year=K">Kindergarten</a> / <a href="' +
    home +
    '#topics">English</a>' +
    (reading ? ' / <a href="' + book + '">Reading</a>' : '') +
    '</nav><div class="ke-head"><h1>' +
    title +
    '</h1><nav aria-label="Lesson activities">' +
    ['learn', 'practice', 'test']
      .map(
        (m) =>
          '<a ' +
          (m === mode ? 'aria-current="page"' : '') +
          ' href="' +
          url(unit, m) +
          '">' +
          m[0].toUpperCase() +
          m.slice(1) +
          '</a>',
      )
      .join('') +
    '</nav></div><section class="ke-panel"></section><nav class="ke-links" aria-label="Move between lessons">' +
    (idx ? link(units[idx - 1], 'learn', '← ' + units[idx - 1].title) : '') +
    '<a href="' +
    home +
    '#topics">All lessons</a>' +
    (units[idx + 1]
      ? link(units[idx + 1], 'learn', 'Next · ' + units[idx + 1].title + ' →')
      : '<a href="' + book + '">Reading together →</a>') +
    '</nav>';
  const panel = main.querySelector('.ke-panel');
  const find = (s) => panel.querySelector(s);
  const button = (label, cls) => '<button type="button" class="' + cls + '">' + label + '</button>';
  const card = (n, total, label, model, body, voice) => {
    speech?.cancel();
    panel.innerHTML =
      '<div class="ke-bar"><span>' +
      unit.group +
      ' · ' +
      (n + 1) +
      ' of ' +
      total +
      '</span>' +
      listen +
      '</div>' +
      notice +
      '<h2 tabindex="-1">' +
      label +
      '</h2><div class="ke-model">' +
      (model.includes('<mark>') && !model.includes('ke-art') ? '<span>' + model + '</span>' : model) +
      '</div>' +
      body;
    find('.ke-speak').onclick = () => speak(voice);
    if (n > 0) {
      find('h2').focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'nearest' });
    }
  };
  function trace() {
    const pad = find('canvas'),
      ctx = pad.getContext('2d');
    function reset() {
      ctx.clearRect(0, 0, 760, 275);
      ctx.font = 'bold 195px Arial';
      ctx.fillStyle = '#c4d6e4';
      ctx.textAlign = 'center';
      ctx.fillText(unit.title, 380, 204);
    }
    reset();
    find('.ke-clear').onclick = reset;
    function point(e) {
      const b = pad.getBoundingClientRect();
      return [((e.clientX - b.left) * 760) / b.width, ((e.clientY - b.top) * 275) / b.height];
    }
    pad.onpointerdown = (e) => {
      pad.setPointerCapture(e.pointerId);
      ctx.beginPath();
      ctx.moveTo(...point(e));
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#146462';
      ctx.lineCap = 'round';
    };
    pad.onpointermove = (e) => {
      if (pad.hasPointerCapture(e.pointerId)) {
        ctx.lineTo(...point(e));
        ctx.stroke();
      }
    };
    pad.onpointerup = (e) => {
      if (pad.hasPointerCapture(e.pointerId)) pad.releasePointerCapture(e.pointerId);
    };
  }
  function learn(i) {
    const s = unit.steps[i],
      tracing = unit.id.length === 1 && i === 3;
    card(
      i,
      unit.steps.length,
      s.label,
      tracing
        ? '<canvas width="760" height="275" aria-label="Finger tracing area for ' + unit.title + '"></canvas>'
        : s.model,
      '<p>' +
        s.copy +
        '</p>' +
        (tracing ? button('Clear tracing', 'ke-clear') : '') +
        (unit.id.startsWith('blend')
          ? button('Join the letters', 'ke-join') + '<div role="status" class="ke-whole"></div>'
          : '') +
        '<div class="ke-controls">' +
        (i ? button('Back', 'ke-back') : '') +
        (i === unit.steps.length - 1
          ? link(unit, 'practice', 'Try practice →')
          : button('Next →', 'ke-next')) +
        '</div>',
      s.voice,
    );
    if (tracing) trace();
    if (find('.ke-join')) {
      const w = blends[Number(unit.id.slice(-1))][0][i];
      const tiles = [...panel.querySelectorAll('.ke-tile')];
      find('.ke-join').onclick = () => {
        const target = find('.ke-whole');
        if (target.textContent) {
          speak(w);
          return;
        }
        tiles.forEach((tile, j) =>
          setTimeout(() => {
            if (!tile.isConnected) return;
            tile.classList.add('ke-lit');
          }, 420 * j),
        );
        setTimeout(() => {
          if (!target.isConnected) return;
          target.textContent = w;
          speak(w);
        }, 420 * tiles.length);
      };
    }
    if (find('.ke-back')) find('.ke-back').onclick = () => learn(i - 1);
    if (find('.ke-next')) find('.ke-next').onclick = () => learn(i + 1);
  }
  // The test changes examples and removes teaching hints until the review.
  const checkBank = {
    ideas: [
      ['Who runs?', 'The dog runs.', 'The dog', 'The sun', 'The frog', 'The dog is doing the running.'],
      ['What does Pip do?', 'Pip hops.', 'hops', 'sits', 'runs', 'Hops tells us the action.'],
      ['How many words?', 'I see a cat.', '4', '3', '2', 'Tap once each for I, see, a and cat.'],
      ['Find the whole idea.', '🐶', 'A dog sits.', 'A dog', 'A small', 'Sits completes the idea.'],
      [
        'Where are the spaces right?',
        '🐷',
        'A pig runs.',
        'Apig runs.',
        'A pigruns.',
        'Leave a gap after A and after pig.',
      ],
    ],
    names: [
      ['Find the name.', 'T t', 'Tom', 'tom', 'toM', 'Tom starts with a capital T.'],
      ['Choose the start.', '… cat sits.', 'My', 'my', 'mY', 'Start My with a capital.'],
      ['Finish with a name.', 'I see …', 'Sam', 'sam', 'saM', 'Sam is a name even at the end.'],
      ['Which word means me?', '… can run.', 'I', 'i', 'l', 'Use a capital I when you mean yourself.'],
      [
        'Choose the sentence.',
        '🐶',
        'A dog runs.',
        'a dog runs.',
        'A Dog Runs.',
        'Only the first word needs a capital here.',
      ],
    ],
    dots: [
      [
        'Choose the ending for a telling sentence.',
        'I can hop',
        '.',
        ',',
        '?',
        'One dot ends a telling sentence.',
      ],
      ['Where does the dot go?', 'My cat sits', 'sits', 'My', 'cat', 'Sits comes last.'],
      ['Count the full stops.', 'We sit. We eat. We play.', '3', '1', '2', 'There are three whole ideas.'],
      [
        'Find the telling sentence.',
        '🐸',
        'It is a frog.',
        'Is it a frog?',
        'A frog',
        'A telling sentence ends in a full stop.',
      ],
      [
        'Where is the dot right?',
        '🐶',
        'We see a dog.',
        'We. see a dog',
        'We see. a dog',
        'Finish the whole idea first.',
      ],
    ],
    write: [
      ['Choose a label.', '🐷', 'pig', 'cup', 'hat', 'Pig names the animal.'],
      ['Which letter starts pig?', '_ig', 'p', 's', 'm', 'Press your lips together to start pig.'],
      ['Choose a label for the box.', '🎩 🎩', 'Hats', 'Cups', 'Cars', 'Hats tells us what is inside.'],
      ['Write to Pip.', '✉️', 'To Pip', 'ToPip', 'To pip', 'A space goes before the name Pip.'],
      [
        'Find the finished message.',
        '❤️',
        'I love you.',
        'Iloveyou.',
        'I love you',
        'Check the gaps and the dot.',
      ],
    ],
  };
  function assessment(u) {
    if (checkBank[u.id])
      return checkBank[u.id].map(([p, m, a, b, c, why]) => task(p, m, [a, b, c], why, m + ' . ' + p));
    if (u.id.startsWith('blend')) {
      const set = Number(u.id.slice(-1));
      const ws = blends[set][0];
      return [...ws, ws[0]].map((w, i) => {
        if (i === 4)
          return task(
            'Find the matching word.',
            line(w),
            [w, ...ws.slice(1, 3)],
            'Check each letter in order.',
          );
        const k = i === 1 || i === 3 ? w.length - 1 : 0;
        const rest = groups
          .slice(0, set + 1)
          .join('')
          .split('')
          .filter((c) => c !== w[k] && !('ck'.includes(w[k]) && 'ck'.includes(c)));
        const hole = w.slice(0, k) + '_' + w.slice(k + 1);
        return task(
          'Listen. Fill the gap.',
          hole,
          [w[k], ...shuffle(rest).slice(0, 2)],
          'Look at ' + w + '. Check the ' + (k ? 'last' : 'first') + ' letter.',
          'Listen. ' + w + '. Choose the missing letter. ' + w + '.',
        );
      });
    }
    const c = u.id,
      cap = c.toUpperCase(),
      [a, b, d, hint] = letters[c];
    const wrong = shuffle(
      [...groups.find((g) => g.includes(c))].filter(
        (x) => x !== c && !('ck'.includes(c) && 'ck'.includes(x)),
      ),
    ).slice(0, 2);
    const sound = c === 'q' ? 'qu' : c;
    return [
      task(
        'Choose the matching pair.',
        cap,
        [cap + ' ' + c, ...wrong.map((x) => cap + ' ' + x)],
        'Look for the partner of ' + cap + '. ' + cap + ' ' + c + '.',
        'Find both forms of the letter ' + sayName(c) + '.',
      ),
      task(
        'Which is the capital?',
        c,
        [cap, ...wrong.map((x) => x.toUpperCase())],
        'The capital is ' + cap + '.',
        'Point to capital ' + sayName(c) + '.',
      ),
      ...[a, b].map((w, i) =>
        task(
          'Which word ' + (c === 'x' ? 'ends' : 'starts') + ' like ' + d + '?',
          art(d) + d,
          [w, ...wrong.map((x) => letters[x][i])].map(picture),
          w + ' and ' + d + ' go together. ' + hint,
        ),
      ),
      task(
        'Which part is missing?',
        art(b) + (c === 'x' ? b.slice(0, -1) + '_' : '_' + b.slice(sound.length)),
        [sound, ...wrong.map((x) => (x === 'q' ? 'qu' : x))],
        'Read ' + b + ' together. ' + hint,
        'Find the missing part in ' + b + '.',
      ),
    ];
  }
  const list = test ? shuffle(assessment(unit)) : unit.items;
  const mistakes = [];
  function question(i) {
    if (i === list.length) return finish();
    const q = list[i],
      choices = shuffle(q.answers);
    let done = false,
      first = true;
    card(
      i,
      list.length,
      q.prompt,
      q.model,
      '<div class="ke-choices">' +
        choices
          .map(
            (a, j) =>
              '<div>' +
              button(a, 'ke-option') +
              (a.includes('ke-picture') ? button('🔊', 'ke-audio') : '') +
              '</div>',
          )
          .join('') +
        '</div><div class="ke-note" role="status"></div><div class="ke-controls"></div>',
      q.voice,
    );
    if (q.prompt === 'Listen. Fill the gap.') {
      const hint = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'Grown-up reading prompt';
      hint.append(summary, document.createTextNode(q.voice));
      find('.ke-model').after(hint);
    }
    if (choices[0].includes('ke-picture')) {
      const order = choices.map((x) => x.split('</span>')[1]).join('. ');
      find('.ke-speak').onclick = () => speak(q.voice + ' ' + order + '.');
    }
    const options = [...panel.querySelectorAll('.ke-option')];
    options.forEach((b, j) => {
      if (unit.id.length > 1 && !unit.id.startsWith('blend')) {
        const help = document.createElement('button');
        help.type = 'button';
        help.className = 'ke-audio';
        help.textContent = '🔊';
        b.after(help);
      }
      if (b.nextElementSibling) {
        const text = b.lastChild.textContent;
        const spoken = { '.': 'full stop', ',': 'comma', '?': 'question mark' }[text] || text;
        b.nextElementSibling.setAttribute('aria-label', 'Hear ' + spoken);
        b.nextElementSibling.onclick = () => speak(spoken);
      }
      b.onclick = () => {
        if (done) return;
        const right = choices[j] === q.answers[0];
        if (first && !right) mistakes.push([q, choices[j]]);
        first = false;
        const note = find('.ke-note');
        if (!right && !test) {
          b.disabled = true;
          note.textContent = 'Try again. ' + q.why;
          speak(note.textContent);
          return;
        }
        done = true;
        options.forEach((o) => (o.disabled = true));
        b.classList.add('ke-picked');
        note.textContent = test ? 'Answer saved.' : 'Well done! ' + q.why;
        if (!test) speak(note.textContent);
        else speech?.cancel();
        find('.ke-controls').innerHTML = button(i === list.length - 1 ? 'See results' : 'Next →', 'ke-next');
        find('.ke-next').onclick = () => question(i + 1);
        find('.ke-next').focus({ preventScroll: true });
      };
    });
  }
  function finish() {
    const score = list.length - mistakes.length;
    if (test) {
      saved[unit.id] = Math.max(saved[unit.id] || 0, score);
      try {
        sessionStorage.setItem(key, JSON.stringify(saved));
      } catch {}
    }
    const summary = test
      ? 'You got ' + score + ' out of five.'
      : 'You finished all five. ' + score + ' right on your first try.';
    card(
      4,
      5,
      test ? 'Test complete' : 'Practice complete',
      '⭐ ' + score + ' / 5',
      '<p>' +
        summary +
        '</p>' +
        (mistakes.length
          ? '<h3>Try these again</h3>' +
            mistakes
              .map(
                ([q, selected]) =>
                  '<article><strong>' +
                  q.prompt +
                  '</strong><div>' +
                  q.model +
                  '</div>You chose ' +
                  selected +
                  ' · Answer <b>' +
                  q.answers[0] +
                  '</b><p>' +
                  q.why +
                  '</p>' +
                  button('🔊 Hear why', 'ke-why') +
                  '</article>',
              )
              .join('')
          : '<p>You did it! Try the next lesson.</p>') +
        '<div class="ke-controls">' +
        link(unit, 'learn', 'Learn again') +
        link(unit, 'practice', 'More practice') +
        link(unit, 'test', test ? 'Retry test' : 'Take the test') +
        '</div>',
      summary + (mistakes.length ? ' Let’s try those again.' : ' Great work!'),
    );
    panel.querySelectorAll('.ke-why').forEach((b, i) => (b.onclick = () => speak(mistakes[i][0].why)));
    speak(summary);
  }
  if (mode === 'learn') learn(0);
  else question(0);
})();
