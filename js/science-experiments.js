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
function render(index,area,year,link,hub,html){
 const [,name,topic,quantity,unit,fields,calculate,why]=labs[index];
 const start=fields.map(()=>0),base=calculate(...start)[0],history=[];
 const desc=values=>values.map((v,j)=>fields[j][0]+' · '+fields[j][1][v]).join(' / ');
 const senior=Number(year)>=3;
 const related=window.SciencePath[year].units;
 const ref=related.findIndex(u=>u.topic===topic);
 const destination=ref<0?related.findIndex(u=>u.topic===(index===3?'quake':index===2||index===5?'flood':'cyclone')):ref;
 area.innerHTML='<small>EX-'+String(index+1).padStart(2,'0')+' · CLASSROOM SIMULATION</small><h2>'+name+'</h2>'+
  '<img class="sd-banner" alt="" src="'+window.SciencePicture(topic)+'"><p><b>Starting '+quantity+' · '+base+' '+unit+'</b><br>'+desc(start)+'</p>'+
  '<h3>Change one thing</h3><div class="sd-inputs">'+fields.map(([title,items])=>'<label>'+title+'<select>'+items.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label>').join('')+'</div>'+
  '<p id="sd-fair"></p><h3>'+(senior?'Think first':'What do you think?')+' Will the '+quantity+' go up, stay the same or go down?</h3>'+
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
  get('#sd-fair').textContent=n===0?'Start by changing a setting.':n===1?'One change makes a fair comparison.':'Several settings differ. Can you tell which one caused a change?';
  buttons.forEach(b=>{b.disabled=!n;b.setAttribute('aria-pressed','false')});
  guess=null;run.disabled=true;result.innerHTML='';
 }
 controls.forEach(el=>el.onchange=update);
 buttons.forEach(b=>b.onclick=()=>{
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
  result.innerHTML='<p class="sc-result"><b>'+(match?'You predicted it. ':'Compare the bars. ')+answer+' '+unit+'</b></p>'+
   '<details class="sc-word"><summary>'+(senior?'See the 3 steps':'Show me why')+'</summary><ol><li>'+changes+'</li><li>'+work+'</li><li>'+why+'</li></ol></details>';
  log.innerHTML='<h3>Compare the last five trials</h3><figure class="sd-plot"><figcaption>'+quantity+' · '+unit+'</figcaption>'+
   [['Start',base],...history].map(([s,v])=>'<div>'+html(s)+'<div class="sd-track"><span style="width:'+100*v/max+'%"></span></div><b>'+v+' '+unit+'</b></div>').join('')+'</figure>'+
   '<details class="sc-word"><summary>Read the graph · Which result was highest?</summary>'+Math.max(base,...history.map(r=>r[1]))+' '+unit+'. Compare the bar ends, including the starting value.</details>';
  run.disabled=true;
 };
 update();
}
window.ScienceExperiments={labs,render};
})();
