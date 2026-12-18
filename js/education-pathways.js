import {readRegion} from './education-region.js';
let observer;
const isAustraliaLink=href=>{try{const url=new URL(href,location.href);return url.origin===location.origin&&(/^(?:selective|naplan|oc)(?:[-_.]|$)/i.test(url.pathname.split('/').pop())||((url.pathname.endsWith('/index.html')||url.pathname.endsWith('/'))&&url.hash==='#pathways'));}catch{return false;}};
// Public sessions and explicit free plans have the full catalogue.
// Country affects Australian exam discovery only. K–6 never changes.
export function applyEducationPathways(metadata, free = metadata == null) {
 const {education_country:country}=readRegion(metadata || {});
 const allow=free || country==='AU';
 observer?.disconnect();
 let style=document.getElementById('education-pathway-style');
 if(!style){style=document.createElement('style');style.id='education-pathway-style';style.textContent='[data-education-hidden]{display:none!important}';document.head.append(style);}
 function render(){
   for(const a of document.querySelectorAll('a[href]')){
     // Preserve historical assignments and records; only filter discovery/navigation.
     if(a.closest('#assignmentsSection,#resultsSection,#activitySection'))continue;
     if(isAustraliaLink(a.getAttribute('href')))a.toggleAttribute('data-education-hidden',!allow);
     else if(a.hasAttribute('data-education-hidden'))a.removeAttribute('data-education-hidden');
   }
   for(const node of document.querySelectorAll('#pathways,[data-australian-pathways]'))node.toggleAttribute('data-education-hidden',!allow);
   for(const select of document.querySelectorAll('#classProgramme,#assignmentResource')){
     for(const option of select.options){
       const restricted=/^(?:Selective|NAPLAN[35]|OC4)$/.test(option.value)||isAustraliaLink(option.value);
       if(restricted){option.hidden=!allow;option.disabled=!allow;}
     }
     if(select.selectedOptions[0]?.disabled){select.value=select.querySelector('option:not([disabled])')?.value||'';select.dispatchEvent(new Event('change',{bubbles:true}));}
   }
   if(country||free)document.getElementById('education-region-notice')?.remove();
   if(!free&&!country&&!document.getElementById('education-region-notice')&&!document.getElementById('profileRegionForm')){
     const main=document.querySelector('main');
     if(main){const p=document.createElement('p');p.id='education-region-notice';p.style.cssText='margin:1rem auto;padding:12px;max-width:1100px;background:#edf7f4;color:#173c40;border-radius:10px';p.append('Choose your country in ');const a=document.createElement('a');a.href='dashboard.html';a.textContent='dashboard settings';a.style.textDecoration='underline';p.append(a,' to see relevant assessment pathways.');main.prepend(p);}
   }
 }
 render();
 observer=new MutationObserver(render);observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
}
