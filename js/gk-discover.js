// Local, keyboard-accessible activities for the General Knowledge hub.
window.gkFlag=(r,quiz=false)=>'<span class="atlas-flag" role="img" aria-label="'+(quiz?r.flag:'Flag of '+r.name)+'" style="background-position:'+(r.i%15*100/14)+'% '+Math.floor(r.i/15)*100/6+'%"></span>';
window.gkDiscover=function({host,year,course,html,get,save,shuffle,button,link,hub,session}){
 const atlas=window.GKAtlas,flag=window.gkFlag,grade=Number(year)||0;
 const featured=atlas.slice(15*grade,15*grade+15);
 const panel=document.createElement('section');
 panel.id='discover';
 host.querySelector('h1').nextElementSibling.after(panel);
 const route=new URLSearchParams(location.search),activity=route.get('activity')||'daily';
 const modes={daily:'Today',atlas:'World map',flags:'Flags',capitals:'Capitals',money:'Currencies',australia:'Australia',time:'Timeline',weekly:'Weekly challenge'};
 if(grade>=4)modes.news='In the news';
 const nav=Object.entries(modes).map(([k,v])=>link(hub+'&activity='+k+'#discover',v,k===activity?'primary':'')).join('');
 panel.innerHTML='<nav class="sc-row" aria-label="Discover">'+nav+'</nav><div class="sc-card" id="gk-discovery"></div>';
 const box=panel.lastElementChild;
 const opts=(a,val)=>a.map(r=>'<option value="'+r.i+'" '+(r.i===val?'selected':'')+'>'+html(r.name)+'</option>').join('');
 const symbols={AU:'The golden wattle is Australia’s floral emblem. Look for the kangaroo and emu on the coat of arms.',CA:'Both the beaver and the maple leaf are Canadian symbols.',IN:'India’s national animal is the tiger. Its national bird is the Indian peacock.',ZA:'South Africa’s national flower is the king protea. Its national animal is the springbok.',BD:'The shapla, or water lily, is Bangladesh’s national flower. The doyel is its national bird.',SG:'An orchid named Vanda Miss Joaquim is Singapore’s national flower.'};
 function mapView(r,peer=featured.find(c=>c!==r)){
  const all=atlas.filter(row=>!featured.includes(row)).sort((a,b)=>a.name.localeCompare(b.name));
  box.innerHTML='<small>WORLD ATLAS · 105 COUNTRIES</small><div class="sc-row"><h2>Find a country</h2><select aria-label="Country"><optgroup label="This year">'+opts(featured,r.i)+'</optgroup><optgroup label="More countries">'+opts(all,r.i)+'</optgroup></select></div>'+
   '<div class="atlas-view"><svg viewBox="0 0 720 360" class="atlas-land" role="group" aria-label="World map. Choose a coloured country or use the country list.">'+
   '<path d="M0 180H720M360 0V360" stroke="#89c1ce" stroke-dasharray="4 5"/>'+
   Object.entries(window.GKMap).map(([k,d])=>{
    const c=atlas.find(x=>x.code===k);
    return '<path d="'+d+'" '+(c?'data-country="'+c.i+'" class="'+(c===r?'current':featured.includes(c)?'featured':'other')+'"':'')+'>'+(c?'<title>'+html(c.name)+'</title>':'')+'</path>';
   }).join('')+atlas.filter(c=>['MV','MT','SG','BH','TO','WS'].includes(c.code)).map(c=>'<circle data-country="'+c.i+'" cx="'+c.x+'" cy="'+c.y+'" r="3" fill="#007871"/>').join('')+
   '<circle cx="'+r.x+'" cy="'+r.y+'" r="8" stroke="#ad3e19" fill="none" stroke-width="2" pointer-events="none"/></svg>'+
   '<div aria-live="polite">'+flag(r)+'<h3>'+html(r.name)+'</h3><p>'+html(r.region)+'</p><b>'+r.kind+' · '+html(r.cap)+'</b><p>'+html(r.extra)+'</p><p>Currency example · '+html(r.money)+' ('+r.iso+')</p><strong>'+html(r.site)+'</strong><p>'+html(r.detail)+'</p></div></div>'+
   '<p>Dark green marks this year’s countries. Choose any green area or use the list for small islands. The ring is a location guide. Boundaries are simplified and flag icons use a common frame.</p>'+
'<section class="gkx-compare"><h3>Compare two countries</h3><label>Compare '+html(r.name)+' with <select id="gkx-peer">'+
     opts(atlas.filter(c=>c!==r).sort((a,b)=>a.name.localeCompare(b.name)),peer.i)+'</select></label>'+
     '<div class="gkx-pair" aria-live="polite">'+[r,peer].map(c=>'<div>'+flag(c)+'<b>'+html(c.name)+'</b><span>'+html(c.kind)+' · '+html(c.cap)+'</span><span>'+html(c.money)+' ('+c.iso+')</span><span>'+html(c.site)+'</span></div>').join('')+'</div>'+
     '<p>'+(r.money===peer.money?'The two currency examples match.':'The two currency examples differ.')+' '+(grade>=3?'Which flag feature would help you tell them apart?':'Can you spot a colour on both flags?')+'</p>'+
     '<div class="sc-row">'+button('swap','Show '+peer.name+' on the map')+link(hub+'&activity=money#discover','Currency quiz →','primary')+'</div></section>'+
   '<details class="sc-word"><summary>National animals, birds and flowers</summary>'+Object.entries(symbols).map(([key,text])=>'<p><b>'+html(atlas.find(a=>a.code===key).name)+'</b> · '+html(text)+'</p>').join('')+'</details>'+
   '<details class="sc-word"><summary>Seven continents and five oceans</summary><p>In the seven-continent model we use Africa, Antarctica, Asia, Australia, Europe, North America and South America. Oceania is a wider region that includes Australia and many Pacific islands.</p><p>The Pacific, Atlantic, Indian, Southern and Arctic oceans are connected. The Pacific appears on both edges of this flat map. Imagine wrapping the edges together to make a globe.</p></details>'+
   '<small><a href="assets/gk/LICENSE.txt">Map, flag and country credits</a> · <a href="https://whc.unesco.org/en/list/">UNESCO World Heritage List ↗</a></small>';
  box.querySelector('select').onchange=e=>{mapView(atlas[e.target.value]);box.querySelector('select').focus({preventScroll:true})};
  box.querySelector('#gkx-peer').onchange=e=>{mapView(r,atlas[e.target.value]);box.querySelector('#gkx-peer').focus({preventScroll:true})};
  box.onclick=e=>{
    if(e.target.closest('[data-do="swap"]')){mapView(peer,r);box.querySelector('select').focus();return}
    const p=e.target.closest('[data-country]');if(p)mapView(atlas[p.dataset.country]);
  };
 }
 function round(items,name,key){
  let j=0,score=0;
  function ask(){
   const q=items[j];
   if(!q){
    const best=Math.max(Number(get(key))||0,score);
    const kept=save(key,best);
    box.innerHTML='<small>'+html(name)+'</small><h2>'+score+' out of '+items.length+'</h2><p>'+reward(score,items.length)+'</p><p>'+(kept?'Best on this device · '+best+'/'+items.length:'Scores unavailable in this browser')+'</p>'+button('again','Play again','primary')+session.warning()+session.help();
    box.onclick=e=>{if(e.target.closest('button'))start()};
    return;
   }
   const choices=q.choices;
   box.innerHTML='<small>'+html(name)+' · '+(j+1)+' OF '+items.length+'</small><h2>'+html(q.prompt)+'</h2>'+(q.pic||'')+
    '<div class="sc-row">'+choices.map((s,i)=>button('answer'+i,s)).join('')+'</div><div role="status"></div>';
   box.onclick=e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.do==='next'){j++;ask();box.querySelector('button').focus({preventScroll:true});return}
    const ok=choices[Number(b.dataset.do.slice(6))]===q.answer;
    if(q.ref)session.record([[q.ref,ok]]);
    score+=Number(ok);
    box.querySelectorAll('button').forEach((el,i)=>{el.disabled=true;if(choices[i]===q.answer)el.classList.add('sc-right')});
    box.querySelector('[role=status]').innerHTML='<p><b>'+(ok?'Correct! ':'Look again. ')+html(q.answer)+'</b> · '+html(q.why)+'</p>'+button('next',j===items.length-1?'Results':'Next →','primary');
    box.querySelector('[data-do=next]').focus({preventScroll:true});
   };
  }
  ask();
 }
 function countries(){
  const money=activity==='money',flags=activity==='flags',size=grade<2?5:10;
  round(shuffle(featured).slice(0,size).map(r=>{
   const field=money?'money':flags?'name':'cap';
   const choices=shuffle([r,...shuffle([...new Map(featured.filter(c=>c[field]!==r[field]).map(c=>[c[field],c])).values()]).slice(0,grade<2?1:grade<4?2:3)]).map(c=>c[field]);
   return {ref:activity+r.code,choices,prompt:money?'Which currency is used in '+r.name+'?':flags?'Whose flag is this?':r.name+' · Which '+r.kind.toLowerCase()+'?',pic:flags||money?flag(r,true):'',answer:r[field],why:money?r.name+' · '+r.money+'. '+r.kind+' · '+r.cap:flags?r.flag:r.name+' · '+r.kind+' · '+r.cap+'. '+r.extra};
  }),modes[activity],activity);
 }
