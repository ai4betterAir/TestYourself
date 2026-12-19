'use strict';
// Extra quizzes use a separate score key and leave unit attempts and notebooks intact.
window.gkPacks=function({main,year,hub,label,yearPicker,params,link,shuffle,html,get,save}){
 const packs=window.GKQuizPacks[year],id=params.get('pack'),mixed=id==='mix';
 const pack=/^[1-4]$/.test(id)?packs[Number(id)-1]:null;
 const route=(n,m)=>hub+'&pack='+n+'&mode='+m;
 const home=hub+'&pack=all',test=params.get('mode')==='test';
 const scoreKey=n=>'extra.'+n+'.best';
 function media(key){
   if(!key)return '';
   if(/^[A-Z]{2}$/.test(key)){
     const country=window.GKAtlas.find(r=>r.code===key);
     return window.gkFlag(country,true);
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
   return '<article class="sc-card"><img class="gk-art" alt="" src="assets/general-knowledge-homepages/'+year+'-'+art+'.webp" width="480" height="132">'+
     '<small>'+(n==='mix'?'MIXED ROUND':'QUIZ '+n)+' · '+total+' QUESTIONS</small><h2>'+html(title)+'</h2>'+
     (best===null?'':'<p>Best test on this device · '+html(best)+'/'+total+'</p>')+
     '<div class="sc-row">'+link(route(n,'practice'),'Practice','primary')+link(route(n,'test'),'Test')+'</div></article>';
 }
 if(!pack&&!mixed){
   document.title='Extra quizzes · '+document.title;
   main.innerHTML='<div class="sc-row">'+link(hub,'← All units')+yearPicker+'</div>'+
     '<small>'+label.toUpperCase()+' · GENERAL KNOWLEDGE</small><h1>40 extra questions</h1>'+
     '<p>'+(year==='K'?'Read each clue together and let your child choose. ':'')+'Practise with explanations or take a test and check your answers at the end.</p>'+
     '<div class="gkp-list">'+packs.map((p,i)=>card(p.title,i+1,p.items.length,[2,0,1,3][i])).join('')+'</div>'+
     '<section class="gkp-mix">'+card('Three questions from each quiz','mix',12,4)+'</section>';
   main.querySelector('#gk-year').onchange=e=>location.assign('general-knowledge.html?year='+e.target.value+'&pack=all');
   return;
 }
 const title=mixed?'Mixed round':pack.title;
 document.title=title+' · '+document.title;
 main.innerHTML='<div class="sc-row">'+link(home,'← Extra quizzes')+link(hub,'All units')+'</div>'+
   '<small>'+label.toUpperCase()+' · GENERAL KNOWLEDGE · '+(test?'TEST':'PRACTICE')+'</small><h1>'+html(title)+'</h1>'+
   '<section class="sc-card" id="gkp-play"></section>';
 const box=main.querySelector('#gkp-play');
 const rows=mixed?shuffle(packs.flatMap(p=>shuffle(p.items).slice(0,3))):test?shuffle(pack.items):pack.items;
 const items=rows.map(([art,q,choices,why])=>({art,q,choices:shuffle(choices),why,answer:choices[0]}));
 const total=items.length,last=total-1;
 let index=0;
 const action=(id,s,primary=false,disabled=false)=>'<button type="button" data-action="'+id+'" class="'+(primary?'primary':'')+'" '+(disabled?'disabled':'')+'>'+s+'</button>';
 const picture=a=>a?'<div class="gkp-media">'+media(a)+'</div>':'';
 function focusHeading(){
   box.querySelector('h2').focus({preventScroll:true});
   if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'});
 }
 function render(move=false){
   const item=items[index],picked=item.pick!==undefined,feedback=picked&&!test,correct=item.pick===item.answer;
   box.innerHTML='<small>QUESTION '+(index+1)+' OF '+total+'</small><progress max="'+total+'" value="'+(index+1)+'"></progress>'+
     picture(item.art)+'<h2 tabindex="-1">'+html(item.q)+'</h2>'+
     '<div class="gkp-options">'+item.choices.map((s,i)=>'<button type="button" data-choice="'+i+'" aria-pressed="'+(item.pick===s)+'"'+
       (feedback?' disabled class="'+(s===item.answer?'sc-right':item.pick===s?'gkp-miss':'')+'"':'')+'>'+html(s)+'</button>').join('')+'</div>'+
     '<div tabindex="-1" class="gkp-feedback">'+(feedback?'<div class="sc-result"><strong>'+(correct?'Correct!':'Answer · '+html(item.answer))+'</strong> '+html(item.why)+'</div>':'')+'</div>'+
     (test?'<p>You can change your answers until you submit.</p>':'')+
     '<div class="sc-row">'+(index&&test?action('back','Previous'):'')+
     (feedback&&!correct?action('retry','Try again'):'')+action('next',index<last?'Next →':test?'Submit test':'See results',true,!picked)+'</div>';
   if(move)focusHeading();
 }
 function finish(){
   const score=items.filter(t=>t.first===t.answer).length;
   const best=Math.max(Number(get(scoreKey(id)))||0,score);
   const saved=test&&save(scoreKey(id),best);
   box.innerHTML='<h2 tabindex="-1" id="gkp-score">'+(test?'Test score':'First tries')+' · '+score+'/'+total+'</h2>'+
     (test?'<p>'+(saved?'Best test on this device · '+best+'/'+total:'Your score could not be saved in this browser.')+'</p>':'')+
     '<div class="sc-row">'+link(route(id,test?'test':'practice'),'Play again','primary')+link(route(id,test?'practice':'test'),test?'Practise':'Take the test')+link(home,'Choose a quiz')+'</div>'+
     '<h3>Check your answers</h3>'+items.map((t,i)=>'<details class="sc-word"><summary>'+(i+1)+'. '+(t.first===t.answer?'Correct':'Review')+' · '+html(t.q)+'</summary>'+
       picture(t.art)+(t.first!==t.answer?'<p>'+(test?'Your answer':'Your first try')+' · '+html(t.first)+'</p>':'')+
       '<strong>Answer · '+html(t.answer)+'</strong><p>'+html(t.why)+'</p></details>').join('');
   focusHeading();
 }
 box.onclick=e=>{
   const btn=e.target.closest('button');
   if(!btn||btn.disabled)return;
   const item=items[index];
   if(btn.hasAttribute('data-choice')){
     item.pick=item.choices[Number(btn.dataset.choice)];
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
};
