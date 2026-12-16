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
  const starts = [1, 23, 29, 35, 40, 43, 51];
  function directory(main, topics) {
    const sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = 'css/k-path.css';
    document.head.append(sheet);
    const place = main.querySelector('.maths-practice');
    place.outerHTML =
      '<div id="km-directory">' +
      topics
        .map(
          ([title], j) =>
            '<section id="unit-' +
            j +
            '"><h2>' +
            title +
            '</h2>' +
            titles
              .map((name, i) =>
                i >= starts[j] && i < starts[j + 1]
                  ? '<div class="km-item"><a href="' +
                    url(i) +
                    '"><b>' +
                    i +
                    '</b> ' +
                    name +
                    '</a><div>' +
                    ['Learn', 'Practice', 'Test']
                      .map(
                        (m) =>
                          '<a aria-label="' +
                          m +
                          ' · ' +
                          name +
                          '" href="' +
                          url(i, m.toLowerCase()) +
                          '">' +
                          m +
                          '</a>',
                      )
                      .join('') +
                    '</div></div>'
                  : '',
              )
              .join('') +
            '</section>',
        )
        .join('') +
      '</div>';
    const target = document.querySelector('.maths-actions a[href="#topics"]');
    if (target) target.textContent = 'Choose a lesson';
    if (/^#unit-[0-5]$/.test(location.hash))
      window.addEventListener('load', () => document.getElementById(location.hash.slice(1))?.scrollIntoView(), {
        once: true,
      });
  }
  window.KMaths = { url, titles, directory };
})();
