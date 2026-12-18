export const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
export const label=(x,y,t,size=21,fill='#10365a')=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'">'+t+'</text>';
const shade=['#93e3db','#68d6ce','#43c4bb'];
function room(state){
 let cells=range(15,i=>{
 const x=i%5*84,y=Math.floor(i/5)*84;
 return '<g class="tile" style="--delay:'+i*75+'ms"><rect x="'+x+'" y="'+y+'" width="84" height="84" fill="'+shade[Math.floor(i/5)]+'" fill-opacity=".92" stroke="#187970" stroke-width="1.7"/>'+ (state===2?label(x+42,y+54,i+1,30,'#074a4a'):'')+'</g>'});
 const scene=`<defs>
 <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#ffedbd"/><stop offset="1" stop-color="#ffe0a2"/></linearGradient>
 <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#83d5fb"/><stop offset="1" stop-color="#f5feff"/></linearGradient>
 <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#efbc80"/><stop offset="1" stop-color="#e3a15f"/></linearGradient>
 <pattern id="grain" width="96" height="42" patternUnits="userSpaceOnUse"><rect width="96" height="42" fill="url(#wood)"/><path d="M0 0H96M0 21H96M48 0V21M0 21V42" stroke="#b36933" opacity=".55" stroke-width="1.6"/><path d="M7 8H42M36 32H73" stroke="#ffe6af" stroke-width="2"/></pattern></defs>
 <path d="M73 275H511L570 112H133Z" fill="#afc6d7" opacity=".45"/>
 <path d="M64 260H484L536 105V115L484 271H64Z" fill="#91633b"/>
 <path d="M116 14H536V104H116Z" fill="url(#wall)" stroke="#c58c56" stroke-width="2"/>
 <path d="M116 14L64 170V260L116 104Z" fill="#f0b969" stroke="#c58c56" stroke-width="2"/>
 <path d="M116 104L64 260M116 103H536" stroke="#c48c4e" stroke-width="8"/><path d="M116 97H536" stroke="#fffaf0" stroke-width="6"/>
 <path d="M61 168V260" stroke="#ae6f36" stroke-width="7"/><path d="M62 169L114 10H537" stroke="#fff8df" stroke-width="6" fill="none"/>
 <rect x="263" y="23" width="127" height="64" rx="3" fill="url(#glass)" stroke="#bd834a" stroke-width="3"/>
 <circle cx="359" cy="41" r="11" fill="#ffed93"/>
 <path d="M264 75Q298 43 331 66T389 56V85H264Z" fill="#5eac9c"/>
 <path d="M264 69Q290 60 324 74T389 67V86H264Z" fill="#95cc71"/>
 <path d="M326 23V86M264 54H390" fill="none" stroke="white" stroke-width="5"/>
 <rect x="256" y="84" width="140" height="6" rx="2" fill="#fff8e4"/>
 <path d="M245 19H408" stroke="#795635" stroke-width="4" stroke-linecap="round"/>
 <path d="M250 20H278Q261 64 274 89H248Z M379 20H402V89H382Q396 63 379 20" fill="#397a9d"/>
 <path d="M257 22Q254 55 256 87M394 23Q399 53 394 87" stroke="#7fb3d5" fill="none" stroke-width="4"/>
 <rect x="152" y="27" width="54" height="49" rx="1" fill="white" stroke="#bd773a" stroke-width="4"/>
 <circle cx="187" cy="41" r="7" fill="#f7b327"/><path d="M158 68L173 43L187 64L194 55L201 68Z" fill="#158477"/>
 <rect x="427" y="69" width="82" height="5" fill="#a05d2a"/><path d="M442 50h18l-3 19h-12Z" fill="#c56637"/>
 <path d="M450 51q-22-6-15-17 12 0 15 17M451 51Q447 28 458 28Q466 39 451 51M452 51Q469 36 472 43Q468 53 452 51" fill="#308264"/>
 <path d="M477 69V44H483V69" fill="#276084"/><path d="M485 69V40H492V69" fill="#e89425"/><path d="M495 69V49H500V69" fill="#0b7f7c"/>
 <g transform="matrix(1 0 -.20635 .61905 116 104)"><rect width="420" height="252" fill="url(#grain)"/>${state?cells:''}</g>
 <path d="M64 260H484L536 104" fill="none" stroke="#815b39" stroke-width="2"/>
 <path d="M64 277v13m0-6H484m0-7v13M548 108l14 4m-7-2-51 156m-7-2 14 4" stroke="#16395e" stroke-width="2" fill="none"/>
 ${label(274,312,'a = 5 m',23)}${`<g transform="translate(557 199) rotate(-72)">${label(0,0,'b = 3 m',21)}</g>`}
 ${state===1?'<g class="tile" style="--delay:.1s"><path d="M116 104H200L182.67 156H98.67Z" fill="#ffda6b" stroke="#996809" stroke-width="2"/>'+label(149,137,'1 m²',19)+'</g>':''}`;
 return scene;
}

