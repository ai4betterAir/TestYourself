(() => {
  const titles = [
    '',
    ...Array.from({ length: 10 }, (_, i) => 'Meet Number ' + (i + 1)),
    'Meet Zero',
    ...Array.from({ length: 10 }, (_, i) => 'Meet Number ' + (i + 11)),
    'Count a collection',
    'One before',
    'One after',
    'The missing number',
    'More',
    'Fewer',
    'The same number',
    'Add up to 5',
    'Add up to 10',
    'Take away within 5',
    'Take away within 10',
    'Make 10',
    'Share equally',
    'Circles and squares',
    'Triangles and rectangles',
    'Sides and corners',
    'Solid shapes',
    'Above, below and inside',
    'Taking turns',
    'Two the same, one different',
    'Three in a row',
    'Longer and shorter',
    'Taller and shorter',
    'Heavier and lighter',
    'Full, half full and empty',
    'Measure with blocks',
    'Time to the hour',
    'Sort by shape and colour',
    'Read a picture graph',
  ];
  const url = (i, mode = 'learn') =>
    i === 1
      ? 'kindergarten-number-one.html?mode=' + mode
      : 'kindergarten-maths.html?lesson=' + i + '&mode=' + mode;
  // First lesson in each topic, in the order of the six subject cards.
  const starts = [1, 23, 29, 35, 40, 43];

  function directory(main) {
    main.querySelector('.maths-practice')?.remove();
    main.querySelectorAll('.maths-topic').forEach((card, index) => {
      if (starts[index]) card.href = url(starts[index]);
    });
    function openBookmark() {
      const index = starts.findIndex((_, i) => location.hash === '#unit-' + i);
      if (index >= 0) location.replace(url(starts[index]));
    }
    window.addEventListener('hashchange', openBookmark);
    openBookmark();
  }

  const songStarts = [1, 12, 22, 23, 26, 29, 31, 33, 34, 35, 38, 40, 43, 45, 48, 49];
  const songFor = id => songStarts.filter(first => id >= first).length;
  function lessonBar(source) {
    const params = new URLSearchParams(location.search);
    const id = source === '1' ? 1 : Number(params.get('lesson'));
    if (!Number.isInteger(id) || id < 1 || id >= titles.length) return;
    const unit = starts.reduce((index, first, i) => first <= id ? i : index, 0);
    const counting = unit === 0;
    // Zero is stored after 10. The separate collection activity stays in the footer.
    const lessons = counting
      ? [11, ...Array.from({length: 20}, (_, i) => i < 10 ? i + 1 : i + 2)]
      : Array.from({length: (starts[unit + 1] ?? titles.length) - starts[unit]}, (_, i) => starts[unit] + i);
    const mode = ['practice', 'test'].includes(params.get('mode')) ? params.get('mode') : 'learn';
    // Both views share the same lesson and keep the child's place.
    const song = songFor(id);
    const heading = document.querySelector('.heading');
    const tabs = document.createElement('div');
    tabs.className = 'km-tabs';
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', 'Learning view');
    tabs.innerHTML = '<button type="button" aria-pressed="true">Learn</button><button type="button" class="km-sing" aria-pressed="false">♫ Sing &amp; Learn</button>';
    const [learn, sing] = tabs.children;
    const lesson = document.querySelector('article');
    const panel = document.createElement('div');
    panel.hidden = true;
    lesson.after(panel);
    const activities = heading.querySelector('nav');
    const learnLink = activities.querySelector('a');
    learnLink.hidden = true;
    if (mode !== 'learn') {
      learn.setAttribute('aria-pressed','false');
      activities.querySelector('a[href="?mode=' + mode + '"]').onclick = event => {
        event.preventDefault();
        switchView(false);
      };
    }
    heading.classList.add('km-views');
    tabs.insertBefore(activities,sing);
    let frame;
    function switchView(singing) {
      if (singing && !frame) {
        frame = document.createElement('iframe');
        frame.className = 'km-player';
        frame.title = 'Sing and learn maths';
        frame.src = 'counting-songs.html?song=' + song + '&from=' + id + '&mode=' + mode + '&embed=1';
        panel.append(frame);
      }
      if (singing) window.dispatchEvent(new Event('km-song-open'));
      else frame?.contentDocument?.querySelector('audio')?.pause();
      strip.querySelectorAll('a').forEach(link => {
        const target = new URL(link.href);
        if (singing) target.searchParams.set('view','song');
        else target.searchParams.delete('view');
        link.href = target.href;
      });
      tabs.classList.toggle('km-singing',singing);
      panel.hidden = !singing;
      lesson.hidden = singing;
      learn.setAttribute('aria-pressed', String(!singing && mode === 'learn'));
      sing.setAttribute('aria-pressed', String(singing));
    }
    learn.onclick = () => {
      if (mode === 'learn') switchView(false);
      else location.href = url(id);
    };
    sing.onclick = () => switchView(true);
    const bar = document.createElement('div');
    bar.className = 'km-bar';
    bar.setAttribute('role', 'navigation');
    bar.setAttribute('aria-label', counting ? 'Choose a number' : 'Choose a subtopic');
    const strip = document.createElement('div');
    strip.className = counting ? 'km-strip' : 'km-strip km-subtopics';
    let pageSize;
    const arrow = (direction) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = direction < 0 ? '‹' : '›';
      button.setAttribute('aria-label', direction < 0 ? 'Show previous lessons' : 'Show next lessons');
      button.onclick = () => {
        const distance = counting
          ? 46 * Math.max(1, Math.floor(strip.clientWidth / 46) - 1)
          : pageSize * (strip.children[1].offsetLeft - strip.children[0].offsetLeft);
        strip.scrollBy({left: direction * distance});
      };
      return button;
    };
    const left = arrow(-1), right = arrow(1);
    bar.append(left, strip, right);
    let selected;
    lessons.forEach((lesson, n) => {
      const link = document.createElement('a');
      link.href = url(lesson, mode);
      link.textContent = counting ? String(n) : titles[lesson];
      link.setAttribute('aria-label', titles[lesson]);
      if (lesson === id) {
        link.setAttribute('aria-current', 'page');
        selected = link;
      }
      strip.append(link);
    });
    const toolbar = document.createElement('div');
    toolbar.className = 'km-toolbar';
    toolbar.append(tabs, bar);
    lesson.before(toolbar);
    if (id < 21) {
      const collection = document.createElement('a');
      collection.href = url(22, mode);
      collection.textContent = titles[22];
      const footer = document.querySelector('footer');
      footer.classList.add('km-footer');
      footer.lastElementChild.before(collection);
    }
    function update() {
      left.disabled = strip.scrollLeft < 1;
      right.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
    }
    function fit() {
      left.hidden = right.hidden = true;
      if (counting) {
        left.hidden = right.hidden = strip.scrollWidth <= strip.clientWidth;
      } else {
        // Show whole labels, including when the arrows take up space.
        const fits = strip.clientWidth >= lessons.length * 110 - 4;
        left.hidden = right.hidden = fits;
        pageSize = fits ? lessons.length : Math.max(1, Math.floor((strip.clientWidth + 4) / 110));
        strip.style.setProperty('--label-width', ((strip.clientWidth + 4) / pageSize - 4) + 'px');
      }
      if (selected) {
        strip.scrollLeft = counting
          ? selected.offsetLeft + (selected.offsetWidth - strip.clientWidth) / 2
          : strip.children[Math.max(0, lessons.indexOf(id) - Math.floor(pageSize / 2))].offsetLeft;
      }
      update();
    }
    strip.addEventListener('scroll', update);
    window.addEventListener('resize', fit);
    fit();
    document.fonts?.ready.then(fit);
    if (params.get('view') === 'song') switchView(true);
  }
  const source = document.currentScript?.dataset.lessonBar;
  if (source) lessonBar(source);
  window.KMaths = { url, titles, directory, songStarts, songFor };
})();
