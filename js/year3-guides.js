// Year 3. Generate diagrams, method steps and answers from the same inputs.
(() => {
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const repeat=(n,f)=>list(n,f).join('');
  const fmt=new Intl.NumberFormat('en-AU');
  const f=n=>fmt.format(n);
  const money=n=>'$'+(n/100).toFixed(2);
  const div=(type,html)=>'<div class="tc-'+type+'">'+html+'</div>';
  const row=(...cells)=>div('row',cells.join(''));
  const label=html=>div('label',html);
  const card=(html,mark=false)=>div('card'+(mark?' lit':''),html);
  const svg=(w,h,desc,body)=>'<svg role="img" class="tc-svg" viewBox="0 0 '+w+' '+h+'" aria-label="'+desc+'">'+body+'</svg>';
  const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#225576" stroke-width="1.2"/>';
  const line=(x,y,a,b,color='#628f9c',width=2)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'" stroke="'+color+'" stroke-width="'+width+'"/>';
  const dot=(x,y,r=6)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#c84d12" stroke="white" stroke-width="2"/>';
  const text=(x,y,v,size=18)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+v+'</text>';
  const digits=(n,w=4)=>String(n).padStart(w,'0').split('').map(Number);
  const expanded=n=>digits(n,5).map((v,i)=>v*10**(4-i)).filter(Boolean);
  const names=['Thousands','Hundreds','Tens','Ones'];
  const jump=(a,b,c,s)=>row(card(f(a)),label(s?'+'+f(b-a):'→'),card(s?f(b):'?'),label(s>=2?'+'+f(c-b):'→'),card(f(c)));
  const strip=(d,a,b=0)=>div('strip',repeat(d,i=>'<i class="'+(i<a?'blue':i<a+b?'tc-amber':'')+'"></i>'));
  const bar=(whole,a,b,x,y)=>div('bar','<strong>'+whole+'</strong><div><span style="flex:'+x+'">'+a+'</span><span style="flex:'+y+'">'+b+'</span></div>');
  function table(rows,i=-1){
    const w=rows[0][1].length,offset=4-w;
    const band=(op,values,tag)=>'<div class="tc-band" style="--n:'+w+'"><span>'+op+'</span>'+
      values.map((v,j)=>'<'+tag+' class="place'+(j+offset)+(j===i?' lit':'')+'">'+v+'</'+tag+'>').join('')+'</div>';
    return div('table',band('',names.slice(offset),'small')+rows.map(([op,arr])=>band(op,arr,'b')).join(''));
  }
  // Keep a snapshot after every single trade. An exchange cannot change the total.
  function regroup(a,b,add){
    const w=Math.max(3,String(add?a+b:a).length);
    const top=digits(a,w),bottom=digits(b,w);
    const current=top.map((v,i)=>v+(add?bottom[i]:0));
    const trades=[current.slice()];
    for(let i=w-1;i>0;i--){
      if(add&&current[i]>=10){
        current[i]-=10;current[i-1]++;trades.push(current.slice());
      }
      if(!add&&current[i]<bottom[i]){
        let left=i-1;
        while(left>0&&!current[left])left--;
        for(let j=left;j<i;j++){
          current[j]--;current[j+1]+=10;trades.push(current.slice());
        }
      }
    }
    return {trades,top,bottom,w};
  }
  const time=t=>((Math.floor(t/60)+11)%12+1)+':'+String(t%60).padStart(2,'0');
  function clock(t){
    return svg(228,228,'Analogue clock at '+time(t),
      '<circle cx="114" cy="114" r="110" fill="white" stroke="#127664" stroke-width="5"/>'+
      repeat(60,i=>'<path d="M114 9V'+(i%5?15:22)+'" stroke="#195977" stroke-width="'+(i%5?1.5:3)+'" transform="rotate('+6*i+' 114 114)"/>')+
      repeat(12,i=>text(114+78*Math.sin(i*Math.PI/6),120-78*Math.cos(i*Math.PI/6),i||12))+
      '<path d="M114 114V65" stroke="#103452" stroke-width="9" stroke-linecap="round" transform="rotate('+t/2+' 114 114)"/>'+
      '<path d="M114 114V20" stroke="#c35212" stroke-width="5" stroke-linecap="round" transform="rotate('+t*6+' 114 114)"/>'+dot(114,114));
  }
  const outcomes=values=>div('draws',values.map(v=>'<i class="'+(v?'blue':'tc-amber')+'">'+(v?'B':'G')+'</i>').join(''));
  function make(topic,key,g,rng,example,inputs){
    const fixed=example?window.Y3Models[topic][g]:null,data=inputs||fixed?.[1];
    const [title,...generic]=window.Y3Cues[key];
    const [prompt,...labels]=fixed?fixed.slice(2):generic;
    const pick=arr=>arr[rng(0,arr.length-1)];
    const take=arr=>arr.splice(rng(0,arr.length-1),1)[0];
    let grouping;
    function task(answer,sums,draw,options={}){
      let {choices,activity,step=1,errors=[]}=options;
      if(!choices){
        const pool=[...new Set([...errors,answer-step,answer+step,answer-2*step,answer+2*step].filter(x=>x>=0&&x!==answer))];
        choices=[answer,take(pool),take(pool)];
      }
      const frames=list(4,draw);
      return {key,g,title,grouping,prompt,focus:prompt,column:options.column,frames,visual:frames[0],solved:frames[3],activity,
        answer:String(answer),choices:choices.map(String),narration:fixed?'canopy-'+topic+'-'+g:key,
        steps:labels.map((label,i)=>({label,sum:String(sums[i])}))};
    }
    if(topic===0){
      if(key==='tCompose'){
        const [n]=data||[g===0?rng(212,986):rng(1,9)*1000+rng(10,99)],p=expanded(n);
        return task(n,[f(p[0]),p.slice(1).join(' + ')||'0',f(n)],s=>label(p.map(f).join(' + '))+
          (s?table([['',digits(n).map((v,i)=>s===3||!v&&s===2||i===(n<1000?1:0)?v:'?')]]):''),{errors:[n+100,n-100,n+10]});
      }
      if(key==='tValue'){
        const [a,i]=data||[rng(1234,9876),rng(0,3)],d=digits(a)[i],v=10**(3-i);
        return task(d*v,[d,names[i],d+' × '+f(v)+' = '+f(d*v)],s=>table([['',digits(a)]],i),{step:v,errors:[d,d*10,d*100]});
      }
      if(key==='tRename'){
        const [a]=data||[rng(2,9)*1000+rng(1,9)*100+rng(1,9)*10],ds=digits(a),n=ds[1]+10;
        const draw=k=>label(f(a)+' = '+f((ds[0]-1)*1000)+' + ? hundreds + '+ds[2]*10)+table([['',[ds[0]-k,ds[1]+10*k,ds[2],0]]],k);
        return task(n,['1,000 = 10 hundreds',ds[0]+' − 1 = '+(ds[0]-1),ds[1]+' + 10 = '+n],s=>draw(s>=2?1:0),
          {activity:{label:'Open a thousand',frames:[draw(0),draw(1)]},errors:[n-10,n+10]});
      }
      if(key==='tCompare'||key==='tOrder'){
        const order=key==='tOrder',h=rng(1,9)*1000+100*rng(0,8);
        const vals=data||(order?[rng(10001,10050),rng(9900,9999),rng(10051,10200)]:[h+rng(10,49),h+rng(51,99)]);
        const sorted=[...vals].sort((a,b)=>a-b),n=sorted[1];
        const display=!fixed&&rng(0,1)?[...vals].reverse():vals;
        return task(n,order?[f(sorted[0]),sorted.map(f).join(' < '),f(n)]:
          [f(Math.floor(n/100)*100),digits(sorted[1])[2]+' tens > '+digits(sorted[0])[2]+' tens',f(n)],
          s=>row(...(s>=2?sorted:display).map(v=>card(f(v),s===3&&v===n))),{choices:order?vals:[...vals,'Equal']});
      }
      const boundary=key==='tBoundary',unit=g===6?10:100;
      const [a,b]=data||[boundary?rng(12,98)*100:rng(g===6?20:10,g===6?95:99)*unit+rng(1,unit-1),unit];
      const low=boundary?a-b:a-a%b,hi=low+b,mid=low+b/2,n=boundary?mid:a<mid?low:hi;
      return task(n,boundary?[f(low),'+'+b/2,f(mid)]:[f(low)+' or '+f(hi),f(mid),f(n)],s=>
        label((boundary?'Target · ':'')+f(a)+' · nearest '+b)+svg(410,102,'Number line from '+f(low)+' to '+f(hi),
          line(46,52,364,52,'#115b66',4)+[low,mid,hi].map((v,i)=>line(46+159*i,41,46+159*i,63)+text(46+159*i,88,s||i!==1?f(v):'?',20)).join('')+
          (boundary&&!s?'':dot(46+(a-low)*318/b-(boundary?159:0),52,9))+(s===3?text(46+318*(n-low)/b,26,f(n),20):'')),
        {step:boundary?1:b,errors:boundary?[mid+1,mid-1]:[low,hi]});
    }
    if(topic===1||topic===2){
      const plus=topic===1,op=plus?'+':'−',small=()=>rng(1,4),big=()=>rng(5,9);
      function generate(){
        switch(key){
          case 'tAddSplit':return [small()*10+small()+(g?100*small():0),small()*10+small()+(g?100*small():0)];
          case 'tBridge':return [rng(4,9)*10+big(),rng(14,68)];
          case 'tAdjust':return [rng(112,765),rng(1,4)*100-rng(1,4)];
          case 'tAdjustSub':return [rng(512,975),rng(1,4)*100-rng(1,4)];
          case 'tUp':return [rng(101,127),rng(71,99)];
          case 'tSubtract':return [big()*10+big()+(g?100*big():0),small()*10+small()+(g?100*small():0)];
          case 'tStart':return [rng(1120,3980),rng(1425,5240)];
          case 'tMissing':{const a=rng(1450,6380);return [a,a-a%1000+rng(2,3)*1000];}
          case 'tZero':return g===6?[rng(3,9)*100+small(),rng(1,2)*100+big()*10+big()]:
            [rng(4,9)*1000+small(),rng(1,3)*1000+big()*100+big()*10+big()];
          case 'tAddColumn':{
            const high=g===6||g===8?big:small,middle=g===4||g===7?small:big;
            return [(g>6?1000*small():0)+100*high()+10*middle()+big(),(g>6?1000*small():0)+100*high()+10*middle()+big()];
          }
          default:return [(g===7?big()*1000:0)+big()*100+(g===5?small():big())*10+small(),
            (g===7?small()*1000:0)+small()*100+(g===5?big():small())*10+big()];
        }
      }
      const [a,b]=data||generate();
      const missing=key==='tMissing',start=key==='tStart',up=key==='tUp';
      const n=start?a+b:missing?b-a:plus?a+b:a-b;
      const head=s=>label(missing?f(a)+' + '+(s===3?f(n):'?')+' = '+f(b):f(a)+' '+op+' '+f(b)+' = '+(s===3?f(n):'?'));
      const errors=[n+10,n-10,n+100,n-100];
      if(start)return task(n,['Sold + left',f(a)+' + '+f(b),f(n)+' − '+f(a)+' = '+f(b)],
        s=>row(card('Sold '+f(a)),card('Left '+f(b)))+bar(s===3?f(n):'At first',f(a),f(b),a,b),{errors});
      if(missing||up){
        const x=missing?a:b,y=missing?b:a,m=missing?x-x%1000+1000:100;
        return task(n,[f(x)+' → '+f(m),f(m)+' → '+f(y),f(m-x)+' + '+f(y-m)+' = '+f(n)],
          s=>head(s)+jump(x,m,y,s),{errors});
      }
      if(['tAddColumn','tSubColumn','tZero'].includes(key)){
        const {trades,top,bottom,w}=regroup(a,b,plus);
        const last=trades.length-1,final=trades[last],zero=key==='tZero';
        const visible=arr=>arr.map((v,i)=>!i&&v===0?'':v);
        const draw=k=>head(0)+table(plus?[['',visible(top)],['+',visible(bottom)],['=',trades[k]]]:[['',trades[k]],['−',visible(bottom)]],k?w-k-1:-1);
        const sums=plus?[a%10+' + '+b%10+' = '+trades[0].at(-1),trades[1].at(-2)+' tens',f(a)+' + '+f(b)+' = '+f(n)]:
          zero?[w===4?'1,000 = 10 hundreds':'100 = 10 tens',final.map((v,i)=>v*10**(w-i-1)).map(f).join(' + '),f(a)+' − '+f(b)+' = '+f(n)]:
          [final.at(-1)+' − '+bottom.at(-1)+' = '+n%10,final.at(-2)+' − '+bottom.at(-2)+' = '+Math.floor(n/10)%10,f(a)+' − '+f(b)+' = '+f(n)];
        return task(n,sums,s=>s===3?head(3)+table([['',plus?visible(top):final],[op,visible(bottom)],['=',visible(digits(n,w))]])+
          (plus?'':label(f(n)+' + '+f(b)+' = '+f(a))):draw(s===2?last:s),
          {column:{a,b,add:plus},errors,activity:{label:plus?'Regroup ten':'Exchange one place',frames:trades.map((_,i)=>draw(i))}});
      }
      const adjust=key==='tAdjust'||key==='tAdjustSub',bridge=key==='tBridge';
      const part=adjust?Math.ceil(b/100)*100:bridge?10-a%10:b-b%10;
      const mid=plus?a+part:a-part;
      return task(n,[adjust?b+' → '+part:bridge?a+' + '+part+' = '+mid:expanded(b).join(' + '),
        bridge?b+' − '+part+' = '+(b-part):a+' '+op+' '+part+' = '+mid,
        mid+(n>=mid?' + ':' − ')+Math.abs(n-mid)+' = '+n],
        s=>head(s)+row(card(a),label('→'),card(s>=2||s&&bridge?mid:'?'),label('→'),card(s===3?n:'?',s===3)),{errors});
    }
    if(topic===3){
      if(key==='tProduct'){
        const [a,b]=data||[g===6?rng(12,39):g===7?rng(41,98):g===8?rng(111,248):100*rng(2,8)+rng(1,9),rng(g===6?2:4,g===6?5:9)];
        grouping={a,b};
        const p=expanded(a),n=a*b;
        return task(n,[p.join(' + '),p.map(v=>f(v*b)).join(' + '),f(n)],s=>label(a+' × '+b+' = '+(s===3?f(n):'?'))+
          row(...p.map(v=>card(v+' × '+b+(s>=2?'<small>'+f(v*b)+'</small>':''),s===2))),{errors:[n+10,n-10,n-b,n+b]});
      }
      const nine=key==='tNine',half=key==='tRows';
      const [a,b]=data||[nine?9:half?2*rng(2,5):rng(6,8),half?pick([2,3,4,5,10]):rng(2,9)];
      grouping={a,b};
      const split=nine?10:half?a/2:5,n=a*b;
      const draw=s=>label(a+' × '+b+' = '+(s===3?n:'?'))+
        '<div class="tc-array" style="--w:'+b+'">'+repeat((nine&&s?10:a)*b,i=>'<i class="'+(s&&nine&&i>=9*b?'ghost':s&&i>=split*b?'tc-amber':'blue')+'"></i>')+'</div>';
      return task(n,[nine?'9 = 10 − 1':a+' = '+split+' + '+(a-split),split+' × '+b+' = '+split*b,
        split*b+(nine?' − ':' + ')+Math.abs(a-split)*b+' = '+n],draw,
        {step:b,activity:{label:nine?'Show the missing row':'Split the rows',frames:[draw(0),draw(1)]}});
    }
    if(topic===4){
      const divide=key==='tDivide',share=key==='tShare',left=key==='tLeft',full=key==='tFull',box=key==='tPencils';
      const b=data?.[1]??rng(g===0?2:4,g===0?5:9),count=rng(4,10);
      if(divide){
        const n=data?data[0]/b:count,a=b*n;
        grouping={a,b};
        return task(n,[b+' × ? = '+a,n+' × '+b+' = '+a,a+' ÷ '+b+' = '+n],
          s=>label(a+' ÷ '+b+' = '+(s===3?n:'?'))+label(b+' × '+(s>=2?n:'?')+' = '+a));
      }
      if(share){
        const part=data?.[2]??b*(g<=3?10:g===4?20:100),a=data?.[0]??(part+b*rng(1,9)),n=a/b;
        grouping={a,b,c:part};
        return task(n,[a+' = '+part+' + '+(a-part),part/b+' + '+(a-part)/b,n+' × '+b+' = '+a],
          s=>label(a+' shared among '+b+' teams')+(s?bar(a,part,a-part,part,a-part):'')+
            (s>=2?row(...list(b,()=>card(part/b+'<small>+ '+(a-part)/b+'</small>'))):''),{errors:[n-10,n+10]});
      }
      const a=data?.[0]??count*b+rng(1,b-1),q=Math.floor(a/b),r=a%b,n=left?r:full?q:q+1;
      grouping={a,b};
      const noun=box?'pencils':left?'counters':'seedlings';
      const info=label(a+' '+noun+' · '+b+' per '+(box?'box':left?'group':'tray'));
      const dots=k=>repeat(k,()=>'<i></i>');
      const draw=k=>info+div('trays',repeat(k,()=>div('tray',dots(b))))+
        (a>k*b?div('loose',dots(a-k*b)):'');
      const packed=()=>info+div('trays',repeat(q,()=>div('tray',dots(b)))+div('tray extra',dots(r)));
      const frames=list(q+1,draw);
      if(!full&&!left)frames.push(packed());
      return task(n,[q+' × '+b+' = '+q*b,a+' − '+q*b+' = '+r,full?q+' × '+b+' + '+r+' = '+a:left?r+' < '+b:q+' + 1 = '+n],
        s=>s===0?draw(0):s===3?frames.at(-1):draw(q),
        {activity:{label:box?'Fill a box':left?'Make a group':'Fill a tray',frames},errors:[q,r,q+1]});
    }
    if(topic===5){
      const lineMark=key==='tLine',equiv=key==='tEquivalent',compare=key==='tCompareFrac';
      const frac=(a,d)=>a+'/'+d;
      const wrongFractions=(a,d)=>{
        const pool=list(d+1,i=>i).filter(i=>i!==a);
        return [a,take(pool),take(pool)].map(x=>frac(x,d));
      };
      if(lineMark){
        const d=data?.[1]??(g===0?rng(3,10):rng(5,12)),a=data?.[0]??(g===0?1:g===2?d-1:rng(2,d-2)),ans=frac(a,d);
        const x=i=>20+i*392/d;
        return task(ans,[d+' spaces',a+' steps',ans],s=>svg(432,103,'Number line from zero to one',
          line(20,56,412,56,'#0b7469',4)+repeat(d+1,i=>line(x(i),42,x(i),69,'#134267')+
            (i===0||i===d?text(x(i),94,i===0?0:1,21):s>=2&&i<=a?text(x(i),94,i,16):''))+
          dot(x(a),56,9)+text(x(a),28,s===3?ans:'?',21)),{choices:wrongFractions(a,d)});
      }
      if(compare){
        const d=rng(3,9),k=rng(1,d-2);
        const [a,b,c,e]=data||(g===3?[1,d,1,rng(d+1,12)]:[k,d,rng(k+1,d-1),d]);
        const left=frac(a,b),right=frac(c,e),ans=a*e>c*b?left:right;
        const rows=[[a,b],[c,e]];
        if(!fixed&&rng(0,1))rows.reverse();
        return task(ans,['Same whole',left+' and '+right,ans],s=>rows.map(([p,q])=>row(card(frac(p,q),s===3&&frac(p,q)===ans),strip(q,p))).join(''),
          {choices:[left,right,'Equal']});
      }
      if(equiv){
        const b=data?.[1]??rng(2,6),a=data?.[0]??rng(1,b-1),c=data?.[2]??b*rng(2,4),n=a*c/b;
        return task(n,[frac(a,b),c/b+' per part',frac(a,b)+' = '+frac(n,c)],s=>strip(b,a)+strip(c,s>=2?n:0)+label(frac(a,b)+' = '+frac(s===3?n:'?',c)));
      }
      if(key==='tFracSum'||key==='tFracDiff'){
        const add=key==='tFracSum',d=rng(5,12),x=rng(2,d-2);
        const [a,b,c]=data||[x,rng(1,add?d-x-1:x-1),d],n=add?a+b:a-b;
        return task(frac(n,c),[c+' equal parts',a+(add?' + ':' − ')+b+' = '+n,frac(n,c)],
          s=>label(frac(a,c)+(add?' + ':' − ')+frac(b,c))+
            (s<2?strip(c,a)+(add?strip(c,b):''):add?strip(c,a,b):strip(c,n)),
          {choices:wrongFractions(n,c)});
      }
      const whole=key==='tRebuild',d=data?.[2]??rng(3,9),a=data?.[1]??rng(2,d-1);
      const unit=data?data[0]/(whole?a:d):rng(3,12),n=unit*(whole?d:a),given=unit*(whole?a:d);
      return task(n,[whole?a+' parts':d+' groups',given+' ÷ '+(whole?a:d)+' = '+unit,unit+' × '+(whole?d:a)+' = '+n],
        s=>label(whole?frac(a,d)+' = '+given+' cm':frac(a,d)+' of '+given)+strip(d,a)+(s>=2?label(unit+' per part'):''),{errors:[unit,given]});
    }
    if(topic===6){
      if(g<4){
        const mass=key==='tMass'||key==='tMassGap',gap=g>=2,base=mass?1000:100,unit=mass?'g':'cm';
        const [a,b,c]=data||[rng(gap?3:1,8),rng(1,base-1),rng(base+10,base*2-1)];
        const total=a*base+b,n=gap?total-c:total,mid=2*base;
        const desc=a+(mass?' kg ':' m ')+b+' '+unit;
        return task(n,gap?[f(total)+' '+unit,f(mid-c)+' to '+f(mid),f(mid-c)+' + '+f(total-mid)+' = '+f(n)]:
          [f(base)+' '+unit,a+' × '+f(base),f(total)+' '+unit],
          s=>gap?div('measure',(mass?'Bag A · ':'Blue · ')+(s?f(total)+' '+unit:desc))+
            '<div class="tc-measure other" style="--portion:'+Math.round(100*c/total)+'%">'+(mass?'Bag B · ':'Gold · ')+f(c)+' '+unit+'</div>'+
            (s?bar(f(total),f(c),s===3?f(n):'?',c,n):''):label(desc)+(s?label(a+' × '+f(base)+' + '+b):''),
          {errors:[n+base,n-base,n+10]});
      }
      const per=key==='tPerimeter',side=key==='tSide',fence=key==='tFence',cut=key==='tCut';
      const x=rng(g>5?8:4,g>5?14:9),y=rng(3,7);
      const [a,b,c,d]=data||(side?[x*y,x]:fence?[2*(x+y),x]:[x,y,rng(2,x-2),rng(1,y-1)]);
      const n=side?a/b:fence?a/2-b:cut?a*b-c*d:per?2*(a+b):a*b;
      const w=side||fence?b:a,h=side||fence?n:b,u=fence?'m':'cm';
      const sums=side?[a+' cm²',b+' cm',a+' ÷ '+b+' = '+n]:
        fence?['2 lengths + 2 widths',a+' ÷ 2 = '+a/2,a/2+' − '+b+' = '+n]:
        cut?[a+' × '+b+' = '+a*b,c+' × '+d+' = '+c*d,a*b+' − '+c*d+' = '+n]:
        per?['Around the edge',2*a+' + '+2*b,'2 × '+(a+b)+' = '+n+' cm']:[a+' across',b+' rows',a+' × '+b+' = '+n+' cm²'];
      return task(n,sums,s=>{
        const unknown=(side||fence)&&s<3;
        const width=unknown?8:w,height=unknown?4:h;
        return (side?label('Area · '+a+' cm²'):fence?label('Perimeter · '+a+' m'):cut?label('Corner · '+c+' cm × '+d+' cm'):'')+
          svg(100+width*28,52+height*28,'Rectangle '+w+' '+u+' across',
            text(12+width*14,24,w+' '+u,19)+text(57+width*28,44+height*14,(unknown?'?':h)+' '+u,19)+
            (cut?line(12,32,12+width*28,32)+line(12,28,12,36)+line(12+width*28,28,12+width*28,36)+
              line(20+width*28,38,20+width*28,38+height*28)+line(16+width*28,38,24+width*28,38)+
              line(16+width*28,38+height*28,24+width*28,38+height*28):'')+
            (unknown?rect(12,38,width*28,height*28,'#c3eee1'):repeat(w*h,i=>{
              const col=i%w,r=Math.floor(i/w),removed=cut&&col>=w-c&&r<d;
              return removed&&(s===0||s===3)?'':rect(12+col*28,38+r*28,28,28,removed?'#ffcb80':s&&r===0&&!per?'#f7dc8a':'#bfeee4');
            }))+(per&&s?'<rect x="12" y="38" width="'+w*28+'" height="'+h*28+'" stroke="#c95316" stroke-width="6" fill="none"/>':''));
      },{errors:[n+2,n-2,per?a*b:2*(w+h)]});
    }
    if(topic===7){
      if(key==='tAngle'){
        const [a,b]=data||[g===0?rng(3,14)*5:g===1?90:rng(21,32)*5,rng(-9,9)*5];
        const choices=['Acute','Right','Obtuse'],answer=choices[a<90?0:a===90?1:2];
        const x=r=>115+r*Math.cos(a*Math.PI/180),y=r=>115-r*Math.sin(a*Math.PI/180);
        return task(answer,['90°',a===90?'= 90°':a<90?'< 90°':'> 90°',answer],s=>svg(230,230,'Two rays with a marked opening',
          '<g transform="rotate('+b+' 115 115)">'+
          '<path d="M115 115H168 A53 53 0 0 0 '+x(53)+' '+y(53)+'Z" fill="#ffdc89"/>'+
          (s?'<path d="M115 115V15M115 89h26v26" stroke="#098770" stroke-width="3" fill="none" stroke-dasharray="5 3"/>':'')+
          line(115,115,215,115,'#133b68',5)+line(115,115,x(100),y(100),'#133b68',5)+dot(115,115)+'</g>'),{choices});
      }
      if(key==='tTurn'){
        const [a,b]=data||[rng(0,3),pick([-1,1])*(g-2)],dirs=['North','East','South','West'];
        const direction=i=>dirs[(a+Math.sign(b)*i+4)%4],answer=direction(Math.abs(b)),others=dirs.filter(x=>x!==answer);
        const draw=i=>label(Math.abs(b)+(Math.abs(b)===1?' quarter turn ':' quarter turns ')+(b>0?'clockwise':'anticlockwise'))+
          svg(230,230,'Compass facing '+direction(i),
            '<circle cx="115" cy="115" r="85" fill="#e0f6ee" stroke="#037967" stroke-width="3"/>'+
            text(115,21,'N')+text(216,122,'E')+text(115,226,'S')+text(14,122,'W')+
            '<path d="M115 174V53M89 82L115 53L141 82" transform="rotate('+(a+Math.sign(b)*i)*90+' 115 115)" stroke="#153d64" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>');
        return task(answer,[direction(0),list(Math.abs(b),i=>direction(i+1)).join(' → '),answer],
          s=>draw(Math.min(Math.abs(b),s)),{choices:[answer,take(others),take(others)],activity:{label:'Turn a quarter',frames:list(Math.abs(b)+1,draw)}});
      }
      const back=key==='tBackRoute',read=key==='tGrid';
      const randPair=()=>{const a=rng(1,5);return [a,pick([1,2,3,4,5].filter(v=>v!==a))];};
      const [x1,x2]=randPair(),[y1,y2]=randPair();
      const [x,y,dx=0,dy=0]=data||[x1,y1,read?0:back?x1-x2:x2-x1,read?0:back?y1-y2:y2-y1];
      const destX=x+(back?-dx:dx),destY=y+(back?-dy:dy),midX=back?x:destX,midY=back?destY:y;
      const point=(p,q)=>'('+p+', '+q+')',ans=point(destX,destY);
      const pool=list(25,i=>point(i%5+1,1+Math.floor(i/5))).filter(v=>v!==ans);
      const X=v=>27+v*39,Y=v=>217-v*39;
      const route=Math.abs(dx)+(dx>0?' east':' west')+' · '+Math.abs(dy)+(dy>0?' north':' south');
      return task(ans,[read?'Across first':point(x,y),read?x+' across · '+y+' up':point(midX,midY),ans],
        s=>(read?'':label((back?'Route to flag · ':'')+route))+svg(250,248,'Grid with '+(read||back?'a flag':'a starting dot'),
        repeat(6,i=>line(X(i),22,X(i),217,'#97b7b9')+line(27,Y(i),222,Y(i),'#97b7b9')+
          text(X(i),240,i,17)+(i?text(11,Y(i)+6,i,17):''))+
          (read&&s?line(X(x),Y(0),X(x),Y(y),'#ec952b',4)+line(X(0),Y(y),X(x),Y(y),'#ec952b',4):'')+
          (!read&&s>=2?line(X(x),Y(y),X(midX),Y(midY),'#077568',5):'')+
          (!read&&s===3?line(X(midX),Y(midY),X(destX),Y(destY),'#077568',5)+dot(X(destX),Y(destY),8):'')+
          (read||back?'<path d="M'+X(x)+' '+Y(y)+'v-17l20 6-20 6" stroke="#84320c" fill="#f59a24" stroke-width="3"/>':'')+dot(X(x),Y(y),8)),
        {choices:[ans,take(pool),take(pool)]});
    }
    if(topic===8){
      if(g<=5){
        const read=key==='tClock',begin=key==='tBegin',elapsed=key==='tElapsed';
        const [h,m,d=0]=data||[rng(1,12),read?(g===0?5*rng(1,11):5*rng(0,11)+rng(1,4)):begin?rng(5,24):rng(31,55),
          read?0:g===4?rng(91,114):rng(32,59)];
        const t=h*60+m,end=t+(begin?-d:d),at=begin?m:60-m,other=d-at;
        const ans=time(end);
        const sums=read?[Math.floor(m/5)+' × 5 = '+(m-m%5),m-m%5+' + '+m%5+' = '+m,ans]:
          elapsed?[at+' min',other>=60?'60 + '+other%60+' min':other+' min',at+' + '+other+' = '+d]:
          [time(t)+' → '+time(t+(begin?-at:at)),d+' − '+at+' = '+other,ans];
        return task(elapsed?d:ans,sums,s=>read?clock(t):label((begin?'Finish · ':'Start · ')+time(t)+(elapsed?' → '+ans:' · '+d+' min'))+
          row(clock(t),label(begin?'←':'→'),elapsed||s>=2?clock(end):card('?')),
          elapsed?{errors:[d-10,d+10,d-60],step:5}:{choices:[ans,time(end+pick([-5,5])),time(end+pick([-60,60]))]});
      }
      if(key==='tEstimate'){
        const [a,b]=data||[rng(2,8)*100+5*rng(11,19),rng(1,7)*100+5*rng(1,9)];
        const u=Math.round(a/100),v=Math.round(b/100);
        return task(u+v,[money(a)+' → $'+u,money(b)+' → $'+v,'$'+(u+v)],
          s=>row(card(money(a),s===1),label('+'),card(money(b),s===2)));
      }
      if(key==='tBudget'){
        const [a,b,c]=data||[rng(15,25)*100,rng(60,115)*5,rng(23,65)*5];
        const left=a-b,n=Math.floor(left/c);
        return task(n,[money(left),n+' × '+money(c)+' = '+money(n*c),money(left-n*c)+' left'],
          s=>label('Budget · '+money(a))+row(card('Book '+money(b)),card('Pen '+money(c)+' each'))+
          (s?bar(money(a),money(b),money(left),b,left):''));
      }
      const copies=key==='tCopies';
      const [a,b,c]=data||(copies?[2500,rng(3,6),rng(21,78)*5]:[1000,5*rng(50,104),5*rng(20,90)]);
      const price=copies?b*c:b+c,n=a-price;
      return task(money(n),copies?[b+' × $'+Math.floor(c/100),b+' × '+c%100+'c · '+money(price)+' total',money(a)+' − '+money(price)+' = '+money(n)]:
        [b+'c + '+c+'c',money(price),money(a)+' − '+money(price)+' = '+money(n)],
        s=>label('Pay '+money(a))+row(card(copies?b+' notebooks':'Book '+money(b)),card(copies?money(c)+' each':'Pen '+money(c)))+
          (s>=2?bar(money(a),money(price),s===3?money(n):'?',price,n):''),
        {choices:[n,n+10,n-10].map(money)});
    }
    if(topic===9){
      if(g<5){
        const single=key==='tBar',gap=key==='tBarGap',hidden=key==='tBarMissing';
        const k=rng(4,9),scale=pick(g<2?[2,5]:[2,5,10]);
        const [a,b,c,d]=data||(hidden?[(k+rng(2,10))*scale,k,scale]:[k,rng(1,gap?k-1:10),scale,rng(0,1)]);
        const u=(hidden?b:a)*c,v=hidden?a-u:b*c,n=single?(d?v:u):gap?u-v:hidden?v:u+v;
        const sums=single?[c+' per space',(d?b:a)+' spaces',(d?b:a)+' × '+c+' = '+n]:
          gap?[u,v,u+' − '+v+' = '+n]:hidden?[a+' total',b+' × '+c+' = '+u,a+' − '+u+' = '+v]:
          [c+' per space',u+' and '+v,u+' + '+v+' = '+n];
        return task(n,sums,s=>(hidden?label('Total · '+a+' books'):'')+
          svg(328,225,'Books read by blue and gold teams',repeat(11,i=>text(24,182-16*i,i*c,15)+line(48,177-i*16,316,177-i*16,'#a0c1c1',1))+
          [u,v].map((z,i)=>text(114+130*i,206,(single&&d===i?'● ':'')+(i?'Gold':'Blue'))+
            (hidden&&i&&s<3?text(244,120,'?',28):rect(78+130*i,177-z/c*16,72,z/c*16,i?'#f9b649':'#54a5dc')+
            (s>=2?text(114+130*i,172-z/c*16,z,15):''))).join('')),{step:c,errors:[a,b]});
      }
      if(key==='tChance'||key==='tLeast'){
        const pool=[1,2,3,4,5,6,7,8],vals=data||[take(pool),take(pool),take(pool)];
        const colours=['Blue','Gold','Green'],least=key==='tLeast';
        const answer=colours[vals.indexOf(least?Math.min(...vals):Math.max(...vals))];
        return task(answer,['Equal chance per counter',vals.join(' · '),answer],
          s=>vals.map((v,i)=>row(card(colours[i],s===3&&answer===colours[i]),div('draws',repeat(v,()=>'<i class="'+(i===1?'tc-amber':colours[i].toLowerCase())+'"></i>')))).join(''),
          {choices:colours});
      }
      const gap=key==='tTrialGap',rest=key==='tTrialRest',x=rng(2,8);
      const [a,b]=data||[x,pick(list(9,i=>i+1).filter(y=>y!==x))];
      const n=gap?Math.abs(a-b):rest?20-a-b:a+b;
      function sequence(total){
        const pool=list(10,i=>i<total);
        return list(10,()=>take(pool));
      }
      const rows=[sequence(a),sequence(b)];
      return task(n,gap?['10 draws each',a+' and '+b,Math.max(a,b)+' − '+Math.min(a,b)+' = '+n]:
        rest?[a+' + '+b+' = '+(a+b),'20 draws',20+' − '+(a+b)+' = '+n]:
        ['10 draws each',a+' and '+b,a+' + '+b+' = '+n],
        s=>label('Bag · 1 blue, 1 gold · replace each draw')+rows.map((r,i)=>outcomes(r)+(s>=2?label([a,b][i]+' blue'):'')).join(''),
        {activity:{trial:true}});
    }
    if(topic===10){
      function generate(){
        switch(key){
          case 'tLost':return [rng(115,195),rng(55,96)];
          case 'tBefore':return [rng(28,86),rng(100,183)];
          case 'tBoth':case 'tFewer':return [rng(112,282),rng(21,89)];
          case 'tSell':return [rng(4,9),rng(21,48),rng(30,78)];
          case 'tTeam':{const c=rng(4,9),t=c*rng(16,34),a=rng(31,t-26);return [a,t-a,c];}
          case 'tUndo':return [rng(51,135),rng(25,82),rng(250,530)];
          case 'tPair':{const b=rng(9,43);return [2*rng(24,72)+b,b];}
          default:{const b=rng(5,10);return [b*rng(6,16)+rng(1,b-1),b,rng(2,7)];}
        }
      }
      const [a,b,c]=data||generate();
      const more=key==='tBoth',other=more?a+b:a-b,packs=Math.ceil(a/b);
      let n,sums,view;
      switch(key){
        case 'tLost':case 'tBefore':{
          const lost=key==='tLost',whole=lost?a:b,part=lost?b:a;n=whole-part;
          sums=lost?[part,'+'+(100-part),100-part+' + '+(whole-100)+' = '+n]:
            [whole+' total',whole+' − '+part+' = '+n,n+' + '+part+' = '+whole];
          view=s=>label(lost?'Books · '+a+' before · '+b+' now':'Shells · collected '+a+' · now '+b)+bar(whole,part,s===3?n:'?',part,n);
          break;
        }
        case 'tBoth':case 'tFewer':
          n=a+other;sums=[a,a+(more?' + ':' − ')+b+' = '+other,a+' + '+other+' = '+n];
          view=s=>label((more?'Cans':'Books')+' · first '+a+' · second '+b+(more?' more':' fewer'))+
            bar(more?s>=2?other:'Second':a,more?a:s>=2?other:'Second',b,more?a:other,b);break;
        case 'tSell':
          n=a*b-c;sums=[b+' per box',a+' × '+b+' = '+a*b,a*b+' − '+c+' = '+n];
          view=s=>label(a+' boxes · '+b+' pencils each · sold '+c)+bar(s>=2?a*b:'All pencils',c,s===3?n:'?',c,n);break;
        case 'tTeam':
          n=(a+b)/c;sums=[a+' and '+b,a+' + '+b+' = '+(a+b),a+b+' ÷ '+c+' = '+n];
          view=s=>label('Groups of '+a+' and '+b+' · '+c+' teams')+bar(s>=2?a+b:'All children',a,b,a,b)+strip(c,0);break;
        case 'tUndo':
          n=c+b-a;sums=['+'+b,c+' + '+b+' = '+(c+b),c+b+' − '+a+' = '+n];
          view=s=>label('Bags · get '+a+' · sell '+b+' · now '+c)+row(card(s===3?n:'?'),label('←'),card(s>=2?c+b:'?'),label('←'),card(c));break;
        case 'tPair':
          n=(a-b)/2;sums=[a+' − '+b,a-b,(a-b)+' ÷ 2 = '+n];
          view=s=>label(a+' tiles · one box has '+b+' more')+bar(a,s>=2?a-b:'Two equal parts',b,a-b,b)+bar(s>=2?a-b:'Equal parts',s===3?n:'?',s===3?n:'?',1,1);break;
        case 'tBuyPacks':case 'tSurplus':{
          const buy=key==='tBuyPacks';n=buy?packs*c:packs*b-a;
          sums=buy?[(packs-1)*b+' < '+a,packs+' packs',packs+' × $'+c+' = $'+n]:
            [packs+' packs',packs+' × '+b+' = '+packs*b,packs*b+' − '+a+' = '+n];
          view=s=>label((buy?'Need '+a+' pencils':a+' pupils')+' · '+b+' per pack'+(buy?' · $'+c+' each':''))+
            (s?bar(packs*b+' pencils',a,s===3?packs*b-a:'?',a,packs*b-a):'');break;
        }
      }
      return task(n,sums,view,{errors:[n-10,n+10]});
    }
    throw Error('Unknown Year 3 skill '+key);
  }
  function startingCheck(){
    const rng=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    return [[2,6,[302,157]],[3,3,[6,7]]].map(([topic,g,data])=>{
      const unit=window.mathsPath('3')[topic];
      return {q:make(topic,unit.methods[g],g,rng,false,data),url:unit.href+'&example='+(g+1)};
    });
  }
  function mount(figure,q,step,mode){
    if(!q.activity||mode==='test'||mode==='check')return;
    const {frames,trial}=q.activity;
    const button=document.createElement('button');
    button.className='tc-action';button.type='button';
    const host=document.createElement('div');
    host.className='tc-stage';
    host.setAttribute('aria-live','polite');
    if(trial){
      if(mode!=='learn')return;
      button.textContent='Try 10 more draws';
      button.onclick=()=>{
        const values=list(10,()=>Math.random()<.5),blue=values.filter(Boolean).length;
        host.innerHTML=label('New round · '+blue+' blue · '+(10-blue)+' gold')+outcomes(values);
      };
    }else{
      host.append(...figure.childNodes);
      let pos=Math.max(0,frames.indexOf(q.frames[step]));
      const update=()=>button.textContent=pos===frames.length-1?'Start again':q.activity.label;
      button.onclick=()=>{pos=(pos+1)%frames.length;host.innerHTML=frames[pos];update();};
      update();
    }
    figure.append(host,button);
  }
  window.YearThree={make,startingCheck,mount};
})();
