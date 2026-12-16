// Guided audio edited from Kyutai Pocket TTS, https://huggingface.co/kyutai/pocket-tts
// via https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26
// https://creativecommons.org/licenses/by/4.0/
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const art = {
    apple:
      '<path d="M51 32Q53 17 43 9" fill="none" stroke="#784023" stroke-linecap="round" stroke-width="6"/><path fill="#15935f" d="M52 24Q52 3 79 6Q75 26 52 24"/><path fill="#da3441" d="M50 29C12 8 0 52 22 84Q31 98 49 90Q69 99 78 84C102 50 85 9 50 29"/><path fill="#f7534e" d="M50 29C17 11 2 43 20 75C69 95 94 41 71 24Q60 23 50 29"/><path d="M26 48Q28 39 35 38" stroke="#ffd5bf" stroke-width="6" fill="none" stroke-linecap="round"/>',
    ball: '<circle cx="50" cy="50" r="44" fill="#ff9945"/><path d="M8 38Q51 57 77 16M29 12Q25 46 76 84M12 72Q23 53 14 28M50 6Q36 42 92 60" stroke="#733f2c" fill="none" stroke-width="4"/><path d="M48 17L43 25" stroke="#ffd096" stroke-width="5" stroke-linecap="round"/>',
    dog: '<path fill="#a35b32" d="M38 19C10 -4 -7 76 20 66L37 47M62 19C90 -4 107 76 80 66L63 47"/><rect x="17" y="14" width="66" height="73" rx="31" fill="#efb768"/><ellipse cx="50" cy="67" rx="26" ry="21" fill="#fff0cf"/><path fill="#db5360" d="M41 73H59V84C59 100 41 100 41 84Z"/><g fill="#442e2c"><circle cx="34" cy="44" r="5"/><circle cx="66" cy="44" r="5"/><ellipse cx="50" cy="59" rx="9" ry="6"/></g><path d="M50 63V70Q43 80 35 71M50 70Q57 80 65 71" stroke="#442e2c" stroke-width="3" fill="none"/>',
    star: '<path d="M50 9L64 35L93 39L72 60L77 89L50 75L23 89L28 60L7 39L36 35Z" fill="#ffd24d" stroke="#df8508" stroke-width="6" stroke-linejoin="round"/>',
    fish: '<path fill="#ff9c39" d="M64 50L94 25V75Z"/><ellipse cx="42" cy="50" rx="36" ry="26" fill="#1789cb"/><path fill="#73dafa" d="M40 48Q64 29 59 63Z"/><circle cx="23" cy="45" r="5" fill="#092454"/>',
    flower:
      '<g fill="#eb5084">' +
      Array.from(
        { length: 6 },
        (_, i) => '<ellipse cx="50" cy="26" rx="16" ry="21" transform="rotate(' + i * 60 + ' 50 50)"/>',
      ).join('') +
      '</g><circle cx="50" cy="50" r="19" fill="#ffd54b"/>',
    dot: '<circle cx="50" cy="50" r="33" fill="#3631ae"/>',
  };
  const pic = (key) => '<svg class="pic" aria-hidden="true" viewBox="0 0 100 100">' + art[key] + '</svg>';
  const { titles, url } = window.KMaths,
    params = new URLSearchParams(location.search),
    id = Number(params.get('lesson'));
  if (!Number.isInteger(id) || id < 2 || id > 50) {
    location.replace(
      id === 1
        ? url(
            1,
            params.get('mode') === 'test' ? 'test' : params.get('mode') === 'practice' ? 'practice' : 'learn',
          )
        : 'subject.html?year=K&subject=maths',
    );
    return;
  }
  const mode = ['test', 'practice'].includes(params.get('mode')) ? params.get('mode') : 'learn',
    test = mode === 'test',
    learn = mode === 'learn';
  const words =
    'Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty'.split(
      ' ',
    );
  const number = id === 11 ? 0 : id <= 10 ? id : id - 1;
  const work = $('#work'),
    cue = $('#cue'),
    status = $('#status'),
    actions = $('#actions'),
    bar = $('progress'),
    heading = $('h2');
  const voice = window.kVoice;
  const range = (n) => Array.from({ length: n }, (_, i) => i),
    repeat = (n, fn) => range(n).map(fn).join('');
  const mix = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const wrap = (content, c = 'board') => '<div class="' + c + '">' + content + '</div>';
  const svg = (v, body) => '<svg class="diagram" aria-hidden="true" viewBox="0 0 ' + v + '">' + body + '</svg>';
  const part = (key, x, y, w) =>
    '<g transform="translate(' + x + ' ' + y + ') scale(' + w / 100 + ')">' + art[key] + '</g>';
  const tag = (content) => '<strong class="big">' + content + '</strong>';
  const tiles = (...cells) => wrap(cells.map((c) => wrap(c, 'tile')).join(''), 'row pair');
  const demo = (title, voice, html, caption) => ({ title, voice, html, caption });
  const opt = (label, html = tag(label)) => ({ label: String(label), html });
  function ask(key, html, right, others, hint, title = voice[key][3]) {
    return { title, voice: key, html, right, options: mix([right, ...others]), hint };
  }
  const near = (n, cap = 20) => {
    const adjacent = n === 0 ? 1 : n === cap ? n - 1 : n + (Math.random() < 0.5 ? -1 : 1);
    const others = [n - 2, n - 1, n + 1, n + 2].filter((i) => i >= 0 && i <= cap && i !== adjacent);
    return [adjacent, mix(others)[0]];
  };
  function numeric(key, html, n, hint, cap = 20, title) {
    return ask(
      key,
      html,
      opt(n),
      near(n, cap).map((i) => opt(i)),
      hint,
      title,
    );
  }
  function objects(n, k = 'apple', slots = n, cut = 0) {
    const cols = Math.max(1, Math.min(5, slots));
    return (
      '<span class="objects" style="--cols:' +
      cols +
      '">' +
      repeat(
        Math.max(1, slots),
        (i) =>
          '<span class="' +
          (i >= n ? 'vacant' : i >= n - cut ? 'crossed' : '') +
          '">' +
          (i < n ? pic(k) : '') +
          '</span>',
      ) +
      '</span>'
    );
  }
  function frame(n, k = 'apple', cut = 0) {
    return wrap(objects(n, k, n, cut));
  }
  const numoption = (n, k) => opt(n + ' ' + k + (n === 1 ? '' : 's'), objects(n, k));
  const count = (n, k) => numeric('count', frame(n, k), n, 'smallhint');
  function stars(n) {
    return ask(
      'group' + n,
      '',
      numoption(n, 'star'),
      near(n).map((m) => numoption(m, 'star')),
      'hint',
    );
  }
  function match(n) {
    return ask(
      'sameq',
      tag(n),
      numoption(n, 'ball'),
      near(n).map((m) => numoption(m, 'ball')),
      'hint',
    );
  }
  function digit(n) {
    return numeric('find' + n, '', n, ['look', 'n' + n]);
  }
  function basket(n) {
    return {
      title: 'Put ' + n + ' apples in the basket.',
      voice: ['make' + n, 'check'],
      kind: 'basket',
      target: n,
      hint: n ? 'tapbasket' : 'checkempty',
    };
  }
  function early(n) {
    if (learn)
      return [
        demo(
          'Meet ' + (n ? 'number ' + n : 'zero'),
          ['meet' + n, 'say' + n],
          '<div class="row intro"><button class="tile" data-key="n' +
            n +
            '">' +
            tag(n) +
            words[n] +
            '</button><button class="tile" data-key="say' +
            n +
            '">' +
            objects(n, 'apple') +
            '<span>' +
            n +
            ' apples</span></button></div>',
          n ? words[n] + ' apples.' : 'No apples. That’s zero!',
        ),
        n
          ? { kind: 'touch', title: 'Count with me', voice: ['countme', 'touch'], target: n }
          : demo(
              'Nothing left',
              'empty',
              tiles(objects(2) + tag('2'), objects(0) + tag('0')),
              'Take both apples away. None are left.',
            ),
        digit(n),
        stars(n),
        { kind: 'trace', title: 'Trace ' + n, voice: n > 9 ? 'start' : 'tracing', target: n },
        basket(n),
      ];
    const less = n > 0 ? n - 1 : 1,
      other = n === 20 ? 18 : n + 1;
    return test
      ? [count(n, 'fish'), match(less), count(other, 'flower'), stars(n), basket(n)]
      : [digit(n), count(n, 'ball'), match(n), count(less, 'apple'), basket(n)];
  }
  const colors = ['#1159c0', '#db4152', '#009379', '#7844cc'];
  function shape(name, c = 0) {
    const body = {
      circle: '<circle cx="50" cy="50" r="41"/>',
      square: '<rect x="10" y="10" width="80" height="80"/>',
      triangle: '<path d="M50 6L96 90H4Z"/>',
      rectangle: '<rect x="3" y="23" width="94" height="54"/>',
      pentagon: '<path d="M50 3L97 39L79 94H21L3 39Z"/>',
      sphere:
        '<circle cx="50" cy="50" r="43"/><path d="M12 68Q65 95 85 25A43 43 0 0 1 12 68" fill="#14246855"/><ellipse cx="34" cy="27" rx="12" ry="7" fill="#fff9"/>',
      cube: '<path d="M9 28L42 7H92V68L60 92H9Z"/><path d="M9 28L42 7H92L60 28Z" fill="#fff7"/><path d="M60 28L92 7V68L60 92Z" fill="#09254766"/>',
      cylinder:
        '<path d="M18 20V81A32 13 0 0 0 82 81V20Z"/><ellipse cx="50" cy="20" rx="32" ry="13"/><ellipse cx="50" cy="20" rx="32" ry="13" fill="#fff7"/><path d="M69 31V92L82 82V21Z" fill="#09254744"/>',
    };
    return svg('100 100', '<g fill="' + colors[c] + '">' + body[name] + '</g>');
  }
  function position(i) {
    return svg(
      '110 145',
      '<rect x="19" y="43" width="72" height="59" rx="6" fill="#ffda8d" stroke="#a25918" stroke-width="3"/>' +
        part('ball', 35, [0, 105, 52][i], 40),
    );
  }
  function glass(i) {
    return svg(
      '100 115',
      '<rect x="15" y="8" width="70" height="98" rx="8" fill="white" stroke="#24557a" stroke-width="4"/><rect x="18" y="' +
        [12, 58, 103][i] +
        '" width="64" height="' +
        [91, 45, 0][i] +
        '" rx="3" fill="#36b9ed"/>',
    );
  }
  function pencil(n, blocks = false) {
    const w = n * 28;
    return svg(
      '240 ' + (blocks ? 65 : 32),
      '<rect x="5" y="5" width="' +
        (w - 15) +
        '" height="21" rx="3" fill="#f3ae27"/><path d="M5 5h14v21H5Z" fill="#de4b62"/><path d="M' +
        (w - 10) +
        ' 5l15 10.5 -15 10.5Z" fill="#8d583c"/>' +
        (blocks
          ? repeat(
              n,
              (i) =>
                '<rect x="' +
                (5 + i * 28) +
                '" y="31" width="28" height="28" fill="#85dfcc" stroke="#106451"/>',
            )
          : ''),
    );
  }
  function tower(n) {
    return svg(
      '55 190',
      repeat(
        n,
        (i) =>
          '<rect x="4" y="' + (165 - i * 23) + '" width="47" height="22" rx="3" fill="' + colors[i % 2] + '"/>',
      ),
    );
  }
  function scale(left, items = ['apple', 'star']) {
    const y = left ? 72 : 24;
    return svg(
      '270 130',
      '<path fill="#5048a8" d="M109 122L135 45L161 122Z"/><path d="M15 ' +
        (y + 25) +
        'H85L185 ' +
        (121 - y) +
        'H255" fill="none" stroke="#403879" stroke-width="7" stroke-linecap="round"/>' +
        part(items[0], 26, y - 24, 47) +
        part(items[1], 196, 72 - y, 47) +
        '<circle cx="135" cy="73" r="5" fill="white"/>',
    );
  }
  art.feather =
    '<path d="M9 96Q6 14 92 3Q96 54 56 65L67 48L42 72Z" fill="#17a398"/><path d="M8 97L72 25" stroke="#0c5a50" stroke-width="4"/>';
  const line = (x, y, u, v, c, w) =>
    '<line x1="' +
    x +
    '" y1="' +
    y +
    '" x2="' +
    u +
    '" y2="' +
    v +
    '" stroke="' +
    c +
    '" stroke-width="' +
    w +
    '" stroke-linecap="round"/>';
  function clock(n) {
    const a = (n * Math.PI) / 6;
    return svg(
      '220 220',
      '<circle cx="110" cy="110" r="106" fill="white" stroke="#4a36ba" stroke-width="6"/>' +
        repeat(
          12,
          (i) =>
            '<text x="' +
            (110 + 85 * Math.sin((i * Math.PI) / 6)) +
            '" y="' +
            (117 - 85 * Math.cos((i * Math.PI) / 6)) +
            '" text-anchor="middle" font-size="20" font-weight="bold" fill="#101946">' +
            (i || 12) +
            '</text>',
        ) +
        line(110, 110, 110, 40, '#128077', 5) +
        line(110, 110, 110 + 46 * Math.sin(a), 110 - 46 * Math.cos(a), '#d23149', 9) +
        '<circle cx="110" cy="110" r="6" fill="#221c60"/>',
    );
  }
  const icons = ['star', 'ball', 'apple'];
  function pattern(seq) {
    return wrap(seq.map((k) => (k === '?' ? tag('?') : pic(k))).join(''), 'board chain');
  }
  function chart(list) {
    return wrap(
      list
        .map((n, i) => '<div class="chain">' + repeat(n, () => pic(['star', 'apple', 'ball'][i])) + '</div>')
        .join(''),
      'chart board',
    );
  }
  function two(a, b, k = 'star') {
    return tiles(objects(a, k), objects(b, k));
  }
  function sum(a, b, k) {
    return wrap(objects(a, k) + tag('+') + objects(b, k), 'board sum');
  }
  const positionKeys = ['above', 'below', 'inside'],
    solids = ['sphere', 'cube', 'cylinder'],
    glassKeys = ['full', 'half', 'none'];
  function worked() {
    const pair = (title, k1, k2, a, b, labels) => [
      demo(title, k1, wrap(a), labels[0]),
      demo(title, k2, wrap(b), labels[1]),
    ];
    const model = (key, html, caption, title = titles[id]) => demo(title, key, html, caption);
    switch (id) {
      case 22:
        return [
          model('s22', frame(4, 'ball'), 'Point to each ball once.'),
          model(['n1', 'n2', 'n3', 'n4', 'oneeach'], frame(4, 'ball'), '1, 2, 3, 4. Four balls!'),
        ];
      case 23:
        return [
          model('before', wrap(tag('← 5')), 'Go back one step.'),
          model('s23', tiles(tag(4), tag(5)), '4 comes before 5.'),
        ];
      case 24:
        return [
          model('after', wrap(tag('5 →')), 'Go on one step.'),
          model('s24', tiles(tag(5), tag(6)), '6 comes after 5.'),
        ];
      case 25:
        return [
          model('between', tiles(tag(4), tag('?'), tag(6)), 'What goes in the gap?'),
          model('s25', tiles(tag(4), tag(5), tag(6)), '5 goes in the middle.'),
        ];
      case 26:
      case 27:
        return [
          model(id === 26 ? 'more' : 'few', two(4, 2), 'Match one star with one star.'),
          model(
            's' + id,
            tiles(objects(4, 'star') + '4', objects(2, 'star') + '2'),
            id === 26 ? '4 is more than 2.' : '2 is fewer than 4.',
          ),
        ];
      case 28:
        return [
          model('same', tiles(objects(3, 'star'), objects(3)), 'Match each star to an apple.'),
          model('s28', tiles(objects(3, 'star') + '3', objects(3) + '3'), '3 and 3 are the same.'),
        ];
      case 29:
      case 30: {
        let [a, b, k] = id === 29 ? [2, 1, 'apple'] : [5, 3, 'star'];
        return [
          model(['plus', 'add'], sum(a, b, k), 'Join both groups.'),
          model('s' + id, frame(a + b, k), a + ' + ' + b + ' = ' + (a + b)),
        ];
      }
      case 31:
      case 32: {
        let [a, b, k] = id === 31 ? [4, 1, 'ball'] : [8, 3, 'apple'];
        return [
          model(['minus', 'sub'], frame(a, k, b), 'Count the pictures without a cross.'),
          model('s' + id, frame(a - b, k), a + ' − ' + b + ' = ' + (a - b)),
        ];
      }
      case 33:
        return [
          model('ten', wrap(objects(7, 'star', 10)), 'Count the empty spaces.'),
          model('s33', wrap(objects(10, 'star')), '7 + 3 = 10'),
        ];
      case 34:
        return [
          model('share', frame(6), 'One for you. One for me.'),
          model('s34', two(3, 3, 'apple'), '3 apples each.'),
        ];
      case 35:
        return pair('Round or straight?', 'circle', 'square', shape('circle'), shape('square', 1), [
          'Circle',
          'Square',
        ]);
      case 36:
        return pair('Count the corners', 'triangle', 'rectangle', shape('triangle', 2), shape('rectangle', 3), [
          'Triangle',
          'Rectangle',
        ]);
      case 37:
        return [
          model('sides', wrap(shape('triangle')), '3 straight sides'),
          model('corners', wrap(shape('square', 2)), '4 corners'),
        ];
      case 38:
        return solids.map((s, i) =>
          model(['ball', 'solids', 'can'][i], wrap(shape(s, i)), ['Sphere', 'Cube', 'Cylinder'][i]),
        );
      case 39:
        return positionKeys.map((s, i) => model(s, wrap(position(i)), ['Above', 'Below', 'Inside'][i]));
      case 40:
      case 41:
      case 42: {
        const unit = id === 40 ? ['star', 'ball'] : id === 41 ? ['star', 'star', 'ball'] : icons;
        return [
          model(['pairpat', 'doublepat', 'triplepat'][id - 40], pattern(unit), 'Here is the part to repeat.'),
          model(
            [...unit, ...unit].map((s) => 'word' + s),
            pattern([...unit, ...unit]),
            'Say the pattern with me.',
          ),
        ];
      }
      case 43:
        return [
          model('long', wrap(pencil(7) + pencil(4), 'board pencils'), 'Start at the same end.'),
          model('s43', wrap(pencil(6) + pencil(3), 'board pencils'), 'Longer above. Shorter below.'),
        ];
      case 44:
        return [
          model('tall', tiles(tower(3), tower(5)), 'Start at the bottom.'),
          model('s44', tiles(tower(6), tower(4)), 'Taller on the left.'),
        ];
      case 45:
        return [
          model('heavy', wrap(scale(false, ['feather', 'apple'])), 'Heavy goes down. Light goes up.'),
          model('oneapple', wrap(scale(true, ['apple', 'feather'])), 'The apple is heavier.'),
        ];
      case 46:
        return glassKeys.map((s, i) =>
          model(i === 1 ? 'halfway' : s, wrap(glass(i)), ['Full', 'Half full', 'Empty'][i]),
        );
      case 47:
        return [
          model('unit', wrap(pencil(5, true), 'board ruler'), 'No gaps. No overlaps.'),
          model('fourblocks', wrap(pencil(4, true), 'board ruler'), '4 blocks long'),
        ];
      case 48:
        return [
          model('time', wrap(clock(6)), 'Long hand on 12. Look at the short hand.'),
          model('s48', wrap(clock(3)), '3 o’clock'),
        ];
      case 49:
        return [
          model(['sort', 'sorttri'], tiles(...range(3).map((i) => shape('triangle', i))), 'Same shape'),
          model(
            ['colour', 'sortmore'],
            tiles(...['circle', 'square', 'triangle'].map((s) => shape(s))),
            'Same colour',
          ),
        ];
      case 50:
        return [
          model('chart', chart([4, 2, 3]), 'One picture is one vote.'),
          model('votes', chart([4, 2, 3]), '4 stars, 2 apples, 3 balls.'),
        ];
    }
  }
  function questions(j) {
    const i = j + (learn ? 0 : test ? 8 : 3),
      a = [3, 4, 5, 2, 6, 8, 4, 9, 7, 10, 5, 3, 8][i],
      b = [1, 2, 3, 1, 3, 5, 1, 2, 4, 6, 2, 2, 3][i],
      k = ['apple', 'ball', 'star', 'fish', 'flower'][i % 5];
    function choose(key, arr, idx, fn, hint, html = '', title) {
      const choices = arr.map((s, l) => opt(s, fn(s, l)));
      const q = ask(
        key,
        html,
        choices[idx],
        choices.filter((_, l) => l !== idx),
        hint,
        title,
      );
      if (id === 45) q.options = choices;
      return q;
    }
    const u = (i * 2 + Math.floor(i / 3)) % 3,
      v = i % 2;
    switch (id) {
      case 22:
        return count(a, k);
      case 23:
      case 24:
      case 25: {
        const n = [2, 4, 6, 3, 8, 5, 9, 7, 10, 4, 6, 2, 8][i],
          before = id === 23,
          after = id === 24;
        return numeric(
          before ? 'bq' : after ? 'aq' : 'order',
          wrap(tag(before ? '? , ' + n : after ? n + ' , ?' : n - 1 + ' , ? , ' + (n + 1))),
          before ? n - 1 : after ? n + 1 : n,
          before ? 'before' : after ? 'after' : 'between',
        );
      }
      case 26:
      case 27:
        return ask(
          id === 26 ? 'mq' : 'fq',
          '',
          numoption(id === 26 ? a : b, k),
          [numoption(id === 26 ? b : a, k)],
          id === 26 ? 'more' : 'few',
        );
      case 28:
        return ask(
          'sq',
          frame(a, 'star'),
          numoption(a, 'apple'),
          near(a).map((z) => numoption(z, 'apple')),
          'same',
        );
      case 29:
      case 30: {
        const total =
            id === 29
              ? [2, 3, 4, 5, 3, 4, 2, 5, 4, 5, 3, 5, 4][i]
              : [6, 7, 8, 9, 7, 8, 6, 10, 9, 6, 8, 10, 7][i],
          x = 1 + (i % (total - 1));
        return numeric('addq', sum(x, total - x, k), total, 'add', id === 29 ? 5 : 10);
      }
      case 31:
      case 32: {
        const total =
            id === 31
              ? [3, 4, 5, 4, 3, 5, 2, 5, 4, 5, 2, 3, 5][i]
              : [6, 7, 9, 8, 9, 10, 6, 7, 8, 10, 7, 9, 6][i],
          x = 1 + (i % total);
        return numeric('subq', frame(total, k, x), total - x, 'sub', id === 31 ? 5 : 10);
      }
      case 33:
        return numeric('tenq', wrap(objects(a, k, 10)), 10 - a, 'lineup', 10);
      case 34: {
        const z = [1, 2, 3, 2, 4, 1, 5, 3, 5, 2, 3, 4, 1][i];
        return numeric('shareq', frame(2 * z, k) + tiles(tag('?'), tag('?')), z, 'sharehint', 5);
      }
      case 35:
      case 36: {
        const first = id === 35;
        return choose(
          first ? ['cq', 'whichsquare'][v] : ['whichtri', 'whichrect'][v],
          first ? ['circle', 'square'] : ['triangle', 'rectangle'],
          v,
          (s, l) => shape(s, (i + l) % 4),
          first ? ['circle', 'square'][v] : ['triangle', 'rectangle'][v],
        );
      }
      case 37: {
        const names = ['triangle', 'square', 'rectangle'],
          n = names[u];
        return numeric(
          v ? 'cornerq' : 'sideq',
          wrap(shape(n, i % 4)),
          u === 0 ? 3 : 4,
          v ? 'corners' : 'sides',
          5,
        );
      }
      case 38:
        return choose(
          ['ballq', 'cubes', 'canq'][u],
          solids,
          u,
          (s, l) => shape(s, (i + l) % 4),
          ['ball', 'solids', 'can'][u],
        );
      case 39:
        return choose(positionKeys[u] + 'q', positionKeys, u, (_, l) => position(l), positionKeys[u]);
      case 40:
      case 41:
      case 42: {
        const set = icons.map((_, t) => icons[(i + t) % 3]);
        if (i % 2) set.reverse();
        const unit = id === 40 ? set.slice(0, 2) : id === 41 ? [set[0], set[0], set[1]] : set;
        const n = unit.length * 2 - (i % unit.length),
          target = unit[n % unit.length];
        return choose(
          'patq',
          icons,
          icons.indexOf(target),
          (s) => pic(s),
          'lookpat',
          pattern([...range(n).map((t) => unit[t % unit.length]), '?']),
        );
      }
      case 43:
      case 44: {
        const length = id === 43,
          m = 2 + (i % 4),
          M = m + 1 + (i % 3);
        return choose(
          length ? ['longq', 'shortq'][v] : ['tallq', 'lowq'][v],
          [M, m],
          v,
          (n) => (length ? pencil(n) : tower(n)),
          length ? 'longhint' : 'tallhint',
        );
      }
      case 45: {
        const left = i % 4 < 2,
          side = (left ? 0 : 1) ^ v,
          objs = [
            ['apple', 'feather'],
            ['ball', 'feather'],
            ['ball', 'feather'],
          ][u];
        if (!left) objs.reverse();
        return choose(v ? 'lightq' : 'heavyq', objs, side, (s) => pic(s), 'updown', wrap(scale(left, objs)));
      }
      case 46:
        return choose(
          ['fullq', 'halfq', 'noneq'][u],
          ['full', 'half full', 'empty'],
          u,
          (_, l) => glass(l),
          'glasshint',
        );
      case 47: {
        const n = 2 + ((i * 3) % 7);
        return numeric('unitq', wrap(pencil(n, true), 'board ruler'), n, 'unit', 8);
      }
      case 48: {
        const n = [2, 5, 8, 1, 4, 6, 9, 11, 3, 7, 10, 12, 2][i];
        return ask(
          'what',
          wrap(clock(n)),
          opt(n + ' o’clock', tag(n)),
          [1, 3].map((d) => {
            const h = ((n + d - 1) % 12) + 1;
            return opt(h + ' o’clock', tag(h));
          }),
          'tick',
        );
      }
      case 49: {
        const arr = ['triangle', 'square', 'circle'],
          names = ['blue', 'red', 'green'],
          which = Math.floor(i / 2) % 3;
        const model = tiles(
          ...range(2).map((t) => shape(arr[v ? (t + which + 1) % 3 : which], v ? which : (t + which + 1) % 3)),
        );
        return choose(
          v ? 'colourq' : 'sortq',
          v ? names : arr,
          which,
          (_, t) => shape(arr[v ? (t + 1) % 3 : t], v ? t : (t + 2) % 3),
          v ? 'colour' : 'sort',
          model,
        );
      }
      case 50: {
        const votes = [
          [3, 1, 2],
          [2, 4, 3],
          [5, 1, 4],
          [2, 5, 3],
          [4, 2, 1],
          [3, 2, 5],
          [5, 4, 2],
          [1, 3, 4],
          [2, 3, 1],
          [1, 4, 5],
          [3, 1, 5],
          [4, 5, 2],
          [5, 3, 4],
        ][i];
        if (u === 2) return numeric('chartq', chart(votes), votes[0], 'chart', 5);
        return choose(
          u ? 'least' : 'most',
          ['star', 'apple', 'ball'],
          votes.indexOf((u ? Math.min : Math.max)(...votes)),
          (s) => pic(s),
          'votehint',
          chart(votes),
        );
      }
    }
  }
  const steps = id <= 21 ? early(number) : [...(learn ? worked() : []), ...range(learn ? 3 : 5).map(questions)];
  let step = 0,
    answers = [],
    miss = false,
    locked = false,
    finished = false;
  const current = () => steps[step];
  let context,
    playing = [],
    generation = 0,
    watcher;
  const buffers = new Map();
  function stop() {
    generation++;
    clearInterval(watcher);
    playing.forEach((s) => s.stop());
    playing = [];
    $('#listen').classList.remove('active');
  }
  async function sound(keys, repeatAfter = false) {
    stop();
    const token = generation;
    $('#audioNotice').textContent = '';
    try {
      context ??= new (window.AudioContext || window.webkitAudioContext)();
      await context.resume();
      const list = [keys].flat(),
        plan = repeatAfter ? [...list, 'yourturn', 6, 'repeat', ...list, 'good'] : list;
      const parts = await Promise.all(
        plan.map(async (key) => {
          if (typeof key === 'number') return key;
          const [file, start, length] = voice[key];
          if (!buffers.has(file))
            buffers.set(
              file,
              fetch('assets/k-maths/' + file + '.mp3')
                .then((r) => {
                  if (!r.ok) throw Error();
                  return r.arrayBuffer();
                })
                .then((b) => context.decodeAudioData(b))
                .catch((e) => {
                  buffers.delete(file);
                  throw e;
                }),
            );
          return [await buffers.get(file), start, length];
        }),
      );
      if (token !== generation) return;
      let when = context.currentTime + 0.04,
        pause,
        end;
      for (const part of parts) {
        if (typeof part === 'number') {
          pause = when;
          when += part;
          end = when;
          continue;
        }
        const [data, offset, length] = part,
          s = context.createBufferSource();
        s.buffer = data;
        s.connect(context.destination);
        s.start(when, offset, length);
        playing.push(s);
        when += length + 0.22;
      }
      $('#listen').classList.add('active');
      watcher = setInterval(() => {
        const t = context.currentTime;
        if (repeatAfter)
          cue.textContent =
            t >= end
              ? 'Let’s try again!'
              : t >= pause
                ? 'Now you try! · ' + Math.ceil(end - t)
                : current().caption;
        if (t >= when) {
          stop();
          if (repeatAfter) cue.textContent = current().caption;
        }
      }, 80);
    } catch {
      if (token === generation) {
        stop();
        $('#audioNotice').textContent = 'Audio paused. Tap Listen to try again.';
      }
    }
  }
  function button(label, act, style = 'primary') {
    const el = document.createElement('button');
    el.className = style;
    el.textContent = label;
    el.onclick = act;
    actions.append(el);
    return el;
  }
  function link(label, href) {
    const el = document.createElement('a');
    el.className = 'btn primary';
    el.href = href;
    el.textContent = label;
    actions.append(el);
  }
  function next() {
    stop();
    if (step === steps.length - 1) {
      if (learn) {
        location.href = url(id, 'practice');
        return;
      }
      finish();
      return;
    }
    step++;
    render(true);
  }
  function advance() {
    button(step < steps.length - 1 ? 'Next →' : learn ? 'Practice →' : 'See results', next);
  }
  function submit(ok, value, answer) {
    if (locked) return;
    const q = current();
    if (!test && !ok) {
      miss = true;
      status.textContent = voice[[q.hint].flat()[0]][3];
      sound(['trymore', ...[q.hint].flat()]);
      return;
    }
    locked = true;
    stop();
    answers[step] = { ok: ok && !miss, value, answer, question: q.title };
    status.textContent = test ? 'Answer saved.' : miss ? 'You got it!' : 'Well done!';
    if (!test) sound('nice');
    actions.querySelector('.check')?.remove();
    advance();
  }
  function setupBasket(q) {
    const goal = q.target,
      capacity = Math.max(goal + 2, 4),
      picked = new Set();
    work.innerHTML = '<div class="fruitTray"></div><div class="dropzone"><span>Basket</span><div></div></div>';
    const tray = $('.fruitTray'),
      zone = $('.dropzone'),
      box = $('.dropzone div');
    let suppress = 0;
    function update() {
      box.innerHTML = repeat(picked.size, () => pic('apple'));
      zone.querySelector('span').textContent = 'Basket' + (test ? '' : ' · ' + picked.size);
      status.textContent = '';
    }
    function toggle(el, i, onlyAdd = false) {
      if (locked) return;
      if (picked.has(i) && !onlyAdd) picked.delete(i);
      else picked.add(i);
      el.setAttribute('aria-pressed', picked.has(i));
      update();
    }
    range(capacity).forEach((i) => {
      const el = document.createElement('button');
      el.innerHTML = pic('apple');
      el.setAttribute('aria-label', 'Apple ' + (i + 1));
      el.setAttribute('aria-pressed', 'false');
      tray.append(el);
      el.onclick = (e) => {
        if (!e.detail || Date.now() > suppress) toggle(el, i);
      };
      el.onpointerdown = (e) => {
        if (locked) return;
        el.setPointerCapture(e.pointerId);
        const x = e.clientX,
          y = e.clientY;
        el.onpointermove = (m) => {
          el.style.transform = 'translate(' + (m.clientX - x) + 'px,' + (m.clientY - y) + 'px)';
          el.style.zIndex = '3';
        };
        el.onpointerup = (m) => {
          const r = zone.getBoundingClientRect();
          if (m.clientX >= r.left && m.clientX <= r.right && m.clientY >= r.top && m.clientY <= r.bottom) {
            toggle(el, i, true);
            suppress = Date.now() + 150;
          }
          el.onpointercancel();
        };
        el.onpointercancel = () => {
          el.onpointermove = null;
          el.style.transform = '';
          el.style.zIndex = '';
        };
      };
    });
    box.onclick = () => {
      if (!locked && picked.size) tray.children[[...picked].pop()].click();
    };
    update();
    button('Check', () => submit(picked.size === goal, picked.size, goal), 'primary check');
  }
  function setupTouch(n) {
    work.innerHTML =
      '<div class="counts">' +
      repeat(n, (i) => '<button aria-label="Apple ' + (i + 1) + '">' + pic('apple') + '</button>') +
      '</div>';
    let total = 0;
    work.querySelectorAll('button').forEach(
      (el) =>
        (el.onclick = () => {
          if (el.disabled) return;
          el.disabled = true;
          total++;
          el.innerHTML = total;
          sound('n' + total);
          if (total === n) {
            cue.textContent = n + ' apples!';
            advance();
          }
        }),
    );
  }
  const strokes = [
    ['M50 13 C0 13 0 147 50 147 C100 147 100 13 50 13'],
    ['M50 12V147'],
    ['M15 46 C15 0 86 0 85 46 Q85 67 15 147 H88'],
    ['M17 34 C45 -10 125 25 48 75 C118 76 80 180 14 134'],
    ['M62 15 L10 104 H92', 'M71 54V147'],
    ['M84 15 H23 L17 73 C95 31 115 174 15 140'],
    ['M73 13 Q15 56 15 107 C15 161 86 162 86 107 C86 57 20 69 15 107'],
    ['M12 15 H88 L32 147'],
    ['M48 77 C-54 4 151 -19 48 77 C-55 153 155 182 48 77'],
    ['M83 53 C83 0 14 0 14 53 C14 107 83 101 83 53 Q82 116 24 148'],
  ];
  function setupTrace(n) {
    const digits = String(n).split(''),
      w = digits.length * 112;
    work.innerHTML =
      '<svg class="trace" aria-label="Trace ' +
      n +
      '" viewBox="0 0 ' +
      w +
      ' 162">' +
      digits
        .map((d, i) =>
          strokes[d]
            .map((path) => '<path transform="translate(' + (i * 112 + 6) + ' 0)" d="' + path + '"/>')
            .join(''),
        )
        .join('') +
      '<circle r="8" fill="#00836b"/></svg>';
    const box = $('.trace'),
      dot = box.querySelector('circle'),
      paths = [...box.querySelectorAll('path')];
    let at = 0,
      distance = 0,
      drag = false;
    function point(len) {
      const p = paths[at].getPointAtLength(len);
      return { x: p.x + paths[at].transform.baseVal[0].matrix.e, y: p.y };
    }
    function paint() {
      const p = point(distance);
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
      paths[at].style.strokeDasharray = distance + ' 999';
    }
    function reset() {
      at = distance = 0;
      drag = false;
      paths.forEach((p) => {
        p.style.strokeDasharray = '0 999';
      });
      paint();
    }
    for (const path of paths) {
      const bg = path.cloneNode();
      bg.classList.add('under');
      box.prepend(bg);
    }
    reset();
    function move(e) {
      if (!drag || at === paths.length) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(box.getScreenCTM().inverse());
      const length = paths[at].getTotalLength();
      let best = distance,
        min = 17;
      for (let d = distance; d <= Math.min(length, distance + 30); d++) {
        const pt = point(d),
          delta = Math.hypot(p.x - pt.x, p.y - pt.y);
        if (delta < min) {
          best = d;
          min = delta;
        }
      }
      distance = best;
      paint();
      if (distance > length - 6) {
        paths[at].style.strokeDasharray = 'none';
        at++;
        distance = 0;
        drag = false;
        if (at === paths.length) {
          dot.remove();
          sound('nice');
          cue.textContent = 'Well done!';
          actions.querySelector('.reset')?.remove();
          actions.querySelector('.skip')?.remove();
          advance();
        } else paint();
      }
    }
    box.onpointerdown = (e) => {
      if (at === paths.length) return;
      box.setPointerCapture(e.pointerId);
      drag = true;
      move(e);
    };
    box.onpointermove = move;
    box.onpointerup = box.onpointercancel = () => (drag = false);
    button('Start again', reset, 'reset');
    button('Skip tracing', next, 'skip');
  }
  function listen() {
    if (finished) {
      sound(test ? 'well' : 'practice');
      return;
    }
    const q = current();
    sound(q.voice, !!q.caption && step === 0);
  }
  function render(auto) {
    stop();
    locked = false;
    miss = false;
    const q = current();
    $('#step').textContent = step + 1 + ' of ' + steps.length;
    bar.max = steps.length;
    bar.value = step + 1;
    heading.textContent = q.title;
    work.innerHTML = q.html || '';
    actions.replaceChildren();
    cue.textContent = q.caption || '';
    status.textContent = '';
    $('#audioNotice').textContent = '';
    if (learn && step)
      button(
        'Back',
        () => {
          step--;
          render(true);
        },
        'back',
      );
    if (q.kind === 'trace') setupTrace(q.target);
    else if (q.kind === 'touch') setupTouch(q.target);
    else if (q.kind === 'basket') setupBasket(q);
    else if (q.options) {
      const row = document.createElement('div');
      row.className = 'row answers' + (id === 43 ? ' pencils' : '') + ' q' + id;
      work.append(row);
      q.options.forEach((o) => {
        const el = document.createElement('button');
        el.className = 'tile';
        el.innerHTML = o.html;
        el.setAttribute('aria-label', o.label);
        row.append(el);
        el.onclick = () => {
          if (locked) return;
          submit(o === q.right, o.label, q.right.label);
          el.setAttribute('aria-pressed', 'true');
          if (locked) row.querySelectorAll('button').forEach((b) => (b.disabled = true));
          else {
            el.disabled = true;
            el.classList.add('retry');
            el.removeAttribute('aria-pressed');
          }
        };
      });
    } else {
      work.querySelectorAll('[data-key]').forEach(
        (el) =>
          (el.onclick = () => {
            cue.textContent = q.caption;
            sound(el.dataset.key);
          }),
      );
      advance();
    }
    if (q.caption && step === 0) {
      work.querySelectorAll('[data-key]').forEach((el) => {
        el.dataset.sound = '';
        const icon = $('#listen svg').cloneNode(true);
        icon.classList.add('speaker');
        el.append(icon);
      });
    }
    if (auto) {
      heading.focus({ preventScroll: true });
      $('article').scrollIntoView({ block: 'start' });
      listen();
    }
  }
  function finish() {
    finished = true;
    stop();
    const score = answers.filter((x) => x.ok).length;
    $('#step').textContent = 'Done';
    heading.textContent = score + ' out of 5';
    cue.textContent = test ? 'Test complete!' : 'First try score';
    status.textContent = '';
    work.innerHTML = '<div class="stars">' + '⭐'.repeat(Math.max(0, score - 2)) + '</div>';
    answers.forEach((a, i) => {
      const q = steps[i],
        el = document.createElement('div');
      el.className = 'review';
      el.innerHTML =
        '<p>' +
        (i + 1) +
        '. ' +
        a.question +
        '</p>' +
        (q.html || '') +
        '<p>' +
        (test ? 'You chose ' + a.value + '. ' : a.ok ? 'First try! ' : 'After practice. ') +
        'Answer: ' +
        a.answer +
        '.</p>';
      if (q.right) el.innerHTML += wrap(q.right.html, 'solution');
      else if (q.kind === 'basket') el.innerHTML += wrap(objects(q.target), 'solution');
      const replay = document.createElement('button');
      replay.textContent = 'Listen';
      replay.onclick = () => sound(q.voice);
      el.append(replay);
      work.append(el);
    });
    try {
      const k = 'acorn.k.maths.' + id + '.' + mode;
      sessionStorage.setItem(k, Math.max(score, Number(sessionStorage.getItem(k)) || 0));
    } catch {}
    actions.replaceChildren();
    link('Learn again', url(id));
    link('More practice', url(id, 'practice'));
    link(test ? 'Retry test' : 'Try the test →', url(id, 'test'));
    if (test && id < 50) link('Next lesson →', url(id + 1));
    $('article').scrollIntoView();
    heading.focus({ preventScroll: true });
    listen();
  }
  $('h1').textContent = titles[id];
  document.title = titles[id] + ' · Kindergarten Maths | Acorn & Shine';
  $('#section').textContent = learn ? 'First steps' : test ? 'Test' : 'Practice';
  document.querySelectorAll('nav a').forEach((el) => {
    const m = el.textContent.toLowerCase();
    el.href = url(id, m);
    if (m === mode) el.setAttribute('aria-current', 'page');
  });
  const forward = $('footer a:last-child');
  forward.href = id === 50 ? 'subject.html?year=K&subject=maths#topics' : url(id + 1);
  forward.textContent = id === 50 ? 'Finish →' : titles[id + 1] + ' →';
  $('#listen').onclick = listen;
  window.addEventListener('pagehide', stop);
  render(false);
})();
