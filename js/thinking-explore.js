import {puzzle} from './thinking-puzzles.js?v=2';
import {card} from './thinking-player.js?v=reading1';

function css(href){
  return new Promise(resolve=>{
    const link=document.createElement('link');
    link.rel='stylesheet';
    link.href=href;
    link.onload=link.onerror=resolve;
    document.head.append(link);
  });
}
// Reading and Thinking share the navigation, independent answer cards and audio controls.
export async function mount(topics,oc,requested,reader=null){
  const subject=reader?'Reading':'Thinking Skills';
  const topicLabel=reader?'Reading topics':'Thinking topics';
  const current=topics.find(t=>t[0]===requested)||topics[0];
  const [id,,title]=current;
  const course=oc?'OC':'Selective';
  const base=reader?(oc?'selective-practice.html?exam=oc&stream=reading':'selective-reading-practice.html'):
    'selective-practice.html?'+(oc?'exam=oc&':'')+'stream=thinking';
  const url=(key,view='explore')=>base+(base.includes('?')?'&':'?')+(key?'topic='+key+'&':'')+'view='+view;
  const home=oc?'oc.html':'selective.html';
  const model=i=>reader?reader(id,!oc,i):puzzle(id,!oc,i);
  const opening=model(0);
  const classes=reader?['Close reading','Language and style','Structure and evidence']:['Reading clues','Numbers and data','Words and relationships','Visual reasoning'];
  const groups=reader?[topics.slice(0,3),topics.slice(3,6),topics.slice(6)]:[topics.slice(0,4),topics.slice(4,9),topics.slice(9,12),topics.slice(12)];
  const links=groups.map((g,j)=>`<div class="mr-group"><div class="mr-strand">${classes[j]}</div>${g.map(([key,icon,name])=>
    `<a href="${url(key)}" ${key===id?'aria-current="page"':''}><i aria-hidden="true" style="--h:${[261,187,353,208][j]}">${icon}</i>${name}</a>`).join('')}</div>`).join('');
  const head=document.querySelector('body > header');
  const main=document.querySelector('main');
  await Promise.all([css('css/reasoning.css?v=8'),css('css/thinking-explore.css?v=1')]);
  if(reader){
    await css('css/reading-explore.css?v=1');
    document.body.classList.add('reading-explore');
  }
  document.title=title+' · '+course+' '+subject+' | Acorn & Shine';
  document.body.classList.add('mr','tk');
  // Keep the live header and its navigation listeners intact.
  head.classList.replace('sel-header','mr-head');
  head.querySelector('.sel-brand').className='mr-logo';
  head.querySelector('nav').innerHTML=`<a href="index.html">Home</a><a href="${home}">${course}</a>
    <a href="${oc?'oc-practice.html':'selective-practice.html?stream=math'}">Maths</a><a href="${base}" aria-current="page">${subject}</a>`;
  head.insertAdjacentHTML('beforeend','<div class="nav-actions"><a href="sign-in.html">Sign in</a></div>');
  main.id='main-content';
  main.innerHTML=`<div class="mr-hero"><a href="${home}">← ${oc?'Opportunity Class':'Selective test'} preparation</a>
      <h1>${course} ${subject}</h1><div class="tk-art" aria-hidden="true">${reader?'Aa <b>?</b>':'◆ ● ▲ <b>?</b>'}</div></div>
    <div class="mr-grid"><aside><details><summary>Choose topic · ${title}</summary><h2>${topicLabel}</h2>
    <label><input type="search" placeholder="Search topics…" aria-label="Search ${topicLabel}"></label>
    <nav aria-label="${topicLabel}">${links}</nav><p hidden>No matching topics</p></details>
    <a class="tk-mix" href="${url(null,'practice')}">Mixed practice</a><a class="tk-mix" href="${url(null,'mock')}">Mixed test</a></aside>
    <section class="mr-work"><div class="mr-tabs"><h2>${title}</h2>
    <nav aria-label="Topic activities">${[['explore','Explore'],['learn','Learn'],['practice','Practice'],['mock','Test']].map(([v,n])=>
      `<a href="${url(id,v)}" ${v==='explore'?'aria-current="page"':''}>${n}</a>`).join('')}</nav></div>
    <div class="mr-panel"><h2>${opening.title}</h2>${reader?'<p class="rd-info">Try an answer, then open the steps to highlight the evidence. Masrur reads the question or gives a listening prompt. Follow the written steps as he guides you.</p>':''}<div class="tk-intro"></div>
    <h3 class="tk-sub">Worked examples</h3><div class="tk-pair"></div><div class="tk-last"></div>
    <div class="tk-next"><a href="${url(id,'learn')}">Continue to Learn →</a></div></div></section></div>
    <footer>Independent ${course} practice by Acorn &amp; Shine.</footer>`;
  main.querySelector('.tk-intro').append(card(opening,'Think first','think'));
  main.querySelector('.tk-pair').append(card(model(1),'Example 1','worked'),card(model(2),'Example 2','worked'));
  main.querySelector('.tk-last').append(card(model(3),'Your turn','try'));
  const side=main.querySelector('aside details'), list=side.querySelector('nav');
  const wide=matchMedia('(min-width:821px)');
  const resize=()=>{side.open=wide.matches;};
  const centre=()=>{
    if(side.open)list.scrollTop=list.querySelector('[aria-current]').offsetTop-list.clientHeight/2;
  };
  resize();wide.addEventListener('change',resize);side.ontoggle=centre;centre();
  side.querySelector('input').oninput=event=>{
    const term=event.target.value.trim().toLowerCase();
    for(const group of list.children){
      for(const a of group.querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(term);
      group.hidden=!group.querySelector('a:not([hidden])');
    }
    side.querySelector('p').hidden=!!list.querySelector('a:not([hidden])');
    if(term)list.scrollTop=0;else centre();
  };
  // The shared Maths stylesheet normally expects a custom SVG trigger.
  if(!head.classList.contains('as-mobile-ready'))await import('./mobile-navigation.js?v=numeracy5');
}
