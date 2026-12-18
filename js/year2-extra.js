// Additional Year 2 pathways. Each row is a model, two practice items
// and a parameterised family for independent tests. No answers in frame 0.
(() => {
  'use strict';
  const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  const row=(...items)=>'<div class="gx-row">'+items.map(s=>'<span>'+s+'</span>').join('')+'</div>';
  const svg=(w,h,alt,body)=>'<svg role="img" aria-label="'+alt+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const txt=(x,y,s,size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#163555">'+s+'</text>';
  const small=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const words=n=>n<20?small[n]:n<100?['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)]+(n%10?'-'+small[n%10]:''):n===1000?'one thousand':small[Math.floor(n/100)]+' hundred'+(n%100?' and '+words(n%100):'');
  const money=n=>'$'+(n/100).toFixed(2);
  const pad=n=>String(n).padStart(2,'0');
  const time=(h,m)=>h+':'+pad(m);
  const dur=n=>Math.floor(n/60)+' h '+n%60+' min';
  const strip=(a,d,b=0)=>'<div class="gx-strip" role="img" aria-label="'+a+' blue and '+b+' gold out of '+d+' equal parts">'+seq(d,i=>'<i class="'+(i<a?'blue':i<a+b?'gold':'')+'"></i>').join('')+'</div>';
  const clock=(h,m)=>svg(210,210,'Analogue clock with a long orange minute hand',
    '<circle cx="105" cy="105" r="101" fill="#fffdf3" stroke="#25708a" stroke-width="3"/>'+
    seq(60,i=>'<path d="M105 6V'+(i%5?12:18)+'" stroke="#14385e" stroke-width="'+(i%5?1.5:3)+'" transform="rotate('+6*i+' 105 105)"/>').join('')+
    seq(12,i=>txt(105+73*Math.sin(i*Math.PI/6),111-73*Math.cos(i*Math.PI/6),i||12)).join('')+
    '<path d="M105 105V57" stroke="#14385e" stroke-width="8" stroke-linecap="round" transform="rotate('+(30*h+m/2)+' 105 105)"/><path d="M105 105V14" stroke="#c34b11" stroke-width="4" transform="rotate('+6*m+' 105 105)"/><circle cx="105" cy="105" r="5" fill="#163555"/>');
  const shapes=['Cube','Cuboid','Cone','Cylinder','Sphere'];
  function solid(i){
    const x=i?98:66;
    return svg(164,122,'Solid object', '<g stroke="#155579" stroke-linejoin="round" stroke-width="2" fill="#91dbee">'+
      (i<2?'<g transform="translate('+((138-x)/2)+' 34)"><rect width="'+x+'" height="66"/><path fill="#d1f4ff" d="M0 0l25 -22h'+x+'l-25 22Z"/><path fill="#4ba5c9" d="M'+x+' 0l25 -22v66l-25 22Z"/></g>':
      i===2?'<path d="M37 94L82 9l45 85a45 13 0 0 1-90 0Z"/><path stroke-dasharray="4" d="M37 94a45 13 0 0 1 90 0"/>':
      i===3?'<path d="M39 24v70a43 13 0 0 0 86 0V24"/><ellipse fill="#dbf7ff" cx="82" cy="24" rx="43" ry="13"/>':
      '<circle cx="82" cy="60" r="51"/><ellipse cx="82" cy="60" rx="51" ry="15" stroke-dasharray="5" fill="none"/><ellipse cx="63" cy="33" rx="10" ry="7" fill="white" stroke="none"/>')+'</g>');
  }
  const items=['Red','Blue','Gold'];
  const tally=(values)=>'<div class="gx-chart">'+values.map((n,i)=>'<div><b>'+items[i]+'</b><span style="width:'+n*4+'%"></span><em>'+n+'</em></div>').join('')+'</div>';
  const table=v=>'<table><thead><tr>'+items.map(i=>'<th>'+i+'</th>').join('')+'</tr></thead><tbody><tr>'+v.map(n=>'<td>'+n+'</td>').join('')+'</tr></tbody></table>';
  const votes=v=>v.map((n,i)=>row(items[i],'●'.repeat(n))).join('');
  function generate(op,g,r){
    const pick=a=>a[r(0,a.length-1)];
    function task(title,prompt,picture,answer,wrong,steps,finalPicture){
      const options=[...new Set([answer,...wrong].map(String))];
      if(typeof answer==='number'){
        for(let d=1;options.length<3;d++)if(!options.includes(String(answer+d)))options.push(String(answer+d));
      }
      if(options.length<3)throw Error('Choices: '+op+' '+g);
      const box=html=>'<div class="gx-model">'+html+'</div>';
      const frames=[box(picture),...steps.map(([,v],i)=>box((i===2&&finalPicture||picture)+'<div class="gx-hint">'+v+'</div>'))];
      return {key:'extra-'+op+g,g,op,title,prompt,focus:prompt,answer:String(answer),choices:options.slice(0,3),
        frames,visual:frames[0],solved:frames[3],steps:steps.map(([label,sum])=>({label,sum:String(sum)}))};
    }
    if(op==='digits'){
      const a=100*r(1,9)+r(1,9),b=r(102,984);
      if(g<2){
        const n=g?a:b;
        return task('Read number names','Which numeral matches these words?',row(words(n)),n,[n+10,n-10],
          [['Read the hundreds.',n-n%100],['Read the rest. A missing place needs a zero.',n%100],['Put the parts together.',n]]);
      }
      if(g===2){
        const n=r(10,98)*10+r(1,9);
        return task('Write the number','Write this number in words, then choose your answer.',row(n),words(n),[words(n+1),words(n-1)],
          [['Find the hundreds digit.',Math.floor(n/100)],['Keep the last two digits.',n%100],['Say the two parts together.',words(n)]]);
      }
      if(g<6){
        const jump=[1,10,100][g-3],start=r(0,Math.floor(1000/jump)-5)*jump,k=r(1,4),n=start+k*jump;
        const line=svg(360,76,'Five equal jumps','<path d="M30 34H330" stroke="#236880" stroke-width="3"/>'+seq(6,i=>'<path d="M'+(30+i*60)+' 27v14" stroke="#236880" stroke-width="3"/>'+txt(30+i*60,62,i===k?'?':start+i*jump)).join(''));
        return task('Count equal jumps','Which number belongs at the missing mark?',line,n,[n-jump,n+jump],
          [['Look at two neighbouring numbers.',jump+' per jump'],['Count from the first mark.',k+' × '+jump],['Add the distance.',start+' + '+k*jump+' = '+n]]);
      }
      if(g<8){
        const odd=g===6,n=2*r(52,490)+Number(odd);
        return task('Odd and even','Which number is '+(odd?'odd':'even')+'?',row(...(r(0,1)?[n,n+1,n-1]:[n+1,n-1,n])),n,[n-1,n+1],
          [['Every ten makes five pairs.',10+' = 5 pairs'],['Check the ones digit of '+n+'.',n%10],[odd?'One is left over.':'Every one has a partner.',n]]);
      }
      const v=[b-10,b,b+1],target=g===8?b:b-10,order=r(0,1)?[v[1],v[2],v[0]]:[v[2],v[0],v[1]];
      return task('Order three numbers',g===8?'Which number goes in the middle?':'Which number comes first from smallest to largest?',row(...order),target,v,
        [['Compare hundreds, then tens.',v[0]+' < '+b],['Compare ones if needed.',b+' < '+v[2]],['Read in order.',v.join(' < ')]]);
    }
    if(op==='mental'){
      if(g<4){
        const a=r(5,10),b=r(Math.max(1,10-a),10),n=a+b,sub=g%2===1;
        return task('Facts within 20',sub?'Which part is missing?':'What is the total?',row(sub?n+' − '+a+' = ?':a+' + '+b+' = ?'),sub?b:n,[sub?b+1:n+1,sub?b-1:n-1],
          [['Make ten first.',a+' + '+(10-a)+' = 10'],['Add what is left.', '10 + '+(n-10)+' = '+n],['Use the same three numbers.',sub?n+' − '+a+' = '+b:a+' + '+b+' = '+n]]);
      }
      const unit=[1,1,10,10,100,100][g-4],part=r(1,unit===100?3:9),d=part*unit,sub=g%2,n=r(105,999-d),x=sub?n+d:n;
      return task('Mental jumps','Work it out without writing columns.',row(x+(sub?' − ':' + ')+d),sub?n:n+d,[sub?n+unit:n+d-unit,sub?n-unit:n+d+unit],
        [['Notice the size of one jump.',unit],['Take '+part+' jumps '+(sub?'back':'forward')+'.',part+' × '+unit+' = '+d],['Check by reversing the jump.',n+' + '+d+' = '+(n+d)]]);
    }
    if(op==='tables'){
      const d=[2,5,10,3,4][g%5],a=r(1,10),n=a*d;
      const q=g<5?a+' × '+d+' = ?':g<8?n+' ÷ '+d+' = ?':'? × '+d+' = '+n;
      const display=g<5?'<div class="gx-array">'+seq(a,()=>'<div>'+'●'.repeat(d)+'</div>').join('')+'</div>':'';
      return task(g<5?'Read an array':'Use the inverse','Which number completes this fact?',row(q)+display,g<5?n:a,g<5?[n+d,n-d]:[a+1,a-1],
        [['Count in groups of '+d+'.',seq(a,i=>(i+1)*d).join(', ')],['Connect rows to the total.',a+' × '+d+' = '+n],['Divide to check.',n+' ÷ '+d+' = '+a]]);
    }
    if(op==='compare'){
      if(g===8){
        const whole=8*r(2,9),n=whole/8;
        return task('Halve a time interval','A game lasts '+whole+' minutes. How long is one eighth of the game?',strip(1,8),n,[n*2,n*4],
          [['Halve the playing time.',whole+' ÷ 2 = '+whole/2],['Halve it again for a quarter.',whole/2+' ÷ 2 = '+whole/4],['Halve once more for an eighth.',whole/4+' ÷ 2 = '+n+' min']]);
      }
      const unit=g%2===0,d=r(4,12),u=r(1,d-3),v=r(u+1,d-2),w=r(v+1,d-1);
      const ds=unit?[r(8,12),r(5,7),r(2,4)]:[d,d,d],ns=unit?[1,1,1]:[u,v,w];
      const f=ns.map((a,i)=>a+'/'+ds[i]),k=g<3?2:g<6?0:1;
      const order=pick([[0,2,1],[1,0,2],[2,1,0],[1,2,0]]);
      const pic=i=>row(f[i])+strip(ns[i],ds[i]);
      return task(unit?'One equal share':'Same-sized pieces','The wholes are equal. Which fraction is '+['smallest','in the middle','largest'][k]+'?',g<5?order.map(pic).join(''):row(...order.map(i=>f[i])),f[k],f,
        [['Check what stays the same.',unit?'One part each':d+' parts per whole'],[unit?'More pieces means each one is smaller.':'More shaded pieces means a larger fraction.',f[0]+' < '+f[1]+' < '+f[2]],['Choose the requested place.',f[k]]],[0,1,2].map(pic).join(''));
    }
    if(op==='combine'){
      const d=g>=8?12:r(4,11),a=r(1,d-2),b=r(1,d-a),n=a+b,missing=g>=8,sub=g%2===1;
      const expr=missing?(sub?n+'/'+d+' − ? = '+a+'/'+d:a+'/'+d+' + ? = '+n+'/'+d):sub?n+'/'+d+' − '+b+'/'+d:a+'/'+d+' + '+b+'/'+d;
      const result=missing?b:sub?a:n,F=x=>x+'/'+d;
      return task(missing?'Find a missing fraction':sub?'Take away equal parts':'Join equal parts',missing?'Which fraction is missing?':'What fraction do you get?',row(expr)+(g<5?strip(sub?n:a,d,sub?0:b):''),F(result),[F(result-1),F(result===d?d-2:result+1)],
        [['Keep the size of each piece.',F(1)],[missing?'Find the gap.':sub?'Subtract the top numbers.':'Add the top numbers.',missing?n+' − '+a+' = '+b:sub?n+' − '+b+' = '+a:a+' + '+b+' = '+n],['Use the same denominator.',F(result)]],strip(result,d));
    }
    if(op==='units'){
      if(g<3){
        const [noun,unit,how]=[['ribbons','clips','Lay the same clips end to end with no gaps.'],['jugs','cups','Fill the same cup to the same level.'],['bags','blocks','Balance each bag against identical blocks.']][g];
        const a=r(3,9),b=r(a+1,a+6);
        return task('Measure with equal units','Compare the '+noun+'. How many more '+unit+' does B need than A?',row('A · '+a+' '+unit,'B · '+b+' '+unit),b-a,[a+b,b-a+1],
          [[how,'Equal units'],['Match one unit at a time.',a+' pairs'],['Count the unmatched units.',b+' − '+a+' = '+(b-a)]]);
      }
      if(g===3){
        const a=r(2,9),b=r(2,5),c=r(1,b-1);
        return task('Choose smaller units','A ribbon is '+a+' long blocks and '+c+' small blocks long. How many small blocks is that?',row('1 long block = '+b+' small blocks'),a*b+c,[a*b,a*b+c+1],
          [['A smaller unit captures the extra length.',b+' per block'],['Replace the long blocks.',a+' × '+b+' = '+a*b],['Include the short end.',a*b+' + '+c+' = '+(a*b+c)]]);
      }
      const units=['m','g','kg','L'],k=g-4;
      if(g<8){
        const [things,what]=[[['a classroom','a hallway','a small boat'],'length'],[['one grape','a paper clip','a coin'],'mass'],[['a suitcase','a bowling ball','a backpack'],'mass'],[['a bucket','a watering can','a cooking pot'],'capacity']][k];
        const object=pick(things);
        const a=r(k===0?4:2,8);
        return task('Choose a sensible unit','Which unit best fits the '+what+' of '+object+'?',row(object,a+' ?'),units[k],units.filter((s,i)=>i!==k),
          [['Decide what to measure.',what],['Think about the size of '+object+'.',['metres','grams','kilograms','litres'][k]],['Write the short form.',a+' '+units[k]]]);
      }
      const i=pick([0,1,2,3]),unit=units[i],n=r(3,18),v=[n-1,n,n+r(1,4)].map(t=>t+' '+unit);
      return task('Order measurements','Which measurement is '+(g===8?'greatest':'in the middle')+'?',row(...pick([[v[1],v[0],v[2]],[v[2],v[1],v[0]],[v[0],v[2],v[1]]])),v[g===8?2:1],v,
        [['Use one kind of unit.',unit],['Order the amounts.',v.join(' < ')],['Choose the requested measure.',v[g===8?2:1]]]);
    }
    if(op==='minutes'){
      if(g<4){
        const h=r(1,12),m=g===0?pick([0,15,30,45]):5*r(0,11)+r(1,4);
        return task('Read the minute hand','What time does the clock show?',clock(h,m),time(h,m),[time(h%12+1,m),time(h,(m+5)%60)],
          [['Find the hour reached by the short hand.',h],['Count fives, then the extra marks.',Math.floor(m/5)+' × 5 + '+m%5+' = '+m],['Write two minute digits.',time(h,m)]]);
      }
      if(g<7){
        const h=r(1,5),m=r(1,59),n=60*h+m;
        return task('Hours and minutes',g===4?'How many minutes is this?':'Which duration is equal?',row(g===4?dur(n):n+' min'),g===4?n:dur(n),g===4?[n-10,n+10]:[dur(n+5),dur(n+60)],
          [['Every hour has 60 minutes.',h+' × 60 = '+h*60],['Find the rest.',n+' − '+h*60+' = '+m],['Put both parts together.',dur(n)+' = '+n+' min']]);
      }
      const start=r(1,18),n=r(3,13),end=start+n;
      const cal='<div class="gx-cal"><strong>March 2027</strong>'+['M','Tu','W','Th','F','Sa','Su'].map(d=>'<b>'+d+'</b>').join('')+seq(31,i=>'<span class="'+([start,end].includes(i+1)?'marked':'')+'">'+(i+1)+'</span>').join('')+'</div>';
      const week=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
      if(g===7)return task('Find a date','Which day is '+end+' March?',cal,week[(end-1)%7],[week[end%7],week[(end+5)%7]],
        [['Find the month.','March'],['Find the date.',end],['Read the heading above it.',week[(end-1)%7]]]);
      return task('Count elapsed days','A seed is planted on '+start+' March. It sprouts on '+end+' March. How many days have passed?',cal,n,[n+1,n-1],
        [['The planting day is day zero.',start+' March'],['Count the next day as one.',(start+1)+' March'],['Subtract the dates.',end+' − '+start+' = '+n]]);
    }
    if(op==='prices'){
      const a=r(1,8),b=g<2?r(1,9):5*r(2,18),n=100*a+b;
      if(g<5){
        const cents=g===1||g===3;
        return task('Read a price',cents?'How many cents is that?':'Which price matches?',row(cents?money(n):g===0?a+(a===1?' dollar and ':' dollars and ')+b+(b===1?' cent':' cents'):n+' cents'),cents?n:money(n),cents?[n+10,n-10]:[money(n+10),money(n-10)],
          [['Each dollar is 100 cents.',a+' × 100 = '+a*100],['Count the extra cents.',b+'c'],['Use two digits after the point.',money(n)+' = '+n+'c']]);
      }
      if(g<8){
        const v=[n-10,n,n+5].map(money),k=g-5;
        return task('Compare three prices','Which price is '+['cheapest','in the middle','highest'][k]+'?',row(...pick([[v[2],v[0],v[1]],[v[0],v[2],v[1]],[v[1],v[2],v[0]]])),v[k],v,
          [['Read each amount in cents.',[n-10,n,n+5].join(', ')],['Order the prices.',v.join(' < ')],['Choose the right price.',v[k]]]);
      }
      const cost=5*r(5,19),count=r(2,5),change=500-count*cost;
      return task('Shop with a budget','You buy '+count+' pears for '+money(cost)+' each. What change do you get from $5?',row(count+' × '+money(cost),'Pay $5'),money(change),[money(change+5),money(500-cost)],
        [['Find the cost of all the pears.',count+' × '+cost+'c = '+count*cost+'c'],['Change $5 into cents.','500c'],['Subtract the total cost.',money(change)]]);
    }
    if(op==='solids'){
      if(g<5){
        const i=g,examples=[['a die','a sugar cube','a puzzle cube'],['a cereal box','a brick','a shoe box'],['a party hat','a traffic cone','a waffle cone'],['a tin','a drum','a candle'],['a marble','a ball','a globe']][i];
        const note=['Six equal square faces','Six rectangular faces','One circular base','Two circular ends','One curved surface'][i];
        const detail=['All edges match.','These edges have different lengths.','It narrows to a point.','Its ends are parallel.','There are no flat faces.'][i];
        const obj=pick(examples),colour=pick(['blue','green','orange','purple']);
        const tint={blue:'#91dbee',green:'#92e4bc',orange:'#ffcc80',purple:'#d0b7fa'}[colour];
        const options=shapes.filter((_,j)=>j!==i && !(i===0&&j===1));
        if(r(0,1))options.reverse();
        return task('Classify a solid','Which solid is shaped like '+obj+'?',solid(i).replaceAll('#91dbee',tint),shapes[i],[...options.slice(r(0,1)),...options],
          [['Check the surfaces.',note],[detail,obj],['Name the solid.',shapes[i]]]);
      }
      if(g===5){
        const n=pick([3,4,5,6,7,8]),size=r(25,44);
        return task('Describe a flat shape','How many straight sides form this outline?',svg(130,108,'Flat shape','<polygon fill="#9eddef" stroke="#137184" stroke-width="3" points="'+seq(n,i=>(65+size*Math.cos(2*Math.PI*i/n))+','+(54+size*Math.sin(2*Math.PI*i/n))).join(' ')+'"/>'),n,[n+1,n-1],
          [['Pick one corner.','Start'],['Trace each straight side once.',n+' sides'],['Check by counting the corners.',n+' corners']]);
      }
      if(g===6){
        const w=r(4,12),h=r(2,w-1),side=pick(['Top','Right','Bottom','Left']);
        const opposite={Top:'Bottom',Left:'Right',Bottom:'Top',Right:'Left'}[side];
        const horizontal=side==='Top'||side==='Bottom';
        return task('Opposite sides','Which side runs parallel to the '+side.toLowerCase()+' edge?',svg(210,126,'Rectangle with sides labelled by position','<rect x="36" y="24" width="138" height="76" fill="#dbf7ff" stroke="#1b628a" stroke-width="3"/>'+txt(105,18,w+' m')+txt(191,68,h+' m')), opposite,horizontal?['Left','Right']:['Top','Bottom'],
          [['Look at the '+side.toLowerCase()+' edge.',(horizontal?w:h)+' m'],['Parallel sides stay the same distance apart.',(horizontal?h:w)+' m apart'],['Follow the opposite edge.',opposite]]);
      }
      const tokens=g===7?['▲','▼','▶','◀']:g===8?['●','■','▲','◆']:['↑','→','↓','←'];
      const start=r(0,3),jump=pick([1,3]),length=g===7?2:g===8?3:4;
      const pattern=seq(length,i=>tokens[(start+jump*i)%4]),count=r(5,7);
      const describe=i=>(g===7?(i%2?'Small ':'Large '):(i%length%2?'Gold ':'Blue '))+pattern[i%length];
      const tiles=seq(count,i=>'<span style="'+(g===7?'color:#036699;font-size:'+(i%2?16:32)+'px':'color:'+(i%length%2?'#a55a00':'#036699'))+'">'+pattern[i%length]+'</span>').join('');
      return task('Two features repeat','Which tile comes next? Look at '+(g===7?'size':'colour')+' and '+(g===8?'shape':'direction')+'.','<div class="gx-tiles">'+tiles+'<span>?</span></div>',describe(count),[describe(count+1),describe(count).replace(/Blue|Gold|Small|Large/,s=>({Gold:'Blue',Blue:'Gold',Small:'Large',Large:'Small'})[s])],
        [['Find the smallest repeating group.',pattern.join(' ')],[g===7?'Repeat the sizes in order.':'Repeat the colours in order.',length+' tiles'],['Choose the matching tile.',describe(count)]]);
    }
    if(op==='routes'){
      const dirs=['North','East','South','West'],arrows=['↑','→','↓','←'];
      const start=r(0,3),spin=pick([-1,1]),way=spin===1?'clockwise':'anticlockwise';
      if(g<4){
        const turns=g+1,end=(start+spin*turns+4)%4,label=['a quarter turn','a half turn','a three-quarter turn','a full turn'][g];
        return task('Turn on the spot','You face '+dirs[start]+'. Make '+label+' '+way+'. Which way do you face?',row('North ↑',arrows[start],way==='clockwise'?'↻':'↺'),dirs[end],[dirs[(end+1)%4],dirs[(end+3)%4]],
          [['Start here.',dirs[start]],['Follow each quarter turn.',seq(turns,i=>arrows[(start+spin*(i+1)+4)%4]).join(' ')],['Name the direction.',dirs[end]]]);
      }
      const names=['Hall','Park','Lake','Gate','Shop','Pool','Tree','Café','Bank','Bus','Hill','Gym','Farm','Pier','Tent','Oval'];
      const offset=r(0,15),name=k=>names[(k+offset)%16],p=r(0,15),path=[p],moves=[];
      for(let j=0;j<(g<6?1:g<8?2:3);j++){
        const here=path.at(-1);
        const valid=[here-4,here+1,here+4,here-1].map((n,i)=>[n,i]).filter(([n,i])=>n>=0&&n<16&&!(i===1&&here%4===3)&&!(i===3&&here%4===0)&&n!==path.at(-2));
        const [n,i]=pick(valid);path.push(n);moves.push(dirs[i]);
      }
      const map=show=>'<div class="gx-map">'+seq(16,i=>'<span class="'+(i===p?'start':show&&path.includes(i)?'marked':'')+'">'+name(i)+'</span>').join('')+'</div>';
      const last=path.at(-1);
      return task('Follow a neighbourhood map','Start at '+name(p)+'. Move one square each time. Where do you finish?',row('North ↑',moves.join(' • '))+map(false),name(last),[name(p),name((last+1)%16),name((last+2)%16)],
        [['Find the starting place.',name(p)],['Follow the directions.',path.slice(1).map(name).join(' → ')],['Read the final square.',name(last)]],map(true));
    }
    if(op==='surveys'){
      const v=[r(1,3),r(4,6),r(7,9)],idx=r(0,2);
      for(let j=2;j>0;j--){const k=r(0,j);[v[j],v[k]]=[v[k],v[j]];}
      const list=v.flatMap((n,i)=>Array(n).fill(items[i][0]));
      for(let j=list.length-1;j>0;j--){const k=r(0,j);[list[j],list[k]]=[list[k],list[j]];}
      const total=list.length,hi=Math.max(...v),lo=Math.min(...v);
      if(g<3)return task('Sort the results','Each letter is one '+['vote','bead seen','spinner result'][g]+'. How many are '+items[idx].toLowerCase()+'?',row('R = Red · B = Blue · G = Gold')+row(list.join(' ')),v[idx],v,
        [['Choose the matching letter.',items[idx][0]],['Group all the matches.',items[idx][0].repeat(v[idx])],['Record the count in the table.',v[idx]]],table(v));
      if(g<6)return task('Read two displays','Which colour has the '+['most','fewest','middle number of'][g-3]+' votes?',table(v)+tally(v),items[v.indexOf([hi,lo,total-hi-lo][g-3])],items,
        [['Read the table.',v.join(', ')],['Order the bars by length.',[lo,total-hi-lo,hi].join(' < ')],['Match the bar to its colour.',items[v.indexOf([hi,lo,total-hi-lo][g-3])]]]);
      const key=pick([2,3,5]),counts=v.map(n=>n*key),k=g===6?v[idx]:g===7?total:hi-lo;
      return task('From dots to votes',g===6?'How many votes for '+items[idx]+'?':g===7?'How many votes in all?':'How many more votes did the most popular colour get than the least popular?',row('● = '+key+' votes')+votes(v),k*key,[k,k*key+key],
        [['Check the key.',key+' votes each'],[g===6?'Count this row.':g===7?'Count all the dots.':'Subtract the shortest row from the longest.',k+' dots'],['Multiply by the key.',k+' × '+key+' = '+k*key]],table(counts));
    }
    if(op==='puzzles'){
      const a=r(4,20),b=r(2,9),c=r(2,5);
      if(g===0||g===1){

        return task('Count the gaps',g?'There are '+a+' gaps in a straight row of flags. Each gap is '+b+' m. How far from the first flag to the last?':'There are '+a+' posts in a straight line, '+b+' m apart. How far from the first to the last?',row('⚑ — ⚑ — ⚑',b+' m per gap'),(a-1+g)*b,[a*b+(g?b:0),(a-1+g)*b-1],
          [['Two posts have one gap.','3 posts → 2 gaps'],['Count spaces between posts.',(a-1+g)+' gaps'],['Multiply by the gap length.',(a-1+g)+' × '+b+' = '+(a-1+g)*b+' m']]);
      }
      if(g<4){
        const total=2*a+b;
        return task('Compare two bars','Mina and Ali have '+total+' cards together. Mina has '+b+' more than Ali. How many does '+(g===2?'Ali':'Mina')+' have?',row('Mina ▰▰ + '+b,'Ali ▰▰'),g===2?a:a+b,[g===2?a+b:a,total-b,total],
          [['Remove the extra cards.',total+' − '+b+' = '+2*a],['Share the rest equally.',2*a+' ÷ 2 = '+a],['Mina has the extra cards.',g===2?'Ali has '+a:'Mina has '+(a+b)]]);
      }
      if(g<6){
        const end=(a+4)*c-b-4;
        return task('Reverse two changes','There were '+c+' equal bags of marbles. After giving away '+(b+4)+' marbles, '+end+' remain. How many were in each bag?',row(c+' bags','− '+(b+4),end),a+4,[a,a+1],
          [['Put back what was given away.',end+' + '+(b+4)+' = '+(end+b+4)],['Count the bags.',c],['Share the original total.',(end+b+4)+' ÷ '+c+' = '+(end+b+4)/c]]);
      }
      if(g<8){
        const n=r(3,9),diff=r(1,5),total=n+diff;
        return task('Compare ages','A sister is '+total+' years old. Her brother is '+n+'. How old will '+(g===6?'she':'he')+' be when '+(g===6?'he':'she')+' is '+(g===6?n+b:total+b)+'?',row('Sister '+total,'Brother '+n),g===6?total+b:n+b,[g===6?n+b:total+b,b],
          [['Find the age gap.',total+' − '+n+' = '+diff],['Both get older by the same amount.',b+' years'],['Add those years.',(g===6?total:n)+' + '+b+' = '+(g===6?total+b:n+b)]]);
      }
      const bikes=r(2,8),trikes=r(1,8),count=bikes+trikes,wheels=2*count+trikes;
      return task('Two wheels or three?',count+' bikes and trikes have '+wheels+' wheels altogether. How many are '+(g===8?'trikes':'bikes')+'?',row('Bike ●●','Trike ●●●'),g===8?trikes:bikes,[count,g===8?bikes:trikes,count+1],
        [['Imagine they all have two wheels.',count+' × 2 = '+count*2],['Each extra wheel means one trike.',wheels+' − '+2*count+' = '+trikes],['The rest are bikes.',g===8?trikes+' trikes':count+' − '+trikes+' = '+bikes]]);
    }
    throw Error('Unknown Year 2 set');
  }
  function guide(set){
    const sets=window.year2Extra,idx=sets.indexOf(set);
    let seed=97213+idx*319;
    const random=(min,max)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return min+Math.floor((max-min+1)*seed/4294967296);};
    const taught=new Set();
    function draw(n,seen){
      return seq(10,g=>seq(n,()=>{
        for(let attempt=0;attempt<500;attempt++){
          const q=generate(set.op,g,random),id=q.prompt+'|'+q.visual;
          if(!seen.has(id)){seen.add(id);return q;}
        }
        throw Error('Not enough variation in '+set.op+' '+g);
      }));
    }
    const groups=draw(3,taught);
    return {title:set.topic[0],groups,next:sets[idx+1]||window.mathsPath('2')[0],test(){
      seed=(Math.random()*4294967296)>>>0;
      const questions=draw(2,new Set(taught)).flat();
      // Vary the order of the solids and units so position cannot cue the answer.
      const range=({solids:[0,10],units:[8,16]})[set.op];
      if(range){
        const [start,end]=range;
        for(let i=end-1;i>start;i--){
          const j=random(start,i);
          [questions[i],questions[j]]=[questions[j],questions[i]];
        }
      }
      return questions;
    }};
  }
  function activity(main,q){
    const investigations={
      units:'Measure a book with identical paper clips. Try smaller equal blocks. Which measurement leaves a smaller gap? Now compare two containers with the same cup, or weigh two objects with the same blocks on a balance.',
      prices:'Draw a shopping list for two friends. Each friend buys one apple for 65c and one drink for $1. Will $4 cover both lunches? Show two ways to work it out. Explain the change.',
      combine:'Fold a paper strip in half three times. Mark the eighths. Shade three parts, then two more. Write the addition and the matching subtraction.',
      routes:'Put a book on a table. Trace the way from your chair to the book on a map. Describe each move and turn, then give a friend directions back.',
      mental:'Make 16 with counters in two groups. Write two addition sentences and the related subtractions. Find a different pair that makes 16.',
      tables:'Build four rows of five counters. Split each row into two and three. Show why the total stays the same when you put the groups together.',
      digits:'Build a three-digit number with bundles of sticks. Trade one hundred for ten tens, then write the same number both ways.'
    };
    if(!investigations[q.op] && !['surveys','solids'].includes(q.op))return;
    const panel=document.createElement('details');
    panel.className='gx-try';
    if(investigations[q.op] && q.op!=='digits'){
      panel.innerHTML='<summary>Try it yourself</summary><p>'+investigations[q.op]+'</p>';
    }else if(q.op==='surveys'){
      panel.innerHTML='<summary>Try a survey or experiment</summary><p>Ask friends which colour they like, sort coloured objects or draw a random colour. Record each result once. Record up to 15 results. Which colour leads? What stays the same in the list, table, bars and dots? Which makes the difference easiest to see?</p><div></div><output aria-live="polite"></output>';
      let data=[];
      const buttons=panel.querySelector('div'),out=panel.querySelector('output');
      function show(){
        const counts=items.map(v=>data.filter(t=>t===v).length);
        out.innerHTML='<p>'+data.join(' · ')+'</p>'+table(counts)+tally(counts)+row('● = 1 result')+votes(counts);
        Array.from(buttons.children).forEach((b,i)=>b.disabled=i<4?data.length>=15:!data.length);
      }
      [...items,'Random draw','Undo','Clear'].forEach((t,i)=>{
        const button=document.createElement('button');button.textContent=t;button.type='button';
        button.onclick=()=>{if(i===5)data=[];else if(i===4)data.pop();else data.push(items[i===3?Math.floor(Math.random()*3):i]);show();};
        buttons.append(button);
      });
      show();
    }else{
      const shape=q.op==='solids';
      panel.innerHTML='<summary>Make your own pattern</summary><p>'+(shape?'Choose the first two tiles. Which features change? Sketch the next four tiles before checking.':'Choose a start and a jump. Build the pattern with counters or write the next four numbers before checking.')+'</p><div></div><output></output>';
      if(!shape)panel.insertAdjacentHTML('beforeend','<p>'+investigations.digits+'</p>');
      const controls=panel.querySelector('div'),out=panel.querySelector('output');
      const fields=(shape?[['Blue ▲','Gold ▼','Blue ■','Gold ●'],['Gold ▼','Blue ▲','Gold ●','Blue ■']]:[[30,40,50,80,100],[2,5,10,-2,-5]]).map((values,i)=>{
        const menu=document.createElement('select');menu.setAttribute('aria-label',shape?'Tile '+(i+1):i?'Jump':'Start');
        values.forEach(x=>menu.add(new Option(x,x)));menu.onchange=()=>out.textContent='';controls.append(menu);return menu;
      });
      const btn=document.createElement('button');btn.textContent='Check pattern';btn.type='button';
      btn.onclick=()=>out.textContent=seq(6,i=>shape?fields[i%2].value:Number(fields[0].value)+i*Number(fields[1].value)).join(' · ');
      controls.append(btn);
    }
    main.append(panel);
  }
  window.Year2Extra={guide,activity};
})();
