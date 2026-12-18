// Each topic has a diagram, a short set of worked rules, and an independent
// "Your turn" question made by the Year 4 lesson generator.
import {show as showSheet} from './year6-explore.js?v=3';
import {label,range} from './explore-figures.js';
import * as year4 from './year4-explore-content.js';
import * as basics from './naplan-three-content.js';
import * as middle from './naplan-five-content.js';

export const plans={
  '0':['digits4','value4 compare4 round4','rRound'],
  add:['add4','join4 joinParts4 joinNear4','rAddNear'],
  subtract:['sub4','take4 gap4 takeNear4','rSubNear'],
  multiply:['sel_multiplication','rows3 times split4','rSplit'],
  divide:['divide4','quotient share4 remainder pack','rRem'],
  factors:['factors','pairs4 multiple4 meet4','rMeet'],
  '2':['fractions','part equal4 sum frac4','rOf'],
  decimals:['decimals','hundredths dec4 calc4','rDecAdd'],
  '3':['garden4','border4 area4 length grams3','rArea'],
  '4':['geometry','readPoint classify straight triangle','rStraight'],
  '5':['shop4','clock time4 coins3 money','rChange'],
  '6':['graphs','scale4 graph likely3 chance','rChance'],
  '7':['pencils4','story3 packs4 table','rPacks']
};

// Only carry over the matching recordings. The source banks and cards are
// shared modules, so leave their original cue indices untouched.
const bank=[...year4.bank],strategies={...year4.strategies};
for(const source of [basics,middle]){
  for(const [,methods] of Object.values(plans)){
    for(const key of methods.split(' ')){
      const rule=source.strategies[key];
      if(!rule)continue;
      const [words,index,start,length]=rule.example;
      const file=source.bank[index];
      if(!bank.includes(file))bank.push(file);
      strategies[key]={...rule,example:[words,bank.indexOf(file),start,length]};
    }
  }
}
export const content={bank,strategies,introductions:year4.introductions};

const teal='#006b60',navy='#14395a',gold='#924512',mint='#63ddbf',yellow='#ffca64';
const fmt=n=>n.toLocaleString('en-AU');
const box=(x,y,w,h,fill,stroke='none',r=6)=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" rx="${r}"/>`;
const path=(d,stroke,width=2,fill='none')=>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
const scene=(choices,drawing,equation,description=equation)=>({drawing,equation,choices,description,viewBox:'0 0 440 240'});
const animated=(delay,drawing)=>`<g class="tile" style="--delay:${delay}ms">${drawing}</g>`;

function digits(i){
  const numbers=[3,8,2,7],places=['Ones','Tens','Hundreds','Thousands','Ten thousands'];
  numbers.splice(4-i,0,4);
  const count=fmt(Number(numbers.join('')));
  const drawing=label(220,36,count+' visitors',25)+range(5,j=>{
    const active=j===4-i,x=52+j*84;
    return box(x-40,57,80,112,active?yellow:'white',active?gold:'#bdd6e6',10)+
      label(x,87,fmt(10**(4-j)),17)+label(x,145,numbers[j],42,active?gold:navy);
  })+label(220,213,places[i],23,teal);
  return scene(places,drawing,`4 × ${fmt(10**i)} = ${fmt(4*10**i)}`,
    `${count} visitors. The 4 is worth ${fmt(4*10**i)}.`);
}

function stickers(i,add){
  const [tens,ones]=add?[[4,8],[6,15],[7,5]][i]:[[6,2],[5,12],[3,7]][i];
  const traded=i===1,complete=i===2;
  const strip=(x,newStrip)=>range(10,k=>box(x,50+k*14,17,14,newStrip?yellow:mint,newStrip?gold:teal,3));
  const loose=range(ones,j=>{
    const hot=traded&&(add?j>=5:j>=2);
    const x=264+(j%5)*32,y=67+Math.floor(j/5)*40;
    return animated(j*18,box(x,y,26,26,hot?yellow:mint,hot?gold:teal,7)+
      path(`M${x+7} ${y+13}l4 4 8 -9`,hot?gold:teal,2.6));
  });
  const drawing=box(4,4,230,232,'#ffffffce')+box(243,4,193,232,'#ffffffce')+
    label(119,33,'Tens',20)+label(340,33,'Ones',20)+
    range(tens,j=>animated(32*j,strip(17+j*31,add&&complete&&j===6)))+loose+
    label(119,220,tens+' strips',18,teal)+label(340,220,ones+' singles',18,teal);
  const equations=add?['48 = 4 tens + 8 ones','48 + 27 = 6 tens + 15 ones','7 tens + 5 ones = 75']:
    ['62 = 6 tens + 2 ones','62 = 5 tens + 12 ones','62 − 25 = 3 tens + 7 ones = 37'];
  return scene(add?['Start at 48','Add 27','Trade 10 ones']:['Start at 62','Open a ten','Take away 25'],drawing,equations[i]);
}

