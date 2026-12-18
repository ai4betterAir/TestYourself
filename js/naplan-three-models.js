// All three worked lines, answer choices and figures derive from the same
// values. Each cue describes the corresponding line, even on a retry.
const digits=['ones','tens','hundreds','thousands'];
const cash=c=>'$'+(c/100).toFixed(2);
const clock=t=>((Math.floor(t/60)%12)||12)+':'+String(t%60).padStart(2,'0');
const range=(count,f)=>Array.from({length:count},(_,i)=>f(i));
const question=(text,answer,steps,diagram=null,wrong=[])=>({text,answer:String(answer),steps,diagram,wrong});
const bar=(...rows)=>({type:'bar',rows});
const rect=(w,h)=>({type:'floor',w,h});
const timePicture=t=>({type:'clock3',t});

function build(method,n){
  const level=Math.floor(n/18),a=2+n%9,b=2+Math.floor(n/9),c=2+n%5;
  switch(method){
    case 'digit':{
      const v=n<18?125+n*41:1034+n*83,place=n%(n<18?3:4),unit=10**place,d=Math.floor(v/unit)%10;
      return question(`What is the value of the digit in the ${digits[place]} place of ${v}?`,d*unit,
        [`Place ${place+1} from the right`,`${d} in the ${digits[place]} place`,`${d} × ${unit} = ${d*unit}`],
        {type:'places',v,place},[d,d*10,d*100,d*1000,v]);
    }
    case 'compare3':{
      const v=215+13*n+level*721,p=level<2?n%2:n%3,u=10**p;
      const z=Math.floor(v/u)%10,w=v+(z<5?1:-1)*u;
      const options=[v,w,v-2*u,w-2*u],hi=Math.max(...options),lo=hi-u;
      return question('Which number is largest? '+[options[2],w,v,options[3]].join(', '),hi,
        ['Start at the '+digits[String(hi).length-1]+' place',`${digits[p]}: ${z} and ${Math.floor(w/u)%10} in the top two`,`${hi} > ${lo}`],null,options);
    }
    case 'round':case 'estimate':{
      const unit=n<32?10:100,x=unit*(2+n%35)+1+(n*17)%(unit-1),y=unit*(3+n%12)+1+(n*13)%(unit-1);
      const low=x-x%unit,mid=low+unit/2,r=t=>Math.round(t/unit)*unit;
      return method==='round'?question(`Round ${x} to the nearest ${unit}.`,r(x),
        [`${low} to ${low+unit}`,`Halfway = ${mid}`,`${x} → ${r(x)}`],null,[low-unit,low,low+unit,low+2*unit]):
        question(`Round each number to the nearest ${unit}. About how much is ${x} + ${y}?`,r(x)+r(y),
          [`${x} → ${r(x)}`,`${y} → ${r(y)}`,`${r(x)} + ${r(y)} = ${r(x)+r(y)}`],null,[-1,1,2].map(k=>r(x)+r(y)+k*unit));
    }
    case 'jump3':case 'gap3':{
      const step=[2,5,10,3,4,6,7,9,12][(n+level)%9],v=1+n*2;
      return method==='jump3'?question(`Keep adding the same amount. What comes next? ${v}, ${v+step}, ${v+2*step}, □`,v+3*step,
        [`${v+step} − ${v} = ${step}`,`${v+2*step} − ${v+step} = ${step}`,`${v+2*step} + ${step} = ${v+3*step}`]):
        question(`Count back in equal jumps. Fill the gap. ${v+3*step}, ${v+2*step}, □, ${v}`,v+step,
          [`${v+3*step} − ${v+2*step} = ${step}`,`${v} + ${step} = ${v+step}`,`${v+2*step} − ${step} = ${v+step}`]);
    }
    case 'add3':case 'sub3':{
      const plus=method==='add3',s=plus?'+':'−',sign=plus?1:-1;
      const v=178+n*48,w=124+(17*n)%773,h=w-w%100,t=w%100-w%10,u=w%10;
      const x=plus?v:v+w,y=x+sign*h,z=y+sign*t;
      return question(`Calculate ${x} ${s} ${w}.`,z+sign*u,[`${x} ${s} ${h} = ${y}`,`${y} ${s} ${t} = ${z}`,`${z} ${s} ${u} = ${z+sign*u}`]);
    }
    case 'missing3':case 'start3':{
      const x=8+n*3,y=4+n%27,t=x+y;
      return method==='missing3'?question(`${y} + □ = ${t}. What is missing?`,x,
        [`Total ${t}, known part ${y}`,`${t} − ${y} = ${x}`,`${y} + ${x} = ${t}`]):
        question(`□ − ${x} = ${y}. What was the starting number?`,t,
          [`${y} left`,`${y} + ${x} = ${t}`,`${t} − ${x} = ${y}`]);
    }
    case 'rows3':return question('How many chairs are there in all?',a*b,
      [`${a} chairs per row`,`${b} rows`,`${b} × ${a} = ${b*a}`],{type:'seats',w:a,h:b},[a+b,a*(b-1),a*(b+1)]);
    case 'times':return question(`What is ${a} × ${b+9}?`,a*(b+9),
      [`${b+9} = 10 + ${b-1}`,`${a} × 10 = ${a*10}   ·   ${a} × ${b-1} = ${a*(b-1)}`,`${a*10} + ${a*(b-1)} = ${a*(b+9)}`]);
    case 'share3':return question(`Share ${a*b} cards equally among ${a} players. How many cards does each player get?`,b,
      [`${a*b} cards`,`${a} players`,`${a*b} ÷ ${a} = ${b}   ·   ${a} × ${b} = ${a*b}`]);
    case 'remainder':{
      const left=1+Math.floor(n/5)%(c-1),count=b*c+left;
      return question(`Pack ${count} marbles in bags of ${c}. How many marbles are left after filling as many bags as possible?`,left,
        [`${b} full bags`,`${b} × ${c} = ${b*c}`,`${count} − ${b*c} = ${left}`],{type:'bags',groups:b,size:c,left});
    }
    case 'unit':case 'of':{
      const den=[3,4,5,8,6][n%5],num=method==='unit'?1:2+Math.floor(n/5)%(den-2),size=2+Math.floor(n/5);
      const total=den*size;
      return question(`What is ${num}/${den} of ${total} stickers?`,num*size,[`${den} equal groups`,`${total} ÷ ${den} = ${size}`,
        num===1?`1 group = ${size} stickers`:`${num} × ${size} = ${num*size}`],bar([den,num]));
    }
    case 'equiv':{
      const d=[2,3,4,5,6,8][n%6],v=1+Math.floor(n/6)%(d-1),f=2+Math.floor(n/24);
      return question(`Fill the gap. ${v}/${d} = □/${d*f}`,v*f,[`${d*f} ÷ ${d} = ${f}`,`${d} × ${f} = ${d*f}`,`${v} × ${f} = ${v*f}`],bar([d,v],[d*f,v*f]));
    }
    case 'ruler3':{
      const start=1+n%6,len=3+Math.floor(n/6)%10;
      return question('How long is this pencil in centimetres?',len,[`Start = ${start} cm`,`End = ${start+len} cm`,`${start+len} − ${start} = ${len} cm`],{type:'ruler3',start,len},[start+len,len+1,len-1,start]);
    }
    case 'length':{
      const cm=7+n;
      return question(`Join ${a} m of ribbon to ${cm} cm of ribbon. What is the total length in centimetres?`,100*a+cm,
        ['1 m = 100 cm',`${a} × 100 = ${100*a} cm`,`${100*a} + ${cm} = ${100*a+cm} cm`],null,[a+cm,a*10+cm,100*a-cm]);
    }
    case 'grams3':case 'massAdd3':{
      const kg=method==='grams3'?1+n%22:a,g=25*b,base=kg*1000;
      return method==='grams3'?question(`A parcel weighs ${kg} kg. How many grams is that?`,base,
        [`${kg} kg`,'1 kg = 1,000 g',`${kg} × 1,000 = ${base} g`],null,[kg*100,kg*10,base+100]):
        question(`A box weighs ${kg} kg. A book weighs ${g} g. How many grams do they weigh altogether?`,base+g,
          [`${kg} kg = ${base} g`,`${g} g extra`,`${base} + ${g} = ${base+g} g`],{type:'scale3',kg,g},[base-g,kg+g,100*kg+g]);
    }
    case 'jug3':{
      const step=[100,50,25,10,5][Math.floor(n/8)%5],fill=n%8+1;
      return question('How much water is in the jug in millilitres?',step*fill,[`1 step = ${step} mL`,`${fill} steps`,`${fill} × ${step} = ${fill*step} mL`],
        {type:'jug3',step,fill},[0,1,2,3,4,5,6,7,8].map(v=>v*step));
    }
    case 'tell3':case 'finish3':{
      const hour=1+n%12,m=5*((Math.floor(n/12)+n*3)%12),t=hour*60+m;
      const add=[15,30,45,60,20,25][n%6],end=method==='tell3'?t:t+add;
      const wrong=[clock(end+60),clock(end+5),clock(end+15),clock(end-5)];
      return method==='tell3'?question('What time does the clock show?',clock(t),
        [`Hour = ${hour}`,m?`${m/5} × 5 = ${m} minutes`:'At 12 → 0 minutes',clock(t)],timePicture(t),wrong):
        question(`A lesson starts at ${clock(t)} and lasts ${add} minutes. When does it end?`,clock(end),
          [`Start at ${clock(t)}`,m+add>=60?`${60-m} min to ${clock(t+60-m)}, then ${m+add-60} min`:`${m} + ${add} = ${m+add} min`,`Finish at ${clock(end)}`],timePicture(t),wrong);
    }
    case 'coins3':{
      const dollars=1+n%5,coins=[50,20,10,5].slice(0,1+Math.floor(n/5)%4),cents=coins.reduce((s,v)=>s+v,0);
      return question('What is the total value of these coins in cents?',100*dollars+cents,
        [`$${dollars} = ${100*dollars} cents`,coins.join(' + ')+(coins.length>1?' = '+cents:'')+' cents',`${dollars*100} + ${cents} = ${100*dollars+cents} cents`],
        {type:'coins3',dollars,coins},[dollars+cents,dollars*10+cents,dollars*100]);
    }
    case 'money':{
      const qty=2+n%4,price=100+5*Math.floor(n/4),cost=qty*price,paid=cost<=500?500:cost<=1000?1000:2000;
      return question(`You pay ${cash(paid)} for ${qty} notebooks at ${cash(price)} each. How much change do you get?`,cash(paid-cost),
        [`${cash(price)} = ${price} cents`,`${qty} × ${price} = ${cost} cents`,`${paid} − ${cost} = ${paid-cost} cents = ${cash(paid-cost)}`],null,
        [paid-price,cost,paid-cost+10,paid-cost+50,paid-cost+100].map(cash));
    }
    case 'turn3':{
      const angle=n%14===0?90:n%17===0?180:5+(29*n)%170;
      const options=['Less than a quarter turn','A quarter turn','Between a quarter and a half turn','A half turn'];
      const desc=options[angle<90?0:angle===90?1:angle===180?3:2];
      return question(`Which description fits a turn of ${angle}°?`,desc,
        ['Square corner = 90°',`${angle}° ${angle<90?'<':angle>90?'>':'='} 90°`,desc],{type:'turn',angle},options);
    }
    case 'border3':{
      const side=2+n%25;
      return question(`A square playground has sides of ${side} m. What is its perimeter in metres?`,side*4,
        [`One side = ${side} m`,'4 equal sides',`${side} + ${side} + ${side} + ${side} = ${4*side} m`],{type:'fence',w:side,h:side},[2*side,side,side**2]);
    }
    case 'perimeter':{
      const w=a+b;
      return question(`A garden measures ${w} m by ${b} m. How many metres of fencing go all the way around it?`,2*(w+b),
        [`Two sides of ${w} m and two of ${b} m`,`${w} + ${b} = ${w+b}`,`2 × ${w+b} = ${2*(w+b)} m`],{type:'fence',w,h:b},[w+b,w*b,w*2+b]);
    }
    case 'tile3':case 'area':{
      const simple=method==='tile3',w=simple?3+n%8:a+1,h=simple?2+Math.floor(n/8)%4:b;
      return question(simple?'Each tile covers one square unit. What is the area in square units?':
        `A floor has ${h} rows of ${w} tiles. Each tile covers 1 m². What is the area in m²?`,w*h,
        [`${w} tiles in a row`,`${h} rows`,simple?Array(h).fill(w).join(' + ')+` = ${w*h}`:`${w} × ${h} = ${w*h} m²`],rect(w,h),[w+h,2*(w+h),w*(h+1)]);
    }
    case 'layer3':case 'volume':{
      const x=2+n%5,y=2+Math.floor(n/5)%4,z=1+Math.floor(n/20)%4,V=x*y*z;
      const simple=method==='layer3';
      return question(simple?`This stack has ${x*y} cubes in each layer. How many cubes are there altogether?`:
        `A box measures ${x} cm by ${y} cm by ${z} cm. What is its volume in cm³?`,V,
        [`${x} × ${y} = ${x*y} ${simple?'cubes':'cm²'}`,`${z} layer${z===1?'':'s'}`,`${x*y} × ${z} = ${V} ${simple?'cubes':'cm³'}`],
        {type:'stack3',x,y,z},[x*y,x*y+z,x+y+z]);
    }
    case 'graph':{
      const key=[1,2,5,10,3][Math.floor(n/12)%5],count=n%4+2,d=1+Math.floor(n/4)%3;
      return question(`Each square stands for ${key} book${key===1?'':'s'}. How many more books did Class A read than Class B?`,key*d,
        [`1 square = ${key}`,`${count+d} − ${count} = ${d}`,`${d} × ${key} = ${key*d}`],{type:'graph',rows:[count+d,count]},[d,(count+d)*key,count*key]);
    }
    case 'fair3':case 'mean':{
      const v=4+n%23,g=1+Math.floor(n/23),fair=method==='fair3';
      const scores=fair?[v-g,v-1,v+g+1]:[v-g,v+g,v+2,v-2],s=scores.length*v;
      return question(fair?`Three groups have ${scores[0]}, ${scores[1]} and ${scores[2]} counters. If they share equally, how many will each group have?`:
        `What is the mean of these scores? ${scores.join(', ')}`,v,[scores.join(' + ')+` = ${s}`,fair?`${s} ÷ 3 = ${v}`:'4 scores',fair?`3 × ${v} = ${s}`:`${s} ÷ 4 = ${v}`]);
    }
    case 'likely3':{
      const answers=['Blue is more likely','Gold is more likely','Both are equally likely','Neither can be picked'];
      const gold=n%7===0?a:b;
      const answer=answers[a>gold?0:a<gold?1:2];
      return question(`There are ${a} blue and ${gold} gold counters. Pick one without looking. Which statement is true?`,answer,
        [`${a} blue`,`${a} ${a>gold?'>':a<gold?'<':'='} ${gold}`,answer],{type:'counters3',blue:a,gold},answers);
    }
    case 'story3':{
      const used=1+(7*n)%(a*b-1);
      return question(`There are ${a} packs of ${b} stickers. You use ${used}. How many stickers are left?`,a*b-used,
        [`${a} packs of ${b}`,`${a} × ${b} = ${a*b}`,`${a*b} − ${used} = ${a*b-used}`],null,[a*b,a*b+used,used]);
    }
    case 'trip3':{
      const seats=4+n%6,left=b%seats,total=seats*b+left,vans=b+Number(left>0);
      return question(`There are ${total} children. Each van has ${seats} passenger seats. What is the fewest vans they need?`,vans,
        [`${b} × ${seats} = ${seats*b}`,`${total} − ${seats*b} = ${left}`,left?`${b} + 1 = ${vans} vans`:`${b} vans, no extra van`]);
    }
    default:return null;
  }
}
export function make(id,method,n,shuffle){
  const q=build(method,n);
  if(!q)return null;
  const {text,answer,steps,diagram,wrong}=q;
  const pool=new Set(wrong.map(String));
  pool.delete(answer);
  if(pool.size<3&&Number.isFinite(Number(answer))){
    for(const step of [1,-1,2,-2,3])if(+answer+step>=0)pool.add(String(+answer+step));
  }
  const choices=shuffle([answer,...shuffle([...pool]).slice(0,3)]);
  return {id,method,n,text,answer,steps,diagram,choices};
}


