// Years 3–6. Each column follows the original topic URL. Operations branch
// by name, so a child never changes operation between a model and a retry.
(() => {
  const routes={
    3:['place compare place round compare','','','fraction equivalent fraction equivalent fraction','units perimeter area units area','time money time money time','turn grid turn grid turn','graph chance graph chance graph'],
    4:['place compare round place round','','decimal equivalent fraction fracSum decimal','area units perimeter area units','turn grid angle grid angle','money time cost time money','graph chance graph chance graph','story cost story cost story'],
    5:['place compare round compare round','','equivalent decimal fracSum fraction fracSum','percent decimal percent fraction percent','perimeter area volume units volume','angle grid turn angle grid','graph chance graph mean chance','cost story scale cost story'],
    6:['place compare round place compare','decimal percent equivalent fracSum percent','','pattern unknown pattern unknown unknown','units volume scale area volume','grid angle turn grid angle','mean chance graph mean chance','scale cost story scale cost']
  };
  const operations={
    add:'add addNear add addNear add',
    subtract:'subtract subNear subtract subNear subtract',
    multiply:'times product times product product',
    divide:'divide splitDivide divide splitDivide splitDivide'
  };
  const placeNames=['ones','tens','hundreds','thousands','ten-thousands','hundred-thousands','millions'];
  const fmt=n=>n.toLocaleString('en-AU',{maximumFractionDigits:4});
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
  function build(y,key,n){
    const [title,focus,...instructions]=window.MathsMethods[key];
    const level=y-3;
    const pick=items=>items[n%items.length];
    const a=2+n%7,b=3+(n*3+level)%8;
    const big=10**(y-2),base=big*2+n*(level+2)+7;
    const pretty=x=>typeof x==='number'?fmt(x):String(x);
    // A worked view and an unseen question always derive from the same values.
    function item(prompt,answer,working,figure,options,solved=figure){
      const choices=options||[answer,answer+1,answer===0?answer+2:answer-1];
      const strings=[...new Set(choices.map(pretty))];
      if(strings.length<3)throw Error('Ambiguous choices for '+key);
      return {key,n,title,prompt,focus,answer:pretty(answer),choices:strings,visual:figure,solved,
        steps:instructions.map((label,i)=>({label,sum:working[i]}))};
    }
    if(key==='place'){
      const number=10**y+3456+n*173;
      const digits=y===6?(22+n*3+(111+n*13)/1000).toFixed(3):String(number);
      const power=y===6?-(1+n%3):1+n%(y-1);
      const k=y===6?digits.indexOf('.')-power:digits.length-1-power;
      const d=+digits[k],unit=10**power,value=d*unit;
      const label=power<0?['tenths','hundredths','thousandths'][-power-1]:placeNames[power];
      return item('What is the value of the highlighted '+d+'?',value,[d+' in the '+label,'1 '+label.slice(0,-1)+' = '+fmt(unit),d+' × '+fmt(unit)+' = '+fmt(value)],tiles([...digits],k),d?[value,value/10,value*10]:[0,unit,unit*10]);
    }
    if(key==='compare'){
      const x=y===6?(20351+n*37)/1000:10**y+2314+n*517;
      const delta=y===6?pick([.001,.01,.1]):pick([1,10,100]);
      const lo=fmt(x),hi=fmt(x+delta);
      const diff=[...lo].findIndex((c,i)=>c!==hi[i]);
      return item('Which number is greater?',hi,[lo+' and '+hi,lo[diff]+' < '+hi[diff],hi+' > '+lo],tiles(n%2?[lo,hi]:[hi,lo]),[lo,hi,'Equal']);
    }
    if(key==='round'){
      const step=10**(y-2),low=step*(12+n),high=low+step;
      const x=low+step*pick([.3,.8,.5,.1,.6]);
      const result=x>=low+step/2?high:low;
      const line=svg(480,90,'Between '+low+' and '+high,`<path d="M46 52H434M46 42V62M434 42V62M240 42V62" stroke="#064f50" stroke-width="4"/><circle cx="${46+388*(x-low)/step}" cy="52" r="8" fill="#bd5800"/><text x="50" y="84">${fmt(low)}</text><text x="430" y="84">${fmt(high)}</text><text x="${46+388*(x-low)/step}" y="26">${fmt(x)}</text>`);
      return item('Round '+fmt(x)+' to the nearest '+fmt(step)+'.',result,[fmt(low)+' to '+fmt(high),'Halfway at '+fmt(low+step/2),fmt(x)+' ≈ '+fmt(result)],line,[low,high,x]);
    }
    if(['add','subtract','addNear','subNear'].includes(key)){
      const sign=key.startsWith('add')?1:-1,op=sign>0?'+':'−',near=key.endsWith('Near');
      const x=base+100*(1+level)+17*n, z=10*(a+1+level*level*5)+(near?9-n%2:3+n%6);
      const part=z-z%10+(near?10:0),rest=z-part,mid=x+sign*part,r=x+sign*z;
      return item('Calculate '+fmt(x)+' '+op+' '+z+'.',r,[z+' = '+part+(near?' − ':' + ')+Math.abs(rest),fmt(x)+' '+op+' '+part+' = '+fmt(mid),fmt(mid)+(sign*rest>0?' + ':' − ')+Math.abs(rest)+' = '+fmt(r)],tiles([fmt(x),op,z],2),[r,r+10,r-1],tiles([fmt(x),op,part,sign*rest>0?'+':'−',Math.abs(rest)],4));
    }
    if(key==='times'||key==='product'){
      const dots=key==='times',x=dots?3+level+(n%6):a+level*2,z=dots?6+level+(n%5):12+level*10+n;
      const m=dots?5:z-z%10;
      return item('What is '+x+' × '+z+'?',x*z,[z+' = '+m+' + '+(z-m),x+' × '+m+' = '+x*m+' and '+x+' × '+(z-m)+' = '+x*(z-m),x*m+' + '+x*(z-m)+' = '+x*z],dots?blocks(x,z,m):tiles([z,'×',x],2),[x*z,x*z+x,x*z-1],dots?blocks(x,z,m):tiles([m,'+',z-m],2));
    }
    if(key==='divide'||key==='splitDivide'){
      const easy=key==='divide',d=3+(n+level)%8,x=easy?2+n%9:11+n+10*level,total=d*x;
      const m=d*(x-x%10);
      return item('Share '+total+' equally among '+d+' groups. How many in each?',x,easy?[total+' ÷ '+d,d+' × ? = '+total,d+' × '+x+' = '+total]:
        [total+' = '+m+' + '+(total-m),m+' ÷ '+d+' = '+(m/d)+' and '+(total-m)+' ÷ '+d+' = '+(x%10),m/d+' + '+x%10+' = '+x],tiles([total,'÷',d],2),null,easy?blocks(d,x):tiles([m,'+',total-m],2));
    }
    if(key==='fraction'||key==='percent'){
      const percent=key==='percent',d=pick(percent?[2,4,5,10,4]:[2,3,4,5,8]),c=1+n%(d-1),size=a+level*3+n,total=size*d;
      const fraction=percent?100*c/d+'%':c+'/'+d;
      return item('What is '+fraction+' of '+total+'?',c*size,[d+' equal groups',total+' ÷ '+d+' = '+size,c+' × '+size+' = '+c*size],strip(d,c),[size*c,size*c+size,size*c-1]);
    }
    if(key==='equivalent'){
      const d=3+level+n%6,c=1+Math.floor(n/6)%(d-1),k=2+Math.floor(n/12)%3;
      return item(c+'/'+d+' = ?/'+(d*k)+'. Find the missing numerator.',c*k,[c+' out of '+d,d+' × '+k+' = '+d*k,c+' × '+k+' = '+c*k],strip(d,c)+strip(d*k,0),null,strip(d,c)+strip(d*k,c*k));
    }
    if(key==='fracSum'){
      const d=5+level+(n%8),x=1+(n%3),z=1+(n%(d-x-1));
      return item('What is '+x+'/'+d+' + '+z+'/'+d+'?',(x+z)+'/'+d,['Pieces of size 1/'+d,x+' + '+z+' = '+(x+z),(x+z)+'/'+d],strip(d,x,z),[(x+z)+'/'+d,(x+z)+'/'+(2*d),(x+z-1)+'/'+d]);
    }
    if(key==='decimal'){
      const d=y===4&&n<7?10:100,x=d===10?n+1:3+n*2;
      return item('Write '+x+'/'+d+' as a decimal.',x/d,[d===10?'Tenths':'Hundredths',x+' ÷ '+d,x+'/'+d+' = '+x/d],d===10?strip(d,x):blocks(10,10,x,'hundred'),[x/d,x/d*10,x/d/10]);
    }
    if(key==='perimeter'||key==='area'||key==='volume'){
      const w=a+level+3,h=2+(n*2)%5,l=2+n%4;
      const edge=key==='perimeter',solid=key==='volume';
      const value=edge?2*(w+h):w*h*(solid?l:1);
      const figure=blocks(h,w,0,edge?'edge':'mat')+(solid?'<small>'+l+' identical layers</small>':'');
      return item('Find the '+key+' of a '+(solid?'box':'rectangle')+' measuring '+w+' cm × '+h+' cm'+(solid?' × '+l+' cm':'')+'.',value+(solid?' cm³':edge?' cm':' cm²'),
        edge?[w+' + '+h+' + '+w+' + '+h,w+' + '+h+' = '+(w+h),'2 × '+(w+h)+' = '+value+' cm']:
        solid?[w+' × '+h+' = '+w*h,l+' layers',w*h+' × '+l+' = '+value+' cm³']:[w+' squares',h+' rows',w+' × '+h+' = '+value+' cm²'],figure,[value,value+(edge?2:w),value-1].map(v=>v+(solid?' cm³':edge?' cm':' cm²')));
    }
    if(key==='units'){
      const [from,to,k]=pick([['m','cm',100],['kg','g',1000],['L','mL',1000],['km','m',1000]]);
      const x=1+n+level,z=b*3;
      return item('Convert '+x+' '+from+' '+z+' '+to+' to '+to+'.',x*k+z,['1 '+from+' = '+fmt(k)+' '+to,x+' × '+fmt(k)+' = '+fmt(x*k),fmt(x*k)+' + '+z+' = '+fmt(x*k+z)+' '+to],tiles([x+' '+from,z+' '+to],1),[x*k+z,x*k,x*k+z*10]);
    }
    if(key==='time'){
      const h=1+n%10,m=25+(n%6)*5,t=5*(1+(n*3)%7),x=60-m;
      const start=h+':'+m,end=(h+1)+':'+String(t).padStart(2,'0');
      return item('How many minutes from '+start+' to '+end+'?',x+t,['60 − '+m+' = '+x,(h+1)+':00 to '+end+' = '+t+' min',x+' + '+t+' = '+(x+t)+' min'],tiles([start,'→',end],2),null,tiles([start,(h+1)+':00',end],1));
    }
    if(key==='money'){
      const paid=1000*(1+level),price=100*(1+n%8)+5*(1+n%17),next=price+100-price%100;
      return item('Pay '+dollars(paid)+' for a book costing '+dollars(price)+'. How much change?',dollars(paid-price),[dollars(price)+' + '+(next-price)+'c = '+dollars(next),dollars(paid)+' − '+dollars(next)+' = '+dollars(paid-next),dollars(paid-next)+' + '+(next-price)+'c = '+dollars(paid-price)],tiles([dollars(paid),'−',dollars(price)],2),[paid-price,paid-price+10,paid-price+100].map(dollars));
    }
    if(key==='angle'||key==='turn'){
      const straight=key==='angle';
      const turns=[4,8,6,3,12,5,10].flatMap(d=>Array.from({length:d-1},(_,j)=>[d,j+1]));
      const [d,c]=turns[(n+3*level)%turns.length],x=straight?25+n*3:c*360/d;
      const result=straight?180-x:x;
      return item(straight?'Find the missing angle on the straight line.':'How many degrees is '+c+'/'+d+' of a full turn?',result+'°',straight?['360° ÷ 2 = 180°',x+'° + ? = 180°','180° − '+x+'° = '+result+'°']:['A full turn = 360°','360° ÷ '+d+' = '+360/d+'°',c+' × '+360/d+'° = '+x+'°'],dial(x,straight,straight?0:d),[result,result+15,result-15].map(v=>v+'°'));
    }
    if(key==='grid'){
      const x=n%5+1,z=1+Math.floor(n/5)%5,u=1+n%4,v=2+n%3;
      const pair=(m,k)=>'('+m+', '+k+')';
      return item('Move '+u+' right and '+v+' up. Where do you land?',pair(x+u,z+v),[pair(x,z),x+' + '+u+' = '+(x+u),pair(x+u,z+v)],grid(x,z,u,v,false),[pair(x+u,z+v),pair(x,z+v),pair(x+u,z)],grid(x,z,u,v,true));
    }
    if(key==='graph'){
      const unit=pick([[2,5,10],[5,10,20],[10,20,25],[20,25,50]][level]),small=1+n%4,tall=small+1+n%5;
      const chart=svg(300,212,'Bar A is '+tall+' spaces high, B is '+small+' spaces high. Scale '+unit,repeat(10,j=>`<text x="30" y="${185-19*j}">${j*unit}</text><path d="M52 ${180-19*j}H265" stroke="#95aaa5"/>`)+[tall,small].map((h,i)=>`<rect x="${79+100*i}" y="${180-h*19}" height="${h*19}" width="56" fill="${i?'#e29213':'#008674'}"/><text x="${107+100*i}" y="205">${i?'B':'A'}</text>`).join(''));
      return item('How many more votes did A get than B?',(tall-small)*unit,['1 space = '+unit+' votes','A = '+tall*unit+' and B = '+small*unit,tall*unit+' − '+small*unit+' = '+(tall-small)*unit],chart);
    }
    if(key==='chance'){
      const d=4+level+n%10,c=1+Math.floor(n/10)%(d-1);
      return item('A fair spinner has equal sections. What is the chance of green?',c+'/'+d,[d+' sections',c+' green',c+' out of '+d],dial(360*c/d,false,d),[c+'/'+d,c+'/'+(d+1),(c+1)+'/'+d]);
    }
    if(key==='mean'){
      const mid=n+level+4,values=[mid-3,mid+2,mid-1,mid+2];
      return item('What is the mean of these four scores?',mid,[values.join(' + ')+' = '+4*mid,'4 scores',4*mid+' ÷ 4 = '+mid],tiles(values));
    }
    if(key==='pattern'){
      const x=2*n+1,z=n%9+2;
      return item('The jump stays the same. What comes next?',x+3*z,[(x+z)+' − '+x+' = '+z,(x+2*z)+' − '+(x+z)+' = '+z,(x+2*z)+' + '+z+' = '+(x+3*z)],tiles([x,x+z,x+2*z,'?'],3));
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
      const x=b+level*6+n,k=a+1,left=k*x-b;
      return item(k+' boxes hold '+x+' pencils each. We give away '+b+' pencils. How many remain?',left,[k+' × '+x+' = '+k*x,b+' given away',k*x+' − '+b+' = '+left],tiles([k+' boxes',x+' each'],1));
    }
    if(key==='cost'){
      const price=n+2,cost=a*price,total=Math.ceil((cost+b)/10)*10;
      return item('You have $'+total+' and buy '+a+' books at $'+price+' each. How much is left?','$'+(total-cost),[a+' × $'+price+' = $'+cost,'$'+cost+' < $'+total,'$'+total+' − $'+cost+' = $'+(total-cost)],tiles(['$'+total,a+' books','$'+price],0),[total-cost,total-cost+2,total-cost-1].map(v=>'$'+v));
    }
    throw Error('Unknown method '+key);
  }
  window.MathsGuide=(year,index,op)=>{
    const y=Number(year),bank=(y===3?year23Lessons:y===6?year6Lessons:year45Lessons)[year].maths;
    const nav=window.mathsPath(year,bank.map(q=>[q.title,q.tag]));
    const current=nav.find(r=>r.i===index&&r.op===op)||nav.find(r=>r.i===index);
    if(!current)return;
    const methods=(current.op?operations[current.op]:routes[year][index]).split(' ');
    // Avoid presenting a known example as a new problem, even when the method repeats.
    const seen=new Set();
    const example=(g,k)=>{
      for(let offset=0;offset<35;offset++){
        const item=build(y,methods[g],(g*7+k+offset)%35);
        const code=item.prompt+item.visual;
        if(!seen.has(code)){seen.add(code);return item;}
      }
      throw Error('Insufficient variants for '+methods[g]);
    };
    const groups=methods.map((_,g)=>[0,1,2].map(k=>example(g,k)));
    const assessment=methods.flatMap((_,g)=>[3,4,5,6].map(k=>example(g,k)));
    return {title:current.topic[0],next:nav[(nav.indexOf(current)+1)%nav.length],
      groups,test:()=>assessment};
  };
})();
