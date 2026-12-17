// Guided audio edited from Kyutai Pocket TTS, https://huggingface.co/kyutai/pocket-tts
// via https://huggingface.co/csukuangfj2/sherpa-onnx-pocket-tts-int8-2026-01-26
// https://creativecommons.org/licenses/by/4.0/
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const mode = new URLSearchParams(location.search).get('mode');
  const test = mode === 'test',
    practice = mode === 'practice',
    learn = !test && !practice;
  const section = learn ? 'learn' : mode;
  const names = { learn: 'First steps', practice: 'Practice', test: 'Test' };
  const photo = (key, x = 0, y = 0, w = 100, h = w, fit = 'xMidYMid meet') =>
    `<image href="assets/k-maths/art/${key}.webp?v=2" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}"/>`;
  const art = Object.fromEntries(
    ['apple', 'dog', 'ball', 'star', 'fish', 'flower', 'feather'].map((k) => [k, photo(k)]),
  );
  art.dog = photo('dog').replace('k-maths/art/', 'k-art/');
  art.dot = '<circle cx="50" cy="50" r="33" fill="#3631ae"/>';
  const pic = (key) => '<svg class="pic" aria-hidden="true" viewBox="0 0 100 100">' + art[key] + '</svg>';
  const speaker = $('#listen svg').cloneNode(true);
  speaker.classList.add('speaker');
  const items = {
    intro: ['Meet number 1', 'intro'],
    show: ['One of each', 'show'],
    find: ['Can you find the number 1?', 'find', 'number'],
    apples: ['Which box has one apple?', 'apples', 'group', 'apple'],
    trace: ['Trace the number 1', 'line', 'trace'],
    basket: ['Put one apple in the basket.', 'basket', 'basket', 'apple'],
    stars: ['Which box has one star?', 'stars', 'group', 'star'],
    balls: ['How many balls can you see?', 'balls', 'number', 'ball'],
    take: ['Put one star in the basket.', 'take', 'basket', 'star'],
    dogs: ['Which box has one dog?', 'dogs', 'group', 'dog'],
    fish: ['How many fish can you see?', 'fish', 'number', 'fish'],
    flowers: ['Which box has one flower?', 'flowers', 'group', 'flower'],
    match: ['Which number matches the picture?', 'match', 'number', 'apple'],
    testtake: ['Put one ball in the basket.', 'testtake', 'basket', 'ball'],
    dots: ['Which card has just one dot?', 'dots', 'group', 'dot'],
  };
  const steps = learn
    ? ['intro', 'show', 'find', 'apples', 'trace', 'basket']
    : practice
      ? ['find', 'stars', 'balls', 'take', 'dogs']
      : ['fish', 'flowers', 'match', 'testtake', 'dots'];
  const work = $('#work'),
    cue = $('#cue'),
    status = $('#status'),
    actions = $('#actions');
  let index = 0,
    clip,
    missed,
    locked,
    order,
    cleanup = () => {};
  const answers = [];
  $('nav a[href="?mode=' + section + '"]').setAttribute('aria-current', 'page');
  $('#section').textContent = names[section];
  $('progress').max = steps.length;
  function stop() {
    if (clip) clip.pause();
    clip = null;
    work.querySelectorAll('.playing').forEach((b) => b.classList.remove('playing'));
    cue.textContent = '';
    $('#listen').removeAttribute('aria-pressed');
  }
  function speak(key) {
    stop();
    $('#audioNotice').textContent = '';
    const sound = (clip = new Audio(['yes', 'good'].includes(key) ? 'assets/shared-voice/739a6e75bfe175.mp3' : 'assets/k-maths/one/' + key + '.mp3'));
    const update = () => {
      if (clip !== sound) return;
      const t = sound.currentTime;
      let highlight = key;
      if (key === 'intro') {
        const remaining = 11.155 - t;
        cue.textContent =
          t < 4.1
            ? 'Listen'
            : remaining > 6
              ? 'Now you try!'
              : remaining > 0
                ? 'Now you try! · ' + Math.ceil(remaining)
                : t < 16.6
                  ? 'Let’s try again!'
                  : 'Well done!';
        highlight =
          t < 2.1
            ? 'one'
            : t < 3.25
              ? 'apple'
              : t < 4
                ? 'one'
                : t < 12.9
                  ? ''
                  : t < 14.8
                    ? 'one'
                    : t < 16
                      ? 'apple'
                      : 'one';
      }
      if (key === 'show') highlight = t < 1.34 ? 'apple' : t < 2.7 ? 'dog' : t < 4 ? 'ball' : '';
      work
        .querySelectorAll('[data-sound]')
        .forEach((b) => b.classList.toggle('playing', b.dataset.sound === highlight));
    };
    const failed = () => {
      if (clip !== sound) return;
      stop();
      $('#audioNotice').textContent = 'Sound unavailable. Tap Listen to try again.';
    };
    sound.onplaying = update;
    sound.ontimeupdate = update;
    sound.onended = () => {
      if (clip === sound) stop();
    };
    sound.onerror = failed;
    sound.play().catch(failed);
  }
  window.addEventListener('km-song-open', stop);
  window.addEventListener('pagehide', stop);
  function button(parent, label, style, action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = style;
    b.innerHTML = label;
    b.onclick = action;
    parent.append(b);
    return b;
  }
  function link(mode, label, primary = false) {
    const a = document.createElement('a');
    a.className = 'btn' + (primary ? ' primary' : '');
    a.href = '?mode=' + mode;
    a.textContent = label;
    actions.append(a);
  }
  function next() {
    if (learn && index === steps.length - 1) {
      link('practice', 'Practice →', true);
      return;
    }
    const last = index === steps.length - 1;
    button(actions, last ? 'See results' : 'Next →', 'primary', () => {
      if (last) finish();
      else {
        index++;
        render(true);
      }
    });
  }
  function hint() {
    const [, , kind, object] = items[steps[index]];
    const [message, key] =
      kind === 'number' && !object
        ? ['Look for the line that goes straight down.', 'digit']
        : kind === 'group'
          ? ['Look for a picture all by itself.', 'look']
          : ['Point to each one as you count.', 'point'];
    status.textContent = message;
    speak(key);
  }
  function submit(value, chosen) {
    if (locked) return;
    const right = value === 1;
    if (!right && !test) {
      missed = true;
      if (chosen) chosen.disabled = true;
      if (!value) {
        status.textContent = 'The basket is empty. Tap one picture.';
        speak('more');
      } else if (!chosen) {
        status.textContent = 'Take one out. Then count again.';
        speak('less');
      } else hint();
      return;
    }
    locked = true;
    answers[index] = { value, right, first: right && !missed };
    cleanup();
    work.querySelectorAll('button').forEach((b) => (b.disabled = true));
    if (chosen) chosen.setAttribute('aria-pressed', 'true');
    actions.querySelectorAll('.temporary').forEach((b) => b.remove());
    if (test) {
      status.textContent = 'Answer saved.';
      stop();
    } else {
      status.textContent = 'Yes! Just one.';
      speak('yes');
    }
    next();
    actions.lastElementChild.focus({ preventScroll: true });
  }
  function row(style = '') {
    const r = document.createElement('div');
    r.className = 'row ' + style;
    work.append(r);
    return r;
  }
  function show(intro) {
    const r = row(intro ? 'intro' : 'examples');
    const cards = intro ? ['one', 'apple'] : ['apple', 'dog', 'ball'];
    cards.forEach((k) => {
      const label = k === 'one' ? 'One' : 'One ' + k;
      const tile = button(r, (k === 'one' ? '<span class="digit">1</span>' : pic(k)) + label, 'tile', () =>
        speak(k),
      );
      tile.dataset.sound = k;
      tile.append(speaker.cloneNode(true));
    });
    status.textContent = intro ? 'This is number 1. One apple.' : 'Tap each picture. Say it with me!';
    next();
  }
  function choices(kind, obj) {
    if (kind === 'number' && obj)
      work.innerHTML =
        '<div role="img" aria-label="One ' +
        obj +
        '">' +
        pic(obj).replace('class="pic"', 'class="pic model"') +
        '</div>';
    order = [1, 2, 3];
    for (let i = 2; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const r = row();
    order.forEach((n) => {
      const group = kind === 'group';
      const b = button(r, group ? pic(obj).repeat(n) : String(n), 'tile ' + (group ? 'group' : 'choice'), () =>
        submit(n, b),
      );
      if (group) b.setAttribute('aria-label', n + ' ' + obj + (n > 1 ? 's' : ''));
    });
    if (practice) button(actions, 'Hint', 'temporary', hint);
  }
  function basket(key) {
    const selected = new Set(),
      tray = row('tray');
    const drop = button(work, 'Basket', 'basket', () => {
      if (selected.size) toggle([...selected].pop(), false);
    });
    drop.setAttribute('aria-label', 'Basket. Tap to remove the last item.');
    const tokens = [];
    function toggle(i, on) {
      if (locked) return;
      if (on) selected.add(i);
      else selected.delete(i);
      tokens[i].setAttribute('aria-pressed', String(on));
      drop.innerHTML = pic(key).repeat(selected.size) || 'Basket';
      drop.setAttribute('aria-label', 'Basket with ' + selected.size + ' items. Tap to remove one.');
      status.textContent = 'Tap Check when you are ready.';
    }
    let drag = null;
    cleanup = () => {
      drag?.ghost.remove();
      drag = null;
    };
    for (let i = 0; i < 3; i++) {
      const b = button(tray, pic(key), 'token', (e) => {
        if (e.detail && b.skipClick) {
          b.skipClick = false;
          return;
        }
        toggle(i, !selected.has(i));
      });
      b.setAttribute('aria-label', key + ' ' + (i + 1));
      b.setAttribute('aria-pressed', 'false');
      tokens.push(b);
      b.onpointerdown = (e) => {
        if (locked || drag || !e.isPrimary) return;
        b.skipClick = false;
        if (selected.has(i)) return;
        b.setPointerCapture(e.pointerId);
        const ghost = b.firstElementChild.cloneNode(true);
        ghost.classList.add('ghost');
        ghost.style.display = 'none';
        document.body.append(ghost);
        drag = { ghost, x: e.clientX, y: e.clientY, id: e.pointerId };
      };
      b.onpointermove = (e) => {
        if (drag?.id !== e.pointerId || Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
        b.skipClick = true;
        Object.assign(drag.ghost.style, {
          display: 'block',
          left: e.clientX + 'px',
          top: e.clientY + 'px',
        });
      };
      b.onpointerup = (e) => {
        if (drag?.id !== e.pointerId) return;
        if (b.skipClick && drop.contains(document.elementFromPoint(e.clientX, e.clientY))) toggle(i, true);
        cleanup();
      };
      b.onpointercancel = cleanup;
    }
    status.textContent = 'Tap or drag. Tap again to take one out.';
    button(actions, 'Check', 'primary temporary', () => submit(selected.size));
  }
  function trace() {
    work.innerHTML =
      '<canvas width="600" height="330" aria-label="Trace from the green dot down to the bottom"></canvas>';
    const pad = $('canvas'),
      ctx = pad.getContext('2d');
    let active = false,
      depth = 50;
    const draw = () => {
      ctx.clearRect(0, 0, 600, 330);
      ctx.strokeStyle = '#e1e0ff';
      ctx.lineCap = 'round';
      ctx.lineWidth = 66;
      ctx.beginPath();
      ctx.moveTo(300, 50);
      ctx.lineTo(300, 280);
      ctx.stroke();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#7974c6';
      ctx.setLineDash([6, 13]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(300, 50);
      ctx.lineTo(300, depth);
      ctx.lineWidth = 28;
      ctx.strokeStyle = '#007a69';
      ctx.stroke();
      ctx.fillStyle = '#007a69';
      ctx.beginPath();
      ctx.arc(300, depth, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#392daf';
      ctx.font = 'bold 64px Arial';
      ctx.fillText('↓', 361, 178);
    };
    draw();
    status.textContent = 'Start at the green dot. Go down.';
    const move = (e) => {
      if (!active) return;
      const rect = pad.getBoundingClientRect();
      const x = ((e.clientX - rect.left) * 600) / rect.width,
        y = ((e.clientY - rect.top) * 330) / rect.height;
      if (Math.abs(x - 300) > 56 || y > depth + 72) {
        active = false;
        status.textContent = 'Follow the line down to the bottom.';
        speak('tracehint');
        return;
      }
      depth = Math.max(depth, Math.min(y, 280));
      draw();
      if (depth >= 263) {
        depth = 280;
        draw();
        active = false;
        status.textContent = 'Well done!';
        speak('good');
      }
    };
    pad.onpointerdown = (e) => {
      pad.setPointerCapture(e.pointerId);
      active = true;
      move(e);
    };
    pad.onpointermove = move;
    pad.onpointerup = pad.onpointercancel = () => {
      active = false;
    };
    button(actions, 'Clear', '', () => {
      stop();
      depth = 50;
      draw();
      status.textContent = 'Start at the green dot. Go down.';
    });
    next();
  }
  function render(autoplay) {
    stop();
    cleanup();
    cleanup = () => {};
    missed = false;
    locked = false;
    const id = steps[index],
      [label, key, kind, obj] = items[id];
    $('#step').textContent = index + 1 + ' of ' + steps.length;
    $('progress').value = index + 1;
    $('h2').textContent = label;
    work.replaceChildren();
    status.textContent = '';
    actions.replaceChildren();
    $('#audioNotice').textContent = '';
    if (learn && index > 0)
      button(actions, '← Back', 'back', () => {
        index--;
        render(true);
      });
    if (!kind) show(id === 'intro');
    else if (kind === 'basket') basket(obj);
    else if (kind === 'trace') trace();
    else choices(kind, obj);
    $('#listen').onclick = () => speak(key);
    if (autoplay) {
      $('h2').focus({ preventScroll: true });
      $('article').scrollIntoView({ block: 'nearest' });
      speak(key);
    } else if (learn) cue.textContent = 'You try!';
  }
  function finish() {
    stop();
    cleanup();
    work.replaceChildren();
    actions.replaceChildren();
    const score = answers.filter((a) => a.first).length;
    const stars = score === 5 ? 3 : score >= 4 ? 2 : score === 3 ? 1 : 0;
    $('h2').textContent = (test ? 'Test' : 'Practice') + ' complete';
    const key = test ? 'done' : 'finish';
    $('#listen').onclick = () => speak(key);
    speak(key);
    work.innerHTML =
      '<div class="stars">' +
      '⭐'.repeat(stars) +
      '</div><p>' +
      score +
      ' out of 5' +
      (practice ? ' on your first try' : '') +
      '</p>';
    status.textContent =
      score === 5 ? 'Wonderful work!' : practice ? 'You solved all five.' : 'Let’s practise together.';
    answers.forEach((a, i) => {
      if (a.first) return;
      const [title, , kind, obj] = items[steps[i]];
      const item = document.createElement('div');
      item.className = 'review';
      item.innerHTML =
        '<p>' +
        title +
        '</p>' +
        (test ? 'You chose ' + a.value + '. ' : '') +
        'Answer: 1 ' +
        (obj ? pic(obj) : '');
      work.append(item);
    });
    try {
      const key = 'acorn.k.maths.one.' + section;
      sessionStorage.setItem(key, String(Math.max(score, Number(sessionStorage.getItem(key)) || 0)));
    } catch {}
    link('learn', 'Learn again');
    link('practice', 'More practice');
    link('test', test ? 'Retry test' : 'Try the test →', true);
    $('h2').focus();
    $('article').scrollIntoView({ block: 'start' });
  }
  render(false);
})();
