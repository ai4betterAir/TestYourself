// The drawing, spoken context and answer stay together when the child changes a model.
import {figure,label,range} from './explore-figures.js';
const ink='#123b60',blue='#2585be',teal='#006b61',mint='#7ce2c3',gold='#ffcb63',rust='#994415';
const box=(x,y,w,h,fill,stroke=ink,r=7)=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const stroke=(d,color=ink,w=3,fill='none')=>
  `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle=(x,y,r,fill,color=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="2"/>`;
const pop=(j,body)=>`<g class="tile" style="--delay:${j*30}ms">${body}</g>`;
const model=(choices,drawing,equation,description=equation)=>({drawing,choices,equation,description,viewBox:'0 0 440 240'});
const fmt=n=>n.toLocaleString('en-AU');

function digits(i){
  const places=['Ones','Tens','Hundreds','Thousands'],ds=[2,0,7];
  ds.splice(3-i,0,5);
  const value=10**i,number=fmt(Number(ds.join('')));
  const drawing=label(220,36,number,30)+range(4,j=>{
    const x=58+j*108,on=j===3-i;
    return box(x-51,53,102,118,on?gold:'white',on?rust:'#b6d7e9')+
      label(x,82,places[3-j],17)+label(x,147,ds[j],50,on?rust:ink);
  })+label(220,212,'5 groups of '+fmt(value),22,teal);
  return model(places,drawing,'5 × '+fmt(value)+' = '+fmt(5*value),
    'In '+number+', the 5 is worth '+fmt(5*value)+'.');
}

function counters(i){
  const moved=i===1||i===2,removed=i===3;
  const dot=(x,y,c)=>circle(x,y,16,c,c===gold?rust:ink)+circle(x-5,y-5,3,'white','white');
  const grid=range(10,j=>{
    const x=113+j%5*53,y=55+53*Math.floor(j/5);
    return box(x-26,y-26,52,52,'white','#5383a1',1)+(j<8?dot(x,y,blue):moved?pop(j-8,dot(x,y,gold)):'');
  });
  const left=removed?0:moved?3:5;
  const drawing=grid+range(left,j=>dot(220+(j-(left-1)/2)*48,170,gold))+
    label(220,222,['Fill the two empty spaces.','10 in the frame, 3 outside','Count on from 10.','The 5 gold counters are gone.'][i],19,teal);
  return model(['Start','Make 10','Count on','Take away 5'],drawing,
    ['8 blue + 5 gold = ?','8 + 2 = 10 · 5 − 2 = 3','10 + 3 = 13','13 − 5 = 8'][i]);
}

function pencils(i){
  const count=[14,10,8][i];
  const drawing=range(14,j=>{
    const x=24+40*(j%10),y=j<10?9:126;
    return box(x,y,22,72,j>=count?'#e2e9ec':j<10?mint:gold,ink,3)+
      box(x,y,22,12,'#ffa3a1',ink,3)+stroke(`M${x} ${y+72}l11 21 11 -21Z`,ink,2,'#f7db9b')+
      (j>=count?pop(13-j,stroke(`M${x-4} ${y+24}l30 39m0 -39l-30 39`,'#ad3029',5)):'');
  })+label(311,170,count+' left',27,teal)+label(311,203,(14-count)+' crossed out',17);
  return model(['Start with 14','Take 4','Take 2 more'],drawing,
    ['14 − 6 = ?','14 − 4 = 10','10 − 2 = 8 · 14 − 6 = 8'][i]);
}

function seats(i){
  const n=2+i;
  const drawing=range(n,row=>pop(row,range(5,col=>{
    const x=73+63*col,y=7+39*row;
    return box(x,y,42,27,row===n-1?gold:mint)+stroke(`M${x+6} ${y+19}h30m-29 9v5m28 -5v5`);
  })+label(409,30+39*row,5*(row+1),17,teal)))+label(220,229,Array(n).fill('5').join(' + '),20);
  return model(['2 rows','3 rows','4 rows','5 rows'],drawing,n+' × 5 = '+5*n+' chairs');
}

