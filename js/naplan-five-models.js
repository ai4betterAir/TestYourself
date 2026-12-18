// Additional Year 5 models. All diagrams use the same quantities as the
// question and the three lines of working.
const shapes=['','','','triangle','quadrilateral','pentagon','hexagon','heptagon','octagon','nonagon','decagon'];
const types=['Acute','Right','Obtuse','Straight'];
const kind=a=>types[a<90?0:a===90?1:a<180?2:3];
const pair=(x,y)=>'('+x+', '+y+')';
const display=(text,answer,steps,diagram,options)=>({text,answer:String(answer),steps,diagram,options});

function build(method,n){
  const a=12+n,b=11+(7*n)%76,t=b-b%10,u=b%10;
  const x=1+n%9,y=1+Math.floor(n/9)%10;
  switch(method){
    case 'plusCols':case 'minusCols':{
      const add=method==='plusCols',first=add?a:a+b,s=add?'+':'−',v=add?a+t:first-t,z=add?a+b:a;
      return display(`Calculate ${first} ${s} ${b}.`,z,
        [`${b} = ${t} + ${u}`,`${first} ${s} ${t} = ${v}`,`${v} ${s} ${u} = ${z}`]);
    }
    case 'remainder':{
      const size=4+n%7,groups=2+Math.floor(n/7),left=1+(n*3)%(size-1),count=groups*size+left;
      return display(`There are ${count} marbles. Each full bag holds ${size}. How many marbles are left after filling as many bags as possible?`,left,
        [`${count} ÷ ${size} → ${groups} full bags`,`${groups} × ${size} = ${count-left}`,`${count} − ${count-left} = ${left} left`],
        {type:'bags',groups,size,left},Array.from({length:size},(_,j)=>j));
    }
    case 'quotient':{
      const divisor=11+n%15,groups=3+Math.floor(n/3),count=divisor*groups;
      return display(`Pack ${count} cards into sets of ${divisor}. How many complete sets can you make?`,groups,
        [`${count} ÷ ${divisor}`,`${divisor} × ? = ${count}`,`${divisor} × ${groups} = ${count}`]);
    }
    case 'polygon':case 'edges':{
      const sides=3+n%8,tiles=2+Math.floor(n/8);
      const diagram={type:'tile',sides,turn:n*17%80};
      if(method==='polygon'){
        const part=tiles%2?'sides':'vertices';
        return display(`How many ${part} does this polygon have?`,sides,
          ['Start at the gold corner',sides+' straight sides',sides+' vertices'],diagram);
      }
      return display(`A pattern uses ${tiles} separate tiles like this one. How many sides do all the tiles have in total?`,tiles*sides,
        [shapes[sides]+' → '+sides+' sides',tiles+' tiles',`${tiles} × ${sides} = ${tiles*sides}`],diagram);
    }
    case 'classify':{
      const angle=n%14===0?90:n%17===0?180:5+(29*n)%170;
      const compare=angle<90?' < 90°':angle===90?' = 90°':angle===180?' = 180°':' > 90° and < 180°';
      return display(`What type of angle is ${angle}°?`,kind(angle),
        [angle+'°',angle+'°'+compare,kind(angle)+' angle'],{type:'turn',angle},types);
    }
    case 'straight':{
      const given=22+(n*13)%137,other=180-given;
      return display(`Two angles make a straight line. One measures ${given}°. How many degrees is the other angle?`,other,
        ['Half turn = 180°',`180° − ${given}° = ${other}°`,`${given}° + ${other}° = 180°`],{type:'turn',angle:given,line:true});
    }
    case 'median':{
      const scores=[a-7,a-2,a,a+3,a+6+x];
      return display(`What is the median of the scores ${[2,0,4,3,1].map(i=>scores[i]).join(', ')}?`,a,
        [scores.join(', '),'(5 + 1) ÷ 2 = 3','3rd score = '+a],null,scores);
    }
    case 'hundredths':{
      const value=n+10,d=value%10,h=(value-d)/10;
      return display(`How many hundredths make ${(value/100).toFixed(2)}?`,value,
        [h+' tenths',`${h} × 10 = ${10*h} hundredths`,`${10*h} + ${d} = ${value}`]);
    }
    case 'litres':{
      const ml=50*y,ans=x*1000+ml;
      return display(`A container holds ${x} L and another ${ml} mL. What is the combined volume in millilitres?`,ans,
        ['1 L = 1,000 mL',`${x} × 1,000 = ${x*1000} mL`,`${x*1000} + ${ml} = ${ans} mL`],null,[x*100+ml,x+ml,1000*x-ml,ans+1000]);
    }
    case 'readPoint':case 'slide':{
      const shift=method==='slide'?2+n%4:0,end=x+shift;
      return display(shift?`Point P slides ${shift} units to the right. Where does it finish?`:'What are the coordinates of point P?',
        pair(end,y),shift?[pair(x,y),`${x} + ${shift} = ${end}`,pair(end,y)]:['Start at (0, 0)','Across → '+x,'Up '+y+' → '+pair(x,y)],
        {type:'lattice',x,y,shift},[pair(end+1,y),pair(end,y-1),pair(end-1,y)]);
    }
    case 'simpleRule':{
      const m=2+n%5,k=2+n%7,ans=a*m+k;
      return display(`A rule multiplies the input by ${m}, then adds ${k}. What is the output when the input is ${a}?`,ans,
        ['Input = '+a,`${a} × ${m} = ${a*m}`,`${a*m} + ${k} = ${ans}`]);
    }
    default:return null;
  }
}
export function questionFor(id,method,n,shuffle){
  const result=build(method,n);
  if(!result)return null;
  const {text,answer,steps,diagram,options}=result;
  const values=options||[1,-1,2,-2,3].map(v=>Number(answer)+v).filter(v=>v>=0);
  const wrong=shuffle([...new Set(values.map(String))].filter(v=>v!==answer)).slice(0,3);
  return {id,method,n,text,answer,diagram,steps,choices:shuffle([answer,...wrong])};
}

