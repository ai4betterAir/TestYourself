// The same model supplies the visual, the narrated steps and the answer.
(() => {
  const placeNames=['ones','tens','hundreds','thousands','ten-thousands','hundred-thousands','millions'];
  const numberFormat=new Intl.NumberFormat('en-AU',{maximumFractionDigits:4});
  const fmt=n=>numberFormat.format(n);
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const svg=(w,h,alt,html)=>`<svg viewBox="0 0 ${w} ${h}" class="mg-svg" role="img" aria-label="${alt}">${html}</svg>`;
  const tiles=(values,index=-1)=>'<div class="mg-tiles">'+values.map((v,i)=>`<span class="${i===index?'gold':'mint'}">${v}</span>`).join('')+'</div>';
  const strip=(d,a,b=0)=>`<div class="mg-strip" role="img" aria-label="${a+b} of ${d} parts shaded">${repeat(d,i=>'<i class="'+(i<a?'green':i<a+b?'yellow':'')+'"></i>')}</div>`;
  const blocks=(r,c,k=0,cls='')=>`<div class="mg-array ${cls}" role="img" aria-label="${r} rows of ${c}" style="--c:${c};--r:${r}">${repeat(r*c,i=>'<i class="'+((cls==='hundred'?i<k:i%c<k)?'yellow':'green')+'"></i>')}</div>`;
  const dollars=c=>'$'+(c/100).toFixed(2);
  function dial(angle,straight=false,parts=0){
    const radians=angle*Math.PI/180, x=100+78*Math.cos(radians),y=100-78*Math.sin(radians);
    return svg(200,straight?116:200,'Angle measured from the right, anticlockwise',
      (straight?'<path d="M12 100H188" stroke="#102950" stroke-width="4"/>':'<circle cx="100" cy="100" r="78" fill="white" stroke="#0e5272" stroke-width="3"/>')+
      `<path d="M100 100H178 A78 78 0 ${angle>180?1:0} 0 ${x} ${y}Z" fill="#80dabc" stroke="#006553" stroke-width="3"/>`+
      repeat(parts,i=>`<path d="M100 100H178" transform="rotate(${i*360/parts} 100 100)" stroke="#09294c" stroke-width="2"/>`)+
      (straight?`<text x="145" y="92">${angle}°</text><text x="55" y="92">?</text>`:''));
  }
  function grid(x,y,u,v,worked){
    return svg(260,226,'Point at '+x+', '+y,
      repeat(11,j=>`<path d="M30 ${198-18*j}h180M${30+18*j} 18v180" stroke="#a5bdb7"/><text x="16" y="${203-18*j}">${j}</text><text x="${30+18*j}" y="218">${j}</text>`)+
      `<circle cx="${30+x*18}" cy="${198-y*18}" r="6" fill="#064c87"/>`+
      (worked?`<path d="M${30+x*18} ${198-y*18}h${u*18}v-${v*18}" fill="none" stroke="#006759" stroke-width="4"/><circle cx="${30+(x+u)*18}" cy="${198-(y+v)*18}" r="7" fill="#c05600"/>`:''));
  }
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const fraction=(a,b)=>{
    const g=gcd(a,b);
    return b===g?String(a/g):a/g+'/'+b/g;
  };
  const factors=x=>Array.from({length:x},(_,j)=>j+1).filter(t=>x%t===0);
  const decimal=x=>Number(x.toFixed(5));
  const pretty=x=>typeof x==='number'?fmt(decimal(x)):String(x);
  const money=x=>'$'+x.toFixed(2);
  const icons=['apple','ball','star','flower','feather'];
  function objects(n,id,marked=0,cross=false){
    const icon=icons[id%icons.length];
    return '<div class="sg-pictures" style="--n:'+Math.min(n,n>10?10:5)+'" role="img" aria-label="'+n+' objects, '+marked+' marked">'+
      repeat(n,i=>'<span class="'+(i<n-marked?'':cross?'removed':'new')+'"><img alt="" src="assets/k-maths/art/'+icon+'.webp"></span>')+'</div>';
  }
  const clock=(h,m)=>svg(210,210,'Clock face, hour hand near '+h+', minute hand at '+(m||60)/5,
    '<circle cx="105" cy="105" r="101" fill="white" stroke="#006659" stroke-width="4"/>'+
    repeat(12,i=>'<text x="'+(105+82*Math.sin(i*Math.PI/6))+'" y="'+(110-82*Math.cos(i*Math.PI/6))+'">'+(i||12)+'</text>')+
    '<path d="M105 105V55" stroke="#112e58" stroke-width="8" transform="rotate('+(30*h+m/2)+' 105 105)"/>'+
    '<path d="M105 105V36" stroke="#b95600" stroke-width="5" transform="rotate('+6*m+' 105 105)"/><circle cx="105" cy="105" r="5" fill="#112e58"/>');
  const stamp=(h,m)=>((h-1+Math.floor(m/60))%12+1)+':'+String(m%60).padStart(2,'0');
  // A seed makes a given model reproducible. A test uses a new seed on every start.
  function generator(seed){
    let state=seed>>>0;
    return (low,high)=>{
      state=(Math.imul(1664525,state)+1013904223)>>>0;
      return low+Math.floor((state/4294967296)*(high-low+1));
    };
  }
  // Only the first item at each position is a worked example. The two
  // pilots have fixed data paired with number-specific audio recordings.
  const divisionModels=[[6,8],[8,12],[3,123],[8,117],[12,104],[24,136],[12,21,7,'books'],[12,104,5,'cards'],[12,104,5,'pens'],[100,12,90,14,7]];
  const percentageModels=[[2,1,40],[4,1,80],[20,7,240],[10,60],[25,90],[25,80],[35,160],[20,80],[25,180],[35,320]];
  function build(y,key,g,rand,model){
    const [title,focus,...instructions]=window.MathsCoach[key]||window.MathsMethods[key];
    const pick=a=>a[rand(0,a.length-1)];
    const icon=rand(0,4);
    const level=Math.max(0,y-3);
    const division=model&&y===5&&['divide','splitDivide','remain','pack','offer'].includes(key)&&model==='divide'?divisionModels[g]:null;
    const percent=model==='percent'&&y===6?percentageModels[g]:null;
    const sequence=(size,fn)=>Array.from({length:size},(_,i)=>fn(i));
    // Numeric distractors model place errors and off-by-one slips. Vary the
    // numerical rank as well as the button positions.
    let grouping;
    function item(prompt,value,work,visual,solved=visual,options,unit=''){
      const answer=pretty(value)+unit;
      if(!options){
        const delta=Number.isInteger(value)?1:0.01;
        const shift=Number.isInteger(value)&&value>=15?pick([2,5,10]):2*delta;
        const sign=value<shift?1:pick([-1,1]);
        const dir=value<delta?1:pick([-1,1]);
        options=[value,value+sign*shift,value+dir*delta].map(t=>pretty(t)+unit);
      }
      const choices=[...new Set(options.map(pretty))];
      if(choices.length!==3||!choices.includes(answer))throw Error('Bad options '+key+' '+choices+' '+answer);
      return {key,g,title,grouping,focus,prompt,answer,choices,visual,solved,
        narration:division?'div5-'+g:percent?'pct6-'+g:key,
        steps:instructions.map((label,j)=>({label,sum:String(work[j])}))};
    }
    if(key==='count'){
      const n=rand(2*g+1,2*g+2),top=n>10?10:Math.min(5,n);
      return item('How many can you count?',n,[top,n>top?top+' + '+(n-top):'One row',n],objects(n,icon),objects(n,icon,n-top));
    }
    if(key==='next'||key==='before'){
      const d=key==='next'?1:-1, x=y===0?rand(2,Math.min(19,11+g*2)):rand(58,119);
      return item('What comes '+(d===1?'after ':'before ')+x+'?',x+d,[x,x+(d===1?' + 1':' − 1'),x+d],
        tiles(d===1?[x-1,x,'?']:['?',x,x+1]),tiles([x-1,x,x+1],1+d));
    }
    if(key==='join'||key==='take'||key==='gap'){
      const limit=y===0?10:20, total=rand(Math.min(limit-2,3+Math.floor(g*0.8)),Math.min(limit,6+2*g+y*2)),a=rand(1,total-1),b=total-a;
      const pic=objects(total,icon,b,key==='take');
      if(key==='join')return item('How many altogether?',total,[a,'Add '+b,a+' + '+b+' = '+total],pic);
      if(key==='take')return item('How many are left?',a,[total,'Take away '+b,total+' − '+b+' = '+a],pic);
      return item('There are '+a+'. How many more make '+total+'?',b,[total,a,a+' + '+b+' = '+total],strip(total,a),strip(total,a,b));
    }
    if(key==='groups'||key==='share'){
      const rows=rand(2,y===0?4:y===1?5:Math.min(5,g+2));
      const size=rand(1,Math.min(y===0?4:y===1?7:10,Math.floor((y===0?12:y===1?35:50)/rows)));
      const total=rows*size,model=blocks(rows,size,0,'c'+icon);
      if(key==='groups')return item('How many dots altogether?',total,[rows+' rows',size+' in each',Array(rows).fill(size).join(' + ')+' = '+total],model);
      return item('Share '+total+' equally among '+rows+' groups. How many in each?',size,[total,rows+' groups',rows+' × '+size+' = '+total],total<=20?objects(total,icon):tiles([total,'÷',rows]),model);
    }
    if(key==='tens'){
      const x=y===1?(g<=2?rand(11,49):g===3?rand(50,99):rand(100,120)):g<1?rand(11,99):rand(100,999),h=Math.floor(x/100),t=Math.floor(x/10)%10,u=x%10;
      const pic=h?tiles([h+(h===1?' hundred':' hundreds'),t+(t===1?' ten':' tens'),u+(u===1?' one':' ones')]):repeat(t,()=>'<div class="sg-ten">'+repeat(10,()=>'<img alt="" src="assets/k-maths/art/apple.webp">')+'</div>')+(u?objects(u,0):'');
      return item('Which number do the groups make?',x,[h*100,t+' × 10 = '+t*10,h*100+t*10+' + '+u+' = '+x],pic);
    }
    if(key==='place'){
      const decimalPlace=y===6&&g>=6, digits=[0,0,3,4,5,6,7][y];
      const x=decimalPlace?rand(10101,99899)/1000:rand(10**(digits-1),10**digits-1);
      const chars=decimalPlace?x.toFixed(3):String(x);
      const p=decimalPlace?-rand(1,3):rand(1,digits-1);
      const idx=decimalPlace?chars.indexOf('.')-p:chars.length-1-p,d=Number(chars[idx]);
      const place=p<0?['tenths','hundredths','thousandths'][-p-1]:placeNames[p],z=10**p;
      return item('What is the highlighted '+d+' worth?',d*z,[place,pretty(z)+' per group',d+' × '+pretty(z)+' = '+pretty(d*z)],tiles([...chars],idx));
    }
    if(key==='compare'){
      const max=[20,120,1000,15000,100000,1000000,10000000][y];
      const x=rand(g===9&&y>0?Math.floor(max*.85):Math.min(Math.floor(max*0.5),g*2+1),max-1),z=x+rand(1,Math.min(max-x,Math.max(3,Math.floor(max/12))));
      const a=String(x).padStart(String(z).length,'0'),b=String(z),k=[...b].findIndex((d,i)=>d!==a[i]);
      const vals=pick([[x,z],[z,x]]);
      return item('Which number is greater?',z,[a+' and '+b,a[k]+' < '+b[k],pretty(z)+' > '+pretty(x)],tiles(vals.map(pretty)),tiles(vals.map(pretty),vals.indexOf(z)),[x,z,'Equal']);
    }
    if(key==='round'){
      const step=10**Math.min(y-2,1+Math.floor(g/3)),low=step*rand(1,96),high=low+step;
      const x=low+rand(1,step-1),result=x>=low+step/2?high:low;
      const line=svg(500,90,'Number line from '+low+' to '+high,'<path d="M60 52H440M60 42V62M440 42V62M250 42V62" stroke="#064f50" stroke-width="4"/><circle cx="'+(60+380*(x-low)/step)+'" cy="52" r="8" fill="#bd5800"/><text x="60" y="81">'+fmt(low)+'</text><text x="440" y="81">'+fmt(high)+'</text><text x="'+(60+380*(x-low)/step)+'" y="26">'+fmt(x)+'</text>');
      return item('Round '+fmt(x)+' to the nearest '+fmt(step)+'.',result,[fmt(low)+' to '+fmt(high),'Halfway at '+fmt(low+step/2),fmt(x)+' ≈ '+fmt(result)],line,line,[low,high,x]);
    }
    if(key==='repeat'){
      const pool=['●','▲','■','◆','★'],len=g<4?2:g<8?3:4;
      const pattern=[pick(pool)];
      while(pattern.length<len){
        const t=pick(pool);
        if(t!==pattern.at(-1))pattern.push(t);
      }
      const row=sequence(len*2+rand(0,len-1),i=>pattern[i%len]);
      const a=pattern[row.length%len],other=pool.filter(x=>x!==a);
      const distractor=other.splice(rand(0,other.length-1),1)[0];
      return item('Which shape comes next?',a,[pattern.join(' '),row.slice(0,2*len).join(' '),a],tiles([...row,'?']),tiles([...row,a],row.length),[a,distractor,pick(other)]);
    }
    if(key==='sides'){
      const n=g<3?rand(3,5):g<6?rand(4,6):rand(5,8),tilt=rand(0,11)*Math.PI/36;
      const points=sequence(n,i=>[Math.cos(i*2*Math.PI/n+tilt),Math.sin(i*2*Math.PI/n+tilt)]);
      const colour=pick(['#9fe1c9','#ffdc8e','#c4e1ff']);
      const poly=worked=>svg(240,210,'Polygon to trace','<polygon points="'+points.map(([x,z])=>[120+85*x,105+84*z].join(',')).join(' ')+'" stroke="#09625c" stroke-width="4" fill="'+colour+'"/>'+
        (worked?points.map(([x,z],i)=>'<text x="'+(120+x*64)+'" y="'+(110+z*64)+'">'+(i+1)+'</text>').join(''):''));
      return item('How many sides does this shape have?',n,['Start at 1',sequence(n,i=>i+1).join(', '),n+' sides'],poly(false),poly(true));
    }
    if(key==='length'||key==='longer'){
      const x=rand(3,y===0?9:14),z=rand(1,x-1),compare=key==='longer';
      const bar=(size,c)=>'<div class="sg-ruler" style="width:'+100*size/x+'%">'+repeat(size,()=>'<i style="background:'+c+'"></i>')+'</div>';
      const pic=bar(x,['#82cebf','#ffda78','#96caf0','#f3b094','#abdb8b'][icon])+(compare?bar(z,'#d2dfeb'):'');
      return compare?item('How many blocks longer is the top row?',x-z,[x+' and '+z,z+' pairs',x+' − '+z+' = '+(x-z)],pic):
        item('How many blocks long is the strip?',x,['Start at 0',sequence(x,i=>i+1).join(' '),x+' blocks'],pic);
    }
    if(key==='coins'){
      const coins=sequence(2+Math.floor(g/3),()=>pick([5,10,20,50]));
      const sorted=[...coins].sort((a,b)=>b-a),sum=coins.reduce((a,b)=>a+b,0);
      return item('How many cents altogether?',sum,[coins.join(', '),sorted.join(' + '),sum+' cents'],tiles(coins.map(x=>x+'c')));
    }
    if(key==='clock'){
      const h=rand(1,12),m=y===1?(g<4?0:g<8?30:pick([0,30])):y===2?pick([0,15,30,45]):5*rand(0,11);
      const hint=pick(['The bus leaves','The bell rings','The game starts','Lunch begins','We go home']);
      return item(hint+' at the time shown. What time is it?',stamp(h,m),[h,m+' minutes',stamp(h,m)],clock(h,m),clock(h,m),[stamp(h,m),stamp(h+1,m),stamp(h,(m+30)%60)]);
    }
    if(key==='elapsed'||key==='time'){
      const h=rand(1,10),m=5*rand(1,9),end=5*rand(1,11);
      const start=stamp(h,m),cross=key==='time',finish=stamp(h,cross?60+end:m+end);
      const mins=cross?60-m+end:end;
      return item('How many minutes from '+start+' to '+finish+'?',mins,cross?['60 − '+m+' = '+(60-m),stamp(h+1,0)+' to '+finish+' = '+end+' min',(60-m)+' + '+end+' = '+mins+' min']:
        [start,Math.floor(mins/5)+' jumps of 5 minutes',Math.floor(mins/5)+' × 5 = '+mins+' min'],tiles([start,'→',finish]));
    }
    if(key==='votes'){
      const a=rand(1,8),b=rand(1,8),unit=y<=1?1:pick([1,2,5]),first=rand(0,1);
      const row=(count,colour)=>'<div class="sg-votes">'+colour+' '+repeat(count,()=>colour==='Blue'?'●':'▲')+'</div>';
      const data=first?a:b;
      return item('How many votes for '+(first?'Blue':'Orange')+'? Each symbol means '+unit+' '+(unit===1?'vote.':'votes.'),data*unit,[first?'Blue':'Orange',data+' symbols',data+' × '+unit+' = '+data*unit],row(a,'Blue')+row(b,'Orange'));
    }
    if(key==='makeTen'||key==='bridge'){
      const up=key==='makeTen',ten=y===1?10:10*rand(2,8),a=rand(1,7),b=rand(1,10-a);
      const x=up?ten-a:ten+a,z=a+b,r=up?ten+b:ten-b,op=up?'+':'−';
      return item('Find '+x+' '+op+' '+z+'.',r,up?[ten+' − '+x+' = '+a,z+' = '+a+' + '+b,ten+' + '+b+' = '+r]:
        [ten,x+' − '+a+' = '+ten,ten+' − '+b+' = '+r],tiles([x,op,z]),tiles([x,op,a,op,b],2));
    }
    if(['add','addNear','subtract','subNear','exchange','splitAdd','splitSub'].includes(key)){
      const plus=['add','addNear','splitAdd'].includes(key),op=plus?'+':'−',sign=plus?1:-1;
      const near=key.endsWith('Near'),exchange=key==='exchange';
      const digits=y===1?2:y===2?(g<6?2:3):Math.min(y===3?4:y+1,2+Math.floor(g/2)+level);
      const cap=10**digits;
      let x=rand(Math.floor(cap*.42),Math.floor(cap*.67)),z=rand(11,Math.floor(cap*.31));
      if(y===1){x=rand(35,65);z=pick([10,20,30,rand(11,28)]);}
      if(near)z=z-z%10+rand(8,9);
      else if(z%10===0)z+=rand(1,4);
      if(y===1&&plus&&near&&x+z>100)x=100-z;
      // A subtraction by compensation should stay non-negative even at the round-ten step.
      if(y===1&&!plus&&near&&x<Math.ceil(z/10)*10)x+=10;
      if(exchange){
        x=x-x%10+rand(0,4);
        if(g>=7&&x>=200)x=x-x%100+rand(0,4);
        z=z-z%10+rand(5,9);
      }
      const result=x+sign*z,eq=pretty(x)+' '+op+' '+pretty(z);
      const big=near?Math.ceil(z/10)*10:z-z%10,small=Math.abs(z-big),mid=x+sign*big;
      let work=[pretty(z)+' = '+pretty(big)+(near?' − ':' + ')+small,pretty(x)+' '+op+' '+pretty(big)+' = '+pretty(mid),
        pretty(mid)+(near===plus?' − ':' + ')+small+' = '+pretty(result)];
      if(exchange){
        const tens=Math.floor(x/10)-1,ones=x%10+10;
        work=[pretty(x)+' = '+pretty(tens)+' tens + '+ones,ones+' − '+(z%10)+' = '+(ones-z%10),
          pretty(tens)+' − '+pretty(Math.floor(z/10))+' = '+pretty(Math.floor(result/10))+' tens, so '+pretty(result)];
      }
      if(key==='splitAdd'||key==='splitSub'){
        const pieces=[...String(z)].map((d,i,arr)=>Number(d)*10**(arr.length-i-1));
        const large=pieces.slice(0,-1).filter(Boolean);
        work[0]=pretty(z)+' = '+pieces.filter(Boolean).map(pretty).join(' + ');
        work[1]=[x,...large].map(pretty).join(' '+op+' ')+' = '+pretty(mid);
      }
      return item('Calculate '+eq+'.',result,work,tiles([pretty(x),op,pretty(z)],2),
        exchange?tiles([pretty(x-10-x%10),'+',10+x%10,op,pretty(z)],2):tiles([pretty(x),op,pretty(big),near===plus?'−':'+',small],2));
    }
    if(key==='times'||key==='mult'){
      const dots=key==='times';
      const x=dots?(y===2?pick([2,3,4,5,10]):rand(2,Math.min(12,y+4+g))):
        y===3?rand(3,9):g<=4?rand(4,9):rand(12,Math.min(99,20+level*15+4*g));
      const digits=y===3?(g<=6?2:3):y===4?(g<5?4:g<8?2:3):g<6?3:4;
      const z=dots?rand(6,y>=4?12:10):rand(10**(digits-1)+1,10**digits-1);
      grouping={a:z,b:x};
      const m=dots?5:z-z%10**(digits-1);
      return item('What is '+fmt(z)+' × '+x+'?',x*z,[fmt(z)+' = '+fmt(m)+' + '+fmt(z-m),
        fmt(m)+' × '+x+' = '+fmt(x*m)+' and '+fmt(z-m)+' × '+x+' = '+fmt(x*(z-m)),
        fmt(x*m)+' + '+fmt(x*(z-m))+' = '+fmt(x*z)],dots?blocks(x,z,m):tiles([fmt(z),'×',x]),dots?blocks(x,z,m):tiles([fmt(m),'+',fmt(z-m)],2));
    }
    if(key==='offer'){
      // The second deal can be either larger or smaller. Exactly one fits.
      const [a,b,c,d,free]=division||[rand(7,15)*10,rand(11,16),rand(9,15)*10,rand(17,22),rand(1,9)];
      const first=a*b,second=c*d,needed=Math.max(first,second)-free;
      const entries=first>=needed&&second>=needed?[[a,b],[a,b+2]]:[[a,b],[c,d]];
      if(!division&&rand(0,1))entries.reverse();
      const [[n,x],[m,z]]=entries,total=Math.max(n*x,m*z)-free,id=n*x>m*z?'A':'B';
      grouping={a:n,b:x,c:m,d:z,total};
      const info=['A · '+n+' × '+x,'B · '+m+' × '+z];
      return item('Pack '+fmt(total)+' items. A offers '+n+' boxes of '+x+'. B offers '+m+' boxes of '+z+'. Use the only offer that fits. How many spaces stay empty?',free,
        ['A · '+n+' × '+x+' = '+fmt(n*x),'B · '+m+' × '+z+' = '+fmt(m*z),id+' · '+fmt(total+free)+' − '+fmt(total)+' = '+free],tiles(info),tiles(info,id==='A'?0:1));
    }
    if(['divide','splitDivide','remain','pack'].includes(key)){
      const small=key==='divide',extra=key==='remain'||key==='pack';
      const fourByOne=y===5&&!division&&key==='splitDivide'&&g===3;
      const d=division?division[0]:fourByOne?rand(4,9):y===2?pick([2,3,4,5,10]):small?rand(2,9):y>=5&&g>=4?rand(12,y===5?32:79):y===4&&g===9?rand(11,19):rand(3,9);
      const x=division?division[1]:fourByOne?rand(3,9)*100+rand(11,98):small?rand(2,y===2?10:12):rand(11,Math.min(y===3?99:y===4?250:120+50*level,Math.floor((9999-d)/d)));
      const left=extra?(division?division[2]:rand(1,d-1)):0,total=d*x+left;
      const unit=x>100&&x%100?100:10;
      const m=d*(x-x%unit);
      grouping={a:total,b:d,c:m};
      if(extra){
        const pack=key==='pack';
        const noun=division?division[3]:pick(['books','pens','tiles','cards','seeds']);
        return item('Pack '+fmt(total)+' '+noun+' into boxes of '+d+'. '+(pack?'How many boxes hold them all?':'How many are left after filling as many boxes as possible?'),
          pack?x+1:left,pack?[x+' full boxes',fmt(total)+' − '+fmt(d*x)+' = '+left,x+' + 1 = '+(x+1)]:
          [fmt(total)+' ÷ '+d+' gives '+x+' full boxes',x+' × '+d+' = '+fmt(x*d),fmt(total)+' − '+fmt(x*d)+' = '+left],
          tiles([fmt(total),'÷',d]),tiles([x,'×',d,'+',left],4));
      }
      const question=item('Share '+fmt(total)+' equally among '+d+' groups. How many in each?',x,
        small?[total+' ÷ '+d,d+' × ? = '+total,d+' × '+x+' = '+total]:
        [fmt(total)+' = '+fmt(m)+' + '+(total-m),fmt(m)+' ÷ '+d+' = '+(m/d)+' and '+(total-m)+' ÷ '+d+' = '+(x%unit),m/d+' + '+x%unit+' = '+x],
        tiles([fmt(total),'÷',d]),small?blocks(d,x):tiles([fmt(m),'+',total-m],2));
      return y===5&&!small?window.YearFive.splitDivision(question,total,d,m):question;
    }
    if(key==='both'){
      const n=rand(6,y===1?14:y===2?55:172),a=rand(2,n-1),b=rand(1,Math.min(n,10));
      const first=g%2?'+':'−',second=g%2?'−':'+',mid=g%2?n+a:n-a;
      return item('I have '+n+' cards. I '+(g%2?'get ':'give away ')+a+', then '+(g%2?'give away ':'get ')+b+'. How many now?',
        g%2?mid-b:mid+b,[n+' cards',n+' '+first+' '+a+' = '+mid,mid+' '+second+' '+b+' = '+(g%2?mid-b:mid+b)],tiles([n,first,a,second,b]));
    }
    if(key==='fraction'||key==='percent'){
      const pct=key==='percent',d=percent?percent[0]:pct?pick([2,4,5,10,20]):y===2?pick([2,4,8]):rand(3,10);
      const a=percent?percent[1]:y===2&&g<6?1:rand(1,d-1);
      const unit=percent?percent[2]/d:rand(2,y===2?12:12+y*g),total=unit*d;
      const part=pct?100*a/d+'%':a+'/'+d;
      return item('What is '+part+' of '+fmt(total)+'?',unit*a,[pct?d+' parts of '+100/d+'%':d+' equal groups',total+' ÷ '+d+' = '+unit,a+' × '+unit+' = '+a*unit],strip(d,a));
    }
    if(key==='equivalent'){
      const d=rand(2,10),k=rand(2,5),a=rand(1,d-1);
      return item(a+'/'+d+' = ?/'+(d*k)+'. Find the missing numerator.',a*k,[a+' out of '+d,d+' × '+k+' = '+d*k,a+' × '+k+' = '+a*k],strip(d,a)+strip(d*k,0),strip(d,a)+strip(d*k,a*k));
    }
    if(['fracSum','common','mixed','fracTimes','fracDivide','chance'].includes(key)){
      const d=rand(4,12),a=rand(1,d-2),b=rand(1,d-a-1);
      function frac(question,n,den,steps,pic){
        const options=[n,n+1,n+2,n+3,n-1,n-2].filter(k=>k>0);
        const num=options.shift();
        const other=options.splice(rand(0,options.length-1),1)[0],last=pick(options);
        const answer=fraction(num,den);
        return item(question,answer,[...steps,n+'/'+den===answer?answer:n+'/'+den+' = '+answer],pic,pic,[answer,fraction(other,den),fraction(last,den)]);
      }
      if(key==='chance')return frac('A fair spinner has equal sections. What is the chance of green?',a,d,[d+' sections',a+' green'],dial(360*a/d,false,d));
      if(key==='fracSum')return frac('What is '+a+'/'+d+' + '+b+'/'+d+'?',a+b,d,['Equal parts of size 1/'+d,a+' + '+b+' = '+(a+b)],strip(d,a,b));
      if(key==='mixed'){
        const whole=rand(2,9);
        return frac('What is '+whole+' '+a+'/'+d+' − '+(a+b)+'/'+d+'?',whole*d-b,d,[whole+' = '+(whole-1)+' + '+d+'/'+d,(whole-1)+' + '+(d+a)+'/'+d+' − '+(a+b)+'/'+d],tiles([whole,'+',a+'/'+d,'−',(a+b)+'/'+d]));
      }
      if(key==='fracDivide'){
        const split=rand(2,5),piece=rand(1,Math.min(a*split-1,5));
        return frac('How many lengths of '+piece+'/'+(d*split)+' m fit in '+a+'/'+d+' m? Include any part of a length.',a*split,piece,
          [a+'/'+d+' = '+(a*split)+'/'+(d*split),a*split+' units ÷ '+piece+' units'],strip(d*split,a*split)+strip(d*split,piece));
      }
      const e=y===5&&g<3?2*d:pick([3,4,5,6,7,8,9,10].filter(v=>v!==d)),u=rand(1,e-1);
      if(key==='fracTimes')return frac('What is '+a+'/'+d+' × '+u+'/'+e+'?',a*u,d*e,[a+' of '+d+' parts',u+' of '+e+' rows → '+(a*u)+' of '+d*e],strip(d,a)+strip(e,u));
      const l=d*e/gcd(d,e),x=l*a/d,z=l*u/e;
      return frac('What is '+a+'/'+d+' + '+u+'/'+e+'?',x+z,l,[d+' and '+e+' → '+l,x+'/'+l+' + '+z+'/'+l+' = '+(x+z)+'/'+l],strip(d,a)+strip(e,u));
    }
    if(key==='decimal'){
      const d=g<=4?10:100,x=rand(1,d-1);
      return item('Write '+x+'/'+d+' as a decimal.',x/d,[d===10?'Tenths':'Hundredths',x+' ÷ '+d,x+'/'+d+' = '+x/d],d===10?strip(d,x):blocks(10,10,x,'hundred'));
    }
    if(['decAdd','decSub','decTimes','decDivide'].includes(key)){
      let a=rand(201,999),b=rand(12,198);
      const plus=key==='decAdd',op=plus?'+':'−';
      if(key==='decTimes'){
        b=rand(11,y===6?75:19);
        return item('Find '+a/100+' × '+b/10+'.',a*b/1000,['2 + 1 = 3 decimal places',a+' × '+b+' = '+fmt(a*b),fmt(a*b)+' ÷ 1,000 = '+fmt(a*b/1000)],tiles([(a/100).toFixed(2),'×',(b/10).toFixed(1)]));
      }
      if(key==='decDivide'){
        const d=rand(2,y===5?9:29),x=rand(13,169);
        return item('Find '+d*x/100+' ÷ '+d/10+'.',x/10,['Scale both by 10',d*x/10+' ÷ '+d,d*x/10+' ÷ '+d+' = '+x/10],tiles([d*x/100,'÷',d/10]));
      }
      const sum=plus?a+b:a-b;
      return item('Find '+a/100+' '+op+' '+b/100+'.',sum/100,[(a/100).toFixed(2)+' '+op+' '+(b/100).toFixed(2),a+' '+op+' '+b+' = '+sum,sum+' ÷ 100 = '+sum/100],tiles([a/100,op,b/100]));
    }
    if(['reverse','change','discount'].includes(key)){
      const p=percent?percent[0]:pick(g<5?[10,20,25,50]:[5,15,20,25,30,35,40,45]),x=percent?percent[1]:rand(5,80)*10;
      const delta=p*x/100,paid=x-delta;
      if(key==='reverse')return item('After a '+p+'% discount you pay '+money(paid)+'. What was the original price in dollars?',x,
        ['100% − '+p+'% = '+(100-p)+'%',money(paid)+' ÷ '+(100-p)+' = '+money(x/100),money(x/100)+' × 100 = '+money(x)],strip(20,Math.round((100-p)/5)),tiles([money(paid),'+',money(delta)],2));
      if(key==='change')return item('A price rises from '+money(x)+' to '+money(x+delta)+'. By what percentage?',p,
        [money(x+delta)+' − '+money(x)+' = '+money(delta),money(delta)+' ÷ '+money(x)+' = '+p/100,p/100+' × 100 = '+p+'%'],tiles([money(x),'→',money(x+delta)]),undefined,undefined,'%');
      return item('What is the price in dollars after '+p+'% off '+money(x)+'?',paid,[money(x)+' ÷ 100 = '+money(x/100),p+' × '+money(x/100)+' = '+money(delta),money(x)+' − '+money(delta)+' = '+money(paid)],tiles([money(x),'−',p+'%']));
    }
    if(key==='ratio'){
      const a=rand(1,6),b=rand(2,7),c=g>=2?rand(1,4):0,part=rand(3,50),total=part*(a+b+c),ratio=[a,b,c].filter(Boolean);
      return item('Share '+total+' cards in the ratio '+ratio.join(' : ')+'. How many in the first share?',a*part,
        [ratio.join(' + ')+' = '+(a+b+c),total+' ÷ '+(a+b+c)+' = '+part,a+' × '+part+' = '+a*part],strip(a+b+c,a,b));
    }
    if(['rate','speed','ways'].includes(key)){
      const a=rand(2,8),b=rand(9,15),r=rand(3,19),t=rand(1,6);
      if(key==='speed'){
        const v=rand(21,98);
        return item('A train covers '+v*a+' km in '+a+' hours. How far in '+b+' hours at that speed?',b*v,
          [a*v+' km in '+a+' hours',a*v+' ÷ '+a+' = '+v+' km/h',v+' × '+b+' = '+b*v+' km'],tiles([a+' h',a*v+' km',b+' h','?']),undefined,undefined,' km');
      }
      if(key==='ways'){
        const total=a*b;
        return item('A pack of '+a+' costs $'+a*r+'. Another pack of '+b+' costs $'+b*(r+t)+'. How many dollars can you save on '+total+' items by choosing the cheaper pack?',total*t,
          ['$'+a*r+' ÷ '+a+' = $'+r+' and $'+b*(r+t)+' ÷ '+b+' = $'+(r+t),'$'+(r+t)+' − $'+r+' = $'+t,total+' × $'+t+' = $'+total*t],tiles([a+' for $'+a*r,b+' for $'+b*(r+t)]));
      }
      return item(a+' tickets cost $'+r*a+'. What do '+b+' tickets cost in dollars?',b*r,[a+' for $'+a*r,'$'+a*r+' ÷ '+a+' = $'+r,b+' × $'+r+' = $'+b*r],tiles([a,r*a,b,'?']));
    }
    if(key==='factor'||key==='multiple'){
      const multiple=key==='multiple',a=rand(2,10),b=rand(a+1,12),k=multiple?rand(1,3):rand(2,7);
      const x=a*k,z=b*k;
      if(!multiple)return item('Find the greatest common factor of '+x+' and '+z+'.',gcd(x,z),[factors(x).join(', '),factors(z).join(', '),gcd(x,z)],tiles([x,z]));
      const l=x*z/gcd(x,z);
      return item('Bells ring every '+x+' and '+z+' minutes. Both ring now. How many minutes until they next ring together?',l,
        [sequence(l/x,i=>(i+1)*x).join(', '),sequence(l/z,i=>(i+1)*z).join(', '),l+' minutes'],tiles([x+' min',z+' min']));
    }
    if(key==='integer'){
      const a=rand(1,12+g*5),b=rand(1,10+g*4);
      return item('It is −'+a+'°C. The temperature rises by '+(a+b)+' degrees. What temperature is it now?',b,
        ['−'+a+'°C','−'+a+' + '+a+' = 0',(a+b)+' − '+a+' = '+b+'°C'],tiles(['−'+a,'+',a+b]),tiles(['−'+a,'→',0,'→',b]),['−'+b+'°C',b+'°C',(b+2*a)+'°C'],'°C');
    }
    if(key==='signed'){
      const x=rand(-5,5),z=rand(-5,5),u=rand(1,4)*pick([-1,1]),v=rand(1,4)*pick([-1,1]);
      const pair=(a,b)=>'('+a+', '+b+')',a=x+u,b=z+v;
      const pic=solved=>svg(240,240,'Coordinate plane with starting point '+pair(x,z),
        repeat(21,i=>'<path d="M'+(20+10*i)+' 20v200M20 '+(20+10*i)+'h200" stroke="'+(i===10?'#083b4c':'#c4dbdf')+'"/>')+
        '<circle cx="'+(120+10*x)+'" cy="'+(120-10*z)+'" r="4" fill="#073667"/>'+
        (solved?'<path d="M'+(120+10*x)+' '+(120-10*z)+'h'+u*10+'v'+(-v*10)+'" stroke="#038365" fill="none" stroke-width="3"/>':''));
      return item('From '+pair(x,z)+' move '+Math.abs(u)+(u<0?' left':' right')+' and '+Math.abs(v)+(v<0?' down':' up')+'. Where do you land?',pair(a,b),[pair(x,z),x+' + ('+u+') = '+a,z+' + ('+v+') = '+b+' → '+pair(a,b)],pic(false),pic(true),[pair(a,b),pair(x-u,b),pair(a,z-v)]);
    }
    if(key==='triangle'){
      const a=rand(25,75),b=rand(30,80),r=180-a-b;
      const rad=t=>t*Math.PI/180;
      const peak=180*Math.sin(rad(b))/Math.sin(rad(r)),height=peak*Math.sin(rad(a)),cx=20+peak*Math.cos(rad(a));
      const svgPic=svg(220,Math.ceil(height+62),'Triangle with two known angles','<path d="M20 '+(height+26)+'L'+cx+' 26L200 '+(height+26)+'Z" fill="#afe9d5" stroke="#006659" stroke-width="2"/><text x="25" y="'+(height+44)+'">'+a+'°</text><text x="194" y="'+(height+44)+'">'+b+'°</text><text x="'+cx+'" y="18">?</text>');
      return item('Two angles in a triangle are '+a+'° and '+b+'°. Find the third.',r,['180°',a+'° + '+b+'° = '+(a+b)+'°','180° − '+(a+b)+'° = '+r+'°'],svgPic,undefined,undefined,'°');
    }
    if(key==='triArea'){
      const base=2*rand(3,18),h=rand(3,15);
      return item('A triangle has base '+base+' cm and perpendicular height '+h+' cm. Find its area.',base*h/2,[base+' cm by '+h+' cm',base+' × '+h+' = '+base*h,base*h+' ÷ 2 = '+base*h/2+' cm²'],
        svg(220,140,'Half a rectangle','<rect x="10" y="10" width="200" height="120" fill="#fff" stroke="#1a685b"/><path d="M10 10V130H210Z" fill="#76d3b5" stroke="#1a685b"/>'),undefined,undefined,' cm²');
    }
    if(key==='circle'){
      const r=rand(2,98),c=decimal(2*r*3.14);
      return item('Find the circumference in cm for radius '+r+' cm. Use π ≈ 3.14.',c,['2 × '+r+' = '+2*r,'π ≈ 3.14',2*r+' × 3.14 = '+c+' cm'],
        svg(200,200,'Radius '+r+' cm','<circle cx="100" cy="100" r="88" fill="#b0ebde" stroke="#0a5949" stroke-width="3"/><path d="M100 100H188" stroke="#0b2049" stroke-width="3"/><text x="135" y="88">'+r+' cm</text>'),undefined,undefined,' cm');
    }
    if(key==='capacity'){
      const x=rand(3,11),z=rand(3,10),h=rand(2,16),v=x*z*h;
      return item('A box has a '+x+' cm by '+z+' cm base and a volume of '+v+' cm³. Find the height.',h,[x+' × '+z+' = '+x*z+' cm²',v+' cm³',v+' ÷ '+x*z+' = '+h+' cm'],blocks(z,x,0,'mat'),undefined,undefined,' cm');
    }
    if(key==='order'){
      const x=rand(4,30),z=rand(2,11),a=rand(3,8),b=rand(1,Math.min(40,(x+z)*a-1));
      return item('Find ('+x+' + '+z+') × '+a+' − '+b+'.',(x+z)*a-b,[x+' + '+z+' = '+(x+z),(x+z)+' × '+a+' = '+(x+z)*a,(x+z)*a+' − '+b+' = '+((x+z)*a-b)],tiles(['('+x+' + '+z+')','×',a,'−',b]));
    }
    if(key==='rule'||key==='pattern'){
      const x=rand(1,y===1?10:10+y*3),z=y===1?pick([2,5,10]):rand(2,3+g+y),k=key==='rule'?rand(8,35):4;
      const row=[x,x+z,x+2*z,'?'];
      return item('The jump stays the same. '+(k===4?'What comes next?':'Find term '+k+'.'),x+(k-1)*z,
        k===4?[(x+z)+' − '+x+' = '+z,(x+2*z)+' − '+(x+z)+' = '+z,(x+2*z)+' + '+z+' = '+(x+3*z)]:
        [x+z+' − '+x+' = '+z,k+' − 1 = '+(k-1),x+' + '+(k-1)+' × '+z+' = '+(x+(k-1)*z)],tiles(row,3));
    }
    if(key==='range'||key==='mean'||key==='average'){
      const mid=rand(7,67),a=rand(1,6),b=rand(1,6),vals=[mid-a,mid+b,mid-b,mid+a];
      const total=4*mid;
      if(key==='range'){
        const lo=Math.min(...vals),hi=Math.max(...vals);
        return item('Find the range of these scores.',hi-lo,[lo,hi,hi+' − '+lo+' = '+(hi-lo)],tiles(vals));
      }
      if(key==='mean')return item('What is the mean score?',mid,[vals.join(' + ')+' = '+total,'4 scores',total+' ÷ 4 = '+mid],tiles(vals));
      return item('The mean of four scores is '+mid+'. Find the missing score.',mid+a,[mid+' × 4 = '+total,vals.slice(0,3).join(' + ')+' = '+(total-mid-a),total+' − '+(total-mid-a)+' = '+(mid+a)],tiles([...vals.slice(0,3),'?'],3));
    }
    if(key==='expected'){
      const d=rand(3,12),wins=rand(1,d-1),times=d*rand(3,15);
      return item('A fair spinner turns '+times+' times. How many green results would you expect?',times*wins/d,[d+' sections',wins+'/'+d,times+' × '+wins+'/'+d+' = '+times*wins/d],dial(360*wins/d,false,d));
    }
    const n=rand(0,39),a=rand(2,y===2?5:9),b=rand(2,y===2?7:15);
    if(key==='perimeter'||key==='area'||key==='volume'){
      const w=a+level+3,h=2+(n*2)%5,l=2+n%4;
      const edge=key==='perimeter',solid=key==='volume';
      const value=edge?2*(w+h):w*h*(solid?l:1);
      const figure=blocks(h,w,0,edge?'edge':'mat')+(solid?'<small>'+l+' identical layers</small>':'');
      return item('Find the '+key+' of a '+(solid?'box':'rectangle')+' measuring '+w+' cm × '+h+' cm'+(solid?' × '+l+' cm':'')+'.',value,
        edge?[w+' + '+h+' + '+w+' + '+h,w+' + '+h+' = '+(w+h),'2 × '+(w+h)+' = '+value+' cm']:
        solid?[w+' × '+h+' = '+w*h,l+' layers',w*h+' × '+l+' = '+value+' cm³']:[w+' squares',h+' rows',w+' × '+h+' = '+value+' cm²'],figure,figure,undefined,solid?' cm³':edge?' cm':' cm²');
    }
    if(key==='units'){
      const [from,to,k]=y===2?['m','cm',100]:pick([['m','cm',100],['kg','g',1000],['L','mL',1000],['km','m',1000]]);
      const x=y===2?rand(1,7):1+n+level,z=rand(1,90);
      return item('Convert '+x+' '+from+' '+z+' '+to+' to '+to+'.',x*k+z,['1 '+from+' = '+fmt(k)+' '+to,x+' × '+fmt(k)+' = '+fmt(x*k),fmt(x*k)+' + '+z+' = '+fmt(x*k+z)+' '+to],tiles([x+' '+from,z+' '+to],1),undefined,undefined);
    }
    if(key==='money'){
      const paid=1000*(1+level),price=100*rand(1,8)+5*rand(1,19),next=price+100-price%100;
      return item('Pay '+dollars(paid)+' for a book costing '+dollars(price)+'. How much change?',dollars(paid-price),[dollars(price)+' + '+(next-price)+'c = '+dollars(next),dollars(paid)+' − '+dollars(next)+' = '+dollars(paid-next),dollars(paid-next)+' + '+(next-price)+'c = '+dollars(paid-price)],tiles([dollars(paid),'−',dollars(price)],2),undefined,[paid-price,paid-price+pick([-10,10]),paid-price+pick([-100,100])].map(dollars));
    }
    if(key==='angle'||key==='turn'){
      const straight=key==='angle';
      const turns=[4,8,6,3,12,5,10].flatMap(d=>Array.from({length:d-1},(_,j)=>[d,j+1]));
      const [d,c]=turns[(n+3*level)%turns.length],x=straight?25+n*3:c*360/d;
      const result=straight?180-x:x;
      return item(straight?'Find the missing angle on the straight line.':'How many degrees is '+c+'/'+d+' of a full turn?',result,straight?['360° ÷ 2 = 180°',x+'° + ? = 180°','180° − '+x+'° = '+result+'°']:['A full turn = 360°','360° ÷ '+d+' = '+360/d+'°',c+' × '+360/d+'° = '+x+'°'],dial(x,straight,straight?0:d),undefined,undefined,'°');
    }
    if(key==='grid'){
      const x=n%5+1,z=1+Math.floor(n/5)%5,u=1+n%4,v=2+n%3;
      const pair=(m,k)=>'('+m+', '+k+')';
      return item('Move '+u+' right and '+v+' up. Where do you land?',pair(x+u,z+v),[pair(x,z),x+' + '+u+' = '+(x+u),pair(x+u,z+v)],grid(x,z,u,v,false),grid(x,z,u,v,true),[pair(x+u,z+v),pair(x,z+v),pair(x+u,z)]);
    }
    if(key==='graph'){
      const unit=y===1?1:y===2?pick([1,2,5]):pick([[2,5,10],[5,10,20],[10,20,25],[20,25,50]][level]),small=rand(1,6),tall=rand(small+1,9);
      const chart=svg(300,212,'Bar A is '+tall+' spaces high, B is '+small+' spaces high. Scale '+unit,repeat(10,j=>`<text x="30" y="${185-19*j}">${j*unit}</text><path d="M52 ${180-19*j}H265" stroke="#95aaa5"/>`)+[tall,small].map((h,i)=>`<rect x="${79+100*i}" y="${180-h*19}" height="${h*19}" width="56" fill="${i?'#e29213':'#008674'}"/><text x="${107+100*i}" y="205">${i?'B':'A'}</text>`).join(''));
      return item('How many more votes did A get than B?',(tall-small)*unit,['1 space = '+unit+' votes','A = '+tall*unit+' and B = '+small*unit,tall*unit+' − '+small*unit+' = '+(tall-small)*unit],chart);
    }
    if(key==='unknown'){
      const x=4+n,r=a*x+b;
      return item('Find the input if '+a+' × ? + '+b+' = '+r+'.',x,['Output = '+r,r+' − '+b+' = '+(r-b),(r-b)+' ÷ '+a+' = '+x],tiles(['?','× '+a,'+ '+b,r],0));
    }
    if(key==='scale'){
      const x=n+2;
      return item('On the map, 1 cm stands for '+b+' km. How many km does '+x+' cm represent?',x*b,['1 cm → '+b+' km',x+' cm on the map',x+' × '+b+' = '+x*b+' km'],tiles(['1 cm','→',b+' km'],2));
    }
    if(key==='story'){
      const x=y===2?b+rand(0,3):b+level*6+n,k=a+1,left=k*x-b;
      return item(k+' boxes hold '+x+' pencils each. We give away '+b+' pencils. How many remain?',left,[k+' × '+x+' = '+k*x,b+' given away',k*x+' − '+b+' = '+left],tiles([k+' boxes',x+' each'],1));
    }
    if(key==='cost'){
      const price=y===2?rand(2,9):n+2,cost=a*price,total=Math.ceil((cost+b)/10)*10;
      return item('You have $'+total+' and buy '+a+' books at $'+price+' each. How much is left?','$'+(total-cost),[a+' × $'+price+' = $'+cost,'$'+cost+' < $'+total,'$'+total+' − $'+cost+' = $'+(total-cost)],tiles(['$'+total,a+' books','$'+price],0),undefined,[total-cost,total-cost+pick([-2,2]),total-cost+pick([-1,1])].map(v=>'$'+v));
    }
    throw Error('Unknown method '+key);
  }
  const signature=q=>q.prompt+'|'+q.visual;
  function draw(y,course,rng,each,seen,avoid){
    return course.methods.map((key,g)=>Array.from({length:each},(_,j)=>{
      let fallback;
      for(let i=0;i<256;i++){
        const worked=each===3&&j===0;
        // Repeated Year 2 array tasks can use up the original row counts.
        // If that happens, allow a few more rows while retaining the five-row split.
        const q=y===0?window.KPictures.make(window.mathsPath('K').indexOf(course),key,g,rng,worked):
          y===1?window.YearOne.make(window.mathsPath('1').indexOf(course),key,g,rng,worked):
          y===2?window.YearTwo.make(window.mathsPath('2').indexOf(course),key,g,rng,worked,
            key==='zSplitTimes'&&i>=32?[rng(6,12),rng(2,5)]:null):
          y===3?window.YearThree.make(window.mathsPath('3').indexOf(course),key,g,rng,worked):
          y===4?window.YearFour.make(window.mathsPath('4').indexOf(course),key,g,rng,worked,
            each===3&&j===1&&i===0?window.YearFour.independent[key]:null):
          y===5&&course.op!=='divide'?window.YearFive.make(window.mathsPath('5').indexOf(course),key,g,rng,worked,
            each===3&&j===1&&i===0?window.YearFive.independent[key]:null):
          build(y,key,g,rng,worked?course.op:null);
        const id=signature(q);
        if(seen.has(id))continue;
        if(q.narration===q.key&&avoid.has(id)&&i<32){fallback=q;continue;}
        seen.add(id);
        return q;
      }
      if(fallback){seen.add(signature(fallback));return fallback;}
      throw Error('No distinct item for '+course.topic[0]+' '+key+' '+g);
    }));
  }
  const prepared=new Map();
  window.MathsGuide=(year,index,op)=>{
    const y=year==='K'?0:Number(year),nav=window.mathsPath(year);
    const current=nav.find(t=>t.i===index&&t.op===(op||''))||nav.find(t=>t.i===index);
    if(!current)return;
    if(!prepared.has(year)){
      const seen=new Set();
      const all=nav.map((unit,i)=>{
        const groups=draw(y,unit,generator(42007+y*371+i*5711),3,new Set(),seen);
        for(const item of groups.flat())seen.add(signature(item));
        return groups;
      });
      prepared.set(year,{all,seen});
    }
    const {all,seen}=prepared.get(year),position=nav.indexOf(current);
    const groups=all[position],taught=groups.flat().map(signature);
    let last=[],attempt=0;
    function test(){
      const seed=(Math.random()*4294967296)>>>0;
      const items=draw(y,current,generator(seed+(++attempt)*173),2,new Set(taught),new Set([...seen,...last])).flat();
      last=items.map(signature);
      return items;
    }
    const guide={title:current.topic[0],next:nav[(position+1)%nav.length],groups,test};
    if(y>=3&&y<=6){
      guide.route=current.op||String(current.i);
      // A single independent check, without starting a test or advancing its seed.
      guide.explore=key=>{
        const g=current.methods.indexOf(key);
        if(g<0)throw Error('Unknown Explore method '+key);
        const rng=generator((y===3?31000:97031)+position*919+g);
        let q;
        for(let n=0;n<64;n++){
          q=y===3?window.YearThree.make(position,key,g,rng,false)
            :y===4?window.YearFour.make(position,key,g,rng,false)
            :y===5&&current.op!=='divide'?window.YearFive.make(position,key,g,rng,false)
            :build(y,key,g,rng,null);
          if(!seen.has(signature(q)))break;
        }
        taught.push(signature(q));
        return q;
      };
    }
    return guide;
  };
})();

// Exact comparison, including equivalent fractions, mixed numbers and decimals.
// Only well-formed thousands groups are removed. Never evaluate user input.
window.checkMathsEntry=(input,target)=>{
  const parse=raw=>{
    const s=String(raw??'').trim().replaceAll('−','-').replace(/\s*\/\s*/g,'/');
    if(s.length>32)return;
    const fraction=s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
    if(fraction){
      const [,whole='0',num,den]=fraction;
      if(BigInt(den)>0n)return [BigInt(whole)*BigInt(den)+BigInt(num),BigInt(den)];
    }
    if(!/^-?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(s))return;
    const [a,b='']=s.replaceAll(',','').split('.');
    return [BigInt(a+b),10n**BigInt(b.length)];
  };
  const a=parse(input),b=parse(target);
  return !!a&&!!b&&a[0]*b[1]===a[1]*b[0];
};
