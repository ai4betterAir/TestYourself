// Year 4. Generate diagrams, method steps and answers from the same inputs.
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
  const strip=(d,a,b=0)=>div('strip',repeat(d,i=>'<i class="'+(i<a?'blue':i<a+b?'tc-amber':'')+'"></i>'));
  const bar=(whole,a,b,x,y)=>div('bar','<strong>'+whole+'</strong><div><span style="flex:'+x+'">'+a+'</span><span style="flex:'+y+'">'+b+'</span></div>');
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
  function make(topic,key,g,rng,example,inputs){
    const fixed=example?window.Y4Models[topic][g]:null,data=inputs||fixed?.[1];
    const [title,...generic]=window.Y4Cues[key];
    const [prompt,...labels]=fixed?fixed.slice(2):generic;
    if(fixed&&key!==fixed[0])throw Error('Wrong lesson for '+key);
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
        answer:String(answer),choices:choices.map(String),narration:fixed?'ridge-'+topic+'-'+g:key,
        steps:labels.map((label,i)=>({label,sum:String(sums[i])}))};
    }
    const activity=(draw,name,n=4)=>({label:name,frames:list(n,draw)});
    const sum=(a,b)=>f(a)+' + '+f(b)+' = '+f(a+b);
    const diff=(a,b)=>f(a)+' − '+f(b)+' = '+f(a-b);
    const mul=(a,b)=>f(a)+' × '+f(b)+' = '+f(a*b);
    const divide=(a,b)=>f(a)+' ÷ '+f(b)+' = '+f(a/b);
    const equation=(a,op,b)=>label(f(a)+' '+op+' '+f(b));
    const places=(a,i=-1)=>row(...digits(a,5).map((v,j)=>card('<small>'+f(10**(4-j))+'</small>'+v,i===j)));
    const show=(answer,sums,question,options={})=>task(answer,sums,
      s=>question+(s?row(card(sums[s-1],true)):''),options);
    const pair=(a,b)=>row(card(f(a)),card(f(b)));
    const track=(a,b,n,s)=>svg(360,86,'From '+a+' to '+b,
      line(42,34,318,34)+[a,(a+b)/2,b].map((v,i)=>line(42+i*138,26,42+i*138,46)+
      (s>=2||i!==1?text(42+i*138,69,f(v),16):'')).join('')+dot(42+276*(n-a)/(b-a),34));
    if(topic===0){
      if(key==='rBuild'){
        const [a]=data||[g?rng(2,9)*10000+rng(1,9)*100+rng(1,9):rng(13215,94587)];
        const parts=digits(a,5).map((v,i)=>v*10**(4-i)).filter(Boolean);
        return task(a,[f(parts[0]),parts.slice(1).map(f).join(' + '),f(a)],s=>
          label(parts.map(f).join(' + '))+(s?places(a,s===1?0:-1):''),{errors:[a-100,a+1000]});
      }
      if(key==='rValue'){
        const [a,i]=data||[rng(11234,97536),pick([0,1,2,3])],d=digits(a,5)[i],unit=10**(4-i);
        return task(d*unit,[d,f(unit),mul(d,unit)],()=>places(a,i),{step:unit,errors:[d,d*unit/10]});
      }
      if(key==='rRename'){
        const [a]=data||[rng(32,99)*1000],n=Math.floor(a/10000),b=a/1000%10;
        return task(b+10,[n+' × 10,000 + '+f(b*1000),'10,000 = 10 × 1,000',sum(b,10)],s=>
          label(f(a)+' = '+f((n-1)*10000)+' + ? × 1,000')+row(card((s>=2?n-1:n)+' × 10,000'),card((s>=2?10+b:b)+' × 1,000',s>=2)),{errors:[b,a/1000]});
      }
      if(key==='rCompare'){
        const base=rng(116,954)*100,x=rng(1,8),y=rng(x+1,9);
        const [a,b]=data||[base+x*10+y,base+y*10+x],reverse=!fixed&&rng(0,1),i=digits(a,5).findIndex((d,j)=>digits(b,5)[j]!==d);
        return task(b,[f(Math.floor(a/100)*100),digits(b,5)[i]+' > '+digits(a,5)[i],f(b)],s=>places(reverse?b:a,s>=2?i:-1)+places(reverse?a:b,s>=2?i:-1),{choices:[b,a,'Equal']});
      }
      if(key==='rNext'){
        const [n,b]=data||[rng(14,89)*1000+rng(1,9)*100,pick([10,100,1000])];
        return show(n+b,[diff(n-b,n-2*b),'+'+f(b),sum(n,b)],label([n-2*b,n-b,n].map(f).join(' → ')+' → ?'),{step:b});
      }
      const [n,d]=data||(key==='rRound'?[g===5?rng(15300,46700):rng(51000,99200),g===5?100:1000]:
        g===8?[rng(26,99)*1000,1000]:[rng(3,10)*10000,pick([1000,10000])]);
      const direct=key==='rRound',lo=direct?Math.floor(n/d)*d:n-d,mid=lo+d/2,hi=lo+d;
      const answer=direct?(n>=mid?hi:lo):mid;
      return task(answer,[f(lo)+' to '+f(hi),direct?'Halfway · '+f(mid):divide(d,2),direct?f(n)+' → '+f(answer):diff(hi,d/2)],s=>
        label((direct?f(n)+' → ?':'? → '+f(n))+' · nearest '+f(d))+(direct||s>=2?track(lo,hi,direct?n:mid,s):''),{step:direct?d:1,errors:direct?[lo,hi,n]:[lo,mid-1]});
    }
    if(topic===1||topic===2){
      const add=topic===1;
      if(key==='rAddCol'||key==='rSubCol'){
        const [a,b]=data||(add?[g===4?rng(3100,6755):rng(13100,56899),g===4?rng(1289,2999):rng(5678,29999)]:
          [g===4?rng(5400,9700):g===5?rng(12,19)*1000+rng(1,8)*100+2:g===6?rng(4,9)*10000+rng(1,4):100000,g<=5?rng(1300,4899):rng(12345,39876)]);
        const {trades,top,bottom,w}=regroup(a,b,add),n=add?a+b:a-b;
        const band=(op,values)=>'<div class="rf-band" style="--w:'+w+'"><span>'+op+'</span>'+values.map(v=>'<b'+(v>9?' class="rf-hot"':'')+'>'+v+'</b>').join('')+'</div>';
        const draw=i=>div('table',band('',list(w,j=>['1','10','100','1k','10k','100k'][w-j-1]))+
          band('',add?top:trades[i])+band(add?'+':'−',bottom)+(add&&i>=0?band('=',trades[i]):''))+
          (i>=0?label('Exchange '+i+' of '+(trades.length-1)):'');
        const index=Math.max(0,trades.length-1);
        return task(n,[add?sum(a%10,b%10):f(a),trades[index].join(' · '),add?sum(a,b):diff(a,b)],
          s=>s===3?equation(a,add?'+':'−',b)+row(card(f(n),true)):draw(s===0&&add?-1:s===2?index:Math.min(s,index)),
          {column:{a,b,add},activity:index?activity(i=>draw(add?i-1:i),'Exchange one group',index+(add?2:1)):null,errors:[n+10,n-100]});
      }
      if(key==='rAddPart'||key==='rSubPart'){
        const [a,b]=data||[g?rng(1221,8536)*10:rng(54,78)*100,g?rng(13,89)*10:rng(12,43)*100];
        const h=b-b%100,op=add?sum:diff,n=add?a+b:a-b;
        const sums=!g?[a/100+' hundreds',op(a/100,b/100),f(n)]:[f(h)+' + '+b%100,op(a,h),op(add?a+h:a-h,b%100)];
        return show(n,sums,equation(a,add?'+':'−',b),{step:g?10:100});
      }
      if(key==='rAddNear'||key==='rSubNear'){
        const [a,b]=data||[rng(2145,9460),rng(981,999)],n=add?a+b:a-b;
        return show(n,[diff(1000,b),add?sum(a,1000):diff(a,1000),add?diff(a+1000,1000-b):sum(a-1000,1000-b)],equation(a,add?'+':'−',b),{errors:[n+1000-b,n-1000+b]});
      }
      if(key==='rAddRound'){
        const [a,b,d]=data||[rng(2123,17562),rng(3264,24518),pick([100,1000])],x=Math.round(a/d)*d,y=Math.round(b/d)*d;
        return show(x+y,[f(a)+' → '+f(x),f(b)+' → '+f(y),sum(x,y)],label('Nearest '+f(d))+equation(a,'+',b),{step:d});
      }
      if(key==='rAddThree'){
        const u=rng(12,36)*1000,t=rng(111,899);
        const [a,b,c]=data||[u-t,rng(1041,6934),rng(3,8)*1000+t];
        return show(a+b+c,[f(a)+' + '+f(c),sum(a,c),sum(a+c,b)],label([a,b,c].map(f).join(' + ')),{step:100});
      }
      if(key==='rAddLimit'){
        const [a,b,c]=data||[u4(),rng(1,5)*1000,0],limit=c||Math.ceil((a+b)/1000)*1000;
        return show(limit-a-b,[sum(a,b),f(a+b)+' < '+f(limit),diff(limit,a+b)],label('Limit · '+f(limit))+equation(a,'+',b),{step:10});
      }
      function u4(){return rng(19,61)*1000+rng(101,986);}
      if(key==='rAddMissing'||key==='rSubGap'){
        const [a,b]=data||(add?[u4(),rng(65,90)*1000]:[rng(12,89)*1000,rng(111,596)]);
        const lo=add?a:data?b:a-b,hi=add?b:a,step=add?1000:100,middle=(Math.floor(lo/step)+1)*step;
        return task(hi-lo,add?[diff(middle,lo),diff(hi,middle),sum(middle-lo,hi-middle)]:[f(lo),diff(middle,lo),sum(middle-lo,hi-middle)],
          s=>label(add?f(lo)+' + ? = '+f(hi):f(hi)+' − '+f(lo))+label(f(lo)+' → '+(s?f(middle):'?')+' → '+f(hi)),{step:10});
      }
      const start=key==='rSubStart',[a,b]=data||[rng(41000,59400),rng(11100,29300)],n=start?a+b:a-b;
      return task(n,[f(a)+' and '+f(b),start?sum(a,b):diff(a,b),start?diff(n,a):sum(n,b)],
        s=>label(start?'? − '+f(a)+' = '+f(b):f(a)+' − ? = '+f(b))+bar(start?(s===3?f(n):'?'):f(a),start?f(a):s===3?f(n):'?',f(b),start?a:n,b),{step:100});
    }
    if(topic===3){
      const times=key==='rTimes',split=key==='rSplit',hall=key==='rSeat';
      const [a,b]=data||[times?rng(4,12):g===2?rng(2,8)*10+rng(1,9):g===3?rng(2,9)*100+rng(1,9):g===4?rng(110,723)*10+rng(1,9):
        g<=7?rng(12,34+15*(g-5)):rng(112,485),times?pick([8,9,11,12]):split?rng(3,9):rng(1,g<=5?1:g-3)*10+rng(2,9)];
      grouping={a,b};
      const h=split?a-a%10:times?10:b-b%10,u=split?b:a,v=(split?a:b)-h;
      const n=a*b,part=u*h,rest=u*v;
      const sums=[(split?a:b)+' = '+f(h)+(v<0?' − ':' + ')+Math.abs(v),mul(u,h)+' · '+mul(u,Math.abs(v)),v<0?diff(part,-rest):sum(part,rest)];
      const draw=s=>{
        const cols=times?Math.max(10,b):split?a:b,cut=times?Math.min(10,b):h;
        const width=294,mid=width*cut/cols,showTiles=cols<=36&&u<=42;
        const lattice=showTiles?repeat(cols-1,i=>line(56+(i+1)*width/cols,38,56+(i+1)*width/cols,166,'#366988',.65))+
          repeat(u-1,i=>line(56,38+(i+1)*128/u,350,38+(i+1)*128/u,'#366988',.65)):'';
        const plot=rect(56,38,mid,128,'#a7dafc')+rect(56+mid,38,width-mid,128,v<0?'#f6d8d7':'#ffd37d')+
          lattice+
          line(56+mid,37,56+mid,167,'#015b55',3)+text(26,109,u,18)+
          text(56+mid/2,26,cut,18)+text(Math.min(347,56+(mid+width)/2),26,v<0?'−'+(-v):v,17);
        return label(hall?a+' rows · '+b+' seats per row':f(a)+' × '+b)+
          svg(370,178,'Row model for '+a+' times '+b,s?plot:rect(56,38,width,128,'#bce8df')+lattice+text(26,109,u)+text(204,26,split?a:b))+
          (s>=2?row(card(f(part)),label(rest<0?'−':'+'),card(f(Math.abs(rest)),true)): '')+
          (s===3?label('= '+f(n))+(g===5?label('Check · '+f((a+1)*b)+' − '+b+' = '+f(n)):
            g===2?label('Check · '+(a%2?mul(b,a):'2 × ('+a/2+' × '+b+') = '+f(n))):g===9&&fixed?label('Check · 15,300 − 612 = 14,688'):''):'');
      };
      return task(n,sums,draw,{activity:activity(draw,hall?'Split the rows':'Explore the parts'),errors:[part+v,part,n-u]});
    }
    if(topic===4){
      const estimate=key==='rEstimate',long=key==='rLong',adjust=key==='rAdjust'||key==='rLeft',bus=key==='rBus';
      const d=estimate?pick([2,4,5]):g>=7?pick([12,14,16,18,21,22,24,25,32]):rng(3,9);
      const guess=rng(2,4)*10;
      const count=g===0?rng(11,29):g===2?rng(1,3)*100+rng(2,9):g===3?rng(125,340):g===9?rng(1,3)*100+rng(1,9):rng(337,893);
      const [a,b,c]=data||[estimate?rng(2,9)*100+pick([-1,1])*rng(6,35):(adjust?guess-rng(2,5):count)*d+
        (bus||key==='rRem'||key==='rLeft'?rng(1,d-1):0),d,guess];
      grouping={a,b,c};
      const q=Math.floor(a/b),r=a%b;
      if(estimate){
        const x=Math.round(a/100)*100;
        return show(x/b,[f(a)+' ≈ '+x,'÷ '+b,divide(x,b)],label('Round to the nearest 100')+equation(a,'÷',b),{step:100/b});
      }
      if(long){
        const h=Math.floor(a/100),t=h%b*10+Math.floor(a/10)%10,o=t%b*10+a%10;
        const stages=[h,t,o].map((v,i)=>v+' ÷ '+b+' = '+Math.floor(v/b)+' r '+v%b);
        const draw=s=>equation(a,'÷',b)+row(...['Hundreds','Tens','Ones'].map((p,i)=>card('<small>'+p+'</small>'+(s>i?digits(q,3)[i]:'?'),s===i+1)))+
          (s?label(stages[s-1]):'')+(s===3?label(mul(q,b)):'');
        return task(q,stages,draw,{activity:activity(draw,'Share next place'),step:10});
      }
      if(adjust){
        const exact=key==='rAdjust';
        return task(exact?q:r,[mul(b,c),exact?divide(c*b-a,b):mul(q,b),exact?diff(c,c-q):diff(a,q*b)],
          s=>equation(a,'÷',b)+label('Try '+c+' groups')+(s?bar(f(c*b),f(q*b),f((c-q)*b),q,c-q):'')+
            (s>=2?label(f(q*b)+' + '+r+' = '+f(a)):''),
          {errors:exact?[c,c-q]:[q,b-r]});
      }
      if(key==='rDivide'){
        const base=q>=100?100:10,m=q-q%base;
        return task(q,[divide(m*b,b),divide(a-m*b,b),sum(m,q-m)],
          s=>equation(a,'÷',b)+(s?bar(f(a),f(m*b),f(a-m*b),m,q-m):'')+(s===3?label(mul(q,b)):''),
          {errors:[q+10,q-10]});
      }
      return task(bus?q+1:r,[f(a)+' ÷ '+b+' = '+q+' r '+r,diff(a,q*b),bus?sum(q,1):r+' < '+b],
        s=>(bus?label(f(a)+' passengers · '+b+' seats per van'):equation(a,'÷',b))+
        (s?bar(f(a),q+' × '+b,r,q*b,r):'')+(s>=2?strip(b,r):''),{errors:[q,b-r]});
    }
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    if(topic===5){
      const factors=a=>list(a,i=>i+1).filter(k=>a%k===0);
      const m=rng(2,9),u=rng(2,6),v=u+1,both=key==='rCommon'||key==='rBundles';
      const [a,b,c]=data||(key==='rFactor'?[m*rng(g?7:2,g?15:8),m]:key==='rRule'?[rng(121,987)]:
        key==='rPairs'?[pick([12,16,18,20,24,25,27,28,30,32,36,40,42,45,48,49,54,60,64,72,81])]:
        key==='rEven'?[rng(11,99),rng(11,99)]:key==='rMultiple'?[rng(3,12),rng(4,10)]:
        [m*u,m*v,m*u*v*rng(2,6)+rng(0,9)]);
      if(key==='rFactor')return task(a/b,[a+' squares',divide(a,b),mul(b,a/b)],s=>label(b+' × ? = '+a)+
        svg(340,145,'Rectangle with '+b+' rows',rect(60,30,258,106,'#c8ebff')+text(30,88,b)+text(189,21,s>=2?a/b:'?')+
        (s?repeat(b-1,i=>line(60,30+106*(i+1)/b,318,30+106*(i+1)/b)):'')+
        (s>=2?repeat(a/b-1,i=>line(60+258*(i+1)*b/a,30,60+258*(i+1)*b/a,136)):text(189,92,a+' squares'))));
      if(key==='rMultiple')return show(a*b,[a,'+'+a,mul(a,b)],label('Step '+a+' · position '+b)+label('0 → '+a+' → '+2*a+' → …'),{step:a});
      if(key==='rEven'){
        const n=a%2+b%2,answer=n%2?'Odd':'Even';
        return show(answer,[a%2+' and '+b%2,sum(a%2,b%2),sum(a,b)],equation(a,'+',b),{choices:[answer,answer==='Odd'?'Even':'Odd','Cannot tell']});
      }
      if(key==='rRule'){
        const ds=digits(a,3),n=ds.reduce((x,y)=>x+y),answers=['Yes · exact','No · 1 left','No · 2 left'];
        return show(answers[n%3],[ds.join(' + ')+' = '+n,n+' ÷ 3 = '+Math.floor(n/3)+' r '+n%3,a+' ÷ 3 = '+Math.floor(a/3)+' r '+a%3],
          row(...ds.map(x=>card(x))),{choices:answers});
      }
      if(key==='rPairs'){
        const pairs=factors(a).filter(k=>k*k<=a).map(k=>k+' × '+a/k);
        const draw=s=>label('Product · '+a)+(s?label(pairs.slice(0,s).join(' · ')):'');
        return task(pairs.length,[pairs[0],pairs.slice(1).join(' · '),pairs.length+' pairs'],s=>draw(s===3?pairs.length:Math.min(s,pairs.length)),
          {activity:activity(draw,'Find a pair',pairs.length+1)});
      }
      const h=gcd(a,b),l=a*b/h;
      if(both){
        const kits=key==='rBundles',common=factors(h).join(', ');
        return task(h,[kits?a+' and '+b:factors(a).join(', '),common,kits?a/h+' pens · '+b/h+' cards':h],
          s=>(kits?label(a+' pens · '+b+' cards'):pair(a,b))+(s?label('Shared factors · '+common):'')+(s>=2?strip(h,h-1,1):''),
          {errors:[a/h,b/h]});
      }
      const cycle=key==='rCycle',n=cycle?Math.floor(c/l):l;
      return task(n,[list(l/a,i=>(i+1)*a).join(', '),list(l/b,i=>(i+1)*b).join(', '),cycle?list(n,i=>(i+1)*l).join(', '):l],
        s=>label(cycle?'Every '+a+' s and '+b+' s · watch for '+c+' s':'Every '+a+' min and '+b+' min')+
        (s?strip(l/a,l/a):'')+(s>=2?strip(l/b,l/b):'')+(s===3?label('Together every '+l+(cycle?' s':' min')):''),{step:cycle?1:h});
    }
    const frac=(a,b)=>a+'/'+b;
    const fractional=(a,b,sums,draw,options={})=>task(frac(a,b),sums,draw,
      {choices:[a,a-1,a+1].map(x=>frac(x,b)),...options});
    if(topic===6){
      const d=rng(3,9),m=rng(1,d-1),k=rng(2,4),j=rng(2,13);
      const [a,b,c,e]=data||[
        [m,d],[m,d,k],[m+d,d],[d*k+m,d],[k,m,d],[d-m,m+1,d],
        [m+d,rng(1,d-1),d],[m,d,2*m+pick([-1,1]),2*d],[j*d,m,d],[j*m,m,d]
      ][g];
      if(key==='rLine'){
        const length=a>b?2:1,n=b*length,x=i=>24+i*310/n;
        const draw=s=>svg(358,99,'Number line divided into equal jumps',line(24,46,334,46)+
          repeat(n+1,i=>line(x(i),36,x(i),56)+(i%b===0?text(x(i),81,i/b):''))+
          (s>=2?line(24,46,x(a),46,'#008571',6):'')+dot(x(a),46)+
          text(x(a),22,s===3?frac(a,b):'?',16));
        return fractional(a,b,[b+' jumps',frac(1,b),frac(a,b)],draw,{activity:activity(draw,'Count jumps')});
      }
      if(key==='rEqual'){
        const draw=s=>label(frac(a,b)+' = ?/'+(b*c))+strip(b,a)+strip(b*c,s>=2?a*c:0);
        return task(a*c,[frac(a,b),mul(b,c),mul(a,c)],draw,{activity:activity(draw,'Match the strips'),errors:[a+c,a]});
      }
      const wholes=(n,d)=>repeat(Math.ceil(n/d),i=>strip(d,Math.min(d,n-d*i)));
      if(key==='rWhole'){
        const q=Math.floor(a/b);
        return task(q,[frac(b,b)+' = 1',mul(b,q),q+' whole · '+a%b+' left'],s=>label(frac(a,b))+(s?wholes(a,b):''));
      }
      if(key==='rMix')return fractional(a*c+b,c,[frac(c,c)+' = 1',mul(a,c),frac(a*c+b,c)],s=>
        label(a+' '+frac(b,c))+(s?wholes(a*c+b,c):''));
      if(key==='rFracAdd'||key==='rFracSub'){
        const plus=key==='rFracAdd',n=plus?a+b:a-b;
        const draw=s=>label(frac(a,c)+(plus?' + ':' − ')+frac(b,c))+
          (s>=2?wholes(n,c):wholes(a,c)+strip(c,0,b))+(s===3?label(frac(n,c)+' = '+(n/c>=1?Math.floor(n/c):'')+(n%c?' '+frac(n%c,c):'')):'');
        return fractional(n,c,[frac(1,c),plus?sum(a,b):diff(a,b),frac(n,c)],draw,{activity:activity(draw,plus?'Join parts':'Remove parts')});
      }
      if(key==='rGreater'){
        const x=frac(a,b),y=frac(c,e),top=a*e/b;
        const draw=s=>label(x)+strip(s>=2?e:b,s>=2?top:a)+label(y)+strip(e,c);
        return task(top>c?x:y,[mul(b,e/b),x+' = '+frac(top,e),frac(top,e)+(top>c?' > ':' < ')+y],draw,
          {choices:[x,y,'Equal'],activity:activity(draw,'Use equal parts')});
      }
      const find=key==='rRecover',unit=a/(find?b:c),n=find?unit*c:unit*b;
      return task(n,[find?b+' parts = '+a:divide(a,c),find?divide(a,b):frac(1,c)+' = '+unit,mul(unit,find?c:b)],
        s=>label(find?frac(b,c)+' of ? = '+a+' cm':frac(b,c)+' of '+a)+strip(c,b)+(s>=2?label('One part · '+unit):''),{step:unit,errors:[unit,b*c]});
    }
    // Store hundredths and cents as integers until display.
    const dec=n=>(n/100).toFixed(2);
    const grid=n=>svg(148,148,n+' shaded hundredths',rect(4,4,140,140,'#fff')+
      (n>=10?rect(4,4,14*Math.floor(n/10),140,'#64c7e9'):'')+
      (n%10?rect(4+14*Math.floor(n/10),4,14,14*(n%10),'#ffc965'):'')+
      repeat(9,i=>line(18+i*14,4,18+i*14,144,'#326484',.8)+line(4,18+i*14,144,18+i*14,'#326484',.8)));
    if(topic===7){
      const d=rng(2,9)*10;
      const [a,b]=data||[[rng(1,9),10],[rng(1,8)*10+rng(1,9),100],[rng(1,9),100],
        [d,d+pick([-1,1])*rng(1,9)],[rng(1,9)*100+rng(1,9)],[rng(12,94)*10+rng(1,9)],
        [rng(1,6)*100+rng(1,4)*10+rng(1,4),rng(11,44)],[rng(122,493),rng(155,589)],
        [rng(5,9)*100,rng(122,398)],[rng(186,398),rng(514,887)]][g];
      const options=(n,step=1)=>({choices:[dec(n),dec(n+step),dec(n>=step?n-step:n+2*step)]});
      const result=(n,sums,draw,step=1)=>task(dec(n),sums,draw,options(n,step));
      if(key==='rDecimal'){
        const n=a*100/b;
        return result(n,[frac(a,b),Math.floor(n/10)+' tenths',dec(n)],s=>row(grid(n))+(s?label(frac(n,100)):''),g?1:10);
      }
      if(key==='rDecCompare'){
        const answer=Math.max(a,b),draw=s=>row(card(s?dec(a):a/100),card(dec(b)))+
          (s?row(grid(a),grid(b)):'');
        return task(dec(answer),[dec(a)+' and '+dec(b),a+(a>b?' > ':' < ')+b,dec(answer)],draw,
          {choices:[dec(a),dec(b),'Equal'],activity:activity(draw,'Compare squares')});
      }
      if(key==='rDecPlace')return result(a%10,[Math.floor(a/100)+' ones','0 tenths',dec(a%10)],s=>label(dec(a))+(s?row(grid(a%100)):''));
      if(key==='rDecRound'){
        const lo=a-a%10,n=Math.round(a/10)*10;
        return result(n,[dec(lo)+' to '+dec(lo+10),dec(lo+5),dec(n)],s=>label(dec(a))+(s?row(card(dec(lo)),card(dec(lo+5)),card(dec(lo+10))):''),10);
      }
      const plus=key==='rDecAdd',gap=key==='rDecGap',n=plus?a+b:gap?b-a:a-b;
      const mid=Math.ceil(a/100)*100;
      const calc=dec(a)+(plus?' + ':gap?' + ? = ':' − ')+dec(b);
      const draw=s=>label(calc)+(s?row(card('Ones<small>'+Math.floor(a/100)+'</small>'),
        card('Tenths<small>'+Math.floor(a/10)%10+'</small>'),card('Hundredths<small>'+a%10+'</small>',true)):'')+
        (s>=2?label(gap?dec(a)+' → '+dec(mid)+' → '+dec(b):
          a+' '+(plus?'+':'−')+' '+b+' hundredths'):'')+(s===3?label('= '+dec(n)):'');
      return result(n,gap?[dec(mid-a),dec(b-mid),dec(n)]:[dec(a)+' and '+dec(b),plus?sum(a,b):diff(a,b),frac(n,100)+' = '+dec(n)],draw,10);
    }
    if(topic===8){
      const d=rng(2,5),u=rng(8,24),v=rng(4,15);
      const [a,b,c,e]=data||[[rng(1,8)*100+rng(1,99)],[rng(1,9)*1000+rng(1,99)*10],[u,v],[u,v],[2*(u+v),u],[u*v,u],
        [u,v,rng(2,u-2),rng(1,v-2)],[u,v,rng(2,u-2),rng(1,v-2)],[d*u,d*v,d],[u,v,rng(1,u-1),d]][g];
      if(g<2){
        const unit=g?1000:100,part=a-a%unit;
        return show(a,['1 '+(g?'kg':'m')+' = '+f(unit)+' '+(g?'g':'cm'),mul(part/unit,unit),sum(part,a%unit)],
          label(a/unit+(g?' kg':' m'))+bar('?',part/unit+(g?' kg':' m'),a%unit+(g?' g':' cm'),part,a%unit),{step:10});
      }
      const x=g===4||g===5?b:a,y=g===4?a/2-b:g===5?a/b:b;
      const cut=g===6||g===7,metres=g>=8,perimeter=2*(x+y);
      const unit=metres?' m':' cm';
      const W=218,H=Math.min(135,218*y/x),X=cut?W*c/x:0,Y=cut?H*e/y:0;
      const draw=s=>label(g===4?'Perimeter · '+a+' cm':g===5?'Area · '+a+' cm²':g===8?'Tile side · '+c+' m':
        g===9?'Gate · '+c+' m · $'+e+' per metre':cut?'Corner · '+c+' cm × '+e+' cm':'')+
        svg(340,H+62,'Rectangle '+x+' by '+(g===4||g===5?'unknown':y),
          rect(71,12,W,H,'#c8ebfc')+(cut?rect(71+W-X,12,X,Y,s===1?'#ffdfa2':'#fffcf5'):'')+
          (s&&[3,8].includes(g)?repeat(x/(g===8?c:1)-1,i=>line(71+(i+1)*W/(g===8?x/c:x),12,71+(i+1)*W/(g===8?x/c:x),12+H,'#46899e',1))+
            repeat(y/(g===8?c:1)-1,i=>line(71,12+(i+1)*H/(g===8?y/c:y),289,12+(i+1)*H/(g===8?y/c:y),'#46899e',1)):'')+
          (cut?line(289-X,12,289-X,12+Y,'#bc5b11',4)+line(289-X,12+Y,289,12+Y,'#bc5b11',4):'')+
          (s&&[2,7,9].includes(g)?'<path d="M71 12 H'+(289-X)+' v'+Y+' H289 V'+(12+H)+' H71 Z" fill="none" stroke="#087469" stroke-width="4"/>':'')+
          (g===9?line(71,12+H,71+W*c/x,12+H,'#ebae09',7):'')+
          text(35,19+H/2,(g===4||g===5)&&s<3?'?':y+unit,17)+text(180,H+45,x+unit));
      const [n,sums]=[
        [perimeter,[x+' + '+y,sum(x,y),mul(x+y,2)]],[x*y,[x+' per row',y+' rows',mul(x,y)]],
        [y,[divide(a,2),b,diff(a/2,b)]],[y,[a+' ÷ '+b,divide(a,b),mul(b,y)]],
        [x*y-c*e,[mul(x,y),mul(c,e),diff(x*y,c*e)]],[perimeter,[c+' + '+e,e+' + '+c,mul(x+y,2)]],
        [x*y/(c*c),[divide(x,c),divide(y,c),mul(x/c,y/c)]],
        [(perimeter-c)*e,[mul(x+y,2),diff(perimeter,c),mul(perimeter-c,e)]]
      ][g-2];
      return task(n,sums,draw,{activity:[2,3,6,7,8,9].includes(g)?{label:g===3||g===8?'Show squares':'Trace the shape',frames:[draw(0),draw(1),draw(2)].filter((v,i,arr)=>!i||v!==arr[i-1])}:null,
        errors:[x*y,perimeter,n+10]});
    }
    if(topic===9){
      const p=rng(1,4),q=rng(1,7);
      const [a,b,c,e]=data||[[p,q,rng(1,4),rng(1,2)],[p,q,5],[rng(0,3),rng(1,3)],[rng(0,3),rng(2,6)],
        [rng(3,15)*5],[rng(19,31)*5],[rng(21,78)],[rng(40,70),rng(43,74)],[rng(18,53)*2],
        [rng(12,21)*5,rng(15,23)*5,rng(12,18)*5]][g];
      if(g<2){
        const x=g?2*c-a:a+c,y=g?b:b+e;
        const point=(i,j)=>'('+i+', '+j+')';
        const draw=s=>label(point(a,b)+(g?' · mirror at x = '+c:' · right '+c+' · up '+e))+
          svg(280,241,'Grid starting at '+point(a,b),repeat(11,i=>line(35+21*i,9,35+21*i,219,'#79a5bc',1)+
          line(35,219-i*21,245,219-i*21,'#79a5bc',1)+text(35+21*i,236,i,14)+text(19,224-21*i,i,14))+
          (g?line(35+21*c,9,35+21*c,219,'#b14e06',3):'')+dot(35+21*a,219-21*b)+
          (s>=2?line(35+21*a,219-21*b,35+21*(g&&s===2?c:x),219-21*b,'#07635c',4):'')+
          (s===3?line(35+21*x,219-21*b,35+21*x,219-21*y,'#07635c',4)+dot(35+21*x,219-21*y):''));
        return task(point(x,y),[point(a,b),g?diff(c,a):sum(a,c),point(x,y)],draw,
          {choices:[point(x,y),point(a,y),point(g?c:x,g?b:b)],activity:activity(draw,g?'Reflect point':'Move point')});
      }
      const rad=degree=>degree*Math.PI/180;
      if(key==='rTurn'){
        const dirs=['North','East','South','West'],dir=i=>dirs[(a+i)%4];
        const draw=i=>label(dir(0)+' · '+b+' quarter '+(b===1?'turn':'turns')+' ↻')+
          svg(250,190,'Compass pointing '+dir(i),text(125,20,'N')+text(211,102,'E')+text(125,185,'S')+text(38,102,'W')+
          '<circle cx="125" cy="95" r="64" fill="#e1f4ff" stroke="#326484" stroke-width="2"/>'+
          '<path d="M125 40L141 100L125 92L109 100Z" fill="#057863" transform="rotate('+90*(a+i)+' 125 95)"/>'+dot(125,95));
        return task(dir(b),[dir(0),b+' × 90°',dir(b)],s=>draw(s===3?b:s===2?1:0),
          {choices:[dir(b),dir(b+1),dir(b+3)],activity:activity(draw,'Turn 90°',b+1)});
      }
      const triangle=g===7||g===8,around=g===9;
      const total=around?360:g===4?90:180,known=around?a+b+c:g===7?a+b:a;
      const n=(total-known)/(g===8?2:1),deg=x=>x+'°';
      const draw=s=>{
        const unknown=s===3?deg(n):'?';
        if(triangle){
          const left=g===7?a:n,right=g===7?b:n;
          const h=Math.min(150,236/(1/Math.tan(rad(left))+1/Math.tan(rad(right))));
          const l=h/Math.tan(rad(left)),r=h/Math.tan(rad(right)),x=170+(l-r)/2;
          return (g===8?label('Two equal sides'):'')+svg(340,h+78,'Triangle with a missing angle',
            '<path d="M'+(x-l)+' '+(h+31)+' L'+x+' 31 L'+(x+r)+' '+(h+31)+' Z" fill="#caf1ea" stroke="#176a68" stroke-width="3"/>'+
            text(x-l,h+58,g===8?unknown:deg(a))+text(x+r,h+58,g===8?unknown:deg(b))+text(x,22,g===8?deg(a):unknown));
        }
        const ox=around?142:170,oy=around?121:140,R=around?86:119;
        const ray=t=>line(ox,oy,ox+R*Math.cos(rad(t)),oy-R*Math.sin(rad(t)),'#085e64',3);
        const tips=around?[0,a,a+b,known,360]:[0,a,total];
        return svg(around?284:340,around?244:166,'Angles forming '+total+' degrees',
          tips.map(ray).join('')+tips.slice(1).map((t,i)=>{
            const mid=rad((t+tips[i])/2),rr=around?62:86;
            return text(ox+rr*Math.cos(mid),oy-rr*Math.sin(mid)+5,i===tips.length-2?unknown:deg(t-tips[i]),16);
          }).join('')+dot(ox,oy,4));
      };
      return task(n,[deg(total),g===8?diff(180,a):deg(known),g===8?divide(180-a,2):diff(total,known)],draw,{step:5});
    }
    if(topic===10){
      const start=rng(8,16)*60+rng(1,11)*5;
      const [a,b,c,e]=data||[[rng(1,11)*60+rng(1,11)*5],[rng(13,21)*60+rng(1,11)*5],
        [start,start+rng(61,149)],[start,rng(65,149)],[start,rng(65,165)],[rng(115,789),rng(111,785)],
        [2000,rng(481,989),rng(151,795)],[rng(2,8),rng(155,584),rng(105,446)],
        [rng(22,44)*100,rng(401,670),rng(205,385)],[rng(45,79)*100,rng(1150,2800),rng(2,5),rng(451,772)]][g];
      const full=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
      if(g<2){
        const display=g?full:time;
        return task(display(a),[time(a-a%60),g?sum(Math.floor(a/60)-12,12):a%60+' min',display(a)],
          s=>clock(a)+(g?label('Afternoon or evening'):'')+(s===3?label(display(a)):''),
          {choices:[a,a+5,a-60].map(display)});
      }
      if(g<5){
        const forward=g!==4,duration=g===2?b-a:b,jump=forward?60-a%60:a%60,middle=a+(forward?jump:-jump),end=a+(forward?duration:-duration);
        const draw=s=>label(g===2?full(a)+' → '+full(b):g===3?'Start '+full(a)+' · '+b+' min':'Arrive '+full(a)+' · '+b+' min')+
          row(card(full(a)),label(forward?'→':'←'),card(s?full(middle):'?'),label(forward?'→':'←'),card(s===3||g===2?full(end):'?'));
        const tail=duration-jump;
        return task(g===2?duration:full(end),[jump+' min → '+full(middle),Math.floor(tail/60)+' h '+tail%60+' min',g===2?sum(jump,tail):full(end)],draw,
          {choices:g===2?[duration,duration-10,duration+10]:[end,end+10,end-15].map(full),activity:activity(draw,'Follow the time')});
      }
      if(g===8){
        const n=Math.floor((a-b)/c);
        return show(n,[money(a-b)+' left',n+' × '+money(c)+' = '+money(n*c),money(a-b-n*c)+' left'],
          label('Budget '+money(a))+label('Pen '+money(b)+' · notebook '+money(c)));
      }
      const [n,caption,steps]=g===5?[a+b,'Pen '+money(a)+' · pad '+money(b),[sum(Math.floor(a/100),Math.floor(b/100))+' dollars',sum(a%100,b%100)+' cents']]:
        g===6?[a-b-c,'Pay '+money(a)+' for '+money(b)+' and '+money(c),[money(b)+' + '+money(c),money(b+c)]]:
        g===7?[a*b+c,a+' tickets at '+money(b)+' · fee '+money(c),[a+' × '+money(b)+' = '+money(a*b),'Fee '+money(c)]]:
        [a+b-c*e,'Start '+money(a)+' · deposit '+money(b)+' · '+c+' payments of '+money(e),[money(a+b),c+' × '+money(e)+' = '+money(c*e)]];
      return show(money(n),[...steps,money(n)],label(caption),{choices:[n,n+100,n-50].map(money)});
    }
    if(topic===11){
      if(g<6){
        const [a,b,c,d]=data||[rng(2,5),rng(6,9),rng(2,8),pick(g===0?[2,5,10]:g===4?[5,8,12,14,15]:[10,15,20,25])];
        const total=(a+b+c)*d,top=Math.max(a,b,c)*d;
        const draw=s=>{
          const counts=[a,b,c],names=['Gold','Blue','Green'];
          const scale=g===4?Math.ceil(top/10):d;
          const chart=svg(400,186,'Books by group. Each interval is '+scale,repeat(11,i=>line(78+i*29,10,78+i*29,150,'#7e9bad',1)+text(78+i*29,169,i*scale,13))+
            repeat(3,i=>text(37,41+i*47,names[i],16)+(i===2&&g===5&&s<3?text(94,41+2*47,'?'):
            rect(78,19+i*47,29*counts[i]*d/scale,30,['#ffc14a','#79baf9','#57d6ad'][i])+
            (s>=2?text(78+29*counts[i]*d/scale+20,40+i*47,counts[i]*d,15):''))));
          if(g===4&&!s)return label('Books read')+row(...counts.map((v,i)=>card(names[i]+'<small>'+v*d+'</small>')))+strip(10,0);
          return (g===5?label('Total · '+total):'')+chart;
        };
        if(g===4){
          const n=Math.ceil(top/10);
          return task(n,[top,divide(top,10),mul(n,10)],s=>s===3?label('Scale · '+n+' per step')+draw(3):draw(0));
        }
        const [n,sums]=g<2?[b*d,[d+' per step',b+' steps',mul(b,d)]]:g===2?[(b-a)*d,[b+' and '+a,diff(b,a),mul(b-a,d)]]:
          g===3?[total,[d+' per step',[a,b,c].join(' + ')+' = '+(a+b+c),mul(a+b+c,d)]]:
          [c*d,[a*d+' and '+b*d,sum(a*d,b*d),diff(total,(a+b)*d)]];
        return task(n,sums,draw,{step:d,activity:{label:'Read the bars',frames:[draw(0),draw(2)]}});
      }
      const [a,b,c=0]=data||[rng(3,7),rng(2,6),g===6?rng(1,3):g===9?rng(1,3):0];
      const total=a+b+(g===6?c:0),n=g===8?b-1:g===9?b+c:b,den=total-(g===8?1:0);
      const circles=(j,kind,code)=>repeat(j,()=>'<i class="'+kind+'">'+code+'</i>');
      const draw=s=>{
        const after=s>=2,blue=after?n:b,gold=g===9&&after?a-c:a;
        return label(g===9?'Swap '+c+' gold for '+c+' blue':g===7?'Return one blue':g===8?'Keep one blue out':'Each counter is equally likely')+
          div('draws',circles(gold,'tc-amber','G')+circles(blue,'blue','B')+circles(g===6?c:0,'green','Gr'))+
          label(blue+' blue · '+gold+' gold'+(g===6?' · '+c+' green':''))+(s===3?label(frac(n,den)+' = '+frac(n/gcd(n,den),den/gcd(n,den))):'');
      };
      return fractional(n,den,[total+' at first',n+' blue of '+den,frac(n,den)],draw,
        {activity:activity(draw,g===9?'Swap counters':'Check the bag')});
    }
    if(topic===12){
      const m=rng(3,9),t=rng(4,12),k=rng(12,39),x=rng(2,5),z=rng(8,28),extra=rng(12,35);
      const [a,b,c,e]=data||[
        [rng(132,387),rng(36,101)],[k*4+extra,extra],[k*t-1-rng(0,t-2),t,m],
        [rng(21,57),rng(12,28),rng(2,7)],[m,extra,m*k-extra],[m,extra,m*k+extra],
        [t*8,3,8,rng(5,15)],[k*(x+1)+extra,x,extra],[z*24,24,rng(28,62)*5,4],
        [rng(21,41),k,x,extra]][g];
      if(g===0||g===1){
        const n=g?(a-b)/2:2*a-b;
        return task(n,g?[diff(a,b),'2 equal piles',divide(a-b,2)]:[a+' − '+b,diff(a,b),sum(a,a-b)],s=>
          label(g?a+' cards · one pile has '+b+' more':a+' books on shelf one · '+b+' fewer on shelf two')+
          bar(a,g?'Two equal parts':'Second shelf',b,a-b,b)+(g&&s?bar(a-b,s===3?n:'?',s===3?n:'?',1,1):''));
      }
      if(g===2){
        const packs=Math.ceil(a/b);
        return show(packs*c,[mul(packs-1,b),mul(packs,b),mul(packs,c)],label('Need '+a+' pencils')+row(card(b+' pencils per pack'),card('$'+c+' per pack')));
      }
      if(g===3||g===9){
        const n=(a-c)*b-(e||0);
        const draw=s=>label(a+' rows · '+b+(g===3?' trees per row':' seats per row'))+
          label(g===3?'Remove '+c+' rows':'Close '+c+' rows · '+e+' seats booked')+
          svg(356,126,'Rows to keep and remove',repeat(a,i=>rect(15+326*i/a,9,326/a,84,i<a-c?'#94e2c0':'#ffb991'))+
            text(15+163*(a-c)/a,117,s?a-c:'?')+text(341-163*c/a,117,c))+
          (s===3?label(g===3?f(a*b)+' − '+f(c*b)+' = '+f(n):sum(n,e)):'');
        return task(n,g===3?[c+' rows',diff(a,c),mul(a-c,b)]:[diff(a,c),mul(a-c,b),diff((a-c)*b,e)],draw,{activity:{label:'Count open rows',frames:[draw(0),draw(1)]},errors:[a*b-c-(e||0),a*b]});
      }
      if(g===4||g===5){
        const sale=g===4,all=sale?c+b:c-b;
        return task(all/a,[sale?sum(c,b):diff(c,b),all,divide(all,a)],s=>
          label(sale?a+' equal packs · sold '+b+' stickers · '+c+' left':a+' equal boxes · '+b+' loose cards · '+c+' in all')+
          bar(sale?s?all:'?':c,sale?c:s?all:'?',b,sale?c:all,b)+strip(a,s>=2?1:0));
      }
      if(g===6){
        const read=a/c*b;
        return task(a-read-e,[divide(a,c),sum(read,e),diff(a,read+e)],s=>label(a+' pages · read '+frac(b,c)+' then '+e+' more')+strip(c,b)+
          (s?label(read+' pages in the first part'):''));
      }
      if(g===7)return task((a-c)/(b+1),[diff(a,c),sum(b,1),divide(a-c,b+1)],s=>label(a+' beads in total')+
        label('Long string = '+b+' × short string + '+c)+strip(b+1,1,b)+(s?label((a-c)+' in equal parts'):''));
      const cost=a/b*c;
      return show(money(Math.round(cost*100/e)),[divide(a,b),mul(a/b,c),money(cost*100)+' ÷ '+e+' = '+money(cost*100/e)],
        label(a+' pupils · '+b+' seats per bus')+label('$'+c+' per bus · '+e+' equal sponsors'),
        {choices:[cost*100/e,cost*100/e+500,cost*100/e-500].map(money)});
    }
    throw Error('Unknown Year 4 method '+key);
  }
  // Reserve the independent orchard problem for the first practice task after this model.
  const independent={rOrchard:[32,18,2]};
  function startingCheck(){
    const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    return [[3,2,[36,7]],[4,1,[392,4]]].map(([topic,g,inputs])=>{
      const unit=window.mathsPath('4')[topic];
      return {q:make(topic,unit.methods[g],g,rand,false,inputs),url:unit.href+'&example='+(g+1)};
    });
  }
  function mount(figure,q,step,mode){
    if(!q.activity||mode==='test'||mode==='check'||(mode==='practice'&&!step))return;
    const {frames,label}=q.activity;
    if(frames.length<2)return;
    const button=document.createElement('button');
    button.className='tc-action';button.type='button';
    const host=document.createElement('div');
    host.className='tc-stage';host.setAttribute('aria-live','polite');
    host.append(...figure.childNodes);
    let pos=Math.max(0,frames.indexOf(q.frames[step]));
    const update=()=>button.textContent=pos===frames.length-1?'Start again':label;
    button.onclick=()=>{pos=(pos+1)%frames.length;host.innerHTML=frames[pos];update();};
    update();
    figure.append(host,button);
  }
  window.YearFour={make,startingCheck,mount,independent};
})();
