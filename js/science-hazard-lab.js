// Teaching diagrams only. Model numbers are given in the activity, never live hazard data.
(() => {
'use strict';
const resources={
 cyclone:['Bureau of Meteorology','https://www.bom.gov.au/resources/learn-and-explore/tropical-cyclone-knowledge-centre/what-is-a-tropical-cyclone','Follow local warnings with a trusted adult. A calm spell in the eye does not mean the storm is over.'],
 quake:['Geoscience Australia','https://www.ga.gov.au/__data/assets/pdf_file/0007/181654/Great-ShakeOut-Day-Toolkit-Drill-instructions.pdf','If you are indoors when shaking starts, drop, cover your head and neck under a sturdy table if nearby, and hold on until shaking stops. Stay away from glass.'],
 bush:['NSW Rural Fire Service','https://www.rfs.nsw.gov.au/plan-and-prepare/fire-danger-ratings','Stay away from fires and smoke. Follow your family or school bushfire plan and official advice. Leave early with an adult as planned.'],
 flood:['NSW State Emergency Service','https://www.ses.nsw.gov.au/sites/default/files/document/flash-flood-guide.pdf','Never walk, swim, ride or drive through floodwater. Stay away from drains and flooded creeks. Follow warnings with a trusted adult.'],
 warming:['NASA Science','https://science.nasa.gov/climate-change/faq/what-is-the-greenhouse-effect/','The natural greenhouse effect keeps Earth warm. Burning coal, oil and gas adds carbon dioxide. This strengthens the effect and drives global warming. One day’s weather does not measure that trend.'],
 carbon:['NSW Health','https://www.health.nsw.gov.au/environment/Pages/copoisoning-symptoms.aspx','Carbon monoxide (CO) is poisonous. You cannot see or smell it. If a CO alarm sounds or you suspect CO, get outside into fresh air straight away, tell an adult and stay out. In Australia call 000 in an emergency. Never use a barbecue or generator indoors.']
};
const navy='#153957',gold='#ed9c28',red='#bf452c',teal='#087b75',blue='#247cb1',sand='#d8b48a';
const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
const rect=(x,y,w,h,c,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const path=(d,c,w=3,fill='none')=>'<path stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="'+fill+'" d="'+d+'"/>';
const label=(x,y,t,size=16,c=navy)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" font-weight="800" fill="'+c+'">'+t+'</text>';
const arrow=(x,y,X,Y,c=red)=>'<g transform="translate('+x+' '+y+') rotate('+Math.atan2(Y-y,X-x)*180/Math.PI+')">'+path('M0 0H'+Math.hypot(Y-y,X-x)+'l-9 -6m9 6l-9 6',c,4)+'</g>';
const sum=(x,y,n,c)=>many(n,k=>dot(x+(k%10)*18,y+18*Math.floor(k/10),7,c));
function swirl(x,y,r){
 return '<g transform="translate('+x+' '+y+') scale('+r/60+')">'+dot(0,0,58,'#91c8e1')+
  many(4,j=>'<g transform="rotate('+(j*90)+')">'+path('M0 -14Q48 -18 54 30','#fff',12)+'</g>')+dot(0,0,11,navy)+'</g>';
}
const scale=(x,y,w,n,selected=-1)=>path('M'+x+' '+y+'h'+w,navy,2)+many(n+1,j=>rect(x-1+j*w/n,y-5,2,10,navy,0)+(selected===j?dot(x+j*w/n,y,6,red):''));
function cyclone(g,i,open){
 if(g<2){
  const dir=g===0?[0,1,-1][i]:1,run=g===0?[0,104,-104][i]:[38,87,129][i];
  const x=206+run,y=g===0?[143,62,62][i]:[139,100,56][i];
  const sky=path('M206 156V38',navy,6)+dot(206,33,7,gold)+rect(154,154,104,7,teal);
  return sky+(dir?many(g?i+1:2,j=>arrow(dir>0?35:381,54+j*28,dir>0?146:268,54+j*28,blue)):label(88,85,'Still air'))+
   (open?path('M206 54L'+x+' '+y,red,g?20:10)+dot(x,y,6,gold):label(239,64,'?',25));
 }
 if(g===2)return swirl(195,88,77)+arrow(359,37+54*i,[200,218,249][i],[88,88,127][i],red)+label(356,26+54*i,['Eye','Eyewall','Rainband'][i],14);
 if(g===3)return rect(15,22,390,134,'#ade1ef',18)+swirl(80+i*130,84,43)+label(210,147,['North Atlantic','North-west Pacific','Australia'][i]);
 if(g===4){
  const x=39+([2,5,8][i]*34);
  return rect(15,28,330,125,'#b2e4fa')+rect(345,28,64,125,'#97c880')+scale(39,115,306,9)+label(39,141,'Start')+label(365,141,'Shore')+arrow(39,90,x,90,blue)+swirl(x,71,29)+label(210,19,'One interval = 20 km');
 }
 if(g===5){
  const y=149-[.4,1,1.7][i]*34;
  return rect(22,y,268,149-y,blue,0)+(open?rect(22,y-51,268,51,'#76cce3',0):'')+
   rect(266,47,120,8,navy)+rect(304,53,10,96,navy)+many(4,j=>label(394,154-34*j,j+' m',14)+path('M375 '+(149-34*j)+'H361',navy,2))+
   label(120,20,'Tide + 1.5 m surge')+label(315,37,'Wharf');
 }
 return label(210,28,'Each dot is one storm')+sum(120,60,[20,15,10][i],'#87afca')+sum(120,60,[4,6,5][i],red)+dot(102,132,7,red)+label(223,138,'Severe storms in red');
}
function quake(g,i,open){
 if(g<2){
  const w=g?[120,80,44][i]:88;
  const tilt=open?i*7+(g?1:0):0;
  return rect(27,145,366,12,sand)+
   '<g transform="rotate('+tilt+' 210 143)">'+rect(210-w/2,121,w,24,teal)+rect(191,84,38,37,gold)+rect(191,47,38,37,blue)+'</g>'+
   (g||i?arrow(88,121,35,121)+arrow(332,121,385,121):'')+label(210,25,g?'Same model shake':'Toy shelf');
 }
 if(g===2){
  const x=60+(i+1)*96;
  return scale(60,107,288,6)+dot(60,107,9,red)+path('M'+x+' 106V48h36l-9 12 9 12h-36',teal,3,'#98ddbf')+
   label(210,25,'1 square each second')+many(6,k=>rect(60+48*k,110,46,28,open&&k<2*i+2?'#90d1c9':'#d3e6ed',0));
 }
 if(g===3){
  const h=[12,36,60][i];
  return many(11,k=>path('M28 '+(35+k*12)+'H392','#bad1dc',1))+label(210,21,'2 mm per square')+path('M28 95H392',navy,2)+path('M28 95H110l20 -6 11 13L160 95 190 '+(95-h)+' 210 '+(95+h)+' 227 95l22 -8 17 15 15 -7H392',red,3);
 }
 if(g===4){
  const delta=open?[16,48,64][i]:0;
  return rect(25,14,181,148,sand)+rect(213,14,181,148,'#ca9871')+path('M34 125H205M214 '+(125-delta)+'H380',navy,10)+arrow(280,107,280,39,'white')+label(110,42,'2 cm per slip')+label(110,76,'Fixed block')+label(333,36,'North');
 }
 if(g===5)return label(210,31,'Wave speed · 6 km each second')+scale(36,94,348,12)+dot(36,94,8,red)+(open?arrow(36,74,36+[5,8,12][i]*29,74,blue):'')+label(209,142,'Each interval is 6 km');
 const x=56+(i+1)*98;
 return label(210,23,'Same path, different speeds')+label(38,65,'P')+label(38,117,'S')+arrow(58,60,x,60,blue)+arrow(58,112,x,112,teal)+label(205,51,'6 km/s')+label(205,103,'3 km/s')+(open?label(210,154,'P · '+(i+1)*5+' s      S · '+(i+1)*10+' s'):'');
}
function bush(g,i,open){
 const land=rect(9,138,402,30,'#bbd89d');
 if(g===0||g===2){
  const x=g===0?210:44,end=g===0?[88,210,332][i]:[115,217,340][i];
  return land+path('M'+(x-10)+' 137q-12 -18 8 -39l7 14 8 -9q16 33 -2 34Z',red,2,gold)+
   (g===0&&i===1?label(210,22,'Still'):arrow(g?35:210,23,end,23,blue))+
   (open?many(6,j=>dot(x+(end-x)*(j+1)/6,g?96-Math.sin(j/5*Math.PI)*48:90-8*j,g?4:6+j,'#'+(g?'c75723':'8596a2'))):'');
 }
 if(g===1)return path('M135 127Q107 14 283 39Q272 150 135 127Z',teal,3,'#9ed593')+path('M122 137L246 63',teal)+many(i+1,j=>dot(174+j*26,78,10,blue))+label(210,161,'Water in the leaf');
 if(g===3)return land+many(5,k=>{
  const x=20+k*76,stop=[1,3,5][i];
  return rect(x,94,76,44,open&&k<stop?'#dd803b':'#77a957',0)+label(x+36,121,String(k+1))+(k===stop-1&&k<4?rect(x+60,92,16,48,'#f3e1c2',0):'');
 })+label(210,40,'Start at patch 1 · contact only')+arrow(56,52,56,86);
 if(g===4)return ['Hot',i?'Dry':'Humid',i===2?'Windy':'Calm'].map((s,j)=>rect(21+132*j,38,114,95,open&&(j<=i)?'#ffdb98':'#c9e5ee',12)+label(78+132*j,91,s)).join('');
 if(g===5)return land+label(210,28,'15 minutes · model only')+scale(41,114,336,3)+label(41,96,'Start')+(open?rect(41,119,112*(1+i),17,red,1):'')+label(210,161,'Each interval is 60 m');
 return label(210,27,'Days in ten years')+many(3,j=>rect(63+108*j,139-[48,72,90][j],76,[48,72,90][j],i===j?red:'#91b9c3')+label(101+108*j,158,[80,120,150][j]));
}
function flood(g,i,open){
 if(g===0||g===4){
  const water=g===0?[138,95,67][i]:150-18*([1.5,2.2,2.7][i]+(open ? 0.8 : 0));
  const bank=g===0?95:96;
  return rect(24,water,372,162-water,'#59b7da',0)+path('M24 '+bank+'H112L153 162H24Z M396 '+bank+'H308L267 162H396Z','#c29c63',1,sand)+
    (g===0?many((i+1)*4,j=>path('M'+(45+28*j)+' '+(25+j%3*8)+'l-4 10',blue)):label(210,25,open?'Final gauge reading':'Starting gauge reading'))+label(65,120,'Bank')+(g===4?label(355,120,'3.0 m')+path('M209 150V62',navy)+many(5,j=>path('M209 '+(150-18*j)+'h16',navy,2)):'');
 }
 if(g===1)return rect(84,132,252,12,navy)+rect(88,[76,104,124][i],244,[56,28,8][i],i===2?'#9ba9b8':gold)+many(8,k=>dot(105+30*k,open?[99,115,114][i]:32,7,blue))+
   (open&&i===1?rect(88,90,244,14,blue):'')+label(210,166,['Thick sponge','Thin sponge','Solid lid'][i]);
 if(g===2||g===3){
  const n=g===2?[2,3,5][i]:10,held=g===2?2:[7,5,0][i];
  return label(210,25,'One dot = one cup')+sum(210-9*(n-1),50,n,blue)+
    rect(22,95,182,65,'#cdebd5')+rect(216,95,182,65,'#c2e3f1')+label(113,119,g===2?'Drained':'Absorbed')+label(307,119,g===2?'Left over':'Runoff')+
    (open?sum(113-9*(held-1),141,held,teal)+sum(307-9*(n-held-1),141,n-held,blue):'');
 }
 if(g===5)return path('M30 55L205 98L386 55M205 98V162',blue,14)+arrow(85,68,159,86,'#fff')+arrow(337,66,257,86,'#fff')+label(88,34,'40 L/s')+label(332,34,[10,40,70][i]+' L/s')+label(294,141,open?[50,80,110][i]+' L/s':'Combined?');
 return label(208,24,'20,000 litres in total')+many(20,j=>rect(58+j%10*31,51+36*Math.floor(j/10),28,32,open&&j<[6,11,17][i]?blue:'#bbd9b4',3))+label(210,153,open?'Blue = runoff · 1,000 L per box':'Runoff share · '+[30,55,85][i]+'%');
}
function warming(g,i,open){
 const sun=dot(58,31,20,'#ffbd39');
 if(g<2){
  const side=g?0:[190,95,0][i];
  return sun+many(3,k=>arrow(168+62*k,31,168+62*k,k*62+20<side?62:128,gold))+
   (side?rect(146,66,side,9,navy):'')+rect(146,134,190,19,open?['#a1cbcd','#f8c970','#e88c43'][i]:'#bdceaa')+
   (g===1?label(90,103,['Start','Later','Later still'][i]):'');
 }
 if(g===2)return label(210,32,['This morning','Next weekend','30 years'][i])+many(i===2?30:i+1,k=>rect(46+33*(k%10),52+34*Math.floor(k/10),28,27,[blue,gold,teal][i],4));
 if(g===5)return label(210,24,'Global mean · model °C')+path('M46 134H383',navy,2)+label(25,138,'14',14)+label(25,48,'15',14)+
  many(3,j=>dot(97+115*j,[134,107,71][j],i===j?10:6,i===j?red:teal)+label(97+115*j,[114,87,51][j],['14.0','14.3','14.7'][j])+label(97+115*j,162,'ABC'[j]));
 const gas=g===3?[0,4,8][i]:g===6?[4,7,7][i]:5;
 return sun+path('M33 177Q208 98 390 177',teal,5,'#7bbcc4')+arrow(76,50,130,142,gold)+
  many(gas,k=>dot(162+(k%4)*56,79+Math.floor(k/4)*25,8,'#80aaae'))+
  arrow(274,141,274,88,red)+(gas?arrow(289,94,326,145,red):'')+
  (g===3?many(open?3-i:1,j=>arrow(165+j*59,67,165+j*59,22,red)):
   label(250,26,'Out · '+(g===4?[8,10,12][i]:[240,237,239][i]))+arrow(250,68,250,34,red)+label(56,86,'In · '+(g===4?10:240),14))+
  label(206,168,'Earth');
}
function carbon(g,i,open){
 if(g<2){
  const count=g===0?2:[1,1,3][i];
  return path('M21 145H399',navy,3)+many(count,k=>{
   const x=210+(k-(count-1)/2)*129,engine=g||k<i;
   const wheels=dot(x-29,130,14,navy)+dot(x+29,130,14,navy)+dot(x-29,130,8,'white')+dot(x+29,130,8,'white');
   return wheels+(engine?(g?rect(x-53,51,106,70,teal)+many(4,j=>rect(x-48+25*j,58,20,24,'#baecff',2)):rect(x-47,78,94,43,teal)+rect(x-27,61,52,27,teal)+rect(x-20,66,38,16,'#baecff'))+label(x,109,g&&!i?'Off':'On',15,'white'):path('M'+(x-29)+' 130l15 -31 14 31 20 -31 -49 31m49 -31 9 31M'+(x-25)+' 97h19',red));
  })+label(210,28,'Count running engines');
 }
 if(g<4){
  const atoms=(g===2?['OO','CO','OCO']:['CO','OCO','OO'])[i];
  return path('M158 87H262',navy,5)+[...atoms].map((a,j)=>{
   const x=210+78*(j-(atoms.length-1)/2);
   return dot(x,87,35,a==='C'?navy:'#ac4233')+label(x,95,a,24,'white');
  }).join('')+label(210,158,'C = carbon      O = oxygen');
 }
 if(g===4)return label(210,37,'150 g CO₂ for each kilometre')+many((i+1)*2,k=>rect(210-54*(i+1)+54*k,66,50,50,teal)+label(235-54*(i+1)+54*k,97,k+1,17,'white'))+label(210,148,'Distance · km');
 if(g===5)return label(210,32,'10 kWh used')+many(10,k=>rect(44+33*k,58,30,54,'#cee3e8')+rect(44+33*k,112-[6,24,48][i],30,[6,24,48][i],teal,2))+label(210,150,['0.1','0.4','0.8'][i]+' kg CO₂ per kWh');
 return label(210,29,'Trip total · 12 kg CO₂')+rect(86,49,246,94,navy,12)+many((i+1)*10,k=>dot(109+22*(k%10),73+23*Math.floor(k/10),8,'#f8c260'))+label(210,164,'Each dot = one rider');
}
const scenes={cyclone,quake,bush,flood,warming,carbon};
function render(u,y,i,open){
 const scene=scenes[u.topic](Number(y)||0,i,open);
 return '<svg class="sc-model hz-figure" viewBox="0 0 420 180" aria-hidden="true">'+scene+'</svg>';
}
window.HazardLab={resources,render};
})();
