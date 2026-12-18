// Topic keys follow mathsPath(5). Each entry pairs a narrated introduction
// and worked examples with one independent check from the Year 5 course.
import {show as showSheet,interactive as sharedFigure} from './year6-explore.js?v=2';
import {figure,label,range} from './explore-figures.js';

export const plans={
  '0':['numeration','digit round low','vValue'],
  add:['plusSix','add addParts estimate addSix','vAddNear'],
  subtract:['minusSix','subtract subParts subSix','vSubNear'],
  multiply:['sel_multiplication','times multiSix','vBlocks'],
  divide:['sel_division','divideint divSix pack','pack'],
  factors:['factors','square prime factor lcm','vLcm'],
  '2':['sel_fraction_addsub','equiv sum diff of','vPlus'],
  decimals:['decimals','decfrac decimal decsub money','vDecAdd'],
  '3':['percentage','percent discount changeSix reverse','vPercentOf'],
  ratio:['ratio','scaleup share unitSix speed','vRatio'],
  algebra:['sel_algebra','pattern order solve','vPattern'],
  '4':['measureSix','length perimeter area areaSix volume capacitySix','vVolume'],
  '5':['angles','line triangle point reflect','vMissing'],
  '6':['graphs','graph mean chance without','vMean'],
  '7':['sel_multistep','pack budget remain average','vBooks']
};

const fmt=n=>n.toLocaleString('en-AU');
function placeValue(i){
  const places=['Ones','Tens','Hundreds','Thousands','Ten thousands','Hundred thousands'];
  const digits=Array.from('36185');
  digits.splice(5-i,0,'7');
  const number=fmt(Number(digits.join(''))),value=10**i;
  const drawing=label(220,39,number,30)+range(6,j=>{
    const x=45+70*j,active=j===5-i;
    return `<rect x="${x-31}" y="63" width="62" height="113" rx="9" fill="${active?'#ffda82':'#fff'}"/>`+
      label(x,95,['100k','10k','1k','100','10','1'][j],17)+
      label(x,150,digits[j],39,active?'#874506':'#10365a');
  })+label(220,216,places[i],22,'#006256');
  return {drawing,choices:places,viewBox:'0 0 440 240',equation:`7 × ${fmt(value)} = ${fmt(7*value)}`,
    description:`In ${number}, the highlighted 7 is worth ${fmt(7*value)}.`};
}

export function interactive(scene,i,topic){
  if(scene==='digits')return placeValue(i);
  // Start with the half metre described in the recording.
  if(scene==='fracsum'){
    const f=figure('sel_fraction_addsub',scene,[1,0,2][i]);
    f.choices=['Start at ½ m','Take away ⅛ m','Add ⅛ m'];
    return f;
  }
  if(scene==='packs'&&topic==='7'){
    const f=figure('sel_multistep',scene,i);
    const people=9+i,vans=Math.ceil(people/5);
    f.equation=f.description=`${people} people · ${vans} vans × $40 = $${40*vans}`;
    return f;
  }
  if(scene==='mix'){
    const f=figure('ratio',scene,i);
    const n=i+1;
    f.equation=f.description=`${n} ${n===1?'cup':'cups'} of juice to ${2*n} cups of water · ${n} : ${2*n} = 1 : 2`;
    return f;
  }
  return sharedFigure(scene,i,topic);
}

// The Year 5 prompt often depends on numbers in the model. Keep it visible
// in both the challenge and the worked solution, including on paper.
function picture(q){
  return `<div class="five-model">${q.visual}</div>`;
}

export function show(options){
  showSheet(options,{plans,interactive,picture});
}