const states=[
  ['NSW','New South Wales','Sydney','Waratah','Sydney Harbour','Murray River',151.21,-33.87],
  ['VIC','Victoria','Melbourne','Pink heath','Great Ocean Road','Yarra River',144.96,-37.81],
  ['QLD','Queensland','Brisbane','Cooktown orchid','Great Barrier Reef','Brisbane River',153.02,-27.47],
  ['WA','Western Australia','Perth','Red and green kangaroo paw','Ningaloo Reef','Swan River',115.86,-31.95],
  ['SA','South Australia','Adelaide','Sturt’s desert pea','Flinders Ranges','River Torrens',138.6,-34.93],
  ['TAS','Tasmania','Hobart','Tasmanian blue gum','Cradle Mountain','River Derwent',147.33,-42.88],
  ['NT','Northern Territory','Darwin','Sturt’s desert rose','Kakadu National Park','Katherine River',130.85,-12.46],
  ['ACT','Australian Capital Territory','Canberra','Royal bluebell','Parliament House','Molonglo River',149.13,-35.28]
 ];
 function australia(i=0){
  const [short,name,capital,flower,place,river]=states[i];
  box.innerHTML='<small>AUSTRALIA EXPLORER · SIX STATES AND TWO SELF-GOVERNING MAINLAND TERRITORIES</small><h2>Find a capital</h2><div class="sc-row">'+states.map(([k,n],j)=>button('state'+j,k,i===j?'primary':'','aria-label="'+n+'" aria-pressed="'+(i===j)+'"')).join('')+
  '</div><div class="atlas-view"><svg class="atlas-land" viewBox="578 192 102 84" role="img" aria-label="Capital city locations with '+capital+' highlighted"><path class="featured" d="'+window.GKMap.AU+'"/>'+
  states.map((a,j)=>'<circle cx="'+(360+2*a[6])+'" cy="'+(180-2*a[7])+'" r="0.95" fill="#173754"/>').join('')+
  '<circle cx="'+(360+2*states[i][6])+'" cy="'+(180-2*states[i][7])+'" r="2.4" fill="#f9bd4c" stroke="#7a3900" stroke-width=".6"/></svg><div aria-live="polite"><small>'+(i<6?'STATE':'TERRITORY')+' · '+short+'</small><h3>'+name+'</h3><b>Capital · '+capital+'</b><p>Flower · '+flower+'</p><p>River · '+river+'</p><p>Look for · '+place+'</p></div></div><p>Gold marks the capital. Other dots mark the remaining capitals. The rivers and landmarks may be far from the city.</p><a href="https://www.anbg.gov.au/emblems/">Australian National Botanic Gardens · Floral emblems ↗</a>';
  box.onclick=e=>{const b=e.target.closest('button');if(b){australia(+b.dataset.do.slice(5));box.querySelector('.primary').focus({preventScroll:true})}};
 }
