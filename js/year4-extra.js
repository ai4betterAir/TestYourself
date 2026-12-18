// Year 4 extension topics. All amounts used in arithmetic are integers
// (including cents, thousandths and minutes) until the final formatting step.
(() => {
  'use strict';
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
  const row=(...a)=>'<div class="gx-row">'+a.map(s=>'<span>'+s+'</span>').join('')+'</div>';
  const svg=(w,h,alt,body)=>'<svg role="img" aria-label="'+alt+'" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
  const txt=(x,y,s,z=15)=>'<text x="'+x+'" y="'+y+'" fill="#153859" text-anchor="middle" font-size="'+z+'">'+s+'</text>';
  const path=(s,c='#175581',fill='none')=>'<path d="'+s+'" stroke="'+c+'" fill="'+fill+'" stroke-width="2" stroke-linejoin="round"/>';
  const rect=(x,y,w,h,c='#a2e0ea')=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z','#175581',c);
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const frac=(a,b)=>{const k=gcd(a,b);return b===k?String(a/k):a/k+'/'+b/k;};
  const dec=(a,p=2)=>(a/(10**p)).toFixed(p);
  const num=a=>a.toLocaleString('en-AU');
  const small='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  function words(n){
    if(n<20)return small[n];
    if(n<100)return 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')[Math.floor(n/10)]+(n%10?'-'+small[n%10]:'');
    const d=n>=1000?1000:100;
    return words(Math.floor(n/d))+(d===100?' hundred':' thousand')+(n%d?(n%d<100?' and ':' ')+words(n%d):'');
  }
  const face=(n,d)=>'<div class="gx-strip" aria-label="'+n+' of '+d+'">'+seq(d,i=>'<i class="'+(i<n?'blue':'')+'"></i>').join('')+'</div>';
  const clock=t=>((Math.floor(t/60)%12)||12)+':'+String(t%60).padStart(2,'0')+(t%1440<720?' am':' pm');
  const gridName=(x,y)=>'ABCDEFGH'[x]+(y+1);
  function grid(x,y,line=false){
    return svg(255,235,'Grid with letters across and numbers upwards',seq(8,i=>txt(48+i*25,227,'ABCDEFGH'[i])+txt(19,202-i*25,i+1)+seq(8,j=>rect(36+i*25,185-j*25,25,25,x===i&&y===j?'#ffbd47':'#f3fbff')).join('')).join('')+(line?path('M136 4v210','#b3471c'):''));
  }
  function angle(a,labels=true){
    const point=(r,t)=>[157+r*Math.cos(t*Math.PI/180),142-r*Math.sin(t*Math.PI/180)];
    return svg(318,173,'Protractor with baseline BC and ray BA',
      path('M27 142A130 130 0 0 1 287 142Z','#317891','#f1faff')+
      seq(37,i=>path('M'+point(130,i*5)+'L'+point(i%2?123:117,i*5))+(i%6?'':txt(...point(100,i*5),i*5+'°',12))).join('')+
      path('M'+point(134,a)+'L157 142H294','#bd4b16')+
      (labels?txt(157,162,'B')+txt(303,147,'C')+txt(...point(143,a),'A'):''));
  }
  function net(i){
    const cube=seq(4,j=>rect(10+j*40,52,40,40)).join('')+rect(50,12,40,40)+rect(50,92,40,40);
    const box=rect(10,55,55,32)+rect(65,55,30,32)+rect(95,55,55,32)+rect(150,55,30,32)+rect(65,0,30,55)+rect(65,87,30,55);
    const prism=seq(3,j=>rect(14+j*54,55,54,35)).join('')+path('M68 55l27 -46.765L122 55ZM68 90l27 46.765L122 90Z','#175581','#ffcf72');
    const pyramid=rect(67,45,50,50)+path('M67 45l25 -42 25 42 42 25 -42 25 -25 42 -25 -42 -42 -25Z','#175581','#ffcf72')+rect(67,45,50,50);
    const cylinder=rect(14,49,Math.PI*44,45)+'<g fill="#ffcf72" stroke="#175581" stroke-width="2"><circle cx="83" cy="27" r="22"/><circle cx="83" cy="116" r="22"/></g>';
    const cone=path('M15 90L95 90A80 80 0 0 0 15 10Z','#175581','#a2e0ea')+'<circle cx="115" cy="90" r="20" fill="#ffcf72" stroke="#175581" stroke-width="2"/>';
    return svg(192,145,'An unfolded solid',[cube,box,prism,pyramid,cylinder,cone][i]);
  }
  function lineGraph(v){
    return svg(330,189,'Amounts for four days on a line graph',
      seq(6,i=>txt(22,158-i*28,5*i,13)+path('M40 '+(153-i*28)+'H304','#bfd6df')).join('')+
      path('M'+v.map((n,i)=>(50+i*80)+','+(153-5.6*n)).join('L'),'#007662')+
      v.map((n,i)=>'<circle cx="'+(50+80*i)+'" cy="'+(153-5.6*n)+'" r="5" fill="#b94e12"/>'+txt(50+i*80,181,['Mon','Tue','Wed','Thu'][i])).join(''));
  }
  function pie(k){
    const p=i=>[95+83*Math.sin(i*Math.PI/4),95-83*Math.cos(i*Math.PI/4)];
    return svg(190,190,'Circle split into eight equal sectors',seq(8,i=>path('M95 95L'+p(i)+'A83 83 0 0 1 '+p(i+1)+'Z','#175581',i<k?'#40b2df':'#ffe8ae')).join(''));
  }
  function make(op,g,r){
    const pick=a=>a[r(0,a.length-1)];
    function task(title,prompt,pic,ans,steps,others=[],decimal=false){
      const answer=String(ans),choices=[...new Set([answer,...others.map(String)])];
      if(choices.length<3&&Number.isInteger(+ans)){
        for(const offset of [1,-1,2,-2,10])if(+ans+offset>=0&&!choices.includes(String(+ans+offset)))choices.push(String(+ans+offset));
      }
      if(choices.length<3)throw Error('Choices: '+op+' '+g+' '+ans);
      const box=s=>'<div class="gx-model">'+s+'</div>';
      const frames=[box(pic),...steps.map(([,v])=>box(pic+'<div class="gx-hint">'+v+'</div>'))];
      return {g,op,key:'extra4-'+op+g,title,prompt,focus:prompt,decimal,answer,choices:choices.slice(0,3),frames,visual:frames[0],solved:frames[3],
        steps:steps.map(([label,sum])=>({label,sum:String(sum)}))};
    }
    if(op==='notation'){
      const n=r(11,95)*1000+r(0,9)*100+r(1,89);
      if(g===1)return task('Write a number name','Write this number in words and choose the matching name.',row(num(n)),words(n),
        [['Read the thousands.',words(Math.floor(n/1000))+' thousand'],['Read the last three digits.',words(n%1000)],['Join both parts.',words(n)]],[words(n+10),words(n-10)]);
      if(g===0)return task('Read a five-digit number','Write the number in digits.',row(words(n)),n,
        [['Separate the thousands.',num(n-n%1000)],['Write three digits for the rest.',String(n%1000).padStart(3,'0')],['Join the groups.',num(n)]],[n+100,n-100]);
      if(g<5){
        const d=10**(g-1),low=n-n%d,a=Math.round(n/d)*d;
        return task('Round and estimate','Round to the nearest '+num(d)+'.',row(num(n)+' ≈ ?'),
          a,[['Find the two nearby multiples.',num(low)+' and '+num(low+d)],['Find their midpoint.',num(low+d/2)],['At halfway, round up.',num(n)+' ≈ '+num(a)]],[a-d,a+d]);
      }
      if(g<8){
        const d=pick([25,50,125,250,1000])*(g===6?-1:1);
        return task('Repair a pattern','Which term is missing?',row(num(n),num(n+d),'?',num(n+3*d)),n+2*d,
          [['Compare consecutive terms.',d],['Repeat the jump.',num(n+2*d)],['Check the next term.',num(n+3*d)]],[n+d,n+3*d]);
      }
      const d=r(1,8),a=10*d+r(1,9),h=r(1,10);
      return task('Below zero','A freezer is at −'+a+' °C. It warms by '+(a+h)+' °C. What is the final temperature in °C?',row('−'+a,'0','?'),h,
        [['Reach zero first.',a+' °C'],['Find the remaining rise.',(a+h)+' − '+a],['Move above zero.',h+' °C']],[a+h,a+h+h]);
    }
    if(op==='strategies'){
      const d=pick([10,100,1000]),a=r(12,95);
      if(g<3){
        const k=g===2?r(2,8):1,b=k*d;
        return task('Scale by tens',g===0?'Find the product.':'Find the quotient.',row(g===0?a+' × '+d:num(a*b)+' ÷ '+b),g===0?a*d:a,
          [['Split the scale factor.',k+' × '+d],[g===0?'Shift the digits left.':'Divide by the power of ten.',g===0?num(a*d):a*k],['Check by multiplication.',a+' × '+b+' = '+num(a*b)]],g===0?[a*d/10,a*d*10]:[a*10,a+k]);
      }
      if(g<6){
        const x=r(1001,8999),m=r(2,9),h=x-x%1000;
        return task('Four digits by one','Find the product.',row(num(x)+' × '+m),x*m,
          [['Multiply the thousands.',num(h*m)],['Multiply the rest.',x%1000+' × '+m+' = '+num((x%1000)*m)],['Combine both parts.',num(x*m)]],[x*m-100,x*m+1000]);
      }
      if(g<8){
        const b=pick([25,50]),x=4*a;
        return task('Double and halve','What is the product?',row(x+' × '+b),x*b,
          [['Halve one factor and double the other.',x/2+' × '+b*2],['Do it again.',a+' × '+b*4],['The product stays the same.',num(x*b)]],[x*b/2,x*b+100]);
      }
      const x=r(122,886),m=r(3,9),h=100*Math.round(x/100);
      return task('Estimate a product','Round the first factor to the nearest hundred, then estimate.',row(x+' × '+m+' ≈ ?'),h*m,
        [['Round the larger factor.',x+' ≈ '+h],['Keep the number of groups.',m],['Multiply and check against the exact result.',h*m+' ≈ '+x*m]],[h*m+100,h*m-100]);
    }
    if(op==='rules'){
      const x=r(21,179),a=r(11,72),b=r(3,19);
      if(g<3){
        const t=x+a;
        return task('Balance the equation','Find the missing number.',row(g===0?'? + '+a+' = '+t:g===1?t+' − ? = '+a:'? + '+a+' = '+(t-b)+' + '+b),x,
          [['Work out the total.',t],['Remove the known part.',t+' − '+a+' = '+x],['Substitute to check.',x+' + '+a+' = '+t]],[x+10,t]);
      }
      const start=r(3,29),step=g<6?r(1,6):2*r(1,4)+1,m=r(2,3);
      const apply=n=>g<6?n+step:n%2?n+step:n*m;
      const u=apply(start),v=apply(u),w=apply(v);
      return task('Follow a decision rule','Start at '+start+'. Apply the rule three times. Where do you finish?',row(g<6?'Add '+step:'Odd → add '+step,g<6?'Repeat':'Even → × '+m),w,
        [[start+' goes to',u],[u+' goes to',v],[v+' goes to',w]],[u,v]);
    }
    if(op==='unlike'){
      if(g<3){
        const d=r(3,12),a=r(1,5),b=r(1,d-1),n=a*d+b;
        return task('Count beyond a whole','How many pieces of size 1/'+d+' make this amount?',row(a+' wholes',b+'/'+d),n,
          [['Count the pieces per whole.',d],['Multiply by the whole parts.',a+' × '+d+' = '+a*d],['Add the extra pieces.',a*d+' + '+b+' = '+n]],[a+b,n+d]);
      }
      const [d,e]=pick([[2,3],[2,5],[3,4],[3,6],[4,6],[4,8],[5,10],[6,9],[8,12],[5,6]]);
      const a=r(1,d-1),b=r(1,e-1),l=d*e/gcd(d,e),u=a*l/d,v=b*l/e,sub=g%2===0,flip=sub&&u<v;
      const left=a+'/'+d,right=b+'/'+e,expr=flip?right+' − '+left:left+(sub?' − ':' + ')+right,n=sub?Math.abs(u-v):u+v;
      return task('Use a common denominator','Calculate. Give a fraction or a whole number.',row(expr)+(flip?face(b,e)+face(a,d):face(a,d)+face(b,e)),frac(n,l),
        [['Find a shared multiple.',l],['Rename both fractions.',(flip?v:u)+'/'+l+(sub?' − ':' + ')+(flip?u:v)+'/'+l],['Combine and simplify.',n+'/'+l+' = '+frac(n,l)]],[frac(n+1,l),frac(n+2,l)]);
    }
    if(op==='places'){
      const n=r(101,9789),x=dec(n,3);
      if(g<2)return task('Thousandths','Which digit is in the thousandths place?',row(x),n%10,
        [['Read the tenths.',x[2]],['Read the hundredths.',x[3]],['Read the third decimal place.',x[4]]],[x[2],x[3]]);
      if(g<4){
        const d=pick([2,4,5,10,20,25,50,100]),a=r(1,d-1),c=a*100/d;
        return task('Change representation',g===2?'Write the fraction as a decimal.':'Which fraction matches the decimal?',row(g===2?a+'/'+d:dec(c)),g===2?dec(c):frac(a,d),
          [['Use hundredths.',g===2?'100 ÷ '+d+' = '+100/d:dec(c)+' = '+c+'/100'],[g===2?'Scale both parts.':'Divide both numbers by the same factor.',g===2?a+'/'+d+' = '+c+'/100':'Divide by '+gcd(c,100)],['Connect the two forms.',dec(c)+' = '+frac(a,d)]],g===2?[dec(c+1),dec(c-1)]:[frac(c+1,100),frac(c-1,100)],g===2);
      }
      if(g<6){
        const v=[x,dec(n-1,3),dec(n+10,3)];
        return task('Compare to three places','Which decimal is in the middle?',row(...(r(0,1)?v:v.reverse())),x,
          [['Use thousandths.',n-1+' • '+n+' • '+(n+10)],['Order the values.',dec(n-1,3)+' < '+x+' < '+dec(n+10,3)],['Choose the middle.',x]],v,true);
      }
      const precision=[0,1,2,2][g-6],d=10**(3-precision),m=Math.floor((n+d/2)/d);
      return task('Round a decimal','Round to '+['the nearest whole number','one decimal place','two decimal places'][precision]+'.',row(x+' ≈ ?'),dec(m,precision),
        [['Identify the rounding place.',['ones','tenths','hundredths'][precision]],['Check the next digit.',Math.floor(n/(d/10))%10],['Increase at 5 or above.',dec(m,precision)]],[dec(m+1,precision),dec(Math.max(0,m-1),precision),dec(m+2,precision)],true);
    }
    if(op==='decimalops'){
      const a=r(12,894),m=r(2,9);
      if(g<7){
        const times=g<3,n=times?a*m:a;
        return task('Calculate in hundredths','Give the answer as a decimal.',row(times?dec(a)+' × '+m:dec(a*m)+' ÷ '+m),dec(n),
          [['Convert to hundredths.',times?a:a*m],[times?'Multiply.':'Divide.',times?a+' × '+m+' = '+n:a*m+' ÷ '+m+' = '+n],['Return to decimal units.',dec(n)]],[dec(n+10),dec(n-1)],true);
      }
      const d=pick([3,6,7,8,9]),b=r(2,25)*d+r(1,d-1),n=Math.floor((200*b+d)/(2*d));
      return task('Round a quotient','Divide and round to two decimal places.',row(b+' ÷ '+d),dec(n),
        [['Find the whole part.',Math.floor(b/d)],['Read three decimal digits.',dec(Math.floor(1000*b/d),3)],['Use the third digit to round.',dec(n)]],[dec(n+1),dec(n-1)],true);
    }
    if(op==='scales'){
      if(g<6){
        const u=['cm','g','mL','°C','min','m'][g],d=pick([1,2,5,10]),a=r(1,15)*d,k=r(1,9),n=a+d*k;
        const ruler=svg(344,110,'Scale divided into ten equal intervals',
          path('M27 52H317')+seq(11,i=>path('M'+(27+29*i)+' 52v'+(i%5?10:19))).join('')+txt(27,94,a)+txt(317,94,a+10*d)+
          path('M'+(27+29*k)+' 9v34l-5 -8m5 8l5 -8','#ce4b0b')+txt(170,24,u));
        return task('Read a partial scale','Which value does the arrow mark in '+u+'?',ruler,n,
          [['Find the whole span.',(a+10*d)+' − '+a+' = '+10*d],['Divide by ten intervals.',d+' '+u+' per interval'],['Add the marked intervals.',a+' + '+k+' × '+d+' = '+n]],[n-d,n+d]);
      }
      const start=r(9,11)*60+r(1,59),finish=12*60+r(15,170),n=finish-start;
      return task('Cross midday','How many minutes pass?',row(clock(start),'→',clock(finish)),n,
        [['Count to noon.',720-start+' min'],['Count from noon.',finish-720+' min'],['Add both intervals.',n+' min']],[n+60,n-30]);
    }
    if(op==='construct'){
      const a=5*r(3,33);
      if(g===0){
        const labels=pick(['ABC','PQR','XYZ','DEF','LMN','RST','UVW','KLM']);
        const drawing=angle(a).replace('>A<','>'+labels[0]+'<').replace('>B<','>'+labels[1]+'<').replace('>C<','>'+labels[2]+'<').replace('baseline BC and ray BA','vertex '+labels[1]);
        return task('Name the angle','Which name puts the vertex in the middle?',drawing,'∠'+labels,
          [['Find the point where the rays meet.',labels[1]],['Read from one ray through the vertex.',labels.split('').join(' → ')],['Use the angle symbol.','∠'+labels]],['∠'+labels[1]+labels[0]+labels[2],'∠'+labels[0]+labels[2]+labels[1]]);
      }
      if(g<4)return task('Read a protractor','How many degrees is ∠ABC? Start at BC.',angle(a),a,
        [['Find the vertex.','B'],['Use the scale starting at C.','0° on the right'],['Follow BA to its mark.',a+'°']],[180-a,a+5,a-5]);
      if(g<6){
        const x=g===4?a:360-a;
        return task('Classify a turn','Which name fits the marked amount of turn?',row(x+'°'),x<90?'Acute':x===90?'Right':x<180?'Obtuse':'Reflex',
          [['Compare with a right angle.',x+'° '+(x<90?'<':x===90?'=':'>')+' 90°'],['Compare with a straight angle.',x+'° '+(x<180?'<':'>')+' 180°'],['Name the angle.',x<90?'Acute':x===90?'Right':x<180?'Obtuse':'Reflex']],['Acute','Right','Obtuse','Reflex']);
      }
      const w=r(5,17),h=g<8?w:r(2,w-1),area=w*h,p=2*(w+h),fromArea=g%2===0;
      return task('Recover the missing side','What is the missing side in cm?',row(g<8?'Square':'Rectangle',fromArea?'Area '+area+' cm²':'Perimeter '+p+' cm',g<8?'Side ?':'Width '+w+' cm'),h,
        g<8?[['All sides match.',4+' equal sides'],[fromArea?'Find a number times itself.':'Share the perimeter equally.',fromArea?h+' × '+h+' = '+area:p+' ÷ 4'],['Check the side.',h+' cm']]:
        [['Use the known width.',w+' cm'],[fromArea?'Divide area by width.':'Halve the perimeter, then subtract the width.',fromArea?area+' ÷ '+w:p+' ÷ 2 − '+w],['Check the missing length.',h+' cm']],[h+1,h-1]);
    }
    if(op==='symmetry'){
      const x=r(0,7),y=r(0,7),dx=x>3?-r(1,3):r(1,3),dy=y>3?-r(1,3):r(1,3);
      if(g<7){
        const mirror=g>=4,nx=mirror?7-x:x+dx,ny=mirror?y:y+dy;
        const route=Math.abs(dx)+(dx>0?' east':' west')+', '+Math.abs(dy)+(dy>0?' north':' south');
        return task(mirror?'Reflect a square':'Follow a grid reference',mirror?'Reflect the gold square across the red line. Where does it land?':'North is up. Move '+route+'. Where do you finish?',grid(x,y,mirror),gridName(nx,ny),
          [['Read the starting cell.',gridName(x,y)],[mirror?'Count the same distance on the other side.':'Move across first.',gridName(nx,y)],['Read column, then row.',gridName(nx,ny)]],[gridName(x,y),gridName(nx,(ny+1)%8)]);
      }
      const count=pick([2,3,4,5,6,8,9,10,12]),spin=r(1,12)*5;
      const art=svg(200,200,'Identical equally spaced petals',seq(count,i=>'<ellipse cx="100" cy="50" rx="11" ry="41" fill="#50c3b2" stroke="#06656d" stroke-width="2" transform="rotate('+(spin+360*i/count)+' 100 100)"/>').join(''));
      return task('Rotational symmetry','What is the smallest positive turn in degrees that matches this pattern?',art,360/count,
        [['Count the identical petals.',count],['A full turn is 360°.',360+' ÷ '+count],['Rotate by one petal.',360/count+'°']],[720/count,360/count+5]);
    }
    if(op==='nets'){
      const names=['Cube','Cuboid','Triangular prism','Square pyramid','Cylinder','Cone'];
      const facts=['6 equal squares','3 pairs of rectangles','2 triangles and 3 rectangles','1 square and 4 triangles','2 circles and a rectangle','1 circle and a sector'];
      const hints=['All edges are equal.','The edges have different lengths.','The triangular ends match.','The four triangles meet at a point.','Wrap the rectangle around both ends.','Roll the sector to a point.'];
      const k=g<6?g:g-6;
      const rotation=pick([0,90,180,270]),colour=pick(['#b7dbff','#a8e7ce','#d6c4fe','#ffdab1']);
      const pic='<div class="q4-net" style="transform:rotate('+rotation+'deg)">'+net(k).replaceAll('#a2e0ea',colour)+'</div>';
      if(g<6){
        const other=names.filter((s,i)=>i!==k && !(k===0&&i===1));
        return task('Fold the pieces','Which solid can you make from these pieces?',pic,names[k],
          [['Identify the flat pieces.',facts[k]],[hints[k],'Fold or roll'],['Name the solid.',names[k]]],r(0,1)?other:other.reverse());
      }
      const e=[12,12,9,8][k],v=[8,8,6,5][k],f=[6,6,5,5][k];
      return task('Count edges after folding','How many edges will the folded solid have?',pic,e,
        [['Identify the solid.',names[k]],['Count the sides of all faces.',2*e+' sides'],['Each edge joins two faces.',2*e+' ÷ 2 = '+e]],[v,f]);
    }
    if(op==='displays'){
      const a=r(3,12),b=r(4,16),c=r(4,20);
      if(g<3){
        const v=[a,b,c],t=a+b+c;
        return task('Complete a frequency table','The class has '+t+' votes. What is missing?',row(...v.map((n,i)=>['Blue','Red','Gold'][i]+' · '+(i===g?'?':n))),v[g],
          [['Find the total.',t],['Add the known votes.',t-v[g]],['Subtract from the total.',t+' − '+(t-v[g])+' = '+v[g]]],[t,t-v[g],v[g]+2]);
      }
      if(g<7){
        const y=5*r(1,4),x=y+5*r(1,5-y/5),v=[5*r(1,5),y,x,5*r(1,5)];
        if(g===4||g===6){
          const [left,right]=g===4?[0,3]:[1,2];
          return task('Read a line graph','How many altogether on '+(g===4?'Monday and Thursday':'Tuesday and Wednesday')+'?',lineGraph(v),v[left]+v[right],
            [['Read the first day.',v[left]],['Read the second day.',v[right]],['Combine the two readings.',v[left]+v[right]]],[v[left],v[right],v[left]+v[right]+5]);
        }
        return task('Read a line graph','How much did the amount increase from Tuesday to Wednesday?',lineGraph(v),x-y,
          [['Read Tuesday.',y],['Read Wednesday.',x],['Subtract the earlier value.',x+' − '+y+' = '+(x-y)]],[x,y,x+y]);
      }
      const k=r(1,7),n=r(3,16);
      return task('Read a pie chart','The circle represents '+8*n+' votes. How many are blue?',pie(k),k*n,
        [['Count equal sectors.',8],['Find the value of one sector.',8*n+' ÷ 8 = '+n],['Count the blue sectors.',k+' × '+n+' = '+k*n]],[k*n+n,k*n-n]);
    }
    if(op==='trials'){
      const a=r(1,5),b=r(6,9),c=r(10,14),t=a+b+c;
      const v=pick([[a,b,c],[b,c,a],[c,a,b],[b,a,c],[c,b,a],[a,c,b]]),colours=['Blue','Gold','Red'];
      const bag=row(...v.map((n,i)=>colours[i]+' '+n));
      if(g<3){
        const result=colours[v.indexOf([a,c,b][g])];
        return task('Order likelihoods','One counter is drawn at random. Which colour is '+['least likely','most likely','in the middle for likelihood'][g]+'?',bag,result,
          [['All counters have equal chances.',t+' counters'],['Order the counts.',a+' < '+b+' < '+c],['Match the colour.',result]],colours);
      }
      if(g<6){
        const replace=g!==4,ans=replace?'Independent':'Dependent';
        return task('Does the first draw matter?','Draw one counter, '+(replace?'return it':'keep it out')+' and mix again. Are the two colour results independent or dependent?',bag,ans,
          [['Count the original counters.',t],[replace?'The bag is restored.':'The bag has changed.',replace?t:t-1],['Compare the chances.',ans]],['Independent','Dependent','Impossible']);
      }
      const red=r(1,9),times=r(3,10),n=10*times;
      return task('Expected and observed','A spinner has '+red+' red sections out of 10 equal sections. About how many reds would you expect in '+n+' spins?',row(red+' red',10-red+' blue'),red*times,
        [['Find the share of red.',red+'/10'],['Count groups of ten spins.',times],['Estimate. Actual results can vary.',red+' × '+times+' = '+red*times]],[red,red*times+times]);
    }
    if(op==='challenge4'){
      const a=r(12,65),b=r(3,11),c=r(2,6);
      if(g<3){
        const t=a*(c+1)+b;
        return task('Unequal shares','Two boxes hold '+t+' tiles. The large box holds '+b+' more than '+c+' times the small box. How many in the small box?',row('Small · 1 part','Large · '+c+' parts + '+b),a,
          [['Remove the extra tiles.',t+' − '+b+' = '+(t-b)],['Count equal parts.',c+' + 1 = '+(c+1)],['Divide equally.',(t-b)+' ÷ '+(c+1)+' = '+a]],[a*c,a+b]);
      }
      if(g<5){
        const n=a*2+b;
        return task('Reverse a fraction sale','A shop sells '+(c-1)+'/'+c+' of its stock, then sells '+b+' more. It has '+(n-b)+' left. How many at first?',row('Start → sale → '+(n-b)),n*c,
          [['Undo the last sale.',n-b+' + '+b+' = '+n],['This is the part left from the first sale.','1/'+c],['Rebuild the whole.',n+' × '+c+' = '+n*c]],[n,n*c-b]);
      }
      if(g<8){
        const w=a+b;
        return task('A border around a garden','A '+w+' m by '+a+' m garden has a path '+c+' m wide all around the outside. What is the path area in square metres?',svg(240,150,'Path surrounds the garden',rect(5,5,230,140,'#ffe69b')+rect(27,27,186,96,'#95dac1')+txt(120,80,w+' m × '+a+' m')), (w+2*c)*(a+2*c)-w*a,
          [['Add the path on both sides.',(w+2*c)+' m × '+(a+2*c)+' m'],['Find the outer area.',(w+2*c)*(a+2*c)],['Remove the garden.',(w+2*c)*(a+2*c)+' − '+w*a+' = '+((w+2*c)*(a+2*c)-w*a)]],[w*a,(w+a)*2*c,(w+2*c)*(a+2*c)]);
      }
      const n=r(5,16),total=a+n,value=2*total+3*n;
      return task('Work from a constraint','There are '+total+' tickets worth $'+value+' altogether. Each costs $2 or $5. How many cost $5?',row('$2 tickets','$5 tickets'),n,
        [['Price all tickets at $2.',money2(2*total)],['Find the extra money.',money2(value-2*total)],['Each upgrade costs $3.',3*n+' ÷ 3 = '+n]],[a,total,a+n+1]);
    }
    throw Error('Unknown topic '+op);
  }
  function money2(n){return '$'+n;}
  function guide(set){
    const idx=window.year4Extra.indexOf(set);
    let seed=1709+idx*21097;
    const r=(lo,hi)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return lo+Math.floor((hi-lo+1)*seed/4294967296);};
    const taught=new Set();
    function draw(n,seen){
      return seq(10,g=>seq(n,()=>{
        for(let j=0;j<400;j++){
          const q=make(set.op,g,r),id=q.prompt+'|'+q.visual;
          if(seen.has(id))continue;
          seen.add(id);
          return q;
        }
        throw Error('Variants exhausted for '+set.op+' '+g);
      }));
    }
    const groups=draw(3,taught);
    // Keep the independent Explore question out of Practice and Test.
    let check;
    for(let i=0;i<400;i++){
      const q=make(set.op,prompts[set.op][0],r),id=q.prompt+'|'+q.visual;
      if(!taught.has(id)){check=q;taught.add(id);break;}
    }
    if(!check)throw Error('Missing Explore question for '+set.op);
    return {groups,check,title:set.topic[0],route:set.op,explore:true,next:window.year4Extra[idx+1]||window.mathsPath('4')[0],test(){
      seed=Math.floor(Math.random()*4294967296);
      const list=draw(2,new Set(taught)).flat();
      if(set.op==='nets'||set.op==='trials'){
        for(let i=11;i>0;i--){const j=r(0,i);[list[j],list[i]]=[list[i],list[j]];}
      }
      return list;
    }};
  }
  const prompts={
    notation:[3,'Which two hundreds does this number sit between?','Write a five-digit number in words. Change just one digit so it rounds to a different thousand.'],
    strategies:[6,'Can doubling one factor make the product easier?','Practise a times table and the related division facts. Then estimate a four-digit product and check it with a calculator.'],
    rules:[7,'Is your starting number odd or even? What will the first move do to it?','Make a rule with a decision. Change the start and compare the sequences.'],
    unlike:[6,'What is the smallest equal piece you could use to count both strips?','Make a paper number line. Mark thirds, sixths and twelfths between 0 and 2. Count past one in steps of a sixth.'],
    places:[8,'Which digit tells you whether the last retained digit changes?','Place 0.3, 0.33 and 0.303 on a number line. Which is closest to a third?'],
    decimalops:[7,'How far must the division go before you can round the quotient?','Find two whole numbers that give a quotient between 2.5 and 2.6. Check by multiplying.'],
    scales:[3,'Do the tick marks or the spaces tell you the number of intervals?','Read a measuring jug and a digital thermometer. Sketch both scales and explain the units. Convert 2 hours and 15 minutes to minutes.'],
    construct:[2,'Which ray lines up with zero on your scale?','Slide the ray to make 65°. Draw the same angle with a protractor. Sketch a 6 cm by 4 cm rectangle and a 4 cm square. Check that opposite sides are parallel, adjacent sides perpendicular and every corner 90°.'],
    symmetry:[4,'How far is the gold square from the mirror line?','Create the other half of the design. Try a new pattern with more than one line of symmetry.'],
    nets:[2,'Which faces could be the ends? Which pieces wrap around them?','Choose a solid. Sketch its front, top and side views. For the cone and cylinder, match the separate pieces. Draw its net, cut it out and fold it. Check which edges meet.'],
    displays:[8,'How many votes would one eighth represent?','Ask how many books friends read last month. Record each number, then try a survey of favourite book types. Which display best shows the spread?'],
    trials:[4,'If a counter stays out, can every colour keep the same chance?','Predict ten tosses, then run two experiments. Why might the counts differ even though each new toss has the same chance?'],
    challenge4:[1,'How many equal parts will remain when the extra tiles are removed?','Draw a bar model. Explain your answer in a full sentence. Change one constraint and solve again.']
  };
  function solidDrawing(i){
    const front='#b2e3ee',side='#78bbc9',top='#ffe5a0',ink='#175581',w=i===0?66:105;
    const body=i<2?rect(25,39,w,66,front)+path('M25 39l35 -25h'+w+'l-35 25Z',ink,top)+path('M'+(25+w)+' 39l35 -25v66l-35 25Z',ink,side):
      i===2?path('M23 108L61 38l38 70Z',ink,front)+path('M61 38l60 -22 38 70 -60 22Z',ink,side):
      i===3?path('M90 12L20 99l85 14Z',ink,front)+path('M90 12l15 101 55 -28Z',ink,side)+path('M20 99L75 73 160 85M75 73L90 12'):
      i===4?path('M44 25v74a46 14 0 0 0 92 0V25Z',ink,front)+'<ellipse cx="90" cy="25" rx="46" ry="14" fill="#ffe5a0" stroke="#175581" stroke-width="2"/>':
      path('M30 100L90 8l60 92a60 15 0 0 1-120 0Z',ink,front)+path('M30 100a60 15 0 0 1 120 0');
    return svg(184,130,'Solid in perspective',body);
  }
  function activity(host,q){
    const [,,instruction]=prompts[q.op],box=document.createElement('details');
    box.className='gx-try';
    box.innerHTML='<summary>Try it yourself</summary><p>'+instruction+'</p><div class="q4-controls"></div><output aria-live="polite"></output>';
    const controls=box.querySelector('.q4-controls'),out=box.querySelector('output');
    const button=(t,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;controls.append(b);return b;};
    const select=(title,values,update)=>{
      const el=document.createElement('select');el.setAttribute('aria-label',title);
      values.forEach((s,i)=>el.add(new Option(s,i)));el.onchange=update;controls.append(el);return el;
    };
    if(q.op==='strategies'){
      const factors=seq(10,i=>i+1);
      const table=select('Choose a times table',factors.map(v=>v+' times table'),reset);
      const operation=select('Operation',['Multiply','Divide'],reset);
      const prompt=document.createElement('p'),input=document.createElement('input');
      input.type='text';input.inputMode='numeric';input.maxLength=3;
      input.setAttribute('aria-label','Answer to the current fact');
      controls.append(prompt,input);
      let i=1;
      function reset(){
        i=1;ask();
      }
      function ask(){
        const a=table.selectedIndex+1;
        prompt.textContent=operation.selectedIndex?(i*a)+' ÷ '+a+' = ?':i+' × '+a+' = ?';
        input.value='';out.textContent='';
      }
      function check(){
        const a=table.selectedIndex+1,correct=operation.selectedIndex?i:i*a;
        out.textContent=/^\d+$/.test(input.value.trim())&&Number(input.value)===correct?'Correct! '+i+' × '+a+' = '+i*a:'Try counting equal groups of '+a+'.';
      }
      button('Check',check);button('Next fact',()=>{i=i%10+1;ask();input.focus();});
      input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check();}};
      table.selectedIndex=6;reset();
    }else if(q.op==='construct'){
      const slider=document.createElement('input');
      slider.type='range';slider.min=10;slider.max=170;slider.value=90;slider.step=5;
      slider.setAttribute('aria-label','Angle in degrees');controls.append(slider);
      slider.oninput=()=>out.innerHTML=angle(+slider.value)+row('∠ABC = '+slider.value+'°');slider.oninput();
    }else if(q.op==='symmetry'){
      const field=document.createElement('div');field.className='q4-paint';
      const tiles=seq(48,i=>{
        const b=document.createElement('button');b.type='button';
        b.setAttribute('aria-label',gridName(i%8,5-Math.floor(i/8)));
        b.setAttribute('aria-pressed',String([2,9,18,27,34,41].includes(i)));
        b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));out.textContent='';};
        field.append(b);return b;
      });
      controls.append(field);
      button('Check reflection',()=>{
        const filled=tiles.map(b=>b.getAttribute('aria-pressed')==='true');
        out.textContent=!filled.includes(true)?'Colour a square first.':filled.every((v,i)=>v===filled[i+7-2*(i%8)])?'Both sides match across the vertical line.':'Check cells the same distance from the centre line.';
      });
      button('Clear',()=>{tiles.forEach(b=>b.setAttribute('aria-pressed','false'));out.textContent='';});
    }else if(q.op==='nets'){
      const menu=select('Choose a solid',['Cube','Cuboid','Triangular prism','Square pyramid','Cylinder','Cone'],update);
      function update(){out.innerHTML='<div class="q4-fold">'+solidDrawing(menu.selectedIndex)+net(menu.selectedIndex)+'</div>';}
      update();
    }else if(q.op==='rules'){
      const start=select('Starting number',['Start at 3','Start at 4','Start at 5'],update);
      const odd=select('If odd',['Odd → add 3','Odd → add 5','Odd → add 7'],update);
      const even=select('If even',['Even → double','Even → add 1'],update);
      function update(){
        const nums=[3+start.selectedIndex];
        for(let i=0;i<6;i++){
          const last=nums.at(-1);nums.push(last%2?last+3+2*odd.selectedIndex:even.selectedIndex?last+1:last*2);
        }
        out.textContent=nums.join(' → ');
      }
      update();
    }else if(q.op==='trials'){
      const logs=[];
      button('Toss 10 times',()=>{
        const results=seq(10,()=>Math.random()<.5?'H':'T'),h=results.filter(x=>x==='H').length;
        logs.push(h);out.innerHTML=row(results.join(' '))+'Heads in each round: '+logs.join(', ')+'<br>Total heads: '+logs.reduce((a,b)=>a+b,0)+' of '+logs.length*10;
      });
      button('Reset',()=>{logs.length=0;out.textContent='';});
    }else if(q.op==='displays'){
      const values=[];
      const names=select('Question',['Books read','Favourite type'],()=>{values.length=0;update();});
      const labels=[['0','1','2','3','4+'],['Story','Science','Poetry','History','Other']];
      const buttons=seq(5,i=>button('',()=>{values.push(i);update();}));
      button('Undo',()=>{values.pop();update();});
      button('Clear',()=>{values.length=0;update();});
      function update(){
        const namesNow=labels[names.selectedIndex],v=seq(5,i=>values.filter(x=>x===i).length);
        buttons.forEach((b,i)=>{b.textContent=namesNow[i];b.disabled=values.length>=40;});
        const cols=v.map((n,i)=>'<div><b>'+n+'</b><i style="height:'+Math.round(110*n/Math.max(...v,1))+'px"></i><small>'+namesNow[i]+'</small></div>').join('');
        out.innerHTML='<p>'+values.length+' of 40 results</p><div class="q4-cols">'+cols+'</div><p>● = 2 responses · ◐ = 1</p>'+v.map((n,i)=>'<div>'+namesNow[i]+' '+('●'.repeat(Math.floor(n/2)))+(n%2?'◐':'')+'</div>').join('');
      }
      update();
    }
    host.append(box);
  }
  function explore(host,guide,learn){
    const [g,hint]=prompts[guide.route],q=guide.groups[g][0],check=guide.check;
    const page=document.createElement('section');
    page.className='q4-explore';
    page.innerHTML='<h2>'+guide.title+'</h2><article><h3>Think first</h3>'+q.visual+'<strong>'+q.prompt+'</strong><p>'+hint+'</p></article>'+
      '<details><summary>See the 3 steps</summary><ol>'+q.steps.map(s=>'<li>'+s.label+' <b>'+s.sum+'</b></li>').join('')+'</ol></details>'+
      '<article><h3>Your turn</h3>'+check.visual+'<strong>'+check.prompt+'</strong><div class="q4-options"></div><output aria-live="polite"></output></article>';
    const options=page.querySelector('.q4-options'),out=page.querySelector('output');
    const choices=check.choices.slice();
    for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
    choices.forEach(v=>{
      const b=document.createElement('button');b.type='button';b.textContent=v;
      b.onclick=()=>{
        const correct=v===check.answer;
        out.textContent=correct?'Correct! '+check.steps[2].sum:'Try again. '+check.steps[0].label+' '+check.steps[0].sum;
        b.setAttribute('aria-pressed',String(correct));
        if(correct)Array.from(options.children).forEach(el=>el.disabled=true);
      };
      options.append(b);
    });
    activity(page,q);
    const begin=document.createElement('button');begin.type='button';begin.textContent='Start Learn →';begin.className='yp-next';begin.onclick=learn;
    page.append(begin);host.append(page);
  }
  window.Year4Extra={guide,activity,explore};
})();