function pencils(i){
  const n=16+i,groups=Math.floor(n/6),rest=n%6;
  const pencil=(x,y,fill)=>box(x,y,12,76,fill,navy,2)+box(x+1,y+3,10,8,'#ff9694','none',1)+
    path(`M${x} ${y+76}l6 14 6 -14Z`,navy,1.4,'#ffe1a7')+path(`M${x+5} ${y+87}l1 3 1 -3`,navy,2);
  const drawing=range(3,j=>{
    const x=9+143*j,full=j<groups;
    return box(x,52,134,142,full?'#ddf9ed':'#fff5da',full?teal:gold,14)+
      range(full?6:rest,k=>animated(15*(6*j+k),pencil(x+11+k*20,69,k%2?yellow:'#67bbed')))+
      label(x+67,183,full?'Full packet':rest+' loose',16,full?teal:gold);
  })+label(220,31,'6 pencils per packet',21);
  return scene(['16 pencils','17 pencils','18 pencils'],drawing,`${n} ÷ 6 = ${groups} remainder ${rest}`);
}

function seats(i){
  const rows=[3,5,7][i];
  const drawing=label(220,28,'10 seats',18,teal)+label(383,28,'2 more',17,gold)+
    range(rows,j=>animated(48*j,range(12,k=>{
      const x=23+k*32+(k>=10?13:0),y=43+j*27;
      return box(x,y,25,20,k<10?mint:yellow,k<10?teal:gold,5)+path(`M${x+5} ${y+14}h15`,k<10?teal:gold);
    })));
  return scene(['3 rows','5 rows','7 rows'],drawing,`${rows} × 12 = ${rows*10} + ${rows*2} = ${rows*12} seats`);
}

function garden(i){
  const a=[6,7,5][i],b=10-a,s=34,x=220-a*s/2,y=118-b*s/2;
  const drawing=range(a*b,j=>animated(12*j,box(x+j%a*s,y+Math.floor(j/a)*s,s,s,j%2?'#a6e7bd':'#83dab0','#fff',0)))+
    box(x,y,a*s,b*s,'none','#874314',1)+
    range(2,j=>label(220,j?y+b*s+27:y-12,a+' m',19,gold)+label(j?x+a*s+33:x-33,125,b+' m',19,gold));
  return scene(['6 m × 4 m','7 m × 3 m','5 m × 5 m'],drawing,
    `Fence = 20 m · Lawn = ${a} × ${b} = ${a*b} m²`,`${a} squares in each of ${b} rows. Every garden uses 20 metres of fence.`);
}

function shop(i){
  const names=['Bookmark','Card','Kite'],mins=[15,30,45][i],cost=[2.50,4,6.50][i],end=mins-15;
  const finish='10:'+String(end).padStart(2,'0'),price=n=>'$'+n.toFixed(2);
  const drawing=box(13,10,414,80,'white','#b9d8e9',12)+label(220,43,names[i]+' · '+price(cost),23)+
    label(220,72,mins+' minutes',18,teal)+
    path('M40 148H400','#9fbed5',11)+path(`M40 148H${40+mins*8}`,teal,11)+
    range(10,j=>path(`M${40+40*j} 138v20`,navy))+
    path('M320 121v51',gold,4)+label(320,115,'Bus 10:20',16,gold)+
    label(40,189,'9:45',17)+label(160,189,'10:00',17)+label(400,189,'10:30',17)+
    label(220,227,'Finish at '+finish+(end>20?' · Too late':' · In time'),20,end>20?gold:teal);
  return scene(names,drawing,`$10.00 − ${price(cost)} = ${price(10-cost)} change`,
    `${names[i]} costs ${price(cost)}. Start at 9:45 and finish at ${finish}. The bus leaves at 10:20.`);
}

function kits(i){
  const n=16+i,count=Math.ceil(n/4);
  const drawing=label(220,28,'4 brushes in each $6 kit',20)+range(count,j=>{
    const x=220-count*42+j*84;
    return box(x+3,48,78,132,'white','#82a8c9',9)+range(4,k=>{
      const a=x+16+17*k,used=4*j+k<n;
      return path(`M${a} 145v-56`,used?teal:'#becbd7',7)+
        path(`M${a-5} 87v-21l10 -6v27Z`,used?gold:'#8b9bad',1.5,used?yellow:'#dce5ef')+
        box(a-5,83,10,14,used?'#3d78a2':'#9fb2c3','none',1);
    })+label(x+42,169,'$6',16);
  })+label(220,217,`${4*count} brushes · ${4*count-n} spare`,20,teal);
  return scene(['16 students','17 students','18 students'],drawing,`${count} kits × $6 = $${count*6}`,
    `${n} students need ${count} kits. ${4*count-n} brushes are left over.`);
}

export function interactive(type,i){
  if(type==='trade4'||type==='borrow4')return stickers(i,type==='trade4');
  return {digits4:digits,packs4:pencils,split:seats,garden4:garden,shop4:shop,kits4:kits}[type]?.(i);
}

export function show(options){
  const picture=q=>`<div class="five-model">${q.visual}</div>`;
  showSheet(options,{plans,interactive,content,picture});
}