const now=new Date();
 const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
 const week=Math.floor((day+3)/7);
 function reward(score,n){
  return score===n?'🏆 Golden oak · Full marks!':score>=n*.7?'🌳 Growing oak · Great progress!':'🌱 Seedling · You finished a round. Try the clues again.';
 }
 function weekly(){
  let seed=week*67+grade;
  const rand=n=>{seed=seed*16807%2147483647;return seed%n};
  const pool=course.units.slice();
  const length=grade<3?5:10;
  const list=Array.from({length},()=>{
   const u=pool.splice(rand(pool.length),1)[0],rows=u.facts.slice();
   const fact=rows.splice(rand(rows.length),1)[0],[answer,prompt,why]=fact;
   const choices=Array.from({length:grade<2?1:grade<4?2:3},()=>rows.splice(rand(rows.length),1)[0][0]);
   choices.splice(rand(choices.length+1),0,answer);
   return {ref:session.factId(course.units.indexOf(u),u.facts.indexOf(fact),1),prompt,why,answer,choices};
  });
  round(list,'Weekly challenge · New each Monday','week.'+week);
 }
 function daily(){
  const i=(day*71+grade*17)%240,u=course.units[i%16],a=u.facts[Math.floor(i/16)];
  const best=get('week.'+week);
  box.innerHTML='<div class="daily"><div><small>FACT OF THE DAY · '+html(now.toLocaleDateString('en-AU',{day:'numeric',month:'long'}))+'</small><h2>'+html(a[0])+'</h2><p>'+html(a[1])+' · '+html(a[2])+'</p><div class="sc-row">'+link(hub+'&unit='+(i%16+1),'Visit this unit')+link(hub+'&activity=weekly#discover','Weekly challenge →','primary')+'</div></div>'+
  '<div class="badge-box"><b>'+(best===null?'🌱 Your weekly goal':reward(Number(best),grade<3?5:10))+'</b><p>'+(best===null?'Try '+(grade<3?5:10)+' questions and earn a badge.':'Best on this device · '+best+'/'+(grade<3?5:10))+'</p><small>New each Monday</small></div></div>';
 }
 function time(){
  const ref=grade<2?Array.from({length:15},(_,i)=>i):shuffle(Array.from({length:15},(_,i)=>i));
  const entries=window.GKTimeline[year];
  let order=[],pool,attempt=0,points=0;
  function draw(){
   if(attempt===5){
    const best=Math.max(points,Number(get('sequence'))||0);
    const saved=save('sequence',best);
    box.innerHTML='<h2>'+points+' of 5 sequences correct</h2><p>'+reward(points,5)+'</p>'+(saved?'<p>Best on this device · '+best+'/5</p>':'')+button('reset','New timeline');
    box.onclick=e=>{if(e.target.closest('button'))time()};return;
   }
   if(!pool)pool=shuffle(ref.slice(attempt*3,attempt*3+3));
   const sorted=pool.slice().sort((a,b)=>a-b);
   const finished=order.length===3,ok=finished&&order.every((v,j)=>v===sorted[j]);
   if(ok)points++;
   box.innerHTML='<small>TIMELINE · '+(attempt+1)+' OF 5</small><h2>Choose from earliest to latest</h2><p>'+(grade<2?'Use the order in our example below.':'Use the dates below to check. A larger BCE year comes earlier. The label c. means about.')+'</p>'+
    '<div class="sc-row">'+pool.map(j=>button('time'+j,entries[j][1],'',order.includes(j)?'disabled':'')).join('')+'</div>'+
    '<div role="status"><p>'+order.map(j=>html(entries[j][1])).join(' → ')+'</p>'+
    (finished?'<b>'+(ok?'That’s right!':'Compare with this order')+'</b><ol>'+sorted.map(j=>'<li>'+html(entries[j].join(' · '))+'</li>').join('')+'</ol>'+button('advance',attempt===4?'Results':'Next three','primary'):button('undo','Undo','',order.length?'':'disabled'))+'</div>'+
    '<details class="sc-word" '+(grade<2?'open':'')+'><summary>Timeline guide</summary><ol>'+entries.map(e=>'<li>'+html(e.join(' · '))+'</li>').join('')+'</ol></details>';
   box.onclick=e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    const k=b.dataset.do;
    if(k==='advance'){attempt++;order=[];pool=null}
    else if(k==='undo')order.pop();
    else order.push(Number(k.slice(4)));
    draw();box.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
   };
  }
  draw();
 }
