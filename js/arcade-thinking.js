'use strict';
(()=>{
const {register}=AcornArcade;
register('memory','Match pictures|Match sums|Make a pair|Multiplication facts|Division facts|Fractions and decimals|Percentage pairs',
({r,y,scene,make,btn,mix,at,seq,photo,ask,hint,caption,ping,done})=>{
  const animals=mix(['cat','duck','whale','zebra','fox','koala','bee','dog','cow','rabbit']);
  const count=at(r<2?2:3,3,4,4,5,6,6);
  const pairs=seq(count,i=>{
    const a=i+2+r;
    return at([animals[i],animals[i]],[a+' + 2',a+2],[a+' + '+(9+r),a+9+r],
      [a+' × '+(r+3),a*(r+3)],[a*(4+r)+' ÷ '+(4+r),a],[a+'/20',(a/20).toFixed(2)],
      [[10,20,25,50,75][r]+'% of '+(a*20),a*[2,4,5,10,15][r]]);
  });
  ask(!y?'Turn over two cards. Match the animals.':'Match each calculation with its value.');
  const counter=caption('Pairs  0 / '+count);
  const tiles=make(scene,'div','','ax-flips');
  tiles.style.setProperty('--cols',count===2?2:count===3?3:count===5?5:4);
  let first=null,locked=false,found=0;
  mix(pairs.flatMap((pair,id)=>pair.map(value=>({id,value})))).forEach(({id,value},i)=>{
    const card=btn(tiles,'',()=>{
      if(locked||first?.card===card)return;
      card.classList.add('flipped');card.removeAttribute('aria-label');
      card.textContent=y?value:'';
      if(!y)photo(card,value);
      if(!first){first={card,id,hide};return;}
      const previous=first;first=null;
      if(previous.id===id){
        card.disabled=previous.card.disabled=true;
        [card,previous.card].forEach(b=>b.classList.add('ax-hit'));
        ping(++found);counter.textContent='Pairs  '+found+' / '+count;
        if(found===count)done('You found all '+count+' pairs!');
        else hint('A match! Find another.');
      }else{
        locked=true;
        hint('Remember where they are. Try another pair.');
        setTimeout(()=>{previous.hide();hide();locked=false;},1100);
      }
    },'ax-card');
    function hide(){
      card.classList.remove('flipped');card.textContent='?';
      card.setAttribute('aria-label','Turn over card '+(i+1));
    }
    hide();
  });
});
register('patterns','Picture patterns|Repeating groups|Growing patterns|Find the step|Multiply and add|Changing differences|Square patterns',
({r,y,ask,scene,make,bar,seq,random,photo,build,at})=>{
  const start=2+random(4),step=2+r;
  const loop=(y===0?['AB','AB','AAB','ABB','ABC']:['ABB','AAB','ABC','ABBC','ABAC'])[r];
  const pics=['ant','bee','frog','duck','cat'];
  const terms=seq(7,i=>at(pics[(loop.charCodeAt(i%loop.length)-65+r)%5],pics[(loop.charCodeAt(i%loop.length)-65+r)%5],
    start+i*step,start+i*(step+3),2**i*start+step,start+i*(i+1),start*(i+1)**2+step));
  const model=bar('ax-pattern',scene);
  function draw(p,t){if(y<2){p.textContent='';photo(p,t);}}
  terms.slice(0,5).forEach(t=>{const p=make(model,'b',t);draw(p,t);});
  ask('What comes next? Add the next two '+(y<2?'pictures.':'numbers.'));
  const items=terms.slice(5),pool=items.concat(y<2?pics.filter(t=>!items.includes(t)).slice(0,2):[items[0]+1,items[1]-1]);
  const clue=at('Look for the smallest repeating group.','Find where the picture group starts again.','Compare two neighbours.','Look for a constant difference.','Subtract '+step+' from every number. Now look for doubling.','Look at the jumps between terms.','First subtract '+step+'. Then divide by '+start+'.');
  build({items,pool,why:clue,decorate:draw,auto:true,success:y<2?'The repeating group is '+[...loop].map(ch=>pics[(ch.charCodeAt(0)-65+r)%5]).join(', ')+'.':
    terms.join(', ')+'. '+(y<4?'Add '+(y===2?step:step+3)+' each time.':y===4?'Double each term and subtract '+step+'.':y===5?'Add 2, then 4, then 6 and so on.':'Multiply each square number by '+start+', then add '+step+'.')});
});

register('spot','Compare pictures|Find the change|Compare digits|Place value|Near matches|Decimal differences|Fraction equivalence',
({y,r,scene,ask,seq,make,btn,mix,at,random,photo,done,hint,ping,miss,caption})=>{
  const cols=y<2?3:4, count=cols*(y<3?2:3);
  const targets=mix(seq(count)).slice(0,at(1,2,2,3,3,4,4)+(r>=3?1:0));
  const animals=['fox','rabbit','dog','cow','duck','bird'];
  ask(y===6?'Find the fractions in the lower grid that changed value.':'Find the changes in the lower grid.');
  const status=caption(targets.length+' to find');
  const grid=()=>{let g=make(scene,'div','','ax-compare');g.style.setProperty('--cols',cols);return g;};
  const top=grid(),bottom=grid();
  let remaining=targets.length;
  seq(count,i=>{
    const a=1+random(8),v=(10**Math.min(y,4))+random(7*10**Math.min(y,4)),div=5+r;
    const changed=targets.includes(i);
    const val=lower=>{
      const delta=lower&&changed?1:0;
      if(!y)return animals[(a+delta)%animals.length];
      if(y===6)return lower?(a*2+delta)+'/'+(div*2):a+'/'+div;
      if(y===5)return ((v+delta*10**(i%3))/100).toFixed(2);
      if(y===1)return String(a+delta);
      return String(Math.floor(v/10)+delta*10**(i%Math.max(1,y-1)));
    };
    const t=make(top,'b',val(false));
    const b=btn(bottom,val(true),b=>{
      if(!changed)return miss(y===6?'Double both numerator and denominator to test for equality.':'Compare it with the same position above.',b);
      b.disabled=true;b.classList.add('ax-hit');t.classList.add('ax-hit');ping(remaining);
      status.textContent=(--remaining)+' left';
      if(!remaining)done(y===6?'All changed values found. Equivalent fractions name the same amount.':'Every difference found!');
      else hint('Good spotting. Keep going.');
    });
    if(!y){t.textContent=b.textContent='';photo(t,val(false));photo(b,val(true));}
    b.setAttribute('aria-label','Position '+(i+1)+', '+val(true));
  });
});

register('bridge','Build a path|Combine lengths|Measure in metres|Exact lengths|Plan a sum|Decimal lengths|Mixed units',
({y,r,at,mix,seq,scene,bar,make,btn,ask,caption,done,hint,miss,ping})=>{
  const count=at(3,4,5,6,7,7,8),unit=y===6?100:y===5?10:1;
  const pieces=mix(seq(count,i=>y===0?1:y===6?(i+2)*15+5*r:i+1+r));
  const goal=y===0?Math.min(3,1+r%3):mix(pieces).slice(0,at(1,2,2,3,3,4,4)).reduce((a,b)=>a+b,0);
  const label=n=>y===0?n+' blocks':Number((n/unit).toFixed(2))+' m';
  ask(y?'Build a bridge exactly '+label(goal)+' long. Use each piece once at most.':'Place '+goal+(goal===1?' block':' blocks')+' to reach the other bank.');
  const tag=caption(''),deck=make(scene,'div','','ax-span');
  const truck=make(deck,'span','','ax-truck');
  truck.innerHTML='<svg viewBox="0 0 86 49" aria-hidden="true"><path fill="#ff962e" d="M4 4h44v34H4zM48 12h18l16 16v10H48z"/><path fill="#d3fbff" d="M53 16h11l10 11H53Z"/><path stroke="#993e19" stroke-width="5" d="M1 37h83"/><g fill="#192f47" stroke="#fff" stroke-width="3"><circle cx="17" cy="39" r="8"/><circle cx="65" cy="39" r="8"/></g></svg>';
  const tray=bar('ax-planks'),controls=bar('ax-tools'),used=[];
  const undo=btn(controls,'Undo',()=>{const piece=used.pop();piece.segment.remove();piece.b.disabled=false;update();});
  function update(){
    const sum=used.reduce((s,p)=>s+p.n,0);
    undo.disabled=!used.length;tag.textContent=label(sum)+' / '+label(goal);
    truck.style.left=sum/goal*100+'%';
    if(sum===goal)done(y?'Across safely! '+used.map(p=>p.n/unit).join(' + ')+' = '+label(goal)+'.':'Across safely!');
    else hint(y?'Still needed: '+label(goal-sum)+'.':'Tap the wooden blocks to build a path.');
  }
  pieces.forEach((n,i)=>btn(tray,y===0?'+ 1':y===6&&i%2?n+' cm':label(n),b=>{
    if(used.reduce((s,p)=>s+p.n,0)+n>goal)return miss('That piece is too long. Undo a piece or choose a shorter one.',b);
    b.disabled=true;
    const segment=make(deck,'i');segment.style.width=n/goal*100+'%';
    used.push({n,b,segment});ping(used.length);update();
  }));
  update();
});

function route(robot){
  return ({y,r,at,mix,seq,scene,make,bar,btn,ask,caption,miss,hint,ping,done})=>{
    const size=at(3,4,4,5,5,6,7);
    const start=(size-1)*size,goal=size-1,delta=[-size,1,size,-1];
    // Reserve a complete route before placing obstacles and ordered checkpoints.
    const path=[start];
    const dirs=mix([...seq(size-1,()=>0),...seq(size-1,()=>1)]);
    for(const dir of dirs)path.push(path.at(-1)+delta[dir]);
    const via=y===0&&r<3?[]:y<4?[path[size-1]]:y<6?[path[2],path.at(-3)]:[path[2],path[size-1],path.at(-3)];
    const walls=mix(seq(size*size).filter(i=>!path.includes(i))).slice(0,Math.min(2+y*2+r,(size-1)**2));
    let pos=start,taken=0,busy=false,queue=[],moves=0;
    const message=via.length?'Collect '+(via.length===1?'the key':'keys 1 to '+via.length+' in order')+' and reach the flag.':'Reach the flag.';
    const challenge=y>=4?' Use exactly '+dirs.length+' moves.':'';
    ask((robot?'Plan the arrows and press Run. ':'Move with the arrows. ')+message+challenge);
    const status=caption('');
    const map=make(scene,'div','','ax-map');
    map.style.setProperty('--cols',size);
    const cells=seq(size*size,i=>make(map,'div'));
    const tape=robot?make(board,'div','','ax-tape'):null;
    const controls=bar('ax-pad'),tools=bar('ax-tools');
    const arrows=['↑','→','↓','←'];
    const buttons=arrows.map((text,i)=>{
      const b=btn(controls,text,()=>{
        if(busy)return;
        if(!robot)return move(i);
        if(queue.length>=2*size)return miss('Press Run or remove an arrow first.');
        queue.push(i);paint();ping(queue.length);
      });
      b.setAttribute('aria-label',['Up','Right','Down','Left'][i]);return b;
    });
    const reset=btn(tools,'Restart route',()=>{
      if(busy)return;
      pos=start;taken=0;queue=[];moves=0;paint();hint('');
    });
    if(robot){
      btn(tools,'Undo',()=>{if(!busy){queue.pop();paint();}});
      btn(tools,'Run',async()=>{
        if(busy)return;
        if(!queue.length)return miss('Choose an arrow first.');
        busy=true;
        while(queue.length&&map.isConnected){
          await new Promise(resolve=>setTimeout(resolve,220));
          if(!move(queue.shift()))break;
        }
        queue=[];busy=false;paint();
      },'primary');
    }
    function paint(){
      if(tape)tape.textContent=queue.map(i=>arrows[i]).join(' ')||'Add arrows below';
      status.textContent='Moves '+moves+(y>=4?' / '+dirs.length:'')+(via.length?'   •   Keys '+taken+' / '+via.length:'');
      cells.forEach((cell,i)=>{
        const key=via.indexOf(i);
        const type=i===pos?robot?'bot':'bunny':i===goal?'flag':walls.includes(i)?'rock':key>=taken?'key':'path';
        cell.className='ax-'+type;
        cell.textContent=type==='key'?String(key+1):'';
        cell.setAttribute('aria-label','Row '+(Math.floor(i/size)+1)+', column '+(i%size+1)+', '+type+(type==='key'?' '+(key+1):''));
      });
    }
    function move(i){
      const next=pos+delta[i];
      if(!cells[next]||Math.abs(next%size-pos%size)>1||walls.includes(next)){
        miss('Blocked. Choose another direction.');return false;
      }
      if(next===goal&&taken!==via.length){miss('Find key '+(taken+1)+' first.');return false;}
      if(y>=4&&moves>=dirs.length){miss('Restart the route and look for a shorter path.');return false;}
      moves++;pos=next;
      if(pos===via[taken]){taken++;ping(taken);}
      paint();
      if(pos===goal){done('Route complete in '+moves+' moves!');return false;}
      hint(y>=4&&moves===dirs.length?'Restart and find a shorter route.':taken<via.length?'Head to key '+(taken+1)+'.':'Head to the flag.');
      return true;
    }
    paint();
  };
}
register('robot','First commands|Plan a route|Sequence moves|Code a path|Shortest programs|Ordered checkpoints|Optimise a program',route(true));
register('maze','Find a path|Collect a key|Follow a route|Navigate obstacles|Shortest path|Collect in order|Plan three checkpoints',route(false));
})();
