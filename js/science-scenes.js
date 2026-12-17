// The selected experiment controls the drawing. All motion has a still end state.
(() => {
  const ink='#153457',green='#168363',mint='#83d583',gold='#ffb938',red='#e46145',blue='#2189ba',water='#69cdec',white='#fff',brown='#915132',slate='#6a87a1';
  const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,f='none',s='none',w=4)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const line=(x,y,u,v,s=ink,w=4)=>path('M'+x+' '+y+'L'+u+' '+v,'none',s,w);
  const el=(x,y,w,h,f,s='none',a=0)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="3" transform="rotate(${a} ${x} ${y})"/>`;
  const dot=(x,y,r,f,s)=>el(x,y,r,r,f,s);
  const rect=(x,y,w,h,f,r=7,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  const text=(x,y,t,size=23,f=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${f}">${t}</text>`;
  const at=(x,y,body,scale=1,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`;
  const motion=(type,body,delay=0,extra='')=>`<g class="ex-${type}" style="--wait:${delay}s;${extra}">${body}</g>`;
  const move=(x,y,body,d=0)=>motion('travel',body,d,'--dx:'+x+'px;--dy:'+y+'px');
  const pop=(body,d=0)=>motion('pop',body,d);
  const arrow=(x,y,u,v,s='#c34423')=>line(x,y,u,v,s,6)+at(u,v,path('M-14 -10L3 0L-14 10Z',s),1,Math.atan2(v-y,u-x)*180/Math.PI);
  const shadow=(x,y,w)=>el(x,y,w,9,'#17345922');
  const sun=(x,y,r=33)=>at(x,y,dot(0,0,50,'#fff6bd88')+list(12,i=>at(0,0,line(0,-37,0,-46,'#f29b23',5),1,30*i))+dot(0,0,30,'url(#sunbeam)','#ee9c20'),r/30);
  const cloud=(x,y,k=1,f=white)=>at(x,y,dot(-29,0,19,f)+dot(-4,-11,27,f)+dot(25,-3,22,f)+rect(-31,-2,59,21,f),k);
  const leaf=(x,y,a=0,k=1,f=green)=>at(x,y,path('M0 0Q-5 -36 47 -35Q46 2 0 0',f)+path('M0 0L31 -24','none','#ffffff94',3),k,a);
  const tree=(x,y,k=1,fall=false)=>at(x,y,path('M-13 0L-6 -103H6L13 0Z',brown)+path('M0 -48L-38 -87M1 -57L35 -99','none',brown,9)+
    dot(0,-113,46,fall?'#e77232':'#14886a')+dot(-34,-91,37,fall?gold:'#75bd55')+dot(33,-95,38,fall?'#de572e':'#309f60')+dot(-10,-124,32,fall?'#ffb42d':'#93cf59')+leaf(-34,-90,0,.48,'#fff7a7')+leaf(40,-77,-50,.4,'#ffea8c'),k);
  const flower=(x,y,k=1,closed=false)=>at(x,y,line(0,0,0,-95,green,7)+leaf(0,-22,0,.9)+leaf(0,-39,-107,.8,mint)+
    (closed?el(0,-89,17,24,red):pop(list(8,i=>at(0,-92,el(0,-22,13,20,i%2?'#ff9373':'#e95355'),1,i*45))+dot(0,-92,17,gold))),k);
  const rock=(x,y,k=1)=>at(x,y,path('M-55 0L-49 -26L-24 -50L21 -54L47 -29L57 0Z',slate)+path('M-49 -26L-21 -17L21 -54L-24 -50Z','#b9ced1')+path('M-21 -17L0 0H57L47 -29L21 -54Z','#4d6a80'),k);
  const drop=(x,y,k=1)=>at(x,y,path('M0 -24C-4 -15 -16 -4 -16 5A16 16 0 0 0 16 5Q16 -1 0 -24','url(#waterdrop)',blue,2)+el(-7,3,3,6,white),k);
  const bee=(x,y,k=1)=>at(x,y,el(-9,-14,13,18,'#ebffff',blue,-44)+el(6,-14,11,18,'#ebffff',blue,28)+el(0,0,24,15,gold,ink)+path('M-10 -12V12M3 -13V13','none',ink,6)+dot(18,0,10,ink),k);
  const grub=(x,y)=>list(6,i=>dot(x+i*16,y+Math.cos(i)*5,13,i%2?mint:'#53b85a',green));
  const hopper=(x,y)=>at(x,y,el(0,0,48,15,'#92ce48',green,-9)+dot(-39,-11,16,'#6cc67b',green)+
    path('M-49 -21l-20 -16M-40 -26l-7 -22M-19 8l-12 23h-12M-11 3l30 -28l25 52h18','none',green,5)+leaf(-18,9,27,.98));
  const bird=(x,y)=>at(x,y,path('M-53 -19L-23 -6Q4 -2 15 -21Q42 -21 36 6Q11 54 -29 14Z','#176fa3')+path('M20 0Q0 31 -32 -7Q-4 -18 20 0','#54cce4')+path('M35 -14L51 -6L36 -3',gold));
  const soil=path('M0 132Q90 120 190 132T410 130T640 130V250H0Z','#9b6040')+list(45,i=>el(i*139%640,151+i*31%97,5,3,i%2?'#b67855':'#774229'));
  const meadow=path('M0 152Q105 73 255 150T640 112V250H0Z','#abd994')+path('M0 172Q190 149 301 178T640 143V250H0Z','#75c486')+path('M0 208Q250 170 640 202V250H0Z','#b7e282')+list(14,i=>at(i*107%640,204+i*33%46,path('M0 0l-4 -8M0 0l6 -11','none','#58a469',3)));
  const field=cloud(104,56,1.12)+cloud(552,88,.8)+meadow;
  const seed=el(320,133,33,20,'#dc8a42','#87442a',-18)+path('M301 128Q312 117 326 118','none','#ffe1a6',5);
  const root=motion('draw',path('M320 147Q302 174 325 187T318 230M316 181L291 205M326 199L350 216','none','#ffeac4',6));
  const shoot=motion('up',path('M321 123Q347 88 316 55','none',green,8)+leaf(320,62,-114,1.24)+leaf(330,88,5,1.4,'#62b930'));
  const earth=(x,y,k=1)=>at(x,y,dot(0,0,82,'#348bbf','#23577e')+path('M-67 -45Q-38 -83 4 -74L30 -53L7 -34L-2 -9L-36 -16L-53 1L-77 -22ZM-27 0L21 6L26 29L-6 66L-17 39L-41 17ZM52 -58Q86 -21 78 12L50 1L36 -27Z','#72ce88')+path('M-77 -18Q0 12 77 -18M-75 26Q0 54 75 26','none','#ffffff66',2),k);
  const table=rect(0,188,640,62,'#bddbd8',0)+line(0,188,640,188,'#599f9b');
  const block=(x,y,w,h,f=gold)=>rect(x,y,w,h,f,8,'#955431')+path('M'+(x+8)+' '+(y+8)+'h'+(w-16),'none','#fff4b4',4);
  const tyre=dot(0,0,20,ink)+dot(0,0,12,'#d7f2fa')+dot(0,0,6,slate);
  const car=rect(-68,-48,136,43,'#dc543c',12,'#8b3226')+path('M-46 -48L-28 -84H27L49 -48Z','#ffb24e','#913328')+
    path('M-34 -54L-23 -77H-4V-54ZM4 -77H22L36 -54H4Z','#c0f5fa')+rect(-64,-42,126,11,'#ff8164')+dot(57,-26,6,'#fff8b2')+at(-42,0,tyre)+at(42,0,tyre);
  const ball=dot(0,0,34,red,'#a7322b')+path('M-31 -12Q0 -26 31 -12M-28 16Q0 5 28 16','none','#ffcf72',8)+dot(-13,-22,5,white);
  const glass=(x,y,w,h,level=0)=>rect(x,y,w,h,'#ffffff92',12)+(level?rect(x+4,y+h-level-4,w-8,level,'#7ed9ee',8):'')+
    path('M'+x+' '+y+'v'+(h-10)+'q0 10 10 10h'+(w-20)+'q10 0 10 -10v-'+(h-10),'none','#357895',5);
  const grains=(x,y,spread,colour,depth=13,n=26)=>list(n,i=>dot(x+(i*37%spread),y-(i*13.7%depth),3.4,colour));
  const ruler=(x,y,h)=>line(x,y,x,y-h)+list(1+h/20|0,i=>line(x-8,y-i*20,x+8,y-i*20,ink,2));
  function draw(spec,b,title){
    const labels={
      'Whole life costs':['Initial','Repairs'], 'Bridge materials':['Cost','Strength'],
      'Systematic error':['Reference','Reading'], 'Check the scale':['Known','Reading'],
      'Habitat changes':['Flowers','Visitors'], 'Resources and demand':['Food','Animals'],
      'Compare savings':['Before','After'], 'A waste target':['Before','After'],
      'Account for matter':['Before','After'], 'Use evidence':['Low ramp','High ramp'],
      'Draw a conclusion':['Flat','Folded'], 'Control variables':['Run 1','Run 2'],
      'Control the gap':['Gap 1','Gap 2'], 'Count fairly':['Class 1','Class 2'],
      'Similar events':['Event 1','Event 2'], 'Sample sizes':['Group 1','Group 2'],
      'A rain gauge':['Monday','Tuesday'], 'Watch it grow':['Monday','Friday'],
      'Hours of light':['Summer','Winter'], 'Count visiting bees':['Few flowers','Many flowers'],
      'Paper towels':['Towel A','Towel B'], 'Count carefully':['Small drops','Big drops'],
      'A garden survey':['Sun','Shade'], 'Measure soil loss':['Bare','Covered'],
      'Lunch waste':['Disposable','Washable'], 'Save water':['Running','As needed'],
      'Compare loads':['Flat','Folded'], 'Waste per student':['8 students','16 students'],
      'Lighting choices':['Old lamps','New lamps'], 'Compare emissions':['Route 1','Route 2']
    };
    const [key,...v]=spec.split(' ');
    const night=['stars','day','globe','orbit','tilt','moon'].includes(key)&&!(key==='day'&&!b||key==='stars'&&!b);
    const bg=rect(0,0,640,250,night?'url(#night)':'url(#air)',0);
    let art='';
    switch(key){
      case 'planets': {
        art=rect(0,0,640,250,'url(#night)',0)+list(4,i=>
          pop(dot(95+i*150,112,(b?[56,47,32,31]:[17,38,40,22])[i],
            (b?['#ebad71','#eec587','#70e8fa','#477bdb']:[slate,gold,blue,red])[i])+
            text(95+i*150,205,(b?['Jupiter','Saturn','Uranus','Neptune']:['Mercury','Venus','Earth','Mars'])[i],23,white),i*.2));
        break;
      }
      case 'satellite':case 'race': {
        const moon=key==='satellite'&&!b;
        art=rect(0,0,640,250,'url(#night)',0)+el(320,125,b?218:154,81,'none',white)+
          (moon?earth(320,125,.7):sun(320,125,42))+pop(moon||!b?dot(474,125,20,slate):earth(538,125,.39));
        break;
      }
      case 'alignment':case 'distinguish':case 'crossing':case 'coverage':case 'lunar': {
        const lunar=key==='lunar'||key==='distinguish'||key==='alignment'&&b;
        const miss=!b&&(key==='distinguish'||key==='crossing');
        art=rect(0,0,640,250,'url(#night)',0)+sun(91,125,54)+arrow(182,125,235,125,gold)+
          earth(lunar?301:489,125,.77)+pop(dot(lunar?489:301,miss?37:key==='lunar'&&!b?83:125,24,white))+
          (key==='coverage'?dot(447,b?152:125,7,gold):'');
        break;
      }
      case 'seed':case 'sprout':
        if(title==='Wake up a bean'){
          const fibre=b?'#d9f5ff':'#fffef8';
          art=table+shadow(320,208,183)+rect(147,158,346,49,'#c5e7ed',21,blue)+
            list(8,i=>el(190+i*37,164+i%2*7,35,24,fibre,'#b3d7dc'))+
            rect(186,157,264,29,fibre,11)+at(-144,-73,seed,1.45)+
            (b?move(0,-24,drop(223,82)+drop(184,114,.65))+
              motion('draw',path('M319 142Q302 166 331 168T384 181M341 168l16 -14','none','#914629',8))+
              pop(arrow(435,117,393,174),1.2):pop(arrow(436,78,374,106)));
        }else art=soil+seed+(key==='seed'?(b?drop(240,70,.94)+drop(198,96,.6)+root:pop(arrow(233,106,279,121))):
          root+shoot+(b?pop(arrow(410,96,410,28)):move(0,-85,drop(205,146,.67))+pop(arrow(234,155,234,222))));
        break;
      case 'plant':
        art=field+shadow(320,215,102)+path('M256 147H384L369 214H271Z','#c76542')+rect(244,130,152,24,'#ea8556')+el(320,131,69,10,'#704431')+
          motion(b?'up':'nod',path(b?'M320 132Q333 91 315 38':'M320 132Q322 37 248 104','none',green,8)+
          (b?leaf(323,72,-110,1.42)+leaf(325,105,0,1.55,'#61b641')+leaf(319,48,6,.85):leaf(250,101,140,1.22,'#93963b')+leaf(316,96,66,1.23,'#b0af37')))+
          (b?move(-30,-35,drop(398,71)+drop(421,109,.55)):sun(462,51));
        break;
      case 'bud':case 'fruit':case 'pollen':case 'food':{
        const apple=dot(300,115,57,'#d84b38')+dot(340,115,57,'#d84b38')+el(320,122,59,47,'#ffedbc')+line(320,71,329,35,brown,9)+leaf(328,45,12,1.2)+el(301,120,6,11,brown)+el(339,120,6,11,brown);
        art=field+shadow(320,211,100);
        if(key==='bud')art+=flower(320,205,1.4,!b);
        else if(key==='food'&&b)art+=leaf(213,187,8,3.9)+pop(grub(273,106));
        else if(key==='fruit'&&b)art+=pop(apple)+arrow(473,119,371,119);
        else art+=flower(204,204,1.12)+(key==='pollen'?flower(446,204,1.12):'')+
          move(b?-225:120,-36,bee(b?423:228,68,1.1)+grains(b?410:215,88,26,gold,8,8));
        break;
      }
      case 'grow':case 'season':case 'shade':
        art=meadow+sun(103,58)+cloud(454,46);
        if(key==='grow')art+=b?pop(rock(320,200,1.8)):motion('up',tree(320,207,1.14));
        if(key==='season')art+=pop(tree(315,211,1.15,b))+(b?list(5,i=>move(25,-103,leaf(237+i*45,197-i%2*28,40,.45,red),i*.19)):'');
        if(key==='shade')art+=(b?tree(270,210,1.16)+el(358,202,138,20,'#23554561'):list(3,i=>arrow(155+i*31,74,257+i*31,134,'#eb8920')))+rock(349,198,1.44)+pop(path('M272 134q37 -22 68 -11q34 13 75 0M326 125l-11 12m45 -7l12 8M330 120l-5 -12m38 14l9 -10','none','#255f3c',7));
        break;
      case 'habitat':
        art=field+(b?tree(329,230,1.22)+path('M234 129Q293 205 364 129Z',brown)+pop(bird(295,110)):
          path('M0 100Q110 81 250 104T640 99V250H0Z',blue)+move(-130,0,el(338,165,66,37,gold)+path('M288 165L236 132V198Z',red)+path('M330 134Q360 165 330 197','none','#fcf4bd',10))+list(4,i=>dot(425+15*i,153-19*i,6,'none',white)));
        break;
      case 'frog':case 'wing':
        art=field;
        if(key==='frog')art+=rect(0,119,640,131,'#5dc8d6',0)+el(341,165,144,34,green)+(b?
          pop(el(320,125,45,51,'#78c84a',green)+el(320,88,49,29,mint,green)+path('M292 159L252 121L243 172M348 159L388 121L397 172M301 115L269 155M339 115L371 155','none','#358949',13)):
          list(5,i=>dot(130+i%3*32,137+Math.floor(i/3)*35,16,'#ceffeb',green)+dot(130+i%3*32,137+Math.floor(i/3)*35,6,ink))+move(-140,-20,el(430,172,36,26,ink)+path('M406 158Q380 154 333 187Q388 167 406 187Z',ink)));
        else art+=leaf(141,219,10,5)+(!b?pop(grub(264,124)):move(-85,65,el(341,78,34,62,gold,ink,-40)+el(425,78,34,62,gold,ink,40)+el(352,129,30,28,red,ink)+el(413,129,30,28,red,ink)+el(383,101,8,43,ink)));
        break;
      case 'scatter':
        art=field+tree(157,194,.92)+move(b?-305:0,-131,at(b?508:207,199,el(0,0,10,15,brown)+line(0,-10,0,-41,brown)+list(7,i=>line(0,-40,-27+i*9,-67+Math.abs(i-3)*4,white,5))))+(b?arrow(258,85,421,85,blue):'');
        break;
      case 'chain':case 'web':{
        const grass=x=>list(5,i=>leaf(x+i*9,169,-64+i*12,1.45));
        art=field;
        if(key==='chain')art+=grass(74)+hopper(320,134)+bird(520,120)+pop(arrow(b?392:161,128,b?457:235,128));
        else art+=list(b?1:3,i=>grass(30+54*i))+list(b?3:1,i=>pop(grub(277,75+48*i),i*.28))+list(b?1:3,i=>bird(522,66+53*i))+arrow(200,120,255,120)+arrow(390,120,450,120);
        break;
      }
      case 'feet':
        art=rect(0,0,640,250,'#99dfeb',0)+move(100,0,at(295,49,(b?path('M0 0L-84 131L0 162L84 131Z','#ffd573'):'')+path('M0 -45V0L-84 131M0 0V162M0 0L84 131','none','#db7726',15)))+list(b?4:1,i=>move(-64,0,arrow(419,65+i*37,529,65+i*37,blue),i*.1));
        break;
      case 'flag':case 'wind':case 'sky':case 'rain':case 'temp':
        art=meadow+tree(567,180,.56)+tree(46,202,.46);
        if(key==='flag')art+=cloud(109,55)+line(246,210,246,38,slate,9)+dot(246,29,10,gold)+
          (b?motion('flutter',path('M250 42C319 8 378 68 465 35L465 126C382 158 326 105 250 133Z',red)+path('M250 87C320 51 389 117 465 79','none','#ffeea5',18))+arrow(312,168,467,168,blue):path('M250 42Q277 76 282 164L250 132Z',red));
        if(key==='wind')art+=tree(225,205)+list(4,i=>motion('flutter',leaf(290+i*50,69+i%2*53,35,.8,i%2?green:'#8fc833'),i*.1,b?'--sway:43px':'--sway:6px'))+arrow(326,165,b?508:394,165,blue);
        if(key==='sky')art+=sun(321,77,45)+(!b?rect(0,0,640,250,'#31487650',0):'')+move(b?-184:168,0,cloud(b?505:320,87,2.25,b?white:'#8399b3'));
        if(key==='rain')art+=path('M240 151L418 151L580 250H65Z','#d8b787')+(b?sun(396,59,38)+cloud(109,88):cloud(321,69,2.1,'#849cb3')+list(15,i=>motion('drip',drop(204+i*17,109+i%3*20,.42),i*.11)))+
          pop(el(316,207,b?43:147,b?9:26,'#59bce1','#3084af'))+(b?vapour(316,184):'');
        if(key==='temp')art+=(b?sun(447,66,44):cloud(448,80,1.4))+rect(270,18,48,182,white,24,ink)+dot(294,191,34,white,ink)+motion('up',rect(281,b?48:133,26,b?148:66,red,13))+dot(294,191,26,red)+ruler(339,170,140)+arrow(408,b?50:133,361,b?50:133);
        break;
      case 'day':case 'stars':case 'moon':
        art=(night?list(39,i=>dot(i*151%640,i*71%166,1+i%3,white)):'')+
          (key==='moon'?pop(dot(320,111,77,'#fff2bf')+(b?dot(290,68,16,'#e8dba8')+dot(345,121,21,'#f7e7ae')+dot(295,145,11,'#e8dba8'):dot(347,95,73,'#20395f'))):b?pop(dot(449,59,30,'#fff1bd')):move(0,77,sun(416,70,42))+cloud(173,68))+
          path('M0 190Q143 146 337 206T640 168V250H0Z',night?'#295371':mint)+path('M0 228Q262 157 640 211V250H0Z',night?'#122b51':green)+tree(93,216,.54);
        break;
      case 'shadow':case 'length':{
        const side=key==='shadow',right=side&&b;
        const x=right?540:side?100:b?253:58,y=side?63:b?29:100;
        const h=side?160:b?49:243;
        art=meadow+sun(x,y,side?35:23)+pop(el(320+(right?-1:1)*h/2,202,h/2,13,'#295851a1'))+
          line(x,y,320,107,'#ed9a24',3)+(title==="Noon and evening"||title==="Sunlight angle"?rect(311,106,18,99,brown):tree(320,205,.68))+arrow(320,229,320+(right?-1:1)*h,229,ink);
        break;
      }
      case 'orbit':case 'globe':case 'tilt':{
        art=list(45,i=>dot(i*173%640,i*67%250,i%2+1,white));
        if(key==='orbit')art+=b?el(320,125,220,88,'none','#bceefc')+sun(320,125,46)+motion('orbit',earth(540,125,.39)):
          earth(320,125,1.12)+move(-120,-33,dot(379,144,10,red,white))+path('M212 111C127 185 508 185 431 111','none',gold,6)+arrow(408,154,451,136,gold)+line(284,232,356,18,white,3);
        else {
          const tilt=key==='tilt',right=tilt&&b;
          art+=sun(right?552:80,121,49)+list(3,i=>arrow(right?482:152,75+i*48,right?420:221,75+i*48,gold))+
            earth(320,125,1)+path('M320 43A82 82 0 0 '+(right?0:1)+' 320 207Z','#0e214ca1')+
            (tilt?line(276,229,364,21,white,4)+pop(dot(286,174,9,gold,white))+text(167,222,'South',21,white)+arrow(215,214,269,183,white):
              move(b?-63:63,0,dot(b?378:261,125,10,red,white)));
        }
        break;
      }
      case 'cycle':
        art=field+sun(97,59)+rect(0,193,640,57,blue,0)+cloud(393,71,1.4)+
          (b?pop(cloud(306,81,1.45,'#c1d5e7'))+list(6,i=>pop(drop(250+i*22,126+i%2*24,.48),i*.19)):vapour(265,199)+arrow(172,171,230,65,blue));
        break;
      case 'erosion':case 'river':
        art=cloud(153,40,1.1)+path('M0 70Q202 86 376 184L640 196V250H0Z','#b3734b')+
          path('M0 64Q202 80 376 177L640 184V213L363 198Q176 107 0 91Z','#5fbbde')+
          (key==='erosion'?list(10,i=>motion('drip',drop(65+i*27,15+i%2*15,.39),.15*i))+(b?list(6,i=>at(34+i*46,72+i*i*2,leaf(0,0,-30,.68)+path('M0 0l10 44m-10 -44l-11 53','none','#784421',4))):''):'')+
          move(-132,-43,grains(352,202,172,'#84452a',b?9:22,b&&key==='erosion'?4:35))+
          arrow(328,144,b?386:531,b?169:160,ink);
        break;
      case 'car':case 'speed':case 'stop':case 'ramp':case 'surface':{
        const ramp=key==='ramp',rough=key==='surface'&&!b,back=key==='car'&&b,barrier=key==='stop'&&b;
        const x=back?139:barrier?378:rough||(!b&&['speed','ramp'].includes(key))?310:519;
        art=field+rect(0,191,640,59,'#a3b9c9',0)+line(0,191,640,191,ink,5)+list(12,i=>rect(i*56,219,33,5,white))+
          (ramp?path('M0 191V'+(b?92:144)+'L225 191Z','#e4a058',brown):'')+
          (barrier?block(447,78,45,112):'')+
          (rough?rect(201,185,439,65,'#ae6e55',2)+list(53,i=>line(203+8*i,185,209+8*i,179,brown,3)):'')+
          shadow(x,193,78)+(ramp?motion(b?'high':'low',at(x,171,car)):move((back?519:100)-x,0,at(x,171,car)))+
          (back?arrow(469,72,245,72):arrow(116,57,Math.max(196,x-74),57));
        break;
      }
      case 'roll':
        art=path('M0 112L640 231V250H0Z','#cd8d53',brown)+move(-336,-63,at(470,161,b?block(-37,-37,74,74):motion('roll',ball),1,10.5))+arrow(143,48,272,72);
        break;
      case 'fall':
        art=field+shadow(319,225,b?55:22)+move(0,b?-137:137,at(320,b?185:48,ball))+arrow(416,b?53:194,416,b?194:53);
        break;
      case 'balance':
        art=table+move(b?-98:0,0,block(b?342:244,96,152,91))+arrow(b?51:88,141,b?327:229,141,blue)+arrow(b?612:553,141,b?506:412,141)+text(320,52,b?'→':'=',41);
        break;
      case 'poles':case 'magnet':{
        const magnet=(x,y,flip)=>at(x,y,rect(0,0,87,65,flip?blue:red)+rect(80,0,87,65,flip?red:blue)+text(42,42,flip?'S':'N',28,white)+text(125,42,flip?'N':'S',28,white));
        art=table+magnet(99,98,false);
        if(key==='poles')art+=move(b?145:-101,0,magnet(b?281:425,98,!b))+arrow(b?482:344,67,b?345:490,67);
        else art+=b?block(421,119,94,64):move(189,0,path('M355 113H303A28 28 0 1 0 303 169H365A19 19 0 1 0 365 131H308Q288 142 308 150H351','none',slate,9))+arrow(469,79,322,79);
        break;
      }
      case 'sound':{
        const ring=path('M256 171Q279 151 275 93A45 45 0 0 1 365 93Q361 151 384 171Z',gold,'#aa640a',6)+dot(320,184,15,brown)+rect(246,162,148,20,'#e59023',9)+dot(320,42,10,gold,brown);
        art=b?motion('nod',ring)+list(3,i=>motion('pulse',path('M'+(423+31*i)+' 63q45 55 0 110M'+(217-31*i)+' 63q-45 55 0 110','none',blue,7),i*.18)):pop(ring);
        break;
      }
      case 'leaf':case 'zoom':{
        const blade=path('M-122 0Q-20 -161 118 0Q-20 161 -122 0','#52ae62',green)+line(-140,0,112,0,green,5)+list(7,i=>path('M'+(-99+i*27)+' 0l26 -'+(63-Math.abs(i-3)*10)+'M'+(-99+i*27)+' 0l26 '+(63-Math.abs(i-3)*10),'none','#a6dc77',3));
        art=at(313,127,blade,1.24,-15);
        if(b&&key==='leaf')art+=at(313,127,list(9,i=>at(-93+i*22,-77+(i-4)**2*2.53,path('M-13 8L0 -12L12 7','#52ae62',green,2),1,(i-4)*11)),1.24,-15);
        if(b&&key==='zoom')art+=pop(line(396,163,488,225,brown,22)+dot(357,102,84,'#70c686',ink)+path('M278 121L436 77M298 115L323 29M336 104L400 162M386 90L390 32','none','#dafcae',6));
        break;
      }
      case 'wet':
        art=table+(b?rect(187,165,268,22,blue):rect(187,125,268,62,'#e8b151')+grains(205,181,230,brown,42))+
          (b?move(-127,-97,drop(456,152,.85)+drop(491,177,.62))+el(306,155,42,10,water):pop(el(320,135,58,19,'#57968f'))+list(4,i=>motion('drip',drop(289+i*22,51,.62),i*.18)));
        break;
      case 'bend':
        if(title==='Bendy or stiff?'&&b){
          art=table+pop(rect(195,115,251,23,'#c7844e',11,brown)+el(434,126,57,38,'#e4a566',brown)+el(434,126,40,26,'#ca814a'))+arrow(320,32,320,99);
          break;
        }
        art=table+arrow(150,120,214,120)+arrow(490,120,426,120)+(b?block(219,86,202,83):
          pop(path('M229 126Q320 -36 411 126','none',green,24)));
        break;
      case 'squash':
        art=table+arrow(320,28,320,b?83:126)+(b?rock(320,185,1.59):motion('press',rect(197,139,246,48,gold)+grains(209,181,214,brown,36)));
        break;
      case 'float':
        art=glass(143,32,354,191,146)+(b?move(0,-54,block(281,43,78,50)):move(0,-148,rock(320,215,.87)))+arrow(548,b?153:67,548,b?85:201);
        break;
      case 'flow':{
        const w=b?288:144,h=b?81:162;
        art=table+glass(320-w/2,12,w,176)+motion('up',rect(324-w/2,183-h,w-8,h,water))+ruler(496,181,160);
        break;
      }
      case 'melt':
        art=table+glass(195,55,250,134,b?52:0)+(b?sun(510,63)+pop(list(16,i=>dot(216+i*47%207,147+i*13%30,7,blue))):
          pop(rect(269,82,100,100,'#b5ecff',8,blue)+list(16,i=>dot(286+i%4*22,99+Math.floor(i/4)*22,7,blue))));
        break;
      case 'mix':case 'recover':case 'condense':case 'evap':{
        const dry=key==='recover'&&b,h=dry?0:key==='evap'?(b?49:101):116;
        art=table+glass(209,26,222,163,h);
        if(key==='evap')art+=ruler(192,183,140)+vapour(315,175-h)+(b?sun(518,61):cloud(518,74));
        if(key==='condense')art+=b?rect(268,59,63,63,'#dcfcff',8,blue)+list(9,i=>pop(drop(i%2?199:442,77+i*12,.44),i*.13)):pop(arrow(520,144,449,144,blue));
        if(key==='mix')art+=b?pop(grains(222,174,195,'#167392',93,32))+text(320,224,'Particle model',20):move(0,-76,grains(229,179,185,brown,24,47));
        if(key==='recover')art+=dry?vapour(319,132)+list(11,i=>pop(rect(249+i*12,167-i%2*12,14,15,white,2,slate),i*.08)):pop(arrow(482,119,372,119,blue));
        break;
      }
      case 'filter':
        art=glass(238,135,164,100,49)+path('M202 36H438L332 132V159H309V132Z',white,slate)+
          path('M249 60H390L320 122Z',water)+(b?grains(305,222,77,blue,31,15)+text(502,215,'+ salt',21):grains(288,100,60,brown,12,25))+
          motion('drip',drop(320,156,.48));
        break;
      case 'rust':
        art=table+at(324,104,rect(-125,-17,205,34,'#92aabe',4,ink)+rect(-140,-44,21,88,slate,3,ink)+path('M80 -17L131 0L80 17Z',slate,ink)+
          (b?pop(grains(-119,12,189,'#ad4918',24,92)):''),1,16)+(b?drop(469,69,.92)+drop(186,53,.54):sun(498,56));
        break;
      case 'light':case 'beam':{
        if(title==='Seeing colours'||title==='Choose a window'||title==='Look through'){
          art=field+sun(206,68)+list(3,i=>flower(240+i*75,204,.69+i%2*.35))+
            path('M0 0H640V250H0ZM130 17V223H510V17Z','#ffe9b5')+
            rect(126,13,388,214,'#d5faff31',8,brown)+
            (b?move(-380,0,rect(129,16,382,208,'#b66a38')+list(4,i=>line(129,57+i*42,510,57+i*42,brown,3))):
              pop(path('M142 81L190 32M148 111L226 32','none',white,8)));
          break;
        }
        const wall=key==='beam',pos=wall?(b?399:226):321;
        art=table+rect(62,103,105,51,ink)+path('M140 104L186 88V168L140 152Z',blue)+
          path('M186 105L'+(wall||!b?508:pos)+' 34V217L186 151Z','#ffdf6e92')+
          rect(503,21,47,209,white,5,slate)+pop(rect(509,wall?(b?78:34):b?55:35,35,wall?(b?98:180):b?143:179,wall||b?ink:gold))+
          rect(pos,74,26,106,b||wall?brown:'#d6f9fe87',4,b||wall?brown:blue);
        break;
      }
      case 'smell':
        art=table+flower(320,184,1.04)+rect(219,49,202,140,'#ffffff31',10,blue)+move(b?-165:0,b?12:0,rect(b?381:216,b?15:33,208,21,slate))+(b?vapour(313,81):'');
        break;
      case 'texture':
        art=table+rect(125,123,390,65,b?'#ae7757':'#98d6eb')+(b?list(13,i=>el(140+i*30,125,15,17,brown)):'')+move(-230,0,arrow(204,71,439,71,green))+line(136,154,500,154,'#fffae6',6);
        break;
      case 'flavour':
        art=table+pop(b?path('M250 69Q320 24 390 69Q400 126 320 189Q240 126 250 69Z',red)+leaf(320,69,-100,.85)+leaf(320,69,13,.92)+grains(287,132,66,'#fff3b3',51,14):
          dot(319,105,80,'#ffe351','#d9a728')+dot(319,105,66,'#fff488',white)+list(8,i=>at(319,105,line(0,0,62,0,white,5),1,i*45)));
        break;
      case 'bridge':
        art=table+block(80,89,77,98)+block(483,89,77,98)+
          (b?path('M103 85H542','none',blue,21)+list(24,i=>path('M'+(105+i*18)+' 94l9 -18l9 18','none','#d4f8fb',3)):
            path('M103 83Q305 170 542 83','none',blue,9))+
          move(0,-53,block(272,b?26:74,96,47,red));
        break;
      case 'circuit':case 'conduct':case 'parallel':{
        const two=key==='parallel',metal=key==='conduct';
        const lamp=(x,y,on)=>at(x,y,(on?motion('pulse',dot(0,0,48,'#ffdf79a8')):'')+dot(0,0,28,on?gold:'#cad9e8',ink)+path('M-17 -17L17 17M17 -17L-17 17','none',on?'#fffbe7':ink,4));
        const circuit=path('M221 58H112V209H526V58H311','none',ink,7)+(two?(b?line(112,139,526,139,ink,7):''):'');
        art=circuit+(b?motion('current',two?path('M112 139H526V209H112Z','none',green,5):path('M112 58H526V209H112Z','none',green,5)):'')+
          (metal?rect(215,42,98,32,b?'#cb6e3a':'#946fdb',7,ink)+text(263,111,b?'Copper':'Plastic',20):two?path('M220 58l24 -14m42 28l24 -14','none',red,8):line(221,58,311,b?58:13,red,9))+
          dot(221,58,8,ink)+dot(311,58,8,ink)+(two?lamp(400,58,false)+lamp(b?320:228,b?139:209,b):lamp(411,58,b))+
          rect(289,187,101,44,'#447693',6,ink)+rect(356,189,32,40,'#f8b64e')+text(311,217,'−',23,white)+text(371,217,'+',23);
        break;
      }
      case 'count':
        art=list(Number(v[b]),i=>pop(drop(320+(i-(v[b]-1)/2)*111,107,2.13)+text(320+(i-(v[b]-1)/2)*111,203,i+1,29),i*.32));
        break;
      case 'chart':case 'compare':case 'series':{
        if(title==='Lever arms'){
          const units=Number(v[b]),end=116+units*64;
          art=table+path('M116 127L76 187H156Z',green,ink)+block(76,106,476,25)+
            list(7,i=>line(116+i*64,107,116+i*64,117,ink,3))+dot(116,120,8,white,ink)+
            text(116,221,'Pivot')+move(0,-30,arrow(end,42,end,98))+text(end-61,62,'Force')+
            pop(arrow(125,155,end,155,blue)+text((116+end)/2,181,units+' units'));
          break;
        }
        if(title==='Keep a fair test'||title==='Fair sizes'){
          const cars=title==='Keep a fair test';
          const object=k=>cars?at(0,0,car,k):at(0,-45,rect(-68,-45,136,90,white,8,blue)+list(4,i=>line(-56,-27+i*17,56,-27+i*17,'#abd5e1')),k);
          art=table+at(190,cars?167:187,object(1))+pop(at(436,cars?167:187,object(b?(cars?1.57:Math.SQRT2):1)));
          break;
        }
        const sets=key==='compare'?[v.slice(0,2),v.slice(2)]:v.map(s=>s.split(','));
        const values=key==='chart'?v:sets[b],max=Math.max(...sets.flat().map(Number)),gap=482/values.length;
        const tall=n=>n*143/max;
        art=list(5,i=>line(74,205-i*39,566,205-i*39,'#bbd9e4',2))+line(74,205,566,205,ink,3);
        values.forEach((n,i)=>{
          const x=74+gap*(i+.5),h=tall(n),w=Math.min(106,gap*.64);
          art+=motion('up',rect(x-w/2,205-h,w,h,key==='chart'?(i===b?green:'#91b4c7'):i%2?'#ed9a34':green,6),i*.18)+
            pop(text(x,194-h,n,29),.23+i*.18)+text(x,234,labels[title]?.[i]??(key==='series'?i+1:i?'B':'A'),23);
        });
        break;
      }
      default:throw Error('Missing Science demonstration '+key);
    }
    if(!art.includes('class="ex-'))art=pop(art);
    return '<svg viewBox="0 0 640 250" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+
      '<defs>'+[['air','#c6ecff','#f4fcf6'],['night','#13294f','#406994'],['waterdrop','#b4f2ff','#2b9bde'],['sunbeam','#ffea79','#ffa61d']].map(([id,x,y])=>
        '<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+x+'"/><stop offset="1" stop-color="'+y+'"/></linearGradient>').join('')+'</defs>'+bg+art+'</svg>';
  }
  function vapour(x,y){
    return list(4,i=>motion('steam',at(x-54+i*36,y,path('M0 0q-15 -17 0 -35t0 -34','none',blue,5)),i*.31));
  }
  window.ScienceScene=draw;
})();