function news(){
  const info=[
   ['Rabat in Morocco holds the 2026 World Book Capital title. UNESCO chose Medellín in Colombia for 2027.','Which city comes next after Rabat?',['Medellín','Rio de Janeiro','Accra'],'Read the title years in order. Medellín follows Rabat.'],
   ['UNESCO named Medellín the World Book Capital for 2027 in a release dated 16 March 2026.','Which claim is backed by the dates?',['The announcement came before the title year','The release was published in 2027','Rabat holds the 2027 title'],'A selection can be announced well before an event takes place.'],
   ['A news page copies the UNESCO announcement dated 16 March 2026. Another page repeats it with a different headline. Both report that Medellín was chosen for 2027.','How many independent original announcements have you found?',['One','Two','Three'],'All three versions trace back to the same UNESCO release. Seek a separate source for a second check.']
  ][grade-4];
  box.innerHTML='<small>IN THE NEWS · 16 MARCH 2026</small><h2>One announcement, two years</h2><p>'+html(info[0])+'</p><a href="https://www.unesco.org/en/articles/unesco-designates-medellin-world-book-capital-2027">Read UNESCO’s announcement ↗</a><h3>'+html(info[1])+'</h3><div class="sc-row">'+shuffle([0,1,2]).map(i=>button('news'+i,info[2][i])).join('')+'</div><p role="status"></p>'+link(hub+'&unit=16','Open unit 16 →');
  box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
   box.querySelector('[role=status]').textContent=(b.dataset.do==='news0'?'Correct. ':'Look again. ')+info[3];
   box.querySelector('[data-do=news0]').classList.add('sc-right');
  };
 }
 function more(){
  if(activity==="news"&&grade>=4)return news();
  if(activity==='australia')australia();
  else if(activity==='weekly')weekly();
  else if(activity==='time')time();
  else daily();
 }

 function start(){
  if(activity==='atlas')mapView(featured[0]);
  else if(['flags','capitals','money'].includes(activity))countries();
  else more();
 }
 start();
 if(location.hash==='#discover')requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}));
};
