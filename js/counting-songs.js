// Original melodies and lyrics. Synthetic Masrur vocals edited from Pocket TTS
// https://huggingface.co/kyutai/pocket-tts (CC BY 4.0 https://creativecommons.org/licenses/by/4.0/)
// and the site's existing Masrur number clips. Cues use seconds from the MP3 timeline.
(async () => {
  const cues = [
    [
      [0.16, 1, "apple", "One little apple, shiny and red."],
      [3.52, 2, "ball", "Two little balls beside my bed."],
      [6.88, 3, "apple", "Three little apples on a tree."],
      [10.24, 4, "fish", "Four little fish swim happily."],
      [13.6, 5, "flower", "Five bright flowers in my hand."],
      [16.96, 6, "ball", "Six little balls upon the sand."],
      [20.32, 7, "star", "Seven bright stars in the sky."],
      [23.68, 8, "feather", "And eight soft feathers floating high."],
      [27.04, 9, "flower", "Nine little flowers in a line."],
      [30.4, 10, "apple", "Ten little apples, yours and mine!"],
      [33.76, 1, "star", "1"],
      [34.62, 2, "star", "2"],
      [35.48, 3, "star", "3"],
      [36.34, 4, "star", "4"],
      [37.2, 5, "star", "5"],
      [38.06, null, null, "Let's clap our hands and count to ten!"],
      [41.42, 6, "star", "6"],
      [42.28, 7, "star", "7"],
      [43.14, 8, "star", "8"],
      [44.0, 9, "star", "9"],
      [44.86, 10, "star", "10"],
      [45.72, null, null, "Let's count together once again!"],
      [49.08, 1, "apple", "1"],
      [49.94, 2, "apple", "2"],
      [50.8, 3, "apple", "3"],
      [51.66, 4, "apple", "4"],
      [52.52, 5, "apple", "5"],
      [53.38, null, null, "Let's clap our hands and count to ten!"],
      [56.74, 6, "apple", "6"],
      [57.6, 7, "apple", "7"],
      [58.46, 8, "apple", "8"],
      [59.32, 9, "apple", "9"],
      [60.18, 10, "apple", "10"],
      [61.04, null, null, "From one to ten, we learn and play."],
      [64.4, null, null, "We did it! Hip, hip, hooray!"]
    ],
    [
      [0.16, 10, "apple", "Here are ten, let's add one more!"],
      [3.52, 11, "apple", "Eleven red apples on a tray."],
      [6.88, 12, "ball", "Twelve little balls roll away."],
      [10.24, 13, "star", "Thirteen bright stars in the night."],
      [13.6, 14, "flower", "Fourteen flowers, pink and bright."],
      [16.96, 15, "fish", "Fifteen fish swim in the sea."],
      [20.32, 16, "apple", "Sixteen apples on a tree."],
      [23.68, 17, "feather", "Seventeen feathers floating by."],
      [27.04, 18, "star", "And eighteen stars up in the sky."],
      [30.4, 19, "flower", "Nineteen flowers in a row."],
      [33.76, 20, "ball", "Twenty balls, all set to go!"],
      [37.12, null, null, "Let's sing the numbers we know!"],
      [40.48, 11, "ball", "11"],
      [41.6, 12, "ball", "12"],
      [42.72, 13, "ball", "13"],
      [43.84, 14, "ball", "14"],
      [44.96, 15, "ball", "15"],
      [46.08, 16, "ball", "16"],
      [47.2, 17, "ball", "17"],
      [48.32, 18, "ball", "18"],
      [49.44, 19, "ball", "19"],
      [50.56, 20, "ball", "20"],
      [51.68, null, null, "Come on and sing along with me!"],
      [55.04, 11, "star", "11"],
      [56.16, 12, "star", "12"],
      [57.28, 13, "star", "13"],
      [58.4, 14, "star", "14"],
      [59.52, 15, "star", "15"],
      [60.64, 16, "star", "16"],
      [61.76, 17, "star", "17"],
      [62.88, 18, "star", "18"],
      [64.0, 19, "star", "19"],
      [65.12, 20, "star", "20"],
      [66.24, null, null, "We did it! Hip, hip, hooray!"]
    ],
    [
      [0.16, null, null, "Count with me, from zero to twenty!"],
      [3.52, 0, "apple", "No apples yet, we start at zero."],
      [6.88, null, null, "Let's sing the numbers we know!"],
      [10.24, 0, "apple", "0"],
      [11.44, 1, "apple", "1"],
      [12.64, 2, "apple", "2"],
      [13.84, 3, "apple", "3"],
      [15.04, 4, "apple", "4"],
      [16.24, 5, "apple", "5"],
      [17.44, 6, "apple", "6"],
      [18.64, 7, "apple", "7"],
      [19.84, 8, "apple", "8"],
      [21.04, 9, "apple", "9"],
      [22.24, 10, "apple", "10"],
      [23.44, 11, "apple", "11"],
      [24.64, 12, "apple", "12"],
      [25.84, 13, "apple", "13"],
      [27.04, 14, "apple", "14"],
      [28.24, 15, "apple", "15"],
      [29.44, 16, "apple", "16"],
      [30.64, 17, "apple", "17"],
      [31.84, 18, "apple", "18"],
      [33.04, 19, "apple", "19"],
      [34.24, 20, "apple", "20"],
      [35.44, 20, "apple", "Now count back, nice and slow."],
      [38.8, null, null, "Come on and sing along with me!"],
      [42.16, 20, "apple", "20"],
      [43.36, 19, "apple", "19"],
      [44.56, 18, "apple", "18"],
      [45.76, 17, "apple", "17"],
      [46.96, 16, "apple", "16"],
      [48.16, 15, "apple", "15"],
      [49.36, 14, "apple", "14"],
      [50.56, 13, "apple", "13"],
      [51.76, 12, "apple", "12"],
      [52.96, 11, "apple", "11"],
      [54.16, 10, "apple", "10"],
      [55.36, 9, "apple", "9"],
      [56.56, 8, "apple", "8"],
      [57.76, 7, "apple", "7"],
      [58.96, 6, "apple", "6"],
      [60.16, 5, "apple", "5"],
      [61.36, 4, "apple", "4"],
      [62.56, 3, "apple", "3"],
      [63.76, 2, "apple", "2"],
      [64.96, 1, "apple", "1"],
      [66.16, 0, "apple", "0"],
      [67.36, 0, "apple", "No apples left, we're back at zero!"],
      [70.72, null, null, "We did it! Hip, hip, hooray!"]
    ]
  ];
  const params = new URLSearchParams(location.search);
  const requested = Number(params.get('song'));
  const song = Number.isInteger(requested) && requested >= 1 && requested <= 16 ? requested : 1;
  const id = Number(params.get('from'));
  const from = Number.isInteger(id) && id >= 1 && id <= 50 ? id : KMaths.songStarts[song - 1];
  const embedded = params.get('embed') === '1' && window.parent !== window;
  const mode = ['practice','test'].includes(params.get('mode')) ? params.get('mode') : 'learn';
  const $ = s => document.querySelector(s);
  const audio = $('audio'), play = $('#play'), seek = $('input');
  const number = $('#number'), pictures = $('#pictures'), notice = $('#notice');
  if (embedded) {
    document.body.classList.add('embedded');
    if (window.frameElement) {
      new ResizeObserver(() => {
        const h = Math.ceil($('main').getBoundingClientRect().height);
        if (h) window.frameElement.style.height = (h + 6) + 'px';
      }).observe($('main'));
    }
  }
  const labels = ['1 to 10','11 to 20','Up & down','Number order','More & fewer','Add','Take away','Make 10','Share','Flat shapes','Solids & position','Patterns','Length & height','Weight & filling','Time','Sort & graph'];
  const guided = params.get('guided') === '1';
  const sets = guided ? [[1,2,3],[4,5],[6,8],[7],[9],[10,11],[12],[13,14,15,16]]
    : [[1,2,3],[4,5],[6,7,8,9],[10,11],[12],[13,14,15,16]];
  const group = guided && params.get('topic') === '4' && [12,16].includes(song) ? [16,12] : sets.find(g => g.includes(song));
  const songUrl = n => 'counting-songs.html?song=' + n + '&from=' + from + '&mode=' + mode + (embedded ? '&embed=1' : '') + (guided ? '&guided=1&topic=' + Number(params.get('topic')) : '');
  const nav = $('nav');
  nav.setAttribute('aria-label','Songs for this topic');
  nav.replaceChildren();
  nav.hidden = group.length === 1 || (embedded && !guided && song > 3);
  group.forEach(n => {
    const link = document.createElement('a');
    link.href = songUrl(n);
    link.textContent = labels[n-1];
    if (song === n) link.setAttribute('aria-current','page');
    nav.append(link);
  });
  $('#back').href = KMaths.url(from,mode);
  $('#back').textContent = '← ' + KMaths.titles[from];
  $('#next').href = song === 1 ? KMaths.url(12) : song === 2 ? songUrl(3) : KMaths.url(KMaths.songStarts[song-1]);
  $('#next').textContent = ['Meet Number 11 →','Count With Me →','Count a collection →'][song - 1] || 'Go to lesson →';
  let score;
  if (song > 3) {
    try {
      const result = await fetch('assets/k-maths/songs/song-' + song + '.json');
      if (!result.ok) throw Error();
      score = await result.json();
    } catch {
      notice.textContent = 'Could not load the song. Please reload this page.';
      return;
    }
    $('#scene').classList.add('story');
    $('#scene').innerHTML = '<svg role="img" viewBox="0 0 680 298"></svg>';
  }
  const rows = cues[song-1];
  const title = score?.title || ["Let’s Count to Ten", 'Eleven to Twenty', 'Count With Me'][song - 1];
  $('h1').textContent = title;
  document.title = title + ' · Acorn & Shine';
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const words = 'Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty'.split(' ');
  const art = {};
  for (const [,, name] of rows || []) {
    if (name && !art[name]) {
      const img = new Image();
      img.alt = '';
      img.src = 'assets/k-maths/art/' + name + '.webp?v=2';
      art[name] = img;
    }
  }
  let last, frame, previousArt;
  function render() {
    const t = audio.currentTime;

    seek.value = t;
    $('#time').textContent = clock(t);
    if (score) {
      const j = Math.min(Math.floor(t / score.beat),score.lines.length - 1);
      const phase = Math.max(0,Math.min(1,(t - j * score.beat - .08) / score.lengths[j]));
      const svg = $('#scene svg');
      if (last !== j) {
        $('#lyric').textContent = score.lines[j];
        svg.setAttribute('aria-label',score.lines[j]);
        last = j;
      }
      window.drawMathSong(svg,song,j,phase);
      return;
    }
    const row = rows.findLast(r => r[0] <= t) || rows[0];
    if (row === last) return;
    last = row;
    const [, n, name, text] = row;
    const refrain = n === null;
    $('#lyric').textContent = text === String(n) ? words[n] : text;
    $('#refrain').hidden = !refrain;
    number.hidden = pictures.hidden = refrain;
    if (refrain) return;
    number.textContent = n;
    number.classList.remove('bounce');
    void number.offsetWidth;
    number.classList.add('bounce');
    if (name !== previousArt) pictures.replaceChildren();
    previousArt = name;
    pictures.style.setProperty('--cols', Math.max(1, Math.min(n, 5)));
    while (pictures.childElementCount > n) pictures.lastChild.remove();
    while (pictures.childElementCount < n) pictures.append(art[name].cloneNode());
  }
  function tick() {
    render();
    if (!audio.paused) frame = requestAnimationFrame(tick);
  }
  function start() {
    notice.textContent = '';
    if (audio.error) audio.load();
    audio.play().catch(error => {
      if (error.name !== 'AbortError') notice.textContent = 'Could not play the song. Tap Play to try again.';
    });
  }
  audio.onloadedmetadata = () => {
    seek.max = audio.duration;
    $('#length').textContent = clock(audio.duration);
    render();
  };
  audio.onplaying = () => {
    play.textContent = 'Ⅱ Pause';
    cancelAnimationFrame(frame);
    tick();
  };
  audio.onpause = () => {
    cancelAnimationFrame(frame);
    play.textContent = '▶ Play';
    render();
  };
  audio.onended = () => { play.textContent = '↺ Replay'; };
  audio.onerror = () => { notice.textContent = 'Song unavailable. Tap Play to retry.'; };
  play.onclick = () => audio.paused ? start() : audio.pause();
  $('#replay').onclick = () => { audio.currentTime = 0; start(); };
  $('#stop').onclick = () => {
    audio.pause();
    audio.currentTime = 0;
    play.textContent = '▶ Play';
    render();
  };
  seek.oninput = () => { audio.currentTime = Number(seek.value); render(); };
  window.addEventListener('pagehide', () => audio.pause());
  audio.onseeked = render;
  audio.src = 'assets/k-maths/songs/' + (score ? 'song-' : 'count-') + song + '.mp3';
  render();
})();