const navy='#103759',teal='#007d70',mint='#9be5d4',blue='#2274c6',gold='#ffc655';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const label=(x,y,t,size=18,color=navy)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="800">${t}</text>`;
const dot=(x,y,c,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.5"/>`;
const line=(d,c=navy,w=3,fill='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
const box=(x,y,w,h,c,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const polar=(x,y,r,a)=>[x+r*Math.cos(a*Math.PI/180),y-r*Math.sin(a*Math.PI/180)];

function tile(n,turn=0,numbered=false){
  const pt=j=>polar(220,119,87,90+turn-360*j/n);
  return line('M'+Array.from({length:n},(_,j)=>pt(j)).join('L')+'Z',teal,4,mint)+
    repeat(n,j=>dot(...pt(j),j?teal:gold,8)+(numbered?label(...polar(220,125,108,90+turn-360*j/n),j+1,16):''));
}
function turn(a,straight){
  return line(`M220 180H360A140 140 0 0 0 ${polar(220,180,140,a)}Z`,teal,2,mint)+
    line(`M${straight?30:220} 180H410M220 180L${polar(220,180,165,a)}`,navy,5)+
    dot(220,180,gold)+label(220,221,a+'°',24)+(straight?label(...polar(220,180,112,(180+a)/2),'?',22):'');
}
function lattice(x,y,shift,worked){
  const width=Math.max(10,x+shift+1),unit=19,left=220-width*unit/2;
  return repeat(width+1,j=>line(`M${left+j*unit} 16V206`,'#b6d5e6',1)+label(left+j*unit,224,j,13))+
    repeat(11,j=>line(`M${left} ${206-j*unit}h${width*unit}`,'#b6d5e6',1)+label(left-16,211-j*unit,j,13))+
    line(`M${left} 16V206h${width*unit}`,navy,2)+label(left+width*unit+15,211,'x',14)+label(left-35,21,'y',13)+
    (worked?line(`M${left} 206h${unit*x}v${-unit*y}h${unit*shift}`,teal,4)+dot(left+unit*(x+shift),206-unit*y,gold,8):'')+
    dot(left+x*unit,206-y*unit,blue,6)+label(left+x*unit+11,199-y*unit,'P',14);
}
function bags(groups,size,left){
  const total=groups*size+left,cols=Math.min(4,groups),w=400/cols,h=160/Math.ceil(groups/cols);
  return repeat(groups,j=>{
    const x=20+j%cols*w,y=14+Math.floor(j/cols)*h;
    return box(x+2,y+2,w-4,h-4,'#ccede7',8)+repeat(size,z=>
      dot(x+w*.5+(z%5-2)*Math.min(17,w/6),y+h*(z<5?.31:.7),teal,Math.min(7,h*.17)));
  })+repeat(left,j=>dot(220+(j-(left-1)/2)*24,194,gold,10))+label(220,230,total+' marbles in all',16);
}
export function illustration(q,worked){
  const d=q.diagram;
  if(!d)return '';
  let drawing,description;
  switch(d.type){
    case 'tile':drawing=tile(d.sides,d.turn,worked);description=d.sides+' straight sides joined in a closed outline';break;
    case 'turn':drawing=turn(d.angle,d.line);description=d.angle+' degrees'+(d.line?' beside an unknown angle on a line':'');break;
    case 'lattice':drawing=lattice(d.x,d.y,d.shift,worked);description=`Point P is ${d.x} across and ${d.y} up.`;break;
    case 'bags':if(!worked)return '';drawing=bags(d.groups,d.size,d.left);description=d.groups+' groups with '+d.left+' left';break;
    default:return '';
  }
  return `<svg class="np5-model" viewBox="0 0 440 240" role="img" aria-label="${description}">${drawing}</svg>`;
}

// These models also supply the diagrams for the guided questions.
export function interactive(type,i){
  const result=(choices,drawing,equation)=>({choices,drawing,equation,description:equation,viewBox:'0 0 440 240'});
  if(type==='polygon'){
    const n=[3,5,6][i];
    return result(['Triangle','Pentagon','Hexagon'],tile(n,0,true),`${n} straight sides · ${n} corners`);
  }
  if(type==='sumDots'){
    const count=[8,10,13][i];
    return result(['Start','Make ten','Add the rest'],repeat(10,j=>box(75+j%5*58,18+Math.floor(j/5)*58,55,55,'white')+
      (j<count?dot(102+j%5*58,45+Math.floor(j/5)*58,j<8?blue:gold,21):''))+
      repeat(5,j=>dot(104+j*58,183,j<Math.min(2,count-8)?'#cfdfeb':gold,21))+
      (i===2?label(220,224,'10 and 3 more'):''),
      ['8 + 5 = ?','8 + 2 = 10   ·   3 left to add','10 + 3 = 13   ·   13 − 5 = 8'][i]);
  }
  if(type==='shareDots')return result(['12 marbles','13 marbles','14 marbles'],bags(3,4,i),`${12+i} ÷ 4 = 3${i?' remainder '+i:' full bags'}`);
  if(type==='scores'){
    const scores=[2,4,5,6,8+i*5];
    return result(['Top score 8','Top score 13','Top score 18'],scores.map((s,j)=>
      box(36+j*77,190-s*9,60,s*9,j===2?gold:teal)+label(66+j*77,181-s*9,s)+label(66+j*77,214,j===2?'Middle':j+1,15)).join(''),
      `Median = 5   ·   Mean = ${25+i*5} ÷ 5 = ${5+i}`);
  }
  if(type==='litres')return result(['¼ litre','½ litre','¾ litre'],box(101,25,196,184,'white',0)+box(101,209-46*(i+1),196,46*(i+1),'#77cef8',0)+
    line('M101 25V209H297V25M297 60H340Q392 91 340 161H297',navy,4)+
    repeat(5,j=>line(`M101 ${209-46*j}h30`,navy,3)+label(58,215-46*j,j*250+' mL',16)),
    `${i+1} × 250 mL = ${(i+1)*250} mL`);
  if(type==='portions')return result(['One quarter','Two quarters','Three quarters'],repeat(4,j=>
    box(34+j*94,28,87,178,'white',12)+repeat(3,k=>dot(77+j*94,62+k*55,j<=i?teal:'#d8e6ee',22))),
    `${i+1}/4 of 12 = ${i+1} × 3 = ${3*(i+1)}`);
  if(type==='decimalGrid'){
    const v=[24,47,63][i];
    return result(['0.24','0.47','0.63'],repeat(100,j=>box(110+j%10*22,10+Math.floor(j/10)*22,21,21,j<v?teal:'#c9deee',3)),
      `${Math.floor(v/10)} tenths + ${v%10} hundredths = ${v/100}`);
  }
  return null;
}
