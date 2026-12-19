function renderSubjectHomepage({year, topics, hrefFor, subject, route, scienceUnits, knowledgeUnits}) {
  const label = year === 'K' ? 'Kindergarten' : 'Year ' + year;
  const mathsCopy = {
    K: 'Count to 20, join groups, share fairly and spot patterns in pictures.',
    '1': 'Explore numbers to 120. Make a ten, share in groups and tell the time.',
    '2': 'Build numbers to 1,000. Add and subtract in parts, then use arrays to multiply and divide.',
    '3': 'Order numbers beyond 10,000, solve four-digit problems and decide what to do with a remainder.',
    '4': 'Build numbers to 100,000, split rows to multiply and connect fractions with hundredths.',
    '5': 'Calculate with large numbers, fractions and percentages. Compare rates and solve for missing values.',
    '6': 'Explore numbers to ten million, divide fractions and use ratios and algebra to solve problems.'
  };
  const englishCopy = {
    K: 'Discover letters, sounds and your first words.',
    '1': 'Build words, write sentences and share your ideas.',
    '2': 'Build stronger sentences and bring stories to life.',
    '3': 'Shape your ideas into paragraphs and stories.',
    '4': 'Connect ideas and develop your writing voice.',
    '5': 'Write with purpose, structure and confidence.',
    '6': 'Refine your language and make every word count.'
  };
  const scienceCopy = {
    K: 'Look closely, ask questions and explore your world.',
    '1': 'Discover living things, weather and everyday science.',
    '2': 'Explore how things grow, change and move.',
    '3': 'Investigate patterns and discover how things work.',
    '4': 'Test ideas, gather evidence and explain what you find.',
    '5': 'Connect scientific ideas with the world around you.',
    '6': 'Evaluate evidence and explain a changing world.'
  };
  const gkCopy = {
    K: 'Discover the people, places and wonders around you.',
    '1': 'Meet amazing animals and explore new places.',
    '2': 'Explore countries, communities and stories from the past.',
    '3': 'Connect places, cultures and ideas across our world.',
    '4': 'Discover how places, people and ideas shape our world.',
    '5': 'Explore our world through history, science and society.',
    '6': 'Build a broader understanding of a connected world.'
  };
  const grade = year === 'K' ? '1' : year;
  const presentations = {
    maths: {
      label: 'Maths', copy: mathsCopy,
      topicHeading: 'Choose a Maths topic', callout: 'Ready to practise?',
      practiceHref: `practice.html?year=${year}&mode=practice`,
      practiceLabel: 'Practice · 10 questions',
      testHref: `practice.html?year=${year}&mode=test&count=20`,
      testLabel: 'Test · 20 questions'
    },
    english: {
      label: 'English', copy: englishCopy,
      topicHeading: 'Choose an English topic', callout: 'Ready to practise?',
      practiceHref: `english-practice.html?grade=${grade}&skill=grammar`,
      practiceLabel: 'Start practice',
      testHref: `english-practice.html?grade=${grade}&skill=grammar#english-test-start`,
      testLabel: 'Try a test'
    },
    science: {
      label: 'Science', copy: scienceCopy,
      topicHeading: 'Choose a Science topic', callout: 'Ready to explore?',
      practiceHref: `science-practice.html?year=${year}`,
      practiceLabel: 'Start an activity'
    }
  };
  presentations['general-knowledge'] = {
    label: 'General Knowledge', copy: gkCopy,
    topicHeading: 'Choose a topic to explore', callout: 'A world of discovery',
    practiceHref: '#topics', practiceLabel: 'Explore topics'
  };
  const books=subject==='reading'||subject==='vocabulary';
  if(books){
    const reading=subject==='reading';
    const label=reading?'Reading':'Vocabulary';
    const copy=reading?'Listen to the text, find a clue and explain your answer.':'Explore words in short passages. Find the clue, then try the missing word.';
    presentations[subject]={label,copy:{[year]:copy},topicHeading:'Choose a '+label+' topic',
      callout:'Keep exploring',practiceLabel:reading?'More reading':'More vocabulary',
      practiceHref:year==='K'?'subject.html?year=K&subject=english':reading?
        (Number(year)<3?'english-year'+year+'-reading.html':'english-practice.html?grade='+grade+'&skill=reading'):
        'vocabulary-year'+year+(year==='1'?'-stories':'')+'.html'};
  }
  const presentation = presentations[subject];
  const subjectLabel = presentation.label;
  const copy = presentation.copy;
  const assetFolder = (books?'english':subject) + '-homepages';
  const escape = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'css/maths-homepages.css?v=guided3';
  document.head.append(stylesheet);
  document.body.classList.add('maths-homepage');
  document.body.dataset.mathsYear = year;
  document.title = label + ' ' + subjectLabel + ' | Acorn & Shine';
  document.querySelector('meta[name="description"]').content = copy[year];
  const photos = scienceUnits && window.ScienceYear4?.enable(year);
  if (photos) copy[year]='Follow water through a plant, track a cyclone or build a paper bridge.';
  const header = document.querySelector('.site-header');
  header.className = 'maths-header';
  header.innerHTML = `
    <a href="index.html" class="maths-brand"><img src="assets/acorn-and-shine-logo-transparent.png?v=20261116-logo" alt="Acorn &amp; Shine"></a>
    <nav aria-label="Main navigation">
      <a href="index.html">Home</a>
      <a href="learn.html?year=${year}">Learn</a>
      <a class="maths-signin" href="sign-in.html">Sign In</a>
    </nav>`;
  const orchard = (subject==='maths') || books;
  if (orchard) document.body.classList.add('orchard-home');
  const courseUnits=scienceUnits||knowledgeUnits;
  const explore = (subject==='maths' || !!courseUnits) && ['3','4','5','6'].includes(year);
  const expandedEnglish=subject==='english' && (year==='2'?window.English2Topics:year==='4' && window.English4Topics);
  if(expandedEnglish){
    const skin=document.createElement('link');
    skin.rel='stylesheet';
    skin.href='css/english4.css?v=1';
    document.head.append(skin);
    copy[year]='16 topics with 10 examples, 20 practice questions and a 20-question test in each.';
  }
  const cards = topics.map(([title, description], index) => {
    const href = hrefFor(title, index)+(explore||scienceUnits?.[index]?.topic?'&mode=explore':subject==='science'?'&v=studio1':'');
    const isReading = subject === 'english' && title === 'Reading';
    const artworkIndex = courseUnits ? courseUnits[index].art : route?route[index].i:subject === 'english' || (orchard && !books && index > 1) ? index - 1 : index;
    const artworkSrc = photos ? photos.src(photos.unitKey(index+1)) : scienceUnits?.[index]?.discovery ? window.SciencePicture(scienceUnits[index].topic) : scienceUnits?.[index]?.topic ? 'assets/science-hazards/'+scienceUnits[index].topic+'.svg' : subject==='science'&&artworkIndex===6 ? 'assets/space/topic.svg' : isReading
      ? `assets/exam-homepages/${Number(year) >= 5 ? 'naplan5' : 'naplan3'}-0.webp`
      : `assets/${assetFolder}/${year}-${artworkIndex}.webp`;
    const op=route?route[index].op:orchard&&!books?['','add','subtract'][index]:null;
    const v=year==='K'?1:Number(year);
    const example=year==='5'&&['add','subtract','multiply','divide'].includes(op)?({add:['48,376','+',18745],subtract:['72,485','−',36928],multiply:['3,204','×',27],divide:['3,264','÷',24]})[op]:year==='4'&&['add','subtract','multiply','divide'].includes(op)?({add:['3,267','+',1548],subtract:['5,372','−',2856],multiply:[24,'×',16],divide:[672,'÷',24]})[op]:{add:[[0,5,13,127,607,2420,20500][v],'+',v===1?3:v===2?12:19],subtract:[v===1?8:v===2?43:114*v,'−',v===1?3:v===2?6:38],multiply:[v*2,'×',v===1?5:7],divide:[v*12,'÷',v===1?3:6]}[op];
    const symbol=route?.[index]?.symbol||(year==='2'&&({digits:'497 • 499',mental:'395 + 20',tables:'4 × ? = 28',compare:'⅓ or ¼',combine:'⅛ + ⅜',units:'1 kg • 1 L',minutes:'3:47',prices:'$2.05',solids:'△ ○ △ ○',routes:'↑ → ↓',surveys:'▂ ▅ ▇',puzzles:'? + 8 = 23'})[op])||{patterns:'2, 4, 6, …',stories:'? + 8 = 19',ratio:'3 : 5',algebra:'3 × ? + 1',decimals:'0.35 + 0.6',factors:'3 × 4 = 12',percent:'25% of 80',integers:'−4, 0, 4',share:'8 ÷ 2'}[op];
    const exampleWord=expandedEnglish && index>6 && topics[index][3];
    const artwork = photos ? photos.image(photos.unitKey(index+1),index>5,true)+
      '<small>Unit '+String(index+1).padStart(2,'0')+'</small>' : exampleWord ? '<div class="e4-cover" aria-hidden="true"><b>'+escape(exampleWord)+'</b></div>' : symbol ? '<div class="orchard-operation" aria-hidden="true"><b>'+symbol+'</b></div>' : books
      ? `<div class="book-art" aria-hidden="true"><svg viewBox="0 0 64 64"><use href="assets/skillup-icons.svg#${subject==='reading'?'reading':'vocab'}"/></svg><b>0${index+1}</b></div>`
      : example ? `<div class="orchard-operation" aria-hidden="true"><b>${example[0]}</b>${example[1]}<b>${example[2]}</b></div>`
      : `<img src="${artworkSrc}" alt="" width="480" height="132">`;
    const heading = `<h3>${escape(title)}</h3><span aria-hidden="true">→</span>`;
    if (href === '#') {
      return `<details class="maths-topic maths-overview">
        <summary>${artwork}${heading}</summary>
        <p>${escape(description)}<small>Lessons coming soon</small></p>
      </details>`;
    }
    return `<a class="maths-topic" ${isReading ? 'id="english-reading"' : ''} href="${escape(href)}" aria-label="${escape(title + '. ' + description)}">
      ${artwork}${heading}${photos?'<p>'+escape(photos.topics[index][1])+'</p>':''}
    </a>`;
  }).join('');
  const main = document.querySelector('main');
  main.className = 'maths-main';
  main.innerHTML = `
    <section class="maths-hero">
      <div class="maths-copy">
        <div class="maths-crumb"><a href="index.html">Home</a> / <a href="learn.html?year=${year}">${label}</a> / ${subjectLabel}</div>
        <h1>${label}${subject === 'general-knowledge' ? '<br>' : ' '}${subjectLabel}</h1>
        <p>${copy[year]}</p>
        <div class="maths-actions">
          ${year === 'K' && subject === 'maths' ? '<a class="maths-button maths-primary" href="early-topic.html?year=K&amp;subject=maths&amp;lesson=0&amp;mode=check">Try 4 questions</a><a class="maths-button maths-secondary" href="kindergarten-number-one.html">Start with number 1</a>' : ''}
          ${year === '1' && subject === 'maths' ? '<a class="maths-button maths-primary" href="early-topic.html?year=1&amp;subject=maths&amp;lesson=0&amp;mode=check">Try 4 questions</a>' : ''}
          ${year === '2' && subject === 'maths' ? '<a class="maths-button maths-primary" href="early-topic.html?year=2&amp;subject=maths&amp;lesson=1&amp;op=add&amp;mode=check">Try 2 questions</a>' : ''}
          ${year === '3' && subject === 'maths' ? '<a class="maths-button maths-primary" href="early-topic.html?year=3&amp;subject=maths&amp;lesson=1&amp;op=subtract&amp;mode=check">Try 2 questions</a>' : ''}
          ${year === '4' && subject === 'maths' ? '<a class="maths-button maths-primary" href="early-topic.html?year=4&amp;subject=maths&amp;lesson=1&amp;op=multiply&amp;mode=check">Try 2 questions</a>' : ''}
          ${year === '5' && subject === 'maths' ? '<a class="maths-button maths-primary" href="early-topic.html?year=5&amp;subject=maths&amp;lesson=2&amp;mode=check">Try 2 questions</a>' : ''}
          <a class="maths-button ${['K','1','2','3','4','5'].includes(year) && subject === 'maths' ? 'maths-secondary' : 'maths-primary'}" href="#topics">Choose a topic</a>
          <a class="maths-button maths-secondary" href="learn.html?year=${year}">Back to year home</a>
        </div>
      </div>
      ${orchard ? `<div class="orchard-welcome" aria-hidden="true"><i></i>${books?'<b>A</b><b>B</b><b>C</b>':'<b>1</b><b>2</b><b>3</b>'}<i></i></div>` :
        `<img class="maths-hero-image" src="${photos?photos.src('leaf'):'assets/'+assetFolder+'/'+year+'-hero.webp'}"  alt="" width="856" height="367">`}
    </section>
    <section class="maths-library" id="topics">
      <h2>${presentation.topicHeading}</h2>
      <div class="maths-topics">${cards}</div>
      <aside class="maths-practice">
        <h2>${presentation.callout}</h2>
        <div class="maths-actions">
          <a class="maths-button" href="${escape(presentation.practiceHref)}">${presentation.practiceLabel}</a>
          ${presentation.testHref ? `<a class="maths-button" href="${escape(presentation.testHref)}">${presentation.testLabel}</a>` : ''}
        </div>
      </aside>
    </section>`;
  if(expandedEnglish){
    const actions=main.querySelector('.maths-copy .maths-actions');
    const link=(href,title)=>{
      const a=document.createElement('a');
      a.href=href;
      a.className='maths-button maths-secondary';
      a.textContent=title;
      return a;
    };
    actions.lastElementChild.replaceWith(link(year==='2'?'english-year2-reading.html':'english-practice.html?grade=4&skill=reading','Reading library'),link('english-practice.html?grade='+year+'&skill=writing','Writing studio'));
    actions.append(link('english-practice.html?grade='+year+'&skill=writing&activity=51#lessonGrid','Writing challenges'));
    const bar=document.createElement('div');
    bar.className='e4-choose';
    bar.setAttribute('role','group');
    bar.setAttribute('aria-label','Choose an activity');
    const cards=Array.from(main.querySelectorAll('a.maths-topic:not(#english-reading)'));
    const heading=main.querySelector('.maths-library>h2');
    heading.after(bar);
    for(const label of ['Learn','Practice','Test']){
      const button=document.createElement('button');
      button.textContent=label;
      button.type='button';
      button.onclick=()=>{
        for(const b of bar.children)b.setAttribute('aria-pressed',String(b===button));
        for(const card of cards){
          const url=new URL(card.href);
          url.searchParams.set('mode',label.toLowerCase());
          card.href=url.href;
        }
      };
      bar.append(button);
    }
    (Array.from(bar.children).find(b=>b.textContent.toLowerCase()===new URLSearchParams(location.search).get('mode'))||bar.firstChild).click();
  }
  if ((orchard && !books) || subject==='science' || knowledgeUnits) {
    const actions=main.querySelector('.maths-practice .maths-actions');
    const heading=main.querySelector('.maths-library h2');
    const extras=subject==='science'?actions.querySelector('a'):null;
    if(courseUnits){
      const hub=document.createElement('a');
      hub.className='maths-button maths-secondary';
      hub.href=(knowledgeUnits?'general-knowledge':'science')+'.html?year='+year+'#project';
      hub.textContent='Year project';
      if(scienceUnits?.some(u=>u.topic)){
        const link=hub.cloneNode(false);
        link.href='science.html?year='+year+'#hazards';
        link.textContent='Natural hazards & climate';
        const exploreMore=link.cloneNode(false);
        exploreMore.href='science.html?year='+year+'&studio=labs';
        exploreMore.textContent='Science workshop';
        main.querySelector('.maths-copy .maths-actions').append(exploreMore);
        main.querySelector('.maths-copy .maths-actions').append(link);
      }
      if(knowledgeUnits){
        const challenges=hub.cloneNode(false);
        challenges.href='general-knowledge.html?year='+year+'&studio=challenges';
        challenges.textContent='GK challenges';
        main.querySelector('.maths-copy .maths-actions').append(challenges);
        const packs=hub.cloneNode(false);
        packs.href='general-knowledge.html?year='+year+'&pack=all';
        packs.textContent='100 extra questions';
        main.querySelector('.maths-copy .maths-actions').append(packs);
        for(const [label,activity] of [['World map','atlas'],['Daily & weekly','daily']]){
          const link=hub.cloneNode(false);
          link.href='general-knowledge.html?year='+year+'&activity='+activity+'#discover';
          link.textContent=label;
          main.querySelector('.maths-copy .maths-actions').append(link);
        }
      }
      main.querySelector('.maths-copy .maths-actions').append(hub);
    }
    actions.replaceChildren();
    const modes=['Learn','Practice','Test'];
    if(explore){
      modes.unshift('Explore');
      heading.textContent='Choose a topic to explore';
    }
    const links=[...main.querySelectorAll('a.maths-topic')];
    for(const mode of modes){
      const button=document.createElement('button');
      button.className='maths-button';
      button.textContent=mode;
      button.setAttribute('aria-pressed',String(mode===modes[0]));
      button.onclick=()=>{
        for(const option of actions.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===button));
        links.forEach((link,i)=>link.href=hrefFor(topics[i][0],i)+(subject==='science'?'&v=studio1':'')+'&mode='+mode.toLowerCase());
        heading.textContent='Choose a topic to '+(mode==='Practice'?'practise':mode.toLowerCase());
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:'start'});
      };
      actions.append(button);
    }
    if(extras){
      extras.textContent='Extra practice';
      actions.append(extras);
    }
    main.querySelector('.maths-practice h2').textContent='Choose an activity';
  }
  if (subject==='maths'||subject==='science'||knowledgeUnits) {
    const note=document.createElement('p');
    note.className='sg-course-note';
    note.textContent=knowledgeUnits
      ? '16 units  ·  15 examples and 30 practice questions per unit  ·  Masrur audio prompts'
      : subject==='science'
      ? '10 illustrated examples per topic  ·  20 practice questions  ·  Repeat the test any time'
      : (explore?'Interactive figures  ·  ':'')+'10 worked examples  ·  20 practice questions  ·  Take a new test any time';
    main.querySelector('.maths-library h2').after(note);
    if(subject==='maths'&&year==='K'&&/^#unit-[0-5]$/.test(location.hash)){
      location.replace(window.KMaths.url([1,23,29,35,40,43][Number(location.hash.at(-1))]));
    }
  }
  if(subject==='maths' && window.extraMaths?.(year).length){
    const first=main.querySelectorAll('a.maths-topic')[topics.length-window.extraMaths(year).length];
    const heading=document.createElement('h2');
    heading.textContent='More Year '+year+' skills and challenges';
    heading.id='more-skills';
    heading.style.cssText='grid-column:1/-1;margin:1em 0 0';
    first.before(heading);
    const shortcut=document.createElement('a');
    shortcut.href='#more-skills';
    shortcut.className='maths-button maths-secondary';
    shortcut.textContent='More skills and challenges';
    main.querySelector('.maths-hero .maths-actions').append(shortcut);
  }
  if (photos) {
    const cards = main.querySelector('.maths-topics');
    const controls = main.querySelector('.maths-practice');
    cards.before(controls);
    const chapters = [[0,'Living things, materials and forces'],[8,'Natural hazards and climate'],[14,'More investigations']];
    const links = [...cards.children];
    for (const [start,name] of chapters) {
      const heading=document.createElement('h3');
      heading.className='s4-section';
      heading.textContent=name;
      heading.id='s4-unit-'+(start+1);
      links[start].before(heading);
    }
    const jump = main.querySelector('a[href$="#hazards"]');
    if(jump) jump.href='#s4-unit-9';
    main.querySelector('.sg-course-note').textContent='26 units · 10 examples and 20 practice questions in each unit';
    controls.querySelector('h2').textContent='Activity';
    const firstMode=new URLSearchParams(location.search).get('mode');
    if(firstMode) [...controls.querySelectorAll('button')].find(b=>b.textContent.toLowerCase()===firstMode)?.click();
  }
  const footer = document.querySelector('footer');
  footer.className = 'maths-footer';
  footer.innerHTML = `<a href="learn.html?year=${year}">All ${label} subjects</a><a href="about.html">About</a><a href="privacy.html">Privacy</a><a href="support.html">Support</a>`;
}
