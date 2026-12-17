// Year 5. Generate diagrams, method steps and answers from the same inputs.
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
    const fixed=example?window.Y5Models[topic][g]:null,data=inputs||fixed?.[1];
    const [title,...generic]=window.Y5Cues[key];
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
        answer:String(answer),choices:choices.map(String),narration:fixed?'summit-'+topic+'-'+g:key,
        steps:labels.map((label,i)=>({label,sum:String(sums[i])}))};
    }
    const activity=(draw,name,n=4)=>({label:name,frames:list(n,draw)});
    const sum=(a,b)=>f(a)+' + '+f(b)+' = '+f(a+b);
    const diff=(a,b)=>f(a)+' − '+f(b)+' = '+f(a-b);
    const mul=(a,b)=>f(a)+' × '+f(b)+' = '+f(a*b);
    const divide=(a,b)=>f(a)+' ÷ '+f(b)+' = '+f(a/b);
    const equation=(a,op,b)=>label(f(a)+' '+op+' '+f(b));
    const show=(answer,sums,question,options={})=>task(answer,sums,
      s=>question+(s?row(card(sums[s-1],true)):''),options);
    const pair=(a,b)=>row(card(f(a)),card(f(b)));
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    const lcm=(a,b)=>a*b/gcd(a,b);
    const frac=(a,b)=>a+'/'+b;
    const reduced=(a,b)=>b===gcd(a,b)?String(a/b):frac(a/gcd(a,b),b/gcd(a,b));
    const decimal=(x,scale=1000)=>String(Number((x/scale).toFixed(6)));
    const scaleChoices=(n,k=1,format=f)=>[n,n+k,n>=k?n-k:n+2*k].map(format);
    const bars=(a,b,c)=>row(card(a),label(b),card(c));
    const view=(n,sums,draw,button,opts={})=>task(n,sums,draw,{...opts,activity:activity(draw,button)});
    const chart=(steps,s)=>s?row(card(steps[s-1],true)):'';
    const vars=(...values)=>data||values;
    const one=rng(2,9),two=rng(11,49),three=rng(102,879);
    if(topic===0){
      if(key==='vBuild'){
        const [a]=vars((g?rng(1,9)*1000000:one*100000)+rng(1,89)*1000+rng(1,98));
        const terms=digits(a).map((d,i)=>d*10**(String(a).length-1-i)).filter(Boolean);
        const parts=String(a).replace(/\B(?=(\d{3})+(?!\d))/g,',').split(',');
        return task(a,[f(terms[0]),parts.join(' | '),f(a)],s=>label(terms.map(f).join(' + '))+
          (s?row(...parts.map((part,i)=>card('<small>'+['units','thousands','millions'][parts.length-1-i]+'</small>'+(s>i?part:'?')))):''),{errors:[a+100,a+10000]});
      }
      if(key==='vValue'){
        const [n,i]=vars(g===1?rng(120000,998999):rng(1100000,9999999),rng(0,2));
        const d=digits(n),v=10**(d.length-1-i);
        return task(d[i]*v,[d[i],f(v),mul(d[i],v)],s=>div('digitline',d.map((x,j)=>card(x,j===i)).join(''))+
          (s>=2?label('Each unit here · '+f(v)):''),{step:v,errors:[d[i]*v/10,d[i]]});
      }
      if(key==='vCompare'){
        const base=three*1000,x=one*100;
        const [a,b]=vars(base+x+one,base+x+10+one),upper=Math.max(a,b);
        const order=!fixed&&rng(0,1)?[b,a]:[a,b];
        const p=digits(a).findIndex((n,i)=>n!==digits(b)[i]);
        return task(upper,['First '+p+' digits match',Math.max(digits(a)[p],digits(b)[p])+' > '+Math.min(digits(a)[p],digits(b)[p]),f(upper)],
          s=>order.map(n=>div('digitline',digits(n).map((d,i)=>card(d,s>=2&&i===p)).join(''))).join(''),{choices:[a,b,'Equal']});
      }
      if(key==='vJump'){
        const [a,b]=vars((g===4?rng(2,10)*100000:rng(2,10)*1000000)-pick([10,100,1000]),0);
        const step=b||100000-a%100000;
        return show(a+step,[diff(a-step,a-2*step),'+'+f(step),sum(a,step)],label([a-2*step,a-step,a].map(f).join(' → ')+' → ?'),{step});
      }
      const low=key==='vLow',[n,d]=vars(low?rng(12,89)*100000:g===5?rng(118500,985999):rng(1230000,9639999),low?100000:g===5?1000:10000);
      const a=low?n-d:Math.floor(n/d)*d,mid=a+d/2,b=a+d,z=low?mid:n<mid?a:b;
      return task(z,[low?f(d):f(a)+' to '+f(b),low?divide(d,2):f(mid),low?diff(n,d/2):f(n)+' → '+f(z)],
        s=>label('Nearest '+f(d))+label(low?'? → '+f(n):f(n)+' → ?')+
          (s?svg(400,76,'Rounding interval',line(54,25,346,25)+[a,mid,b].map((v,i)=>line(54+146*i,17,54+146*i,36)+
            text(54+146*i,60,i===1&&s===1?'?':f(v),15)).join('')+dot(54+292*((low?mid:n)-a)/d,25)):''),{step:low?1:d,errors:low?[a,mid-1]:[a,b]});
    }
    if(topic===1||topic===2){
      const add=topic===1;
      if(g===0){
        const [a,b]=vars(rng(45,89)*1000,rng(14,44)*1000),n=add?a+b:a-b;
        return show(n,[a/1000+' and '+b/1000,add?sum(a/1000,b/1000):diff(a/1000,b/1000),mul(n/1000,1000)],equation(a,add?'+':'−',b),{step:1000});
      }
      if(key==='vAddNear'||key==='vSubNear'){
        const unit=g===1?10000:100000,[a,b]=vars(g===1?rng(21370,84976):rng(245810,875845),unit-rng(1,89));
        const n=add?a+b:a-b;
        return show(n,[diff(unit,b),add?sum(a,unit):diff(a,unit),add?diff(a+unit,unit-b):sum(a-unit,unit-b)],equation(a,add?'+':'−',b),{errors:[n+unit-b,n-unit+b]});
      }
      if(key==='vAddCol'||key==='vSubCol'){
        const [a,b]=data||(add?[g===2?rng(31004,69958):g===6?rng(710000,915000):rng(125000,548999),
          g===2?rng(10789,29789):g===6?rng(322459,478765):rng(128789,393789)]:
          [g===3?rng(54000,96870):g===4?rng(3,8)*100000+one*1000+two:g===6?rng(5,9)*100000+one:1000000,
            g===3?rng(12871,43529):g===4?rng(10491,189997):rng(123459,494899)]);
        const {trades,top,bottom,w}=regroup(a,b,add),n=add?a+b:a-b;
        const band=(op,values)=>'<div class="rf-band" style="--w:'+w+'"><span>'+op+'</span>'+values.map(v=>'<b'+(v>9?' class="rf-hot"':'')+'>'+v+'</b>').join('')+'</div>';
        const draw=i=>div('table',band('',list(w,j=>['1','10','100','1k','10k','100k','1M'][w-j-1]))+
          band('',add?top:trades[i])+band(add?'+':'−',bottom)+(add&&i>=0?band('=',trades[i]):''))+
          (i>=0?label('Exchange '+i+' of '+(trades.length-1)):'');
        const last=trades.length-1;
        return task(n,[add?sum(a%10,b%10):f(a),trades[last].join(' · '),add?sum(a,b):diff(a,b)],
          s=>s===3?equation(a,add?'+':'−',b)+row(card(f(n),true)):draw(s===0&&add?-1:s===2?last:Math.min(s,last)),
          {column:{a,b,add},activity:last?activity(i=>draw(add?i-1:i),'Exchange one group',last+(add?2:1)):null,errors:[n+10,n-100]});
      }
      if(key==='vAddEstimate'){
        const [a,b,d]=vars(three*1000+two,rng(117000,398997),10000);
        const l=Math.round(a/d)*d,r=Math.round(b/d)*d;
        return show(l+r,[f(a)+' → '+f(l),f(b)+' → '+f(r),sum(l,r)],label('Nearest '+f(d))+equation(a,'+',b),{step:d});
      }
      if(key==='vAddPair'){
        const t=rng(1020,9750),[a,b,c]=vars(two*10000-t,rng(10304,92794),one*10000+t);
        return show(a+b+c,[f(a)+' and '+f(c),sum(a,c),sum(a+c,b)],label([a,b,c].map(f).join(' + ')),{step:1000});
      }
      if(key==='vGap'||key==='vAddMissing'){
        const start=two*10000;
        const [a,b]=data||(add?[start+three,rng(52,98)*10000]:[start,start-three]);
        const lo=add?a:b,hi=add?b:a,d=add?1000:100,mid=(Math.floor(lo/d)+1)*d;
        return task(hi-lo,[add?diff(mid,lo):f(lo),add?diff(hi,mid):diff(mid,lo),sum(mid-lo,hi-mid)],
          s=>label(add?f(lo)+' + ? = '+f(hi):f(hi)+' − '+f(lo))+label(f(lo)+' → '+(s?f(mid):'?')+' → '+f(hi)),{step:100});
      }
      if(key==='vAddLimit'){
        const [a,b,c]=vars(rng(300001,450000),rng(150000,299987),rng(8,10)*100000);
        return task(c-a-b,[sum(a,b),f(a+b)+' < '+f(c),diff(c,a+b)],s=>label('Limit · '+f(c))+equation(a,'+',b)+(s?bar(f(c),f(a+b),'?',a+b,c-a-b):''),{step:1000});
      }
      const start=key==='vSubStart',[a,b]=vars(rng(442000,597000),rng(151111,372222)),n=start?a+b:a-b;
      return task(n,[f(a)+' and '+f(b),start?sum(a,b):diff(a,b),start?diff(n,a):sum(n,b)],
        s=>label(start?'? − '+f(a)+' = '+f(b):f(a)+' − ? = '+f(b))+bar(start?(s===3?f(n):'?'):f(a),start?f(a):s===3?f(n):'?',f(b),start?a:n,b),{step:1000});
    }
    if(topic===3){
      const base=rng(4,17)*500;
      const [a,b,c]=data||(key==='vDouble'?[two*4,25]:key==='vNear'?[base-one,rng(23,89),base]:
        [g===0||g===3?three:g===4?one*100+rng(1,9):rng(110,921)*10+rng(1,9),g<=1?one:g===3?rng(12,19):rng(2,g<8?5:8)*10+one]);
      grouping={a,b,c};
      if(key==='vDouble')return show(a*b,[mul(a/2,2*b),mul(a/4,4*b),mul(a,b)],equation(a,'×',b),{step:100});
      if(key==='vEstimate'){
        const x=Math.round(a/1000)*1000,y=Math.round(b/10)*10;
        return show(x*y,[f(a)+' ≈ '+f(x),b+' ≈ '+y,mul(x,y)],equation(a,'×',b),{step:10000,errors:[x*b,10*x*y]});
      }
      if(key==='vNear')return task(a*b,[diff(c,a),mul(c,b),diff(c*b,(c-a)*b)],
        s=>equation(a,'×',b)+label('Try '+f(c))+(s?bar(f(c),f(a),'+'+(c-a),a,c-a):'')+(s>=2?label('Extra · '+mul(c-a,b)):''),{errors:[c*b,c*b-(c-a)]});
      const split=key==='vProduct',full=split?a:b,u=split?b:a,rest=full%10,h=full-rest;
      const parts=[f(full)+' = '+f(h)+' + '+rest,mul(h,u)+' · '+mul(rest,u),sum(h*u,rest*u)];
      const draw=s=>label(g>=3?f(a)+' rows · '+b+' per row':f(a)+' × '+b)+
        (s?bar(f(full),f(h),rest,h,rest)+bars(f(h*u),'+',s>=2?f(rest*u):'?'):row(card(f(u)),card('×'),card(f(full))))+
        (s===3?label(split?'Check · '+divide(a*b,b):f(a*b)):'');
      return view(a*b,parts,draw,'Split the groups',{errors:[h*u+rest,h*u,a*b+u]});
    }
    if(topic===5){
      const factors=n=>list(Math.floor(Math.sqrt(n)),i=>i+1).filter(v=>n%v===0);
      if(key==='vDivisible'){
        const [n]=vars(three*10+one),d=digits(n),v=d.reduce((a,b)=>a+b);
        return show(n%3,[d.join(' + ')+' = '+v,v+' ÷ 3 = '+Math.floor(v/3)+' r '+v%3,n%3],label(f(n)),{choices:[0,1,2]});
      }
      if(key==='vPrime'||key==='vPairs'){
        const [a]=vars(g===1?rng(11,49):g===4?rng(25,72)*2+1:two*one),pairs=factors(a),p=pairs.length===1;
        const blocks=pairs.map(v=>v+' × '+a/v),draw=i=>label('Number · '+a)+(i?label(blocks.slice(0,i).join(' · ')):'');
        if(key==='vPrime')return task(p?'Prime · 2 factors':'Composite · more than 2',[blocks[0],
          [2,3,5,7,11].filter(v=>v*v<=a).join(', '),p?'1 and '+a:blocks[1]],s=>draw(s===3?pairs.length:Math.min(s,1)),
          {choices:['Prime · 2 factors','Composite · more than 2','Neither']});
        return task(pairs.length,[blocks[0],blocks.slice(1).join(' · ')||'No other pairs',pairs.length+' pairs'],s=>draw(s===3?pairs.length:Math.min(s,pairs.length)),{activity:activity(draw,'Find a pair',pairs.length+1)});
      }
      if(key==='vSquare'){
        const [a]=vars(rng(7,23));
        return task(a*a,[a+' per row',a+' rows',mul(a,a)],s=>label(a+' units per side')+
          svg(210,210,'Square with side '+a,rect(5,5,200,200,'#97dae9')+(s?repeat(a-1,i=>line(5,5+(i+1)*200/a,205,5+(i+1)*200/a)+(s>=2?line(5+(i+1)*200/a,5,5+(i+1)*200/a,205):'')):'')),{errors:[4*a,2*a]});
      }
      const mult=key==='vLcm',d=mult?rng(2,8):rng(5,21),x=rng(2,6);
      const [a,b]=vars(d*x,d*(x+1)),h=gcd(a,b),z=lcm(a,b);
      if(mult){
        const steps=[a+' and '+b,list(z/a,i=>a*(i+1)).join(', '),list(z/b,i=>b*(i+1)).join(', ')];
        return task(z,steps,s=>label('Every '+a+' and '+b+(fixed&&g===8?' seconds':' minutes'))+
          (s?strip(z/a,z/a):'')+(s>=2?strip(z/b,z/b):'')+(s===3?label(z):''),{step:h});
      }
      const sets=n=>list(n,i=>i+1).filter(k=>n%k===0);
      return task(h,[sets(Math.min(a,b)).join(', '),sets(h).join(', '),a/h+' × '+h+' and '+b/h+' × '+h],
        s=>(g===9?label('Floor · '+a+' cm × '+b+' cm'):fixed&&g===7?label(a+' pens · '+b+' rulers'):pair(a,b))+
          (s>=2?label('Shared · '+sets(h).join(', ')):'')+(s===3?strip(a/h,a/h)+strip(b/h,b/h):''),{errors:[a/h,b/h]});
    }
    const fractionTask=(num,den,sums,draw,name)=>view(reduced(num,den),sums,draw,name,
      {choices:[num,num-1,num+1].map(n=>reduced(n,den))});
    if(topic===6){
      if(key.startsWith('vTank')){
        const part=g===5,water=g===9;
        const denominator=pick([8,12,16,20]),numerator=rng(1,denominator/2-1);
        const [cap,a,b,c,d]=data?(part?[0,...data]:data):
          [part?0:denominator*4*rng(3,12),3,4,numerator,denominator];
        const units=a*d/b,remaining=units-c,start=cap*a/b,volume=water?start:cap,used=c*volume/d,left=start-used;
        const w=316,x=22,filled=w*a/b,taken=w*c/d*(water?a/b:1);
        const intro=label((part?'Full tank':cap+' L tank')+' · '+frac(a,b)+' full')+
          label('Use '+frac(c,d)+(water?' of the water':' of full capacity'));
        const draw=s=>{
          const size=s>=1?(water?filled:w):w,count=s>=1?d:b;
          const body=rect(x,31,w,78,'#f8fbfc')+rect(x,31,filled,78,'#72c7ef')+
            (s>=2?rect(x+filled-taken,31,taken,78,'#ffcd71'):'')+
            repeat(count-1,i=>line(x+(i+1)*size/count,31,x+(i+1)*size/count,109,'#25556d',1.3))+
            line(x,21,x+size,21,'#00756b',3)+text(x+size/2,15,water&&s?'Water · '+start+' L':'Full capacity',14);
          return intro+svg(360,122,'Tank. Blue shows water. Gold shows the amount removed.',body)+
            (s>=2?label(part?'Gold · '+frac(c,d)+' used':'Gold · '+f(used)+' L used'):'')+
            (s===3?label(part?reduced(remaining,d)+' full':f(left)+' L left'):'');
        };
        const steps=[frac(a,b)+' = '+frac(units,d),frac(units,d)+' − '+frac(c,d),reduced(remaining,d)];
        if(part)return fractionTask(remaining,d,steps,draw,'Show the next part');
        return view(left,water?[cap+' × '+frac(a,b)+' = '+start,divide(start,d),diff(start,used)]:
          [steps[1]+' = '+steps[2],divide(cap,d),mul(remaining,cap/d)],draw,'Track the water',
          {step:cap/d,errors:[used,start,water?start-c*cap/d:start-c*start/d]});
      }
      if(key==='vImproper'||key==='vMixed'){
        const u=rng(2,8),mixed=g===7;
        const [a,b,c,j,k]=vars(rng(2,4),mixed?1:rng(1,u-1),u,rng(3,2*u-1),2*u);
        const d=mixed?k:c,n=a*d+b*d/c-(mixed?j:0);
        const wholes=repeatIndex=>repeat(repeatIndex,()=>strip(d,d));
        const draw=s=>label(a+' '+frac(b,c)+(mixed?' − '+frac(j,k):''))+
          (s===3?wholes(Math.floor(n/d))+(n%d?strip(d,n%d):''):s>=2&&mixed?
          wholes(a-1)+strip(d,d-j,j)+strip(d,b*d/c):wholes(a)+strip(s?d:c,s?b*d/c:b));
        return fractionTask(n,d,mixed?[frac(b,c)+' = '+frac(b*d/c,d),(a-1)+' + '+frac(d+b*d/c,d),
          frac(n,d)+' = '+Math.floor(n/d)+' '+reduced(n%d,d)]:[frac(d,d)+' = 1',mul(a,d),frac(n,d)],draw,mixed?'Exchange one whole':'Count equal parts');
      }
      if(key==='vOf'){
        const [a,b,c]=vars(two*one,rng(1,one-1),one),n=a/c*b;
        return task(n,[divide(a,c),mul(a/c,b),diff(a,n)+' left'],s=>label(frac(b,c)+' of '+a)+strip(c,s?b:0)+(s>=2?label('One part · '+a/c):''),{step:a/c});
      }
      const h=rng(2,7),k=rng(1,h-1),l=pick([3,5,7]),m=pick([2,4,6]);
      const [a,b,c,d]=data||(g===0?[k,h,2*k+pick([-1,1]),2*h]:g===4?[rng(1,l-1),l,rng(1,m-1),m]:
        g===3?[2*k+1,2*h,k,h]:[k,h,rng(1,h),2*h]);
      const common=lcm(b,d),p=a*common/b,q=c*common/d,compare=g===0,n=g===3?p-q:p+q;
      const first=frac(a,b),second=frac(c,d);
      const draw=s=>label(first+(compare?'   or   ':g===3?' − ':' + ')+second)+
        (s===3&&!compare?(n>common?strip(common,common):'')+strip(common,n>common?n-common:n):
        strip(s?common:b,s?p:a)+strip(s?common:d,s?q:c))+
        (s>=2?label(frac(p,common)+(compare?s===3?(p>q?' > ':' < '):' ? ':g===3?' − ':' + ')+frac(q,common)):'');
      const sums=['Use '+common+' parts',first+' = '+frac(p,common)+' · '+second+' = '+frac(q,common),
        compare?(p>q?first:second):reduced(n,common)+(n>common?' = 1 '+reduced(n-common,common):'')];
      if(compare)return view(p>q?first:second,sums,draw,'Use equal parts',{choices:[first,second,'Equal']});
      return fractionTask(n,common,sums,draw,'Change the strips');
    }
    if(topic===7){
      const d=pick([4,5,8,10,20,25]),x=rng(1,9)*100,y=rng(1,9);
      const [a,b]=data||[[one*100+y],[rng(11,99)],[x+y,x+pick([-10,10])],[rng(1,d-1),d],
        [rng(1021,6969),rng(101,394)*10],[one*1000,rng(502,1984)],[rng(1001,9308),pick([10,100,1000])],
        [rng(152,889)*100,100],[rng(105,895),rng(12,48)],[rng(118,367)*10*one,one]][g];
      const places=(n,mark)=>div('digitline',n.toFixed(3).split('').map((ch,i,ds)=>ch==='.'?'<strong>.</strong>':
        card(ch,i===ds.indexOf('.')+mark)).join(''));
      const value=decimal(a),base=a/1000;
      const calc=(v,steps,draw,delta=1)=>view(decimal(v),steps,draw,'Explore the places',{choices:scaleChoices(v,delta,k=>decimal(k))});
      if(g<2){
        const tens=Math.floor(a/100),hundreds=Math.floor(a/10)%10;
        return calc(a,[frac(a,1000),tens+' tenths · '+hundreds+' hundredths',value],
          s=>label(a+' thousandths')+(s?places(base,s):''),10);
      }
      if(g===2){
        const answer=decimal(Math.max(a,b));
        return view(answer,[(a/1000).toFixed(3)+' · '+(b/1000).toFixed(3),a+(a>b?' > ':' < ')+b,answer],
          s=>s?places(base,s)+places(b/1000,s):pair(base,b/1000),'Line up digits',{choices:[value,decimal(b),'Equal']});
      }
      if(g===3){
        const n=1000/b*a;
        return calc(n,[divide(1000,b),mul(a,1000/b),decimal(n)],s=>label(frac(a,b))+strip(b,a)+(s?label(frac(n,1000)):''),10);
      }
      if(g===4||g===5){
        const plus=g===4,n=plus?a+b:a-b;
        return calc(n,[base.toFixed(3)+' and '+(b/1000).toFixed(3),plus?sum(a,b):diff(a,b),decimal(n)],
          s=>label(value+(plus?' + ':' − ')+decimal(b))+(s?places(base,4-s)+places(b/1000,4-s):'')+(s===3?label(decimal(n)):''),
          100);
      }
      if(g<8){
        const up=g===6,n=up?a*b:a/b;
        const draw=s=>label(value+(up?' × ':' ÷ ')+b)+places(base*(10**((up?1:-1)*Math.min(Math.log10(b),s))),1);
        return calc(n,[Math.log10(b)+' factors of 10',up?'Digits shift left':'Digits shift right',decimal(n)],draw,n/2);
      }
      if(g===8)return show(money(a*b),[a+' cents',mul(a,b),money(a*b)],label(b+' items · '+money(a)+' each'),{choices:scaleChoices(a*b,100,money)});
      return show(decimal(a/b),[a+' mL',divide(a,b),decimal(a/b)+' L'],label(value+' litres · '+b+' equal shares'),{choices:scaleChoices(a/b,100,n=>decimal(n))});
    }
    if(topic===8){
      const percent=pick([10,20,25,40,50]),price=two*20,q=pick([10,20,30]);
      const [a,b,c]=data||[[10,three*10],[5,two*20],[25,two*4],[15,two*20],[pick([12,18,32,35,45,65]),one*100],
        [price,percent],[price,price+price*percent/100],[price,percent,price*percent/100+pick([-1,1])*one],
        [price*(100-percent)/100,percent],[price*5,q,pick([10,15,20,25])]][g];
      if(g<=4){
        const n=b*a/100;
        const steps=[[b+' = 100%',divide(b,10),mul(n,10)],[divide(b,10),'5% = 10% ÷ 2',divide(b/10,2)],
          ['25% = 1/4',divide(b,2),divide(b/2,2)],[divide(b,10),divide(b/10,2),sum(b/10,b/20)],
          [divide(b,100),mul(b/100,a),n+(a<50?' < ':' > ')+b/2]][g];
        const draw=s=>label(a+'% of '+f(b))+svg(350,76,'A percentage of the whole',
          rect(15,12,320,32,'#f6faff')+(s?rect(15,12,a*3.2,32,'#83d8cc'):'')+
          repeat(9,i=>line(47+i*32,12,47+i*32,44,'#24568b',1))+
          (g===3&&s>=2?rect(47,12,16,32,'#ffc569'):'')+text(23,65,'0',15)+text(318,65,f(b),15))+
          (s?chart(steps,s):'');
        return view(n,steps,draw,'Build the percentage',{step:5,errors:[b/10,b/20,b-n]});
      }
      if(g===6){
        const n=(b-a)*100/a;
        return show(n+'%',[diff(b,a),reduced(b-a,a),n+'%'],bars(a,'→',b),{choices:[n+'%',(n+5)+'%',(n-5)+'%']});
      }
      if(g===8){
        const n=a*100/(100-b);
        return task(n,[diff(100,b)+'%',divide(a,100-b),mul(a/(100-b),100)],
          s=>label('Sale $'+a+' · '+b+'% off')+bar(s===3?'$'+n:'Original price','$'+a,b+'%',100-b,b),{step:10});
      }
      const save=a*b/100,after=a-save;
      const n=g===5?after:g===7?Math.abs(save-c):after*(100-c)/100;
      const sums=g===5?['$'+a,'$'+save,diff(a,save)]:g===7?['$'+save,'$'+c,diff(Math.max(save,c),Math.min(save,c))]:
        [diff(a,save),after+' × '+c+'% = '+after*c/100,diff(after,after*c/100)];
      return task(n,sums,s=>label('$'+a+' · '+b+'% off'+(g===7?' or $'+c+' off':g===9?' then '+c+'% off':''))+
        (s?bar('$'+a,'$'+after,'$'+save,after,save):'')+(g===9&&s>=2?bar('$'+after,'$'+n,'$'+(after-n),n,after-n):''),{step:5,errors:[save,after]});
    }
    if(topic===9){
      const k=rng(2,6),j=rng(2,8),l=k+rng(1,5),diffPrice=rng(5,25),p=rng(61,212);
      const [a,b,c,d]=data||[[k,l,k*j],[k,l,k*two],[k,l,(k+l)*j],[k,l,(k+l)*two],
        [k,k*j,two],[k*2,k*(2*j+1),2*one],[6,p*6,10,(p-diffPrice)*10],
        [two*k,k,l],[one*12,pick([15,20,30,40,45,50])],[k,l,(l-k)*two]][g];
      const table=(u,v,x,y)=>'<table class="sf-rate"><tbody><tr><th>'+u+'</th><td>'+a+'</td><td>'+x+'</td></tr><tr><th>'+v+'</th><td>'+b+'</td><td>'+y+'</td></tr></tbody></table>';
      if(g<2)return task(c/a*b,[a+' → '+c,divide(c,a),mul(b,c/a)],s=>table('Blue','Gold',c,s===3?c/a*b:'?')+(s>=2?label('Scale × '+c/a):''),{step:b});
      if(g<4||g===9){
        const gap=g===9,unit=c/(gap?b-a:a+b),n=unit*(gap?a+b:b);
        return task(n,[gap?diff(b,a):sum(a,b),divide(c,gap?b-a:a+b),mul(unit,gap?a+b:b)],s=>
          label(a+' : '+b+' · '+(gap?'difference ':'total ')+c)+strip(a+b,a,b)+(s>=2?label('One part = '+unit):''),{step:unit,errors:[a*unit,unit]});
      }
      if(g===6){
        const n=Math.abs(b/a-d/c);
        return show(n,[divide(b,a),divide(d,c),n+' cents'],bars(a+' for '+money(b),'or',c+' for '+money(d)),{step:5,errors:[b/a,d/c]});
      }
      if(g===8)return show(a*b/60,[reduced(b,60)+' hour',divide(a,60),mul(a/60,b)],label(a+' km/h · '+b+' min'),{step:3});
      const speed=g===7,unit=speed?a/b:b/a,n=unit*c;
      return task(n,speed?[divide(a,b),unit+' km/h',mul(unit,c)]:[divide(b,a),mul(unit,c),mul(unit,a)],
        s=>table(speed?'km':'Books',speed?'Hours':'Dollars',speed?s===3?n:'?':c,speed?c:s===3?n:'?')+(s?label(speed?unit+' km/h':'$'+unit+' each'):''),{step:5});
    }
    if(topic===10){
      const k=rng(3,9),gap=rng(1,4);
      const [a,b,c,d]=data||[[two,k,5],[rng(83,157),-k,6],[two,k,one],[two,k,one],[k,one,12],[k,one,two],
        [one,k,one*two+k],[two,one,one+two*k],[one+gap,two,one,two+gap*k],[k,one,k*two+one]][g];
      if(g<=1){
        const n=a+b*(c-1);
        return show(n,[diff(a+b,a),b<0?'− '+(-b):'+ '+b,b<0?diff(n-b,-b):sum(n-b,b)],label(list(c-1,i=>a+i*b).join(', ')+', ?'),{step:Math.abs(b)});
      }
      if(g<=3){
        const brackets=g===3,n=brackets?(a+b)*c:a+b*c;
        return task(n,brackets?[sum(a,b),mul(a+b,c),sum(a*c,b*c)]:['No brackets',mul(b,c),sum(a,b*c)],
          s=>label(brackets?'('+a+' + '+b+') × '+c:a+' + '+b+' × '+c)+(s?bars(brackets?a+b:a,brackets?'×':'+',brackets?c:b*c):''),
          {errors:[brackets?a+b*c:(a+b)*c,a*b+c]});
      }
      if(g===4||g===5||g===9){
        const index=g===9,n=index?(c-b)/a:c*a+b;
        const draw=s=>label(index?c+' tiles · figure ?':'Figure '+c+' · ? tiles')+
          div('tilepattern',repeat(3,i=>'<div><b>'+(i+1)+'</b>'+repeat(i+1,()=>'<span>'+repeat(a,()=>'<i></i>')+'</span>')+
          '<span class="sf-fixed">'+repeat(b,()=>'<i></i>')+'</span></div>'))+
          (s?label('Each step +'+a+' · fixed '+b):'')+(s>=2?label(a+' × position + '+b):'');
        return view(n,index?[diff(c,b),divide(c-b,a),sum(a*n,b)]:['+'+a,mul(a,c),sum(a*c,b)],draw,'Find the rule',{errors:[n-b,n+b]});
      }
      const balance=g===8,n=balance?(d-b)/(a-c):(c-b)/a;
      const draw=s=>label(a+' × ? + '+b+' = '+(balance?c+' × ? + '+d:c))+
        (s?bars((balance?a-c:a)+' × ?','=',s===1&&balance?d+' − '+b:n*(balance?a-c:a)):'')+
        (s===3?label(a+' × '+n+' + '+b+' = '+f(a*n+b)):'');
      return view(n,balance?[diff(a,c),diff(d,b),divide(d-b,a-c)]:[diff(c,b),divide(c-b,a),sum(a*n,b)],draw,'Undo one step');
    }
    if(topic===11){
      const x=rng(11,29),y=rng(6,14),w=rng(2,5),h=rng(45,115);
      const [a,b,c,d]=data||[[three*10+one],[rng(13,20)*60+rng(1,11)*5],[1440-h,h+rng(12,99)],
        [2*(x+y),x],[x*2,y],[x+8,y+5,one,w],[one,w,rng(2,7)],[x*y*w,x,y],
        [x*5,y*10,w*10],[x*5,y*10,w*2]][g];
      const full=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
      if(g===0)return show(decimal(a),[1000+' mm = 1 m',Math.floor(a/1000)+' m '+a%1000+' mm',decimal(a)+' m'],label(f(a)+' mm'),
        {choices:scaleChoices(a,100,n=>decimal(n))});
      if(g===1)return task(full(a),[time(a)+' pm',sum(Math.floor(a/60)-12,12),full(a)],
        s=>clock(a)+label(s>=2?full(a):'After midday'),{choices:[full(a),full(a-720),full(a+5)]});
      if(g===2)return task(full(a+b),[diff(1440,a),diff(b,1440-a),full(a+b)],s=>
        label('Depart '+full(a)+' · '+b+' minutes')+label(full(a)+' → 00:00 → '+(s===3?full(a+b):'?')),
        {choices:[a+b,a+b+20,a+b-10].map(full)});
      if(g<=5){
        const triangle=g===4,cut=g===5;
        const left=g===3?b:a,high=g===3?a/2-b:b,W=235,H=Math.min(150,235*high/left);
        const draw=s=>label(g===3?'Perimeter · '+a+' m':cut?'Corner · '+c+' m × '+d+' m':'Base and height in cm')+
          svg(345,H+80,'Shape showing the known measurements',
            (triangle?'<path d="M68 '+(20+H)+' L147 20 L303 '+(20+H)+'Z" fill="#a2d6fa" stroke="#154568" stroke-width="2"/>'+
              line(147,20,147,H+20,'#126658',2)+rect(147,H+11,9,9,'white')+
              (s>=2?line(68,20,303,20)+line(68,20,68,H+20)+line(303,20,303,H+20):''):
              rect(68,20,W,H,'#b9efda')+(cut?rect(303-W*c/a,20,W*c/a,H*d/b,s===2?'#ffd27a':'#fffdf7'):''))+
              text(185,H+47,left)+text(triangle?130:41,H/2+25,g===3&&s<3?'?':high));
        const n=triangle?a*b/2:cut?a*b-c*d:high;
        return task(n,triangle?[b+' cm',mul(a,b),divide(a*b,2)]:cut?[mul(a,b),mul(c,d),diff(a*b,c*d)]:
          [divide(a,2),diff(a/2,b),mul(high+b,2)],draw,{step:2,errors:[left*high,2*(left+high)]});
      }
      const missing=g===7,L=missing?b:a,B=missing?c:b,height=missing?a/b/c:c;
      const volume=L*B*height,n=missing?height:g===6?volume:volume/1000;
      const draw=s=>{
        const layers=s&&!missing&&g===6?repeat(height-1,i=>line(60,144-(i+1)*89/height,236,144-(i+1)*89/height)):'';
        return label(missing?'Volume · '+a+' cm³':g===9?'Water rise · '+c+' cm':'Lengths in cm')+
          svg(350,184,'Rectangular prism with labelled dimensions',rect(60,55,176,89,'#c1e5fc')+
            '<path d="M60 55L116 17H292L236 55Z" fill="#d7f4eb" stroke="#225576"/>'+
            '<path d="M236 55L292 17V106L236 144Z" fill="#8bc4e5" stroke="#225576"/>'+layers+
            text(148,168,L)+text(275,48,B)+text(35,104,missing&&s<3?'?':height))+
          (s>=1?label('Base · '+L*B+' cm²'):'');
      };
      return task(n,missing?[mul(b,c),divide(a,b*c),mul(b*c,height)]:g===6?[mul(a,b),height+' layers',mul(a*b,c)]:
        [g===9?c+' cm':mul(a,b),mul(a*b,c),divide(volume,1000)+' L'],draw,{step:n>=50?10:1});
    }
    if(topic===12){
      const k=rng(1,4),equal=rng(5,12);
      const [a,b,c,d,e,h]=data||[[k,one,rng(1,5),rng(1,2)],[k,one,5],[rng(4,16)*5],[rng(20,33)*5],
        [equal,equal,pick([equal,equal-1,equal+1])],[equal,equal+1,equal+2],[rng(43,69),rng(41,78)],[rng(42,71),rng(42,78)],
        [two,two+one,two+11,two+23,two+34,two+45],[one+4,k+3,rng(2,4)]][g];
      if(g<2){
        const x=g?2*c-a:a+c,y=g?b:b+d;
        const coord=(l,r)=>'('+l+', '+r+')';
        const draw=s=>label(coord(a,b)+(g?' · mirror x = '+c:' · right '+c+' · up '+d))+
          svg(275,244,'Start at '+coord(a,b),repeat(11,i=>line(35+i*21,9,35+i*21,219,'#95b0bf',1)+line(35,219-i*21,245,219-i*21,'#95b0bf',1)+text(35+i*21,238,i,14)+text(18,224-i*21,i,14))+
          (g?line(35+21*c,9,35+21*c,219,'#bb5512',3):'')+dot(35+21*a,219-21*b)+
          (s>=2?line(35+21*a,219-21*b,35+21*(g&&s===2?c:x),219-21*b,'#056d62',3):'')+
          (s===3?line(35+21*x,219-21*b,35+21*x,219-21*y,'#056d62',3)+dot(35+21*x,219-21*y):''));
        return view(coord(x,y),[coord(a,b),g?diff(c,a):sum(a,c),coord(x,y)],draw,'Move the point',{choices:[coord(x,y),coord(a,y),coord(g?c:x,b)]});
      }
      const rad=n=>n*Math.PI/180;
      if(g<4){
        const px=(i,r)=>185+r*Math.cos(rad(i)),py=(i,r)=>178-r*Math.sin(rad(i));
        const draw=s=>svg(370,203,'Protractor with zero on the right',
          '<path d="M21 178 A164 164 0 0 1 349 178Z" fill="#ecf7fc" stroke="#244b6c"/>'+
          repeat(37,i=>line(px(i*5,164),py(i*5,164),px(i*5,i%2?156:149),py(i*5,i%2?156:149),'#194260',1.5)+
            (i%6?'':text(px(i*5,130),py(i*5,130)+4,i*5,14)))+
          line(185,178,350,178,'#087d6d',4)+line(185,178,px(a,165),py(a,165),'#ae4c17',3)+
          dot(185,178)+(s>=2?dot(px(a,165),py(a,165)):''))+label('Small marks · 5°');
        return task(a,[0+'°','Steps of 5°',a+'°'],draw,{errors:[180-a,a+5],step:5});
      }
      if(g<8){
        const types=['Equilateral','Isosceles','Scalene'],count=new Set([a,b,c]).size;
        const side=g<6,outer=g===7,n=side?types[count-1]:outer?a+b:180-a-b;
        const left=side?Math.acos((a*a+c*c-b*b)/(2*a*c)):rad(b);
        const right=side?Math.acos((b*b+c*c-a*a)/(2*b*c)):rad(180-a-b);
        const H=Math.min(142,206/(1/Math.tan(left)+1/Math.tan(right))),l=H/Math.tan(left),r=H/Math.tan(right),x=154+(l-r)/2;
        const draw=s=>svg(360,H+92,'Triangle with labelled '+(side?'sides':'angles'),
          '<path d="M'+(x-l)+' '+(H+37)+'L'+x+' 37L'+(x+r)+' '+(H+37)+'Z" fill="#c0ebdf" stroke="#1d5973" stroke-width="3"/>'+
          (side?text(x-l/2-20,H/2+36,a)+text(x+r/2+20,H/2+36,b)+text(154,H+64,c):
            text(x,26,a+'°')+text(x-l,H+64,b+'°')+(outer?line(x+r,H+37,342,H+37)+text(x+r+36,H+24,s===3?n+'°':'?'):
            text(x+r,H+64,s===3?n+'°':'?'))));
        if(side)return task(n,[[a,b,c].join(', '),count+' distinct lengths',n],draw,{choices:types});
        return task(n,outer?[sum(a,b),diff(180,a+b),diff(180,180-a-b)]:['180°',sum(a,b),diff(180,a+b)],draw,{step:5});
      }
      if(g===8){
        const draw=s=>svg(310,206,'A cube net with face '+b+' marked',[[31,71,a],[93,71,b],[155,71,c],[217,71,d],[93,9,e],[93,133,h]].map(([x,y,v])=>
          rect(x,y,62,62,v===b?'#ffcb68':s>=2&&v!==d?'#9de5d3':s===3?'#ffcb68':'#ecf6ff')+text(x+31,y+39,v,21)).join(''))+
          label('Marked face · '+b)+(s>=2?label('Walls · '+[a,c,e,h].join(', ')):'');
        return view(d,[b,[a,c,e,h].join(', '),b+' opposite '+d],draw,'Identify the walls',{choices:[d,a,e]});
      }
      const n=2*(a*b+b*c+a*c),scale=Math.min(305/(2*(a+b)),196/(2*b+c));
      const A=a*scale,B=b*scale,C=c*scale;
      return task(n,[a*b+', '+a*c+', '+b*c,n/2,mul(n/2,2)],s=>label(a+' cm × '+b+' cm × '+c+' cm')+
        svg(340,214,'Six faces of the box',[[0,B,A,C],[A,B,B,C],[A+B,B,A,C],[2*A+B,B,B,C],[0,0,A,B],[0,B+C,A,B]].map(([x,y,w,h],i)=>
          rect(16+x,6+y,w,h,['#c2edfa','#ffdf98','#c2edfa','#ffdf98','#acebd3','#acebd3'][i])+(s?text(16+x+w/2,11+y+h/2,Math.round(w*h/scale**2),14):'')).join('')),{step:10,errors:[n/2,a*b*c]});
    }
    if(topic===13){
      const p=rng(2,4),total=rng(6,10),r=rng(12,26),offset=rng(2,4),m=rng(12,48);
      const values=data||[
        [p,rng(5,8),one,rng(4,9),pick([2,5,10])],[p,p+2,p+1,p+rng(4,6),pick([5,10,20])],
        [two,two+one,two-4,two+one+6,two+1],[one,one+two,one-1,one,one+1,one+two,one],
        [m+1,m+2,m-5,m+2],[r,offset,offset+one],[r,r+one,r-3,r+1],
        [p,total,total*r],[p,total,total*r,p*r+pick([-1,1])*offset],[rng(3,10),rng(3,12)]][g];
      const [a,b,c,d,u]=values;
      if(g<2){
        const heights=values.slice(0,4),gaps=[b-a,c-b,d-c],n=g?Math.max(...gaps)*u:d*u;
        const draw=s=>svg(360,202,'Daily readings, interval '+u,
          repeat(10,i=>line(43,168-i*16,335,168-i*16,'#b5ccd6',1)+text(22,173-i*16,i*u,13))+
          repeat(3,i=>line(60+85*i,168-heights[i]*16,145+85*i,168-heights[i+1]*16,s&&g&&gaps[i]*u===n?'#ef8d16':'#1766aa',4))+
          repeat(4,i=>dot(60+85*i,168-heights[i]*16)+text(60+85*i,192,['Mon','Tue','Wed','Thu'][i],15)+
            (s>=2?text(60+85*i,154-heights[i]*16,heights[i]*u,14):'')));
        return task(n,g?[heights.map(x=>x*u).join(', '),gaps.map(x=>x*u).join(', '),n]:[u+' per step',d+' steps',mul(d,u)],draw,{step:u});
      }
      if(g===2||g===3){
        const sorted=[...values].sort((x,y)=>x-y),lo=sorted[0],hi=sorted.at(-1);
        const draw=s=>div('scores',(s?sorted:values).map(n=>card(n,s>1&&(g===2?n===lo||n===hi:n===a))).join(''));
        return view(g===2?hi-lo:a,g===2?[lo,hi,diff(hi,lo)]:[sorted.join(', '),a+' occurs 3 times',a],draw,'Sort the scores');
      }
      if(g===4||g===6){
        const scores=g===4?values:values.slice(1),sumScores=scores.reduce((x,y)=>x+y);
        const n=g===4?sumScores/4:4*a-sumScores;
        return task(n,g===4?[sumScores,4,divide(sumScores,4)]:[mul(a,4),sumScores,diff(a*4,sumScores)],
          s=>(g===6?label('Mean · '+a):'')+div('scores',scores.map(x=>card(s===3&&g===4?n:x)).join('')+
            (g===6?card(s===3?n:'?',true):''))+(s?label('Total · '+(g===6?4*a:sumScores)):''));
      }
      if(g===5)return task(2*(c-b),[diff(a+b,a-b),diff(a+c,a-c),diff(2*c,2*b)],s=>
        [b,c].map((v,i)=>label((i?'B':'A')+' · '+[a-v,a,a+v].join(', '))+
          (s?svg(330,34,'Range '+v*2,line(15,17,315,17)+line(165-140*v/c,17,165+140*v/c,17,'#087b72',6)+dot(165,17)):'')).join(''),{step:2});
      const counters=(blue,other)=>div('draws',repeat(blue,()=>'<i class="blue">B</i>')+repeat(other,()=>'<i class="tc-amber">G</i>'));
      if(g===9){
        const draw=s=>label(a+' blue · '+b+' gold at first')+counters(s?a-2:a,b)+(s?label('2 blue out'):'');
        return fractionTask(a-2,a+b-2,[diff(a,2),diff(a+b,2),frac(a-2,a+b-2)],draw,'Remove two blue');
      }
      const n=a*c/b;
      const item=task(g===7?n:Math.abs(n-d),g===7?[frac(a,b),c+' × '+frac(a,b),n+' expected']:[frac(a,b),mul(c/b,a),diff(Math.max(d,n),Math.min(d,n))],
        s=>label(a+' blue out of '+b+' · '+c+' draws with replacement')+counters(a,b-a)+(g===8?label('Recorded · '+d+' blue'):'')+
          (s>=2?label('Expected · '+n+' blue'):''));
      item.trial={a,b,c};
      return item;
    }
    if(topic===14){
      const k=rng(2,5),unit=rng(6,18),v=rng(6,13),t=rng(12,29),m=rng(6,10);
      const [a,b,c,d,e,h]=data||[[three,two,rng(50,119)],[two,t,k,one],[v*t+1,v,t],[t*unit+three,t,unit,k],
        [40*rng(3,18),3,8,2,5],[unit*(m-k),k,m],[t+15,t,one,v],[v*k*6,k,6*one*m,m],
        [k,k+3,unit*3],[8,1200,10,pick([1250,1300,1400,1450,1500,1550]),10,40*k]][g];
      if(g===0){
        const n=2*a-b-c;
        return task(n,[diff(a,b),sum(a,a-b),diff(2*a-b,c)],s=>label(a+' on shelf A · '+b+' fewer on B')+label('On loan · '+c)+
          (s?bar(s>=2?f(2*a-b):'Total',a,a-b,a,a-b):''),{step:10});
      }
      if(g===1)return show((a-c)*b,[d+' years · not needed',diff(a,c),mul(a-c,b)],
        label('Orchard · '+d+' years old')+label(a+' rows of '+b+' trees · remove '+c+' rows'),{errors:[a*b-c,a*b]});
      if(g===2){
        const q=Math.floor(a*b/c),r=a*b%c;
        return task(Math.ceil(a*b/c),[mul(a,b),q+' full · '+r+' left',q+(r?1:0)],s=>label(a+' bundles of '+b+' books')+
          label(c+' books per carton')+(s?bar(a*b,q+' × '+c,r,q*c,r):''));
      }
      if(g===3)return show(Math.floor((a-b*c)/d),[mul(b,c),diff(a,b*c),Math.floor((a-b*c)/d)+' tickets · $'+(a-b*c)%d+' left'],
        label('Budget $'+a+' · '+b+' tickets at $'+c)+label('Extra tickets · $'+d+' each'));
      if(g===4){
        const first=a*b/c,next=(a-first)*d/e;
        return view(a-first-next,[mul(a/c,b),mul((a-first)/e,d),diff(a-first,next)],s=>label(a+' pages')+
          label('Day 1 · '+frac(b,c)+' of all pages')+strip(c,s?b:0)+label('Day 2 · '+frac(d,e)+' of what remains')+
          (s?label((a-first)+' pages left after day 1')+
            '<div class="sf-remainder" style="--unread:'+100*(c-b)/c+'%">'+strip(e,s>=2?d:0)+'</div>':''),'Track the pages',{errors:[first,next]});
      }
      if(g===5)return task(a*c/(c-b),[frac(c-b,c),divide(a,c-b),mul(a/(c-b),c)],s=>label('Gave away '+frac(b,c)+' · '+a+' cards left')+strip(c,c-b,b)+(s?label('Kept '+(c-b)+' parts'):''));
      if(g===6)return show((2*(a+b)-c)*d,[mul(a+b,2),diff(2*(a+b),c),mul(2*(a+b)-c,d)],label(a+' m × '+b+' m · gate '+c+' m')+label('$'+d+' per metre'),{step:d});
      if(g===7){
        const rate=(a+c)/(b+d);
        return show(rate,[sum(a,c),sum(b,d),divide(a+c,b+d)],bars(a+' km in '+b+' h','→',c+' km in '+d+' h'),{step:2});
      }
      if(g===8){
        const n=2*c/(b-a);
        return view(n*(a+b),[mul(c,2),divide(c*2,b-a),mul(n,a+b)],s=>label('Start '+a+' : '+b)+label('Move '+c+' from larger to smaller to make equal groups')+
          strip(a+b,a,b)+(s?label('Gap · '+c*2):'')+(s>=2?label('One part · '+n):''),'Find a share',{step:n});
      }
      const left=Math.ceil(h/a),right=Math.ceil(h/c),x=left*b*(100-e)/100,y=right*d;
      return show(Math.abs(x-y)/100,[left+' small or '+right+' large',money(x)+' or '+money(y),diff(Math.max(x,y)/100,Math.min(x,y)/100)],
        label('Need '+h+' items')+label('Small · '+a+' for '+money(b)+' · '+e+'% off')+label('Large · '+c+' for '+money(d)),{step:2});
    }
    throw Error('Unknown Year 5 method '+key);
  }
  // Keep the division recordings and use the exact same partition as the written method.
  function splitDivision(q,total,d,m){
    const rest=total-m,parts=[m,rest].filter(Boolean);
    const estimate=d>=10&&total>=1000?Math.round(total/d/10)*10:0;
    const intro=q.visual;
    const frames=list(4,i=>{
      if(!i)return intro;
      return (estimate&&i===1?label('Nearby multiple · '+d+' × '+estimate+' = '+f(d*estimate)):'')+
        bar(f(total),f(m),f(rest),m,rest)+
        (i>=2?row(...parts.map(p=>card(f(p)+' ÷ '+d+'<small>'+f(p/d)+'</small>'))):'')+
        (i===3?label('Check · '+d+' × '+f(total/d)+' = '+f(total)):'');
    });
    return {...q,frames,solved:frames[3],activity:{frames,label:'Share in parts'}};
  }
  // Preserve two independent checks after pupils have seen a different model.
  const independent={vMixed:[2,1,4,5,8],vFifteen:[15,360]};
  function startingCheck(){
    const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    return [[6,0,[3,4,5,8]],[3,5,[3204,27]]].map(([topic,g,inputs])=>{
      const unit=window.mathsPath('5')[topic];
      return {q:make(topic,unit.methods[g],g,rand,false,inputs),url:unit.href+'&example='+(g+1)};
    });
  }
  function mount(figure,q,step,mode){
    if(mode==='test'||mode==='check'||(mode==='practice'&&!step))return;
    if(!q.activity&&!q.trial)return;
    const button=document.createElement('button');
    button.className='tc-action';button.type='button';
    const host=document.createElement('div');
    host.className='tc-stage';host.setAttribute('aria-live','polite');
    if(q.trial){
      const {a,b,c}=q.trial;
      button.textContent='Try '+c+' draws';
      button.onclick=()=>{
        const blue=list(c,()=>Math.random()*b<a).filter(Boolean).length;
        host.innerHTML=label('New trial · '+blue+' blue · '+(c-blue)+' gold')+bar(c,blue,c-blue,blue,c-blue);
      };
    }else{
      const {frames,label:name}=q.activity;
      host.append(...figure.childNodes);
      let pos=Math.max(0,frames.indexOf(q.frames[step]));
      const update=()=>button.textContent=pos===frames.length-1?'Start again':name;
      button.onclick=()=>{pos=(pos+1)%frames.length;host.innerHTML=frames[pos];update();};
      update();
    }
    figure.append(host,button);
  }
  window.YearFive={make,startingCheck,mount,independent,splitDivision};
})();
