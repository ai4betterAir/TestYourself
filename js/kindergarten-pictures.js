// Kindergarten picture builders. Each item keeps the task, the changing
// picture and the three pieces of working together, including during review.
(() => {
  const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const copies=(n,fn)=>list(n,fn).join('');
  const art=name=>'<img src="assets/k-maths/art/'+name+'.webp" alt="'+name+'">';
  const colours=['#42b9a4','#ffbc4b','#87b9ff','#ef8870','#b4a1ea'];
  const items=['apple','flower','ball','star','feather'];
  const names=['Circle','Square','Triangle'];
  const solids=['Sphere','Cube','Cylinder'];
  const day=['Morning','Afternoon','Night'];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const cells=(n,html,style='')=>'<div class="kp-cells '+style+'" style="--cols:'+n+'">'+html+'</div>';
  const card=(html,cls='')=>'<span class="kp-card '+cls+'">'+html+'</span>';
  const svg=(w,h,label,body)=>'<svg class="kp-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+body+'</svg>';
  const shape=(i,c=i,tilt=0)=>svg(60,60,names[i],'<g stroke="#123957" stroke-width="2.5" fill="'+colours[c%5]+'" transform="rotate('+tilt+' 30 30)">'+
    ['<circle cx="30" cy="30" r="23"/>','<rect x="10" y="10" width="40" height="40" rx="1"/>','<path d="M30 6L55 51H5Z"/>'][i]+'</g>');
  const iconFor=choice=>{
    const key=choice.toLowerCase();
    if(names.includes(choice))return shape(names.indexOf(choice));
    if(items.includes(key)||solids.includes(choice))return art(key);
    return '';
  };
  function drawSolid(i,hue){
    const tint=colours[hue%5];
    const light='<defs><radialGradient id="kp-light" cx=".31" cy=".24" r=".84"><stop stop-color="#fff"/><stop offset=".4" stop-color="'+tint+'"/><stop offset="1" stop-color="#124368"/></radialGradient></defs>';
    return svg(216,164,'A solid with '+['a curved surface','six flat square faces','two flat circular ends'][i],light+
      '<ellipse cx="109" cy="145" rx="81" ry="10" fill="#09404718"/><g stroke="#163e54" stroke-linejoin="round" stroke-width="2.5">'+
      ['<circle cx="108" cy="80" r="66" fill="url(#kp-light)"/>',
        '<path d="M43 41L106 10L173 41V115L108 150L43 115Z" fill="'+tint+'"/><path d="M43 41L108 72L173 41L106 10Z" fill="#ffffff66"/><path d="M108 72V150L173 115V41Z" fill="#10365944"/>',
        '<path d="M53 32V128A55 20 0 0 0 163 128V32Z" fill="url(#kp-light)"/><ellipse cx="108" cy="32" rx="55" ry="20" fill="'+tint+'"/>'][i]+'</g>');
  }
  function sky(i,v){
    const x=43+v*8;
    return svg(120,98,'Sky scene', '<rect width="120" height="98" rx="12" fill="'+['#ffcb95','#96e1ff','#283565'][i]+'"/>'+
      (i===2?'<circle cx="'+x+'" cy="32" r="20" fill="#fff3be"/><circle cx="'+(x+9)+'" cy="25" r="18" fill="#283565"/><path d="M23 21h8m-4-4v8m65 20h10m-5-5v10" stroke="white" stroke-width="3"/>':
      '<circle cx="'+x+'" cy="'+(i?28:67)+'" r="19" fill="#fff293" stroke="#fa9d10" stroke-width="3"/>')+
      '<path d="M0 64Q42 58 100 80H120V98H0" fill="#489572"/><path d="M0 90Q90 55 120 68V98H0" fill="#84bd63"/>');
  }
  function make(y,key,g,rng,example,inputs){
    const fixed=example?window.KModels[y][g]:null;
    const choose=a=>a[rng(0,a.length-1)];
    const [title,...cues]=window.KCues[key];
    const data=inputs||fixed?.[1],words=fixed?fixed.slice(2):cues;
    const [prompt,...stepText]=words;
    const icon=fixed||inputs?'apple':choose(items);
    let grouping;
    function question(value,sums,picture,choices,activity){
      const answer=String(value);
      if(!choices){
        const pool=[value-2,value-1,value+1,value+2].filter(v=>v>=0&&v<=20);
        const a=pool.splice(rng(0,pool.length-1),1)[0];
        choices=[value,a,choose(pool)];
      }
      // The same picture may be used in more than one step.
      const frames=list(4,i=>picture(i));
      return {key,g,title,grouping,prompt,focus:prompt,answer,choices:choices.map(String),
        visual:frames[0],solved:frames[3],frames,activity,
        narration:fixed?'sprout-'+y+'-'+g:key,
        steps:stepText.map((label,i)=>({label,sum:String(sums[i])}))};
    }
    const images=(n,id=icon,cls='')=>copies(n,()=>card(art(id),cls));
    if(key==='kCount'||key==='kMove'||key==='kTen'){
      const shift=key==='kMove',ten=key==='kTen';
      const n=data?.[0]??(ten?rng(10+Math.max(0,g-7)*2,Math.min(20,14+(g-7)*3)):
        shift?rng(4,8):g===0?rng(0,2):g===6?rng(7,10):rng(g,Math.min(5,g+2)));
      if(!n)return question(0,['Empty','None','0'],()=>'<div class="kp-basket">'+art('basket')+'</div>');
      function layout(moved){
        if(ten){
          const frame=count=>cells(5,images(count)+copies(10-count,()=>card('','blank')),'kp-ten');
          return '<div class="kp-frames">'+frame(10)+(n>10?frame(n-10):'')+'</div>';
        }
        if(shift&&!moved)return cells(3,images(n),'kp-scattered');
        return cells(Math.min(n,n===4?2:5),images(n));
      }
      const sums=ten?[10,n===10?'5 + 5':'10 + '+(n-10),n]:
        shift?[n,'↔',n]:[n===4?2:Math.min(n,5),n===4?'2 + 2':n>5?'5 + '+(n-5):list(n,i=>i+1).join(' · '),n];
      return question(n,sums,s=>layout(shift&&s>=2),undefined,shift?{label:'Move the pictures',frames:[layout(false),layout(true)],toggle:true}:null);
    }
    if(['kNext','kBefore','kBack'].includes(key)){
      const ahead=key==='kNext',back=key==='kBack';
      const x=data?.[0]??(g<3?rng(ahead?1:2,8):rng(9,ahead?19:20));
      const answer=x+(ahead?1:back?-2:-1),mark=ahead?2:back?2:0;
      const line=back?[x,x-1,answer]:[x-1,x,x+1];
      return question(answer,[x,back?x-1:ahead?'+ 1':'− 1',answer],s=>cells(3,line.map((num,i)=>card(i===mark&&s<3?'?':num,
        i===mark&&s===3?'done':num===x?'start':'')).join(''),'kp-path'));
    }
    if(['kCompare','kFewer','kDifference','kLead','kVote'].includes(key)){
      const votes=key==='kLead'||key==='kVote',compare=key==='kCompare'||key==='kFewer';
      const a=data?.[0]??rng(compare?2:4,compare?7:10),b=data?.[1]??rng(1,key==='kVote'||compare?8:a-1);
      const target=data?.[2]??rng(0,1),small=Math.min(a,b);
      const top=votes||fixed||inputs?'apple':choose(['apple','flower','ball']);
      const bottom=votes||fixed||inputs?'star':choose(['star','feather']);
      const who=[cap(top),cap(bottom),'Equal'];
      const result=key==='kVote'?[a,b][target]:compare?who[a===b?2:(key==='kFewer'?a<b:a>b)?0:1]:a-b;
      const row=(id,n,k,s)=>'<div class="kp-pair">'+(votes?card(art(id),key==='kVote'&&target===k?'start':''):'')+
        cells(Math.max(a,b),copies(n,i=>card(votes?'●':art(id),s>=2&&(key==='kVote'?target===k:i>=small)?'start':'')),'kp-match')+'</div>';
      return question(result,key==='kVote'?[who[target],list(result,i=>i+1).join(' · '),result]:[small+' pairs',Math.abs(a-b)+' extra',result],
        s=>'<div class="kp-pairs">'+row(top,a,0,s)+row(bottom,b,1,s)+'</div>',compare?who:undefined);
    }
    if(['kJoin','kTake','kGone','kHidden'].includes(key)){
      const join=key==='kJoin',take=key==='kTake',hidden=key==='kHidden';
      const n=data?(join?data[0]+data[1]:data[0]):rng(g<4?2:Math.min(8,g+1),g<4?5:10);
      const b=data?.[1]??rng(1,take?n:n-1),a=n-b,answer=join?n:a;
      const width=Math.min(5,n);
      if(join)return question(n,[a,'+ '+b,a+' + '+b+' = '+n],
        s=>cells(width,images(a)+images(b,icon,s===3?'done':'start')));
      if(take)return question(a,[n,'− '+b,n+' − '+b+' = '+a],
        s=>cells(width,images(a)+images(b,icon,s>=2?'crossed':'crossed marked')));
      if(hidden){
        const cover=open=>'<div class="kp-whole">'+n+' in all</div>'+cells(width,images(b)+copies(a,i=>
          i<open?card(art(icon),'start'):'<button type="button" class="kp-card covered" aria-label="Lift cover '+(i+1)+'">?</button>'));
        return question(a,[b,list(a,i=>i+b+1).join(' · '),b+' + '+a+' = '+n],s=>cover(s===3?a:0));
      }
      return question(a,[n,b,n+' − '+b+' = '+a],s=>'<div class="kp-whole">'+n+' at first</div>'+cells(width,images(b)+copies(a,()=>card(s===3?'×':'','blank'))));
    }
    if(['kRows','kShare','kLeft'].includes(key)){
      const rows=key==='kRows',left=key==='kLeft';
      const plates=data?(rows?data[0]:data[1]):rng(2,g<3?3:4);
      const each=data?(rows?data[1]:Math.floor(data[0]/plates)):rng(1,Math.min(g<5?3:5,Math.floor((left?11:12)/plates)));
      const total=data?(rows?plates*each:data[0]):plates*each+(left?rng(0,plates-1):0);
      const spare=total-each*plates;
      function deal(n){
        const loose=total-n*plates;
        return (loose?cells(Math.min(loose,6),images(loose),'kp-loose'):'')+
          '<div class="kp-plates" style="--plates:'+plates+'">'+copies(plates,()=>'<div class="kp-plate">'+images(n)+'</div>')+'</div>';
      }
      grouping={a:rows?plates:total,b:rows?each:plates,icon};
      const answer=rows?total:left?spare:each;
      const sums=rows?[plates+' plates',each+' each',Array(plates).fill(each).join(' + ')+' = '+total]:
        left?[each+' each',total-spare+' shared',spare+' left']:[total,plates+' plates',each+' each'];
      return question(answer,sums,s=>deal(rows||s===3||left&&s>=1?each:s===2?1:0),undefined,
        rows?null:{label:'Give one to each',frames:list(each+1,deal)});
    }
    if(key==='kSides'){
      const sides=data?.[0]??rng(g<2?3:4,g<2?4:6),offset=data?.[1]??rng(0,17)*5;
      const xy=list(sides,i=>(offset-(sides===4?135:90)+i*360/sides)*Math.PI/180);
      const point=(t,r=88)=>[110+r*Math.cos(t),108+r*Math.sin(t)];
      const draw=s=>svg(220,216,'Flat shape with a marked corner',
        '<polygon points="'+xy.map(t=>point(t).join(',')).join(' ')+'" stroke="#006051" stroke-width="4" fill="#98dfc4"/>'+
        '<circle cx="'+point(xy[0])[0]+'" cy="'+point(xy[0])[1]+'" r="7" fill="#a94708"/>'+
        (s>=2?xy.map((t,i)=>{
          const [x,y]=point(t+Math.PI/sides,88*Math.cos(Math.PI/sides)-16);
          return '<text x="'+x+'" y="'+(y+6)+'">'+(i+1)+'</text>';
        }).join(''):''));
      return question(sides,['Start',list(sides,i=>i+1).join(' · '),sides+' sides'],draw);
    }
    if(key==='kSolid'){
      const i=data?.[0]??rng(0,2),hue=data?.[1]??rng(0,4);
      return question(solids[i],[['Round','Flat','Round ends'][i],['Rolls','6 faces','Curved side'][i],solids[i]],()=>drawSolid(i,hue),solids);
    }
    if(key==='kPosition'){
      const options=['Star','Flower','Ball'];
      const i=data?.[0]??rng(0,2),j=data?.[1]??rng(0,2);
      const next=choose([1,2]);
      const upper=list(3,k=>options[(i+(k-j+3)*next)%3]);
      return question(options[i],['Apple','↑',options[i]],s=>cells(3,
        upper.map((v,k)=>card(art(v.toLowerCase()),s===3&&j===k?'done':'')).join('')+
        copies(3,k=>card(k===j?art('apple'):'',k===j?'start':'blank'))),options);
    }
    if(key==='kRoute'){
      const up=data?.[0]??rng(0,1),distance=data?.[1]??rng(1,2),index=data?.[2]??rng(0,2);
      const route=[3,4,...(distance===2?[5]:[]),3+distance+(up?-3:3)];
      const letters=['Flower','Apple','Star'],end=route.at(-1);
      const others=letters.filter((_,k)=>k!==index);
      const cellsLeft=list(9,k=>k).filter(k=>!route.includes(k));
      const first=cellsLeft.splice(rng(0,cellsLeft.length-1),1)[0],last=choose(cellsLeft);
      const path='→ '.repeat(distance)+(up?'↑':'↓');
      const objects={[first]:others[0],[last]:others[1],[end]:letters[index]};
      return question(letters[index],['●',path,letters[index]],s=>'<div class="kp-arrows">'+path+'</div>'+cells(3,copies(9,i=>
        card(i===3?'●':objects[i]?art(objects[i].toLowerCase()):'',
          i===3?'origin':s===3&&i===end?'done':s>=2&&route.slice(1,-1).includes(i)?'start':'')),'kp-map'),letters);
    }
    if(key==='kSort'){
      const n=data?.[0]??rng(1,4),m=data?.[1]??rng(2,5),tilt=data?.[2]??rng(0,1);
      const order=list(n+m,i=>i<n?1:choose([0,2]));
      for(let i=order.length-1;i>0;i--){const j=rng(0,i);[order[i],order[j]]=[order[j],order[i]];}
      const pictures=order.map((k,i)=>shape(k,(i+tilt)%5,i===order.indexOf(1)&&tilt?30:0));
      return question(n,['Square',list(n,i=>i+1).join(' · '),n],s=>cells(Math.min(5,n+m),pictures.map((p,i)=>
        card(p,s>=2?(order[i]===1?'done':'dim'):'')).join('')));
    }
    if(key==='kPattern'||key==='kTriple'){
      const triple=key==='kTriple';
      const a=data?.[0]??rng(0,2),b=data?.[1]??choose([0,1,2].filter(t=>t!==a));
      const style=triple?0:(data?.[2]??(g<=4?rng(0,1):rng(2,3)));
      const pattern=triple?[a,b,3-a-b]:style<2?[a,b]:[a,a,b];
      const len=pattern.length,gap=triple?(data?.[3]??rng(0,2)):style===0||style===3?0:style===1?1:2;
      const size=triple?6:len*2+gap+1;
      const missing=triple?len+gap:size-1;
      const tint=fixed?0:rng(0,3);
      const marks=pattern.map(i=>['●','■','▲'][i]);
      const answer=names[pattern[gap]];
      return question(answer,[marks.join(' '),marks.join(' ')+' …',answer],s=>cells(size,copies(size,k=>
        card(k===missing&&s<3?'?':shape(pattern[k%len],pattern[k%len]+tint),
          k===missing?(s===3?'done':'start'):s>=1&&k<len?'highlight':'')),'kp-sequence'),names);
    }
    if(['kMeasure','kLonger'].includes(key)){
      const longer=key==='kLonger',n=data?.[0]??rng(longer?4:2,longer?10:7);
      const m=longer?(data?.[1]??rng(1,n-1)):0;
      const colour=colours[(data?.at(-1)??rng(0,4))%5];
      const strip=(k,c,s)=>'<div class="kp-blocks" style="--cols:'+n+'">'+copies(k,i=>
        '<span style="background:'+c+'">'+(s>=2&&i>=m?i-m+1:'')+'</span>')+'</div>';
      return question(n-m,longer?[n+' and '+m,m+' pairs',n+' − '+m+' = '+(n-m)]:['Start',list(n,i=>i+1).join(' · '),n+' blocks'],
        s=>strip(n,colour,s)+(longer?strip(m,'#c8dbea',s):''));
    }
    if(key==='kMass'){
      const objects=['apple','feather','ball','flower','star'];
      const a=data?.[0]??rng(0,4),b=data?.[1]??choose([0,1,2,3,4].filter(i=>i!==a));
      const weight=[5,1,4,2,3];
      const side=data?.[2]??(weight[a]>weight[b]?0:1),pair=[objects[a],objects[b]],ans=cap(pair[side]);
      const pan=(id,i,s)=>'<div class="kp-pan '+(side===i?'lower':'')+(s>=2&&side===i?' active':'')+'">'+art(id)+'</div>';
      return question(ans,['Balance',side?'Right':'Left',ans],s=>'<div class="kp-scale">'+
        svg(360,172,'Balance. The '+(side?'right':'left')+' pan is lower.',
          '<path d="M146 164H214L180 101Z" fill="#237c74"/><path d="M55 '+(side?77:125)+'L305 '+(side?125:77)+'" stroke="#b06918" stroke-width="9" stroke-linecap="round"/><circle cx="180" cy="101" r="11" fill="#fff4c8" stroke="#956209" stroke-width="4"/>')+
        pan(pair[0],0,s)+pan(pair[1],1,s)+'</div>',[...pair.map(cap),'Equal']);
    }
    if(key==='kDay'){
      const offset=data?.[0]??rng(0,4),gap=data?.[1]??rng(0,2);
      return question(day[gap],['Morning','Afternoon',day[gap]],s=>cells(3,copies(3,i=>
        card(i===gap&&s<3?'?':sky(i,offset),i===gap?(s===3?'done':'start'):'')),'kp-sky'),day);
    }
    throw Error('Unknown Kindergarten method '+key);
  }
  // Short, optional starting check. Invite a child to move the counters,
  // then match sets, find a missing part and share equally.
  function startingCheck(){
    const rng=(lo,hi)=>Math.floor(Math.random()*(hi-lo+1))+lo;
    return [
      [0,'kMove',4,[5]],[1,'kCompare',2,[6,4]],
      [2,'kHidden',8,[9,6]],[4,'kShare',3,[8,2]]
    ].map(([topic,key,g,params])=>({
      q:make(topic,key,g,rng,false,params),
      url:window.mathsPath('K')[topic].href+'&example='+(g+1)
    }));
  }
  window.KPictures={make,iconFor,startingCheck};
})();
