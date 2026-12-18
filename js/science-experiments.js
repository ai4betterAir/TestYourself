// Classroom relationships. Each experiment returns a quantity and a worked example.
// The first option of each input defines a reproducible comparison trial.
(() => {
'use strict';
const opt=(label,values)=>[label,values.split('|')];
const fmt=v=>String(Math.round(v*100)/100);
const labs=[
 [2,'Air pollution','sc03','particle concentration','µg/m³',
  [opt('Traffic','2 cars|4 cars|8 cars'),opt('Wind','Light|Moderate|Brisk')],
  (a,b)=>{const n=[2,4,8][a],v=[2,4,8][b];return [n*8/v,n+' cars × 8 µg each ÷ '+v+' m³ of air.']},
  'Each car adds the same mass. Stronger wind mixes it through more air in this box. Real exposure also depends on wind direction, terrain and background pollution.'],
 [3,'Greenhouse Earth','sc04','temperature change','°C',
  [opt('CO₂ concentration','280 ppm|420 ppm|560 ppm'),opt('Warming per doubling','3 °C|2 °C|4 °C')],
  (a,b)=>{const c=[280,420,560][a],s=[3,2,4][b];return [s*Math.log2(c/280),c+' ppm is '+fmt(Math.log2(c/280))+' doublings above 280 ppm. Multiply the unrounded value by '+s+' °C.']},
  'This model estimates long-term warming relative to 280 parts per million. Each doubling adds the selected warming. It holds other influences fixed and gives no date for reaching equilibrium.'],
 [1,'Design a flood-resistant city','sc06','water left on streets','cups',
  [opt('Rain','10 cups|15 cups|20 cups'),opt('Ground','Paving|Grass|Trees and soil'),opt('Drain capacity','2 cups|5 cups|8 cups')],
  (a,b,c)=>{const r=10+a*5,s=[0,3,6][b],d=2+c*3;return [Math.max(0,r-s-d),r+' cups of rain minus '+s+' soaked up and up to '+d+' drained. Stop at zero.']},
  'Planting and drains can reduce surface water. In this toy city the soil and drains each have a fixed capacity.'],
 [0,'Shake a toy tower','sc01','wobble score','points',
  [opt('Tower height','2 blocks|4 blocks|6 blocks'),opt('Base width','2 blocks|1 block|4 blocks'),opt('Shake','Gentle|Medium|Strong')],
  (a,b,c)=>{const h=2+a*2,w=[2,1,4][b];return [2*h*(c+1)/w,'Height '+h+' × shake points '+2*(c+1)+' ÷ width '+w+'.']},
  'Here a wider base helps a tower wobble less. This is a shape game. Real earthquake performance also depends on materials, connections and how the ground moves.'],
 [1,'Solar and wind farm','sc05','energy in one hour','tokens',
  [opt('Solar panels','2|4|6'),opt('Sky','Bright|Some cloud|Thick cloud'),opt('Wind turbine','Still|Breeze|Steady wind')],
  (a,b,c)=>[(2+a*2)*(3-b)+c*3,(2+a*2)+' panels × '+(3-b)+' tokens, plus '+(c*3)+' from wind.'],
  'Sunlight powers panels. Moving air turns the turbine. These pretend tokens let us compare both sources.'],
 [0,'Water cycle','sc06','rain back in the pond','drops',
  [opt('Sunshine','Warm|Cool|Very warm'),opt('Cloud cooling','Some|Little|Strong')],
  (a,b)=>{const e=[6,3,9][a],n=[2,1,3][b];return [e*n/3,e+' drops evaporate. '+n+' out of each 3 cool, condense and fall back.']},
  'Water goes into the air as vapour. Cooling helps droplets form. Our model lets some fall as rain and keeps the rest in the air.'],
 [3,'Carbon footprint calculator','sc04','daily emissions','kg CO₂',
  [opt('Travel','Bus · 10 km|Walk · 10 km|Car alone · 10 km'),opt('Electricity','2 kWh|4 kWh|6 kWh'),opt('Other daily activities','1 kg|2 kg|3 kg')],
  (a,b,c)=>{const t=[0.06,0,0.2][a],e=2+b*2;return [10*t+e*0.5+c+1,'10 km × '+t+' kg/km + '+e+' kWh × 0.5 kg/kWh + '+(c+1)+' kg.']},
  'These are fictional per-person factors for direct travel, electricity generation and other activities. A full footprint also counts production, disposal and other gases.'],
 [2,'Virtual electric circuit','sc11','lamps glowing','lamps',
  [opt('Wiring','Parallel|Series'),opt('Main switch','Closed|Open'),opt('Second lamp','Connected|Removed')],
  (a,b,c)=>[b?0:c?(a?0:1):2,b?'An open main switch breaks every path.':c?(a?'Removing a lamp breaks the only path.':'One branch remains complete.'):'Both lamps have complete paths through the cell.'],
  'Trace the path from one end of the cell back to the other. There is one shared path in series and separate branches in parallel. Only use this screen circuit.'],
 [1,'A pond food web','sc08','snails after one round','snails',
  [opt('Plant food','Some|Little|Plenty'),opt('Fish eating snails','1 fish|2 fish|3 fish')],
  (a,b)=>{const births=[4,2,6][a];return [10+births-2*(b+1),'10 snails plus '+births+' young, minus '+2*(b+1)+' eaten.']},
  'In this game plants provide food for snails. Each fish eats two snails in one round. Real food webs include many more links.'],
 [2,'Weather station','sc02','cloud clues','clues',
  [opt('Air temperature','20 °C|25 °C|30 °C'),opt('Relative humidity','70%|50%|90%'),opt('Air pressure','1015 hPa|1005 hPa|995 hPa'),opt('Rain gauge','0 mm|2 mm|8 mm')],
  (a,b,c,d)=>{const rh=[70,50,90][b],p=1015-10*c,r=[0,2,8][d],t=20+5*a,dew=t-(100-rh)/5;
   return [Number(t-dew<=5)+Number(p<1010)+Number(r>0),'At '+t+' °C the approximate dew point is '+dew+' °C. Count one clue each for air within 5 °C of that value, pressure below 1010 hPa and rain already collected.']},
  'This invented score sorts observations. The approximate dew point rises with temperature at fixed humidity. One station reading cannot forecast a storm.']
];
// The drawing follows the selected inputs. Reveal outcomes only after a prediction.
function sketch(index,values,outcome){
 const [a,b,c=0,d=0]=values;
 const ready=outcome!==undefined;
 const gold='#ffbd42',ink='#123f58',sky='#dff3fa',teal='#11776e',blue='#237eab',green='#7cc596',red='#c65334',white='#fff';
 const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
 const r=(x,y,w,h,colour,rx=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+colour+'" rx="'+rx+'"/>';
 const dot=(x,y,radius,colour)=>'<circle cx="'+x+'" cy="'+y+'" r="'+radius+'" fill="'+colour+'"/>';
 const line=(x,y,X,Y,colour=ink,w=4)=>'<line x1="'+x+'" x2="'+X+'" y1="'+y+'" y2="'+Y+'" stroke="'+colour+'" stroke-linecap="round" stroke-width="'+w+'"/>';
 const t=(x,y,s,size=15,colour=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+colour+'" text-anchor="middle" font-size="'+size+'" font-weight="800">'+s+'</text>';
 const arrow=(x,y,X,Y,col)=>'<g transform="translate('+x+' '+y+') rotate('+Math.atan2(Y-y,X-x)*180/Math.PI+')">'+line(0,0,Math.hypot(Y-y,X-x),0,col)+line(Math.hypot(Y-y,X-x)-8,-5,Math.hypot(Y-y,X-x),0,col)+line(Math.hypot(Y-y,X-x)-8,5,Math.hypot(Y-y,X-x),0,col)+'</g>';
 let scene='';
 if(index===0){
  const n=2*2**a,w=86*2**b;
  scene=r(210-w/2,46,w,56,'#b9deed')+many(b+1,j=>arrow(28,13+11*j,105+b*40,13+11*j,blue))+
   t(318,29,'Mixing box · '+2*2**b+' m³')+
   many(ready?n*8:0,j=>dot(210-w/2+7+(j%(2*n))*(w-14)/(2*n-1),55+13*Math.floor(j/(2*n)),2.4,ink))+
   line(20,146,400,146)+many(n,j=>{
    const x=210+(j-(n-1)/2)*47;
    return r(x-19,121,38,19,teal)+r(x-11,111,22,15,teal)+r(x-7,114,14,7,sky)+dot(x-11,140,6,ink)+dot(x+11,140,6,ink);
   })+t(210,172,ready?'Each dot shows 1 µg of particles':'Wind spreads particles through the blue box',14);
 }else if(index===1){
  scene=dot(45,35,21,gold)+arrow(67,55,112,144,'#da8304')+r(12,150,396,23,teal)+t(210,167,'Surface',14,white)+
   many([8,12,16][a],j=>dot(130+32*(j%8),76+22*Math.floor(j/8),7,blue))+
   t(252,21,[280,420,560][a]+' ppm · '+[3,2,4][b]+' °C per doubling')+
   arrow(208,138,208,92,red)+arrow(248,110,286,141,red)+arrow(320,65,320,36,red)+t(203,48,'CO₂ in air · model',14);
 }else if(index===2){
  scene=many(10+a*5,j=>line(21+19*j,15+10*(j%3),15+19*j,27+10*(j%3),blue,3))+
   r(12,117,396,49,[ink,green,teal][b])+many(b===2?3:0,j=>r(65+j*56,80,8,38,ink)+dot(69+j*56,77,24,green))+
   r(263,76,74,41,white)+line(257,76,300,51,red,8)+line(300,51,342,76,red,8)+r(294,91,15,26,ink)+
   (ready?r(12,117-2*outcome,396,2*outcome,'#4dbfe7',0):'')+many(2+c*3,j=>r(229+j*21,126,12,16,sky))+
   t(92,148,['Paving','Grass','Trees'][b],16,b===1?ink:white)+t(310,161,'Drain openings',13,white);
 }else if(index===3){
  const h=2+a*2,w=[2,1,4][b],angle=ready?3.8*Math.sqrt(outcome):0;
  scene=r(35,146,350,12,ink)+many(w,j=>r(210-w*22+j*44,124,42,22,red))+
   '<g transform="rotate('+angle+' 210 124)">'+
   many(h-1,j=>r(188,101-23*j,42,22,j%2?blue:teal)+r(198,107-23*j,22,10,sky))+'</g>'+
   many(c+1,j=>arrow(46,69+18*j,110,69+18*j,ink))+
   t(76,48,['Gentle','Medium','Strong'][c])+t(339,59,h+' high')+t(339,82,w+' wide')+t(210,175,ready?'Model tilt · compare scores':'Toy tower');
 }else if(index===4){
  scene=dot(64,39,26,gold)+many(2*b,j=>dot(40+24*j,36+j%2*12,20,white))+
   r(0,146,420,35,green)+many(2+2*a,j=>r(16+76*(j%3),70+36*Math.floor(j/3),72,32,blue)+line(52+j%3*76,71+36*Math.floor(j/3),52+j%3*76,100+36*Math.floor(j/3),sky,2))+
   line(331,75,331,149,ink,7)+many(3,j=>'<g transform="rotate('+(j*120+23*c)+' 331 75)">'+line(331,75,331,24,teal,10)+'</g>')+dot(331,75,9,gold)+
   many(c,j=>arrow(203,21+22*j,266,21+22*j,blue))+t(212,167,'Sunlight and wind');
 }else if(index===5){
  scene=dot(46,41,[24,15,32][a],gold)+r(25,137,370,32,blue)+t(205,159,'Pond',16,white)+
   many([2,1,3][a],j=>arrow(110+j*35,122,110+j*35,52,teal))+
   many(5,j=>dot(189+34*j,31+9*(j%2),25,white))+t(254,39,'Cloud')+
   many(ready?outcome:0,j=>dot(265+j%3*32,73+Math.floor(j/3)*23,6,blue))+
   t(67,92,'Vapour',13)+t(363,106,'Rain',14);
 }else if(index===6){
  scene=[['Travel',['Bus','Walk','Car'][a],blue],['Power',2+b*2+' kWh',teal],['Other',c+1+' kg',red]].map(([label,v,col],j)=>
    r(11+137*j,22,124,93,col,14)+t(73+137*j,53,label,15,white)+t(73+137*j,91,v,21,white)).join('')+
    t(210,151,ready?fmt(outcome)+' kg CO₂ for the day':'Combine all three sources',19);
 }else if(index===7){
  const lamp=(x,y,on,gap)=>gap?dot(x,y-22,5,ink)+dot(x,y+22,5,ink)+t(x,y+5,'×',18,red):
   dot(x,y,23,ink)+dot(x,y,20,ready&&on?gold:white)+line(x-11,y-11,x+11,y+11,ink,3)+line(x+11,y-11,x-11,y+11,ink,3);
  scene=line(50,36,111,36)+line(111,36,155,b?12:36)+dot(155,36,5,ink)+line(155,36,361,36)+
   line(50,36,50,83)+line(50,96,50,149)+line(29,83,71,83)+line(40,96,60,96)+line(50,149,361,149)+
   (a?line(361,36,361,49)+lamp(361,71,!b&&!c,false)+line(361,93,361,100)+lamp(361,122,!b,c)+line(361,144,361,149):
    [223,361].map((x,j)=>line(x,36,x,70)+lamp(x,92,!b,j&&c)+line(x,114,x,149)).join(''))+
    t(127,61,b?'Open':'Closed')+t(205,172,a?'Series':'Parallel');
 }else if(index===8){
  scene=r(8,10,404,157,'#b8e4ed')+many([4,2,6][a],j=>line(37+j*13,149,29+j*13,88+j%2*14,teal,7))+
    many(b+1,j=>'<path d="M'+(165+84*j)+' 43q34 -32 60 0q-26 32 -60 0l-13 12v-24Z" fill="#246994"/>')+
    many(ready?outcome:10,j=>dot(143+36*(j%7),94+40*Math.floor(j/7),13,'#af622e')+dot(143+36*(j%7),94+40*Math.floor(j/7),6,gold))+
    t(69,42,'Plants')+t(235,176,ready?'Snails after one round':'Start with 10 snails',14);
 }else{
  scene=[['Heat',20+a*5+' °C',red,35+20*a],['Humidity',[70,50,90][b]+'%',teal,[70,50,90][b]],['Pressure',1015-c*10+' hPa',ink,90-c*23],['Rain',[0,2,8][d]+' mm',blue,[0,22,88][d]]].map(([s,n,col,h],j)=>t(53+105*j,23,s,14)+r(36+105*j,34,34,98,white)+r(36+105*j,132-h,34,h,col)+t(53+105*j,157,n,14)).join('');
 }
 return '<svg class="sd-banner" role="img" aria-label="Classroom model of '+labs[index][1]+'" viewBox="0 0 420 180">'+r(0,0,420,180,sky,16)+scene+'</svg>';
}

function render(index,area,year,link,hub,html){
 const [,name,,quantity,unit,fields,calculate,why]=labs[index];
 const start=fields.map(()=>0),base=calculate(...start)[0],history=[];
 const desc=values=>values.map((v,j)=>fields[j][0]+' · '+fields[j][1][v]).join(' / ');
 const senior=Number(year)>=3;
 const related=window.SciencePath[year].units;
 const matchTopic=['sc03','warming','flood','quake','sc05','sc06','carbon','sc11','sc08','sc02'][index];
 const destination=related.findIndex(u=>u.topic===matchTopic);
 const amount=v=>fmt(v)+' '+(v===1&&unit.endsWith('s')?unit.slice(0,-1):unit);
 area.innerHTML='<small>EX-'+String(index+1).padStart(2,'0')+' · CLASSROOM SIMULATION</small><h2>'+name+'</h2>'+
  '<p><b>Starting '+quantity+' · '+amount(base)+'</b><br>'+desc(start)+'</p>'+
  '<h3>Change one thing</h3><div class="sd-inputs">'+fields.map(([title,items])=>'<label>'+title+'<select>'+items.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label>').join('')+'</div>'+
  '<p id="sd-fair"></p><div id="sd-scene"></div><h3>'+(senior?'Think first.':'What do you think?')+' Will the '+quantity+' go up, stay the same or go down?</h3>'+
  '<div class="sc-row">'+['Go up','Stay the same','Go down'].map((s,j)=>'<button data-predict="'+(1-j)+'" aria-pressed="false">'+s+'</button>').join('')+'</div>'+
  '<div class="sc-row"><button class="primary" id="sd-run" disabled>Run experiment</button><button id="sd-reset">Reset</button></div>'+
  '<div id="sd-result" aria-live="polite"></div><div id="sd-log"></div>'+
  '<div class="sc-row">'+link(hub+'&unit='+(destination+1)+'&mode=learn','Learn')+link(hub+'&unit='+(destination+1)+'&mode=practice','Practice')+link(hub+'&unit='+(destination+1)+'&mode=test','Test')+'</div>';
 const get=q=>area.querySelector(q),controls=[...area.querySelectorAll('select')],buttons=[...area.querySelectorAll('[data-predict]')];
 const values=()=>controls.map(el=>Number(el.value));
 const run=get('#sd-run'),result=get('#sd-result'),log=get('#sd-log');
 let guess=null;
 function update(){
  const n=values().filter(Boolean).length;
  get('#sd-scene').innerHTML=sketch(index,values());
  get('#sd-fair').textContent=n===0?'Start by changing a setting.':n===1?'One change makes a fair comparison.':'Several settings differ. Can you tell which one caused a change?';
  buttons.forEach(b=>{b.disabled=!n;b.setAttribute('aria-pressed','false')});
  guess=null;run.disabled=true;result.innerHTML='';
 }
 controls.forEach(el=>el.onchange=update);
 buttons.forEach(b=>b.onclick=()=>{
  get('#sd-scene').innerHTML=sketch(index,values());
  guess=Number(b.dataset.predict);
  buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
  run.disabled=false;result.innerHTML='';
 });
 get('#sd-reset').onclick=()=>{controls.forEach(el=>el.selectedIndex=0);history.length=0;log.innerHTML='';update()};
 run.onclick=()=>{
  const v=values(),[raw,work]=calculate(...v),answer=Number(fmt(raw)),match=Math.sign(answer-base)===guess;
  const changes=fields.map(([title,items],j)=>v[j]?title+' → '+items[v[j]]:'').filter(Boolean).join(', ');
  history.push([changes,answer]);
  if(history.length>5)history.shift();
  const max=Math.max(base,1,...history.map(r=>r[1]));

  result.innerHTML='<div>'+sketch(index,v,answer)+'</div><p class="sc-result"><b>'+(match?'You predicted it. ':'Compare the bars. ')+amount(answer)+'</b></p>'+
   '<details class="sc-word"><summary>'+(senior?'See the 3 steps':'Show me why')+'</summary><ol><li>'+changes+'</li><li>'+(year==='K'?(index===3?'Look at how far the top leans.':'Count the blue drops under the cloud.'):work)+'</li><li>'+why+'</li></ol></details>';
  log.innerHTML='<h3>Compare the last five trials</h3><figure class="sd-plot"><figcaption>'+quantity+' · '+unit+'</figcaption>'+
   [['Start',base],...history].map(([s,v])=>'<div>'+html(s)+'<div class="sd-track"><span style="width:'+100*v/max+'%"></span></div><b>'+amount(v)+'</b></div>').join('')+'</figure>'+
   '<details class="sc-word"><summary>Read the graph · Which result was highest?</summary>'+amount(Math.max(base,...history.map(r=>r[1])))+'. Compare the bar ends, including the starting value.</details>';
  run.disabled=true;
  result.scrollIntoView({block:'nearest'});
 };
 update();
}
window.ScienceExperiments={labs,render};
})();