function bags(i){
  const n=10+i,full=Math.floor(n/4),left=n%4;
  const marble=(x,y)=>circle(x,y,15,blue)+circle(x-5,y-5,4,'white','white');
  const drawing=label(220,25,'4 marbles per bag',20)+range(full,j=>{
    const x=12+110*j;
    return pop(j,stroke(`M${x+24} 65l-8 -22h66l-8 22q53 110 -25 110t-25 -110Z`,teal,2,'#c8f6e8')+
      stroke(`M${x+20} 65h58`,rust,5)+range(4,k=>marble(x+30+38*(k%2),101+37*Math.floor(k/2))));
  })+range(left,j=>marble(61+full*110,80+39*j))+label(220,217,full+' full bags · '+left+' loose',21,teal);
  return model([10,11,12,13].map(x=>x+' marbles'),drawing,
    n+' = '+full+' × 4 + '+left+' · '+Math.ceil(n/4)+' bags to hold them all');
}

function floor(i){
  const w=[4,4,5,5][i],h=[2,3,3,4][i],s=45,x=220-w*s/2,y=119-h*s/2;
  return model(['4 × 2','4 × 3','5 × 3','5 × 4'],
    range(w*h,j=>pop(j,box(x+j%w*s,y+Math.floor(j/w)*s,s-1,s-1,j<w?gold:mint,teal,2)+
      label(x+j%w*s+22,y+Math.floor(j/w)*s+29,j+1,17)))+
      label(x-51,126,h+' rows',18)+label(220,y+h*s+24,w+' tiles across',18),
    h+' rows × '+w+' tiles = '+h*w+' square units');
}

function angle(i){
  const a=[45,60,90,120,150][i],rad=a*Math.PI/180;
  const at=(r,k=1)=>[220+r*Math.cos(rad*k),192-r*Math.sin(rad*k)];
  const draw=stroke('M220 15V192H403','#6b859e',2)+stroke('M220 167h25v25','#6b859e',2)+
    stroke('M220 192h109A109 109 0 0 0 '+at(109).join(' ')+'Z',teal,2,'#9be0c0aa')+
    stroke('M395 192H220L'+at(178).join(' '),ink,6)+circle(220,192,7,gold)+
    label(...at(75,.5),a+'°',20)+label(220,228,'A square corner is 90°.',18);
  return model(['45°','60°','90°','120°','150°'],draw,
    a===90?'90° = a right angle':a<90?a+'° < 90° · acute angle':a+'° > 90° · obtuse angle');
}

function vans(i){
  const people=9+i,v=Math.ceil(people/5);
  const draw=range(v,j=>{
    const x=65,y=14+j*70;
    return pop(j,box(x,y,257,51,'white',ink,12)+box(x+263,y+12,42,39,mint,ink,8)+
      circle(x+36,y+53,9,ink)+circle(x+267,y+53,9,ink)+range(5,k=>{
        const used=j*5+k<people;
        return box(x+8+49*k,y+7,43,37,used?gold:'#eef4f8',used?rust:'#9db8c6')+
          label(x+29+49*k,y+32,used?j*5+k+1:'–',17);
      }));
  });
  return model([9,10,11,12].map(x=>x+' people'),draw,
    people+' people · '+v+' vans · '+(5*v-people)+' empty '+(5*v-people===1?'seat':'seats'));
}

export function interactive(scene,i){
  if(scene==='disc'){
    const f=figure('sel_fraction_sense','disc',i);
    f.equation=f.description=['1 of 2 slices = ½','2 of 4 slices = ½','4 of 8 slices = ½'][i];
    return f;
  }
  if(scene==='clock'){
    const f=figure('elapsed','clock',i);
    f.choices=['End at 10:00','End at 10:15','End at 10:30'];
    f.equation=f.description='9:45 to '+['10:00','10:15','10:30'][i]+' · '+['15 minutes','15 + 15 = 30 minutes','15 + 30 = 45 minutes'][i];
    return f;
  }
  if(scene==='bars')return figure('graphs',scene,i);
  return {digits,sumDots:counters,take:pencils,seats,shareDots:bags,mat:floor,angle,packs:vans}[scene]?.(i);
}
