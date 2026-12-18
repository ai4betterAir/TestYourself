// OC problems pair each spoken step with a line calculated from the exact
// question values. Diagram metadata is also the identity of a saved figure.
const weekdays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const hues=['Red','Blue','Gold','Green'];
const q=(text,value,steps,wrong,diagram=null)=>({text,answer:String(value),steps,wrong,diagram});
function build(method,n){
  const a=2+n%8;
  switch(method){
    case 'cut':{
      const w=8+Math.floor(n/4),h=5+n%4,bedW=2+n%4,bedH=2+Math.floor(n/4)%3;
      const whole=w*h,bed=bedW*bedH;
      return q(`A playground measures ${w} m by ${h} m. A ${bedW} m by ${bedH} m flower bed takes up one corner. What area remains for play in square metres?`,
        whole-bed,[`${w} × ${h} = ${whole} m²`,`${bedW} × ${bedH} = ${bed} m²`,`${whole} − ${bed} = ${whole-bed} m²`],
        [whole,whole+bed,(w-bedW)*(h-bedH)],{type:'court',w,h,bedW,bedH});
    }
    case 'seatsOC':{
      const seats=24+2*(n%8),buses=2+Math.floor(n/8),empty=7+(n*5)%15,total=buses*seats;
      return q(`${buses} buses have ${seats} seats each. There are ${empty} empty seats altogether. How many seats are taken?`,
        total-empty,[`${buses} buses, ${seats} seats each`,`${buses} × ${seats} = ${total}`,`${total} − ${empty} = ${total-empty}`],
        [total,total+empty,total-buses*empty],{type:'buses',seats,buses,empty});
    }
    case 'hireOC':{
      const size=8+n%6,full=5+Math.floor(n/6),extra=(n+1)%size,passengers=full*size+extra,rate=30+5*(n%7),vans=full+Number(extra>0);
      return q(`${passengers} passengers need a lift. Each van seats ${size} passengers and costs $${rate} to hire. What is the lowest total cost in dollars?`,vans*rate,
        [`${passengers} ÷ ${size} = ${full} remainder ${extra}`,extra?`${full} + 1 = ${vans} vans`:`${full} full vans`,`${vans} × $${rate} = $${vans*rate}`],
        [(vans-1)*rate,(vans+1)*rate,vans*size]);
    }
    case 'balance':{
      const short=12+n,extra=5+n%17,total=2*short+extra;
      return q(`Two boxes hold ${total} cards in total. One holds ${extra} more than the other. How many cards are in the smaller box?`,
        short,[`Larger = smaller + ${extra}`,`${total} − ${extra} = ${2*short}`,`${2*short} ÷ 2 = ${short}`],
        [short+extra,2*short,total-extra+1],{type:'shortBar',short,extra});
    }
    case 'longOC':case 'moveOC':{
      const short=12+n,extra=2*(a+1),long=short+extra,total=short+long;
      if(method==='longOC')return q(`Two ribbons measure ${total} cm in total. One is ${extra} cm longer than the other. How long is the longer ribbon in centimetres?`,
        long,[`Total ${total}, difference ${extra}`,`${total} + ${extra} = ${2*long}`,`${2*long} ÷ 2 = ${long} cm`],
        [short,total/2,total-extra],{type:'ribbons',short,extra});
      const move=extra/2;
      return q(`One tin has ${long} beads and the other has ${short}. How many beads must move from the fuller tin to give both tins the same number?`,
        move,[`${long} − ${short} = ${extra}`,`${extra} ÷ 2 = ${move}`,`${long} − ${move} = ${short} + ${move} = ${short+move}`],
        [extra,total/2,move+1],{type:'transfer',short,extra});
    }
    case 'openOC':case 'loopOC':{
      const line=method==='openOC',spaces=6+Math.floor(n/5)+Number(!line)*3,gap=(line?2:4)+n%5,len=spaces*gap;
      return line?q(`A straight path is ${len} m long. Posts go at both ends and every ${gap} m along the path. How many posts are needed?`,
        spaces+1,[`Gap = ${gap} m`,`${len} ÷ ${gap} = ${spaces} gaps`,`${spaces} + 1 = ${spaces+1} posts`],
        [spaces,spaces-1,spaces+2],{type:'posts',spaces,gap}):
        q(`A circular track is ${len} m around. Posts are placed every ${gap} m all the way round. How many different posts are needed?`,
          spaces,[`Distance = ${len} m`,`${len} ÷ ${gap} = ${spaces} gaps`,`${spaces} gaps → ${spaces} posts`],
          [spaces-1,spaces+1,spaces+2],{type:'loop',spaces,gap});
    }
    case 'pairOC':case 'excludeOC':{
      const colors=2+n%5,marks=2+Math.floor(n/5)%6,total=colors*marks;
      if(method==='pairOC')return q(`Choose one of ${colors} flag colours and one of ${marks} symbols. Every pairing is allowed. How many different flags can you make?`,
        total,[`${colors} colours`,`${marks} symbols per colour`,`${colors} × ${marks} = ${total} flags`],[colors+marks,total+marks,total-colors],{type:'flags',colors,marks});
      const excluded=1+(3*n+1)%(total-1);
      return q(`There are ${colors} colours and ${marks} symbols. A flag uses one of each, but ${excluded} different combinations are banned. How many are allowed?`,
        total-excluded,[`${colors} × ${marks} = ${total}`,`${excluded} banned`,`${total} − ${excluded} = ${total-excluded}`],
        [total,total+excluded,excluded],{type:'flags',colors,marks,excluded});
    }
    case 'undoOC':{
      const x=9+n,m=3+n%5,plus=5+n%7,y=x*m+plus;
      return q(`A machine multiplies a number by ${m} and adds ${plus}. The output is ${y}. What was the input?`,x,
        [`${y} − ${plus} = ${y-plus}`,`${y-plus} ÷ ${m} = ${x}`,`${x} × ${m} + ${plus} = ${y}`],
        [x+plus,x-1,y-plus],{type:'machine',x,m,plus,y});
    }
    case 'joinOC':{
      const blue=3+n%6,gold=2+Math.floor(n/6)%5,bags=3+n%4,loose=4+Math.floor(n/12),sum=blue+gold;
      return q(`Each of ${bags} bags has ${blue} blue and ${gold} gold counters. There are also ${loose} loose counters. How many counters are there in all?`,
        bags*sum+loose,[`${blue} + ${gold} = ${sum}`,`${bags} × ${sum} = ${bags*sum}`,`${bags*sum} + ${loose} = ${bags*sum+loose}`],
        [bags*sum,bags*(sum+loose),bags*blue+gold+loose],{type:'counterBags',blue,gold,bags,loose});
    }
    case 'costOC':{
      const first=3+n%4,second=first+1,items=first*second*(1+Math.floor(n/12));
      const rate=2+Math.floor(n/4)%3,delta=1+Math.floor(n/9)%3,p=first*rate,r=second*rate+(n%2?delta:-delta);
      const A=items/first*p,B=items/second*r,diff=Math.abs(A-B);
      return q(`Buy exactly ${items} pencils. Offer A has ${first} for $${p}. Offer B has ${second} for $${r}. How many dollars do you save by choosing the cheaper offer for all the pencils?`,
        diff,[`A: ${items/first} × $${p} = $${A}`,`B: ${items/second} × $${r} = $${B}`,`$${Math.max(A,B)} − $${Math.min(A,B)} = $${diff}`],
        [Math.abs(p-r),diff+delta,Math.min(A,B),diff+1]);
    }
    case 'dayOC':{
      const day=n%7,days=17+n,remainder=days%7,when=v=>weekdays[(day+v)%7];
      return q(`Today is ${when(0)}. What day will it be ${days} days from today?`,when(days),
        [`${days} ÷ 7 = ${Math.floor(days/7)} remainder ${remainder}`,`${remainder} extra day${remainder===1?'':'s'}`,`${when(0)} → ${when(days)}`],
        [when(days+1),when(days+6),when(days+3)]);
    }
    case 'pourOC':{
      const litres=2+Math.floor(n/8),cup=[300,150,250,350,400,450,500,600][n%8],ml=litres*1000,count=Math.floor(ml/cup),left=ml%cup;
      return q(`You have ${litres} litres of water. Each cup holds ${cup} mL. How many cups can you fill completely?`,count,
        [`${litres} L = ${ml} mL`,`${ml} ÷ ${cup} = ${count} remainder ${left}`,`${count} cups, ${left} mL left`],
        [count+1,count-1,count+2]);
    }
    case 'borderOC':{
      const w=6+n,h=w+3+n%8,p=2*(w+h);
      return q(`A rectangular garden has perimeter ${p} m and length ${h} m. What is the width in metres?`,w,
        [`${p} ÷ 2 = ${w+h}`,`${w+h} − ${h} = ${w} m`,`2 × (${h} + ${w}) = ${p} m`],
        [w+h,p-h,h],{type:'boundary',w,h});
    }
    case 'costAreaOC':{
      const w=4+n%8,h=3+Math.floor(n/8),price=5+n%6;
      return q(`A rectangular floor measures ${w} m by ${h} m. Tiles cost $${price} per square metre. What is the cost in dollars, with no waste?`,
        w*h*price,[`${w} × ${h} = ${w*h} m²`,`$${price} per m²`,`${w*h} × $${price} = $${w*h*price}`],
        [w*h,2*(w+h)*price,(w+h)*price],{type:'rectangle',w,h});
    }
    case 'productOC':{
      const x=[25,15,35,45,55,65][n%6],y=16+2*Math.floor(n/6);
      return q(`Use doubling and halving to find ${x} × ${y}.`,x*y,
        [`${x} × 2 = ${x*2}`,`${y} ÷ 2 = ${y/2}`,`${x*2} × ${y/2} = ${x*y}`],[x*y/2,x*y+2*x,x*y-2*x]);
    }
    case 'divideOC':{
      const packs=12+n%12,more=1+Math.floor(n/12),total=packs*(10+more);
      return q(`Divide ${total} pencils equally among ${packs} packs. How many pencils are in each pack?`,10+more,
        [`10 × ${packs} = ${10*packs}`,`${total} − ${10*packs} = ${more*packs}   ·   ${more*packs} ÷ ${packs} = ${more}`,`10 + ${more} = ${10+more}`],
        [more,9+more,11+more]);
    }
    case 'patternOC':{
      const colors=n%2?hues.slice(0,3):hues.slice(),index=13+n+(n%2?0:Math.floor(n/2));
      const rem=index%colors.length,pos=(index-1)%colors.length;
      return q(`The block ${colors.join(', ')} repeats. Which colour is in position ${index}, counting from 1?`,colors[pos],
        [`${colors.length} colours`,`${index} ÷ ${colors.length} = ${Math.floor(index/colors.length)} remainder ${rem}`,`Position ${pos+1} in block → ${colors[pos]}`],
        hues,{type:'colors',count:colors.length});
    }
    default:return null;
  }
}
export function problem(id,method,n,shuffle){
  const row=build(method,n);
  if(!row)return null;
  const {text,answer,steps,wrong,diagram}=row;
  const options=new Set(wrong.map(String));
  options.delete(answer);
  for(const delta of [-1,1,2,3]){
    if(options.size>=3)break;
    if(+answer+delta>=0)options.add(String(+answer+delta));
  }
  const choices=shuffle([answer,...shuffle([...options]).slice(0,3)]);
  return {id,method,n,text,steps,diagram,answer,choices};
}