// All figures share one 440 × 240 view. Scale the individual objects,
// keeping number labels readable on a narrow screen.
const ink='#10385a',blue='#226bbc',mint='#bef1df',teal='#007d70',gold='#ffbf40',cream='#fff0bd';
const repeat=(n,f)=>range(n,f).join('');
const path=(d,fill='none',stroke=ink,w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const box=(x,y,w,h,fill,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const label=(x,y,t,size=18,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-weight="800" font-size="${size}">${t}</text>`;
function array(w,h,chairs){
  const u=Math.min(68,390/w,210/h);
  return repeat(h,j=>repeat(w,i=>{
    const x=220+(i-w/2)*u,y=120+(j-h/2)*u;
    if(!chairs)return box(x+1,y+1,u-2,u-2,j===0?gold:(i+j)%2?teal:'#3aa994',2);
    return `<g transform="translate(${x} ${y}) scale(${u/50})">`+
      path('M12 29v15M38 29v15','none',ink,4)+box(7,4,36,29,j%2?blue:teal,8)+
      box(4,26,42,11,j%2?'#79c0fc':mint,5)+'</g>';
  }));
}
function fence(w,h){
  const u=Math.min(325/w,155/h),W=u*w,H=u*h,x=220-W/2,y=120-H/2;
  return box(x,y,W,H,mint)+path(`M${x} ${y}h${W}v${H}h-${W}Z`,'none',teal,7)+
    repeat(2,j=>repeat(2,i=>dot(x+W*i,y+H*j,7,ink)))+
    repeat(2,j=>label(220,y-13+j*(H+45),w+' m',19)+label(x-31+j*(W+62),126,h+' m',18));
}
function stack(x,y,z){
  const u=Math.min(365/(x+.55*y),191/(z+.38*y)),ox=220-u*(x+.55*y)/2,oy=120+u*(z+.38*y)/2;
  const p=(i,j,k)=>[ox+u*(i+.55*j),oy-u*(k+.38*j)];
  const face=(a,b,c,d,color)=>path(`M${a}L${b}L${c}L${d}Z`,color,ink,1.6);
  return repeat(z,k=>repeat(x,i=>face(p(i,0,k),p(i+1,0,k),p(i+1,0,k+1),p(i,0,k+1),k%2?'#8edcd4':'#bdf0e3'))+
    repeat(y,j=>face(p(x,j,k),p(x,j+1,k),p(x,j+1,k+1),p(x,j,k+1),k%2?'#237fb3':'#59a9dd')))+
    repeat(x,i=>repeat(y,j=>face(p(i,j,z),p(i+1,j,z),p(i+1,j+1,z),p(i,j+1,z),cream)));
}
function scales(left,right){
  return path('M172 216L220 65L268 216Z',teal,teal)+box(140,208,160,15,ink)+
    path('M95 77H345','none',ink,7)+dot(220,77,13,gold)+
    [left,right].map((v,j)=>{
      const x=95+250*j;
      return path(`M${x-69} 172L${x} 77L${x+69} 172`,'none',ink,2)+
        path(`M${x-77} 172h154q-9 24-77 24t-77-24`,blue,ink)+
        box(x-63,123,126,48,j?cream:gold,7)+label(x,153,v,17);
    }).join('');
}
function pencil(x,y,len){
  return box(x,y,len-15,17,gold,2)+box(x,y,11,17,'#f77973',2)+box(x+11,y,7,17,'#8399a9',1)+
    path(`M${x+len-15} ${y}l15 8.5l-15 8.5Z`,'#fdcf95',ink,1)+path(`M${x+len-5} ${y+6}l5 2.5l-5 2.5Z`,ink,ink,1);
}
function faceTime(t){
  const end=(v,r)=>[220+r*Math.sin(v*2*Math.PI),120-r*Math.cos(v*2*Math.PI)];
  return dot(220,120,118,ink)+dot(220,120,111,'white')+
    repeat(60,j=>path(`M${end(j/60,108)}L${end(j/60,j%5?104:99)}`,'none',j%5?'#a6bbcc':ink,j%5?1:3))+
    repeat(12,j=>{const [x,y]=end(j/12,83);return label(x,y+7,j||12,21)})+
    path(`M220 120L${end(t/720,49)}`,'none',ink,10)+path(`M220 120L${end(t/60,75)}`,'none',teal,6)+dot(220,120,7,gold);
}
export function illustration(q,worked){
  const d=q.diagram;
  if(!d)return '';
  let drawing,title;
  switch(d.type){
    case 'places':{
      const values=String(d.v).split(''),u=420/values.length;
      drawing=values.map((v,i)=>{
        const j=values.length-1-i,x=10+i*u;
        return box(x+1,50,u-3,140,j===d.place?cream:'white',10)+label(x+u/2,88,digits[j],16)+label(x+u/2,158,v,50,j===d.place?teal:ink);
      }).join('');
      title=`${d.v}, with the ${digits[d.place]} column marked`;break;
    }
    case 'seats':case 'floor':
      drawing=array(d.w,d.h,d.type==='seats');title=`${d.h} rows of ${d.w} ${d.type==='seats'?'chairs':'squares'}`;break;
    case 'fence':drawing=fence(d.w,d.h);title=`Garden with sides ${d.w} m and ${d.h} m`;break;
    case 'stack3':drawing=stack(d.x,d.y,d.z);title=`${d.z} layers, each ${d.x} cubes by ${d.y} cubes`;break;
    case 'ruler3':{
      const step=390/Math.max(12,d.start+d.len+1),mark=i=>25+i*step;
      drawing=pencil(mark(d.start),81,step*d.len)+box(12,100,416,64,'#ffde8c')+
        repeat(Math.max(12,d.start+d.len+1)+1,i=>path(`M${mark(i)} 100v21`)+label(mark(i),147,i,16))+label(397,188,'cm');
      title=`Pencil from ${d.start} to ${d.start+d.len} cm`;break;
    }
    case 'scale3':drawing=scales('?',d.kg+' kg + '+d.g+' g');title=`${d.kg} kg and ${d.g} g on the balance`;break;
    case 'jug3':
      drawing=box(124,18,175,200,'white',0)+box(124,218-d.fill*24,175,d.fill*24,'#79d6fe',0)+
        path('M124 17V218H299V17M299 55H334Q381 84 334 176H299','none',ink,4)+
        repeat(9,j=>path(`M124 ${218-24*j}h${j%2?16:29}`)+
          (j%2?'':label(76,224-24*j,`${d.step*j} mL`,16)));
      title=`Water at mark ${d.fill} above zero. Every two marks represent ${d.step*2} millilitres.`;break;
    case 'clock3':
      drawing=faceTime(d.t);
      title=`Short hand at or just past ${Math.floor(d.t/60)}, long hand at ${d.t%60/5||12}.`;break;
    case 'coins3':
      drawing=[Array(d.dollars).fill('$1'),d.coins.map(v=>v+'c')].map((coins,j)=>coins.map((v,i)=>{
        const x=220+(i-(coins.length-1)/2)*80,y=72+96*j;
        return dot(x,y,38,j?'#7f9bb7':'#d0821c')+dot(x,y,34,j?'#e1edf9':gold)+label(x,y+8,v,22);
      }).join('')).join('');
      title=`${d.dollars} one-dollar coins, plus ${d.coins.join(', ')} cents in coins`;break;
    case 'counters3':
      drawing=[d.blue,d.gold].map((n,j)=>repeat(n,i=>dot(220+(i-(n-1)/2)*35,81+78*j,16,j?gold:blue))).join('');
      title=`${d.blue} blue counters and ${d.gold} gold counters`;break;
    default:return '';
  }
  return `<svg class="np5-model" viewBox="0 0 440 240" role="img" aria-label="${title}">${drawing}</svg>`;
}
export function interactive(scene,i){
  const result=(choices,drawing,equation)=>({choices,drawing,equation,viewBox:'0 0 440 240',description:equation});
  switch(scene){
    case 'take':{
      const count=[14,10,8][i];
      const drawing=repeat(14,j=>{
        const x=34+j%2*205,y=12+Math.floor(j/2)*33;
        return pencil(x,y,166)+(j<count?'':path(`M${x+69} ${y-4}l28 25m0 -25l-28 25`,'none','#a52e43',5));
      });
      return result(['Start','Take 4','Take 2 more'],drawing,['14 pencils','14 − 4 = 10','10 − 2 = 8    ·    14 − 6 = 8'][i]);
    }
    case 'seats':return result(['2 rows','3 rows','4 rows'],array(5,2+i,true),`${i+2} × 5 = ${(2+i)*5} chairs`);
    case 'mat':return result(['2 rows','3 rows','4 rows'],array(5,2+i,false),`${i+2} × 5 = ${(2+i)*5} square units`);
    case 'fence':return result(['4 m long','6 m long','8 m long'],fence(4+i*2,3),`${4+i*2} + 3 + ${4+i*2} + 3 = ${14+i*4} m`);
    case 'balance3':{
      const w=250*(i+1);
      return result(['250 g extra','500 g extra','750 g extra'],scales('Parcel',`1 kg + ${w} g`),`1,000 + ${w} = ${1000+w} g`);
    }
    case 'steps3':{
      const step=[2,5,10][i],x=j=>40+90*j;
      const drawing=path('M34 145H406')+repeat(5,j=>
        (j?path(`M${x(j)-90} 135q45 -110 90 0l-12 -6m12 6l2 -13`,'none',teal,4)+label(x(j)-45,66,'+'+step,20,teal):'')+
        dot(x(j),145,8,j===4?gold:ink)+label(x(j),183,10+step*j,23));
      return result(['Twos','Fives','Tens'],drawing,`${10+step*3} + ${step} = ${10+step*4}`);
    }
    default:return null;
  }
}
