// Selective Mathematical Reasoning. The question, working and diagrams all
// come from one set of quantities. The method key also selects Masrur's cues.
(() => {
  const courses={
    sel_number:'swap digit',sel_estimation:'estimate add subtract low',
    sel_multiplication:'times square order',sel_division:'divideint pack budget',
    sel_factors:'prime factor lcm',sel_fraction_sense:'equiv simplify compare part mid',
    sel_fraction_addsub:'unitsum sum diff',sel_fraction_multdiv:'product divide of recover remain',
    sel_decimals:'convert decfrac decimal dectimes',sel_prob_stats:'chance mean without missing twice',
    sel_perimeter_area:'perimeter cut area',sel_volume3d:'section surface paint volume tank',
    sel_measure_time:'clock time length mass',sel_coords_scale:'map point reflect mapback',
    sel_integers:'negative int temp',sel_ratio_percent:'scaleup gap reverse share percent',
    sel_problem_solving:'remain recover pack budget balance average',sel_exponents_order:'order power square root',
    sel_number_enrichment:'binary digit',sel_logic_venn:'venn union overlap',
    sel_rational_numbers:'mid negative compare between',sel_solid_views:'views section surface paint',
    sel_comparative_graphs:'charts graph table',sel_density_fractions:'between mid compare',
    sel_unit_fractions:'unit unitback unitsum',sel_fractions_decimals:'decfrac convert compare',
    sel_percent_patterns:'percentstep percent reverse repeat',
    number:'add subtract times divideint order', fractions:'part equiv simplify compare improper sum diff product divide of recover remain',
    decimals:'decimal decsub dectimes money',percentage:'percent discount reverse',ratio:'scaleup share gap',
    powers:'square root power',algebra:'solve both',rate:'speed travel',volume:'volume tank surface',
    geometry:'around line',data:'graph chance mean',
    wordproblems:'pack balance remain',
    numeration:'digit round low',rounding:'round estimate low',
    evenodd:'even odd',factors:'factor lcm',patterns:'grow pattern',
    fractiondecimal:'convert decfrac equiv',money:'money discount budget',
    mean:'mean missing',probability:'chance without',coordinates:'point reflect',
    symmetry:'reflect rotate',angles:'line triangle',perimeterarea:'area perimeter',
    measurement:'length mass',elapsed:'clock time',graphs:'graph table',
    scale:'map mapback',equations:'back solve',operations:'times divideint add subtract',integers:'temp negative',
    ratiopercent:'percent share scaleup',
    sel_multistep:'budget pack average balance',sel_rate:'average speed travel',
    sel_fraction:'share of gap recover remain',sel_percent:'profit discount reverse repeat percent',
    sel_geometry:'triangle perimeter area cut around line',sel_data:'mean missing graph table',sel_probability:'without twice',
    sel_algebra:'pattern back solve balance both',sel_time:'calendar clock time',sel_measure:'tank volume length mass',
    sel_patterns:'pattern square grow',sel_spatial:'point reflect rotate views section paint'
  };
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const frac=(a,b)=>{const g=gcd(a,b);return b===g?String(a/g):a/g+'/'+b/g};
  const decimal=n=>String(+n.toFixed(5));
  const cash=n=>'$'+(n/100).toFixed(2);
  const fmt=n=>n.toLocaleString('en-AU');
  const time=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  function shuffle(list){
    const copy=[...list];
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  }
  // Distractors use the same representation, including mixed numbers, times
  // and currency. A fraction is always reduced before testing uniqueness.
  function options(value,extra=[]){
    const s=String(value),pool=new Set(extra.map(String));
    const f=s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/),pt=s.match(/^\((-?\d+), (-?\d+)\)$/);
    if(f&&!f[1]){
      const num=Number(f[2]),den=Number(f[3]);
      if(den>3)pool.add(frac(den-num,den));
      pool.add(frac(num,den+1));
      if(den>num+1)pool.add(frac(num,den-1));
    }
    for(const d of [1,-1,2,-2,3,4,5,6,7,8]){
      if(pt){pool.add('('+(+pt[1]+d)+', '+(+pt[2]-d)+')');continue}
      if(f){
        const den=+f[3],a=(+f[1]||0)*den+Number(f[2])+d;
        if(a<=0)continue;
        if(f[1]){
          if(a>den&&a%den)pool.add(Math.floor(a/den)+' '+frac(a%den,den));
        }else if(a<den)pool.add(frac(a,den));
        continue;
      }
      if(s.includes(':')){const [h,m]=s.split(':').map(Number);pool.add(time(h*60+m+d*5));continue}
      if(s.startsWith('$')){const c=Math.round(Number(s.slice(1))*100)+d*25;if(c>=0)pool.add(cash(c));continue}
      const num=Number(s),v=num+d*(Number.isInteger(num)?1:.1);
      if(v>=0||num<0)pool.add(decimal(v));
    }
    if(f)for(let k=1;k<10;k++)pool.add(f[1]?f[1]+' '+frac(k,11):frac(k,11));
    pool.delete(s);
    return shuffle([s,...[...pool].slice(0,3)]);
  }
  function build(method,n){
    const a=n%9+2,b=Math.floor(n/9)%7+2,c=n%7+3;
    const d=3+n%8,u=1+Math.floor(n/8)%(d-1),p=2+n%4;
    const r=5+n%17,v=2+Math.floor(n/17)%8;
    const x=12+n,y=3+n%11;
    const bar=(...rows)=>({type:'bar',rows});
    // Each row contains a prompt, answer and one line of working per cue.
    switch(method){
      case 'part':return ['What fraction of the bar is shaded? Give the simplest form.',frac(u,d),
        d+' equal parts',u+' shaded parts',gcd(u,d)===1?'Shaded fraction = '+frac(u,d):u+'/'+d+' = '+frac(u,d),bar([d,u])];
      case 'equiv':return [`Fill the gap. ${u}/${d} = ?/${d*b}`,u*b,
        `${d*b} ÷ ${d} = ${b}`,`${d} × ${b} = ${d*b}`,`${u} × ${b} = ${u*b}`,bar([d,u],[d*b,u*b])];
      case 'simplify':{
        const g=gcd(d*b,u*b);
        return [`Simplify ${u*b}/${d*b}.`,frac(u,d),`Common factors include ${b}`,`${u*b} ÷ ${g} = ${u*b/g}   ·   ${d*b} ÷ ${g} = ${d*b/g}`,`Simplest form = ${frac(u,d)}`,bar([d*b,u*b],[d*b/g,u*b/g])];
      }
      case 'compare':{
        const e=d+1,h=1+Math.floor(n/3)%d,j=u*e,k=h*d;
        return [`Which fraction is greater, ${u}/${d} or ${h}/${e}? Choose the greater value in simplest form.`,j>k?frac(u,d):frac(h,e),
          `${d} × ${e} = ${d*e}`,`${u}/${d} = ${j}/${d*e}   ·   ${h}/${e} = ${k}/${d*e}`,`${Math.max(j,k)} > ${Math.min(j,k)}`,bar([d,u],[e,h]),[j>k?frac(h,e):frac(u,d)]];
      }
      case 'improper':{
        const m=d*b+u;
        return [`Write ${m}/${d} as a mixed number.`,b+' '+frac(u,d),`${m} ÷ ${d} = ${b} remainder ${u}`,`${b} wholes = ${b*d}/${d}`,`${b} + ${frac(u,d)} = ${b} ${frac(u,d)}`,bar([d,u])];
      }
      case 'unitsum':case 'sum':case 'diff':{
        if(method==='unitsum'){
          const k=n%23+3;
          return [`What is 1/${k} + 1/${2*k}?`,frac(3,2*k),`Common denominator = ${2*k}`,`1/${k} = 2/${2*k}`,`2/${2*k} + 1/${2*k} = ${frac(3,2*k)}`,bar([2*k,2],[2*k,3])];
        }
        const plus=method==='sum',h=plus?1:2*u+1,j=plus?2*u+h:h-2*u;
        return [plus?`What is ${u}/${d} + 1/${2*d}?`:`What is ${h}/${2*d} − ${u}/${d}?`,frac(j,2*d),
          `Common denominator = ${2*d}`,`${u}/${d} = ${2*u}/${2*d}`,plus?`${2*u}/${2*d} + 1/${2*d} = ${frac(j,2*d)}`:`${h}/${2*d} − ${2*u}/${2*d} = ${frac(j,2*d)}`,bar([2*d,plus?2*u:h],[2*d,j])];
      }
      case 'product':case 'divide':{
        const div=method==='divide',e=b+1,h=div?e:b,j=div?b:e;
        return [div?`Calculate ${u}/${d} ÷ ${h}/${j}.`:`What is ${u}/${d} of ${b}/${e}?`,frac(u*b,d*e),
          div?`Keep ${u}/${d}`:`${u}/${d} × ${b}/${e}`,div?`${u}/${d} × ${b}/${e}`:`${u} × ${b} = ${u*b}   ·   ${d} × ${e} = ${d*e}`,`${u*b}/${d*e} = ${frac(u*b,d*e)}`,bar([d,u],[d*e,u*b])];
      }
      case 'of':return [`A school has ${d*x} students. ${u}/${d} of them cycle to school. How many cycle?`,x*u,
        `${d} equal groups`,`${d*x} ÷ ${d} = ${x}`,`${x} × ${u} = ${x*u}`,bar([d,u])];
      case 'recover':return [`${u}/${d} of a collection is ${u*x} cards. How many cards are in the whole collection?`,d*x,
        `${u} parts = ${u*x}`,`${u*x} ÷ ${u} = ${x}`,`${x} × ${d} = ${d*x}`,bar([d,u])];
      case 'remain':{
        const total=d*b*r,left=(d-u)*b*r,used=left/b;
        return [`A shop sells ${u}/${d} of its ${total} books, then 1/${b} of the remainder. How many books are left?`,left-used,
          `${total} × ${d-u}/${d} = ${left}`,`${left} ÷ ${b} = ${used}`,`${left} − ${used} = ${left-used}`,bar([d,d-u],[b,b-1])];
      }
      case 'add':{
        const j=300+13*n,h=100*b;
        return [`Find ${j} + ${h-a} mentally.`,j+h-a,`${h-a} + ${a} = ${h}`,`${j} + ${h} = ${j+h}`,`${j+h} − ${a} = ${j+h-a}`];
      }
      case 'times':return [`Calculate ${x} × ${10+a}.`,x*(10+a),`${10+a} = 10 + ${a}`,`${x} × 10 = ${10*x}   ·   ${x} × ${a} = ${x*a}`,`${10*x} + ${x*a} = ${x*(10+a)}`];
      case 'order':return [`Calculate ${x} + ${b} × (${r+a} − ${a}).`,x+b*r,`${r+a} − ${a} = ${r}`,`${b} × ${r} = ${b*r}`,`${x} + ${b*r} = ${x+b*r}`];
      case 'pack':{
        const total=x*a,l=Math.floor(total/c),rem=total%c;
        return [`There are ${x} packs of ${a} badges. Each box holds at most ${c} badges. How many boxes are needed to repack them all?`,Math.ceil(total/c),`${x} × ${a} = ${total}`,`${total} ÷ ${c} = ${l} remainder ${rem}`,rem?`${l} + 1 = ${l+1} boxes`:`${l} full boxes, none left over`];
      }
      case 'digit':{
        const j=2+n%5,m=10**j,num=(11+n)*m+(n*37+12)%m;
        return [`What is the value of the digit in the ${['','','hundreds','thousands','ten-thousands','hundred-thousands','millions'][j]} place of ${fmt(num)}?`,(11+n)%10*m,`Place ${j+1} from the right`,`Digit = ${(11+n)%10}   ·   Unit = ${fmt(m)}`,`${(11+n)%10} × ${fmt(m)} = ${fmt((11+n)%10*m)}`];
      }
      case 'swap':{
        const h=n%7+2,k=1+Math.floor(n/7)%(h-1),num=h*1000+k*10+n%10;
        return [`The thousands and tens digits in ${fmt(num)} swap places. How much smaller is the new number?`,990*(h-k),`${h*1000} + ${k*10} = ${h*1000+k*10}`,`${k*1000} + ${h*10} = ${k*1000+h*10}`,`${h*1000+k*10} − ${k*1000+h*10} = ${990*(h-k)}`];
      }
      case 'round':case 'estimate':case 'low':{
        const unit=10**(1+n%3),lo=x*unit,z=lo+Math.floor(unit*((n*23%87)+6)/100),j=lo+r*unit+Math.floor(unit*.68),round=q=>Math.round(q/unit)*unit;
        if(method==='low')return [`What is the smallest whole number that rounds to ${fmt(lo)} to the nearest ${fmt(unit)}? Round halfway values up.`,lo-unit/2,`${unit} ÷ 2 = ${unit/2}`,`${lo} − ${unit/2} = ${lo-unit/2}`,`${lo-unit/2} rounds up to ${lo}`];
        if(method==='estimate')return [`Round each number to the nearest ${unit}, then estimate ${fmt(z)} + ${fmt(j)}.`,round(z)+round(j),`${z} → ${round(z)}`,`${j} → ${round(j)}`,`${round(z)} + ${round(j)} = ${round(z)+round(j)}`];
        return [`Round ${fmt(z)} to the nearest ${fmt(unit)}.`,round(z),`${lo} to ${lo+unit}`,`Halfway = ${lo+unit/2}`,`${z} → ${round(z)}`,null,[lo,lo+unit,lo+unit*2,lo-unit]];
      }
      case 'even':return [`How many even numbers are there from ${2*x-1} to ${2*x+2*r}, inclusive?`,r+1,`Start at ${2*x}`,`(${2*x+2*r} − ${2*x}) ÷ 2 = ${r}`,`${r} + 1 = ${r+1}`];
      case 'odd':{
        const m=2*x+1;return [`Three consecutive odd numbers add to ${3*m}. What is the largest?`,m+2,`Gap = 2`,`${3*m} ÷ 3 = ${m}`,`${m} + 2 = ${m+2}`,null,[m,m-2,m+4]];
      }
      case 'factor':case 'lcm':{
        const j=a*b,k=(a+1)*b;
        const factors=q=>seq(q,i=>i+1).filter(i=>!(q%i)).join(', ');
        if(method==='factor')return [`Find the greatest common factor of ${j} and ${k}.`,b,`${j} → ${factors(j)}`,`${k} → ${factors(k)}`,`Greatest shared factor = ${b}`];
        return [`Two bells ring together. One rings every ${j} minutes, the other every ${k} minutes. In how many minutes will they next ring together?`,j*k/b,`First shared multiple of ${j} and ${k}`,`Greatest common factor = ${b}`,`${j} × ${k} ÷ ${b} = ${j*k/b}`];
      }
      case 'pattern':{
        const pos=a+7;return [`The sequence ${x}, ${x+c}, ${x+2*c}, … increases by a constant amount. Find term ${pos}.`,x+(pos-1)*c,`${x+c} − ${x} = ${c}`,`${pos} − 1 = ${pos-1} jumps`,`${x} + ${pos-1} × ${c} = ${x+(pos-1)*c}`];
      }
      case 'grow':return [`The jumps grow by the same amount each time. What comes next? ${x}, ${x+c}, ${x+2*c+b}, ${x+3*c+3*b}, …`,x+4*c+6*b,
        `Jumps of ${c}, ${c+b}, ${c+2*b}`,`Next jump = ${c+2*b} + ${b} = ${c+3*b}`,`${x+3*c+3*b} + ${c+3*b} = ${x+4*c+6*b}`];
      case 'root':case 'square':{
        const j=n+4;
        return method==='square'?[`A square mosaic has ${j} tiles on each side. How many tiles cover the whole square?`,j*j,`${j} rows of ${j}`,`${j} × ${j} = ${j*j}`,`${j}² = ${j*j} tiles`]:
          [`A square garden has area ${j*j} m². How long is a side in metres?`,j,`Side × side = ${j*j}`,`${j} × ${j} = ${j*j}`,`√${j*j} = ${j} m`];
      }
      case 'power':return [`Evaluate ${a}³ + ${r}².`,a**3+r*r,`${a} × ${a} × ${a}   +   ${r} × ${r}`,`${a}³ = ${a**3}   ·   ${r}² = ${r*r}`,`${a**3} + ${r*r} = ${a**3+r*r}`];
      case 'decimal':case 'decsub':{
        const j=503+17*n,h=r*8+5,plus=method==='decimal',z=plus?j+h:j-h,sign=plus?'+':'−';
        return [`Calculate ${decimal(j/100)} ${sign} ${decimal(h/100)}.`,decimal(z/100),`${j}/100 ${sign} ${h}/100`,`${j} ${sign} ${h} = ${z}`,`${z} ÷ 100 = ${decimal(z/100)}`];
      }
      case 'dectimes':{
        const h=x*10+u;return [`Calculate ${decimal(h/10)} × ${c/10}.`,decimal(h*c/100),'1 + 1 = 2 decimal places',`${h} × ${c} = ${h*c}`,`${h*c} ÷ 100 = ${decimal(h*c/100)}`];
      }
      case 'convert':case 'decfrac':{
        const e=[4,5,10,20,25,50,100][n%7],j=1+Math.floor(n/7)%(e-1),h=100/e;
        return method==='convert'?[`Write ${j}/${e} as a decimal.`,decimal(j/e),`100 ÷ ${e} = ${h}`,`${j}/${e} = ${j*h}/100`,`${j*h} ÷ 100 = ${decimal(j/e)}`,bar([e,j])]:
          [`Write ${((n%99+1)/100).toFixed(2)} as a fraction in simplest form.`,frac(n%99+1,100),'2 decimal places',`${n%99+1}/100`,`Divide both by ${gcd(n%99+1,100)} → ${frac(n%99+1,100)}`,bar([100,n%99+1])];
      }
      case 'percent':case 'discount':case 'reverse':case 'profit':{
        const cost=20*x,rate=5*a,save=x*a,one=decimal(cost/100);
        if(method==='percent')return [`What is ${rate}% of ${cost}?`,save,`100% = ${cost}`,`1% = ${cost} ÷ 100 = ${one}`,`${rate}% = ${one} × ${rate} = ${save}`,bar([20,a])];
        if(method==='discount')return [`A bike costs $${cost} before a ${rate}% discount. What is the sale price in dollars?`,cost-save,`${rate}% = ${rate}/100`,`$${cost} × ${rate}/100 = $${save}`,`$${cost} − $${save} = $${cost-save}`,bar([20,20-a])];
        if(method==='profit')return [`A shop buys a table for $${cost} and sells it for $${cost+save}. What is its percentage profit?`,rate,`$${cost+save} − $${cost} = $${save}`,`Profit ÷ cost = ${save}/${cost}`,`${save}/${cost} × 100 = ${rate}%`];
        return [`After a ${rate}% discount, a bike costs $${cost-save}. What was its original price in dollars?`,cost,`100% − ${rate}% = ${100-rate}%`,`1% = ${cost-save} ÷ ${100-rate} = ${one}`,`100% = ${one} × 100 = $${cost}`,bar([20,20-a])];
      }
      case 'share':case 'scaleup':case 'gap':{
        const h=a+b,j=a+h,ratio=a+':'+h;
        if(method==='share')return [`Two teams share ${j*x} points in the ratio ${ratio}. How many points does the second team get?`,h*x,`${a} + ${h} = ${j} parts`,`${j*x} ÷ ${j} = ${x}`,`${x} × ${h} = ${h*x}`,bar([j,h])];
        if(method==='scaleup')return [`Red and blue beads are in the ratio ${ratio}. There are ${a*x} red beads. How many blue beads are there?`,h*x,`${a} parts = ${a*x}`,`${a*x} ÷ ${a} = ${x}`,`${x} × ${h} = ${h*x}`,bar([j,a])];
        return [`The ratio of red to blue beads is ${ratio}. There are ${b*x} more blue beads than red. How many beads are there altogether?`,j*x,`${h} − ${a} = ${b} parts`,`${b*x} ÷ ${b} = ${x}`,`${j} × ${x} = ${j*x}`,bar([j,a])];
      }
      case 'solve':return [`Solve for x.   ${a}x + ${r} = ${a*x+r}`,x,`${a}x = ${a*x+r} − ${r} = ${a*x}`,`x = ${a*x} ÷ ${a} = ${x}`,`${a} × ${x} + ${r} = ${a*x+r}`];
      case 'both':return [`Find x.   ${a+b}x + ${c} = ${b}x + ${a*x+c}`,x,`${a}x + ${c} = ${a*x+c}`,`${a}x = ${a*x+c} − ${c} = ${a*x}`,`x = ${a*x} ÷ ${a} = ${x}`];
      case 'back':return [`I add ${r} to a number, then multiply the result by ${a}. I get ${(x+r)*a}. What was my number?`,x,`End = ${(x+r)*a}`,`${(x+r)*a} ÷ ${a} = ${x+r}`,`${x+r} − ${r} = ${x}`];
      case 'speed':case 'travel':case 'average':{
        const speed=4*(n%25+8),minutes=15*(1+n%3),h=b+minutes/60;
        if(method==='speed')return [`A train travels ${speed*c} km in ${c} hours. What is its average speed in km/h?`,speed,`${speed*c} km in ${c} h`,`${speed*c} ÷ ${c} = ${speed}`,`${speed} × ${c} = ${speed*c} km`];
        if(method==='travel')return [`A coach travels at ${speed} km/h for ${b} h ${minutes} min. How many kilometres does it travel?`,speed*h,`${b} hours + ${minutes} minutes`,`${b} + ${minutes}/60 = ${h} h`,`${speed} × ${h} = ${speed*h} km`];
        const first=(speed-4)*b,last=speed+4*b;
        return [`A van covers ${first} km in ${b} hours and ${last} km in the next hour. What is its average speed for the trip in km/h?`,speed,`${first} + ${last} = ${first+last} km`,`${b} + 1 = ${b+1} hours`,`${first+last} ÷ ${b+1} = ${speed} km/h`];
      }
      case 'volume':case 'tank':case 'surface':case 'views':{
        const z=x*a*c;
        if(method==='volume')return [`A box measures ${x} cm by ${a} cm by ${c} cm. What is the volume in cm³?`,z,`${x} × ${a} = ${x*a} cm²`,`${c} layers`,`${x*a} × ${c} = ${z} cm³`];
        if(method==='tank')return [`A tank measures ${10*x} cm by ${10*a} cm by ${10*c} cm inside. How many litres does it contain when three quarters full?`,z*.75,`${10*x} × ${10*a} × ${10*c} = ${z*1000} cm³`,`${z*1000} × 3/4 = ${z*750} cm³`,`${z*750} ÷ 1,000 = ${z*.75} L`,bar([4,3])];
        if(method==='views')return [`A solid stack is ${x} cubes wide, ${a} deep and ${c} high. Remove ${r} cubes from the top layer. How many remain?`,z-r,`${x} × ${a} = ${x*a}`,`${x*a} × ${c} = ${z}`,`${z} − ${r} = ${z-r}`];
        return [`A closed box measures ${x} cm by ${a} cm by ${c} cm. What is its total surface area in cm²?`,2*(x*a+a*c+c*x),`${x} × ${a} = ${x*a},  ${a} × ${c} = ${a*c},  ${c} × ${x} = ${c*x}`,`${x*a} + ${a*c} + ${c*x} = ${x*a+a*c+c*x}`,`2 × ${x*a+a*c+c*x} = ${2*(x*a+a*c+c*x)} cm²`];
      }
      case 'triangle':case 'around':case 'line':{
        const j=24+n%47,h=33+n%40;
        if(method==='triangle')return [`Two angles in a triangle are ${j}° and ${h}°. Find the third angle in degrees.`,180-j-h,'Triangle = 180°',`${j}° + ${h}° = ${j+h}°`,`180° − ${j+h}° = ${180-j-h}°`];
        if(method==='around')return [`Four angles around a point measure 120°, ${j}°, ${h}° and x°. Find x.`,240-j-h,'Full turn = 360°',`120° + ${j}° + ${h}° = ${120+j+h}°`,`360° − ${120+j+h}° = ${240-j-h}°`];
        const total=[5,6,9,10,12,15,18,20,30][n%9],small=1+Math.floor(n/9)%Math.floor((total-1)/2);
        return [`Two adjacent angles on a straight line are in the ratio ${small}:${total-small}. Find the larger angle in degrees.`,180/total*(total-small),'Straight line = 180°',`180° ÷ (${small} + ${total-small}) = ${180/total}°`,`${180/total}° × ${total-small} = ${180/total*(total-small)}°`,bar([total,total-small])];
      }
      case 'perimeter':case 'area':case 'cut':{
        const h=a+c;
        if(method==='perimeter')return [`A rectangle is ${x} m long and ${h} m wide. What is its perimeter in metres?`,2*(x+h),`Two sides of ${x} m and two of ${h} m`,`${x} + ${h} = ${x+h}`,`2 × ${x+h} = ${2*(x+h)} m`];
        if(method==='area')return [`A rectangular wall has ${h} rows of ${x} square tiles. Each tile covers 1 m². What area is tiled in m²?`,x*h,`${x} tiles per row`,`${h} rows`,`${x} × ${h} = ${x*h} m²`];
        return [`A ${c} m by ${a} m corner is cut out of a ${x} m by ${h} m lawn. What area remains in m²?`,x*h-c*a,`${x} × ${h} = ${x*h} m²`,`${c} × ${a} = ${c*a} m²`,`${x*h} − ${c*a} = ${x*h-c*a} m²`];
      }
      case 'mean':case 'missing':{
        const list=[x-a,x+a,x-c],t=3*x-c;
        if(method==='mean')return [`What is the mean of ${list.join(', ')} and ${x+c}?`,x,`${list.join(' + ')} + ${x+c} = ${x*4}`,'4 scores',`${4*x} ÷ 4 = ${x}`];
        return [`Four scores have a mean of ${x}. Three scores are ${list.join(', ')}. What is the fourth?`,x+c,`${x} × 4 = ${x*4}`,`${list.join(' + ')} = ${t}`,`${4*x} − ${t} = ${x+c}`];
      }
      case 'chance':case 'without':case 'twice':{
        const blue=a+b,red=c+v,total=blue+red,intro=`A bag holds ${blue} blue and ${red} red counters. `;
        if(method==='chance')return [intro+'What is the probability of drawing blue at random?',frac(blue,total),`${blue} blue`,`${blue} + ${red} = ${total}`,`${blue}/${total} = ${frac(blue,total)}`,bar([total,blue])];
        if(method==='without')return [intro+`After removing ${a} blue counters, what is the chance of drawing blue at random?`,frac(b,total-a),`${blue} − ${a} = ${b}`,`${total} − ${a} = ${total-a}`,`${b}/${total-a} = ${frac(b,total-a)}`,bar([total,blue],[total-a,b])];
        return [intro+'Two are drawn at random without replacement. What is the chance that both are blue?',frac(blue*(blue-1),total*(total-1)),`First blue = ${blue}/${total}`,`Next blue = ${blue-1}/${total-1}`,`${blue}/${total} × ${blue-1}/${total-1} = ${frac(blue*(blue-1),total*(total-1))}`,bar([total,blue],[total-1,blue-1])];
      }
      case 'graph':return [`Each square represents ${r} books. How many more books did Class A read than Class B?`,r*c,`1 square = ${r} books`,`${c+b} − ${b} = ${c} squares`,`${c} × ${r} = ${c*r} books`,{type:'graph',rows:[c+b,b]}];
      case 'table':return [`Use the price table. How much do ${x} pens and ${a} folders cost in dollars?`,x*b+a*c,`Pens $${b} each, folders $${c} each`,`${x} × ${b} = ${x*b}   ·   ${a} × ${c} = ${a*c}`,`$${x*b} + $${a*c} = $${x*b+a*c}`,{type:'table',rows:[b,c]}];
      case 'point':case 'reflect':case 'rotate':{
        const pt=(j,k)=>'('+j+', '+k+')',loc=pt(a,b),start='A point starts at '+loc+'. ';
        if(method==='point')return [start+`It moves ${c} units right and ${v} units up. Where does it finish?`,pt(a+c,b+v),`Start at ${loc}`,`x = ${a} + ${c} = ${a+c}`,`y = ${b} + ${v} = ${b+v}`,null,[pt(a-c,b+v),pt(a+c,b-v),pt(a-c,b-v)]];
        if(method==='reflect')return [start+`Reflect it in the line x = ${a+c}. Where does it land?`,pt(a+2*c,b),`${a+c} − ${a} = ${c}`,`x = ${a+c} + ${c} = ${a+2*c}`,`y = ${b}`,null,[pt(a-c,b),pt(a+c,b),pt(a,b+c)]];
        return [start+'Rotate it 90° anticlockwise about the origin. Where does it land?',pt(-b,a),`Start at ${loc}`,`Swap to ${pt(b,a)}`,`New point = ${pt(-b,a)}`,null,[pt(b,-a),pt(-a,-b),pt(b,a)]];
      }
      case 'length':return [`A ribbon is ${x} m long. Another is ${a*b} cm long. Find their combined length in centimetres.`,100*x+a*b,'1 m = 100 cm',`${x} × 100 = ${100*x} cm`,`${100*x} + ${a*b} = ${100*x+a*b} cm`];
      case 'mass':{
        const grams=x*a*10+r*10;
        return [`A tin of flour weighs ${decimal(grams/1000)} kg. The empty tin weighs ${r*10} g. The flour is divided equally among ${a} bags. How many grams go into each?`,x*10,`${decimal(grams/1000)} × 1,000 = ${grams} g`,`${grams} − ${r*10} = ${grams-r*10} g`,`${x*a*10} ÷ ${a} = ${x*10} g`];
      }
      case 'map':case 'mapback':{
        const unit=a*100,km=decimal(unit*x/1000);
        if(method==='map')return [`On a map 1 cm represents ${unit} m. How many kilometres does ${x} cm represent?`,km,`1 cm → ${unit} m`,`${x} × ${unit} = ${x*unit} m`,`${x*unit} ÷ 1,000 = ${km} km`];
        return [`A path is ${km} km long. On a map, 1 cm represents ${unit} m. How long is the path on the map in centimetres?`,x,`${km} × 1,000 = ${x*unit} m`,`1 cm → ${unit} m`,`${x*unit} ÷ ${unit} = ${x} cm`];
      }
      case 'clock':case 'time':{
        const start=385+3*n,trip=64+3*r,stop=a*3,end=start+trip+stop;
        if(method==='clock')return [`A bus leaves at ${time(start)}. It drives for ${trip} minutes and stops for ${stop} minutes. At what time does it finish?`,time(end),`${time(start)} → ${start} min`,`${start} + ${trip} + ${stop} = ${end}`,`${end} min → ${time(end)}`];
        return [`A class runs from ${time(start)} to ${time(end)} with a ${stop}-minute break. How many teaching minutes are there?`,trip,`${time(start)} → ${start} min   ·   ${time(end)} → ${end} min`,`${end} − ${start} = ${trip+stop} min`,`${trip+stop} − ${stop} = ${trip} min`];
      }
      case 'calendar':{
        const start=1+n%12,gap=2+Math.floor(n/12)%5,count=Math.floor((31-start)/gap);
        return [`A meeting occurs every ${gap} days. If the first is on ${start} March, how many meetings occur up to and including 31 March?`,count+1,`31 − ${start} = ${31-start} days`,`${31-start} ÷ ${gap} = ${count} remainder ${(31-start)%gap}`,`${count} + 1 = ${count+1} meetings`,{type:'calendar',start,gap}];
      }
      case 'money':{
        const price=125+5*n,paid=(Math.ceil(price*a/1000)+1)*1000;
        return [`You pay ${cash(paid)} for ${a} notebooks at ${cash(price)} each. How much change do you get?`,cash(paid-price*a),`${cash(price)} = ${price} cents`,`${a} × ${price} = ${a*price} cents`,`${paid} − ${a*price} = ${paid-price*a} cents = ${cash(paid-price*a)}`];
      }
      case 'budget':{
        const cost=a*r,extra=2+c,limit=cost+extra*v+1;
        return [`You have $${limit} and book ${a} tickets at $${r} each. How many extra tickets at $${extra} each can you afford?`,v,`${a} × $${r} = $${cost}`,`$${limit} − $${cost} = $${limit-cost}`,`${limit-cost} ÷ ${extra} = ${v} remainder 1`];
      }
      case 'temp':return [`It is −${a}°C. The temperature rises ${r} degrees, then falls ${b} degrees. What is the final temperature in °C?`,r-a-b,`Start at −${a}`,`−${a} + ${r} = ${r-a}`,`${r-a} − ${b} = ${r-a-b}`];
      case 'int':return [`Evaluate (−${a}) × (${b%2?'−':''}${r}) + ${c}.`,(b%2?1:-1)*a*r+c,b%2?'Two negatives → positive':'One negative → negative',`${a} × ${r} = ${a*r}`,`${(b%2?1:-1)*a*r} + ${c} = ${(b%2?1:-1)*a*r+c}`];
      case 'balance':return [`Two boxes hold ${2*x+r} cards in total. One holds ${r} more than the other. How many are in the smaller box?`,x,`Larger = smaller + ${r}`,`${2*x+r} − ${r} = ${2*x}`,`${2*x} ÷ 2 = ${x}`];
      case 'subtract':{
        const j=x*100+13,h=100*b;
        return [`Subtract ${h-a} from ${j} mentally.`,j-h+a,`${h-a} + ${a} = ${h}`,`${j} − ${h} = ${j-h}`,`${j-h} + ${a} = ${j-h+a}`];
      }
      case 'divideint':{
        const total=x*c,first=Math.floor(x/10)*10;
        return [`Calculate ${total} ÷ ${c} mentally.`,x,`${total} = ${first*c} + ${(x-first)*c}`,`${first*c} ÷ ${c} = ${first} and ${(x-first)*c} ÷ ${c} = ${x-first}`,`${first} + ${x-first} = ${x}`];
      }
      case 'prime':{
        const primes=[2,3,5,7,11,13,17],f=[primes[n%4],primes[1+Math.floor(n/4)%5],primes[2+Math.floor(n/20)%5]].sort((a,b)=>a-b);
        if(n%3===1)f.unshift(2);
        const v=f.reduce((a,b)=>a*b,1),count=new Set(f).size;
        return [`How many distinct prime factors does ${v} have?`,count,`${v} ÷ ${f[0]} = ${v/f[0]}`,`${v} = ${f.join(' × ')}`,`${[...new Set(f)].join(', ')} → ${count} distinct`];
      }
      case 'venn':case 'union':case 'overlap':{
        const l=r+c,k=a+v,m=b,total=l+k+m+c;
        const intro=`Of ${total} students, ${l+m} play tennis and ${k+m} play cricket. `;
        const venn={type:'venn',rows:[l,m,k,c]};
        if(method==='venn')return [intro+`If ${m} play both, how many play only tennis?`,l,`Tennis = ${l+m}`,`${l+m} − ${m} = ${l}`,`Tennis only = ${l}`,venn];
        if(method==='union')return [intro+`If ${m} play both, how many play neither sport?`,c,`${l+m} + ${k+m} = ${l+k+2*m}`,`${l+k+2*m} − ${m} = ${l+k+m}`,`${total} − ${l+k+m} = ${c}`,venn];
        return [intro+`If ${c} play neither, how many play both sports?`,m,`${total} − ${c} = ${total-c}`,`${l+m} + ${k+m} = ${l+k+2*m}`,`${l+k+2*m} − ${total-c} = ${m}`,venn];
      }
      case 'mid':case 'between':{
        const h=d+2,j=u+1,k=1+Math.floor(n/7)%4;
        if(method==='mid')return [`Which fraction is exactly halfway between ${u}/${h} and ${j}/${h}?`,frac(u+j,2*h),`Equal pieces of size 1/${h}`,`(${u} + ${j}) ÷ (2 × ${h})`,`Midpoint = ${frac(u+j,2*h)}`,bar([h,u],[2*h,u+j])];
        const f=k+b,den=h*f;
        return [`How many different whole numbers can replace N so that ${u}/${h} < N/${den} < ${j}/${h}?`,f-1,`${u*f}/${den} to ${j*f}/${den}`,`${j*f} − ${u*f} = ${f}`,`${f} − 1 = ${f-1}`];
      }
      case 'unit':return [`What is 1/${d} of ${d*x} marbles?`,x,`${d} equal groups`,`${d*x} ÷ ${d} = ${x}`,`1 group = ${x} marbles`,bar([d,1])];
      case 'unitback':return [`One share of ${x} apples is 1/${d} of a harvest. How many apples were picked?`,d*x,`1 part = ${x}`,`Whole = ${d} parts`,`${d} × ${x} = ${d*x}`,bar([d,1])];
      case 'repeat':{
        const j=5*a,h=20-a;
        return [`A laptop costs $${400*b}. Its price drops by ${j}% twice in a row. What is the final price in dollars?`,h*h*b,
          `100% − ${j}% = ${100-j}%`,`$${400*b} × ${100-j}/100 = $${20*h*b}`,`$${20*h*b} × ${100-j}/100 = $${h*h*b}`];
      }
      case 'percentstep':return [`A percentage increases by a fixed number of percentage points. It starts at ${r}%, then ${r+c}%, then ${r+2*c}%. What percentage is term ${b+1}?`,r+b*c,`${r+c} − ${r} = ${c} points`,`${b+1} − 1 = ${b} jumps`,`${r} + ${b} × ${c} = ${r+b*c}%`];
      case 'negative':{
        const l=-x,h=l+(a+b)*c;
        return [`A number line from ${l} to ${h} has ${a+b} equal intervals. Which number is ${a} intervals to the right of ${l}?`,l+a*c,`${h} − (${l}) = ${h-l}`,`${h-l} ÷ ${a+b} = ${c}`,`${l} + ${a} × ${c} = ${l+a*c}`];
      }
      case 'section':return [`A rectangular prism has a base ${x} cm by ${c} cm and height ${a} cm. A slice is made parallel to the base. What is the cross-sectional area in cm²?`,x*c,'Base → rectangle',`${x} cm by ${c} cm`,`${x} × ${c} = ${x*c} cm²`,{type:'prism',edges:[x,c,a]}];
      case 'paint':return [`A large cube is painted on all six sides, then cut into ${r**3} identical cubes, ${r} along each edge. How many small cubes have exactly two painted faces?`,12*(r-2),'12 edges, excluding corners',`${r} − 2 = ${r-2}`,`12 × ${r-2} = ${12*(r-2)}`];
      case 'binary':{
        const bits=x.toString(2),powers=seq(bits.length,i=>2**(bits.length-i-1));
        return [`What decimal number does ${bits} represent in binary?`,x,powers.join(', '),powers.filter((_,i)=>bits[i]==='1').join(' + '),`Total = ${x}`];
      }
      case 'charts':{
        const K=a+b,L=x+c;
        return ['The table shows visitors over two days. How many more visitors came to Park A in total than to Park B?',L-K+c+b,`Park A = ${L} + ${c+b} = ${L+c+b}`,`Park B = ${a} + ${b} = ${K}`,`${L+c+b} − ${K} = ${L+c+b-K}`,{type:'charts',rows:[L,c+b,a,b]}];
      }
      default:throw new Error('Missing reasoning method '+method);
    }
  }
  // Related lessons can share a skill. Offset their worked examples so
  // changing focus never repeats a question from the same topic.
  const exampleOffset={
    sel_estimation:1,sel_factors:1,sel_fraction_sense:1,sel_density_fractions:3,
    sel_ratio_percent:1,sel_measure:1,sel_measure_time:2,sel_time:1,sel_rate:1,
    sel_coords_scale:1,sel_data:1,sel_comparative_graphs:2,sel_multistep:1
  };
  const fractionSeeds=[18,9,12,20,10,24,27,19,36,29,44,26];
  function question(id,method,n){
    const [text,value,...rest]=build(method,n);
    const answer=String(value),steps=rest.slice(0,3),choices=options(answer,rest[4]);
    let diagram=rest[3];
    if(['volume','surface','views','tank','paint'].includes(method)){
      diagram={type:'prism',edges:method==='paint'?[5+n%17,5+n%17,5+n%17]:
        [12+n,n%9+2,n%7+3].map(k=>method==='tank'?10*k:k)};
    }
    if(method==='perimeter'||method==='area'||method==='cut'){
      diagram={type:'rectangle',w:12+n,h:n%9+2+n%7+3};
    }
    if(method==='triangle')diagram={type:'triangle',a:24+n%47,b:33+n%40};
    if(method==='calendar'&&diagram.start===10&&diagram.gap===3)choices.splice(0,4,...shuffle(['6','7','8','9']));
    return {id,method:method==='unitsum'?'sum':method,n,text,steps,diagram,answer,choices};
  }
  // Rotate through the topic's ordered strategies. Test rounds draw a fresh
  // sample and shuffle it, while practice keeps the teaching order.
  function set(topic,mode){
    const mixed=topic==='mixed',learn=mode==='learn',test=mode==='mock';
    const ids=shuffle(Object.keys(courses));
    const count=mixed?35:learn?(topic==='fractions'?12:10):20;
    const used=new Set();
    const items=seq(count,i=>{
      const id=mixed?ids[i]:topic,methods=courses[id].split(' ');
      const m=methods[mixed?Math.floor(Math.random()*methods.length):Math.floor(i*methods.length/count)];
      let seed=learn?(id==='fractions'?fractionSeeds[i]:m==='calendar'&&i===0?21:2+i*5+(exampleOffset[id]||0)):Math.floor(Math.random()*(test?80:20))+(!test?Math.floor(i/5)*15:0);
      for(let tries=0;tries<160;tries++){
        const q=question(id,m,seed);
        const signature=q.text+JSON.stringify(q.diagram);
        if(!used.has(signature)){used.add(signature);return q}
        seed=(seed+1)%90;
      }
      throw new Error('Insufficient variations for '+m);
    });
    return test?shuffle(items):items;
  }
  window.ReasoningModels={courses,question,set};
})();