const ink='#102c50',teal='#006f68',sky='#adddf6',mint='#a7eadb',gold='#ffbe39',pink='#b0395c';
const palette=['#bb3454','#236bba','#e69d07',teal,'#7957ac','#bd5224'];
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path=(d,c=ink,w=2,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${fill}"/>`;
const label=(x,y,t,size=18,c=ink)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="middle" fill="${c}">${t}</text>`;
const group=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const result=(choices,drawing,equation)=>({choices,drawing,equation,viewBox:'0 0 440 240',description:equation});
function fleet(count,seats,empty){
  const cols=Math.min(3,count),rows=Math.ceil(count/cols),u=Math.min(400/cols/142,153/rows/84);
  const bus=box(3,5,128,63,gold,14)+box(1,53,132,12,'#e88b20',5)+box(4,15,124,28,ink,4)+
    repeat(5,k=>box(7+k*24,18,21,20,sky,3)+path(`M${10+k*24} 30l7 -8`,'white',2))+
    box(115,49,15,6,'#fff6d4')+box(2,49,7,7,pink)+
    repeat(2,k=>dot(27+78*k,66,13,ink)+dot(27+78*k,66,6,'white')+dot(27+78*k,66,3,'#667991'));
  return path('M24 164H416','#acc9d3',3)+repeat(count,i=>{
    const row=Math.floor(i/cols),n=Math.min(cols,count-row*cols);
    return group(220+((i%cols)-n/2)*142*u+4*u,164-(rows-row)*83*u,u,bus);
  })+label(220,192,`${count} buses × ${seats} seats`,19)+
    box(105,201,230,31,'#ffe6e9',15)+label(220,223,`${empty} empty in total`,17,'#932947');
}
function ribbons(short,extra,worked=true){
  const u=352/(short+extra),len=u*short,x=44+len;
  return label(220,35,`Total = ${2*short+extra}`,20)+
    box(44,57,len,49,teal)+box(x,57,u*extra,49,gold)+box(44,136,len,49,teal)+
    label(44+len/2,89,worked?short:'?',20,'white')+label(44+len/2,167,worked?short:'?',20,'white')+
    path(`M${x} 110v90M396 110v90M${x} 194H396`,ink,1.5)+label(Math.min(363,(x+396)/2),222,'+'+extra,18);
}
function posts(spaces,gap,loop=false){
  if(loop)return `<ellipse cx="220" cy="111" rx="170" ry="83" fill="none" stroke="${teal}" stroke-width="5"/>`+
    repeat(spaces,i=>dot(220+170*Math.cos(2*Math.PI*i/spaces),111+83*Math.sin(2*Math.PI*i/spaces),7,i?ink:gold))+
    label(220,108,`${gap*spaces} m around`,21)+label(220,138,`Gaps of ${gap} m`,17);
  const u=364/spaces;
  return box(20,160,400,18,mint)+box(38,92,364,12,'#bf8547')+box(38,132,364,10,'#bf8547')+
    repeat(spaces+1,i=>box(38+u*i-6,69,12,96,i===0||i===spaces?teal:'#8b542c',3)+dot(38+u*i,68,6,gold))+
    path('M38 49V39H402V49')+label(220,28,`${gap*spaces} m`,18)+label(220,213,`${gap} m between posts`,18);
}
function flags(rows,cols,excluded=0){
  const u=Math.min(408/cols/70,214/rows/58);
  const symbols=[dot(34,20,9,'white'),box(25,11,18,18,'white',2),path('M34 9L45 29H23Z','white',1,'white'),
    path('M34 8L46 20L34 32L22 20Z','white',1,'white'),path('M25 20H43M34 11V29','white',5),
    path('M25 11L43 29M43 11L25 29','white',5),path('M22 15H46M22 25H46','white',4)];
  return repeat(rows,j=>repeat(cols,i=>group(220+(i-cols/2)*70*u,120+(j-rows/2)*58*u,u,
    path('M8 3V52M2 52H14',ink,3)+box(10,4,50,33,palette[j],3)+symbols[i]+
    (j*cols+i<excluded?path('M4 46L63 1','white',8)+path('M4 46L63 1',ink,4):''))));
}
function machine(x,m,plus,y){
  return [x,'× '+m,'+ '+plus,y].map((v,i)=>box(10+112*i,83,82,70,i===0?mint:i===3?gold:'white',12)+
    label(51+112*i,127,v,23)+label(51+112*i,65,['Input','Multiply','Add','Output'][i],16)+
    (i===3?'':path(`M${97+i*112} 118h19l-6 -6m6 6l-6 6`))).join('')+
    path('M388 162v25H52l10 -8m-10 8l10 8',teal,3)+label(220,215,'Undo in reverse order',17,teal);
}
function counters(bags,blue,goldCount,loose){
  const u=400/bags,per=Math.ceil((blue+goldCount)/4),r=Math.min(10,u/(per*2.8));
  return repeat(bags,i=>box(23+i*u,25,u-6,130,'white',11)+
    repeat(blue+goldCount,j=>dot(20+(i+.5)*u+(j%per-(per-1)/2)*r*2.4,46+Math.floor(j/per)*29,r,j<blue?'#2266b5':gold)))+
    repeat(loose,i=>dot(220+25*(i-(loose-1)/2),185,10,teal))+label(220,223,`${loose} loose`);
}
function boundary(length,width,hidden=false){
  const u=Math.min(326/length,148/width),w=u*length,h=u*width,x=220-w/2,y=120-h/2;
  return box(x,y,w,h,mint)+path(`M${x} ${y}h${w}v${h}h-${w}Z`,teal,6)+
    repeat(2,i=>repeat(2,j=>dot(x+i*w,y+j*h,7,ink)))+label(220,y-12,length+' m')+
    label(x-27,126,hidden?'?':width+' m',16)+label(220,128,`P = ${2*(length+width)} m`,19);
}
function block(count,full=count){
  const u=Math.min(46,386/full);
  return repeat(full,j=>dot(220+(j-(full-1)/2)*u,112,u*.39,palette[j%count])+
    label(220+(j-(full-1)/2)*u,157,j+1,16))+
    label(220,52,'Repeating block of '+count,19)+label(220,207,hues.slice(0,count).join(' · '),16);
}
export function interactive(type,i){
  switch(type){
    case 'bus':return result(['2 buses','3 buses','4 buses'],fleet(i+2,24,7),`${i+2} × 24 − 7 = ${(i+2)*24-7} seats taken`);
    case 'lengths':{
      const extra=4+i*2,short=(30-extra)/2;
      return result(['4 cm extra','6 cm extra','8 cm extra'],ribbons(short,extra),`(30 − ${extra}) ÷ 2 = ${short} cm`);
    }
    case 'posts':return result(['6 metres','10 metres','14 metres'],posts(3+i*2,2),`${3+i*2} gaps + 1 = ${4+i*2} posts`);
    case 'pairsOC':return result(['2 colours','3 colours','4 colours'],flags(i+2,3),`${i+2} × 3 = ${(i+2)*3} flags`);
    case 'reverseOC':{
      const y=22+6*i;
      return result(['Output 22','Output 28','Output 34'],machine((y-6)/2,2,6,y),`(${y} − 6) ÷ 2 = ${(y-6)/2}`);
    }
    case 'court':{
      const w=i+2;
      return result(['2 m × 2 m','3 m × 2 m','4 m × 2 m'],
        repeat(40,j=>box(76+j%8*36,32+Math.floor(j/8)*36,34,34,j<16&&j%8>=8-w?gold:mint,2))+
        label(220,22,'8 m')+label(41,128,'5 m')+label(220,234,`Flower bed = ${w*2} m²`,16),
        `8 × 5 − ${w} × 2 = ${40-2*w} m²`);
    }
    case 'bundles':{
      const costs=[24,21];
      return result(['Offer A','Offer B','Compare'],[4,3].map((count,j)=>group(0,14+j*111,1,
        box(12,0,416,101,i===j||i===2?'white':'#e1ebef',12)+label(68,57,`${j?'B':'A'}   $${costs[j]}`,19)+
        repeat(count,k=>box(124+k*74,9,67,82,mint)+
          repeat(3+j,n=>box(130+k*74+n*14,23,10,54,gold,2)+box(130+k*74+n*14,20,10,9,pink,2))))).join(''),
        ['4 packs × $6 = $24','3 packs × $7 = $21','$24 − $21 = $3 saved with B'][i]);
    }
    case 'adjustOC':{
      const change=[2,5,9][i],pos=390-12*change;
      return result(['Add 98','Add 95','Add 91'],path('M40 152H411')+path('M51 144Q210 -76 390 144l-13 -6m13 6l-4 -14',teal,4)+
        path(`M390 158q-${6*change} 75 -${12*change} 0l-1 12m1 -12l10 5`,pink,3)+
        label(51,181,'47')+label(398,132,'147')+label(pos-12,138,147-change,18,pink)+label(219,24,'+100',20,teal)+label(390-6*change,222,'−'+change,18,pink),
        `47 + 100 − ${change} = ${147-change}`);
    }
    case 'shareOC':return result(['132 pencils','156 pencils','180 pencils'],
      repeat(11+i*2,j=>box(57+67*(j%5),18+Math.floor(j/5)*70,58,58,j<10?teal:gold)+label(86+67*(j%5),55,12,20,j<10?'white':ink)),
      `${(11+i*2)*12} ÷ 12 = 10 + ${1+i*2} = ${11+i*2} boxes`);
    case 'orderOC':return result(['2 bags','3 bags','4 bags'],counters(2+i,3,2,4),`${i+2} × (3 + 2) + 4 = ${(i+2)*5+4}`);
    case 'equalBoundary':return result(['5 m × 5 m','6 m × 4 m','7 m × 3 m'],boundary(5+i,5-i),`2 × (${5+i} + ${5-i}) = 20 m`);
    case 'cycleOC':return result(['Position 7','Position 8','Position 9'],block(3,7+i),`Position ${7+i} → ${hues[i]}`);
    default:return null;
  }
}
export function illustration(q,worked){
  const d=q.diagram;
  let drawing;
  switch(d?.type){
    case 'court':{
      const u=Math.min(310/d.w,154/d.h),left=220-d.w*u/2,top=120-d.h*u/2;
      drawing=box(left,top,d.w*u,d.h*u,mint,0)+box(left+(d.w-d.bedW)*u,top,d.bedW*u,d.bedH*u,gold,0)+
        label(220,top-12,d.w+' m')+label(left-28,125,d.h+' m')+
        box(90,211,16,16,gold,2)+label(236,225,`Flower bed: ${d.bedW} m × ${d.bedH} m`,17);
      break;
    }
    case 'buses':drawing=fleet(d.buses,d.seats,d.empty);break;
    case 'shortBar':case 'ribbons':case 'transfer':drawing=ribbons(d.short,d.extra,worked||d.type==='transfer');break;
    case 'posts':case 'loop':if(!worked)return '';drawing=posts(d.spaces,d.gap,d.type==='loop');break;
    case 'flags':if(!worked)return '';drawing=flags(d.colors,d.marks,d.excluded);break;
    case 'machine':drawing=machine(worked?d.x:'?',d.m,d.plus,d.y);break;
    case 'counterBags':drawing=counters(d.bags,d.blue,d.gold,d.loose);break;
    case 'boundary':drawing=boundary(d.h,d.w,!worked);break;
    case 'colors':drawing=block(d.count);break;
    default:return '';
  }
  return `<svg aria-hidden="true" class="np5-model" viewBox="0 0 440 240">${drawing}</svg>`;
}
