'use strict';
(()=>{
const {register}=AcornArcade;
// Each chart contains fictional observations. Keep labels and units on screen.
function chart(ui,title,labels,values,unit){
  const {scene,make,caption}=ui;
  caption(title+' • practice data');
  const graph=make(scene,'div','','ax-chart');
  const max=Math.max(...values);
  labels.forEach((text,i)=>{
    const row=make(graph,'div');
    make(row,'b',text);
    const line=make(row,'span');
    const fill=make(line,'i');
    fill.style.width=100*values[i]/max+'%';
    make(row,'b',values[i]+' '+unit);
  });
}
function survey(ui,title,labels,unit,subject){
  const {y,r,ask,mix,number,scene,bar,btn,done,miss,random}=ui;
  const factor=2+r+random(3);
  const low=2+random(4),mid=low+1+random(3);
  const samples=y===6
    ? [4,5+random(2),7+random(4)]
    : [low,mid,mid+1+r];
  if(y===5||y===6&&r===1){
    // Keep the mean whole, without tying it to a single fixed data set.
    const remainder=samples.reduce((a,b)=>a+b)%3;
    samples[2]+=(3-remainder)%3;
  }
  const values=mix(samples).map(n=>n*factor);
  const lo=Math.min(...values),hi=Math.max(...values),sum=values.reduce((a,b)=>a+b);
  chart(ui,title,labels,values,unit);
  if(y<=2){
    const best=r%2===0?hi:lo;
    ask('Which '+subject+' has the '+(best===hi?'highest':'lowest')+' reading?');
    const tray=bar();
    labels.forEach((name,i)=>btn(tray,name,b=>values[i]===best?
      done(name+' has '+best+' '+unit+'.'):miss('Compare all three bars from the same starting point.',b)));
    return;
  }
  const a=r%3,b=(r+1)%3;
  const gap=['How much greater is the largest reading than the smallest?',hi-lo,'Subtract the smallest from the largest.',hi+' − '+lo];
  const pair=['Find the combined reading for '+labels[a]+' and '+labels[b]+'.',values[a]+values[b],'Add the two named readings.',values[a]+' + '+values[b]];
  const total=['Find the total for all three groups.',sum,'Add all three readings.',values.join(' + ')];
  const mean=['What is the mean of all three readings?',sum/3,'Add the readings, then divide by three.',sum+' ÷ 3'];
  const spread=['How far above the mean is the highest reading?',hi-sum/3,'Find the mean first. Subtract it from the maximum.',hi+' − ('+sum+' ÷ 3)'];
  const percent=['By what percentage does the highest reading exceed the lowest?',(hi-lo)*100/lo,'Divide the difference by the lowest value. Multiply by 100.','('+hi+' − '+lo+') ÷ '+lo+' × 100','%'];
  const extra=['What would the new total be if the lowest reading rose by 25%?',sum+lo/4,'Add a quarter of the lowest reading to the total.',sum+' + '+lo+' ÷ 4'];
  const needed=['A fourth reading lifts the mean to '+hi+'. What is the fourth reading?',hi*4-sum,'Find the new total, then subtract the three known readings.',hi+' × 4 − '+sum];
  const [q,answer,why,work,suffix]=[
    [gap,pair,gap,pair,total],[pair,total,gap,pair,total],
    [mean,gap,mean,total,spread],[percent,spread,extra,needed,percent]
  ][y-3][r];
  ask(q);number(answer,suffix?'Percent':unit,why,work+' = '+answer+(suffix||' '+unit)+'.');
}

register('garden','Grow a seed|Plant needs|Compare seedlings|Measure growth|Control variables|Fair tests|Evaluate experiments',ui=>{
  const {y,r,scene,ask,make,bar,btn,caption,done,miss,ping,hint,build,mix}=ui;
  if(y===0){
    ask('Grow the oak. Put the pictures in order.');
    const pics=[[0,1],[1,2],[2,3],[0,1,2],[0,1,2,3]][r];
    build({items:pics,cls:'ax-growth',auto:true,format:i=>['Acorn','Shoot','Sapling','Oak'][i],
      decorate:(b,i)=>{const im=make(b,'span','','ax-growth-pic');im.style.backgroundPosition=i*100/3+'% 0';},
      why:'Start with the youngest stage. The oak grows taller over time.',success:'An acorn can grow into a mighty oak.'});
    return;
  }
  if(y===1){
    const pairs=[['Roots','Take up water'],['Leaves','Use sunlight to make food'],['Stem','Supports the plant'],['Flower','Can produce seeds'],['Seed','Can grow into a plant']];
    ask('Match each plant part to its job.');
    return ui.match({pairs:[pairs[r],pairs[(r+1)%5],pairs[(r+2)%5]],why:'Think about what each part does.',success:'Every plant part has a job.'});
  }
  if(y<=3||r===2||r===4)return survey(ui,'Seedling height',['Bean','Pea','Corn'],'cm','plant');
  const names=['Light (h)','Water (mL)','Soil (g)','Pot width (cm)'];
  const count=y===4?3:4, test=(r+y)%count;
  const levels=[[3,6,9],[20,40,60],[100,150,200],[8,12,16]];
  const a=names.map((_,i)=>(i+r)%3),b=a.map((v,i)=>(v+(i===test?0:1))%3);
  const factor=['light exposure','water amount','soil mass','pot width'][test];
  ask('Change pot B to test only '+factor+'. Keep all other settings equal.');
  caption('Same seed type, age and temperature');
  const table=make(scene,'div','','ax-pots');
  ['Setting','Pot A','Pot B'].forEach(t=>make(table,'strong',t));
  names.slice(0,count).forEach((name,i)=>{
    make(table,'span',name);make(table,'b',levels[i][a[i]]);
    const choice=btn(table,levels[i][b[i]],el=>{
      b[i]=(b[i]+1)%3;el.textContent=levels[i][b[i]];el.setAttribute('aria-label',name+' for B, '+el.textContent);ping(i);hint('');
    });
    choice.setAttribute('aria-label',name+' for B, '+choice.textContent);
  });
  btn(ui.board,'Check experiment',()=>{
    const other=b.slice(0,count).findIndex((v,i)=>i!==test&&v!==a[i]);
    if(other!==-1)return miss('Keep '+names[other]+' the same in both pots.');
    if(b[test]===a[test])return miss('The factor you are testing must be different.');
    done('A fair comparison! Only '+factor+' changed.');
  },'primary');
  hint('Tap a value in pot B to cycle through the settings.');
});

register('animals','Animal names|Animal features|Habitats|Animal groups|Food chains|Ecosystem roles|Wildlife data',ui=>{
  const {y,r,photo,ask,match,build,caption}=ui;
  if(y===6&&r%2===0){
    const webs=[
      [['Grass','Producer'],['Grasshopper','Primary consumer'],['Frog','Secondary consumer'],['Snake','Tertiary consumer']],
      [['Fewer flowers','Less nectar for bees'],['Fewer bees','Less pollination by bees'],['Fewer fruiting trees','Less fruit for bats'],['Fewer fruit bats','Fewer seeds carried by bats']],
      [['Count an animal twice','Overestimate'],['Miss hidden animals','Underestimate'],['Survey only near roads','Location bias'],['Repeat each season','Track seasonal changes']]
    ];
    ask(['Match each organism to its role in this chain.','Match each change to its direct effect.','Match each survey decision to its likely result.'][r/2]);
    caption(['Grass → Grasshopper → Frog → Snake','A woodland food web','Planning a wildlife survey'][r/2]);
    return match({pairs:webs[r/2],why:['Producers make food. Count how many feeding steps follow.','Which organism depends directly on that resource?','Consider the direction of the counting error or the sampling method.'][r/2],success:'You connected all four clues.'});
  }
  if(y===6||y>=3&&r===4)return survey(ui,'Wildlife sightings',['Koala','Wombat','Possum'],'seen','animal');
  if(y>=4){
    const chains=[
      ['Grass','Grasshopper','Frog','Snake','Hawk'],
      ['Algae','Mosquito larva','Small fish','Large fish','Heron'],
      ['Oak leaves','Caterpillar','Small bird','Snake','Eagle'],
      ['Phytoplankton','Krill','Small fish','Penguin','Leopard seal'],
      ['Grass','Cricket','Lizard','Snake','Eagle']
    ];
    const items=chains[r].slice(0,y===4?4:5);
    ask('Build a food chain. Start with the producer.');
    caption('Food  →  eater');
    return build({items,cls:'ax-chain',why:'Find the organism that makes its own food. Then ask what could eat it.',success:items.join(' → ')});
  }
  const decks=[
    ['cat','dog','bird','cow','bee','fish','duck'].map(s=>[s,s]),
    [['elephant','Long trunk'],['kangaroo','Pouch'],['duck','Webbed feet'],['bee','Six legs'],['zebra','Stripes'],['turtle','Hard shell'],['crab','Pincers']],
    [['koala','Eucalypt forest'],['whale','Open ocean'],['frog','Freshwater pond'],['bee','Hive'],['rabbit','Burrow'],['spider','Web'],['hen','Chicken coop']],
    [['whale','Mammal'],['parrot','Bird'],['frog','Amphibian'],['snake','Reptile'],['ant','Insect'],['spider','Arachnid'],['fish','Fish']]
  ];
  const deck=decks[y];
  const pairs=ui.seq(y<2?3:4,i=>deck[(r+i)%deck.length]);
  ask(['Match the pictures with their names.','Match each animal to its feature.','Match each animal to a place it can live.','Match each animal to its group.'][y]);
  match({pairs,cls:'ax-wild',draw(b,name,side){if(!side){b.textContent='';photo(b,name);if(y>=2)ui.make(b,'small',name);}},
    why:'Look at the animal’s body and think about how it lives.',success:'All the animals are matched.'});
});

register('weather','Dress for the weather|Read a thermometer|Measure rain|Compare rainfall|Daily totals|Mean rainfall|Percentage change',ui=>{
  const {y,r,make,scene,ask,caption,bar,btn,hint,done,miss,ping}=ui;
  if(!y){
    const choices=[['Rain','Umbrella'],['Bright sun','Sun hat'],['Snow','Warm coat'],['Puddles','Gumboots'],['Cold hands','Gloves']];
    const pairs=ui.seq(3,i=>choices[(r+i)%5]);
    ask('Match each weather clue to something useful.');
    const symbols={'Rain':'☔','Umbrella':'☂️','Bright sun':'☀️','Sun hat':'👒','Snow':'❄️','Warm coat':'🧥','Puddles':'💧','Gumboots':'👢','Cold hands':'👐','Gloves':'🧤'};
    return ui.match({pairs,draw(b,text){const icon=make(b,'span',symbols[text],'ax-weather-icon');icon.setAttribute('aria-hidden','true');},why:'Think about staying warm, dry or shaded.',success:'Ready for the weather!'});
  }
  if(y>=3)return survey(ui,'Rain gauge',['Monday','Tuesday','Friday'],'mm','day');
  const target=(y===1?[10,15,20,25,30]:[6,12,18,24,28])[r];
  const step=y===1?5:2,unit=y===1?'°C':'mm';
  const name=y===1?'thermometer':'rain gauge';
  ask('Set the '+name+' to '+target+' '+unit+'.');
  const tube=make(scene,'div','','ax-tube');
  const fill=make(tube,'div','','ax-fluid');
  for(let i=0;i<=30;i+=step){
    const tick=make(tube,'b',i%5===0||y===1?i:'');
    tick.style.bottom=i/30*100+'%';
  }
  let level=0;
  const tools=bar();
  for(const dir of [-1,1])btn(tools,dir===1?'+ '+step:'− '+step,()=>{
    level=Math.max(0,Math.min(30,level+step*dir));fill.style.height=level/30*100+'%';
    fill.setAttribute('aria-label',level+' '+unit);ping(level/step);hint('');
  });
  btn(tools,'Check level',()=>level===target?done(target+' '+unit+' is '+target/step+' steps above zero.'):miss(level>target?'Move the level down.':'Move the level up.'),'primary');
  hint('Each mark is '+step+' '+unit+'.');
});

register('recycle','Sort scraps|Reuse and compost|Choose materials|Reduce waste|Compare waste|Recovery rates|Waste audit',ui=>{
  const {y,r,ask,scene,bar,btn,make,caption,mix,ping,miss,done,hint}=ui;
  if(y===6||y>=4&&r>1)return survey(ui,'Waste collected',['Paper','Glass','Metal'],'kg','material');
  const groups=y===0?[
    ['Food scraps','Apple core','Banana skin','Carrot peel','Eggshell','Orange peel'],
    ['Paper','Newspaper','Paper bag','Cardboard','Letter','Paper tube']
  ]:y===1?[
    ['Compost','Apple core','Dry leaves','Carrot peel','Tea leaves','Banana skin'],
    ['Use again','Lunch box','Glass jar','Drink bottle','Cloth bag','Pencil case']
  ]:y===2?[
    ['Metal','Steel tin','Aluminium foil','Copper wire','Iron nail','Brass key'],
    ['Glass','Glass jar','Glass bowl','Window pane','Glass vase','Glass bottle'],
    ['Paper','Cardboard tube','Newspaper','Paper bag','Notebook page','Envelope']
  ]:[
    ['Reduce','Skip a straw','Buy only what you need','Choose less wrapping','Avoid junk mail','Order a smaller portion'],
    ['Reuse','Refill a bottle','Repair a bag','Donate a coat','Use a jar for pencils','Use old shirts as cloths'],
    ['Recycle','Pulp waste paper','Melt cans into new metal','Grind glass into new bottles','Reprocess plastic into pellets','Turn boxes into paper pulp']
  ];
  const deck=mix(groups.flatMap((g,i)=>ui.seq(y<2?2:3,j=>({text:g[1+(r+j)%5],i}))));
  let index=0;
  const task='Sort each card into the right group.';
  if(y>=2)ask(task);
  const status=caption(''),card=ui.display(''),tray=bar('ax-bins');
  const show=()=>{card.textContent=deck[index].text;
    if(y<2)ask(task,card.textContent+'. '+groups[0][0]+' or '+groups[1][0]+'?');
    status.textContent='Card '+(index+1)+' / '+deck.length;};
  groups.forEach(([name],i)=>btn(tray,name,b=>{
    if(deck[index].i!==i)return miss(y<3?'Think about what the object is made of.':'Reduce means prevent waste. Reuse keeps an object. Recycling processes material.',b);
    ping(index);hint('');
    if(++index===deck.length){status.textContent='Sorted';done('You sorted all '+index+' cards.');}
    else show();
  }));
  show();
});

register('butterfly','Life cycle|Growing stages|Life cycle clues|Observe development|Survey totals|Survey averages|Compare surveys',ui=>{
  const {y,r,ask,build,caption,photo,scene}=ui;
  if(y>=4&&r%2===0){
    const stages=['Egg','Larva','Pupa','Adult'];
    const clues=[
      ['Embryo develops inside a shell','Caterpillar eats leaves','Chrysalis protects the changing body','Winged butterfly emerges'],
      ['Look under leaves for tiny shells','Look for caterpillar feeding damage','Find a chrysalis attached to a twig','Count butterflies visiting flowers'],
      ['Hatching ends this stage','Repeated moulting allows growth','Body reorganises inside the chrysalis','Winged stage that can reproduce']
    ];
    const order=clues[r/2].map((t,i)=>[stages[i],t]);
    if(y===4)order.splice((r+1)%4,1);
    if(y===6){
      const tests=[
        [['Hatching success','Hatched eggs ÷ total eggs'],['Larval growth','Change in caterpillar mass'],['Time as a pupa','Days from pupation to emergence'],['Adult lifespan','Days lived after emergence']],
        [['Change only temperature','Test the effect of warmth'],['Count at the same time daily','Control time of day'],['Use many plants per group','Reduce the effect of one unusual plant'],['Use equal observation periods','Keep sampling effort constant']],
        [['From 80 eggs to 60 larvae','75% hatch'],['From 60 larvae to 30 pupae','50% reach the next stage'],['From 30 pupae to 24 adults','80% emerge'],['From 80 eggs to 24 adults','30% survive the whole cycle']]
      ];
      ask(['Match each measure to the data it needs.','Match the research decision to its purpose.','Match the counts to the correct survival rates.'][r/2]);
      return ui.match({pairs:tests[r/2],why:r===4?'Divide the ending count by the starting count.':'Check the stage being measured and what the researcher controls.',success:'Your survey record is complete.'});
    }
    ask('Match each butterfly stage with its clue.');
    return ui.match({pairs:order,why:'Think about when it feeds, changes shape or flies.',success:'Egg → larva → pupa → adult.'});
  }
  if(y>=4||y>=2&&r>=3)return survey(ui,'Butterfly sightings',['Creek','Garden','Hill'],'seen','place');
  const stages=y===0?['Egg','Caterpillar','Pupa','Butterfly']:y===1?['Egg','Larva','Chrysalis','Adult']:
    ['Egg on leaf','Larva feeds','Pupa develops','Adult emerges'];
  const i=r%4;
  const items=stages.slice(i).concat(stages.slice(0,i));
  ask('Build the life cycle. Start with “'+items[0]+'”.');
  caption('A female butterfly lays eggs.');
  build({items,cls:'ax-life',why:'An egg hatches into a caterpillar. It forms a chrysalis before the adult emerges.',
    success:items.join(' → ')+'.',auto:y<2,decorate(b,item){
      const n=stages.indexOf(item);
      if(n===3)photo(b,'butterfly','');else ui.make(b,'i','','ax-insect step'+n);
    }});
});
})();
