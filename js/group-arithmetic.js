// Work with the operands chosen by the lesson generator, including in test review.
// A frame is a single change to the picture. One or more clips explain that change.
(() => {
  const fmt=n=>n.toLocaleString('en-AU');
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const box=(name,body)=>'<div class="ga-'+name+'">'+body+'</div>';
  const times=(a,b)=>fmt(a)+' × '+fmt(b);
  const over=(a,b)=>fmt(a)+' ÷ '+fmt(b);
  const calc=(a,op,b)=>fmt(a)+' '+op+' '+fmt(b)+' = '+fmt(
    op==='×'?a*b:op==='÷'?a/b:op==='+'?a+b:a-b);
  const product=(a,b)=>calc(a,'×',b);
  const quotient=(a,b)=>calc(a,'÷',b);
  const sum=(a,b)=>calc(a,'+',b);
  const diff=(a,b)=>calc(a,'−',b);
  const number=n=>{
    const group=k=>[k-k%100,k%100].filter(Boolean);
    const high=Math.floor(n/1000)%1000;
    return n?[...(n>=1e6?[1e6]:[]),...group(high),...(high?[1000]:[]),...group(n%1000)].map(String):['0'];
  };
  // Use whole spoken facts where possible. Larger quantities are read in groups.
  const fact=(a,b)=>a<=12&&b>=1&&b<=12?[a+'x'+b]:
    b<=12&&a>=1&&a<=12?[b+'x'+a]:[a,'times',b,'equals',a*b];
  const divide=(a,b)=>a>0&&b>=2&&b<=12&&a/b<=12?[a+'/'+b]:[a,'by',b,'equals',a/b];
  const plus=(a,b)=>a<10&&b<10?['@'+a+'+'+b]:[a,'plus',b,'equals',a+b];
  const minus=(a,b)=>[a,'minus',b,'equals',a-b];
  const pieces=(items,active=-1)=>box('pieces',items.map((n,i)=>
    '<b class="'+(active===i?'ga-hot':'')+'">'+n+'</b>').join(''));
  function strip(values,labels,active=-1){
    return '<div class="ga-strip">'+values.map((n,i)=>
      '<b style="--size:'+n+'" class="'+(active===i?'ga-hot':'')+'">'+labels[i]+'</b>').join('')+'</div>';
  }
  const titleFor=q=>q.key==='splitDivide'&&q.grouping.b>=10?'Divide by place':
    q.key==='vBlocks'?'Multiply in columns':q.title;
  function create(q){
    const {a,b,c=0,d,total,icon}=q.grouping;
    const {key}=q;
    const speech=[[],[],[]],lines=[[],[],[]],frames=[];
    let stage=1,heading='',result;
    function row(s,formula){
      stage=s;
      lines[s-1].push(formula);
    }
    function show(picture,formula,...words){
      const frame=frames.push({stage,picture,formula})-1;
      const keys=words.flat(Infinity).flatMap(w=>typeof w==='number'?number(w):
        w.startsWith('@')?[w.slice(1)]:['ga:'+w]);
      for(const audioKey of keys)speech[stage-1].push({stage,frame,line:lines[stage-1].length-1,audioKey});
    }
    function finish(value,picture,formula,...words){
      result=value;
      row(3,formula);
      show(picture,formula,...(words.length?words:['answer',value]));
    }
    const counter=icon?'<img src="assets/k-maths/art/'+icon+'.webp" alt="">':'';
    const dots=(n,lit=-1)=>repeat(n,j=>'<i class="'+(j===lit?'ga-new':'')+'">'+counter+'</i>');
    const mat=(n,hot=false,lit=-1)=>'<div class="ga-mat'+(hot?' ga-hot':'')+'">'+dots(n,lit)+'</div>';
    const loose=n=>n?box('loose',dots(n)):'';
    const countList=(n,size)=>Array.from({length:n},(_,i)=>(i+1)*size);
    const stops=xs=>xs.length<=5?xs.join(' · '):xs.slice(0,2).join(' · ')+' … '+xs.at(-1);
    function array(r,w,cut=r,lit=-1,reverse=false){
      return '<div class="ga-array" style="--cols:'+w+';--rows:'+r+'">'+repeat(r*w,i=>{
        const side=Number(Math.floor(i/w)>=cut);
        return '<i style="--delay:'+Math.min(500,Math.floor(i/w)*65)+'ms" class="'+
          (side?reverse?'ga-out':'ga-gold':'')+(lit>=0&&lit!==side?' ga-faint':'')+'"></i>';
      })+'</div>';
    }

    function countGroups(){
      const missing=key==='yMissingGroups'||key==='zMissingRows';
      const kindergarten=key==='kRows',extra=key==='zExtraRow'?c:0;
      const rows=missing?a/b:a,n=rows*b;
      heading=missing?over(n,b)+' = ?':kindergarten?'':times(rows,b)+(extra?' + '+extra:'')+' = ?';
      const picture=(k,all=false)=>box('mats',repeat(all?rows:k,i=>mat(b,i===k-1)))+loose(extra);
      const start=kindergarten?Array(rows).fill(b).join(' + '):times(rows,b);
      row(1,missing?'? × '+b+' = '+n:start);
      if(missing)show(loose(n),n+' ÷ '+b,'missingrows','row'+b);
      else show(picture(1,true),start,kindergarten?['plates','countplates']:
        icon||extra?['group'+rows,'each'+b]:['rows'+rows,'row'+b]);
      row(2,stops(countList(rows,b)));
      for(let k=1;k<=rows;k++){
        const view=picture(k)+(missing?loose(n-k*b):'');
        show(view,k===1?String(b):sum((k-1)*b,b),...(k===1?['count'+b]:[]),k*b);
      }
      const view=picture(rows);
      if(missing)finish(rows,view,quotient(n,b),'howmany',rows,'check',fact(rows,b));
      else if(extra){
        row(2,product(rows,b));show(view,product(rows,b),fact(rows,b));
        finish(n+extra,view,sum(n,extra),'extras',plus(n,extra));
      }else if(kindergarten){
        finish(n,view,Array(rows).fill(b).join(' + ')+' = '+n,'countall','total',n);
      }else finish(n,view,product(rows,b),fact(rows,b));
    }

    function sharing(){
      const each=Math.floor(a/b),spare=a%b;
      const left=key==='kLeft'||key==='yRemainder',early=key[0]==='k';
      const deal=k=>loose(a-k*b)+box('mats',repeat(b,()=>mat(k,false,k-1)));
      heading=early?'':over(a,b);
      row(1,early?String(a):heading);
      show(deal(0),heading,'start',a,key==='yHalf'?'half':'group'+b);
      row(2,early?Array(b).fill(each).join(' + ')+' = '+(a-spare):product(each,b));
      for(let k=1;k<=each;k++){
        show(deal(k),Array(b).fill(k).join(' + ')+' = '+k*b,
          ...(k===1?['share','deal']:[]),k);
      }
      if(left){
        show(deal(each),early?lines[1][0]:product(each,b),'each'+each,'grouped',each*b);
        finish(spare,deal(each),diff(a,a-spare),spare?'left'+spare:'leftzero');
      }else if(early)finish(each,deal(each),Array(b).fill(each).join(' · '),'same','each'+each);
      else finish(each,deal(each),quotient(a,b),'each'+each,divide(a,b));
    }

    function packGroups(){
      const n=Math.floor(a/b),r=a%b;
      const inverse=['tDivide','zInverse','divide'].includes(key);
      const packAll=['tCarry','tPencils','zBoxes'].includes(key);
      const leftover=['tLeft','zLeft'].includes(key);
      const draw=(k,packed=false)=>box('mats',repeat(k,i=>mat(b,i===k-1&&!packed))+
        (packed?mat(r,true):''))+(packed?'':loose(a-k*b));
      heading=over(a,b);
      row(1,b+' × ? '+(r?'≤':'=')+' '+a);
      show(inverse?array(n,b):draw(0),heading,'start',a,inverse?'missing':'pack','fit'+b);
      if(!inverse){
        for(let k=1;k<=n;k++)show(draw(k),product(k,b),...(k===1?['count'+b]:[]),k*b);
      }
      const view=inverse?array(n,b):draw(n);
      row(2,product(n,b));show(view,product(n,b),fact(n,b));
      if(r){
        row(2,diff(a,n*b));
        show(view,diff(a,n*b),'remain',minus(a,n*b),'another');
      }
      if(packAll)finish(n+1,draw(n,true),sum(n,1),'extraBox',plus(n,1));
      else if(leftover)finish(r,view,r+' < '+b,'left'+r,'small');
      else if(r)finish(n,view,over(a,b)+' = '+n+' r '+r,'only','full',n);
      else finish(n,view,quotient(a,b),divide(a,b));
    }

    function splitRows(){
      const twice=key==='zFour',nine=key==='tNine',half=key==='tRows';
      const r=twice?b:a,w=twice?a:b,cut=nine?10:half||twice?r/2:5;
      const other=Math.abs(r-cut),x=cut*w,y=other*w;
      const draw=lit=>array(Math.max(r,cut),w,nine?r:cut,lit,nine);
      heading=times(a,b);
      const split=r+' = '+cut+(nine?' − ':' + ')+other;
      row(1,split);show(draw(-1),split,nine?'ten':twice?'twice':half?'double':'five',r,'equals',cut,nine?'minus':'plus',other);
      row(2,product(cut,w));show(nine?array(10,w):draw(0),product(cut,w),fact(cut,w));
      if(other!==cut){
        row(2,product(other,w));show(draw(1),product(other,w),...(nine?['nine']:[]),fact(other,w));
      }
      finish(a*b,draw(-1),nine?diff(x,y):sum(x,y),nine?'diff':'sum',nine?minus(x,y):plus(x,y));
    }

    function splitProduct(){
      const near=key==='rTimes',first=['rSplit','tProduct','vProduct'].includes(key);
      const full=first?a:b,factor=first?b:a;
      const parts=key==='tProduct'?Array.from(String(a),(n,i)=>+n*10**(String(a).length-1-i)).filter(Boolean):
        [near?10:full-full%10,near?full-10:full%10];
      if(parts.length===1)parts.splice(0,1,full/2,full/2);
      const vals=parts.map(v=>Math.abs(v)*factor),take=parts.at(-1)<0;
      const draw=(k,n)=>strip(parts.map(Math.abs),parts.map((v,i)=>(v<0?'− ':'')+times(Math.abs(v),factor)+
        (i<n?'<small>'+fmt(vals[i])+'</small>':'')),k);
      heading=times(a,b);
      const split=fmt(full)+' = '+parts.map(Math.abs).map(fmt).join(take?' − ':' + ');
      row(1,split);
      show(draw(-1,0),split,near?'splitten':'big',full,'equals',parts.flatMap((v,i)=>i?[v<0?'minus':'plus',Math.abs(v)]:[v]));
      parts.forEach((v,i)=>{
        const eq=product(Math.abs(v),factor);
        row(2,eq);show(draw(i,i+1),eq,...(i?[]:['eachpart']),fact(Math.abs(v),factor));
      });
      finish(a*b,draw(-1,parts.length),vals.map(fmt).join(take?' − ':' + ')+' = '+fmt(a*b),
        take?'diff':'sum',vals.flatMap((v,i)=>i?[take?'minus':'plus',v]:[v]),'equals',a*b);
    }

    function jumps(){
      const n=a*b,draw=k=>pieces([n-3*b,n-2*b,n-b,k===3?n:'?'],k);
      row(1,diff(n-2*b,n-3*b));show(draw(1),diff(n-2*b,n-3*b),'skip',minus(n-2*b,n-3*b));
      row(2,sum(n-2*b,b));show(draw(2),sum(n-2*b,b),'jumps',plus(n-2*b,b));
      finish(n,draw(3),sum(n-b,b),plus(n-b,b));
    }
    function turn(){
      row(1,times(a,b));show(array(a,b),times(a,b),'rows'+a,'row'+b);
      row(2,times(b,a));show(box('turn',array(b,a)),times(b,a),'turn','rows'+b,'row'+a);
      finish(a*b,array(b,a),product(b,a),fact(b,a));
    }
    function splitShare(){
      const n=a/b,base=n>=100?100:10;
      let p=key==='rDivide'?(n-n%base)*b:c;
      if(p===a)p=b*Math.floor(n/2);
      const parts=[p,a-p];
      const draw=k=>strip(parts,parts.map((v,i)=>fmt(v)+(k>=i?'<small>÷ '+b+' = '+fmt(v/b)+'</small>':'')),k);
      heading=over(a,b);
      row(1,sum(p,a-p));show(draw(-1),sum(p,a-p),'shareparts',plus(p,a-p));
      parts.forEach((v,i)=>{
        row(2,quotient(v,b));show(draw(i),quotient(v,b),divide(v,b));
      });
      row(3,sum(p/b,n-p/b));show(draw(2),sum(p/b,n-p/b),'combine',plus(p/b,n-p/b));
      finish(n,draw(2),quotient(a,b),'check',fact(n,b),'answer',n);
    }
    function estimate(){
      const mult=key==='vEstimate',x=Math.round(a/(mult?1000:100))*(mult?1000:100);
      const y=mult?Math.round(b/10)*10:b;
      const approx=(v,w)=>fmt(v)+' ≈ '+fmt(w);
      heading=mult?times(a,b):over(a,b);
      row(1,approx(a,x));show(pieces([fmt(a),'→',fmt(x)],2),approx(a,x),mult?'roundbig':'round',a,'rounded',x);
      if(mult){
        row(2,approx(b,y));show(pieces([b,'→',y],2),approx(b,y),'roundsmall',b,'rounded',y);
        finish(x*y,pieces([fmt(x),'×',y]),product(x,y),fact(x,y),'estimate');
      }else{
        row(2,over(x,b));show(pieces([x,'÷',b]),over(x,b),'divide',x,'by',b);
        finish(x/b,pieces([x,'÷',b]),quotient(x,b),divide(x,b),'estimate');
      }
    }
    function double(){
      heading=times(a,b);
      for(let i=1;i<3;i++){
        const x=a/2**i,y=b*2**i;
        row(i,times(x,y));show(pieces([x*2+' ÷ 2',y/2+' × 2']),times(x,y),
          i===1?'twogroups':'repeat',divide(x*2,2),fact(y/2,2));
      }
      finish(a*b,pieces([a/4,'×',100]),product(a,b),fact(a/4,100),'answer',a*b);
    }
    function near(){
      const e=c-a;
      heading=times(a,b);
      row(1,diff(c,a));show(strip([a,e],[fmt(a),e],1),diff(c,a),'near','howfar',minus(c,a));
      row(2,product(c,b));show(strip([a,e],[times(a,b),times(e,b)]),product(c,b),fact(c,b));
      row(2,product(e,b));show(strip([a,e],[times(a,b),times(e,b)],1),product(e,b),'over',fact(e,b));
      finish(a*b,strip([a,e],[fmt(a*b),'<s>'+fmt(e*b)+'</s>'],0),diff(c*b,e*b),'diff',minus(c*b,e*b));
    }
    function adjust(){
      const n=Math.floor(a/b),extra=c*b-a,drop=c-n;
      heading=over(a,b);
      row(1,product(c,b));show(pieces([fmt(a),'<',fmt(c*b)],2),product(c,b),'try',fact(c,b));
      row(2,diff(c*b,a));show(strip([a,extra],[fmt(a),fmt(extra)],1),diff(c*b,a),'overshoot',minus(c*b,a));
      if(a%b){
        row(2,(drop-1)+' × '+b+' < '+extra+' < '+drop+' × '+b);
        show(pieces([(drop-1)*b,'<',extra,'<',drop*b],2),product(drop-1,b),'remove',fact(drop-1,b),'removeup',fact(drop,b));
      }else{
        row(2,quotient(extra,b));show(pieces([extra,'÷',b]),quotient(extra,b),'remove',divide(extra,b));
      }
      const view=strip([n,drop],[n+' × '+b,'<s>'+drop+' × '+b+'</s>'],0);
      row(3,diff(c,drop));show(view,diff(c,drop),minus(c,drop));
      if(a%b){
        show(view,product(n,b),'check',fact(n,b));
        finish(a%b,strip([n*b,a%b],[fmt(n*b),a%b],1),diff(a,n*b),'remain',minus(a,n*b),'small');
      }else finish(n,view,quotient(a,b),'check',fact(n,b),'answer',n);
    }
    function offers(){
      const x=a*b,y=c*d,z=Math.max(x,y);
      const options=k=>pieces(['A · '+fmt(x),k===0?'B · ?':'B · '+fmt(y)],k);
      heading=fmt(total);
      row(1,'A · '+product(a,b));show(options(0),product(a,b),'need',total,'a',fact(a,b));
      row(2,'B · '+product(c,d));show(options(1),product(c,d),'b',fact(c,d));
      row(3,fmt(Math.min(x,y))+' < '+fmt(total)+' < '+fmt(z));
      show(options(x>y?0:1),lines[2][0],x>y?'fitsA':'fitsB');
      finish(z-total,strip([total,z-total],[fmt(total),z-total],1),diff(z,total),'spaces',minus(z,total));
    }

    // Right-align each line on its units column. During division the right
    // edge follows the last digit brought down, leaving later digits blank.
    const cells=(width,value,end=width-1,focus=-1,style='')=>{
      const text=String(value);
      return '<div class="ga-line '+style+'">'+repeat(width,i=>{
        const digit=text[text.length-1-end+i]||'';
        return '<b class="'+(focus===i?'ga-hot':'')+'">'+digit+'</b>';
      })+'</div>';
    };
    function multiplyWritten(){
      const top=String(a),bottom=String(b),width=String(a*b).length+1;
      const end=width-1,multi=b>=10;
      const products=[];
      let answer='',carry=0;
      heading=times(a,b);
      function draw(j=-1,i=-1,moved=false){
        const adding=j===2,place=adding?end-i:end-i-j;
        // The carry belongs above the next top digit, even on the shifted tens row.
        const marker=carry?cells(width,carry,end-i,end-i,'ga-carry'+(moved?' ga-slide':'')):j===-1?'':cells(width,'',end,-1,'ga-carry');
        return box('digits',(!adding?marker:'')+
          cells(width,a,end,i>=0&&!adding?end-i:-1)+
          cells(width,'×'+b,end,j>=0&&!adding?end-j:-1,'ga-rule')+
          (adding?marker:'')+
          products.map((v,k)=>cells(width,v,end,adding?end-i:k===j?place:-1,
            k===1?'ga-add':'')).join('')+
          (answer?cells(width,answer,end,adding?end-i:-1,'ga-result'):''));
      }
      for(let j=0;j<bottom.length;j++){
        const m=Number(bottom.at(-1-j));
        products[j]=j?'0':'';
        row(1+j,multi?product(a,m*10**j):product(a%10,m));
        show(draw(j),times(a,m*10**j),j?['tens','shift']:['ones','top'],'by'+m);
        for(let i=0;i<top.length;i++){
          const x=Number(top.at(-1-i)),raw=x*m,v=raw+carry;
          if(!multi&&i)row(2,product(x,m)+(carry?' → '+fmt(v):''));
          show(draw(j,i),product(x,m),fact(x,m));
          if(carry)show(draw(j,i),sum(raw,carry),'extra'+carry,plus(raw,carry));
          const out=Math.floor(v/10);
          if(out)show(draw(j,i),v+' = '+out*10+' + '+v%10,'digitpair',out*10,'plus',v%10);
          products[j]=v%10+products[j];
          carry=0;
          show(draw(j,i),out?v+' = '+out*10+' + '+v%10:String(v),'digit'+v%10);
          if(out){
            carry=out;
            show(draw(j,i+1,true),'← '+out,'move'+out);
            if(i===top.length-1){
              products[j]=out+products[j];carry=0;
              show(draw(j),fmt(Number(products[j])),'writeLast');
            }
          }
        }
        products[j]=String(Number(products[j]));
        if(multi)show(draw(j),product(a,m*10**j),j?'second':'first',Number(products[j]));
      }
      if(multi){
        row(3,sum(...products.map(Number)));
        for(let i=0;i<end;i++){
          const [x,y]=products.map(p=>Number(p.at(-1-i)||0)),v=x+y+carry;
          if(!x&&!y&&carry&&products.every(p=>p.length<=i)){
            answer=carry+answer;carry=0;
            show(draw(2,i),answer,'writeLast');break;
          }
          show(draw(2,i),sum(x,y),...(i===0?['addrows']:[]),plus(x,y));
          if(carry)show(draw(2,i),sum(x+y,carry),'extra1',plus(x+y,carry));
          answer=v%10+answer;
          carry=Math.floor(v/10);
          if(carry){
            carry=0;
            show(draw(2,i),v+' = 10 + '+v%10,'digit'+v%10);
            carry=1;
            show(draw(2,i+1,true),'← 1','move1');
          }else show(draw(2,i),String(v),'digit'+v);
        }
      }
      finish(Number(answer||products[0]),draw(),product(a,b),'finish',a*b);
    }

    function divideWritten(){
      const digits=String(a),width=digits.length,end=width-1;
      const remainderOnly=['rRem','remain'].includes(key),roundUp=['pack','rBus'].includes(key);
      let top='',used='',remainder=0,topEnd=-1;
      heading=over(a,b);
      function draw(pos,focus='',down=false){
        const highlight=place=>focus===place?pos:-1;
        return box('division','<div class="ga-divisor">'+b+'</div>'+box('digits',
          cells(width,top,topEnd,highlight('top'),'ga-result')+
          cells(width,digits,end,highlight('start'),'ga-dividend')+
          used+(down?cells(width,remainder*10+Number(digits[pos]),pos,pos,'ga-down'):
            focus==='rest'?cells(width,remainder,pos,pos,'ga-rest'):'')));
      }
      for(let i=0;i<width;i++){
        const n=remainder*10+Number(digits[i]);
        if(!top&&n<b){
          if(!i)row(1,over(a,b));
          show(draw(i,'start'),n+' < '+b,...(!i?['startleft']:[]),'look',n,'firstsmall');
          remainder=n;
          continue;
        }
        const digit=Math.floor(n/b),taken=digit*b,left=n-taken;
        const eq=over(n,b)+' = '+digit+(left?' r '+left:'');
        const first=!top;
        row(Math.min(3,top.length+1),eq);
        if(first)show(draw(i,'start'),over(n,b),i?'newnumber':'long',n);
        else{
          show(draw(i,'',true),over(n,b),'down'+digits[i],'newnumber',n);
          used+=cells(width,n,i);
        }
        if(digit){
          show(draw(i,'start'),times(digit,b)+' ≤ '+n,'fits',digit,fact(digit,b));
          if(left)show(draw(i),times(digit+1,b)+' > '+n,'match',fact(digit+1,b),'toolarge');
        }
        top+=digit;topEnd=i;
        show(draw(i,'top'),over(n,b)+' → '+digit,digit?'take'+digit:'zeroQ');
        used+=cells(width,taken,i,-1,'ga-sub');
        show(draw(i),product(digit,b),'back',fact(digit,b));
        remainder=left;
        show(draw(i,'rest'),diff(n,taken),'subtractnow',minus(n,taken));
        if(i===end)used+=cells(width,left,i,-1,'ga-rest');
      }
      const n=Number(top),view=draw(end,'top');
      const eq=heading+' = '+fmt(n)+(remainder?' r '+remainder:'');
      if(top.length<3)row(3,eq);
      show(view,eq,'quotient',n,...(remainder?['remainder',remainder,'small']:['none']));
      const check=times(n,b)+(remainder?' + '+remainder:'')+' = '+fmt(a);
      show(view,check,remainder?'checkrem':'check',fact(n,b),...(remainder?[plus(n*b,remainder)]:[]));
      if(remainderOnly)finish(remainder,strip([a-remainder,remainder],[fmt(a-remainder),remainder],1),
        diff(a,a-remainder),'remain',minus(a,a-remainder));
      else if(roundUp)finish(n+1,strip([n,1],[times(n,b),'+'+remainder],1),
        sum(n,1),key==='rBus'?'extraSeat':'extraBox',plus(n,1));
      else finish(n,view,eq);
    }

    switch(key){
      case 'kRows':case 'yRows':case 'yPackets':case 'yMissingGroups':
      case 'zArray':case 'zMissingRows':case 'zExtraRow':countGroups();break;
      case 'kShare':case 'kLeft':case 'yShare':case 'yHalf':
      case 'yRemainder':case 'zShare':sharing();break;
      case 'zPack':case 'zInverse':case 'zLeft':case 'zBoxes':case 'tDivide':
      case 'tLeft':case 'tFull':case 'tCarry':case 'tPencils':case 'divide':packGroups();break;
      case 'zFour':case 'zSplitTimes':case 'tRows':case 'tFive':case 'tNine':case 'times':splitRows();break;
      case 'tProduct':case 'rTimes':case 'rSplit':case 'rSeat':case 'vProduct':splitProduct();break;
      case 'ySkip':jumps();break;
      case 'zRotate':turn();break;
      case 'tShare':case 'rDivide':splitShare();break;
      case 'rEstimate':case 'vEstimate':estimate();break;
      case 'vDouble':double();break;
      case 'vNear':near();break;
      case 'rAdjust':case 'rLeft':adjust();break;
      case 'offer':offers();break;
      case 'rProduct':case 'vBlocks':case 'mult':multiplyWritten();break;
      case 'splitDivide':if(b<10)splitShare();else divideWritten();break;
      case 'rLong':case 'rRem':case 'rBus':case 'remain':case 'pack':divideWritten();break;
      default:return null;
    }
    function render(step,cue){
      if(!step)return q.visual;
      const f=cue?.frame!==undefined?frames[cue.frame]:frames.findLast(v=>v.stage===step);
      return box('board',(heading&&!f.formula.startsWith(heading)?box('heading',heading):'')+
        f.picture+box('formula',f.formula));
    }
    const steps=lines.map(group=>group.map(s=>'<span>'+s+'</span>').join(''));
    const title=titleFor(q);
    // While a line is being worked, keep its result covered until the last frame.
    function partial(cue){
      const list=speech[cue.stage-1];
      const pending=list.some(c=>c.line===cue.line&&c.frame>cue.frame);
      const line=lines[cue.stage-1][cue.line];
      return pending&&line.includes(' = ')?line.split(' = ')[0]+' = ?':line;
    }
    return {render,steps,speech,result,title,partial};
  }
  window.GroupArithmetic={create,titleFor};
})();
