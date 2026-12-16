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
  // Lesson IDs preserve the course order, including zero after ten.
  const units = [
    [['Meet the Numbers', 1, 21], ['Count a collection', 22, 22]],
    [['Number order', 23, 25], ['Compare groups', 26, 28]],
    [['Addition', 29, 30], ['Subtraction', 31, 32], ['Make 10', 33, 33], ['Share equally', 34, 34]],
    [['Flat shapes', 35, 37], ['Solid shapes', 38, 38], ['Position', 39, 39]],
    [['Repeating patterns', 40, 42]],
    [['Length and height', 43, 44], ['Weight and capacity', 45, 46],
     ['Measure with blocks', 47, 47], ['Time', 48, 48], ['Sorting and graphs', 49, 50]],
  ];

  function directory(main, topics) {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = 'css/k-path.css?v=groups1';
    document.head.append(sheet);
    main.querySelector('.maths-practice').remove();
    const grid = main.querySelector('.maths-topics');
    const cards = [...grid.querySelectorAll('.maths-topic')];
    const mobile = matchMedia('(max-width: 650px)');
    const add = (parent, tag, text, cls) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text) node.textContent = text;
      parent.append(node);
      return node;
    };

    function actions(parent, id) {
      parent.replaceChildren();
      for (const mode of ['Learn', 'Practice', 'Test']) {
        const link = add(parent, 'a', mode);
        link.href = url(id, mode.toLowerCase());
        link.setAttribute('aria-label', mode + ' · ' + titles[id]);
      }
    }

    function numbers(parent) {
      const picker = add(parent, 'div', '', 'km-numbers');
      const selection = add(parent, 'div', '', 'km-lesson');
      const label = add(selection, 'strong');
      label.setAttribute('aria-live', 'polite');
      const links = add(selection, 'div', '', 'km-links');
      const select = (id) => {
        for (const button of picker.children) {
          button.setAttribute('aria-pressed', button.value === String(id));
        }
        label.textContent = titles[id];
        actions(links, id);
      };
      for (let n = 0; n <= 20; n++) {
        const id = n === 0 ? 11 : n <= 10 ? n : n + 1;
        const button = add(picker, 'button', String(n));
        button.type = 'button';
        button.value = id;
        button.setAttribute('aria-label', titles[id]);
        button.onclick = () => select(id);
      }
      select(1);
    }

    const panels = units.map((groups, index) => {
      const card = cards[index];
      const panel = document.createElement('section');
      panel.className = 'km-unit';
      panel.id = 'unit-' + index;
      panel.hidden = true;
      panel.tabIndex = -1;
      panel.setAttribute('aria-label', topics[index][0]);
      card.setAttribute('aria-controls', panel.id);
      const head = add(panel, 'div', '', 'km-head');
      add(head, 'h3', topics[index][0]);
      const close = add(head, 'a', 'All topics ↑');
      close.href = '#topics';
      for (const [name, first, last] of groups) {
        const group = add(panel, 'details');
        group.name = panel.id;
        const summary = add(group, 'summary');
        add(summary, 'span', name);
        const count = last - first + 1;
        add(summary, 'small', count + (count === 1 ? ' lesson' : ' lessons'));
        if (first === 1) {
          numbers(group);
        } else if (first === last && name === titles[first]) {
          actions(add(group, 'div', '', 'km-links km-single'), first);
        } else {
          for (let id = first; id <= last; id++) {
            const row = add(group, 'div', '', 'km-lesson');
            add(row, 'strong', titles[id]);
            actions(add(row, 'div', '', 'km-links'), id);
          }
        }
        group.open = first === 1 || groups.length === 1;
      }
      card.after(panel);
      return panel;
    });

    function position() {
      const columns = mobile.matches ? 1 : 3;
      panels.forEach((panel, i) => {
        const rowEnd = Math.floor(i / columns) * columns + columns - 1;
        cards[rowEnd].after(panel);
      });
    }
    function show() {
      const current = panels.findIndex(panel => '#' + panel.id === location.hash);
      panels.forEach((panel, i) => {
        panel.hidden = current !== i;
        cards[i].setAttribute('aria-expanded', String(current === i));
      });
      if (current >= 0) {
        panels[current].focus({preventScroll: true});
        panels[current].scrollIntoView({block: 'start'});
      }
    }
    position();
    mobile.addEventListener('change', position);
    window.addEventListener('hashchange', show);
    window.addEventListener('load', show, {once: true});
    show();
  }
  window.KMaths = { url, titles, directory };
})();
