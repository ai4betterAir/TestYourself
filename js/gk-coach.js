// Keep the question visible while offering a strategy. Worked steps follow an attempt.
window.GKCoach=(()=>{
 const strategies={
  town:'Start at the named place. Trace one path at a time using the north arrow.',
  river:'Follow the arrows from each starting point. Where do the streams join?',
  peaks:'Trace the ridge from left to right. Compare the heights of the labelled points.',
  grid:'Find the lettered column first. Then trace the numbered row.',
  survey:'Check which island and which quantity you need. A percentage and a household count measure different things.',
  books:'Read the month and the section together. Does the question ask about a single value, a change or a share?',
  energy:'Check the units. For energy in watt-hours, combine the power with the running time.',
  games:'Check the scoring rule. Read wins, draws and losses separately.',
  web:'Trace each arrow from the food to the animal that eats it.',
  rain:'Read the scale in millimetres. Which days matter to this comparison?',
  market:'List the quantities before multiplying by the prices. Are you looking for cost or change?',
  launch:'Look at the vehicle and the structures beside it. Separate what you see from what you infer.',
  deep:'Compare shapes and brightness across the field. Which claims would need another measurement?'
 };
 function cue(q,art){
  if(strategies[art])return strategies[art];
  if(/^[A-Z]{2}$/.test(art))return 'Look at the shapes and colours, then match them with the location or symbol in the question.';
  if(/percentage|fraction|ratio|how (many|much)|per |\d+ km/i.test(q))return 'Identify the starting quantity and the unit you need. Estimate before calculating.';
  if(/date|before|after|earl|centur|chronolog|\b\d{4}\b/i.test(q))return 'Put the events in time order. Check what each date actually describes.';
  if(/why|how can|effect|cause|reason/i.test(q))return 'Trace what changes first. Which choice explains what would happen next?';
  if(/source|evidence|conclusion|claim|record|report/i.test(q))return 'Separate what the evidence shows from what someone has assumed. Which option needs the fewest extra assumptions?';
  return 'Find the detail that rules out one choice. Check that your remaining answer fits every clue.';
 }
 const think=(h,q,art)=>'<aside class="gkx-think"><strong>Think first</strong> '+h(cue(q,art))+'</aside>';
 function steps(h,clue,answer,why){
   return '<details class="gkx-steps"><summary>See the 3 steps</summary><ol class="sc-steps">'+[clue,answer,why].map((s,i)=>'<li><small>'+(i+1)+' · '+['Find the clue','Make the match','Check the reason'][i]+'</small>'+h(s)+'</li>').join('')+'</ol></details>';
 }
 return {think,steps};
})();
