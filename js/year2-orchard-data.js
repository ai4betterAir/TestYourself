// Each three-item group supplies a worked model and two matching questions.
// Keep diagrams, narration and retry steps tied to the same operands.
(() => {
  const topics = {};
  const step = (label,sum,voice) => ({label,sum:String(sum),voice});
  const result = (answer,unit='') => step('Our answer',answer+unit,'The answer is '+answer+unit+'.');
  const group = (topic,title,sets,build) => {
    const items=sets.map(values=>{
      const [prompt,visual,answer,steps,choices]=build(...values);
      return {title,prompt,visual,answer,steps,choices};
    });
    (topics[topic]??=[]).push(items);
  };
  const digits = n=>[Math.floor(n/100),Math.floor(n/10)%10,n%10];
  const places=['hundreds','tens','ones'];
  group(0,'Build a number',[[426],[253],[684]],n=>{
    const [h,t,u]=digits(n);
    return ['What number does the chart show?', ['places',h,t,u],n,[
      step('Read the hundreds',h*100,'Start with '+h+' hundreds.'),
      step('Add the tens and ones',t*10+' + '+u,'Next, add '+t+' tens and '+u+' ones.'),
      result(n)
    ],[n,h*100+u*10+t,t*100+h*10+u]];
  });
  group(0,'A zero holds a place',[[507],[306],[802]],n=>{
    const [h,t,u]=digits(n);
    return ['Which number has '+h+' hundreds, no tens and '+u+' ones?', ['places',h,t,u],n,[
      step('Read the hundreds',h*100,'Read the hundreds first.'),
      step('Keep the middle zero','0 tens','Put a zero in the tens place.'),
      result(n)
    ],[n,h*100+u*10,h*10+u]];
  });
  group(0,'Find the value of a digit',[[365,1],[741,0],[592,1]],(n,k)=>{
    const d=digits(n)[k], value=d*[100,10,1][k];
    return ['What is the value of the '+d+' in '+n+'?', ['digit',n,k],value,[
      step('Find the digit',d,'Find the highlighted digit.'),
      step('Name its place',places[k],'It is in the '+places[k]+' place.'),
      result(value)
    ],[d,d*10,d*100]];
  });
  group(0,'Compare three numbers',[[352,325,315],[421,461,413],[639,698,659]],(...ns)=>{
    const n=Math.max(...ns);
    return ['Which number is greatest?', ['tiles',...ns],n,[
      step('Compare hundreds','Same','All three have the same number of hundreds.'),
      step('Find the most tens',digits(n)[1]+' tens','Look for the greatest tens digit.'),
      result(n)
    ],ns];
  });
  group(0,'Count on by tens',[[260],[480],[970]],a=>[
    'What number comes next?', ['tiles',a,a+10,a+20,'?'],a+30,[
      step('Find the jump','+ 10','Each number is ten more.'),
      step('Make one more jump',a+20+' + 10','Add ten to '+(a+20)+'.'),
      result(a+30)
    ],[a+30,a+21,a+40]
  ]);

  const arrays=(title,sets)=>group(2,title,sets,(r,c)=>[
    'How many dots are there altogether?', ['array',r,c],r*c,[
      step('Count the rows',r,'There are '+r+' rows.'),
      step('Count across one row',c,'Each row has '+c+' dots.'),
      step('Count all the dots',r+' × '+c+' = '+r*c,r+' groups of '+c+' make '+r*c+'.')
    ]
  ]);
  arrays('Two equal rows',[[2,3],[2,5],[2,7]]);
  arrays('Add equal groups',[[3,4],[3,2],[3,5]]);
  arrays('Count in fives',[[4,5],[5,5],[6,5]]);
  group(2,'Find the missing group size',[[4,2],[4,3],[5,4]],(r,c)=>[
    r*c+' apples go into '+r+' equal groups. How many in each group?', ['array',r,c],c,[
      step('Use one row per group',r+' rows','Each row is one equal group.'),
      step('Count just one row',c,'Count the dots in the first row.'),
      step('Check the total',r+' × '+c+' = '+r*c,r+' groups of '+c+' make '+r*c+'.')
    ]
  ]);
  group(2,'Turn the array',[[2,4],[4,3],[2,6]],(r,c)=>[
    'If we turn this array, how many dots will there be?', ['array',r,c],r*c,[
      step('Count in rows',r+' × '+c,'Count the equal rows.'),
      step('Swap rows and columns',c+' × '+r,'A turn changes the rows into columns.'),
      step('The total stays the same',r*c,'There are still '+r*c+' dots.')
    ]
  ]);

  const fractions=['one half','one quarter','one eighth'];
  group(3,'Name one equal part',[[2],[4],[8]],d=>{
    const name=fractions[Math.log2(d)-1];
    return ['What fraction is shaded?', ['strip',d,1],name,[
      step('Count equal parts',d,'Count all the equal parts.'),
      step('Count shaded parts',1,'Just one part is shaded.'),
      step('Name the fraction',name,'That is '+name+'.')
    ],fractions];
  });
  group(3,'Halves in equal parts',[[4],[8],[6]],d=>[
    'How many parts make half the strip?', ['strip',d,d/2],d/2,[
      step('Count all the parts',d,'Count the equal parts.'),
      step('Share into two groups',d+' ÷ 2','Share them into two equal groups.'),
      step('Count one group',d/2,'One half has '+d/2+' parts.')
    ]
  ]);
  group(3,'Count the shaded parts',[[4,3],[8,5],[8,7]],(d,n)=>{
    const unit=d===4?'quarters':'eighths';
    return ['How many '+unit+' are shaded?', ['strip',d,n],n,[
      step('Count all the parts',d,'Count the equal parts.'),
      step('Each part is',d===4?'one quarter':'one eighth',d===4?'Each part is one quarter.':'Each part is one eighth.'),
      step('Count the shaded parts',n,'There are '+n+' shaded '+unit+'.')
    ]];
  });
  for(const d of [2,4]){
    const name=d===2?'half':'one quarter';
    group(3,'Find '+name+' of a group',d===2?[[8],[12],[14]]:[[8],[12],[20]],n=>[
      'What is '+name+' of '+n+'?', ['array',d,n/d],n/d,[
        step('Start with all the dots',n,'Start with '+n+' dots.'),
        step('Use equal rows',d+' rows','Share them into '+d+' equal rows.'),
        step('Count one row',n/d,'Each row has '+n/d+' dots.')
      ]
    ]);
  }
  group(4,'Read a ruler',[[0,9],[0,6],[0,8]],(a,b)=>[
    'How long is the ribbon in centimetres?', ['ruler',a,b],b,[
      step('Find the start','0 cm','The ribbon starts at zero.'),
      step('Find the end',b+' cm','Now read the mark at the other end.'),
      result(b,' cm')
    ]
  ]);
  group(4,'Measure between marks',[[2,7],[3,10],[1,5]],(a,b)=>[
    'How many centimetres long is this ribbon?', ['ruler',a,b],b-a,[
      step('Read both ends',a+' and '+b,'Find both ends of the ribbon.'),
      step('Subtract the start',b+' − '+a,'Take '+a+' away from '+b+'.'),
      result(b-a,' cm')
    ]
  ]);
  const compare=(topic,title,sets,kind,question,method,names,larger=true)=>{
    group(topic,title,sets,(a,b,c)=>{
      const counts=[a,b,c],best=(larger?Math.max:Math.min)(...counts),name=names[counts.indexOf(best)];
      return [question,[kind,counts,names],name,[
        step('Read each amount',counts.join(', '),'Read all three amounts.'),
        step(method,best,method+'.'),
        step('Match the label',name,'The answer is '+name+'.')
      ],names];
    });
  };
  compare(4,'Compare mass',[[6,3,4],[2,7,5],[3,4,8]],'kg','Which box is heaviest?','Find the most kilograms',['Red','Blue','Green']);
  compare(4,'Compare capacity',[[2,4,3],[5,2,4],[3,2,6]],'litres','Which jug can hold the most?','Find the most litres',['Jug A','Jug B','Jug C']);
  group(4,'Cover a surface',[[2,4],[3,3],[3,5]],(r,c)=>[
    'How many square tiles cover the mat?', ['mat',r,c],r*c,[
      step('Count the rows',r,'Count the rows of tiles.'),
      step('Tiles in each row',c,'Each row has '+c+' tiles.'),
      step('Multiply',r+' × '+c+' = '+r*c,'That makes '+r*c+' tiles altogether.')
    ]
  ]);

  const hours=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const clocks=(title,m,sets)=>group(5,title,sets,h=>{
    const time=h+':'+String(m).padStart(2,'0');
    const minute=m===0?'on the hour':m===30?'half past':'quarter past';
    const spoken=m===0?hours[h]+' o’clock':minute+' '+hours[h];
    return ['What time is it?', ['clock',h,m],time,[
      step('Long hand points to',m/5||12,'Look at the long hand. It is '+minute+'.'),
      step('Find the hour',h,'The short hand tells us the hour.'),
      step('Read the clock',time,'It is '+spoken+'.')
    ],[time,h+(m===30?':00':':30'),(h+1)+':'+String(m).padStart(2,'0')]];
  });
  clocks('On the hour',0,[[3],[5],[8]]);
  clocks('Half past',30,[[4],[7],[10]]);
  clocks('Quarter past',15,[[2],[6],[9]]);
  group(5,'Count the coins',[[20,10],[50,20],[20,5]],(a,b)=>[
    'How many cents are there?', ['coins',a,b],a+b,[
      step('Start with the larger coin',a+'c','Start with the larger coin.'),
      step('Add the smaller coin',a+'c + '+b+'c','Now add the smaller coin.'),
      result(a+b,' cents')
    ],[a+b,a,b]
  ]);
  group(5,'Find the change',[[50,30],[50,15],[100,60]],(a,b)=>[
    'You pay '+a+' cents for a '+b+' cent sticker. How many cents do you get back?', ['bill',a,b],a-b,[
      step('Start with the payment',a+'c','Start with the amount you paid.'),
      step('Take away the price',a+' − '+b,'Take away the price of the sticker.'),
      result(a-b,' cents')
    ],[a-b,b,a+b]
  ]);

  group(6,'Count straight sides',[[3],[5],[6]],n=>[
    'How many straight sides are there?', ['shape',n],n,[
      step('Start at the dot','●','Start at the marked corner.'),
      step('Follow the edges','One at a time','Count each side once, all the way around.'),
      result(n)
    ]
  ]);
  group(6,'Name the shape',[[4,'Square'],[3,'Triangle'],[6,'Hexagon']],(n,name)=>[
    'What is this shape called?', ['shape',n],name,[
      step('Count the sides',n,'Count the straight sides.'),
      step('Count the corners',n,'Count the corners too.'),
      step('Name the shape',name,'This is a '+name.toLowerCase()+'.')
    ],['Square','Triangle','Hexagon']
  ]);
  const directions=['Up','Right','Down','Left'];
  for(const [turns,title,move] of [[1,'Turn a quarter','a quarter turn clockwise'],[2,'Turn halfway','a half turn'],[3,'Turn the other way','a quarter turn anticlockwise']]){
    group(6,title,[[0],[1],[3]],d=>{
      const end=directions[(d+turns)%4];
      return ['Where will the arrow point after '+move+'?', ['arrow',d,turns],end,[
        step('Start here',directions[d],'Look at the starting direction.'),
        step(turns===2?'Turn halfway':'Turn one corner',turns===3?'Anticlockwise':'Clockwise','Make '+move+'.'),
        step('Now it points',end,'Now the arrow points '+end.toLowerCase()+'.')
      ],directions];
    });
  }

  const fruits=['Pears','Apples','Plums'];
  compare(7,'Most votes',[[6,4,2],[3,5,2],[4,2,7]],'chart','Which fruit has the most votes?','Find the longest row',fruits);
  compare(7,'Fewest votes',[[4,6,2],[5,1,3],[2,6,5]],'chart','Which fruit has the fewest votes?','Find the shortest row',fruits,false);
  group(7,'Read a picture graph',[[3,4,5],[2,6,4],[5,3,1]],(...counts)=>[
    'How many votes did apples get?', ['chart',counts,fruits],counts[1],[
      step('Find the label','Apples','Find the row for apples.'),
      step('Count each dot','1 dot = 1 vote','Each dot stands for one vote.'),
      result(counts[1])
    ],counts
  ]);
  group(7,'Compare two rows',[[6,4,3],[7,3,2],[5,2,4]],(a,b,c)=>[
    'How many more votes did pears get than apples?', ['chart',[a,b,c],fruits],a-b,[
      step('Read the two rows',a+' and '+b,'Read the pears and apples rows.'),
      step('Find the difference',a+' − '+b,'Subtract the smaller count.'),
      result(a-b)
    ]
  ]);
  group(7,'Count all the votes',[[3,4,2],[4,5,3],[6,2,5]],(a,b,c)=>[
    'How many votes were there altogether?', ['chart',[a,b,c],fruits],a+b+c,[
      step('Add the first two rows',a+' + '+b+' = '+(a+b),'Add the first two rows.'),
      step('Add the last row',(a+b)+' + '+c,'Now add the last row.'),
      result(a+b+c)
    ]
  ]);
  window.OrchardData=topics;
})();