const ink='#15365a', teal='#087e76', blue='#3679cc', sun='#ffbd42', mint='#76d9c5', red='#d4584a', pale='#d9e9fa';
const rect=(x,y,w,h,c,r=5,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
const dot=(x,y,r,c,edge='white')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${edge}" stroke-width="2"/>`;
const path=(d,c=ink,width=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
const grid=(cols,n,x,y,size,paint)=>range(n,j=>paint(x+j%cols*size,y+Math.floor(j/cols)*size,j));
const marble=(x,y,c,r=16)=>dot(x,y,r,c)+dot(x-r*.29,y-r*.34,r*.23,'#ffffff99','none');
const rad=a=>Math.PI*a/180;
const ray=(x,y,a,r)=>[x+r*Math.cos(rad(a)),y-r*Math.sin(rad(a))];
const total=a=>a.reduce((s,v)=>s+v,0);

// Controls, drawing and calculation share the same input. Labels are SVG text
// so zooming a diagram keeps its dimensions and markings together.
export function figure(id,type,i=0){
  const k=i+1,n=i+2;
  const show=(choices,drawing,equation,description=equation)=>({
    choices,equation,description,drawing,viewBox:type==='room'?'0 0 600 330':'0 0 440 240'
  });
  switch(type){
    case 'room':return show(['Bare floor','Show 1 m²','Count squares'],room(i),
      ['P = 2(a + b) = 2 × (5 + 3) = 16 m','1 m × 1 m = 1 m²','A = ab = 5 × 3 = 15 m²'][i],
      'Bedroom floor 5 m long and 3 m wide. '+['Measure around the edges.','One square metre highlighted.','Three rows of five squares.'][i]);
    case 'arrays':
    case 'split':{
      const split=type==='split',w=split?12:5,s=split?30:43;
      return show(['2 rows','3 rows','4 rows'],grid(w,n*w,220-(w*s-6)/2,119-n*s/2,s,(x,y,j)=>
        rect(x,y,s-6,s-6,j%w>=10?sun:mint,6,j%w>=10?'#b47013':teal)+
        (id==='operations'?dot(x+s/2-3,y+s/2-3,6,'#fff','none'):path(`M${x+4} ${y+s-13}h${s-14}`,teal,3)))+
        label(220,226,split?'10 + 2 in each row':'5 chairs in each row',18),
        split?`${n} × (10 + 2) = ${10*n} + ${2*n} = ${12*n}`:`${n} × 5 = ${5*n} chairs`);
    }
    case 'disc':
    case 'unit':{
      const parts=2**k,count=type==='unit'?1:parts/2;
      return show(['Halves','Quarters','Eighths'],dot(220,119,105,'#ffdc8e','#af7622')+
        range(parts,j=>path(`M220 119L${ray(220,119,90-j*360/parts,97)}A97 97 0 0 1 ${ray(220,119,90-(j+1)*360/parts,97)}Z`,
          '#fff',3,j<count?teal:'#fff0cf')+dot(...ray(220,119,90-(j+.5)*360/parts,72),6,j<count?mint:'#e6b45e','none')),
        type==='unit'?`1 of ${parts} equal slices = 1/${parts}`:`${count}/${parts} of the pie = ½`);
    }
    case 'hundred':{
      const amount=[25,50,75][i],value=(amount/100).toFixed(2);
      const unit=id==='decimals'?`$${value}`:id==='percentage'?amount+'%':value+' L';
      return show(['25 cells','50 cells','75 cells'],grid(10,100,32,20,20,(x,y,j)=>rect(x,y,18,18,j<amount?teal:'#ccdfef',3))+
        (id==='decimals'?dot(339,120,74,'#ffe6a7','#ab7315')+dot(339,120,63,'#ffd266','#ab7315'):
          id==='sel_decimals'?rect(290,41,100,163,'white',15,blue)+rect(315,23,50,20,blue)+
            rect(294,200-1.5*amount,92,1.5*amount,'#7dd1fb',9):
            rect(271,84,145,70,'white',12,ink)+rect(417,104,8,30,ink,2)+rect(279,92,129*amount/100,54,mint,5))+
        label(340,127,unit,23),`${amount}/100 = ${value} = ${id==='decimals'?amount+' cents':id==='percentage'?unit:amount*10+' mL'}`);
    }
    case 'mix':{
      const cups=(x,y,c)=>path(`M${x} ${y}h44l-5 43h-34Z`,ink,2,'white')+path(`M${x+5} ${y+10}h34l-3 29h-28Z`,c,1,c);
      return show(['1 batch','2 batches','3 batches'],label(105,36,'Juice',19)+label(308,36,'Water',19)+
        range(k,j=>cups(83,54+j*56,sun)+cups(252,54+j*56,'#81cbfc')+cups(318,54+j*56,'#81cbfc'))+
        label(201,135,':',36),`${k} : ${2*k} = 1 : 2   ·   Juice = ${k}/${3*k} = ⅓ ≈ 33.3%`);
    }
    case 'squares':{
      const spare=id==='sel_exponents_order';
      return show(['Side 2','Side 3','Side 4'],grid(n,n*n,200-22*n,120-22*n,44,(x,y)=>rect(x,y,41,41,mint,4,teal))+
        (spare?label(321,126,'+',32)+rect(353,100,41,41,sun):''),spare?`${n}² + 1 = ${n*n} + 1 = ${n*n+1}`:`${n}² = ${n} × ${n} = ${n*n}`);
    }
    case 'balance':{
      const loose=[3,2,0][i];
      return show(['Start','Remove 1','Remove all 3'],path('M32 146H408M220 146l-36 57h72Z',ink,5,sun)+
        path('M59 136Q33 122 65 68L55 44H107L97 68Q129 122 103 136Z',teal,3,mint)+path('M59 67H102',ink,5)+label(81,114,'x',30)+
        range(loose,j=>marble(141,128-j*37,sun))+grid(4,5+loose,264,127,39,(x,y,j)=>marble(x,254-y,j<5?blue:sun))+
        label(107,178,loose?`x + ${loose}`:'x')+label(318,178,5+loose),
        loose?`x + ${loose} = ${5+loose}`:'x = 8 − 3 = 5 counters');
    }
    case 'journey':
    case 'map':{
      const map=type==='map',speed=map?2:id==='rate'?12:60;
      return show(map?['1 cm','2 cm','3 cm']:['1 hour','2 hours','3 hours'],
        path('M15 114L108 30L185 99L249 48L345 102L398 63L437 114Z','#c5e8e1',2,'#d0eee7')+
        path('M40 129H400','#c7d9ec',12)+path(`M40 129h${k*120}`,teal,12)+
        range(4,j=>dot(40+120*j,129,12,j===k?sun:j<k?teal:blue)+label(40+120*j,170,j+(map?' cm':' h'),17))+
        label(220,212,map?'1 cm represents 2 km':speed+' km each hour',18),
        map?`(${k} − 0) × 2 = ${2*k} km`:`${speed} × ${k} = ${speed*k} km`);
    }
    case 'box':{
      const cubes=range(k,z=>range(3,y=>range(4,x=>{
        const a=203+40*(x-y),b=86+16*(x+y)-35*z;
        return path(`M${a} ${b}l40 16v35l-40 16-40-16v-35Z`,ink,1.7,blue)+
          path(`M${a} ${b+32}v35l-40-16v-35Z`,ink,1.7,'#72b5ee')+
          path(`M${a} ${b}l40 16-40 16-40-16Z`,ink,1.7,id==='sel_solid_views'?sun:mint);
      })));
      return show(['1 layer','2 layers','3 layers'],cubes+label(312,220,'3',19)+label(137,213,'4',19)+label(377,48,`× ${k}`,22),
        id==='sel_solid_views'?`${k} × 12 cubes · Each slice = 4 × 3 = 12 units²`:`4 × 3 × ${k} = ${12*k} cubic units`);
    }
    case 'angle':
    case 'line':{
      const a=45*k,line=type==='line';
      return show(['45°','90°','135°'],path(`M220 191h144A144 144 0 0 0 ${ray(220,191,a,144)}Z`,teal,2,'#b6eee4')+
        path(`M${line?33:220} 191H409M220 191L${ray(220,191,a,162)}`,ink,6)+
        (a===90?path('M220 167h24v24',teal,3):'')+dot(220,191,8,sun)+label(...ray(220,198,a/2,94),a+'°')+
        (line?label(...ray(220,198,90+a/2,101),(180-a)+'°',21,red):''),
        line?`180° − ${a}° = ${180-a}°`:`${a}° = ${['⅛','¼','⅜'][i]} turn · ${['Acute','Right','Obtuse'][i]} angle`);
    }
    case 'bars':{
      const parks=id==='sel_comparative_graphs',spin=['data','sel_prob_stats'].includes(id);
      const counts=parks?[4,6,3,4+i]:[4,3+2*i,6],names=spin?['Blue','Gold','Red']:['Class A','Class B','Class C'];
      const max=Math.max(...counts),winner=names[counts.indexOf(max)];
      const explanation=parks?`Park A  4 + 6 = 10 · Park B  3 + ${4+i} = ${7+i}`:
        spin?`${winner} leads · ${max} of ${total(counts)} spins`:id==='sel_data'?`${total(counts)} books ÷ 3 ≈ ${(total(counts)/3).toFixed(2)} per class`:
        `${winner} leads · ${max} − ${Math.min(...counts)} = ${max-Math.min(...counts)} more books`;
      return show(parks?['Week 1','Week 2','Week 3']:['Set 1','Set 2','Set 3'],
        range(5,j=>path(`M42 ${192-j*38}H418`,'#b6cee4',1.4)+label(24,198-38*j,2*j,16))+
        counts.map((v,j)=>{
          const x=parks?96+Math.floor(j/2)*183+(j%2)*66:104+123*j;
          return rect(x-27,192-v*19,54,v*19,parks?[blue,teal][j%2]:[blue,sun,red][j],4)+label(x,184-v*19,v,18)+label(x,216,parks?['A Sat','A Sun','B Sat','B Sun'][j]:names[j],16);
        }).join(''),explanation,counts.map((v,j)=>(parks?['A Saturday','A Sunday','B Saturday','B Sunday'][j]:names[j])+' '+v).join(', '));
    }

    case 'packs':
    case 'factors':
    case 'pairs':{
      const pair=type==='pairs',factor=type==='factors',count=factor?12:9+i,cols=factor?3+i:pair?2:5;
      const rows=Math.ceil(count/cols),rem=count%cols,box=id==='sel_division';
      const item=box?'books':pair?'players':'people';
      const explanation=pair?`${count} = 2 × ${Math.floor(count/2)}${rem?' + 1 · Odd':' · Even'}`:
        factor?`12 ÷ ${cols} = ${Math.floor(12/cols)}${rem?' remainder '+rem:' · Exact fit'}`:
        `${count} ÷ 5 → ${rows} ${box?'boxes':'vans'}${id==='sel_multistep'?' × $40 = $'+40*rows:id==='sel_problem_solving'?' · '+(5*rows-count)+' empty seats':''}`;
      return show(factor?['Rows of 3','Rows of 4','Rows of 5']:[9,10,11].map(v=>v+' '+item),
        range(rows,j=>{
          const x=pair?47+(j%3)*123:220-33*cols,y=pair?42+72*Math.floor(j/3):114-26*rows+j*52;
          return rect(x,y,pair?98:66*cols,46,'white',12,'#9cbdd5')+range(cols,h=>{
            const a=x+(h+.5)*(pair?49:66);
            return j*cols+h>=count?dot(a,y+23,16,pale):marble(a,y+23,factor&&id==='factors'?'#c77b34':teal);
          });
        })+label(220,222,factor?'12 in all':pair?'2 players in a pair':box?'5 books per box':'5 seats per van',18),explanation);
    }
    case 'digits':{
      const units=['Ones','Tens','Hundreds'],digits=[[2,7,4],[2,4,7],[4,2,7]][i];
      return show(units,range(3,j=>rect(13+139*j,43,135,153,j===2-i?'#ffde95':'white',10)+label(80+139*j,81,units[2-j],19)+label(80+139*j,160,digits[j],62,j===2-i?'#874506':ink)),
        `4 × ${10**i} = ${4*10**i}`);
    }
    case 'round':
    case 'temp':
    case 'middle':{
      const round=type==='round',mid=type==='middle',a=mid?1:round?40:-5;
      const start=mid?2:round?0:2,end=mid?8:round?10:6+i*2;
      const pos=mid?5:round?2+i*3:end,den=10*k;
      const val=j=>mid?j+'/'+den:String(j+a);
      const number=pos+40,to=pos<5?40:50;
      return show(mid?['Tenths','Twentieths','Thirtieths']:round?['42','45','48']:['Rise 4°','Rise 6°','Rise 8°'],
        path('M40 122H400','#94b5cd',5)+path(`M${40+start*36} 122H${40+end*36}`,teal,7)+
        range(11,j=>path(`M${40+j*36} 111v22`,ink,2)+((mid?[start,end]:[0,5,10]).includes(j)?label(40+j*36,163,val(j),19):''))+
        (round?'':dot(40+start*36,122,8,ink)+(!mid?label(112,162,'−3',18):dot(328,122,8,ink)))+
        path(`M${40+pos*36} 80v40`,red,3)+dot(40+pos*36,122,10,red)+label(40+pos*36,66,val(pos),23,red),
        mid?`(${val(start)} + ${val(end)}) ÷ 2 = ${val(pos)}`:round?id==='sel_estimation'?`${number} + 20 = ${number+20} · Estimate ${to+20}`:`${number} → ${to} to the nearest ten`:`−3°C + ${end-2}° = ${end-5}°C`);
    }
    case 'steps':{
      const height=2*n+1;
      return show(['Step 2','Step 3','Step 4'],range(n,j=>range(3+2*j,r=>rect(53+94*j,181-19*r,54,17,j===n-1?sun:mint,3,j===n-1?'#a46200':teal))+
        label(80+94*j,219,'Step '+(j+1),16)+label(80+94*j,135-38*j,3+2*j,17)),
        `3 + (${n} − 1) × 2 = ${height} blocks`);
    }
    case 'tenths':
    case 'ruler':
    case 'fracsum':{
      const sum=type==='fracsum',long=type==='ruler',den=sum?8:10,filled=sum?3+i:long?5*k:2*k;
      const count=long?20:den,w=380/count;
      return show(sum?['− ⅛ m','½ m','+ ⅛ m']:long?['0.5 m','1 m','1.5 m']:['2 tenths','4 tenths','6 tenths'],
        range(count,j=>rect(30+j*w,80,w-1,47,j>=filled?pale:sum&&j===4?sun:teal,2))+
        path('M30 134H410',ink,3)+range(count+1,j=>path(`M${30+w*j} 134v${j%(den/2)?9:18}`,ink,2))+
        label(30,178,'0',17)+label(220,178,long?'1 m':'½',17)+label(400,178,long?'2 m':id==='sel_fractions_decimals'?'1':'1 m',17)+
        label(30+w*filled,62,sum?filled+'/8':(filled/10).toFixed(1),21,teal),
        sum?['4/8 − 1/8 = 3/8 m','½ m = 4/8 m','4/8 + 1/8 = 5/8 m'][i]:long?`${filled/10} × 100 = ${filled*10} cm`:
          `${filled}/10 = ${filled/10}${id==='sel_fractions_decimals'?' of the track':' m = '+filled*10+' cm'}`);
    }
    case 'coins':return show(['1 book','2 books','3 books'],range(k,j=>rect(56+j*111,52,100,132,[blue,teal,'#795bad'][j],7,ink)+
      rect(60+j*111,171,95,8,'white',3)+rect(71+j*111,81,70,41,'white',5)+label(106+j*111,109,'$3')+
      range(5,h=>path(`M${51+j*111} ${65+h*22}h15`,ink,4)))+label(220,221,'Budget $10',18),
      `$10 − ${k} × $3 = $${10-3*k} left`);
    case 'level':{
      const levels=[2+i,4,6-i];
      return show(['Start','Pour 1 unit','Share equally'],levels.map((v,j)=>rect(53+120*j,190-v*24,94,v*24,'#86d7fa',3)+path(`M${53+120*j} 27v163h94V27`,ink,4)+label(100+120*j,221,v)).join('')+
        '<path d="M27 94H414" stroke="#015f60" stroke-width="3" stroke-dasharray="7 5"/>',`(${levels.join(' + ')}) ÷ 3 = 4 units`);
    }
    case 'bag':return show(['Start','Take 1 blue','Take 2 blue'],rect(49,54,342,132,'white',50,teal)+
      range(5-i,j=>marble(220+(j-(4-i)/2)*61,120,j<3-i?blue:red,28)),`P(blue) = ${3-i}/${5-i}`);
    case 'rotate':
    case 'point':
    case 'reflect':{
      const reflect=type==='reflect',turn=type==='rotate',target=turn?[[2,1],[-1,2],[-2,-1]][i]:reflect?[k,1]:[k,2];
      const [x,y]=target,at=(a,b)=>[220+32*a,120-b*32];
      const original=turn?[2,1]:reflect?[-k,1]:[0,0];
      return show(turn?['Start','90° left','180° left']:reflect?['1 away','2 away','3 away']:['(1, 2)','(2, 2)','(3, 2)'],
        range(11,j=>path(`M${60+32*j} 24v192`,'#b3cee6',1.3))+
        range(7,j=>path(`M60 ${24+32*j}h320`,'#b3cee6',1.3))+
        path('M60 120H380M220 24V216',ink,2)+label(398,124,'x',16)+label(218,17,'y',16)+
        range(9,j=>label(92+j*32,138,j-4,13))+range(5,j=>j===2?'':label(207,61+j*32,2-j,13))+
        (reflect?path('M220 24V216',red,3):'')+path(turn?`M284 88L220 120L${at(x,y)}`:`M${at(...original)}H${220+x*32}V${120-y*32}`,teal,4)+
        dot(...at(...original),8,blue)+dot(...at(x,y),10,sun,ink),
        turn?`(2, 1) → (${x}, ${y})`:reflect?`(−${k}, 1) → (${k}, 1)`:`${k} right, 2 up → (${k}, 2)`);
    }
    case 'clock':{
      const clock=(x,m)=>{
        const t=(n,d)=>path(`M${x} 110L${ray(x,110,90-n,d)}`,d>50?teal:ink,d>50?4:6);
        return dot(x,110,88,'white',ink)+range(12,j=>label(...ray(x,115,90-j*30,71),j||12,15))+
          t(m/2,43)+t(m*6,58)+dot(x,110,6,sun,ink)+label(x,225,Math.floor(m/60)+':'+String(m%60).padStart(2,'0'),18);
      };
      return show(['15 min','30 min','45 min'],clock(106,585)+clock(334,585+15*k)+label(220,116,'→',26),
        `9:45 + ${k*15} minutes = 10:${['00','15','30'][i]}`);
    }
    case 'fracgrid':return show(['¼ of ½','½ of ½','¾ of ½'],
      grid(4,8,72,43,74,(x,y,j)=>rect(x,y,74,74,j<4?j<k?teal:'#9ce8d5':j-4<k?'#ffdf99':'white',0,ink)+
        (j<k?label(x+37,y+45,'✓',25,'white'):'')),`${k}/4 × 1/2 = ${k}/8 of the garden`);
    case 'profit':return show(['$25 sales','$30 sales','$35 sales'],label(78,83,'Cost',18)+label(78,163,'Sales',18)+
      rect(118,48,160,55,blue)+rect(118,128,160,55,blue)+rect(278,128,40*k,55,sun)+label(198,82,'$20',19,'white')+label(198,162,'$20',19,'white')+label(278+20*k,162,'$'+k*5,17),`$${5*k} profit ÷ $20 cost × 100% = ${25*k}%`);
    case 'binary':{
      const bits=['0101','1010','1101'][i].split(''),on=bits.flatMap((b,j)=>b==='1'?[2**(3-j)]:[]);
      return show(['0101','1010','1101'],bits.map((b,j)=>label(82+92*j,46,2**(3-j))+rect(51+92*j,65,62,103,b==='1'?teal:'#b1cbe0',31)+dot(82+92*j,b==='1'?96:137,21,'white')+label(82+92*j,207,b)).join(''),`${on.join(' + ')} = ${total(on)}`);
    }
    case 'venn':return show(['1 in both','2 in both','3 in both'],dot(163,123,95,'#45cbb488',teal)+dot(277,123,95,'#ffbe4688','#a66212')+
      label(114,110,'Cricket',17)+label(325,110,'Tennis',17)+label(220,110,'Both',16)+label(220,146,k,26)+label(118,146,7-k,26)+label(322,146,6-k,26),`7 + 6 − ${k} = ${13-k} players`);
    case 'growth':return show(['+5 points','+10 points','+15 points'],range(4,j=>{
      const p=25+5*k*j;
      return rect(91,28+49*j,275,37,'white',8,ink)+rect(95,32+49*j,2.67*p,29,mint)+label(55,53+49*j,'Hour '+j,16)+label(399,53+49*j,p+'%',17);
    }),`Next hour → ${25+15*k}% + ${5*k} percentage points = ${25+20*k}%`);
    case 'calendar':return show(['Every 2 days','Every 3 days','Every 4 days'],label(220,28,'March',19)+
      grid(7,31,95,52,37,(x,y,j)=>{
        const hit=j>=9&&(j-9)%n===0;
        return dot(x,y,17,hit?teal:'white')+label(x,y+6,j+1,16,hit?'white':ink);
      }),`${Math.floor(21/n)} full gaps + first meeting = ${Math.floor(21/n)+1} meetings`);
    case 'tank':return show(['¼ full','½ full','¾ full'],rect(80,25,245,180,'white',2)+rect(80,205-45*k,245,45*k,'#76cefa',0)+
      path('M80 25V205H325V25',ink,4)+range(5,j=>path(`M325 ${25+45*j}h12`,ink,2)+label(375,31+j*45,8-2*j+' L',16))+
      label(204,231,'20 × 20 × 20 cm',18),`8,000 cm³ × ${k}/4 = ${2000*k} cm³ = ${2*k} L`);
    default:throw new Error('Missing Explore figure for '+id);
  }
}
