(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const years = ['Kindergarten', ...Array.from({length: 6}, (_, i) => 'Year ' + (i + 1))];
  const subjects = ['Maths', 'English', 'Vocabulary', 'Science', 'General Knowledge'];
  const subjectIcons = ['maths', 'book', 'letters', 'science', 'world'];
  const paths = {
    cap: 'M1 9 12 4l11 5-11 5z M5 11v6q7 5 14 0v-6 M22 10v7',
    layers: 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
    file: 'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6',
    book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
    maths: 'M2 3h20v18H2z M5 8h4 M7 6v4 M15 8h4 M5 14l4 4 M5 18l4-4 M15 15h4 M15 18h4',
    science: 'M9 2h6 M10 2v7L4 20q-1 2 2 2h12q3 0 2-2L14 9V2 M8 14h8',
    world: 'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0 M2 12h20 M4 6h16 M4 18h16 M12 2q-9 10 0 20 9-10 0-20',
    search: 'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0 M15 15l6 6',
    eye: 'M1 12Q12 -3 23 12 12 27 1 12 M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
    download: 'M12 2v13 M7 10l5 5 5-5 M3 15v5h18v-5',
    check: 'M4 12l5 5L20 6'
  };
  function icon(name) {
    if (name === 'letters') return '<b aria-hidden="true">Aa</b>';
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[name] + '"/></svg>';
  }
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
  const params = new URLSearchParams(location.search);
  const typeButtons = document.querySelectorAll('.switch button');
  let kind = params.get('type') === 'books' ? 'books' : 'sheets';
  const currentYear = /^(k|kindergarten)$/i.test(params.get('year')) ? 'K' : params.get('year');
  let year = currentYear === 'K' ? 0 : /^[0-6]$/.test(currentYear) ? Number(currentYear) : 3;
  let subject = subjects.includes(params.get('subject')) ? params.get('subject') : 'Maths';
  if (/^gk$/i.test(params.get('subject'))) subject = 'General Knowledge';
  let catalogue, collections;
  const number = n => String(n).padStart(2, '0');
  const size = bytes => bytes < 1000000 ? Math.ceil(bytes / 1000) + ' KB' : (bytes / 1000000).toFixed(1) + ' MB';
  const search = $('#search');
  const cards = $('#cards');
  const dialog = $('dialog');
  function filters(group, labels, isYear) {
    const select = $('#' + group + '-select');
    const list = $('#' + group + 's');
    function choose(index) {
      if (isYear) year = index;
      else subject = subjects[index];
      search.value = '';
      refresh();
      if ($('.switch').getBoundingClientRect().top < 70) {
        $('.switch').scrollIntoView({block: 'start', behavior: 'instant'});
      }
    }
    labels.forEach((text, index) => {
      select.add(new Option(text, index));
      const button = document.createElement('button');
      button.innerHTML = '<span aria-hidden="true">' + (isYear ? index || 'K' : icon(subjectIcons[index])) +
        '</span>' + text + icon('check');
      button.addEventListener('click', () => choose(index));
      list.append(button);
    });
    select.addEventListener('change', () => choose(select.selectedIndex));
  }
  filters('year', years, true);
  filters('subject', subjects, false);
  typeButtons.forEach(button => button.addEventListener('click', () => {
    kind = button.dataset.filter;
    search.value = '';
    refresh();
  }));
  function refresh() {
    $('#selection').textContent = years[year] + ' ' + subject;
    for (const [key, value] of [['year', year], ['subject', subjects.indexOf(subject)]]) {
      $('#' + key + '-select').selectedIndex = value;
      document.querySelectorAll('#' + key + 's button').forEach((el, i) =>
        el.setAttribute('aria-pressed', String(i === value)));
    }
    document.body.dataset.kind = kind;
    document.body.dataset.subject = subject;
    typeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === kind)));
    const state = new URLSearchParams({year: year || 'K', subject});
    if (kind === 'books') state.set('type', kind);
    history.replaceState(null, '', location.pathname + '?' + state + location.hash);
    $('.resource-link').search = '?' + new URLSearchParams({year: year || 'K', subject});
    render();
  }
  function pdf(item) { return item.base ? item.base + item.file : 'assets/resources/pdf/' + item.id + '.pdf'; }
  function format(item) { return item.kind === 'books' ? 'Practice Book' : 'Worksheet'; }
  function preview(item) {
    $('#preview-title').textContent = item.title;
    $('#preview-meta').textContent = years[year] + ' · ' + subject + ' · Sample ' + format(item);
    $('#print-link').href = $('#save-link').href = pdf(item);
    const pages = $('#pages');
    pages.replaceChildren();
    pages.classList.toggle('sheet-view', Boolean(item.base));
    if (item.base) {
      $('#preview-meta').textContent = years[year] + ' · ' + subject + ' · Page 1 of ' + item.pages;
      pages.append(paper(item));
      dialog.showModal();
      pages.scrollTop = 0;
      return;
    }
    item.chapters.forEach(([title, questions, intro], i) => {
      const section = document.createElement('section');
      if (item.kind === 'books') {
        const h = document.createElement('h3');
        h.textContent = 'Chapter ' + (i + 1) + ' · ' + title;
        section.append(h);
      }
      if (intro) {
        const p = document.createElement('p');
        p.textContent = intro;
        section.append(p);
      }
      const list = document.createElement('ol');
      questions.forEach(([q]) => {
        const li = document.createElement('li');
        li.textContent = q;
        list.append(li);
      });
      section.append(list);
      const answers = document.createElement('details');
      answers.innerHTML = '<summary>Answer key</summary>';
      const key = document.createElement('ol');
      questions.forEach(([,a]) => {
        const li = document.createElement('li');
        li.textContent = a;
        key.append(li);
      });
      answers.append(key);
      section.append(answers);
      pages.append(section);
    });
    dialog.showModal();
    pages.scrollTop = 0;
  }
  // Each preview file contains up to nine real first pages, in three columns.
  function paper(item) {
    const sheet = document.createElement('span');
    sheet.className = 'sheet-paper';
    const index = item.n - 1;
    const group = Math.floor(index / 9);
    const rows = Math.ceil(Math.min(9, item.total - group * 9) / 3);
    sheet.style.backgroundImage = 'url("' + item.base + 'preview-' + (group + 1) + '.webp")';
    sheet.style.backgroundSize = '300% ' + rows * 100 + '%';
    sheet.style.backgroundPosition = (index % 3) * 50 + '% ' +
      Math.floor(index % 9 / 3) * 100 / Math.max(1, rows - 1) + '%';
    sheet.setAttribute('role', 'img');
    sheet.setAttribute('aria-label', 'First page of ' + item.title);
    return sheet;
  }
  function art(item) {
    if (item.base) {
      const button = document.createElement('button');
      button.className = 'art sheet';
      button.setAttribute('aria-label', 'View first page of ' + item.title);
      button.append(paper(item));
      button.onclick = () => preview(item);
      return button;
    }
    const div = document.createElement('div');
    div.className = 'art';
    div.setAttribute('aria-hidden', 'true');
    if (year === 3 && subject === 'Maths') {
      const image = document.createElement('img');
      image.src = 'assets/resources/' + item.kind + '-' + item.art + '.webp';
      image.alt = '';
      div.append(image);
    } else {
      div.classList.add('cover', item.kind === 'books' ? 'volume' : 'paper');
      div.style.setProperty('--hue', [177, 28, 263, 212, 329][(subjects.indexOf(subject) + item.art) % 5]);
      const face = document.createElement('div');
      const tag = document.createElement('small');
      tag.textContent = years[year] + ' · ' + subject;
      const label = document.createElement('strong');
      label.textContent = item.title;
      face.append(tag, label);
      face.insertAdjacentHTML('beforeend', icon(subjectIcons[subjects.indexOf(subject)]));
      div.append(face);
    }
    return div;
  }
  function setDownload(selector, group, file, label) {
    const link = $(selector);
    link.href = group.base + file.file;
    link.querySelector('small').textContent = size(file.bytes);
    link.title = 'Download ' + years[year] + ' ' + subject + ' ' + label + ' (' + file.pages + ' pages, ' + size(file.bytes) + ')';
    link.setAttribute('aria-label', link.title);
  }
  function render() {
    const printable = kind === 'sheets' && subject !== 'Vocabulary';
    const data = printable ? collections : catalogue;
    const query = search.value.trim().toLowerCase();
    const matches = (...fields) => fields.join(' ').toLowerCase().includes(query);
    const group = printable && collections?.find(g => year === g.year && subject === g.subject);
    cards.replaceChildren();
    $('#collection').hidden = !group;
    $('#extra').hidden = true;
    $('.sample-note').hidden = printable;
    if (!data || (printable && !group)) {
      if (data === undefined) cards.textContent = 'Loading resources…';
      else {
        cards.innerHTML = '<div class="empty">Unable to load resources. <button>Try again</button></div>';
        $('.empty button').onclick = () => load(printable);
      }
      return;
    }
    const samples = (catalogue || []).filter(item => item.kind === kind && year === item.year &&
      subject === item.subject && matches(item.title, format(item) + 's', ...item.chapters.map(c => c[0])));
    let items = samples;
    if (group) {
      const total = group.items.length;
      items = group.items.filter(item => matches(item.title, item.topic || '', 'Worksheet ' + number(item.n), 'Worksheet ' + item.n))
        .map(item => ({...item, base: group.base, total, kind}));
      $('#total').textContent = (query ? items.length + ' of ' : '') + total + ' worksheets · ' + group.book.pages + ' pages';
      setDownload('#workbook', group, group.book, 'full worksheet set');
      setDownload('#answers', group, group.key, 'answer key');
      $('#extra-links').replaceChildren();
      for (const sample of samples) {
        const link = document.createElement('a');
        link.href = pdf(sample);
        link.textContent = sample.title + ' (PDF)';
        $('#extra-links').append(link);
      }
      $('#extra').hidden = !samples.length;
      $('#extra').open = Boolean(query && !items.length);
    }
    if (!items.length) {
      cards.innerHTML = '<div class="empty">No matches in this selection. <button>Clear search</button></div>';
      $('.empty button').onclick = () => { search.value = ''; render(); search.focus(); };
    }
    items.forEach(item => {
      const card = document.createElement('article');
      const n = item.chapters?.length;
      const count = item.base ? item.pages + (item.pages === 1 ? ' page' : ' pages') :
        item.kind === 'books' ? n + ' chapters' : item.chapters[0][1].length + ' questions';
      card.innerHTML = '<h3></h3><p>' + count + ' &nbsp;·&nbsp; ' + (item.base ? 'PDF · ' + size(item.bytes) : (n + 1) + ' pages') +
        '</p><div class="actions"><button>' + icon('eye') + ' Preview</button><a download>' + icon('download') + '</a></div>';
      const badge = document.createElement('span');
      badge.className = 'format ' + item.kind;
      badge.innerHTML = icon(item.kind === 'books' ? 'book' : 'file') + format(item) + (item.base ? ' ' + number(item.n) : '');
      card.prepend(art(item), badge);
      card.querySelector('h3').textContent = item.title;
      const button = card.querySelector('.actions button');
      button.setAttribute('aria-label', 'Preview ' + item.title + ' ' + format(item));
      button.onclick = () => preview(item);
      const download = card.querySelector('a');
      download.href = pdf(item);
      download.title = 'Download ' + item.title + ' ' + format(item) + ' PDF';
      download.setAttribute('aria-label', download.title);
      cards.append(card);
    });
  }
  search.addEventListener('input', render);
  refresh();
  async function load(printable) {
    const path = printable ? 'k6/collections.json?v=1' : 'catalogue.json?v=1';
    let data;
    try {
      const response = await fetch('assets/resources/' + path);
      if (!response.ok) throw new Error('Catalogue unavailable');
      data = await response.json();
    } catch {
      data = null;
    }
    if (printable) collections = data;
    else catalogue = data;
    render();
  }
  load(true);
  load(false);
})();
