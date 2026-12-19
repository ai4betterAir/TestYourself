(() => {
'use strict';
const sounds={
 K:'LIV-ing|SHEL-tuh|ub-ZURV|WIND|WAW-tuh-proof|FLOHT|PUSH|SHAD-oh|WIND|URTH-kwayk|BUSH-fy-uh|FLUD|SHAYD|ig-ZAWST',
 1:'STEM|FEE-chuh|TEKS-chuh|SEE-zun|ub-ZORB|VY-brayt|SUR-fiss|DYE-uh-ree|SY-klohn|BAYS|FYOO-ul|SOHK|AT-muh-sfeer|ih-MISH-un',
 2:'LYFE SY-kul|HAB-ih-tat|SIV|MELT|mag-NET-ik|RUN-off|FAYZ|FAIR test|EYE-wawl|SIZE-mik wayv|EM-buh|FLASH flud|KLY-mut|KAR-bun mon-OK-side',
 3:'klas-ih-fih-KAY-shun|kun-SYOO-muh|GAS|TEM-pruh-chuh|oh-PAYK|ri-PEL|SY-kul|VAIR-ee-uh-bul|HUH-ri-kun|SIZE-muh-gram|FYOO-ul kon-tin-YOO-ih-tee|RUN-off|GREEN-house ih-FEKT|MOL-ih-kyool',
 4:'ZY-lum|ub-ZORP-shun|FOOD chayn|kon-den-SAY-shun|in-syuh-LAY-shun|SUR-kit|ih-ROH-zhun|SPAN|TRAK|FAWLT|hyoo-MID-uh-tee|GAYJ|EN-uh-jee BAL-uns|ih-MISH-un FAK-tuh',
 5:'dis-PUR-sul|FLOH-em|sur-kyuh-LAY-shun|fil-TRAY-shun|PAR-uh-lel|OR-bit|WOT|OUT-ly-uh|STORM surj|PEE wayv|FY-uh frunt|DIS-charj|TEM-pruh-chuh uh-NOM-uh-lee|KIL-uh-wot OW-uh',
 6:'res-puh-RAY-shun|by-oh-dye-VUR-sih-tee|kon-suh-VAY-shun of mass|ih-FISH-un-see|MOH-ment|KLY-mut|LYFE SY-kul kost|kun-FOWN-duh|pruh-POR-shun|uh-RY-vul tym|FY-uh weth-uh|RUN-off koh-uh-FISH-unt|RAY-dee-uh-tiv im-BAL-uns|kon-sun-TRAY-shun'
};
const sources=[
 ['Geoscience Australia','https://www.ga.gov.au/education/natural-hazards/tsunami','Explore with pictures and models. Follow official warnings with an adult.'],
 ['Bureau of Meteorology','https://www.bom.gov.au/resources/learn-and-explore/severe-weather-knowledge-centre','Use records and pictures indoors. Never go out to observe a storm.'],
 ['Air Quality NSW','https://www.airquality.nsw.gov.au/health-advice/air-quality-categories','Use official categories for real air quality advice. Our examples are invented.'],
 ['CSIRO','https://www.csiro.au/en/research/environmental-impacts/climate-change/climate-change-qa/how-do-greenhouse-gases-warm-the-planet','Model values help us test an idea. They are not forecasts.'],
 ['ARENA','https://arena.gov.au/renewable-energy/battery-storage/','Use the on-screen models only. Leave batteries and wiring to adults.'],
 ['Sydney Water','https://www.sydneywater.com.au/content/dam/sydneywater/documents/education/drinking-water-filtration-new-template.pdf','Work with a grown-up. Never drink water from an experiment.'],
 ['Reef Authority','https://www.gbrmpa.gov.au/sites/default/files/2024-02/Reef%20Authority-Factsheet-coral-bleaching.pdf','Our invented counts illustrate survey methods.'],
 ['Australian biodiversity','https://www.dcceew.gov.au/environment/biodiversity/threatened/species','Observe from a distance and leave wildlife undisturbed.'],
 ['Healthdirect Australia','https://www.healthdirect.gov.au/anatomy/immune-system','Use the supplied examples. They are for learning about body systems.'],
 ['Science Learning Hub','https://www.sciencelearn.org.nz/resources/3019-acids-and-bases-introduction','Use the model cards only. Do not mix, smell or taste chemicals.'],
 ['Science Learning Hub','https://www.sciencelearn.org.nz/resources/1602-electricity-and-sensors','Use screen circuits only. Keep away from sockets and loose batteries.'],
 ['Geoscience Australia','https://www.ga.gov.au/scientific-topics/dea/dea-data-and-products/dea-bushfire-burnt-area-nrt-services','Use the example data. A model prediction needs checking.']
];
function resource(u){return sources[Number(u.topic.slice(2))-1]}
function figure(u,i,open,html){
 const answer=u.results[u.order[i]];
 return '<div class="sd-case">'+(document.body.classList.contains('s4')?'':'<img class="sd-banner" alt="" src="'+window.SciencePicture(u.topic)+'">')+
 '<svg class="sc-model hz-figure" viewBox="0 0 360 44" aria-hidden="true">'+u.conditions.map((s,j)=>'<rect x="'+(j*120+3)+'" y="5" width="114" height="34" rx="12" fill="'+(i===j?'#006a64':'#d6ebec')+'"/><text x="'+(60+j*120)+'" y="28" text-anchor="middle" font-size="18" fill="'+(i===j?'white':'#174067')+'">'+String.fromCharCode(65+j)+'</text>').join('')+'</svg>'+
 '<strong>'+html(u.conditions[i])+'</strong> → '+(open?html(answer):'?')+'</div>';
}
const practicals=[
 ['A paper fan','Hold a strip of paper at one end. Ask an adult to fan it softly, then a little faster from the same spot.','Which way does the paper move?','Keep the strip and distance the same. Compare how far it bends.'],
 ['Rolling paper','Roll the same paper ball down a book tilted on one thin book, then on two. Clear the floor first.','Does the ball usually travel further from the higher start?','Release without pushing. Keep the ramp, ball and floor the same. Repeat three times.'],
 ['Where did the water go?','An adult puts equal spoonfuls of water on two identical saucers. Cover one with a clear bowl. Leave both together indoors.','Which saucer loses more water after a day?','Change only the cover. Water vapour can collect under it. Look for drops and repeat to check.'],
 ['Bridge builders','Place two books a hand span apart. Span them with paper. Compare flat paper with the same sheet folded like a fan. Add identical paper squares until the bridge bends.','How does the fold change the load?','Keep the gap, paper and loads the same. Repeat both trials and compare the counts.'],
 ['Surface runoff','An adult sets two trays on towels. Leave one bare and cover the other with a dry sponge. Add the same small amount of water slowly at the same angle.','Which tray has more free water after a minute?','Use identical trays. Vary only the surface. Measure the free water, repeat with a dry sponge and wipe spills.'],
 ['Insulation challenge','An adult fills two identical plastic cups with equal amounts of cool water. Wrap one in a cloth. Read a digital thermometer at the start and every five minutes for 20 minutes.','Which temperature changes more slowly?','Use the same initial temperature and position. Graph temperature against time. Repeat with the cups swapped.'],
 ['Sampling a habitat','Draw a 5 by 5 grid. Scatter 50 pencil dots in patches on the grid. Number the cells and draw five cell numbers from a shuffled paper set.','How close is five times the sample count to the actual total?','Repeat five times and compare the range with five samples chosen only from the densest cells. Consider selection bias.']
];
const studies=[
 [0,'Sydney water supply',5,'A Sydney water plant uses filters. A toy screen catches leaves but small specks pass through. What might a finer screen catch?','It could trap smaller specks. Looking clear cannot show that water is safe to drink.'],
 [2,'Great Barrier Reef',6,'Imagine two teams count pale corals in equally sized groups. One finds 4 of 10 pale and another 7 of 10. Which group has more? Can the colour tell us the cause?','The second has three more. Scientists also need temperature records and other observations to investigate the cause.'],
 [3,'Air quality in NSW',2,'Two NSW stations report different particle levels on the same day. A student blames a nearby road. What else should the class check?','Compare the same pollutant and averaging time, wind direction, smoke and distance from the road. Two sites alone cannot prove the cause.'],
 [5,'Mapping bushfire impacts',11,'A satellite map has 80 dark pixels after a fire. Twenty were dark on a clear image before the fire. Each pixel covers 100 m². What area is newly dark if all 20 remain dark?','60 new pixels cover 6000 m². Shadows and water can also look dark. Check other images and field observations before labelling a burnt area.']
];
const contests={
 4:[
 ['The missing rain gauge','Three gauges average 12 mm. Two read 8 and 15 mm. What is the missing reading?','13 mm','Three readings total 36 mm. Subtract 23 mm.'],
 ['An unexpected shadow','A class changes both the distance to a lamp and the object shape. Can it isolate the effect of distance?','No','Repeat with the same object, lamp and screen. Vary distance alone.'],
 ['Island birds','Three nests each have four eggs. Half hatch. Two chicks move away and one new chick arrives. How many chicks are there?','5','Six hatch. Take away two and add one.']
 ],
 5:[
 ['Two tanks','Tank A loses 3 L an hour from 40 L. Tank B gains 2 L an hour from 10 L. When will their levels match?','After 6 hours','The gap is 30 L and closes by 5 L each hour. Each then holds 22 L.'],
 ['A noisy measurement','Wind speeds are 8, 9, 8, 40 and 10 km/h. Which better represents the four similar readings, mean or median?','Median','The middle value is 9. The mean is 15. Check the high reading before excluding it.'],
 ['Solar storage','A device transfers 80% of 50 Wh into storage. Only three quarters of that returns. What fraction of the original input returns?','60%','40 Wh enters storage and 30 Wh returns. Divide 30 by 50.']
 ],
 6:[
 ['Reef survey trap','Patch A has 8 bleached corals out of 10. Patch B has 9 out of 90. What fraction of all surveyed corals were bleached?','17%','Pool the counts to obtain 17 of 100. An average of the two percentages gives the smaller patch too much weight.'],
 ['Sensor drift','A sensor reads 3 °C too high, then its displayed reading doubles from 9 to 18 °C. What was the real change if the offset stayed constant?','9 °C','The actual readings were 6 and 15 °C. The fixed offset cancels when subtracting.'],
 ['Restoring habitat','A reserve loses 20% of its original area. By what percentage must its remaining area grow to recover the original size?','25%','Start at 100 ha. Adding 20 ha to the remaining 80 requires 20 divided by 80.']
 ]
};
function open(ctx){
 const {main,year,course,hub,label,params,link,html,shuffle,words,pairFor,save,get}=ctx;
 const grade=Number(year)||0;
 const photos=window.ScienceYear4?.enable(year);
 const labs=window.ScienceExperiments.labs;
 const pages={labs:'Experiments',field:'Field notebook',dictionary:'Science words',review:'Revision',exam:'Year exam'};
 if(grade>=4)pages.challenge='Olympiad challenges';
 const requested=params.get('studio');
 const page=Object.hasOwn(pages,requested)?requested:'labs';
 const url=key=>hub+'&studio='+key;
 document.querySelector('.science-hero').hidden=true;
 main.classList.add('sc','sc-unit');
 document.title=label+' · '+pages[page]+' | Acorn & Shine';
 main.innerHTML=link(hub,'← '+label+' Science')+'<h1>'+pages[page]+'</h1><nav class="sc-row" aria-label="Science workshop">'+Object.entries(pages).map(([k,v])=>link(url(k),v,k===page?'primary':'')).join('')+'</nav><section id="sd-work" class="sc-card"></section>';
 const area=main.querySelector('#sd-work');
 const details=(name,body)=>'<details class="sc-word"><summary>'+html(name)+'</summary>'+body+'</details>';
 const source=n=>'<a class="sc-link" target="_blank" rel="noopener" href="'+sources[n][1]+'">'+sources[n][0]+' ↗</a>';
 if(page==='labs'){
  const i=Number(params.get('ex'))-1;
  if(labs[i]&&labs[i][0]<=grade){
    window.ScienceExperiments.render(i,area,year,link,hub,html);
    if(photos)area.insertAdjacentHTML('afterbegin',photos.view(photos.labKeys[i]));
    return;
  }
  area.innerHTML='<h2>What will change?</h2><p>Choose an experiment, change one setting and predict the result. Compare your trials on a graph.</p><div class="sd-shelf">'+labs.map(([min,name,topic],j)=>grade<min?'':'<a href="'+html(url('labs')+'&ex='+(j+1))+'">'+(photos?photos.image(photos.labKeys[j],true,true):'<img alt="" src="'+window.SciencePicture(topic)+'">')+'<small>EX-'+String(j+1).padStart(2,'0')+'</small><h3>'+name+' →</h3></a>').join('')+'</div>';
 }else if(page==='dictionary'){
  const sorted=course.units.map((u,i)=>[u,i]).sort(([a],[b])=>a.word.localeCompare(b.word));
  area.innerHTML='<label>Find a word <input id="sd-search" type="search" placeholder="Type a term"></label><p>Say the parts in capitals a little more strongly.</p>'+sorted.map(([u,i])=>details(u.word+' · '+(u.sound||sounds[year].split('|')[i]),(photos?photos.image(photos.unitKey(i+1),true):'')+'<p>'+html(u.meaning)+'</p>'+link(hub+'&unit='+(i+1),u.title))).join('')+'<p hidden>No matching terms.</p>';
  area.querySelector('input').oninput=e=>{
   const term=e.target.value.toLowerCase().trim();
   let found=0;
   area.querySelectorAll('details').forEach((el,j)=>{el.hidden=!sorted[j][0].word.toLowerCase().includes(term);if(!el.hidden)found++});
   area.lastElementChild.hidden=!!found;
  };
 }else if(page==='field'){
  const [name,method,prompt,guide]=practicals[grade];
  area.innerHTML=(photos?photos.view('runoff'):'')+'<small>WORK WITH AN ADULT · DO NOT TASTE EXPERIMENT MATERIALS</small><h2>'+name+'</h2><p>'+method+'</p><h3>'+prompt+'</h3>'+details('Plan a fair test',guide)+
  '<label for="sd-note">My prediction, observations and conclusion</label><textarea id="sd-note" rows="4" maxlength="1500"></textarea><button id="sd-save">Save on this device</button> <span role="status"></span><h2>Australian case studies</h2><p>Use the invented examples below to investigate real Australian science projects.</p>'+
  studies.filter(s=>s[0]<=grade).map(([,title,n,q,a])=>'<h3>'+title+'</h3>'+(photos?photos.view(photos.unitKey(n+15)):'')+'<p>'+q+'</p>'+details('Discuss the evidence',a)+source(n)).join('');
  const note=area.querySelector('textarea');
  note.value=get('field')||'';
  area.querySelector('#sd-save').onclick=()=>area.querySelector('[role="status"]').textContent=save('field',note.value)?'Saved here.':'Storage unavailable.';
 }else if(page==='challenge'){
  area.innerHTML='<small>EXTENSION · ORIGINAL PROBLEMS</small><h2>Can you justify your answer?</h2>'+contests[year].map(([name,q,a,why],i)=>'<h3>'+(i+1)+' · '+name+'</h3>'+(photos?photos.view(['station','torch','corridor'][i]):'')+'<p>'+q+'</p><label>Your reasoning<textarea rows="2" maxlength="800"></textarea></label>'+details('Check your reasoning','<b>'+a+'</b> · '+why)).join('');
 }else{
  const exam=page==='exam';
  function start(){
   area.innerHTML=(photos?photos.view('microscope'):'')+'<h2>'+course.units.length+' questions · one per unit</h2><p>'+(exam?'Answer all questions, then submit to review your work. Stay on this page until you finish.':'Choose a level and see feedback as you work.')+'</p>'+
    (exam?'<button class="primary" data-level="3">Start year exam</button>':'<div class="sc-row">'+['Easy · predict','Medium · work backwards','Hard · explain','Challenge · check claims'].map((s,i)=>'<button data-level="'+i+'">'+s+'</button>').join('')+'</div>')+
    (exam&&get('year-best-'+course.units.length)!==null?'<p>Best on this device · '+html(get('year-best-'+course.units.length))+'/'+course.units.length+'</p>':'');
   area.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>run(Number(b.dataset.level)));
  }
  function run(level){
   const qs=shuffle(course.units.map((u,j)=>{
    const ref=shuffle(u.keys)[0],p=pairFor(ref),i=Math.random()<.5?2:4,k=6-i;
    const kind=exam?j%4:level,truth=Math.random()<.5;
    const [q,correct,wrong]=[
     [words(p[i])+' Which result fits?',words(p[i+1]),words(p[k+1])],
     [words(p[i+1])+' Which setting fits?',words(p[i]),words(p[k])],
     [words(p[i])+' '+words(p[i+1])+' Why?',words(p[6]),words(p[7])],
     [words(p[i])+' '+words(p[truth?i+1:k+1])+' Do these match?',truth?'Yes':'No',truth?'No':'Yes']
    ][kind];
    return {q,ref,correct,options:shuffle([correct,wrong]),explain:words(p[i])+' → '+words(p[i+1])+' '+words(p[6]),j};
   }));
   let at=0;
   function show(){
    const r=qs[at],feedback=!exam&&r.pick!==undefined;
    area.innerHTML=(photos?photos.lesson(r.j+1,r.ref):'')+'<small>QUESTION '+(at+1)+' OF '+qs.length+'</small><h2>'+html(r.q)+'</h2><div class="sc-options">'+r.options.map((s,i)=>'<button data-pick="'+i+'" aria-pressed="'+(r.pick===s)+'" '+(feedback?'disabled':'')+'>'+html(s)+'</button>').join('')+'</div>'+
     (feedback?'<p class="sc-result">'+(r.pick===r.correct?'Correct. ':'Look again. ')+html(r.explain)+'</p>':'')+
     '<div class="sc-row"><button id="sd-back" '+(!at?'disabled':'')+'>Back</button><button id="sd-next" class="primary" '+(r.pick===undefined?'disabled':'')+'>'+(at===qs.length-1?(exam?'Submit exam':'Finish revision'):'Next')+'</button></div>';
    area.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{r.pick=r.options[Number(b.dataset.pick)];show();area.querySelector('[data-pick="'+b.dataset.pick+'"]').focus()});
    area.querySelector('#sd-back').onclick=()=>{at--;show()};
    area.querySelector('#sd-next').onclick=()=>{if(++at<qs.length)show();else finish()};
   }
   function finish(){
    const score=qs.filter(r=>r.pick===r.correct).length,key='year-best-'+qs.length;
    if(exam)save(key,Math.max(score,Number(get(key))||0));
    area.innerHTML='<h2>'+score+' out of '+qs.length+'</h2><button id="sd-again">New set</button><h3>Review your answers</h3>'+qs.map((r,i)=>details((i+1)+' · '+(r.pick===r.correct?'Correct':'Revisit')+' · '+course.units[r.j].title,'<p>'+html(r.q)+'</p><p>Your answer · '+html(r.pick)+'</p><b>Answer · '+html(r.correct)+'</b><p>'+html(r.explain)+'</p>'+link(hub+'&unit='+(r.j+1),'Revisit unit'))).join('');
    area.querySelector('#sd-again').onclick=start;
   }
   show();
  }
  start();
 }
}
window.ScienceWorkshop={open,resource,figure};
})();
