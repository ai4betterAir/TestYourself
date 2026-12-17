// Year 1 uses one set of quantities for the question, diagram, steps and answer.
(() => {
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const repeat=(n,f)=>list(n,f).join('');
  const picture=id=>'<img alt="'+id+'" src="assets/k-maths/art/'+id+'.webp">';
  const pair=(...parts)=>'<div class="yf-pair">'+parts.join('')+'</div>';
  const label=s=>'<div class="yf-label">'+s+'</div>';
  const cue=(s,cls='')=>'<span class="yf-cue '+cls+'">'+s+'</span>';
  const grid=(n,body,cls='')=>'<div class="yf-grid '+cls+'" style="--cols:'+n+'">'+body+'</div>';
  const apple=(style='',icon='apple')=>'<span class="yf-fruit '+style+'">'+picture(icon)+'</span>';
  const fruit=(n,cols=5,style='',icon='apple')=>grid(Math.min(cols,n),repeat(n,()=>apple(style,icon)));
  const frame=(n,tint=0,style='')=>grid(5,repeat(10,i=>i<n?apple(i>=n-tint?'extra':style):'<span class="yf-space"></span>'),'yf-ten');
  const svg=(w,h,alt,body)=>'<svg class="yf-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+alt+'">'+body+'</svg>';
  const txt=(x,y,s,size=18)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+s+'</text>';
  const cents=n=>n+'c';
  const shapeNames=['Circle','Square','Triangle'];
  const shape=i=>svg(60,60,shapeNames[i],['<circle cx="30" cy="30" r="24" fill="#2fa38f"/>','<rect x="7" y="7" width="46" height="46" rx="3" fill="#efa32a"/>','<path d="M30 4L57 54H3Z" fill="#3475b8"/>'][i]);
  const iconFor=s=>shapeNames.includes(s)?shape(shapeNames.indexOf(s)):['Star','Apple','Flower'].includes(s)?picture(s.toLowerCase()):'';
  const wholeTens=n=>Math.floor(n/10)*10;
  function bundles(t,u){
    if(t===1&&u<10)return pair(frame(10),u?fruit(u):'');
    return '<div class="yf-bundles">'+repeat(t,()=>'<div>'+repeat(10,()=>'<i></i>')+'</div>')+
      (u?'<aside>'+repeat(u,()=>'<i></i>')+'</aside>':'')+'</div>';
  }
  function line(points,s,reverse=false){
    const count=points.length,step=360/(count-1);
    return svg(444,113,'Number line starting at '+points[0],
      '<path d="M24 73H420" stroke="#306788" stroke-width="4"/>'+
      repeat(count,i=>{
        const x=42+i*step;
        const known=i===0||s>=i||(i===count-1&&reverse);
        let path='<circle cx="'+x+'" cy="73" r="6" fill="#016e61"/>'+txt(x,104,known?points[i]:'?',23);
        if(i&&s>=i){
          const d=points[i]-points[i-1];
          path+='<path d="M'+(x-step)+' 66q'+step/2+' -65 '+step+' 0l-12 -5" fill="none" stroke="#cd6e13" stroke-width="4"/>'+txt(x-step/2,24,(d>0?'+':'−')+Math.abs(d),22);
        }
        return path;
      }));
  }
  function bar(whole,left,right,cut=.5){
    cut=Math.max(.15,Math.min(.85,cut));
    return '<div class="yf-bar"><strong>'+whole+'</strong><div style="grid-template-columns:'+cut+'fr '+(1-cut)+'fr"><span>'+left+'</span><span>'+right+'</span></div></div>';
  }
  const clockTime=t=>((Math.floor(t/60)+11)%12+1)+':'+(t%60?'30':'00');
  function clock(t){
    return svg(210,210,'Clock with short hand at or just past '+clockTime(t).split(':')[0]+' and minute hand at '+(t%60?6:12),
      '<circle cx="105" cy="105" r="100" fill="#fff" stroke="#007665" stroke-width="6"/>'+
      repeat(12,i=>txt(105+80*Math.sin(i*Math.PI/6),111-80*Math.cos(i*Math.PI/6),i||12))+
      '<path d="M105 105V57" stroke="#12385b" stroke-linecap="round" stroke-width="9" transform="rotate('+t/2+' 105 105)"/>'+
      '<path d="M105 105V37" stroke="#c44c0b" stroke-linecap="round" stroke-width="5" transform="rotate('+6*t+' 105 105)"/><circle cx="105" cy="105" r="6" fill="#10355c"/>');
  }
  function make(topic,key,g,rng,example,inputs){
    const fixed=example?window.Y1Models[topic][g]:null;
    const [title,...cues]=window.Y1Cues[key];
    const [prompt,...labels]=fixed?fixed.slice(2):cues;
    const values=inputs||fixed?.[1];
    const pick=arr=>arr[rng(0,arr.length-1)];
    const take=(arr)=>arr.splice(rng(0,arr.length-1),1)[0];
    let grouping;
    function task(answer,sums,draw,options={},story=''){
      const {choices,activity,unit='',errors=[]}=options;
      let answers=choices;
      if(!answers){
        const step=unit==='c'?5:key==='yDuration'?30:1;
        const pool=[...new Set([...errors,answer-step,answer+step,answer-2*step,answer+2*step].filter(x=>x>=0&&x!==answer))];
        answers=[answer,take(pool),take(pool)].map(x=>x+unit);
      }
      const frames=list(4,s=>(story?label(story):'')+draw(s));
      return {key,g,title,grouping,prompt,focus:prompt,answer:String(answer)+unit,choices:answers.map(String),
        visual:frames[0],solved:frames[3],frames,activity,narration:fixed?'branch-'+topic+'-'+g:key,
        steps:labels.map((label,i)=>({label,sum:String(sums[i])}))};
    }
    if(key==='yBuild'||key==='yBreak'){
      const split=key==='yBreak',n=values?.[0]??(g===0?rng(11,19):g===1?rng(21,48):g===2?rng(11,29):g===3?rng(31,59):rng(51,99));
      const t=Math.floor(n/10),u=n%10,k=values?.[1]??(g<3?t:t-1),ones=n-10*k;
      if(split)return task(ones,[t+' tens + '+u+' ones',k+' × 10 = '+k*10,n+' = '+k*10+' + '+ones],
        s=>label(n+' = '+k*10+' + '+(s===3?ones:'?'))+bundles(s>=2?k:t,s>=2?ones:u)+
          (n===14&&s===3?label("Another way · 7 + 7 = 14"):""),{errors:[u,n]});
      return task(n,[t+' × 10',10*t+' and '+u,10*t+' + '+u+' = '+n],s=>bundles(t,u)+(s>=2?label(t+(t===1?' ten':' tens')+' + '+u+' ones'):''),{errors:[10*u+t,t+u]});
    }
    if(key==='yBigger'||key==='yOrder'){
      const order=key==='yOrder';
      const a=rng(2,8),b=pick([1,2,3,4,5,6,7,8,9].filter(d=>d!==a));
      const set=values||(order?[rng(106,114),rng(98,105),rng(115,120)]:g===4?[10*a+b,10*b+a]:[10*a+b,10*a+a]);
      const sorted=[...set].sort((x,y)=>x-y),answer=sorted[1];
      const vals=order?set:[...set,'Equal'];
      return task(answer,order?[set.join(' · '),sorted.join(' < '),answer]:[set.map(n=>Math.floor(n/10)+' tens').join(' · '),sorted.join(' < '),answer],
        s=>pair(...(order&&s>=2?sorted:set).map(n=>cue(n,s===3&&n===answer?'on':''))),{choices:vals});
    }
    if(key==='yAfter'){
      const x=values?.[0]??(g===7?10*rng(4,9)+9:pick([99,100,101,105,108,109,110,111,115,118,119]));
      const n=x+1;
      return task(n,[x,x+' + 1',n],s=>pair(cue(x-1),cue(x,'gold'),cue(s===3?n:'?',s===3?'on':'')),{errors:[x-1,x+10]});
    }
    if(['yOn','yBond','yDouble','yNear','yMake','yTake','yGap','yInverse','yCompare'].includes(key)){
      const x=key==='yOn'?rng(3,9):key==='yBond'?rng(1,9):key==='yDouble'?rng(3,10):key==='yNear'?rng(2,9):
        key==='yMake'?(g===8?10*rng(1,8):0)+rng(5,9):key==='yTake'?rng(5,10):key==='yCompare'?rng(7,12):rng(7,19);
      const z=10-x%10;
      const [a,b]=values||[x,key==='yOn'?rng(1,3):key==='yBond'?z:key==='yDouble'?x:key==='yNear'?x+1:key==='yMake'?rng(z+1,9):rng(2,Math.min(9,x-1))];
      const sum=a+b,diff=a-b;
      if(key==='yOn')return task(sum,[Math.max(a,b),'+'+Math.min(a,b),a+' + '+b+' = '+sum],s=>pair(fruit(a),cue('+'),fruit(b,5,'extra'))+(s===3?label(sum):''));
      if(key==='yBond')return task(b,[a,'10 − '+a,a+' + '+b+' = 10'],s=>frame(s===3?10:a,s===3?b:0)+label(a+' + '+(s===3?b:'?')+' = 10'));
      if(key==='yDouble'||key==='yNear'){
        const near=key==='yNear';
        return task(sum,[near?b+' = '+a+' + 1':a,a+' + '+a+' = '+2*a,near?2*a+' + 1 = '+sum:sum],
          s=>grid(b,repeat(a,()=>apple())+(near?'<span></span>':'')+repeat(a,()=>apple())+(near?apple(s?'extra':''):''))+
            label((near&&s?a+' + '+a+' + 1':a+' + '+b)+(s===3?' = '+sum:'')),{errors:[2*a,2*b]});
      }
      if(key==='yMake'){
        const tens=wholeTens(a),need=10-a%10,rest=b-need;
        const draw=m=>(tens?label(tens+' +'): '')+pair(frame(a%10+m,m),frame(b-m,0,'gold'))+
          label((a+m)+' + '+(b-m));
        return task(sum,[a+' + '+need+' = '+(a+need),b+' = '+need+' + '+rest,(a+need)+' + '+rest+' = '+sum],
          s=>draw(s>=2?need:0),{activity:{label:'Move one apple',frames:list(need+1,draw)},errors:[a+need,rest]});
      }
      if(key==='yTake')return task(diff,[a,'− '+b,a+' − '+b+' = '+diff],s=>grid(5,repeat(a,i=>apple(i>=diff?(s>=2?'cross out':'cross'):'')))+label(a+' − '+b));
      if(key==='yCompare')return task(diff,[b+' pairs',a+' − '+b,diff+' more'],s=>grid(a,repeat(a,i=>apple(i>=b&&s>=2?'extra':''))+repeat(b,()=>apple('','star'))));
      const inverse=key==='yInverse';
      return task(diff,inverse?[b+' + ? = '+a,b+' + '+diff+' = '+a,a+' − '+b+' = '+diff]:
        [a,b+' + ? = '+a,b+' + '+diff+' = '+a],s=>
          (inverse?label(a+' − '+b+' = ?'):'')+bar(a,b,s===3?diff:'?',b/a));
    }
    if(['yTens','yPlus','yBack','yLess','yMinus','yDistance'].includes(key)){
      const cross=key==='yBack',distance=key==='yDistance',plus=['yTens','yPlus'].includes(key);
      let a,b;
      if(values)[a,b]=values;
      else if(cross){a=(g===4?10:rng(2,8)*10)+rng(1,6);b=rng(a%10+1,9);}
      else if(distance){b=rng(1,6)*10+rng(1,9);a=wholeTens(b)+pick([20,30])+rng(1,9);}
      else if(key==='yPlus'){a=rng(23,57);b=rng(1,3)*10+rng(2,9);}
      else if(key==='yMinus'){a=rng(4,9)*10+rng(3,9);b=rng(1,3)*10+rng(1,a%10);}
      else{a=plus?rng(11,57):rng(51,98);b=10*rng(1,4);}
      const result=plus?a+b:a-b,op=plus?' + ':' − ';
      let points,sums;
      if(distance){
        const low=wholeTens(b)+10,high=wholeTens(a);
        points=[b,low,high,a];
        sums=[b+' + '+(low-b)+' = '+low,low+' + '+(high-low)+' + '+(a-high)+' = '+a,(low-b)+' + '+(high-low)+' + '+(a-high)+' = '+result];
      }else if(cross){
        const mid=wholeTens(a),remaining=b-a%10;
        points=[a,mid,result];
        sums=[a+' − '+a%10+' = '+mid,b+' = '+a%10+' + '+remaining,mid+' − '+remaining+' = '+result];
      }else if(b%10){
        const part=wholeTens(b),mid=plus?a+part:a-part;
        points=[a,mid,result];
        sums=[b+' = '+part+' + '+b%10,a+op+part+' = '+mid,mid+op+b%10+' = '+result];
      }else{
        points=[a,result];
        sums=[b/10+' tens',wholeTens(a)+op+b+' = '+wholeTens(result),wholeTens(result)+' + '+a%10+' = '+result];
      }
      return task(result,sums,s=>label(a+op+b+' = '+(s===3?result:'?'))+line(points,distance?s:cross&&s===1?1:Math.max(0,s-1),distance),{errors:[result+10,result-10]});
    }
    if(['yRows','yPackets','ySkip','yMissingGroups','yShare','yHalf','yRemainder'].includes(key)){
      if(key==='ySkip'){
        const [step,count]=values||[g===3?2:g===5?5:10,rng(4,11)];
        grouping={a:count,b:step};
        const n=count*step;
        return task(n,[step,(count-1)*step,(n-step)+' + '+step+' = '+n],s=>pair(...list(4,i=>cue(i===3&&s<3?'?':n-(3-i)*step,i===3?'gold':''))),{errors:[n+step,n-step]});
      }
      if(key==='yRows'||key==='yPackets'||key==='yMissingGroups'){
        const missing=key==='yMissingGroups',pack=key==='yPackets';
        const size=values?.[1]??(missing?pick([2,3,4,5]):pack?pick([3,4,5,10]):g<=2?2:g<6?5:10);
        const rows=values?(missing?values[0]/size:values[0]):rng(2,g<3?7:6);
        const total=rows*size,ans=missing?rows:total;
        const symbol=fixed||missing||pack?'apple':pick(['apple','flower','star','ball']);
        grouping={a:missing?total:rows,b:size,icon:symbol};
        const diagram=grid(size,repeat(total,i=>apple(Math.floor(i/size)%2?'gold':'',symbol)),'yf-array');
        return task(ans,[missing?size+' in each':rows+' groups',list(rows,i=>(i+1)*size).join(' · '),rows+' × '+size+' = '+total],
          s=>missing&&s<2?pair(cue(total+' apples'),label('÷'),cue(size+' each')):label((pack?rows+' bags':rows+' rows')+' · '+size+' each')+diagram);
      }
      const half=key==='yHalf',left=key==='yRemainder',plates=values?.[1]??(half?2:rng(2,4));
      const n=values?.[0]??(plates*rng(g<3?2:3,Math.min(10,Math.floor(30/plates),g<3?6:10))+(left?rng(0,plates-1):0));
      const each=Math.floor(n/plates),spare=n%plates;
      const symbol=fixed||inputs?'apple':pick(['apple','flower','ball','star']);
      grouping={a:n,b:plates,icon:symbol};
      function deal(k){
        const loose=n-k*plates;
        return (loose?fruit(loose,Math.min(10,Math.ceil(loose/2)+2),'',symbol):'')+
          '<div class="yf-plates" style="--plates:'+plates+'">'+repeat(plates,()=>'<div>'+repeat(k,()=>picture(symbol))+'</div>')+'</div>';
      }
      return task(left?spare:each,left?[each+' each',each*plates+' shared',spare+' left']:
        [n+' '+symbol+'s',plates+' equal groups',n+' ÷ '+plates+' = '+each],
        s=>deal(s===3||left&&s>0?each:s===2?1:0),{activity:{label:'Give one to each',frames:list(each+1,deal)}});
    }
    if(key==='ySides'){
      const [n,angle]=values||[rng(3,g<2?5:8),rng(0,17)*5];
      const point=(i,r)=>{
        const t=(angle-(n===4?135:90)+i*360/n)*Math.PI/180;
        return [110+r*Math.cos(t),108+r*Math.sin(t)];
      };
      return task(n,['Start',list(n,i=>i+1).join(' · '),n+' corners'],s=>svg(220,216,'Shape with a marked starting corner',
        '<polygon points="'+list(n,i=>point(i,92).join(',')).join(' ')+'" fill="#acf0d9" stroke="#006653" stroke-width="4"/>'+
        repeat(s>=2?n:1,i=>'<circle cx="'+point(i,92)[0]+'" cy="'+point(i,92)[1]+'" r="7" fill="#bd500a"/>'+
          (s>=2?txt(point(i,65)[0],point(i,65)[1]+6,i+1):''))));
    }
    if(key==='yFold'){
      const [index,orientation]=values||[rng(0,2),rng(0,1)],letters=['A','B','C'];
      const parts=[pick([25,30,35]),pick([65,70,75])];
      parts.splice(index,0,50);
      return task(letters[index],['2 parts','Same size',letters[index]],s=>pair(...parts.map((v,i)=>
        '<div class="yf-fold">'+svg(110,110,'Rectangle '+letters[i],'<g transform="rotate('+orientation*90+' 55 55)">'+
          '<rect x="5" y="5" width="100" height="100" fill="#ffe4a1"/><rect x="5" y="5" width="'+v+'" height="100" fill="#8adecd"/>'+
          '<path d="M'+(v+5)+' 5v100" stroke="#13375d" stroke-width="3" stroke-dasharray="6 4"/>'+
          (s>=2?'<rect x="'+(5+(v<=50?v:2*v-100))+'" y="5" width="'+Math.min(v,100-v)+'" height="100" fill="#1b5b9580"/>':'')+
          '<rect x="5" y="5" width="100" height="100" fill="none" stroke="#155168" stroke-width="2"/></g>')+
          cue(letters[i],s===3&&i===index?'on':'')+'</div>')),{choices:letters});
    }
    if(key==='yPattern'){
      const first=rng(0,2),last=pick([0,1,2].filter(x=>x!==first));
      const [a,b,c,gap]=values||[first,g===6?first:3-first-last,last,rng(0,2)];
      const pattern=[a,b,c];
      return task(shapeNames[pattern[gap]], [pattern.map(t=>['●','■','▲'][t]).join(' '),'Place '+(gap+1),shapeNames[pattern[gap]]],
        s=>grid(6,repeat(6,i=>cue(i===gap+3&&s<3?'?':shape(pattern[i%3]),s>=2&&i%3===gap?'gold':'')),'yf-pattern'),{choices:shapeNames});
    }
    if(key==='yRoute'){
      const [dx,dy,index]=values||[pick([-1,1])*rng(1,g===7?1:2),pick([-1,1])*rng(1,g===9?2:1),rng(0,2)];
      const choices=['Apple','Star','Flower'],answer=choices[index],x=dx<0?2:0,y=dy<0?0:2;
      const start=3*y+x,end=start+dx-3*dy,route=[start];
      for(let i=0;i<Math.abs(dx);i++)route.push(route.at(-1)+Math.sign(dx));
      for(let i=0;i<Math.abs(dy);i++)route.push(route.at(-1)-3*Math.sign(dy));
      const free=list(9,i=>i).filter(i=>!route.includes(i));
      const map={[end]:answer};
      choices.filter(c=>c!==answer).forEach(c=>map[take(free)]=c);
      const arrows=(dx<0?'← ':'→ ').repeat(Math.abs(dx))+(dy<0?'↓ ':'↑ ').repeat(Math.abs(dy));
      return task(answer,['●',arrows,answer],s=>label(arrows)+grid(3,repeat(9,i=>cue(i===start?'●':map[i]?picture(map[i].toLowerCase()):'',
        i===start?'blue':s===3&&i===end?'on':s>=2&&route.includes(i)&&i!==end?'gold':'')),'yf-map'),{choices});
    }
    if(['yLength','yLonger','yRuler'].includes(key)){
      const ruler=key==='yRuler',long=key==='yLonger';
      const n=rng(4,10);
      const [a,b]=values||(ruler?[rng(1,4),rng(6,12)]:[n,long?rng(1,n-1):rng(0,1)]);
      const result=ruler?b-a:long?a-b:a,total=ruler?b:a;
      const x=i=>24+i*360/total;
      const marks=repeat(total+1,i=>'<path d="M'+x(i)+' 84v17" stroke="#274967" stroke-width="2"/>'+txt(x(i),125,i,17));
      const ribbon=(l,r,y,c)=>'<rect x="'+x(l)+'" y="'+y+'" width="'+(x(r)-x(l))+'" height="23" rx="4" fill="'+c+'"/>';
      const pencil='<path d="M'+x(ruler?a:0)+' 33H364L384 46L364 59H'+x(ruler?a:0)+'Z" fill="#ffca57" stroke="#884b09" stroke-width="2"/><path d="M374 39L384 46L374 53Z" fill="#243b56"/>';
      const blocks=(y,k,s)=>repeat(k,i=>'<rect x="'+x(i)+'" y="'+y+'" width="'+360/total+'" height="33" fill="'+
        (s>=2&&i>=(long?b:ruler?a:0)?'#ffc955':'#e3f5ef')+'" stroke="#085d64" stroke-width="1.5"/>'+(s>=2&&i>=(long?b:ruler?a:0)?txt((x(i)+x(i+1))/2,y+23,i+1-(long?b:ruler?a:0)):''));
      return task(result,ruler?[a,b,b+' − '+a+' = '+result]:long?[a+' blocks',b+' blocks',a+' − '+b+' = '+result]:['Left edge',list(a,i=>i+1).join(' · '),a+' blocks'],
        s=>svg(408,142,ruler?'Pencil from '+a+' to '+b:'Measure the lengths in equal blocks',
          (ruler||!long&&b?pencil:ribbon(0,a,33,'#2377b1'))+blocks(63,total,s)+(long?ribbon(0,b,102,'#e58f25'):ruler?marks:'')));
    }
    if(key==='yMass'||key==='yMassGap'){
      const gap=key==='yMassGap',x=rng(3,9),[a,b]=values||[x,rng(1,gap?x-1:9)],r=gap?a-b:a+b;
      const row=(id,n,s)=>pair(cue('Bag '+id),label('='),grid(Math.max(a,b),repeat(n,i=>cue('',s>=2&&gap&&i>=b?'gold':'')),'yf-cubes'));
      return task(r,['A = '+a,'B = '+b,a+(gap?' − ':' + ')+b+' = '+r],s=>row('A',a,s)+row('B',b,s));
    }
    if(key==='yCups'||key==='yCupsBoth'){
      const both=key==='yCupsBoth',x=rng(4,10),[a,b,c]=values||[x,rng(1,both?8:x-1),rng(1,x)];
      const n=both?a+b-c:a-b;
      const jug=(full,level,s)=>'<div class="yf-jug">'+repeat(full,i=>'<i class="'+(i<level?'water':s===3?'refill':'')+'"></i>')+'</div>';
      return task(n,both?[a+' + '+b+' = '+(a+b),'− '+c,a+b+' − '+c+' = '+n]:[a+' cups',b+' cups',a+' − '+b+' = '+n],
        s=>both?pair(jug(a,s>=2?a-c:a,0),jug(b,b,0))+label('Pour out '+c+(c===1?' cup':' cups')):jug(a,b,s)+label('Each space holds 1 cup'));
    }
    if(key==='yCoins'){
      const coins=values||list(2+Math.floor(g/2),()=>pick(g<2?[5,10,20]:[5,10,20,50]));
      const ordered=[...coins].sort((a,b)=>b-a);
      const totals=ordered.map((_,i)=>ordered.slice(0,i+1).reduce((a,b)=>a+b));
      const n=totals.at(-1);
      return task(n,[cents(ordered[0]),totals.join(' → '),cents(n)],s=>pair(...(s?ordered:coins).map(v=>'<span class="yf-coin">'+cents(v)+'</span>')),{unit:'c',errors:[n-5,n+10]});
    }
    if(['yBuy','yChange','yPriceGap','yShop'].includes(key)){
      const buy=key==='yBuy',gap=key==='yPriceGap',shop=key==='yShop';
      const x=shop?100:gap?rng(8,19)*5:buy?rng(2,9)*5:pick([50,100]);
      const [a,b,c]=values||[x,5*rng(1,buy?9:shop?9:x/5-1),rng(1,9)*5];
      const result=shop?a-b-c:buy?a+b:a-b;
      const paid=a===100?'$1':cents(a);
      const tags=buy?['Pencil '+cents(a),'Card '+cents(b)]:gap?['Book '+cents(a),'Pen '+cents(b)]:['Pay '+paid,(fixed&&key==='yChange'&&g===7?'Pencil ':'Card ')+cents(b),...(shop?['Pen '+cents(c)]:[])];
      const next=Math.ceil(b/10)*10;
      return task(result,shop?[cents(a),b+' + '+c+' = '+(b+c),a+' − '+(b+c)+' = '+cents(result)]:gap?[cents(a),cents(b),a+' − '+b+' = '+cents(result)]:
        buy?[cents(a),b+' = '+wholeTens(b)+' + '+b%10,a+' + '+b+' = '+cents(result)]:
        [cents(b),[...new Set([b,next,...list((a-next)/10,i=>next+10*(i+1))])].join(' → '),a+' − '+b+' = '+cents(result)],
        s=>pair(...tags.map((v,i)=>cue(v,s===i+1?'gold':''))),{unit:'c',errors:[result+5,result-10]});
    }
    if(['yClock','yLater','yDuration'].includes(key)){
      const read=key==='yClock',duration=key==='yDuration';
      const [h,m,d=0]=values||[rng(1,12),read?(g<3?0:30):pick([0,30]),read?0:duration?pick([30,60,90,120]):g<8?30:60];
      const t=h*60+m,to=t+d,answer=clockTime(to);
      const face=clock(t);
      if(duration)return task(d,[clockTime(t),d/30+' half hours',d/30+' × 30 = '+d+' min'],()=>pair(face,label('→'),clock(to)),{errors:[d+30,d-30]});
      return task(answer,read?[m+' min','Hour '+h,answer]:[clockTime(t),'+'+d+' min',answer],
        s=>read?face:pair(face,label('+'+d+' min'),s>=2?clock(to):cue('?')),
        {choices:[answer,clockTime(to+pick([-30,30])),clockTime(to+pick([-60,60]))]},read&&!fixed?pick(['School bell','Bus stop','Story time','Snack time']):'');
    }
    if(['yVotes','yVoteTotal','yVoteGap','yBar','yBarTotal','yBarGap','yVoteLost','yVoteMore'].includes(key)){
      const single=key==='yVotes'||key==='yBar',lost=key==='yVoteLost',more=key==='yVoteMore',gap=key.endsWith('Gap');
      const x=lost?rng(8,20):rng(gap?4:1,10),[a,b,c]=values||[x,rng(1,gap||lost?x-1:10),more?rng(1,5):rng(0,1)];
      const n=single?[a,b][c]:gap||lost?a-b:more?a+b+c:a+b;
      const row=(id,k,i,s)=>pair(cue(picture(id),single&&i===c?'gold':''),grid(Math.max(a,b),repeat(k,j=>'<i class="'+(gap&&s>=2&&j>=b?'extra':'')+'"></i>'),'yf-votes'));
      const bars=s=>svg(310,215,'Apples and stars, one vote per space',
        repeat(11,j=>txt(24,181-16*j,j,14)+'<path d="M42 '+(176-16*j)+'H300" stroke="#96bdba"/>')+
        [a,b].map((v,i)=>'<rect x="'+(76+i*123)+'" y="'+(176-16*v)+'" width="58" height="'+(16*v)+'" fill="'+(i?'#e7a62b':'#12937e')+'" stroke="#103455" stroke-width="'+(single&&i===c?4:1)+'"/>'+txt(105+i*123,202,(single&&i===c?'● ':'')+(i?'Stars':'Apples'))+(s>=2?txt(105+i*123,171-v*16,v,15):'')).join(''));
      const sums=single?[c?'Stars':'Apples','1 space = 1 vote',n+' votes']:more?[a+' + '+b+' = '+(a+b),'+'+c,a+b+' + '+c+' = '+n]:
        [lost?a+' votes':a,b,a+(gap||lost?' − ':' + ')+b+' = '+n];
      return task(n,sums,s=>lost?bar(a+' votes',b+' apples',s===3?n+' stars':'? stars',b/a):
        key.startsWith('yBar')?bars(s):row('apple',a,0,s)+row('star',b,1,s)+(more?label('+'+c+' new votes'):''));
    }
    const story={
      yCollect:['Start','Picked',1],yGive:['Start','Gave away',-1],yFind:['All apples','Red',-1],
      yMore:['Box','Extra in basket',1],yStart:['Picked','Now',-1],yLost:['Gave away','Now',1],
      yTwo:['Start','Picked','Gave away'],yUndo:['Picked','Gave away','Now']
    }[key];
    if(story){
      const start=key==='yStart'||key==='yLost',undo=key==='yUndo',two=key==='yTwo';
      const x=rng(4,g<4?12:19);
      const [a,b,c]=values||[x,start?x+rng(2,12):rng(2,x-1),undo?rng(21,55):rng(1,x)];
      const plus=story[2]===1,mid=undo?c+b:a+b;
      const n=two?mid-c:undo?mid-a:plus?a+b:start?b-a:a-b;
      const text=story.filter(t=>typeof t==='string').map((v,i)=>v+' '+[a,b,c][i]).join(' · ');
      const whole=plus?n:start?b:a,left=plus?(start?b:a):(start?a:b);
      const sums=two?['+'+b,a+' + '+b+' = '+mid,mid+' − '+c+' = '+n]:
        undo?[c+' + '+b+' = '+mid,mid+' − '+a,n+' + '+a+' − '+b+' = '+c]:
        [start?b:a,(plus?'+ ':'− ')+(start?a:b),(start?b:a)+(plus?' + ':' − ')+(start?a:b)+' = '+n];
      return task(n,sums,s=>two||undo?pair(...(undo?['?', '+'+a,'−'+b,c]:[a,'+'+b,'−'+c,'?']).map(v=>cue(v==='?'&&s===3?n:v,v==='?'?'gold':''))):
        bar(plus?(s===3?n:'?'):whole,left,plus?(start?a:b):(s===3?n:'?'),left/whole),{},text);
    }
    throw Error('Unknown Year 1 skill '+key);
  }
  function startingCheck(){
    const rng=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    return [[0,2,[14,1]],[0,4,[41,14]],[1,5,[9,6]],[2,5,[15,6]]].map(([topic,g,values])=>{
      const unit=window.mathsPath('1')[topic];
      return {q:make(topic,unit.methods[g],g,rng,false,values),url:unit.href+'&example='+(g+1)};
    });
  }
  // Keep interactive state inside the displayed question. A new question
  // replaces its own controls and never carries counters or hints forward.
  function mount(figure,q,step,mode){
    if(mode==='test'||mode==='check')return;
    let host=figure;
    const marked=new Set();
    function bind(){
      host.querySelectorAll('.yf-fruit:not(.cross),.yf-coin,.yf-votes i').forEach((item,i)=>{
        item.tabIndex=0;
        item.setAttribute('role','button');
        item.setAttribute('aria-label',(item.querySelector('img')?.alt||item.textContent||'Vote')+' '+(i+1));
        const refresh=()=>item.setAttribute('aria-pressed',String(marked.has(i)));
        item.onclick=()=>{if(marked.has(i))marked.delete(i);else marked.add(i);refresh();};
        item.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();item.click();}};
        refresh();
      });
    }
    if(q.activity){
      const {frames,label}=q.activity;
      let pos=Math.max(0,frames.indexOf(q.frames[step]));
      host=document.createElement('div');
      host.className='yf-stage';
      host.append(...figure.childNodes);
      const action=document.createElement('button');
      action.type='button';action.className='yf-action';
      const update=()=>action.textContent=pos===frames.length-1?'Start again':label;
      action.onclick=()=>{
        pos=(pos+1)%frames.length;
        host.innerHTML=frames[pos];
        marked.clear();
        bind();
        update();
      };
      update();
      figure.append(host,action);
    }
    bind();
  }
  window.YearOne={make,startingCheck,mount,iconFor};
})();
