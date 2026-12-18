(() => {
  const year = new URLSearchParams(location.search).get('year');
  const years = [...'K123456'];
  if (!years.includes(year)) {
    const script = document.createElement('script');
    script.src = 'js/mobile-navigation.js?v=20261212';
    document.head.append(script);
    document.querySelector('#library-overview').hidden = false;
    return;
  }
  import('./accessibility-core.js').catch(()=>{});
  const name = y => y === 'K' ? 'Kindergarten' : 'Year ' + y;
  const label = name(year);
  const hub = document.getElementById('year-hub');
  document.querySelector('#year-selector').hidden = true;
  document.title = label + ' Learning Hub | Acorn & Shine';
  document.querySelector('link[rel=canonical]').href = 'https://acornandshine.com/learning.html?year=' + year;
  document.body.classList.add('year-adventure');
  document.body.dataset.year = year;
  hub.hidden = false;

  // Each year uses one artwork sheet. Regions are in the original 1536 × 1024 coordinate system.
  const themes = {
    K:['#007565','#d9f5ec','Let’s learn and play!',119,[[32,591,202,183],[512,592,193,179],[1015,592,241,180],[32,808,195,184],[512,809,207,180],[1015,808,203,185]],
      ['Counting to 20','My ABC','Picture stories','First words','Living things','My community']],
    1:['#006aca','#dcefff','What will you discover today?',117,[[24,580,213,182],[523,580,205,182],[1018,580,248,182],[24,788,198,178],[523,788,212,178],[1018,787,208,183]],
      ['Read the clock','Sentences','Story time','Story words','Living things','Australia']],
    2:['#006947','#ebf6d9','Grow your skills every day.',110,[[30,588,202,182],[520,589,199,180],[1022,589,242,180],[31,803,201,190],[525,803,189,190],[1024,803,191,190]],
      ['Numbers to 1,000','Sentence structure','Reading fluency','Word meanings','Life cycles','World geography']],
    3:['#7226cf','#fff0e6','Take learning to new heights.',119,[[28,592,234,187],[542,592,180,188],[1024,592,236,187],[28,810,208,190],[542,810,176,190],[1025,810,191,190]],
      ['Place value','Grammar','Finding clues','Word families','Living world','World places']],
    4:['#007575','#d5f5f4','Dive into something new.',120,[[31,588,222,183],[527,588,197,183],[1023,588,234,183],[31,804,201,188],[527,804,196,188],[1023,804,194,188]],
      ['Large numbers','Punctuation','Using evidence','Synonyms','Materials','Geography']],
    5:['#bb4708','#fff0df','Explore new ideas.',96,[[24,553,231,199],[529,553,190,199],[1023,553,229,199],[26,784,225,211],[529,785,189,210],[1023,784,202,211]],
      ['Whole numbers','Writing skills','Inference','Word origins','Earth and space','World geography']],
    6:['#25269b','#dce4ff','Ready for your next challenge?',114,[[29,568,235,195],[520,568,198,195],[1017,568,249,195],[29,796,193,202],[519,796,197,202],[1017,796,211,202]],
      ['Fractions','Sentence control','Critical reading','Word choice','Living systems','Civics']]
  };
  const [accent, wash, intro, top, regions, topics] = themes[year];
  document.body.style.setProperty('--year-accent',accent);
  hub.style.setProperty('--wash',wash);
  const art = 'assets/year-homes/' + year + '.webp';
  const header = document.querySelector('body > header');
  const resources = header.querySelector('.resource-menu');
  header.className = 'adventure-header';
  header.innerHTML = `<div class="adventure-nav">
    <a href="index.html" class="adventure-logo"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a>
    <nav aria-label="Main navigation"><a href="learning.html?year=${year}" aria-current="page">Home</a>
    <a href="play-and-learn.html?year=${year}">Games</a><a href="dashboard.html?section=progress">My progress</a></nav>
    <select aria-label="Change year">${years.map(y=>`<option value="${y}" ${y===year?'selected':''}>${name(y)}</option>`).join('')}<option value="">All years</option></select>
    <div class="nav-actions"><a class="adventure-login" href="sign-in.html">Sign in</a></div>
  </div>`;
  if (resources) {
    resources.querySelectorAll('a').forEach(link => { link.search = '?year=' + year; });
    header.querySelector('nav').lastElementChild.before(resources);
  }
  header.querySelector('select').onchange = e => {
    location.href = 'learning.html' + (e.target.value ? '?year='+e.target.value : '');
  };

  function resume() {
    try {
      const saved = localStorage.getItem('as.resume.'+year);
      if (!saved) return;
      const u = new URL(saved, location.href);
      if (u.origin !== location.origin) return;
      if (u.pathname === '/early-topic.html' && u.searchParams.get('year')===year ||
          year==='K' && ['/kindergarten-number-one.html','/kindergarten-maths.html'].includes(u.pathname)) return u.href;
    } catch { /* Leave the subject picker available. */ }
  }

  const subjects = ['Maths','English','Reading','Vocabulary','Science','General Knowledge'];
  const arrow = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  const artwork = (box,cls) => `<svg class="${cls}" aria-hidden="true" viewBox="${box.join(' ')}" preserveAspectRatio="${cls==="adventure-panorama"?"none":"xMidYMid meet"}"><image href="${art}" width="1536" height="1024"/></svg>`;
  const extras = [
    ['Video lessons','video-lessons.html?year='+year],['Worksheets','worksheets.html?year='+year],
    ['Practice Books','practice-books.html?year='+year],
    ['Feed the Squirrel', Number(year)>=2?'play-and-learn.html?game=squirrel&year='+year:'feed-the-squirrel.html?year='+year],
    ['International learning','international-learning.html?year='+year],['Practice hub','practice.html?year='+year]
  ];
  if (['3','5'].includes(year)) extras.push(['NAPLAN','naplan.html?year='+year]);
  if (year==='4') extras.push(['Opportunity Class','oc.html']);
  if (['5','6'].includes(year)) extras.push(['Selective','selective.html']);
  hub.innerHTML = `
    <div class="adventure-hero">
      ${artwork(['136'.includes(year)?740:656,top,'136'.includes(year)?754:837,year==='6'?325:340],'adventure-panorama')}
      <div class="adventure-copy"><h1>${label}</h1><p>${intro}</p>
      <a href="#subjects" class="adventure-continue">Continue learning ${arrow}</a></div>
    </div>
    <section id="subjects" aria-labelledby="choose-title">
      <div class="adventure-heading"><h2 id="choose-title">Choose a subject</h2>
      <span>Learn <i>•</i> Practice <i>•</i> Test</span></div>
      <div class="adventure-cards">${subjects.map((subject,i)=>{
        const id=subject.toLowerCase().replace(' ','-');
        return `<a href="subject.html?year=${year}&amp;subject=${id}" data-subject="${id}">
          ${artwork(regions[i],'adventure-object')}
          <span><strong>${subject}</strong><small>${topics[i]}</small></span><b>${arrow}</b></a>`;
      }).join('')}</div>
    </section>
    <nav id="year-pathways" aria-label="More learning resources">${extras.map(([title,url])=>`<a href="${url}">${title}</a>`).join('')}</nav>`;
  function updateResume(){
    try { localStorage.setItem('skillupYear',year); } catch {}
    header.querySelector('select').value=year;
    hub.querySelector('.adventure-continue').href = resume() || '#subjects';
  }
  updateResume();
  window.addEventListener('pageshow', updateResume);
})();
