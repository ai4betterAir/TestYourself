'use strict';
(()=>{
const {register}=AcornArcade;
register('balloons','Count and pop|Number bonds|Add and subtract|Times tables|Multiply and divide|Order of operations|Signed numbers',
({scene,y,r,at,random,ask,display,collect,seq})=>{
  const a=3+r+random(3),b=2+r;
  const target=at(2+r,a+3,31+a,a*b,(a+13)*b,3+a*b,a-b*2-2);
  const pair=at([String(target),Array(y?0:target).fill('●').join(' ')],
    [a+' + 3',target+2+' − 2'],[target-15+' + 15',target+17+' − 17'],
    [a+' × '+b,2*target+' ÷ 2'],[(a+13)+' × '+b,target*3+' ÷ 3'],
    ['3 + '+a+' × '+b,(target+7)+' − 14 ÷ 2'],
    [a+' − '+(b*2+2),target-4+' + 4']);
  const wrong=[String(target+1),String(target-1)];
  if(y>1)wrong.push((target+5)+' − 3');
  if(y>=4)wrong.push((target+8)+' − 11');
  ask(y?'Pop both balloons worth '+target+'.':'Pop the number '+target+' and its matching dots.');
  display('Target  '+target);
  collect({right:pair,wrong,cls:'ax-sky',why:at('Count the dots one by one.','Count on or back.','Try splitting the numbers into tens and ones.','Multiplication and division undo each other.','Check by reversing the operation.','Multiply or divide before adding or subtracting.','For subtraction, move left on a number line.'),
    success:pair.join(' = ')+' = '+target+'.',
    render(b,v){if(v.includes('●'))b.setAttribute('aria-label','Dot balloon, '+target+' dots');}});
});

register('train','Counting on|Skip counting|Even steps|Missing terms|Count backwards|Growing steps|Number sequences',
({y,r,at,random,ask,seq,scene,bar,make,build,caption})=>{
  const a=at(1+r,2,8+r,15+r,126,6+r,2+r)+random(3),k=at(1,[2,2,5,5,10][r],3+r,4+r,6+r,1,r%2?3:2);
  const series=seq(y<2?5:6,i=>y===5?a+i*(i+1)/2:y===6?a*k**i:a+(y===4?-1:1)*i*k);
  const gaps=y<2?[r%2?2:4]:y<5?[2,4]:[3,5];
  const missing=gaps.map(i=>series[i]);
  ask('Load the missing numbers from left to right.');
  const line=bar('ax-cars',scene);
  series.forEach((n,i)=>make(line,'b',gaps.includes(i)?'?':n,gaps.includes(i)?'ax-gap':''));
  const why=y===5?'Each jump increases by one.':y===6?'Compare consecutive terms by division.':y===4?'Subtract the same amount each time.':'Count the jump between the first two numbers.';
  caption('Missing carriages');
  const pool=missing.concat([missing[0]+1,Math.max(0,missing.at(-1)-1)].filter(v=>!missing.includes(v)));
  build({items:missing,pool,cls:'ax-load',why,success:series.join(' → ')+'. '+(y===5?'The steps grow by one.':y===6?'Multiply by '+k+' each time.':(y===4?'Subtract ':'Add ')+k+' each time.'),auto:true});
});

register('shapes','Name the shapes|Sides and corners|Shape properties|Perimeter|Area|Missing side lengths|Volume',
({y,r,ask,scene,seq,random,collect,make,number,at,caption})=>{
  if(y<=2){
    const names=['triangle','square','pentagon','hexagon','octagon','circle'];
    const sides=[3,4,5,6,8,0],i=y===0?[5,0,1,0,5][r]:r;
    const target=names[i];
    ask(y===0?'Find both '+target+'s.':y===1?'Find both shapes with '+sides[i]+' corners.':'Find both polygons with '+sides[i]+' straight sides.');
    const right=[i,i+6],wrong=[(i+1)%6,(i+2)%6,(i+3)%6];
    if(y===0)wrong.splice(0,3,...[0,1,5].filter(v=>v!==i));
    collect({right,wrong,cls:'ax-shape',why:'Turn the shape in your mind. Count the straight edges.',success:sides[i]?'A '+target+' has '+sides[i]+' sides.':'A circle has a curved edge and no corners.',
      render(b,v,j){
        b.textContent='';const n=sides[v%6];
        const shape=make(b,'i');shape.style.setProperty('--turn',(v>=6?29:0)+'deg');
        if(n)shape.style.clipPath='polygon('+seq(n,z=>[50+48*Math.sin(2*Math.PI*z/n),50-48*Math.cos(2*Math.PI*z/n)].map(x=>x+'%').join(' ')).join(',')+')';
        else shape.style.borderRadius='50%';
        b.setAttribute('aria-label',names[v%6]+(v>=6?' turned':''));
      }});
    return;
  }
  const a=4+r+random(3),b=2+random(3)+r%2,h=r+2;
  const ans=[2*(a+b),a*b,b,a*b*h][y-3];
  const unit=['cm','cm²','cm','cm³'][y-3];
  ask(['How far around the castle wall?','How many square centimetres cover the floor?','The floor area is '+a*b+' cm². Find the missing width.','How much space is inside the box?'][y-3]);
  const model=make(scene,'div','','ax-model');
  const w=a*16,t=b*16,z=y===6?h*5:0;
  model.innerHTML=`<svg viewBox="-47 -44 ${w+z+98} ${t+80}" role="img" aria-label="${a} cm long, ${y===5?'unknown':b} cm wide${y===6?', height '+h+' cm':''}">
    <g stroke="#12605c" stroke-width="1.5" stroke-linejoin="round">
    ${z?`<path fill="#92c6ed" d="M0 0l${z} -${z}h${w}l-${z} ${z}Z"/><path fill="#61b9ae" d="M${w} 0l${z} -${z}v${t}l-${z} ${z}Z"/>`:''}
    <rect width="${w}" height="${t}" fill="#b4efe0"/>
    ${y===4?seq(a-1,i=>`<path stroke-width=".5" d="M${16*(i+1)} 0v${t}"/>`).join('')+seq(b-1,i=>`<path stroke-width=".5" d="M0 ${16*(i+1)}h${w}"/>`).join(''):''}
    ${y===3?`<rect width="${w}" height="${t}" stroke="#dc661e" stroke-width="4" stroke-dasharray="5 3" fill="none"/>`:''}</g>
    <g fill="#103554" text-anchor="middle" font-size="12"><text x="${w/2}" y="${t+18}">${a} cm</text><text x="-22" y="${t/2+4}">${y===5?'?':b+' cm'}</text>
    ${z?`<text x="${w+z+18}" y="0">${h} cm</text>`:''}</g></svg>`;
  number(ans,unit,['Add the lengths of all four walls.','Count the rows and the squares in each row.','Divide the area by the known length.','Work out the base area, then multiply by height.'][y-3],
    [`2 × (${a} + ${b})`,`${a} × ${b}`,`${a*b} ÷ ${a}`,`${a} × ${b} × ${h}`][y-3]+' = '+ans+' '+unit+'.');
});

register('fishing','Catch and count|Make ten|Make one hundred|Division facts|Factor pairs|Decimal complements|Percentages',
({y,r,at,seq,random,mix,bar,scene,btn,ask,caption,done,miss,ping,hint})=>{
  const a=2+r+random(2),b=3+r;
  const target=at(2+r,10,100,a*b,a*b,100,10*(r+2));
  const start=at(0,a,a*7,b,b,a*7,0);
  const ans=at(target,10-a,100-a*7,a,a,100-a*7,target*b/10);
  const fmt=x=>y===5?(x/10).toFixed(1):String(x);
  const q=at('Catch '+target+' fish.',start+' + ? = 10',start+' + ? = 100',target+' ÷ '+b+' = ?',b+' × ? = '+target,fmt(start)+' + ? = 10.0',target+'% of '+b*10+' = ?');
  ask(y?'Catch the fish that solves '+q:q);
  const tag=caption(y?q:'0 / '+target,scene);
  let caught=0;
  const pond=bar('ax-pond',scene);
  const choices=y?mix([ans,ans+1,ans+3,ans-1,...(y>2?[ans+5]:[])]):seq(target+1,()=>1);
  choices.forEach((value,i)=>{
    const fish=btn(pond,'',b=>{
      if(y&&value!==ans)return miss(at('','Count on to ten.','Count to the next ten, then to 100.','Multiply the fish number by '+b+'.','Divide the product by the known factor.','Think of ten as 100 tenths.','Find 10% first. Then multiply by '+(r+2)+'.'),b);
      caught++;b.disabled=true;b.classList.add('caught');ping(caught);
      if(!y)tag.textContent=caught+' / '+target;
      if(y||caught===target)done(y?q.replace('?',fmt(ans)):'You caught '+caught+' fish!');
    },'ax-fish');
    fish.style.setProperty('--i',i);
    fish.innerHTML=`<svg viewBox="0 0 120 72" aria-hidden="true"><path d="M90 36L116 9Q111 36 116 63Z" fill="#ff9548"/><path d="M30 15L65 1L76 20M47 51L74 69L79 50" fill="#dd7932"/><path d="M3 36Q40 -18 101 36Q40 90 3 36Z" fill="currentColor" stroke="#ffebad" stroke-width="2"/></svg>${y?'<b>'+fmt(value)+'</b>':''}`;
    fish.setAttribute('aria-label',y?'Catch '+fmt(value):'Fish '+(i+1));
  });
});

register('pizza','Count toppings|Halves and quarters|Fraction names|Eighths|Equivalent fractions|Add fractions|Subtract fractions',
({y,r,at,ask,scene,make,btn,seq,bar,hint,caption,done,miss,ping})=>{
  const parts=at(6,4,4,8,8,8,8);
  const target=at(r+1,...[[2,1,3,4,2],[1,2,3,2,4],[3,6,5,2,7],[3,6,5,2,7],[3,4,5,2,7],[3,6,5,2,7]].map(a=>a[r]));
  const order=at(target+' '+(target===1?'slice':'slices'),['half','one quarter','three quarters','all','two quarters'][r],
    ['one quarter','one half','three quarters','two fourths','one whole'][r],target+'/8',
    ['6/16','3/4','10/16','1/4','14/16'][r],
    ['1/4 + 1/8','1/4 + 2/8','3/8 + 1/4','1/8 + 1/8','1/2 + 3/8'][r],
    ['7/8 − 1/2','1 − 1/4','3/4 − 1/8','5/8 − 3/8','1 − 1/8'][r]);
  ask(y?'Add tomatoes to '+order+' of the pizza.':'Add tomatoes to '+order+'.');
  const wheel=make(scene,'div','','ax-pie');
  wheel.style.setProperty('--slice',360/parts+'deg');
  let count=0;
  const controls=bar();
  const label=make(controls,'strong','0 of '+parts+' slices');
  seq(parts,i=>{
    const angle=(i+.5)*2*Math.PI/parts;
    const b=btn(wheel,'+',b=>{
      const add=b.getAttribute('aria-pressed')!=='true';
      b.setAttribute('aria-pressed',String(add));b.textContent=add?'':'+';
      count+=add?1:-1;ping(count);hint('');
      label.textContent=count+' of '+parts+' slices';
    });
    b.setAttribute('aria-label','Tomato on slice '+(i+1));b.setAttribute('aria-pressed','false');
    b.style.left=(50+35*Math.sin(angle))+'%';b.style.top=(50-35*Math.cos(angle))+'%';
  });
  btn(controls,'Serve pizza',()=>count===target?done(y?order+' of the pizza is '+count+' of '+parts+' slices.':'You topped '+count+' slices!'):
    miss((y>3?'Use eighths. ':'')+(count<target?'Add more tomatoes.':'Tap a tomato to take it off.')),'primary');
});

register('market','Pay with tokens|Count coins|Give change|Price per item|Add purchases|Sale prices|Compare unit costs',
ui=>{
  const {y,r,at,random,ask,scene,make,bar,btn,caption,ping,done,miss,hint}=ui;
  // Keep money as integer cents through every operation.
  const qty=r+2,price=25*(3+r+random(2)),rate=10*(r+1),diff=10*(r+2);
  const base=200*(r+3),money=n=>'$'+(n/100).toFixed(2);
  const target=at(r+1,[10,25,45,70,85][r],500-price,qty*price,qty*price+135,base*(100-rate)/100,diff);
  const items=at(['Apples · '+target+(target===1?' token':' tokens')],['Juice · '+target+'c'],['Snack · '+money(price),'Paid · $5.00'],
    [qty+' apples × '+money(price)],[qty+' rolls × '+money(price),'Juice · $1.35'],['Bag · '+money(base),'Save '+rate+'%'],
    ['A · '+qty+' for '+money(qty*price),'B · '+(qty+1)+' for '+money((price+diff)*(qty+1))]);
  const q=at('Pay one token for each apple.','Pay the exact price.','Give the customer the correct change.','Pay for all the apples.','Pay for the rolls and juice.','Pay the discounted price.','How much less does one item cost in pack A?');
  ask(q,items.join('. ')+'. '+q);
  const receipt=make(scene,'div','','ax-receipt');
  make(receipt,'strong','Market stall');
  items.forEach(line=>make(receipt,'div',line));
  const total=make(receipt,'b');
  if(!y){
    const fruit=bar('ax-fruit',receipt);
    for(let i=0;i<target;i++)ui.photo(fruit,'apple');
  }
  const paid=[];
  const coins=bar('ax-coins');
  const controls=bar();
  const undo=btn(controls,'Undo',()=>{paid.pop();update();});
  const sum=()=>paid.reduce((a,b)=>a+b,0);
  function update(){
    undo.disabled=!paid.length;hint('');
    total.textContent=(y===2?'Change':y===6?'Difference':'Paid')+' · '+(y?money(sum()):paid.length+(paid.length===1?' token':' tokens'));
  }
  for(const coin of y===0?[1]:y===1?[5,10,20,50]:[5,10,20,50,100,200]){
    btn(coins,!y?'+ 1 token':coin<100?coin+'c':'$'+coin/100,()=>{
      if(sum()+coin>target+400 || paid.length>=250)return miss('Take a coin back with Undo.');
      paid.push(coin);update();ping(paid.length%6);
    },y?'ax-coin':'');
  }
  btn(controls,y===2?'Give change':y===6?'Check difference':'Pay now',()=>{
    if(sum()!==target)return miss(at('Count one token for each apple.','Count the cents on each coin.','Subtract the snack price from $5.','Multiply the price by the number of apples.','Multiply first, then add the juice.','Subtract the discount from the original price.','Divide each pack price by its item count, then subtract.')+' '+(sum()>target?'Try less.':'Try more.'));
    done(at(target===1?'One token for one apple.':target+' tokens for '+target+' apples.',target+' cents paid.','$5.00 − '+money(price)+' = '+money(target),qty+' × '+money(price)+' = '+money(target),qty+' × '+money(price)+' + $1.35 = '+money(target),money(base)+' − '+money(base-target)+' = '+money(target),money(price+diff)+' − '+money(price)+' = '+money(diff)+' per item.'));
  },'primary');
  update();
});
})();
