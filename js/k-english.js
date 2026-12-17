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
    a: ['🍎apple', '🐜ant', '🪓axe'],
    b: ['⚽ball', '🐻bear', '🚌bus'],
    c: ['🐱cat', '🚗car', '☕cup'],
    d: ['🐶dog', '🦆duck', '🚪door'],
    e: ['🥚egg', '🐘elephant', '✉️envelope'],
    f: ['🐟fish', '🐸frog', '🪶feather'],
    g: ['🐐goat', '🍇grapes', '🎁gift'],
    h: ['🎩hat', '🏠house', '🐴horse'],
    i: ['🐛insect', '📥inbox', '🖋️ink'],
    j: ['🫙jar', '🧃juice', '🪼jellyfish'],
    k: ['🔑key', '🪁kite', '🐨koala'],
    l: ['🍃leaf', '🦁lion', '🍋lemon'],
    m: ['🌙moon', '🥛milk', '🐒monkey'],
    n: ['👃nose', '🪺nest', '🌃night'],
    o: ['🐙octopus', '🦦otter', '🍊orange'],
    p: ['🐷pig', '🖊️pen', '🍐pear'],
    r: ['🐇rabbit', '🌈rainbow', '🚀rocket'],
    s: ['☀️sun', '🐍snake', '⭐star', '🧦socks'],
    t: ['🐯tiger', '🐢turtle', '🍅tomato'],
    u: ['☂️umbrella', '⬆️up', '🔓unlock'],
    v: ['🎻violin', '🚐van', '🌋volcano'],
    w: ['🐳whale', '🌊wave', '🍉watermelon'],
    x: ['📦box', '🦊fox', '6️⃣six'],
    y: ['🧶yarn', '🟡yellow', '🪀yo-yo'],
    z: ['🦓zebra', '🤐zip', '0️⃣zero'],
    q: ['👑queen', '❓question', '🛏️quilt'],
  };
  const groups = ['abcde', 'fghij', 'klmn', 'opqr', 'stuv', 'wxyz'];
  const families = [
    ['Two-letter words', 'at it in on'],
    ['The -at family', 'cat bat mat hat'],
    ['The -an family', 'fan man pan can'],
    ['The -og family', 'dog log fog jog'],
    ['The -ig family', 'pig big dig wig'],
    ['The -en family', 'hen pen ten men'],
    ['The -un family', 'sun fun run bun'],
    ['Mixed words', 'cat dog cot pig'],
    ['More mixed words', 'cup pin red jam'],
  ];
  // Keep the existing cat/dog lesson's bookmark when ordering the new families.
  const blendIds = ['blend0','blend1','blend7','blend3','blend4','blend5','blend6','blend2','blend8'];
  const blends = families.map(([, words]) => {
    const ws = words.split(' ');
    return [ws, [...ws, ws[0]]];
  });
  const fourth = '🐊alligator 🛶boat 🐄cow 🥁drum 🧝elf 🔥fire 🦍gorilla ❤️heart 🩹injury 🐆jaguar 🦘kangaroo 💡lamp 🐭mouse 🥜nut 🐂ox 🦜parrot 🪶quill 🌹rose ⭐star 🚂train 🆙uphill 🏺vase 🕸️web 🥣mix 🥱yawn 🏁zigzag'.split(' ');
  for (const [i, c] of [...groups.join('')].entries()) {
    if (letters[c].length < 4) letters[c].push(fourth[i]);
  }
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
    for (let i = 0; i < data.length; i++) {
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
  const intro = ['abc', 'sounds', 'pairs'];
  const sayButton = (label, words) =>
    '<button type="button" class="ke-form" data-say="' + words + '">' + label + '</button>';
  function firstQuestions(id, test) {
    const sample = test ? shuffle([...alphabet]).slice(0, 5) :
      (id === 'abc' ? [...'abcde'] : id === 'sounds' ? [...'abcms'] : [...'abgqt']);
    return sample.map((c, i) => {
      const cap = c.toUpperCase();
      const other = shuffle([...alphabet].filter(x => x !== c && !('ck'.includes(c) && 'ck'.includes(x)))).slice(0, 2);
      const options = [c, ...other];
      if (id === 'abc') return task('Find ' + cap + '.', tile(cap), options.map(x => x.toUpperCase()),
        'This is ' + sayName(c) + '.', 'Tap ' + sayName(c) + '.');
      if (id === 'pairs') {
        const small = i % 2 === 0;
        const size = small ? 'small' : 'capital';
        return task('Find the ' + size + ' letter.', tile(small ? cap : c),
          small ? options : options.map(x => x.toUpperCase()), 'Both are ' + sayName(c) + '.',
          'Tap ' + size + ' ' + sayName(c) + '.');
      }
      const anchor = letters[c][0], target = test ? 2 : 1;
      const pos = c === 'x' ? 'ends' : 'starts';
      return task('Which word ' + pos + ' like ' + anchor + '?', art(anchor) + anchor,
        options.map(x => picture(letters[x][target])),
        anchor + ' and ' + letters[c][target] + ' have the same ' + (c === 'x' ? 'last' : 'first') + ' sound.');
    });
  }
  for (const [i, id] of intro.entries()) {
    const steps = [...alphabet].map(c => {
      const cap = c.toUpperCase(), name = sayName(c);
      if (id === 'abc') return step('This is ' + cap + '.', sayButton(tile(cap), name),
        'Say ' + cap + '.', 'This is ' + name + '. Can you say ' + name + '?');
      if (id === 'pairs') return step('Big and small', sayButton(tile(cap) + 'Capital', 'Capital ' + name) +
        sayButton(tile(c) + 'Small', 'Small ' + name), 'This is capital ' + cap + '. This is small ' + c + '.',
        'This is capital ' + name + '. This is small ' + name + '.');
      const [a,b] = letters[c];
      const label = c === 'q' ? 'Q and U' : cap;
      return step(label, [a,b].map(w => sayButton(art(w) + '<span>' + mark(w,c) + '</span>',w)).join(''),
        c === 'x' ? 'Box and fox. Listen at the end.' : label + ' for ' + a + '. ' + label + ' for ' + b + '.', (c === 'x' ? 'Hear X at the end of box. Box. Fox.' :
          (c === 'q' ? 'Q and U' : name) + ' for ' + a + '. ' + a + '. ' + b + '. ') + 'Your turn!');
    });
    add(id, ['My ABC', 'My first letter sounds', 'Capital and small letters'][i],
      'First steps', steps, firstQuestions(id,false), ['🔤','🔊','Aa'][i]);
  }
  for (const [index, chars] of groups.entries()) {
    const group = 'Letters ' + chars[0].toUpperCase() + ' to ' + chars.at(-1).toUpperCase();
    for (const c of chars) {
      const [a, b, d] = letters[c],
        cap = c.toUpperCase(),
        pair = cap + ' ' + c;
      const others = shuffle(
        [...chars].filter((x) => x !== c && !(c === 'c' && x === 'k') && !(c === 'k' && x === 'c')),
      ).slice(0, 2);
      const pos = c === 'x' ? 'ends' : 'starts';
      const sound = c === 'q' ? 'qu' : c;
      const hint = c === 'x' ? 'Box ends with x.' : c === 'q' ? 'Queen starts with qu.' : cap + ' is for ' + a + '.';
      const example = (w) =>
        '<button class="ke-example" type="button" data-say="' + w + '" aria-label="Hear ' + w + '">' +
        art(w) + '<span>' + mark(w, c) + '</span></button>';
      const form = (glyph, size) =>
        '<button class="ke-form" type="button" data-say="' + size + ' ' + sayName(c) + '">' +
        tile(glyph) + '<span>' + size + '</span></button>';
      const pick = (target, i, j) => {
        const words = [target, ...others.map((x, k) => letters[x][k ? i : j])];
        return task(
          'Which word ' + pos + ' like ' + a + '?',
          art(a) + a,
          words.map(picture),
          a + '. ' + target + '. ' + (c === 'x' ? 'Same last sound!' : 'Same first sound!'),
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
            'Tap a letter.',
            form(cap, 'Capital') + form(c, 'Small'),
            'Capital ' + cap + '. Small ' + c + '.',
            'Capital ' + sayName(c) + '. Small ' + sayName(c) + '. Tap a letter.',
          ),
          step(
            'Say ' + a + '.',
            example(a),
            hint,
            'Listen. ' + a + '. Now you say it. ' + a + '.',
          ),
          step(
            'Tap a picture.',
            letters[c].map(example).join(''),
            'Say it with me.',
            'Tap a picture. Say it with me. ' + letters[c].join('. ') + '.',
          ),
          step(
            'Trace ' + pair + '.',
            pair,
            'Use your finger.',
            'Use your finger. Trace big ' + sayName(c) + '. Now trace small ' + sayName(c) + '.',
          ),
        ],
        [
          task(
            'Find the small letter.',
            cap,
            [c, ...others],
            'Small ' + sayName(c) + ' goes with big ' + sayName(c) + '.',
            'Tap small ' + sayName(c) + '.',
          ),
          task(
            'Find the capital.',
            c,
            [cap, ...forms],
            'Big ' + sayName(c) + '. Small ' + sayName(c) + '.',
            'Tap capital ' + sayName(c) + '.',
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
  }
  for (const [index,[ws,checks]] of blends.entries()) {
    const questions = checks.map((w, i) => {
      const choices = ws.filter((v) => v !== w);
      if (i === 1 || i === 3) {
        const at = i === 1 ? 0 : w.length - 1;
        const l = w[at],
          foils = shuffle([...alphabet])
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
      blendIds[index],
      families[index][0],
      'Build words',
      ws.map((w) =>
        step(
          index > 0 && index < 7 ? w[0] + ' + ' + w.slice(1) : 'Slide and read',
          line(w),
          index > 0 && index < 7 ? 'Say ' + w + '. Hear the ending.' : 'Tap the arrow. Say the word.',
          'Tap the arrow. Say ' + w + '. Your turn.',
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
      ['Who?', '🐶 The dog', 'Say dog.'],
      [
        'What happens?',
        'The dog <mark>runs.</mark>',
        'Run like a dog!',
      ],
      [
        'Tap the words',
        '<mark>Sam</mark> <mark>can</mark> <mark>sit.</mark>',
        'Tap each word.',
      ],
      ['Your turn', 'The cat …', 'Say it. The cat sleeps.'],
    ],
    [
      ['Who hops?', 'The frog hops.', 'The frog', 'The cat', 'The dog', 'Look before the action word hops.'],
      ['What does Sam do?', 'Sam runs.', 'runs', 'hops', 'sits', 'Runs tells us the action.'],
      ['How many words?', 'Pip can sit.', '3', '2', '4', 'Tap once for Pip, once for can and once for sit.'],
      [
        'Find the sentence.',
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
        'Start with a big T.',
      ],
      ['Keep the capital', '<mark>W</mark>e see <mark>P</mark>ip.', 'Pip starts with a big P.'],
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
        'See the dot? That’s a full stop.',
      ],
      [
        'Find the full stop',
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
        'Copy the words. Leave a gap.',
      ],
    ],
    [
      ['Choose a label.', '☀️', 'sun', 'pig', 'hat', 'The picture shows the sun.'],
      ['What starts sun?', '_un', 's', 'm', 't', 'Sun starts with s.'],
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
  // Read familiar words together, then pick the words for a picture.
  const readingSets = [
    ['pictures','Picture words','🐱',[
      ['🐱','cat'],['🐶','dog'],['🐷','pig'],['☀️','sun'],['🐔','hen'],['🖊️','pen']]],
    ['phrases','Little phrases','🍎',[
      ['🍎🍎','two apples'],['🐱🐱','two cats'],['🐶','one dog'],['🐶🐶','two dogs'],['🍎','one apple'],['🐱','one cat']]],
    ['read','I can read','📖',[
      ['🐱','I see a cat.'],['🐶','I see a dog.'],['🐷','I see a pig.'],['🐔','I see a hen.'],['🐐','I see a goat.'],['🐭','I see a mouse.']]],
  ];
  for (const [id,title,tag,examples] of readingSets) {
    const questions = offset => Array.from({length:5},(_,i) => {
      const [icon,word] = examples[i+offset];
      const other = shuffle(examples.filter(row => row[1] !== word)).slice(0,2);
      return task('Which one matches?',icon,[word,...other.map(row => row[1])],word,
        'Look at the picture. Listen to each choice. Tap the one that matches.');
    });
    add(id,title,'Reading together',examples.map(([icon,word]) =>
      step('Read with me.', '<span>' + icon + '</span>' + sayButton(word,word), 'Tap the words.', word + ' Your turn.')),
      questions(0),tag);
    units.at(-1).quickTest = questions(1);
  }
  const readingUnits = units.splice(-readingSets.length);
  units.splice(units.findIndex(u => u.id === 'ideas'), 0, ...readingUnits);
  const entry = ['abc', 'blend0', 'ideas', 'names', 'dots', 'write'];
  const topicFor = u => intro.includes(u.id) || u.id.length === 1 ? 0 :
    u.id.startsWith('blend') || u.id === 'pictures' ? 1 : Math.max(2,entry.indexOf(u.id));
  const unit =
    units.find((u) => u.id === query.get('unit')) || units.find((u) => u.id === entry[topic]) || units[0];
  const idx = units.indexOf(unit);
  function url(u, mode = 'learn') {
    const lesson = topicFor(u);
    return 'early-topic.html?year=K&subject=english&lesson=' + lesson + '&unit=' + u.id + '&mode=' + mode;
  }
  const link = (u, m, label) => '<a href="' + url(u, m) + '">' + label + '</a>';
  const speech = window.speechSynthesis;
  const prompts = new Map([
    [
      "Well done!",
      "assets/shared-voice/739a6e75bfe175.mp3"
    ],
    [
      "Tap next.",
      "assets/shared-voice/812d7335b5c437.mp3"
    ],
    [
      "Tap to see your score.",
      "assets/shared-voice/279b2fab1ee53a.mp3"
    ],
    [
      "Look at the picture. Listen to each choice. Tap the one that matches.",
      "assets/shared-voice/602df907ffcfcb.mp3"
    ],
    [
      "Say each sound from left to right. Choose the whole word.",
      "assets/shared-voice/98c2f5f8b5f192.mp3"
    ],
    [
      "Find the matching word.",
      "assets/shared-voice/8ced1ad21ac56f.mp3"
    ]
  ]);
  // Recorded A clips keep the letter name separate from the short vowel.
  const recordings = new Map([
    ['ay', 'name'], ['apple', 'apple'], ['ant', 'ant'],
    ['This is ay. Can you say ay?', 'intro'],
    ['Listen. apple. Now you say it. apple.', 'examples'],
    ['Short a', 'short'],
  ]);
  // One small audio pack per letter. Fetch only letters the learner visits.
  const packs = new Map();
  const packFor = c => {
    if (!packs.has(c)) {
      packs.set(c, fetch('assets/k-english/letters/' + c + '.json')
        .then(response => {
          if (!response.ok) throw new Error('Audio unavailable');
          return response.json();
        }).catch(() => { packs.delete(c); return null; }));
    }
    return packs.get(c);
  };
  const clips = new Map();
  for (const c of alphabet.slice(1)) {
    const [one,two] = letters[c];
    const name = sayName(c);
    clips.set(name, [c, 'name']);
    clips.set(one, [c, 'one']);
    clips.set(two, [c, 'two']);
    clips.set('Sound ' + c, [c, 'sound']);
    clips.set(units[0].steps[alphabet.indexOf(c)].voice, [c, 'intro']);
    clips.set(units.find(u => u.id === c).steps[1].voice, [c, 'examples']);
  }
  // Guided speech edited from Kyutai Pocket TTS (https://huggingface.co/kyutai/pocket-tts)
  // via https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26
  // https://creativecommons.org/licenses/by/4.0/
  // Each track includes both readings and a six-second gap for the child.
  // The cue follows the audio clock so it also pauses when playback stalls.
  const repeatAt = {"a": 11.711, "b": 10.608, "c": 10.372, "d": 10.631, "e": 10.96, "f": 10.42, "g": 10.651, "h": 11.44, "i": 10.428, "j": 10.711, "k": 10.83, "l": 10.386, "m": 10.462, "n": 11.407, "o": 10.646, "p": 10.452, "q": 11.625, "r": 10.743, "s": 11.506, "t": 10.551, "u": 10.356, "v": 10.685, "w": 10.824, "x": 10.97, "y": 10.726, "z": 10.675};
  // Times in seconds for the end of each form, the retry cue and the second reading.
  const pairTimes = {
    a: [1.30208, 3.13908, 10.77729, 12.49592],
    b: [1.34104, 3.12337, 10.76158, 12.48021],
    c: [1.66787, 3.71321, 11.35142, 13.07004],
    d: [1.67583, 3.84746, 11.48567, 13.20429],
    e: [1.42158, 3.40154, 11.03975, 12.75837],
    f: [1.67, 3.84658, 11.48479, 13.20342],
    g: [1.31313, 3.21333, 10.85154, 12.57017],
    h: [1.42125, 3.3765, 11.01471, 12.73333],
    i: [1.326, 3.18892, 10.82713, 12.54575],
    j: [1.31204, 3.25896, 10.89717, 12.61579],
    k: [1.56283, 3.53975, 11.17796, 12.89658],
    l: [1.59325, 3.48608, 11.12429, 12.84292],
    m: [1.51054, 3.45458, 11.09279, 12.81142],
    n: [1.795, 3.75871, 11.39692, 13.11554],
    o: [1.58342, 3.56796, 11.20617, 12.92479],
    p: [1.42133, 3.47508, 11.11329, 12.83192],
    q: [1.78287, 3.91467, 11.55288, 13.2715],
    r: [1.45283, 3.48471, 11.12292, 12.84154],
    s: [1.43396, 3.42942, 11.06762, 12.78625],
    t: [1.28533, 3.38696, 11.02517, 12.74379],
    u: [1.3665, 3.69875, 11.33696, 13.05558],
    v: [1.57783, 3.53021, 11.16842, 12.88704],
    w: [1.60821, 3.7415, 11.37971, 13.09833],
    x: [1.32083, 3.40404, 11.04225, 12.76088],
    y: [1.39863, 3.56642, 11.20463, 12.92325],
    z: [1.46758, 3.60125, 11.23946, 12.95808],
  };
  const guided = new Map();
  for (const lesson of units.filter(u => u.id === 'pairs' || u.id === 'sounds')) {
    lesson.steps.forEach((step, i) => guided.set(step.voice, {
      letter: alphabet[i], pairs: lesson.id === 'pairs'
    }));
  }
  function markForm(index) {
    main.querySelectorAll('.ke-pairs .ke-form').forEach((form, i) =>
      form.classList.toggle('ke-speaking', index === i));
  }
  let activeClip, playId = 0;
  function playGuided({ letter, pairs, form }, id) {
    const cue = main.querySelector('.ke-sounds p strong');
    const reset = () => {
      if (cue) cue.textContent = 'You try!';
      if (pairs) markForm(-1);
    };
    const unavailable = () => {
      if (playId !== id) return;
      reset();
      const note = main.querySelector('.ke-notice');
      if (note) note.textContent = 'Tap Listen to try again.';
    };
    if (!window.Audio) return unavailable();
    const folder = pairs ? 'pairs' : 'repeat';
    const suffix = form === 0 ? '-capital' : form === 1 ? '-small' : '';
    const clip = new Audio('assets/k-english/' + folder + '/' + letter + suffix + '.mp3');
    activeClip = clip;
    const update = () => {
      if (playId !== id || !cue) return;
      if (suffix) {
        markForm(form);
        cue.textContent = 'Listen';
        return;
      }
      const time = clip.currentTime;
      const seconds = (pairs ? pairTimes[letter][2] : repeatAt[letter]) - time;
      if (pairs) {
        const [capitalEnd, smallEnd, , replay] = pairTimes[letter];
        const position = time >= replay ? time - replay : time;
        markForm(position < capitalEnd ? 0 :
          position >= capitalEnd + 0.78 && position < smallEnd ? 1 : -1);
      }
      const label = seconds > 6 ? 'Listen' : seconds > 0
        ? 'Now you try! · ' + Math.ceil(seconds)
        : 'Let’s try again!';
      if (cue.textContent !== label) cue.textContent = label;
    };
    clip.ontimeupdate = update;
    clip.onplaying = update;
    clip.onended = () => { if (playId === id) reset(); };
    clip.onerror = unavailable;
    clip.play().catch(unavailable);
  }
  let teacherContext,teacherSource;
  const teacherBuffers=new Map();
  async function readStep(bank,track,id){
    const [file,start,length]=track;
    const src='assets/guide-voice/'+bank.files[file];
    try{
      teacherContext??=new (window.AudioContext||window.webkitAudioContext)();
      await teacherContext.resume();
      if(!teacherBuffers.has(src))teacherBuffers.set(src,fetch(src).then(r=>{
        if(!r.ok)throw Error('Audio');
        return r.arrayBuffer();
      }).then(bytes=>teacherContext.decodeAudioData(bytes)));
      const buffer=await teacherBuffers.get(src);
      if(playId!==id)return;
      teacherSource=teacherContext.createBufferSource();
      teacherSource.buffer=buffer;
      teacherSource.connect(teacherContext.destination);
      teacherSource.start(teacherContext.currentTime+.05,start/1000,length/1000);
    }catch{
      teacherBuffers.delete(src);
      const note=main.querySelector('.ke-notice');
      if(note && playId===id)note.textContent='Tap Listen to try again.';
    }
  }
  function stopVoice() {
    if(teacherSource){teacherSource.stop();teacherSource=null;}
    ++playId;
    if (activeClip) {
      activeClip.pause();
      markForm(-1);
      const cue = main.querySelector('.ke-sounds p strong');
      if (cue) cue.textContent = 'You try!';
    }
    activeClip = null;
    speech?.cancel();
  }
  function speak(t, track = guided.get(t)) {
    stopVoice();
    const id = playId;
    if (track) {
      const note = main.querySelector('.ke-notice');
      if (note) note.textContent = '';
      return playGuided(track, id);
    }
    const bank=window.EarlyVoice;
    const clip=bank?.tracks[bank.ids['en:'+t]];
    if(clip)return readStep(bank,clip,id);
    const prompt = prompts.get(t);
    const file = recordings.get(t);
    const entry = clips.get(t);
    const fallback = () => {
      if (playId !== id) return;
      if (t === 'Short a') return deviceVoice('Listen to the start of apple. Apple.');
      if (entry && entry[1] === 'sound') {
        const [a,b] = letters[entry[0]];
        return deviceVoice((entry[0] === 'x' ? 'Listen at the end. ' : 'Listen at the start. ') + a + '. ' + b + '.');
      }
      deviceVoice(t);
    };
    if ((!prompt && !file && !entry) || !window.Audio) return fallback();
    const note = main.querySelector('.ke-notice');
    if (note) note.textContent = '';
    const play = src => {
      if (playId !== id) return;
      activeClip = new Audio(src);
      activeClip.play().catch(fallback);
    };
    if (prompt) return play(prompt);
    if (file) return play('assets/k-english/a/' + file + '.mp3');
    const [letter,key] = entry;
    packFor(letter).then(pack => {
      if (!pack?.[key]) return fallback();
      play('data:audio/mpeg;base64,' + pack[key]);
    });
  }
  function deviceVoice(t) {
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
  window.addEventListener('pagehide', stopVoice);
  const speaker = '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>';
  const listen = '<button type="button" class="ke-speak">' + speaker + 'Listen</button>';
  const notice = '<div class="ke-notice" role="status"></div>';
  const key = 'acorn.kindergarten.english.v3';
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
      '</a><a class="maths-button maths-secondary" href="#lessons">All lessons</a>';
    // Keep the original subject cards, artwork and practice strip.
    const topics = library.querySelector('.maths-topics');
    const strip = library.querySelector('.maths-practice');
    const cards = [...topics.querySelectorAll('a:not(#english-reading)')];
    cards.forEach((card, i) => {
      const first = units.find(u => u.id === entry[i]);
      if (first) card.href = url(first);
      if (i === 0) {
        card.querySelector('h3').textContent = 'My ABC';
        card.setAttribute('aria-label','My ABC. Meet letters A to Z.');
      }
    });
    topics.append(topics.querySelector('#english-reading'));
    strip.querySelector('h2').textContent = next.title;
    strip.querySelector('.maths-actions').innerHTML =
      ['practice', 'test'].map(m => '<a class="maths-button" href="' + url(next, m) + '">' +
        (m === 'test' ? 'Test' : 'Practice') + '</a>').join('');
    const path = document.createElement('details');
    path.className = 'ke ke-library';
    path.id = 'lessons';
    path.open = true;
    window.addEventListener('hashchange', () => { if (location.hash === '#lessons') path.open = true; });

    topics.after(path);
    path.innerHTML =
      '<summary>All ' + units.length + ' lessons</summary>' +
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
                  '"><small>Lesson ' + (units.indexOf(u)+1) + '</small><span>' +
                  u.tag +
                  '</span><strong>' +
                  u.title +
                  '</strong><small>' +
                  (saved[u.id] != null
                    ? 'Best this visit · ' + saved[u.id] + ' of 5'
                    : u.id.startsWith('blend')
                      ? blends[blendIds.indexOf(u.id)][0].join(' · ')
                      : u.id.length === 1
                        ? letters[u.id][0]
                        : 'Learn together') +
                  '</small></a>',
              )
              .join('') +
            '</div></section>',
        )
        .join('');
    path.querySelector('button').onclick = () =>
      speak(
        'Tap a letter. Then try a word.',
      );
    return;
  }
  const mode = ['practice', 'test'].includes(query.get('mode')) ? query.get('mode') : 'learn';
  const test = mode === 'test';
  const title =
    unit.id.length === 1
      ? 'Letter ' + unit.title
      : unit.title;
  document.title = title + ' | Kindergarten English | Acorn & Shine';
  main.className = 'ke ke-room';
  const practice = document.querySelector('header a[href="practice.html"]');
  if (practice) practice.href = url(unit, 'practice');
  main.innerHTML =
    '<section class="early-hero"><div><nav class="crumb ke-crumb" aria-label="Breadcrumb"><a href="learning.html?year=K">Kindergarten</a> / <a href="' +
    home +
    '#topics">English</a>' +
    (reading ? ' / <a href="' + book + '">Reading</a>' : '') +
    '</nav><div class="ke-head"><small>Lesson ' + (idx+1) + ' of ' + units.length + '</small><h1>' +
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
    '</nav></div></div><img src="assets/english-homepages/K-' +
    topicFor(unit) +
    '.webp" alt=""></section><section class="ke-panel early-work" id="activity"></section>' +
    '<nav class="early-next" aria-label="Move between lessons">' +
    (idx ? link(units[idx - 1], 'learn', '← ' + units[idx - 1].title) : '') +
    '<a href="' +
    home +
    '#lessons">All lessons</a>' +
    (units[idx + 1]
      ? link(units[idx + 1], 'learn', 'Next · ' + units[idx + 1].title + ' →')
      : '<a href="' + book + '">Reading together →</a>') +
    '</nav>';
  const panel = main.querySelector('.ke-panel');
  const songs = [
    "<h3>Introduction</h3><p>Clap your hands, one, two, three,<br>Come and sing along with me!<br>Letters big and letters small,<br>Let’s have fun and learn them all!</p><h3>Verse 1</h3><p>A for apple, shiny red,<br>B for bear, asleep in bed.<br>C for cat, who says meow,<br>D for dog, who says bow-wow!<br><br>E for elephant, big and tall,<br>F for fish, so very small.<br>G for goat, who loves to play,<br>H for hat, hip hip hooray!</p><h3>Chorus</h3><p>A, B, C, sing with me,<br>Learning letters happily!<br>Clap your hands and touch your toes,<br>Watch how fast your acorn grows!</p><h3>Verse 2</h3><p>I for insect, on a leaf,<br>J for juice, a tasty treat.<br>K for kite, flying high,<br>L for lion, passing by.</p><h3>Verse 2 continued</h3><p>M for monkey, in a tree,<br>N for nest, can you see?<br>O for orange, round and sweet,<br>P for penguin, happy feet!</p><h3>Chorus</h3><p>A, B, C, sing with me,<br>Learning letters happily!<br>Clap your hands and touch your toes,<br>Watch how fast your acorn grows!</p><h3>Verse 3</h3><p>Q for queen, upon her chair,<br>R for rabbit, jumping there.<br>S for sun, shining bright,<br>T for tiger, orange stripes!<br><br>U for umbrella, in the rain,<br>V for van, down the lane.<br>W for whale, big and blue,<br>X in fox, peek-a-boo!<br><br>Y for yellow, like the sun,<br>Z for zebra, what great fun!</p><h3>Final chorus</h3><p>A, B, C, sing with me,<br>Look how clever we can be!<br>From A to Z, we shine so bright,<br>Acorn &amp; Shine, let’s get it right!</p>",
    "<h3>Introduction</h3><p>Little ears, listen well,<br>Every letter has a sound to tell!<br>Open your mouth and sing with me,<br>Let’s learn sounds from A to Z!</p><h3>Verse 1</h3><p>A says /æ/, /æ/, apple!<br>B says /b/, /b/, ball!<br>C says /k/, /k/, cat!<br>D says /d/, /d/, dog!<br><br>E says /e/, /e/, egg!<br>F says /f/, /f/, fish!<br>G says /ɡ/, /ɡ/, goat!<br>H says /h/, /h/, hat!</p><h3>Chorus</h3><p>Listen, listen, what do you hear?<br>Say the sounds, loud and clear!<br>Once again, now follow me,<br>Learning sounds is fun, you see!</p><h3>Verse 2</h3><p>I says /ɪ/, /ɪ/, insect!<br>J says /dʒ/, /dʒ/, jam!<br>K says /k/, /k/, kite!<br>L says /l/, /l/, lion!</p><h3>Verse 2 continued</h3><p>M says /m/, /m/, moon!<br>N says /n/, /n/, nest!<br>O says /ɒ/, /ɒ/, octopus!<br>P says /p/, /p/, pig!</p><h3>Chorus</h3><p>Listen, listen, what do you hear?<br>Say the sounds, loud and clear!<br>Once again, now follow me,<br>Learning sounds is fun, you see!</p><h3>Verse 3</h3><p>Q with U says /kw/, /kw/, queen!<br>R says /r/, /r/, rabbit!<br>S says /s/, /s/, sun!<br>T says /t/, /t/, tiger!<br><br>U says /ʌ/, /ʌ/, umbrella!<br>V says /v/, /v/, van!<br>W says /w/, /w/, whale!<br>X says /ks/, /ks/, in fox!<br><br>Y says /j/, /j/, yellow!<br>Z says /z/, /z/, zebra!</p><h3>Final chorus</h3><p>Now we know our letter sounds,<br>We can hear them all around!<br>Little acorns, grow and shine,<br>Let’s read words, one at a time!</p>",
    "<h3>Introduction</h3><p>Three little sounds sit in a row.<br>Shall we see which way they go?<br>Start on the left and slide with me.<br>What could those three sounds be?</p><h3>Verse 1   The cat</h3><p>/k/   /æ/   /t/   What’s that?<br>Cat, cat, a little cat!<br>/m/   /æ/   /t/   Where’s the cat?<br>On the mat, the mat, the mat!</p><h3>Chorus</h3><p>Tap, tap, tap, then slide!<br>Bring the sounds in side by side.<br>What’s the word? Now let me hear!<br>Say it once, loud and clear!</p><h3>Verse 2   The dog</h3><p>/d/   /ɒ/   /ɡ/   Who’s there?<br>Dog, dog, with curly hair!<br>/l/   /ɒ/   /ɡ/   Jump, little dog!<br>Up and over the big brown log!</p><h3>Chorus</h3><p>Tap, tap, tap, then slide!<br>Bring the sounds in side by side.<br>What’s the word? Now let me hear!<br>Say it once, loud and clear!</p><h3>Verse 3   The pig</h3><p>/p/   /ɪ/   /ɡ/   Who’s in the mud?<br>Pig, pig, with a splish and a thud!<br>/d/   /ɪ/   /ɡ/   What can pigs do?<br>Dig, dig, can you dig too?</p><h3>Your turn</h3><p>/k/   /æ/   /t/<br>Cat!<br>/m/   /æ/   /t/<br>Mat!<br>/d/   /ɒ/   /ɡ/<br>Dog!<br>/l/   /ɒ/   /ɡ/<br>Log!</p><h3>Final chorus</h3><p>Tap, tap, tap, then slide!<br>Three little sounds stand side by side.<br>I made a word! Did you hear?<br>I made a word, loud and clear!</p>",
    "<h3>Introduction</h3><p>Stretch up high, as tall as a tree.<br>Crouch down low, as small as a pea.<br>Big or small, we have a name.<br>Come and play the matching game!</p><h3>Verse 1   A to H</h3><p>Capital A, where are you?<br>Small a, I’m here with you!<br>B and b, C and c,<br>D and d, come dance with me!<br><br>E and e, F and f,<br>G and g, who’s left?<br>H and h, take a bow.<br>We’ve found all eight of you now!</p><h3>Chorus</h3><p>Big one, small one, find your two.<br>Hold them up so I can see you!<br>Do they have the same name?<br>Yes, they do! Let’s play again!</p><h3>Verse 2   I to P</h3><p>I and i, J and j,<br>K and k, come out to play!<br>L and l, M and m,<br>Can we find the two of them?</p><h3>Verse 2 continued</h3><p>N and n, O and o,<br>Round and round the O’s go!<br>P and p, look what I see,<br>A little p beside my knee!</p><h3>Chorus</h3><p>Big one, small one, find your two.<br>Hold them up so I can see you!<br>Do they have the same name?<br>Yes, they do! Let’s play again!</p><h3>Verse 3   Q to Z</h3><p>Q and q, R and r,<br>S and s, there you are!<br>T and t, U and u,<br>V and v, we see you too!<br><br>W and w, wave hello!<br>X and x, cross arms just so.<br>Y and y, Z and z,<br>Now we’ve matched from A to Z!</p><h3>Final chorus</h3><p>Big one, small one, side by side,<br>Some are tall and some are wide.<br>Same name, two ways to write.<br>Little acorns, shining bright!</p>",
    "<h3>Introduction</h3><p>Open the book. What can you see?<br>A little cat looking up at me.<br>Start on the left. Here we go!<br>Read with me, nice and slow.</p><h3>Verse 1   On the mat</h3><p>I see a cat.<br>I see a cat.<br>The cat can sit.<br>The cat can sit.<br>Where does she sit? Look at that!<br>The cat sits on the mat.</p><h3>Chorus</h3><p>Point to a word and move along.<br>Read it softly, sing it strong.<br>One more word and what do I see?<br>A little dot! Stop here with me.</p><h3>Verse 2   A visitor</h3><p>I see a dog.<br>I see a dog.<br>The dog can run.<br>The dog can run.<br>He runs to the mat. What will he do?<br>He sits on the mat too.</p><h3>Chorus</h3><p>Point to a word and move along.<br>Read it softly, sing it strong.<br>One more word and what do I see?<br>A little dot! Stop here with me.</p><h3>Verse 3   A little surprise</h3><p>I see a mouse.<br>I see a mouse.<br>The mouse is small.<br>The mouse is small.<br>Is there room for one more friend?<br>Yes! Come sit at the end.</p><h3>Read it together</h3><p>The cat sits.<br>The cat sits.<br>The dog sits.<br>The dog sits.<br>The mouse sits too.<br>Can I sit with you?</p><h3>Final chorus</h3><p>Point to a word and move along.<br>Now I can read our little song!<br>Close the book and smile at me.<br>I can read! Come read with me!</p>"
];
  const song = unit.id === 'abc' ? 0 :
    unit.id === 'pairs' ? 3 :
    unit.id === 'sounds' || unit.id.length === 1 ? 1 :
    blendIds.includes(unit.id) ? 2 :
    readingSets.some(([id]) => id === unit.id) ? 4 : undefined;
  const songNames = ['The ABC Song','The Phonics Song','Let’s Make Words','Big and Small Letters','I Can Read'];
  const related = units.filter(u => topicFor(u) === topicFor(unit));
  const choices = (related.length > 1 ? related : units.filter(u => u.group === unit.group))
    .map(u => ({ title: u.id.length === 1 ? u.id.toUpperCase() : u.title,
      href: url(u, mode), active: u === unit }));
  const activities = main.querySelector('.ke-head nav');
  const tools = window.lessonTools.mount(panel, [...activities.querySelectorAll('a')], choices,
    song === undefined ? null : { title:songNames[song], lyrics:songs[song], stop:stopVoice });
  activities.remove();
  const find = (s) => panel.querySelector(s);
  const button = (label, cls) => '<button type="button" class="' + cls + '">' + label + '</button>';
  const card = (n, total, label, model, body, voice) => {
    stopVoice();
    panel.innerHTML =
      '<article class="ke-demo"><div class="ke-bar"><span class="ke-group">' +
      unit.group +
      '</span><span class="ke-count">' +
      (n + 1) +
      ' of ' +
      total +
      '</span><progress aria-label="Lesson progress" max="' + total + '" value="' + (n + 1) + '"></progress>' +
      listen +
      '</div>' +
      notice +
      '<h2 tabindex="-1">' +
      label +
      '</h2><div class="ke-model">' +
      (model.includes('<mark>') && !model.includes('ke-art') ? '<span>' + model + '</span>' : model) +
      '</div><div class="ke-do">' + body + '</div></article>';
    const tiles = panel.querySelectorAll('.ke-model .ke-form, .ke-model .ke-example');
    if (tiles.length) {
      find('.ke-model').classList.add('ke-cards');
      tiles.forEach(tile => tile.insertAdjacentHTML('beforeend', '<span class="ke-icon" aria-hidden="true">' + speaker + '</span>'));
    }
    find('.ke-speak').onclick = () => speak(voice);
    panel.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    if (n > 0 && (mode === 'learn' || find('.ke-choices'))) speak(voice);
    if (n > 0) {
      find('h2').focus({ preventScroll: true });
      find('.ke-demo').scrollIntoView({ block: 'nearest' });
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
          ? button('→ Join the letters', 'ke-join') + '<div role="status" class="ke-whole"></div>'
          : '') +
        '<div class="ke-controls">' +
        (i ? button('← Back', 'ke-back') : '') +
        (i === unit.steps.length - 1
          ? link(unit, 'practice', 'Try practice →')
          : button('Next →', 'ke-next')) +
        '</div>',
      s.voice,
    );
    const letter = intro.includes(unit.id) ? alphabet[i] : unit.id.length === 1 ? unit.id : null;
    if (letter && letter !== 'a' && unit.id !== 'pairs') packFor(letter);
    if (unit.id === 'sounds' || (unit.id.length === 1 && i === 1)) {
      const controls = document.createElement('div');
      controls.className = 'ke-controls';
      controls.innerHTML = button(speaker + 'Name', 'ke-name') + button(speaker + 'Sound', 'ke-sound');
      const prompt = find('.ke-do p');
      prompt.before(controls);
      find('.ke-name').onclick = () => speak(sayName(letter));
      find('.ke-sound').onclick = () => speak(letter === 'a' ? 'Short a' : 'Sound ' + letter);
    }
    if (unit.id === 'sounds' || unit.id === 'pairs') {
      const demo = find('.ke-demo');
      const actions = find('.ke-do');
      const cue = document.createElement('strong');
      cue.textContent = 'You try!';
      actions.querySelector('p').prepend(cue);
      demo.classList.add('ke-sounds');
      if (unit.id === 'pairs') {
        demo.classList.add('ke-pairs');
        const p = actions.querySelector('p');
        p.replaceChildren(cue);
        p.insertAdjacentHTML('beforeend', 'This is capital <b>' + letter.toUpperCase() +
          '</b>. This is small <b>' + letter + '</b>.');
      }
      demo.append(...actions.children);
      actions.remove();
    }
    if (unit.id === 'ideas' && i === 2) {
      panel.querySelectorAll('mark').forEach(word => {
        const tap = document.createElement('button');
        tap.type = 'button';
        tap.textContent = word.textContent;
        tap.onclick = () => speak(tap.textContent);
        word.replaceWith(tap);
      });
    }
    if (intro.includes(unit.id)) {
      const jump = document.createElement('nav');
      jump.className = 'ke-jump';
      jump.setAttribute('aria-label','Pick a letter');
      [...alphabet].forEach((c,j) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = c.toUpperCase();
        if (j === i) b.setAttribute('aria-current','step');
        b.onclick = () => {
          learn(j);
          if (!j) speak(unit.steps[j].voice);
          find('.ke-demo').scrollIntoView({block:'start'});
        };
        jump.append(b);
      });
      panel.append(jump);
      if (unit.id === 'sounds') {
        const c = alphabet[i];
        const sound = 'æ b k d e f ɡ h ɪ dʒ k l m n ɒ p kw r s t ʌ v w ks j z'.split(' ')[i];
        const help = document.createElement('details');
        help.className = 'ke-help';
        help.innerHTML = '<summary>For grown-ups</summary><p>Say ' + letters[c][0] +
          '. Repeat the ' + (c === 'x' ? 'last two sounds' : c === 'q' ? 'first two sounds' : 'first sound') +
          ' /' + sound + '/. Let your child copy you. Keep it short, without adding “uh”.</p>';
        panel.append(help);
      }
      if ([4,9,13,17,21,25].includes(i)) {
        const target = alphabet[i-1], cap = target.toUpperCase();
        const quiz = document.createElement('div');
        quiz.className = 'ke-quick';
        const label = unit.id === 'pairs' ? 'Find small ' + cap : unit.id === 'sounds' ?
          'Find ' + letters[target][0] : 'Find ' + cap;
        const prompt = unit.id === 'sounds' ? label : 'Find ' + (unit.id === 'pairs' ? 'small ' : '') + sayName(target);
        quiz.innerHTML = button(speaker + label,'ke-ask') + '<div></div><div role="status"></div>';
        quiz.firstChild.onclick = () => speak(prompt);
        for (const c of shuffle([...alphabet.slice(i-2,i+1)])) {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = unit.id === 'pairs' ? c : unit.id === 'sounds' ? icons[letters[c][0]] : c.toUpperCase();
          if (unit.id === 'sounds') b.setAttribute('aria-label',letters[c][0]);
          b.onclick = () => {
            const message = c === target ? 'Yes! Well done!' : 'Try again.';
            quiz.lastChild.textContent = message;
            speak(message);
          };
          quiz.children[1].append(b);
        }
        find('.ke-controls').before(quiz);
      }
    }
    if (unit.id === 'pairs') {
      panel.querySelectorAll('.ke-form').forEach((b, form) => {
        b.onclick = () => speak(b.dataset.say, { letter, pairs: true, form });
      });
    } else if (unit.id.length === 1 && i === 0) {
      panel.querySelectorAll('.ke-form').forEach(b => b.onclick = () => speak(sayName(letter)));
    }
    if (tracing) trace();
    if (find('.ke-join')) {
      const w = blends[blendIds.indexOf(unit.id)][0][i];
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
          if (!target.isConnected || panel.hidden) return;
          target.textContent = w;
          speak(w);
        }, 420 * tiles.length);
      };
    }
    if (find('.ke-back')) find('.ke-back').onclick = () => learn(i - 1);
    if (find('.ke-next')) find('.ke-next').onclick = () => learn(i + 1);
    if (i === unit.steps.length - 1 && song !== undefined) {
      const sing = document.createElement('button');
      sing.type = 'button';
      sing.textContent = '♫ Sing & Learn';
      sing.onclick = () => {
        tools.open();
        tools.bar.scrollIntoView({block:'start'});
      };
      find('.ke-controls').append(sing);
    }
  }
  // The test changes examples and removes teaching hints until the review.
  const checkBank = {
    ideas: [
      ['Who runs?', 'The dog runs.', 'The dog', 'The sun', 'The frog', 'The dog is doing the running.'],
      ['What does Pip do?', 'Pip hops.', 'hops', 'sits', 'runs', 'Hops tells us the action.'],
      ['How many words?', 'I see a cat.', '4', '3', '2', 'Tap once each for I, see, a and cat.'],
      ['Find the sentence.', '🐶', 'A dog sits.', 'A dog', 'A small', 'Sits completes the idea.'],
      [
        'Find the words with spaces.',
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
        'Tap the full stop.',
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
        'Find the dot at the end.',
        '🐶',
        'We see a dog.',
        'We. see a dog',
        'We see. a dog',
        'Finish the whole idea first.',
      ],
    ],
    write: [
      ['Choose a label.', '🐷', 'pig', 'cup', 'hat', 'Pig names the animal.'],
      ['Which letter starts pig?', '_ig', 'p', 's', 'm', 'Pig starts with p.'],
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
    if (intro.includes(u.id)) return firstQuestions(u.id,true);
    if (u.quickTest) return u.quickTest;
    if (checkBank[u.id])
      return checkBank[u.id].map(([p, m, a, b, c, why]) => task(p, m, [a, b, c], why, m + ' . ' + p));
    if (u.id.startsWith('blend')) {
      const set = blendIds.indexOf(u.id);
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
        const rest = [...alphabet]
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
      [a, b, d] = letters[c];
    const wrong = shuffle(
      [...groups.find((g) => g.includes(c))].filter(
        (x) => x !== c && !('ck'.includes(c) && 'ck'.includes(x)),
      ),
    ).slice(0, 2);
    const sound = c === 'q' ? 'qu' : c;
    return [
      task(
        'Match the letters.',
        cap,
        [cap + ' ' + c, ...wrong.map((x) => cap + ' ' + x)],
        'Match big ' + sayName(c) + ' with small ' + sayName(c) + '.',
        'Find big and small ' + sayName(c) + '.',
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
          w + '. ' + d + '. ' + (c === 'x' ? 'Same last sound!' : 'Same first sound!'),
        ),
      ),
      task(
        'What goes here?',
        art(b) + (c === 'x' ? b.slice(0, -1) + '_' : '_' + b.slice(sound.length)),
        [sound, ...wrong.map((x) => (x === 'q' ? 'qu' : x))],
        b + (c === 'x' ? ' ends with x.' : ' starts with ' + sound + '.'),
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
              (a.includes('ke-picture') ? button(speaker, 'ke-audio') : '') +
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
      if (!b.nextElementSibling) {
        const help = document.createElement('button');
        help.type = 'button';
        help.className = 'ke-audio';
        help.innerHTML = speaker;
        b.after(help);
      }
      if (b.nextElementSibling) {
        const text = b.lastChild.textContent;
        const spoken = /^[a-zA-Z]$/.test(text) && (unit.id.length === 1 || intro.includes(unit.id))
          ? (text === text.toUpperCase() ? 'Capital ' : 'Small ') + sayName(text.toLowerCase())
          : { '.': 'full stop', ',': 'comma', '?': 'question mark' }[text] || text;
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
        else speak(i === list.length - 1 ? 'Tap to see your score.' : 'Tap next.');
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
                  button(speaker + 'Hear why', 'ke-why') +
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
    if (units[idx + 1]) find('.ke-controls').insertAdjacentHTML('beforeend',
      link(units[idx + 1], 'learn', 'Next · ' + units[idx + 1].title + ' →'));
    speak(summary);
  }
  if (mode === 'learn') learn(0);
  else question(0);
})();


