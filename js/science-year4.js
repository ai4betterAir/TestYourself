// Year 4 only. The pictures illustrate the context. Measurements and outcomes
// still come from the live classroom models, never from the generated scenes.
(() => {
  'use strict';
  const topics = [
    ['celery', 'Where will the blue water go?'],
    ['lunch', 'What happens after you swallow a bite?'],
    ['snail', 'What does a pond snail need to survive?'],
    ['rain', 'How does lake water get into clouds?'],
    ['insulation', 'Which mug will keep its heat longer?'],
    ['circuit', 'What makes the bulb light up?'],
    ['runoff', 'Where does the rain carry the soil?'],
    ['bridge', 'Can a fold make paper stronger?'],
    ['cyclone', 'How far is the storm from the coast?'],
    ['fault', 'How can a road move sideways?'],
    ['fire', 'How do dry grass and wind affect a fire?'],
    ['flood', 'When will a river spill over its banks?'],
    ['earth', 'What happens to the energy Earth receives?'],
    ['traffic', 'How do journeys change our emissions?'],
    ['slide', 'What makes a slope unstable?'],
    ['tornado', 'Which storm clues can you spot?'],
    ['air', 'Can you see every gas in the air?'],
    ['footprint', 'How far has your lunch travelled?'],
    ['dam', 'What can falling water power?'],
    ['filter', 'What can pass through a filter?'],
    ['reef', 'Why do some corals turn white?'],
    ['corridor', 'Can an animal cross this farmland under cover?'],
    ['heart', 'How many times does your heart beat in a minute?'],
    ['elements', 'What makes a mixture different from an element?'],
    ['lamps', 'Can one lamp go out while the others stay on?'],
    ['robot', 'How does a robot decide when to water a plant?']
  ];
  const captions = {
    fungi:'Small mushrooms growing from a log among damp leaves.',
    bowl:'A bowl of warm water with wisps of mist above it.',
    spoons:'A wooden spoon and a metal spoon in the same glass of water.',
    thermometer:'A thermometer standing in a beaker of water on a bench.',
    ruler:'Three pencils of different lengths beside a ruler.',
    shade:'A broad tree shading benches in a sunny schoolyard.',
    graph:'Blocks sorted by colour beside a pencil and graph paper.',
    grasshopper:'A grasshopper clinging to a green blade of grass.',
    fold:'A flat sheet of paper beside a sheet folded into ridges.',
    celery:'Celery stems standing in blue water on a science bench.',
    lunch:'An open lunchbox with fruit, sandwiches and cucumber slices.',
    snail:'A freshwater snail resting on a rock covered with green algae.',
    rain:'Rain falling from dark clouds over a mountain lake.',
    insulation:'Two mugs side by side, one wrapped in a knitted cover.',
    circuit:'A cell, wires and a small bulb on a blue science bench.',
    runoff:'Muddy water running through channels in exposed soil.',
    bridge:'A folded paper bridge between books with counters on top.',
    cyclone:'A spiral of white clouds around the eye of a cyclone.',
    fault:'A model landscape with a road offset across a fault.',
    fire:'Smoke and flames in dry grass between eucalyptus trees.',
    flood:'Muddy river water spreading across farmland among trees.',
    earth:'Sunlight on the thin blue layer of atmosphere above Earth.',
    traffic:'Cars and buses travelling along a broad city road.',
    slide:'A wide scar of exposed soil on a steep forested slope.',
    tornado:'A funnel reaching the ground beneath a thunderstorm.',
    air:'Haze over a city skyline seen from across the harbour.',
    footprint:'A packed lunch with reusable containers and a drink bottle.',
    dam:'Water rushing down spillways from a mountain reservoir.',
    filter:'Cloudy water, clearer water and a funnel holding filter paper.',
    reef:'White branching corals beside coloured corals on a reef.',
    corridor:'A continuous strip of trees crossing open farmland.',
    heart:'A classroom model of a heart beside a stethoscope.',
    elements:'Coiled copper wire beside a dish of different stones.',
    lamps:'Three small electric lamps on a classroom workbench.',
    robot:'A potted plant with a moisture sensor and a watering tube.',
    leaf:'Water droplets on a leaf with a branching network of veins.',
    microscope:'A microscope and flask in a sunlit science classroom.',
    solar:'Wind turbines and solar panels in a sunny field.',
    tower:'A tall tower of coloured wooden blocks on a desk.',
    station:'A weather station with spinning cups and a wind vane.',
    ice:'Ice cubes surrounded by a shallow pool of water.',
    bands:'Yellow rubber bands stretched around a blue box.',
    tap:'A droplet falling from a tap towards the water below.',
    ball:'A basketball suspended in the air above a school court.',
    salt:'Salt crystals along the edge of a shallow pool.',
    roots:'A seedling in a glass jar with roots visible below the soil.',
    crackers:'Whole crackers and broken pieces on a wooden table.',
    digestion:'A classroom model showing the stomach and intestines.',
    feet:'A pair of webbed duck feet under the surface of the water.',
    bee:'A bee with pollen on its legs visiting a yellow flower.',
    seeds:'Fluffy dandelion seeds drifting away from the seed head.',
    torch:'A torch shining towards a wooden block in a dark room.',
    car:'A small toy car positioned on a sloping wooden ramp.',
    magnets:'Two bar magnets beside a scattering of metal clips.'
  };
  const lessons = {
    '4a3':'grasshopper','4b0':'bowl','4f0':'fold','4f2':'fold',conduction:'spoons',
    '1a1':'roots','1a0':'roots',leaves:'leaf',chew:'crackers',stomach:'digestion',
    gut:'digestion',watergut:'digestion','4a0':'feet','4a1':'bee','4a2':'seeds',
    '4a4':'bee','4b1':'leaf','4b2':'ice','3c0':'torch','3c1':'torch','2c3':'torch',
    '4c0':'car','4c1':'car','4c2':'magnets','4g0':'earth','4g1':'earth'
  };
  const labKeys = ['air','earth','flood','tower','solar','rain','traffic','circuit','snail','station'];
  const revision = {'Living systems':'leaf','Materials & change':'ice','Forces & energy':'circuit',
    'Earth systems':'rain',Sustainability:'solar',Investigations:'microscope'};
  const cases = [
    [/decomposers/i,'fungi'],[/liquid water into water vapour/i,'bowl'],
    [/metal spoon/i,'spoons'],[/temperature/i,'thermometer'],[/measurements are/i,'ruler'],
    [/shade trees/i,'shade'],[/graph|results from three/i,'graph'],[/reversible/i,'fold'],
    [/water cycle includes/i,'earth'],[/drives most of the water cycle/i,'rain'],
    [/insects|pollination/i,'bee'],[/food web|adaptation/i,'snail'],
    [/solution|salt water/i,'salt'],[/separates sand/i,'runoff'],[/rubber band/i,'bands'],
    [/gravity|jump/i,'ball'],[/conductor/i,'circuit'],[/weathering|erosion/i,'runoff'],
    [/layer of Earth/i,'earth'],[/packaging|food waste/i,'footprint'],[/leaking tap/i,'tap'],
    [/plants receive/i,'roots']
  ];
  const src = key => 'assets/science-y4/'+key+'.webp';
  const unitKey = n => topics[n-1]?.[0] || 'microscope';
  const topicKey = topic => revision[topic] || 'microscope';
  function question(q) {
    const key = cases.find(([pattern])=>pattern.test(q.text))?.[1] || topicKey(q.topic);
    return {src:src(key),alt:captions[key]};
  }
  function image(key,lazy=false,decorative=false) {
    return '<img class="s4-image" width="502" height="330" decoding="async" '+
      (lazy?'loading="lazy" ':'')+'src="'+src(key)+'" alt="'+(decorative?'':captions[key])+'">';
  }
  function view(key) {
    return '<button type="button" class="s4-picture" data-photo="'+key+'" aria-label="Enlarge illustration. '+captions[key]+'">'+
      image(key,false,true)+'<span aria-hidden="true">⤢ &nbsp; Enlarge</span></button>';
  }
  function lesson(n,ref) {
    return view(lessons[ref] || unitKey(n));
  }
  function banner() {
    const art=document.querySelector('.hero-art');
    if(art)art.innerHTML=image('microscope',false,true);
    const note=document.querySelector('.hero-proof span');
    if(note)note.textContent='Realistic science illustrations';
  }
  function enable(year) {
    if(String(year)!=='4')return null;
    if(!document.body.classList.contains('s4')){
      document.body.classList.add('s4');
      const style=document.createElement('link');
      style.rel='stylesheet';
      style.href='css/science-year4.css?v=1';
      document.head.append(style);
      document.addEventListener('click',e=>{
        const button=e.target.closest('button[data-photo]');
        if(!button)return;
        const key=button.dataset.photo;
        if(!Object.hasOwn(captions,key))return;
        const panel=document.createElement('dialog');
        panel.className='s4-detail';
        panel.setAttribute('aria-label','Science illustration');
        panel.innerHTML='<button type="button" autofocus>Close ×</button>'+image(key)+
          '<p>'+captions[key]+'</p><small>AI-generated illustration</small>';
        panel.onclick=event=>{if(event.target===panel||event.target.closest('button'))panel.close()};
        panel.onclose=()=>{panel.remove();button.focus({preventScroll:true})};
        document.body.append(panel);
        panel.showModal();
      });
    }
    return {topics,unitKey,topicKey,image,view,lesson,src,banner,question,labKeys};
  }
  window.ScienceYear4={enable};
})();
