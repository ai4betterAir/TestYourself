// All display states and solutions use the same quantities. Frame zero is the
// question. Frames one through three match the three spoken explanations.
(() => {
  const list=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const repeat=(n,f)=>list(n,f).join('');
  const div=(cls,html)=>'<div class="zt-'+cls+'">'+html+'</div>';
  const row=(...parts)=>div('row',parts.join(''));
  const label=t=>div('label',t);
  const card=(t,on=false)=>div('card'+(on?' marked':''),t);
  const svg=(w,h,alt,body)=>'<svg class="zt-svg" role="img" aria-label="'+alt+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const text=(x,y,t,size=18)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+t+'</text>';
  const rect=(x,y,w,h,fill)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#165774" stroke-width="1.4"/>';
  const arrow=(a,b)=>a+' → '+b;
  const money=x=>'$'+(x/100).toFixed(2);
  const tens=n=>n-n%10, hundreds=n=>n-n%100;
  const parts=n=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];
  const expanded=n=>[hundreds(n),tens(n)%100,n%10].filter(Boolean).join(' + ')||'0';
  const signed=n=>(n>=0?'+':'−')+Math.abs(n);
  const digits=['Hundreds','Tens','Ones'];
  const blocks=(counts,show=true,marked=-1)=>div('places',counts.map((v,i)=>
    div('place p'+i+(marked===i?' marked':''),'<small>'+digits[i]+'</small>'+
    div('rods',repeat(v,()=>'<i></i>'))+(show?'<b>'+v+'</b>':''))).join(''));
  const column=(top,bottom,op,result)=>div('column',
    div('line','<span></span>'+digits.map((d,j)=>'<small class="p'+j+'">'+d+'</small>').join(''))+
    [top,bottom,result].map((arr,i)=>
    div('line','<span>'+(i===1?op:'')+'</span>'+arr.map((v,j)=>'<b class="p'+j+'">'+v+'</b>').join(''))).join(''));
  const clean=n=>parts(n).map((d,i)=>i===0&&!d?'':d);
  const steps=(values,n)=>row(...values.map((v,i)=>card(i<=n?v:'?',i===n)));
  const fraction=(num,den,fromRight=false)=>div('strip',repeat(den,i=>'<i class="'+((fromRight?den-1-i:i)<num?'paint':'')+'"></i>'));
  const clockTime=t=>((Math.floor(t/60)+11)%12+1)+':'+String(t%60).padStart(2,'0');
  function clock(t){
    return svg(216,216,'Clock showing '+clockTime(t),
      '<circle cx="108" cy="108" r="103" fill="white" stroke="#096f62" stroke-width="5"/>'+
      repeat(60,i=>'<path d="M108 10V'+(i%5?14:19)+'" stroke="#14655b" stroke-width="2" transform="rotate('+i*6+' 108 108)"/>')+
      repeat(12,i=>text(108+77*Math.sin(i*Math.PI/6),114-77*Math.cos(i*Math.PI/6),i||12))+
      '<path d="M108 108V57" stroke="#173353" stroke-linecap="round" stroke-width="9" transform="rotate('+t/2+' 108 108)"/>'+
      '<path d="M108 108V21" stroke="#c45609" stroke-linecap="round" stroke-width="5" transform="rotate('+t*6+' 108 108)"/><circle cx="108" cy="108" r="6" fill="#173353"/>');
  }
  function make(topic,key,g,rng,example,inputs){
    const fixed=example?window.Y2Models[topic][g]:null;
    const data=inputs||fixed?.[1];
    const [title,...generic]=window.Y2Cues[key];
    const [prompt,...labels]=fixed?fixed.slice(2):generic;
    const pick=arr=>arr[rng(0,arr.length-1)];
    const sample=arr=>arr.splice(rng(0,arr.length-1),1)[0];
    let grouping;
    function task(answer,sums,draw,opts={}){
      const {choices,activity,errors=[],step=1}=opts;
      let options=choices;
      if(!options){
        const pool=[...new Set([...errors,answer-step,answer+step,answer-2*step,answer+2*step].filter(v=>v>=0&&v!==answer))];
        options=[answer,sample(pool),sample(pool)];
      }
      const frames=list(4,draw);
      return {key,g,title,grouping,prompt,focus:prompt,column:opts.column,answer:String(answer),choices:options.map(String),
        frames,visual:frames[0],solved:frames[3],activity,narration:fixed?'grove-'+topic+'-'+g:key,
        steps:labels.map((label,i)=>({label,sum:String(sums[i])}))};
    }
    if(key==='zBuild'){
      const [n]=data||[g===0?rng(22,98):g===1?100*rng(1,4)+rng(12,89):100*rng(1,9)+rng(1,9)];
      const [h,t,u]=parts(n);
      const sums=fixed&&g===0?[t+' tens',t+' × 10 = '+t*10,n]:
        [h*100,t*10+' + '+u,expanded(n)+' = '+n];
      return task(n,sums,s=>blocks([h,t,u],s>=2,s===1?(h?0:1):-1),{errors:[100*h+10*u+t,n+10]});
    }
    if(key==='zValue'){
      const [a,b]=data||[rng(111,999),pick([100,10,1])],i=[100,10,1].indexOf(b),d=parts(a)[i],n=d*b;
      return task(n,[d,digits[i],d+' × '+b+' = '+n],s=>row(...parts(a).map((v,j)=>card((s?'<small>'+digits[j]+'</small>':'')+v,j===i))),{errors:[d,d*10,d*100],step:b});
    }
    if(key==='zGreater'){
      const h=rng(1,9)*100,x=rng(1,9),y=pick(list(10,i=>i).filter(i=>i!==x));
      const [a,b]=data||[h+10*x+y,h+10*y+x];
      const n=Math.max(a,b);
      return task(n,[hundreds(a),parts(a)[1]+' tens · '+parts(b)[1]+' tens',Math.min(a,b)+' < '+n],
        s=>row(...[a,b].map(v=>card(s===2?expanded(v):v,s===3&&v===n))),{choices:[a,b,'Equal']});
    }
    if(key==='zRename'){
      const [a]=data||[rng(g===5?2:5,g===5?5:9)*100+rng(0,9)*10],h=hundreds(a)/100,t=parts(a)[1],n=t+10;
      const draw=k=>blocks([h-k,t+10*k,0],true,k?1:0);
      return task(n,[expanded(a),'100 = 10 tens',t+' + 10 = '+n],s=>label(a+' = '+(h-1)*100+' + '+(s===3?n:'?')+' tens')+draw(s>=2?1:0),
        {activity:{label:'Open a hundred',frames:[0,1].map(k=>label(a+' = '+(h-1)*100+' + ? tens')+draw(k))},errors:[t,t+1]});
    }
    if(key==='zStep'){
      const d=g===6?1:g===7?-10:10;
      const [a,b]=data||[rng(1,9)*100+(g===6?rng(-2,-1):g===7?rng(2,19):rng(-20,-11)),d];
      const n=a+2*b;
      return task(n,[a+' '+signed(b)+' = '+(a+b),(a+b)+' '+signed(b),n],s=>label('Two jumps of '+signed(b))+steps([a,a+b,n],s===3?2:Math.min(s,1)),{step:Math.abs(b)});
    }
    if(topic===1||topic===2){
      const plus=topic===1,op=plus?'+':'−';
      function problem(){
        const r=()=>rng(1,4),v=()=>rng(5,9),u=()=>rng(1,8);
        switch(key){
          case 'zAddParts':return [(g?100*r():0)+10*r()+r(),(g?100*r():0)+10*r()+r()];
          case 'zNextTen':{const a=10*u()+v();return [a,rng(11-a%10,9)];}
          case 'zNear':{const a=rng(11,44);return [a,a+1];}
          case 'zRoundAdd':return [rng(24,67),10*r()+rng(8,9)];
          case 'zAddTrade':return [(g>5?100*r():0)+10*(g===8?v():r())+v(),(g>5?100*r():0)+10*(g===8?v():r())+v()];
          case 'zCarry':return [100*r()+10*v()+r(),100*r()+10*v()+r()];
          case 'zMissingAdd':{const a=100*r()+rng(20,95);return [a,hundreds(a)+rng(112,382)];}
          case 'zSubParts':return [(g?100*v():0)+10*v()+v(),(g?100*r():0)+10*r()+r()];
          case 'zBridge':{const a=10*rng(2,9)+rng(1,6);return [a,rng(a%10+1,9)];}
          case 'zCountUp':{const b=10*rng(1,6)+u();return [tens(b)+rng(12,29),b];}
          case 'zRoundSub':return [rng(55,99),10*r()+rng(8,9)];
          case 'zHundred':return [100*v()+10*r()+v(),100*r()+10*v()+r()];
          case 'zZero':return [100*v()+rng(0,4),100*r()+10*v()+v()];
          default:return [(g>5?100*v():0)+10*v()+rng(0,4),(g>5?100*r():0)+10*r()+v()];
        }
      }
      const [a,b]=data||problem();
      const missing=key==='zMissingAdd',up=key==='zCountUp';
      const n=missing?b-a:plus?a+b:a-b;
      const head=s=>label(missing?a+' + '+(s===3?n:'?')+' = '+b:a+' '+op+' '+b+' = '+(s===3?n:'?'));
      const end=a+' '+op+' '+b+' = '+n;
      const mental=(sums,path)=>task(n,sums,s=>head(s)+steps(path,s===3?2:s>=2||s===1&&['zNextTen','zBridge'].includes(key)?1:0),{errors:[n-10,n+10]});
      if(key==='zAddParts')return task(n,[expanded(a)+' and '+expanded(b),expanded(n),end],
        s=>head(s)+(s===0?row(card(a),card(b)):s===1?row(card(expanded(a)),card(expanded(b))):column(clean(a),clean(b),op,clean(n))),{step:1,errors:[n+10,n-10]});
      if(key==='zSubParts'){
        const mid=a-tens(b);
        return mental([expanded(b),a+' − '+tens(b)+' = '+mid,mid+' − '+b%10+' = '+n],[a,mid,n]);
      }
      if(key==='zNextTen'||key==='zBridge'){
        const mid=plus?tens(a)+10:tens(a),d=Math.abs(mid-a),rest=b-d;
        return mental([a+' '+op+' '+d+' = '+mid,b+' = '+d+' + '+rest,mid+' '+op+' '+rest+' = '+n],[a,mid,n]);
      }
      if(key==='zNear')return mental([b+' = '+a+' + 1',a+' + '+a+' = '+a*2,a*2+' + 1 = '+n],[a,2*a,n]);
      if(key==='zRoundAdd'||key==='zRoundSub'){
        const rounded=tens(b)+10,mid=plus?a+rounded:a-rounded;
        return mental([arrow(b,rounded),a+' '+op+' '+rounded+' = '+mid,mid+' '+signed(n-mid)+' = '+n],[a,mid,n]);
      }
      if(missing||up){
        const start=missing?a:b,target=missing?b:a,mid=missing?hundreds(a)+100:tens(b)+10;
        return task(n,[arrow(start,mid)+'  +'+(mid-start),arrow(mid,target)+'  +'+(target-mid),(mid-start)+' + '+(target-mid)+' = '+n],
          s=>head(s)+row(card(start),label(s?'+'+(mid-start):'→'),card(s?mid:'?'),label(s>=2?'+'+(target-mid):'→'),card(target)),{errors:[n+10,n-10]});
      }
      const [h,t,u]=parts(a),[H,T,U]=parts(b),zero=key==='zZero',hund=key==='zHundred',lib=key==='zLibrary';
      const initial=plus?[h+H,t+T,u+U]:[h,t,u];
      const first=plus?(u+U>=10?[h+H,t+T+1,u+U-10]:parts(n)):
        (zero||hund?[h-1,t+10,u]:[h,t-1,u+10]);
      const second=zero?[h-1,9,u+10]:plus?parts(n):first;
      const states=[initial,first,...(zero||plus&&first[1]>=10?[second]:[])];
      const equation=s=>(lib?label('Library · '+a+' books · '+b+' on loan'):'')+head(s);
      const draw=(k,s)=>equation(s)+(s===3?column(plus?clean(a):second,clean(b),op,clean(n))+(plus?'':label(n+' + '+b+' = '+a)):
        blocks(states[k],true,k?1:-1));
      const sums=plus?[u+' + '+U+' = '+(u+U),key==='zCarry'?(t+T)+' tens = 100 + '+(t+T-10)*10:(u+U)+' ones = 10 + '+(u+U-10),end]:
        zero?['100 = 10 tens',a+' = '+(h-1)*100+' + 90 + '+(u+10),end]:
        hund?[u+' − '+U+' = '+(u-U),(t+10)+' − '+T+' = '+(t+10-T),end]:
        g===8?[(u+10)+' − '+U+' = '+(u+10-U),(t-1)+' − '+T+' = '+(t-1-T),n+' + '+b+' = '+a]:
        [u+' < '+U,a+' = '+[100*h,10*(t-1),u+10].filter(Boolean).join(' + '),end];
      return task(n,sums,s=>draw(Math.min(states.length-1,zero||g===8?s:Math.max(0,s-1)),s),
        {column:{a,b,add:plus},errors:[n-10,n+10,n-100],activity:{label:'Exchange blocks',frames:states.map((_,i)=>draw(i,0))}});
    }
    if(topic===3){
      const missing=key==='zMissingRows',extra=key==='zExtraRow',split=key==='zSplitTimes',rotate=key==='zRotate',double=key==='zFour';
      const b=data?.[1]??([2,5,10,3,4,pick([3,4,5]),pick([2,5,10]),pick([3,4]),pick([3,4,5]),pick([3,4,5])][g]);
      const a=data?(missing?data[0]/b:data[0]):rng(split?6:2,10),c=data?.[2]??(extra?rng(1,b-1):0);
      const n=a*b+c;
      grouping={a:missing?n:a,b,c};
      const grid=(r,w,s)=>'<div class="zt-array" style="--w:'+w+'">'+repeat(r*w,i=>'<i class="'+(s&&(split?i>=5*w:double?i%4>=2:Math.floor(i/w)%2)?'amber':'')+'"></i>')+'</div>';
      const picture=s=>missing&&s<2?row(card(n+' tiles'),card(b+' per row')):
        label((extra?a+' trays':(rotate&&s?b:a)+' rows')+' · '+(rotate&&s?a:b)+' each')+
        (rotate&&s?grid(b,a,s):grid(a,b,s))+(extra?label('+ '+c+' extra'):'');
      const total=a+' × '+b+' = '+a*b;
      const sums=missing?[b+' per row',list(a,i=>(i+1)*b).join(' · '),total]:
        extra?[a+' trays',total,a*b+' + '+c+' = '+n]:
        split?[a+' = 5 + '+(a-5),5*b+' and '+(a-5)*b,5*b+' + '+(a-5)*b+' = '+n]:
        double?['4 = 2 + 2',a+' × 2 = '+2*a,2*a+' + '+2*a+' = '+n]:
        rotate?[a+' × '+b,b+' × '+a,total]:[a+' rows',list(a,i=>(i+1)*b).join(' · '),total];
      return task(missing?a:n,sums,picture,{step:missing||extra?1:b,activity:rotate?{label:'Turn the tiles',frames:[picture(0),picture(1)]}:null});
    }
    if(topic===4){
      const share=key==='zShare',inv=key==='zInverse',boxes=key==='zBoxes',left=key==='zLeft';
      const b=data?.[1]??(g===0?2:g===1?5:g===2?3:g===3?10:g===4?4:pick([2,3,4,5]));
      const a=data?.[0]??(b*rng(2,g===3?7:10)+(left||boxes?rng(1,b-1):0));
      const count=Math.floor(a/b),rest=a%b,n=left?rest:boxes?count+1:count;
      grouping={a,b};
      const check=count+' × '+b+' = '+count*b;
      const dots=k=>repeat(k,()=>'<i class="zt-dot"></i>');
      const deal=k=>label(share?a+' counters · '+b+' mats':boxes?a+' cakes · '+b+' per box':a+' counters · '+b+' per group')+
        (a-k*b?div('loose',dots(a-k*b)):'')+div('mats',repeat(share?b:k,()=>div('mat',dots(share?k:b))));
      const sums=inv?[b+' × ? = '+a,check,a+' ÷ '+b+' = '+n]:
        left||boxes?[check,a+' − '+count*b+' = '+rest,boxes?count+' + 1 = '+n:count*b+' + '+rest+' = '+a]:
        share?[b+' mats',a+' ÷ '+b+' = '+count,count+' each · '+check]:
        [b+' per group',list(count,i=>b*(i+1)).join(' · '),count+' groups · '+check];
      return task(n,sums,s=>inv?label(a+' ÷ '+b+' = '+(s===3?n:'?'))+(s?label(sums[s-1]):''):
        deal(s>=2||s&&left||s&&boxes?count:s?1:0),{activity:inv?null:{label:share?'Give one to each':'Make a group',frames:list(count+1,deal)},errors:[b,count,rest]});
    }
    if(topic===5){
      const rest=key==='zRest',same=key==='zSame',piece=key==='zPiece',whole=key==='zWhole';
      const d=data?.[piece||whole?2:1]??(same?pick([2,4]):piece&&g===7?4:whole?pick([4,8]):pick(g<2?[2,4,8]:[4,8]));
      const a=data?.[piece||whole?1:0]??(g===7?1:rng(whole?2:1,d-1));
      const reverse=!fixed&&rng(0,1);
      const strip=(n,b)=>fraction(n,b,reverse);
      if(same){
        const m=data?.[2]??(d===2?pick([4,8]):8),n=a*m/d;
        return task(n,[a+'/'+d,m/d+' per part',a+'/'+d+' = '+n+'/'+m],
          s=>strip(a,d)+strip(s>=2?n:0,m)+label(a+'/'+d+' = '+(s===3?n:'?')+'/'+m));
      }
      if(piece||whole){
        const unit=data?data[0]/(whole?a:d):rng(2,12),length=unit*d,coloured=unit*a;
        const n=whole?length:coloured,k=whole?a:d;
        return task(n,[k+' parts',unit*k+' ÷ '+k+' = '+unit,unit+' × '+(whole?d:a)+' = '+n+' cm'],
          s=>label((whole?'Blue · '+coloured:'Whole · '+length)+' cm')+strip(a,d)+label(s>=2?unit+' cm each':a+'/'+d));
      }
      const n=rest?d-a:a;
      const wrong=list(d+1,i=>i).filter(i=>i!==n);
      return task(n+'/'+d,[d+' equal parts',rest?d+' − '+a+' = '+n:a+' shaded',n+'/'+d],
        s=>strip(a,d)+(s?label(s===3?n+'/'+d:d+' parts'):''),
        {choices:[n,sample(wrong),sample(wrong)].map(v=>v+'/'+d)});
    }
    if(topic===6){
      if(key==='zRuler'){
        const [a,b]=data||[g?rng(1,6):0,rng(7,18)],n=b-a;
        const x=i=>18+480*i/b;
        return task(n,[a+' cm',b+' cm',b+' − '+a+' = '+n+' cm'],s=>svg(516,134,'Pencil from '+a+' to '+b+' centimetres',
          '<path d="M'+x(a)+' 12H478L498 26L478 40H'+x(a)+'Z" fill="#ffc851" stroke="#925414" stroke-width="2"/>'+
          '<path d="M489 20L498 26L489 32Z" fill="#15385b"/>'+rect(8,50,500,65,'#ffedb3')+
          repeat(b+1,i=>'<path d="M'+x(i)+' 50v27" stroke="#15385b" stroke-width="2"/>'+text(x(i),102,i,19))+
          (s?rect(x(a),51,x(b)-x(a),26,'#067b6960'):'')+text(258,132,'cm',15)));
      }
      if(key==='zMetres'||key==='zRibbon'){
        const compare=key==='zRibbon';
        const [a,b,c]=data||[compare?1:rng(1,8),rng(10,95),rng(40,96)],l=100*a+b,n=compare?l-c:l;
        return task(n,compare?[l+' cm',100+' − '+c+' = '+(100-c),(100-c)+' + '+b+' = '+n]:
          ['1 m = 100 cm',a+' × 100 = '+100*a,100*a+' + '+b+' = '+l],
          s=>div('ribbon',(s?a*100+b+' cm':a+' m '+b+' cm'))+
            (compare?'<div class="zt-ribbon short" style="width:'+100*c/l+'%">'+c+' cm</div>':''),{errors:[n+10,n-10]});
      }
      if(key==='zMass'||key==='zHeavy'){
        const gap=key==='zHeavy',[a,b]=data||[rng(gap?51:15,gap?95:48)*10,rng(12,47)*10],n=gap?a-b:a+b;
        return task(n,gap?[a+' g and '+b+' g',a+' − '+hundreds(b)+' = '+(a-hundreds(b)),a-hundreds(b)+' − '+b%100+' = '+n]:
          [a+' g',b+' g',a+' + '+b+' = '+n+' g'],s=>row(card('A · '+a+' g',s===1),card('B · '+b+' g',s===2)),{step:10,errors:[n+100,n-100]});
      }
      if(key==='zPour'){
        const k=rng(6,10),[a,b,c]=data||[k,rng(1,k-1),g===6?100:50],n=(a-b)*c;
        return task(n,[a+' spaces',a+' − '+b+' = '+(a-b),(a-b)+' × '+c+' = '+n+' mL'],
          s=>row(div('jug',repeat(a,i=>'<i class="'+(i>=a-b?'water':s>=2?'fill':'')+'"></i>')),card(c+' mL per space')),{step:c});
      }
      if(key==='zEstimate'){
        const [a,b]=data||[rng(3,7),10*rng(2,7)+rng(1,4)],n=a*tens(b);
        return task(n,[arrow(b,tens(b)),a+' × '+tens(b)+' = '+n,a+' × '+b+' = '+a*b],
          s=>row(card(a+' books'),card((s===1?'≈ '+tens(b):b)+' g each')),{choices:[n,n-10*a,n+10*a]});
      }
      const c=data?.[2]??pick([100,150,200,250]),[a,b]=data||[1000,rng(2,Math.floor(999/c))],n=a-b*c;
      return task(n,['1 L = 1,000 mL',b+' × '+c+' = '+b*c,a+' − '+b*c+' = '+n],
        s=>row(card('1 L'),label('→'),card(b+' cups · '+c+' mL each'))+fraction(s>=2?n/50:20,20),{step:50,errors:[b*c]});
    }
    if(topic===7){
      if(g<5){
        const read=key==='zClock',wait=key==='zWait';
        const [h,m,d]=data||[rng(1,12),read?(g===0?15:g===1?45:rng(1,11)*5):5*rng(7,11),5*rng(6,12)];
        const t=h*60+m,end=read?t:t+d,next=60-m,n=clockTime(end);
        const sums=read?[m/5+' × 5 = '+m+' min','Hour '+h,n]:
          wait?[next+' min',d-next+' min',next+' + '+(d-next)+' = '+d]:
          [arrow(clockTime(t),clockTime(t+next)),d+' − '+next+' = '+(d-next),n];
        return task(wait?d:n,sums,s=>read?clock(t):row(clock(t),label(wait?'→':'+'+d+' min'),wait||s>=2?clock(end):card('?'))+
          (wait?label(clockTime(t)+' → '+clockTime(end)):''),
          wait?{step:5,errors:[d+15,d-15]}:{choices:[n,clockTime(end+pick([-5,5])),clockTime(end+pick([-60,60]))]});
      }
      if(key==='zCoins'||key==='zTarget'){
        const target=key==='zTarget';
        const coins=data?data.slice(target?1:0):target?[pick([20,50]),pick([10,20]),pick([5,10,20])]:list(rng(3,5),()=>pick([5,10,20,50]));
        const n=coins.reduce((a,b)=>a+b),sorted=[...coins].sort((a,b)=>b-a);
        return task(target?100-n:n,target?['$1 = 100c',n+'c',100+' − '+n+' = '+(100-n)+'c']:
          [sorted[0]+'c',sorted.join(' + '),n+'c'],s=>row(...(s?sorted:coins).map(v=>div('coin',v+'c'))),{step:5});
      }
      if(key==='zChange'){
        const [a,b]=data||[200,5*rng(21,39)],n=a-b,mid=Math.ceil(b/50)*50;
        return task(n,[b+'c',arrow(b,mid),mid-b+' + '+(a-mid)+' = '+n],s=>row(card('Pay '+money(a)),card('Price '+(s?b+'c':money(b)))),{step:5});
      }
      if(key==='zBasket'){
        const [a,b,c]=data||[500,rng(32,52)*5,rng(12,41)*5],n=a-b-c;
        return task(money(n),[a+'c',b+' + '+c+' = '+(b+c),a+' − '+(b+c)+' = '+n+'c'],
          s=>label('Pay '+money(a))+row(card('Book '+(s?b+'c':money(b))),card('Pen '+(s?c+'c':money(c)))),
          {choices:[n,n+10,n-10].map(money)});
      }
      const k=rng(3,6),p=5*rng(9,19),[a,b,c]=data||[k,p,k*p-5*rng(2,14)],n=a*b-c;
      return task(n,[a+' pens',a+' × '+b+' = '+a*b+'c',a*b+' − '+c+' = '+n+'c'],
        s=>row(card(a+' pens · '+b+'c each'),card('Pack of '+a+' · '+(s?c+'c':money(c)))),{step:5});
    }
    if(topic===8){
      if(key==='zPolygon'){
        const [a,b]=data||[rng(3,8),rng(0,17)*5];
        const point=(i,r)=>[110+r*Math.sin((b+i*360/a)*Math.PI/180),108-r*Math.cos((b+i*360/a)*Math.PI/180)];
        return task(a,['Start',list(a,i=>i+1).join(' · '),a+' sides'],s=>svg(220,216,'Polygon with a starting dot',
          '<polygon points="'+list(a,i=>point(i,88).join(',')).join(' ')+'" stroke="#087965" stroke-width="5" fill="#b7ede0"/>'+
          repeat(s>=2?a:1,i=>'<circle cx="'+point(i,88)[0]+'" cy="'+point(i,88)[1]+'" r="7" fill="#ae490d"/>'+
            (s>=2?text(...point(i,65),i+1):''))));
      }
      if(key==='zJoin'){
        const [a,b]=data||[rng(2,6),g===2?rng(1,2):rng(2,5)],n=2*(a+b);
        return task(n,fixed&&g===2?['2 × 4 = 8','1 + 1 = 2','8 − 2 = 6']:[a+' × '+b+' squares','2 × '+a+' = '+2*a,2*a+' + '+2*b+' = '+n],
          s=>svg(40*a+22,40*b+22,'Rectangle made of unit squares',
            repeat(a*b,i=>rect(11+i%a*40,11+Math.floor(i/a)*40,40,40,i%2?'#abecdc':'#fff0c8'))+
            (s?'<path d="M11 11h'+40*a+'M11 '+(11+40*b)+'h'+40*a+'" stroke="#c46212" stroke-width="6"/>':'')+
            (s===3?'<path d="M11 11v'+40*b+'M'+(11+40*a)+' 11v'+40*b+'" stroke="#c46212" stroke-width="6"/>':'')),{step:2,errors:[a*b]});
      }
      if(key==='zMirror'){
        const [d,r]=data||[rng(1,3),rng(0,2)];
        const letters=['A','B','C'],pool=[...letters],tiles=fixed?letters:list(3,()=>sample(pool));
        return task(tiles[d-1],['Same row',d+' spaces',tiles[d-1]],
          s=>svg(330,160,'Choose a matching tile across the mirror',
            repeat(18,i=>{
              const x=i%6,y=Math.floor(i/6),match=y===r,blue=match&&x===3-d;
              return rect(21+48*x,8+48*y,48,48,blue?'#3e92ec':match&&s===3&&x===2+d?'#a9e7c0':s>=2&&match?'#ffedb2':'white')+
                (x>=3&&match?text(45+48*x,39+48*y,tiles[x-3],22):'');
            })+'<path d="M165 0v160" stroke="#b84011" stroke-width="5" stroke-dasharray="8 4"/>'),{choices:letters});
      }
      const [a,b]=data||[rng(0,3),g===5?pick([1,-1]):g===6?pick([2,-2]):pick([-3,-2,-1,1,2,3])];
      const dirs=['Up','Right','Down','Left'],n=dirs[(a+b+4)%4],wrong=dirs.filter(v=>v!==n);
      const draw=i=>label(Math.abs(b)+(Math.abs(b)===1?' quarter turn ':' quarter turns ')+(b>0?'clockwise':'anticlockwise'))+
        svg(190,190,'Arrow pointing '+dirs[(a+i*Math.sign(b)+4)%4],
          '<circle cx="95" cy="95" r="89" fill="#ebfaf4" stroke="#078171" stroke-width="3"/>'+
          '<path d="M95 10v17M95 163v17M10 95h17M163 95h17" stroke="#dc8f22" stroke-width="5"/>'+
          '<path d="M95 145V42M62 77L95 42L128 77" stroke="#123b69" fill="none" stroke-width="14" stroke-linejoin="round" stroke-linecap="round" transform="rotate('+90*(a+i*Math.sign(b))+' 95 95)"/>');
      return task(n,[dirs[a],list(Math.abs(b),i=>dirs[(a+4+(i+1)*Math.sign(b))%4]).join(' → '),n],
        s=>draw(s===3?Math.abs(b):Math.min(Math.max(0,fixed&&g===9?s:s-1),Math.abs(b))),
        {choices:[n,sample(wrong),sample(wrong)],activity:{label:'Turn one quarter',frames:list(Math.abs(b)+1,draw)}});
    }
    if(topic===9){
      const single=key==='zRead'||key==='zReadBar',gap=key==='zGap'||key==='zGapBar',move=key==='zMove',bars=key.endsWith('Bar');
      if(key==='zHowMany'){
        const c=pick([2,5]),[a,b]=data||[c*rng(3,10),c],n=a/b;
        return task(n,[b+' votes each',a+' ÷ '+b+' = '+n,n+' dots'],s=>label(a+' votes · ● = '+b)+(s>=2?label('● '.repeat(n)):''),{errors:[a]});
      }
      if(key==='zHidden'){
        const k=rng(2,9),[a,b,c]=data||[k*2+rng(3,16),k,2],n=a-b*c;
        return task(n,[a+' votes',b+' × '+c,a+' − '+b*c+' = '+n],
          s=>label(a+' votes · ● = '+c)+row(card('Apples'),label('● '.repeat(b)))+row(card('Stars'),card(s===3?n:'?')),{errors:[a-b]});
      }
      const x=rng(move?6:gap?3:1,9),delta=move?rng(1,3):0;
      const [a,b,c,d]=data||[x,rng(1,move?x-delta-1:gap?x-1:9),g===0?1:g===7?5:2,move?delta:rng(0,1)];
      const u=a*c,v=b*c,n=single?(d?v:u):move?u-v-2*d:gap?u-v:u+v;
      const sums=single?[c+' per space',(d?b:a)+' spaces',n+' votes']:
        move?[u+' and '+v,(u-d)+' and '+(v+d),(u-d)+' − '+(v+d)+' = '+n]:
        bars?[gap?u:c+' per space',gap?v:u+' and '+v,u+(gap?' − ':' + ')+v+' = '+n]:
        gap?[b+' pairs',a+' − '+b+' = '+(a-b),(a-b)+' × '+c+' = '+n]:
        [a+' and '+b,a+' + '+b+' = '+(a+b),(a+b)+' × '+c+' = '+n];
      const chart=s=>svg(322,219,'Bar graph. Apples and stars.',
        repeat(11,i=>text(24,180-16*i,c*i,15)+'<path d="M44 '+(175-i*16)+'h270" stroke="#90bbb7"/>')+
        [a,b].map((v,i)=>rect(71+136*i,175-16*v,75,v*16,i?'#fac356':'#1da893')+
          text(110+136*i,204,(single&&d===i?'● ':'')+(i?'Stars':'Apples'))+(s>=2?text(110+136*i,170-16*v,v*c,16):'')).join(''));
      const rows=s=>label('● = '+c+(c===1?' vote':' votes'))+[a,b].map((k,i)=>row(card(i?'Stars':'Apples',single&&d===i),
        move&&s>=2?card((i?v+d:u-d)+' votes'):div('votes',repeat(k,j=>'<i class="zt-dot'+(gap&&s>=2&&j>=b?' amber':'')+'"></i>')))).join('')+
        (move?label(d+(d===1?' vote':' votes')+' · Apples → Stars'):'');
      return task(n,sums,bars?chart:rows,{step:move?1:c,errors:[a+b,a,Math.abs(a-b)]});
    }
    if(topic===10){
      if(key==='zTile'){
        const [a,b,c]=data||[rng(2,5),rng(1,3),g===8?rng(5,7):rng(8,12)],n=a*c+b;
        return task(n,[b+' fixed',c+' × '+a+' = '+a*c,a*c+' + '+b+' = '+n],s=>row(...[1,2,3].map(k=>
          div('tiles','<small>Figure '+k+'</small>'+div('stack',repeat(k,()=>div('tileline',repeat(a,()=>'<i></i>')))+
          div('tileline fixed',repeat(b,()=>'<i></i>'))))))+label('Figure '+c+' · '+(s===3?n:'?')),{errors:[a*c,n+a]});
      }
      const grow=key==='zGrowing',alt=key==='zAlternate';
      const [a,b,c]=data||[g<2?rng(1,23):g===2?rng(40,98):g===3?rng(64,92):g===4?rng(300,700):rng(2,30),
        [2,5,-3,10,-25,1,rng(2,6),rng(4,9)][g],g<3?3:alt?-rng(1,3):2];
      const jumps=alt?[b,c,b,c]:grow?[b,2*b,3*b,4*b]:[b,b,b];
      const values=[a];
      jumps.forEach(d=>values.push(values.at(-1)+d));
      const gap=alt||grow?4:c,n=values[gap];
      return task(n,grow||alt?[jumps.slice(0,2).map(signed).join(' · '),signed(jumps[2]),values[3]+' '+signed(jumps[3])+' = '+n]:
        [arrow(a,a+b),signed(b),values[gap-1]+' '+signed(b)+' = '+n],s=>
        row(...values.map((v,i)=>card(i===gap&&s<3?'?':v,i===gap)))+
        (s?label(jumps.slice(0,s===3?4:s===2?3:1).map(signed).join('   ')):''),{errors:[n+b,n-b]});
    }
    if(topic===11){
      const input=()=>{
        switch(key){
          case 'zGain':return [rng(13,55),rng(12,39)];
          case 'zLoss':return [rng(44,92),rng(11,39)];
          case 'zStart':case 'zStartLoss':return [rng(11,28),rng(36,70)];
          case 'zTwice':return [rng(4,9),pick([3,4,5,10]),rng(2,11)];
          case 'zSpread':{const c=pick([3,4,5]),t=c*rng(5,10),a=rng(5,t-5);return [a,t-a,c];}
          case 'zMore':return [rng(16,45),rng(5,25)];
          case 'zTwo':return [rng(120,365),rng(35,94),rng(40,114)];
          case 'zBalance':return [rng(33,71),rng(12,42),rng(14,38)];
          case 'zUndo':return [rng(19,84),rng(22,65),rng(120,225)];
        }
      };
      const [a,b,c]=data||input(),plus=key==='zGain',total=a+b;
      let tags,n,sums;
      switch(key){
        case 'zGain':case 'zLoss':{
          const dir=plus?1:-1,mid=a+dir*tens(b);
          n=a+dir*b;tags=['Start '+a,(plus?'Added ':'Used ')+b];
          sums=[plus?'Add':'Subtract',a+' '+signed(dir*tens(b))+' = '+mid,mid+' '+signed(dir*(b%10))+' = '+n];
          break;
        }
        case 'zStart':case 'zStartLoss':{
          const loss=key==='zStartLoss';n=loss?b+a:b-a;
          tags=[(loss?'Gave away ':'Gained ')+a,'Now '+b];sums=[b,(loss?'+':'−')+a,b+(loss?' + ':' − ')+a+' = '+n];break;
        }
        case 'zTwice':
          n=a*b-c;tags=[a+' packs',b+' each','Used '+c];sums=[b+' each',a+' × '+b+' = '+a*b,a*b+' − '+c+' = '+n];break;
        case 'zSpread':
          n=total/c;tags=[a+' red',b+' blue',c+' bags'];sums=[a+' and '+b,a+' + '+b+' = '+total,total+' ÷ '+c+' = '+n];break;
        case 'zMore':
          n=a+total;tags=['Small '+a,'Large · '+b+' extra'];sums=[a,a+' + '+b+' = '+total,a+' + '+total+' = '+n];break;
        case 'zTwo':
          n=total-c;tags=['Start '+a,'Get '+b,'Sell '+c];sums=[a,a+' + '+b+' = '+total,total+' − '+c+' = '+n];break;
        case 'zBalance':
          n=total-c;tags=[a+' + '+b,'=','? + '+c];sums=['Equal totals',total,total+' − '+c+' = '+n];break;
        case 'zUndo':
          n=c+b-a;tags=['Pick '+a,'Give '+b,'Now '+c];sums=[c+' + '+b,c+b,c+b+' − '+a+' = '+n];break;
      }
      // Part-whole diagrams retain the unknown until the last step.
      function bar(whole,left,right,first,second){
        const cell=(v,w)=>'<span style="flex:'+w+' 1 0" class="'+(v==='?'?'zt-unknown':'')+'">'+v+'</span>';
        return div('model','<strong>'+whole+'</strong><div>'+cell(left,first)+cell(right,second)+'</div>');
      }
      function picture(s){
        const info=row(...tags.map((v,i)=>card(v,s===i+1)));
        const unknown=s===3?n:'?';
        switch(key){
          case 'zGain':return info+bar(unknown,a,b,a,b);
          case 'zLoss':return info+bar(a,b,unknown,b,n);
          case 'zStart':return info+bar(b,unknown,a,n,a);
          case 'zStartLoss':return info+bar(unknown,b,a,b,a);
          case 'zMore':return info+bar(s>=2?total:'Large box',a,b,a,b);
          case 'zTwice':return info+bar(s>=2?a*b:'All pencils',c,unknown,c,n);
          case 'zSpread':return info+bar(s>=2?total:'All beads',a,b,a,b);
          case 'zBalance':return info+bar(s>=2?total:'Equal totals',unknown,c,n,c);
          case 'zUndo':return info+label((s===3?n:'?')+' ← '+(s>=1?b+c:'?')+' ← '+c);
          default:return info+steps([a,total,n],s===3?2:s===2?1:0);
        }
      }
      return task(n,sums,picture,{errors:[n-10,n+10]});
    }
    throw Error('Unknown Year 2 method '+key);
  }
  function startingCheck(){
    const rng=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    return [[0,[13,12]],[1,[29,4]]].map(([g,data])=>{
      const unit=window.mathsPath('2')[1];
      return {q:make(1,unit.methods[g],g,rng,false,data),url:unit.href+'&example='+(g+1)};
    });
  }
  function mount(figure,q,step,mode){
    if(mode==='test'||mode==='check'||!q.activity)return;
    const {frames,label}=q.activity;
    let pos=Math.max(0,frames.indexOf(q.frames[step]));
    const host=document.createElement('div');
    host.className='zt-stage';
    host.append(...figure.childNodes);
    const button=document.createElement('button');
    button.className='zt-action';
    button.type='button';
    const update=()=>button.textContent=pos===frames.length-1?'Start again':label;
    button.onclick=()=>{
      pos=(pos+1)%frames.length;
      host.innerHTML=frames[pos];
      update();
    };
    update();
    figure.append(host,button);
  }
  window.YearTwo={make,startingCheck,mount};
})();
