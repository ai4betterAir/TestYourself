import {label,range} from "./explore-figures.js";
// The original Explore Area lab, scoped to the current lesson.
export function areaLab(host) {
 const $=id=>host.querySelector('#'+id);
 host.innerHTML=`<div class="figures" id="figs"></div><section class="challenge">
<svg viewBox="0 -8 310 190" role="img" aria-label="A 5 m by 3 m room with a 2 m by 1 m wardrobe in the upper right corner.">
<path d="M48 12h144v48h96v96H48Z" fill="#a3dfda" stroke="#137e7a" stroke-width="2.6"/>
<path d="M48 60H192M48 108H288M96 12V156M144 12V156M192 60V156M240 60V156" stroke="#137e7a" opacity=".5" stroke-dasharray="4 3"/>
<rect x="192" y="12" width="96" height="48" rx="1" fill="#f1bd60" stroke="#a66221" stroke-width="2.5"/>
<path d="M240 12v48M235 31v9m10-9v9" stroke="#945918" stroke-width="2.5"/>
<g fill="#123152" font-size="16" text-anchor="middle"><text x="240" y="8">2 m</text><text x="168" y="171">5 m</text><text x="22" y="90">3 m</text><text x="294" y="36" transform="rotate(90 294 36)">1 m</text></g>
</svg>
<div><div class="label">Your turn · Combined shapes</div>
<h2>What if the room has a built-in wardrobe?</h2>
<p>The wardrobe covers a <b>2 m by 1 m</b> corner of the same bedroom. Only the L-shaped floor needs carpet. How much carpet do we need now?</p>
<div class="choices"><button>10 m²</button><button>13 m²</button><button>15 m²</button><button>17 m²</button></div>
<div id="reply" role="status"></div><div class="print">Carpet needed &nbsp; ____________________ m²</div>
</div></section>`;
const equations=[
  'A = <i>ab</i>',
  'A = <span><i>s</i>²</span>',
  'A = <span class="half" aria-label="one half"><span>1</span><span>2</span></span><i>ab</i>',
  'A = <span>π<i>r</i>²</span>'
];
const config=[
['Rectangle','Length × width','Multiply the length (a) by the width (b). Each row has the same number of squares.','Length',5,4,6],
['Square','Side × side','All four sides are equal. Multiply the side length (s) by itself.','Side',4,2,5],
['Triangle','½ × base × height','Use the base (a) and the perpendicular height (b). This triangle covers half the rectangle.','Base',6,3,7],
['Circle','π × radius²','The radius (r) runs from the centre to the edge. Square it, then multiply by π (about 3.14).','Radius',3,1,4]
];
function model(i){
 const [name,rule,tip,unit,n,min,max]=config[i],el=$('figs').children[i];
 let drawing,answer,desc;
 if(i<2){
 const h=i===1?n:3,s=19,w=s*n,l=(240-w)/2,t=71-h*s/2;
 drawing=range(n*h,j=>'<rect x="'+(l+(j%n)*s)+'" y="'+(t+Math.floor(j/n)*s)+'" width="'+s+'" height="'+s+'" fill="'+(i?'#b7dbff':'#85dcd2')+'" stroke="'+(i?'#226db1':'#087a75')+'" stroke-width="1.5"/>')+label(120,t+h*s+19,(i?'s':'a')+' = '+n+' cm',16)+label(l-9,71,(i?'s':'b')+' = '+h+' cm',16);
 drawing=drawing.replace('x="'+(l-9)+'" y="71"','x="'+(l-9)+'" y="71" transform="rotate(-90 '+(l-9)+' 71)"');
 answer='A = '+(i?n+'²':n+' × '+h)+' = '+n*h+' cm²';desc=n+' columns of '+h+' unit squares';
 }else if(i===2){
 const w=19*n,l=(240-w)/2;
 drawing='<rect x="'+l+'" y="33" width="'+w+'" height="76" fill="#fff2d4" stroke="#af7416" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M'+l+' 33v76h'+w+'Z" fill="#ffca66" stroke="#965e11" stroke-width="2"/><path d="M'+l+' 97h12v12" stroke="#965e11" fill="none" stroke-width="2"/>'+label(120,128,'a = '+n+' cm',16)+'<g transform="translate('+(l-10)+' 71) rotate(-90)">'+label(0,0,'b = 4 cm',16)+'</g>';
 answer='A = ½ × '+n+' × 4 = '+2*n+' cm²';desc='Triangle of base '+n+' centimetres and height 4 centimetres';
 }else{
 const r=n*19;
 drawing='<circle cx="120" cy="71" r="'+r+'" fill="#d8ceff" stroke="#6d52b0" stroke-width="2.5"/><path d="M120 71h'+r+'" stroke="#4e3289" stroke-width="3"/><circle cx="120" cy="71" r="4" fill="#4e3289"/><path d="M'+(120+r/2)+' 71L188 24" fill="none" stroke="#4e3289" stroke-width="1.6"/>'+label(194,18,'r = '+n+' cm',16);
 answer='A = π × '+n+'² = '+(n===1?'':n*n)+'π cm²<br>≈ '+(Math.PI*n*n).toFixed(2)+' cm²';desc='Circle with radius '+n+' centimetres';
 }
 el.querySelector('svg').innerHTML=drawing;el.querySelector('svg').setAttribute('aria-label',desc);el.querySelector('.working').innerHTML=answer;
 el.querySelector('.sizes span').textContent=unit+' '+n+' cm';
 const [dec,inc]=el.querySelectorAll('.sizes button');dec.disabled=n===min;inc.disabled=n===max;
}
config.forEach(([name,rule,tip,unit],i)=>{
 const el=document.createElement('article');el.innerHTML='<h3>'+name+'</h3><svg role="img" viewBox="0 -8 240 161"></svg><div class="formula">'+equations[i]+'</div><div class="wordrule">'+rule+'</div><div class="worklabel">Example</div><div class="working" aria-live="polite"></div><p>'+tip+'</p><div class="sizes"><button aria-label="Decrease '+name.toLowerCase()+' '+unit.toLowerCase()+'">−</button><span></span><button aria-label="Increase '+name.toLowerCase()+' '+unit.toLowerCase()+'">+</button></div>';
 $('figs').append(el);el.querySelectorAll('.sizes button').forEach((b,j)=>b.onclick=()=>{config[i][4]+=j?1:-1;model(i)});model(i);
});
const replies=['The wardrobe covers just two squares. Start with the full 15 m² and subtract those two.','Correct! The wardrobe covers 2 × 1 = 2 m². Subtract that from the whole floor. 15 − 2 = 13 m².','That covers the whole bedroom. Leave out the two squares under the wardrobe.','The wardrobe takes up space inside the bedroom. Subtract its area from the floor area.'];
const picks=[...host.querySelectorAll('.choices button')];picks.forEach((b,i)=>b.onclick=()=>{picks.forEach(p=>p.setAttribute('aria-pressed',p===b));$('reply').textContent=replies[i]});
}
