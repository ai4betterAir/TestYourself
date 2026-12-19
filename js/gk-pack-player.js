'use strict';
// Extra quizzes use a separate score key and leave unit attempts and notebooks intact.
window.gkPacks=function({main,year,hub,label,yearPicker,params,link,shuffle,html,get,save,session,custom}){
 const packs=window.GKQuizPacks[year],id=custom?session.active:params.get('pack'),mixed=id==='mix';
 const pack=packs.find((_,i)=>String(i+1)===id);
 const route=(n,m)=>custom?session.href(n)+'&mode='+m:hub+'&pack='+n+'&mode='+m;
 const home=custom?session.home:hub+'&pack=all';
 const test=!!custom?.exam||(id!=='revision'&&params.get('mode')==='test');
 const olympiad=id==='olympiad';
 const scoreKey=n=>'extra.'+n+'.best';
 function media(key){
   if(!key)return '';
   if(key==='launch'||key==='deep'){
     const rocket=key==='launch';
     const alt=rocket?'A tall white cylinder with a pointed nose stands upright beside launch towers.':'A dark field filled with bright spots and faint patches of different shapes and colours.';
     return '<figure class="gkx-photo"><img src="assets/gk/'+(rocket?'rocket.jpg':'hubble_deep_field.jpg')+'" alt="'+alt+'"><figcaption>Photo · '+(rocket?'SpaceX':'NASA')+'</figcaption></figure>';
   }
   if(key.startsWith('map')){
     const c=window.GKAtlas.find(r=>r.code===key.slice(3));
     const land=Object.values(window.GKMap).join(' ');
     return '<svg viewBox="0 0 720 360" role="img" aria-label="Country highlighted in '+html(c.region)+' near '+Math.abs((c.y-180)/2)+' degrees '+(c.y>180?'south':'north')+'"><rect width="720" height="360" fill="#d8effc"/><path fill="#8ebda8" d="'+land+'"/><path fill="#006558" stroke="#064542" stroke-width="1.5" d="'+window.GKMap[c.code]+'"/><circle cx="'+c.x+'" cy="'+c.y+'" r="19" fill="none" stroke="#ef920d" stroke-width="6"/></svg>';
   }

   if(/^[A-Z]{2}$/.test(key)){
     const country=window.GKAtlas.find(r=>r.code===key);
     return window.gkFlag(country,true);
   }
   const tables={
     market:['Market prices',['Item','Price'],['Bag of apples','$2'],['Loaf of bread','$4'],['Milk','$3']],
     bus:['Morning timetable · all times am',['Bus','Park','Library','Museum'],['A','9:00','9:10','9:20'],['B','9:15','9:25','9:35'],['C','9:30','9:40','9:50']],
     books:['School library · loans by month',['Section','June','July'],['Fiction',40,50],['Science',20,30],['History',30,20]],
     games:['Three teams from the league',['Team','Wins','Draws','Losses'],['Gold',2,1,1],['Blue',3,0,1],['Green',1,2,1]],
     energy:['Electricity use · one day',['Device','Power (W)','Hours on'],['Heater','1,000',2],['Fan',50,8],['Lamp',10,5]]
   };
   if(tables[key]){
     const [caption,heads,...rows]=tables[key];
     return '<table class="gkp-data"><caption>'+caption+'</caption><thead><tr>'+
       heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
       rows.map(([name,...cells])=>'<tr><th scope="row">'+name+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
   }
   if(key==='rain'){
     const values=[6,0,12,3,9];
     return '<figure class="gkp-plot"><figcaption>Daily rainfall in millimetres</figcaption>'+
       values.map((v,i)=>'<div><b>'+['Monday','Tuesday','Wednesday','Thursday','Friday'][i]+'</b><span style="--rain:'+v/12*100+'%"></span><b>'+v+'</b></div>').join('')+'</figure>';
   }
   if(key==='survey'){
     return '<table><caption>Water access · Fictional household survey</caption><thead><tr><th>Island</th><th>Households surveyed</th><th>Share with access</th></tr></thead><tbody>'+
       [['A',100,80],['B',400,90],['C',200,95]].map(([name,n,p])=>'<tr><th scope="row">'+name+'</th><td>'+n+'</td><td>'+p+'%</td></tr>').join('')+'</tbody></table>';
   }
   const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="#173656" text-anchor="middle" font-size="16" font-weight="800">'+s+'</text>';
   const dot=(x,y,s)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="white" stroke="#214966" stroke-width="2"/>'+text(x,y+5,s);
   const sky='<rect width="360" height="180" fill="#dcf3ff"/>';
   const sea='<path fill="#58bbdf" d="M0 120h360v60H0z"/><path stroke="#bdf1ff" stroke-width="4" d="M25 140h39m-9 21h50m170-26h42m-90 22h60"/>';
   const north='<path fill="#173656" d="M323 56l10-28 10 28-10-6z"/>'+text(333,22,'N');
   const tree='<path stroke="#93562f" stroke-width="7" d="M0 -5v22"/><circle cy="-6" r="15" fill="#178359"/>';
   const pond='<ellipse rx="27" ry="13" fill="#249ace"/><path d="M-14 -2h15m-6 6h17" stroke="white" stroke-width="2"/>';
   const house='<rect x="-23" y="-9" width="46" height="25" fill="#ffca68"/><path fill="#bb4e3d" d="M-29 -8L0 -25 29 -8z"/><path fill="#25597c" d="M-5 16V0H5v16M-18 -2h8v9h-8M10 -2h8v9h-8"/>';
   const at=(x,y,obj)=>'<g transform="translate('+x+','+y+')">'+obj+'</g>';
   let alt,scene;
   switch(key){
     case 'clock3':
     case 'clock730':
     case 'clock945':{
       const [hour,minute]={clock3:[3,0],clock730:[7,30],clock945:[9,45]}[key];
       alt='Clock face. Short hand '+(minute?'between '+hour+' and '+(hour+1):'at '+hour)+'. Long hand at '+(minute/5||12)+'.';
       const dial=Array.from({length:12},(_,i)=>{
         const a=i*Math.PI/6;
         return text(180+67*Math.sin(a),95-67*Math.cos(a),i||12);
       }).join('');
       const hand=(deg,len,colour,width)=>'<path transform="rotate('+deg+' 180 90)" d="M180 90v-'+len+'" stroke="'+colour+'" stroke-width="'+width+'" stroke-linecap="round"/>';
       scene='<circle cx="180" cy="90" r="85" fill="white" stroke="#037970" stroke-width="5"/>'+dial+
         hand(hour*30+minute/2,40,'#173656',7)+hand(minute*6,55,'#ba4727',4)+'<circle cx="180" cy="90" r="5" fill="#173656"/>';
       break;
     }
     case 'garden':{
       alt='Four red flowers, three yellow flowers and two purple flowers in separate rows.';
       const flower=colour=>Array.from({length:6},(_,i)=>'<circle transform="rotate('+i*60+')" cy="-12" r="8" fill="'+colour+'"/>').join('')+
         '<circle r="7" fill="#70401d" stroke="white" stroke-width="2"/>';
       scene=['Red','Yellow','Purple'].map((name,r)=>text(45,35+60*r,name)+
         Array.from({length:4-r},(_,i)=>at(117+i*61,30+r*60,flower(['#da3848','#ffc321','#8c50c7'][r]))).join('')).join('');
       break;
     }
     case 'web':{
       alt='Food to eater. Grass to rabbit to eagle. Grass to mouse to snake to eagle.';
       const arrow=(x,y,dx,dy)=>at(x,y,'<path d="M0 0L'+dx+' '+dy+'" stroke="#086f66" stroke-width="3"/>'+
         '<path transform="translate('+dx+' '+dy+') rotate('+Math.atan2(dy,dx)*180/Math.PI+')" d="M0 0l-11 -6v12Z" fill="#086f66"/>');
       const node=(x,y,s)=>at(x,y,'<rect x="-35" y="-17" width="70" height="34" rx="10" fill="#dbf2e2" stroke="#599889"/>'+text(0,5,s));
       scene=arrow(67,73,73,-30)+arrow(214,43,77,30)+arrow(57,107,29,25)+arrow(152,143,55,0)+arrow(272,132,29,-25)+
         node(39,90,'Grass')+node(177,36,'Rabbit')+node(115,143,'Mouse')+node(244,143,'Snake')+node(320,90,'Eagle');
       break;
     }
     case 'home':
       alt='A cabin with a roof, door and windows sits on a floating hull.';
       scene=sky+sea+'<circle cx="68" cy="40" r="22" fill="#ffc343"/><g transform="translate(180,80) scale(2.2)">'+house+'</g><path fill="#1b476f" d="M84 113h192l-25 24H109z"/><path stroke="#fff" stroke-width="4" d="M97 121h166"/>';
       break;
     case 'island':
       alt='Blue water on every side of green land.';
       scene='<rect width="360" height="180" fill="#68c9eb"/><ellipse cx="180" cy="96" rx="100" ry="48" fill="#ffe4a5" stroke="#abe9ff" stroke-width="10"/><ellipse cx="180" cy="91" rx="90" ry="39" fill="#8fc862"/>'+at(149,79,tree)+at(179,98,tree)+at(211,70,tree)+'<path fill="#264b63" d="M24 70h46l-9 10H34z"/><path fill="white" d="M47 37v30h-19z"/>';
       break;
     case 'globe':
       alt='A round blue model with green land and a stand.';
       scene=sky+'<path stroke="#294763" stroke-width="7" d="M180 130v34m-38 0h76"/><circle cx="180" cy="77" r="65" fill="#399ece"/><path fill="#8acb69" d="M120 58q10-32 45-41l25 12-9 9-23 6-9 20-10 9zm33 17 35 9 5 12-23 38-3-27-17-14zm45-50 16 4q26 17 28 53l-16 21-8-28-21-15 15-12z"/><path d="M111 86a70 70 0 0 0 139-14" stroke="#294763" stroke-width="4" fill="none"/>';
       break;
     case 'town':
       alt='North is up. Top row from left is Park, Shop. Bottom row is School, Pond. Paths join neighbours along rows and columns.';
       scene='<rect width="360" height="180" fill="#e3f4db"/><path d="M80 45H245V135H80z" stroke="#c69863" stroke-width="12" fill="none"/>'+north+
         [[80,45,tree,'Park'],[245,45,'<path fill="#6fc6ca" d="M-22 -9h44v25h-44z"/><path d="M-26 -16h52v13h-52z" fill="#be4246"/><path stroke="white" stroke-width="7" d="M-15 -16v13M0 -16v13M15 -16v13"/>','Shop'],[80,135,house,'School'],[245,135,pond,'Pond']].map(([x,y,icon,name])=>at(x,y,'<rect x="-42" y="-35" width="84" height="70" rx="14" fill="white"/>'+at(0,-8,icon)+text(0,26,name))).join('');
       break;
     case 'grid':
       alt='North is up. Columns A, B and C run from left to right. Rows 1, 2 and 3 run down. The star is top right, the tree is middle left, the tent is in the centre and the lake is bottom centre.';
       scene='<rect width="360" height="180" fill="#eef8ef"/><path fill="white" stroke="#6c9990" stroke-width="2" d="M58 27H298V171H58zM138 27v144m80 0V27M58 75h240M58 123h240"/>'+north+
         ['A','B','C'].map((c,i)=>text(98+i*80,20,c)+text(38,57+48*i,i+1)).join('')+
         at(258,51,'<path fill="#f3ac21" stroke="#af6b13" d="M0 -19l5 12 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z"/>')+at(98,99,tree)+at(178,99,'<path fill="#dd6940" d="M-26 16L0 -19 26 16Z"/><path fill="#803b36" d="M-8 16L0 -2 8 16Z"/>')+at(178,147,pond);
       break;
     case 'river':
       alt='The river starts at A. A stream from B joins it before C. Water flows past C to D at the sea.';
       scene='<rect width="360" height="180" fill="#e4f3d0"/><path fill="#70cdee" d="M300 0q-33 50-16 100t-13 80h89V0z"/><path d="M30 46Q72 94 141 96T290 130M150 28Q108 56 141 96" stroke="#248bbc" stroke-width="17" fill="none"/><path stroke="white" stroke-width="4" fill="none" d="M73 71l5 10-11 3M124 58l6 9 8-8M239 108l6 11-12 3"/>'+dot(30,46,'A')+dot(150,28,'B')+dot(198,103,'C')+dot(290,130,'D')+text(325,85,'Sea');
       break;
     case 'peaks':
       alt='The ridge rises from the left to A, dips to B, rises to the higher C, and drops to D at the foot.';
       scene=sky+'<path fill="#59847e" d="M0 164L77 65 151 116 235 28 326 164Z"/><path fill="#fff" d="M52 97L77 65 118 93 90 88 78 98 70 91ZM193 72L235 28 267 76 239 61 224 73 215 64Z"/><path fill="#98c76f" d="M0 162h360v18H0z"/>'+dot(77,65,'A')+dot(151,116,'B')+dot(235,28,'C')+dot(326,158,'D');
       break;
     default:throw Error('Unknown illustration '+key);
   }
   return '<svg role="img" aria-label="'+html(alt)+'" viewBox="0 0 360 180" xmlns="http://www.w3.org/2000/svg">'+scene+'</svg>';
 }
 function card(title,n,total,art){
   const best=get(scoreKey(n));
   return '<article class="sc-card" id="quiz-'+n+'"><img class="gk-art" alt="" src="assets/general-knowledge-homepages/'+year+'-'+art+'.webp" width="480" height="132">'+
     '<small>'+(n==='mix'?'MIXED ROUND':'QUIZ '+n)+' · '+total+' QUESTIONS</small><h2>'+html(title)+'</h2>'+
     (best===null?'':'<p>Best test on this device · '+html(best)+'/'+total+'</p>')+
     '<div class="sc-row">'+link(route(n,'practice'),'Practice','primary')+link(route(n,'test'),'Test')+'</div></article>';
 }
 if(!custom&&!pack&&!mixed){
   document.title='Extra quizzes · '+document.title;
   main.innerHTML='<div class="sc-row">'+link(hub,'← All units')+yearPicker+'</div>'+
     '<small>'+label.toUpperCase()+' · GENERAL KNOWLEDGE</small><h1>100 extra questions</h1>'+
     '<p>'+(year==='K'?'Read each clue together and let your child choose. ':'')+'Practise with explanations or take a test and check your answers at the end.</p>'+
     session.help()+'<nav class="sc-row" aria-label="Quiz shortcuts">'+link('#quiz-5','Jump to quizzes 5–10')+link('#mixed','Mixed round')+'</nav>'+
     '<div class="gkp-list">'+packs.map((p,i)=>card(p.title,i+1,p.items.length,[2,0,1,3,4,5,2,1,3,0][i])).join('')+'</div>'+
     '<section class="gkp-mix" id="mixed">'+card('One from each quiz, plus two more','mix',12,4)+'</section>';
   if(['#quiz-5','#mixed'].includes(location.hash))requestAnimationFrame(()=>main.querySelector(location.hash)?.scrollIntoView());
   main.querySelector('#gk-year').onchange=e=>location.assign('general-knowledge.html?year='+e.target.value+'&pack=all');
   return;
 }
 const title=custom?custom.title:mixed?'Mixed round':pack.title;
 document.title=title+' · '+document.title;
 main.innerHTML='<div class="sc-row">'+link(home,custom?'← GK challenges':'← Extra quizzes')+link(hub,'All units')+'</div>'+
   '<small>'+label.toUpperCase()+' · GENERAL KNOWLEDGE · '+(test?'TEST':'PRACTICE')+'</small><h1>'+html(title)+'</h1>'+
   '<section class="sc-card" id="gkp-play"></section>';
 const box=main.querySelector('#gkp-play');
 // Preserve the 12-point mixed score while covering every topic exactly once before extras.
 function mixedRound(){
   const groups=packs.map(p=>test?shuffle(p.items):session.priority(p.items).reverse());
   const oneEach=groups.map(g=>g.pop());
   const extra=shuffle(groups).slice(0,2).map(g=>g.pop());
   return shuffle([...oneEach,...extra]);
 }
 const rows=custom?(test&&!olympiad?shuffle(custom.rows):custom.rows):mixed?mixedRound():test?shuffle(pack.items):pack.items;
 const items=rows.map(([art,q,choices,why],i)=>({ref:session.byRow.get(rows[i]),art,q,choices:shuffle(choices),why,answer:choices[0]}));
 const total=items.length,last=total-1,senior=Number(year)>=3;
 let index=0,done=false,timer;
 const deadline=custom?.seconds?Date.now()+custom.seconds*1000:null;
 function tick(){
   if(done||!deadline)return;
   const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
   if(!left){finish(true);return}
   box.querySelector('time').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' remaining';
 }
 const action=(id,s,primary=false,disabled=false)=>'<button type="button" data-action="'+id+'" class="'+(primary?'primary':'')+'" '+(disabled?'disabled':'')+'>'+s+'</button>';
 const picture=a=>a?'<div class="gkp-media">'+media(a)+'</div>':'';
 function focusHeading(){
   box.querySelector('h2').focus({preventScroll:true});
   if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'});
 }
 function render(move=false){
   const item=items[index],picked=item.pick!==undefined,feedback=picked&&!test,correct=item.pick===item.answer;
   box.innerHTML=(deadline?'<time class="gkx-time" role="timer"></time>':'')+'<small>QUESTION '+(index+1)+' OF '+total+'</small><progress max="'+total+'" value="'+(index+1)+'"></progress>'+
     picture(item.art)+'<h2 tabindex="-1">'+html(item.q)+'</h2>'+
     (senior&&!test&&!picked?window.GKCoach.think(html,item.q,item.art):'')+
     '<div class="gkp-options">'+item.choices.map((s,i)=>'<button type="button" data-choice="'+i+'" aria-pressed="'+(item.pick===s)+'"'+
       (feedback?' disabled class="'+(s===item.answer?'sc-right':item.pick===s?'gkp-miss':'')+'"':'')+'>'+html(s)+'</button>').join('')+'</div>'+
     '<div tabindex="-1" class="gkp-feedback">'+(feedback?'<div class="sc-result"><strong>'+(correct?'Correct!':'Answer · '+html(item.answer))+'</strong> '+html(item.why)+'</div>'+(senior?window.GKCoach.steps(html,item.q,item.answer,item.why):''):'')+'</div>'+
     (test?'<p>You can change your answers until you submit.</p>':'')+
     '<div class="sc-row">'+(index&&test?action('back','Previous'):'')+
     (feedback&&!correct?action('retry','Try again'):'')+action('next',index<last?'Next →':test?'Submit test':'See results',true,!picked)+'</div>';
   tick();if(move)focusHeading();
 }
 function finish(expired=false){
   if(done)return;
   done=true;
   clearInterval(timer);
   if(test)session.record(items.filter(t=>t.first!==undefined).map(t=>[t.ref,t.first===t.answer]));
   const score=items.filter(t=>t.first===t.answer).length;
   const best=Math.max(Number(get(scoreKey(id)))||0,score);
   const saved=test&&!olympiad&&save(scoreKey(id),best);
   box.innerHTML='<h2 tabindex="-1" id="gkp-score">'+(test?'Test score':'First tries')+' · '+score+'/'+total+'</h2>'+
     (expired?'<p role="status">Time is up. Unanswered questions scored zero.</p>':'')+
     (olympiad?session.medal(score,total,!!deadline):test?'<p>'+(saved?'Best test on this device · '+best+'/'+total:'Your score could not be saved in this browser.')+'</p>':'')+
     session.warning()+session.help()+
     (id==='revision'?'<p>Review on three separate days to clear each clue. A mistake returns it to today’s queue.</p>':olympiad?'':'<div class="sc-row">'+link(route(id,test?'test':'practice'),'Play again','primary')+link(route(id,test?'practice':'test'),test?'Practise':'Take the test')+link(home,'Choose a quiz')+'</div>')+
     '<h3>Check your answers</h3>'+items.map((t,i)=>'<details class="sc-word"><summary>'+(i+1)+'. '+(t.first===t.answer?'Correct':'Review')+' · '+html(t.q)+'</summary>'+
       picture(t.art)+(t.first!==t.answer?'<p>'+(test?'Your answer':'Your first try')+' · '+html(t.first??'Unanswered')+'</p>':'')+
       '<strong>Answer · '+html(t.answer)+'</strong><p>'+html(t.why)+'</p>'+(senior?window.GKCoach.steps(html,t.q,t.answer,t.why):'')+'</details>').join('');
   focusHeading();
 }
 box.onclick=e=>{
   if(done)return;
   if(deadline&&Date.now()>=deadline){finish(true);return}
   const btn=e.target.closest('button');
   if(!btn||btn.disabled)return;
   const item=items[index];
   if(btn.hasAttribute('data-choice')){
     item.pick=item.choices[Number(btn.dataset.choice)];
     if(!test&&item.first===undefined)session.record([[item.ref,item.pick===item.answer]]);
     if(test||item.first===undefined)item.first=item.pick;
     render();
     box.querySelector(test?'[aria-pressed="true"]':'.gkp-feedback').focus({preventScroll:true});
   }else if(btn.dataset.action==='retry'){
     item.pick=undefined;
     render(true);
   }else if(btn.dataset.action==='back'){
     index--;
     render(true);
   }else if(btn.dataset.action==='next'&&item.pick!==undefined){
     if(index===last)finish();
     else{index++;render(true)}
   }
 };
 render();
 if(deadline){
   timer=setInterval(tick,500);
   document.addEventListener('visibilitychange',tick);
   window.addEventListener('pageshow',tick);
 }
};
