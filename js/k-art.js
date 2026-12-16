// Shared Kindergarten illustrations. Preserve text for game logic and speech.
(() => {
  const q = new URLSearchParams(location.search);
  const page = location.pathname.split('/').pop();
  let year = q.get('year') || q.get('grade') || document.body.dataset.year;
  if (page === 'play-and-learn.html' && !/^[1-6]$/.test(year)) year = 'K';
  if (page === 'subject.html') year = document.body.dataset.mathsYear || year;
  if (year !== 'K') return;
  const root = 'assets/k-art/';
  const names = {
    '🐜': 'ant',
    '🐻': 'bear',
    '🐈': 'cat',
    '🐱': 'cat',
    '🐶': 'dog',
    '🐕': 'dog',
    '🦆': 'duck',
    '🐘': 'elephant',
    '🐸': 'frog',
    '🐐': 'goat',
    '🐴': 'horse',
    '🐛': 'insect',
    '🪼': 'jellyfish',
    '🐨': 'koala',
    '🦁': 'lion',
    '🐒': 'monkey',
    '🐙': 'octopus',
    '🦦': 'otter',
    '🐷': 'pig',
    '🐖': 'pig',
    '🐇': 'rabbit',
    '🐍': 'snake',
    '🐯': 'tiger',
    '🐢': 'turtle',
    '🐳': 'whale',
    '🦊': 'fox',
    '🦓': 'zebra',
    '🐊': 'alligator',
    '🐄': 'cow',
    '🦍': 'gorilla',
    '🐆': 'jaguar',
    '🦘': 'kangaroo',
    '🐭': 'mouse',
    '🐂': 'ox',
    '🦜': 'parrot',
    '🐔': 'hen',
    '🦇': 'bat',
    '🐦': 'bird',
    '🐥': 'chick',
    '🐤': 'chick',
    '🐣': 'hatching',
    '🐑': 'sheep',
    '🐝': 'bee',
    '🐪': 'camel',
    '🐬': 'dolphin',
    '🐼': 'panda',
    '🐿': 'squirrel',
    '🦋': 'butterfly',
    '🕷': 'spider',
    '🦀': 'crab',
    '🦄': 'unicorn',
    '🧸': 'teddy',
    '🧝': 'elf',
    '🤐': 'zip',
    '🐟': 'fish',
    '🐠': 'fish',
    '🍎': 'apple',
    '🪶': 'feather',
    '⭐': 'star',
  };
  const shared = new Set(['fish', 'apple', 'feather', 'star']);
  const file = (name) =>
    (shared.has(name) ? 'assets/k-maths/art/' : root) + name + '.webp';
  const pattern = new RegExp(
    '[' + Object.keys(names).join('') + ']\\uFE0F?',
    'gu',
  );
  const banners = {
    'english-homepages/K-1.webp': 'cat',
    'english-homepages/K-hero.webp': 'bird',
    'general-knowledge-homepages/K-1.webp': 'kangaroo',
    'general-knowledge-homepages/K-2.webp': 'cockatoo',
  };
  const css = document.createElement('style');
  css.textContent = `
 .k-figure{display:inline-block;flex:0 0 auto;position:relative;vertical-align:middle;width:1.17em;height:1.17em;line-height:1;pointer-events:none;max-width:100%;background:var(--figure) center center/contain no-repeat}
 .k-figure>span{font-size:0;position:absolute;overflow:hidden;width:1px;height:1px;clip-path:inset(50%)}
 .ke-model .k-figure{width:1.42em;height:1.42em}
 .ke-model .ke-art .k-figure{width:1.14em;height:1.14em}
 .ke-choices .k-figure{width:1.5em;height:1.5em}
 .ke-room .ke-cards .ke-art:has(.k-figure){width:clamp(64px,18vw,118px);max-width:100%;height:auto;line-height:1}
 .ke-room .ke-cards .ke-art .k-figure{width:100%;height:auto;aspect-ratio:1}
 .ke-room .ke-model>.k-figure,.ke-room .ke-model>span:not(.ke-art)>.k-figure{width:clamp(55px,16vw,100px);height:auto;aspect-ratio:1}
 .ke-room .ke-cards .ke-example:has(.k-figure),.ke-room .ke-cards .ke-form:has(.k-figure){padding-top:clamp(38px,5vw,54px)}
 #board .big .k-figure{width:clamp(100px,24vw,150px);height:auto;aspect-ratio:1}
 #board .choices.labels .k-figure{width:clamp(36px,10vw,56px);height:auto;aspect-ratio:1}
 .ke-quick .k-figure{min-width:30px;min-height:30px}
 #board .k-figure{max-width:100%}
 #board .grid .k-figure{width:1.35em;height:1.35em}
 .k-illustrated{box-sizing:border-box;object-fit:contain!important;object-position:center!important;padding:6px!important;background:linear-gradient(130deg,#fff8e4,#e5f6ed)}
 .maths-hero .k-illustrated{max-height:330px}
 .early-hero .k-illustrated{max-height:260px}
 .maths-topic .k-illustrated{background:linear-gradient(120deg,#eef6fd,#f6edff)}
 `;
  document.head.append(css);
  function banner(img) {
    const path = img.getAttribute('src')?.split('assets/')[1]?.split('?')[0];
    if (!Object.hasOwn(banners, path)) return;
    img.classList.add('k-illustrated');
    img.src = file(banners[path]);
  }
  function replace(text) {
    const parent = text.parentElement;
    if (
      !parent ||
      parent.closest(
        'script,style,svg,textarea,option,.k-figure,[contenteditable]',
      )
    )
      return;
    const value = text.data;
    let at = 0;
    const f = document.createDocumentFragment();
    for (const m of value.matchAll(pattern)) {
      if (m.index > at) f.append(value.slice(at, m.index));
      const fig = document.createElement('span'),
        original = document.createElement('span');
      const name = names[Array.from(m[0])[0]];
      fig.className = 'k-figure';
      fig.dataset.animal = name;
      fig.style.setProperty('--figure', 'url("' + file(name) + '")');
      original.textContent = m[0];
      fig.append(original);
      f.append(fig);
      at = m.index + m[0].length;
    }
    if (!at) return;
    if (at < value.length) f.append(value.slice(at));
    text.replaceWith(f);
  }
  function update(node) {
    if (!node.isConnected) return;
    if (node.nodeType === 3) {
      replace(node);
      return;
    }
    if (node.nodeType !== 1 || node.matches('.k-figure,script,style,svg'))
      return;
    if (node.matches('img')) banner(node);
    node.querySelectorAll('img').forEach(banner);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(replace);
  }
  update(document.body);
  new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'characterData') replace(change.target);
      else change.addedNodes.forEach(update);
    }
  }).observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
  });
})();
