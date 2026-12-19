'use strict';
window.AcornUpper=(()=>{
  const summaries={
    squirrel:['Missing addends','Equal groups','Remainders','Fractions of a set','Ratios'],
    balloons:['Add and subtract','Times tables','Multiply two digits by one','Order of operations','Signed numbers'],
    train:['Skip count','Find missing terms','Descending sequences','Growing differences','Geometric sequences'],
    shapes:['Properties of shapes','Perimeter','Area','Missing dimensions','Volume'],
    fishing:['Make 100','Division facts','Factor pairs','Decimal complements','Percentages'],
    pizza:['Halves and quarters','Eighths','Equivalent fractions','Add fractions','Fraction differences'],
    market:['Find change','Multiple purchases','Work out totals','Discounts','Compare unit prices'],
    clock:['Add minutes','Elapsed time','Cross the hour','24-hour time','Cross midnight'],
    alphabet:'Dictionary order',phonics:'Sound and spelling',words:'Rebuild a word',bee:'Spot the correct spelling',
    rhyme:'Match rhyming endings',treasure:'Find a synonym',sentence:'Rebuild a sentence',story:'Read between the lines',
    memory:'Match calculations',patterns:'Find the number rule',robot:'Program a route',maze:'Collect a key and escape',
    spot:'Compare two grids',bridge:'Combine exact lengths',garden:'Plant growth experiments',animals:'Wildlife surveys',
    weather:'Read a weather chart',recycle:'Track waste reduction',space:'Space missions',butterfly:'Butterfly surveys'
  };
  function describe(key,y){
    const s=summaries[key];
    return Array.isArray(s)?s[y-2]:s;
  }
  function play(key,y,r,ui){
    const {board,actions,ask,win,hint,choose,range,mix,make,line,button,big,tone,random,orderTiles,check}=ui;
    const studio=window.AcornStudio;
    const d=y-2, pick=list=>list[d], box=text=>make(board,'div',text,'story');
    const options=(a,pool,why,style='labels')=>choose(a,pool,why,'Correct! '+why,style,y<4?3:4);
    function number(a,why,style='labels',scale=1,format=String){
      const gaps=mix([-1,1,-2,2,-5,5,10,3,7]);
      const pool=gaps.map(k=>a+k*scale).filter(n=>n>=0 || a<0).map(format);
      options(format(a),pool,why,style);
    }
    const money=n=>'$'+(n/100).toFixed(2);
    const n=3+r+random(4), m=2+random(6);
    if(key==='squirrel'){
      const meals=2+r, extra=1+random(meals-1);
      const questions=[
        ['Pip has '+n+' acorns and needs '+(n+12+r)+'. How many more?',12+r,'Subtract the acorns already in the basket.'],
        ['Pip fills '+meals+' baskets with '+n+' acorns each. How many altogether?',meals*n,'Multiply the number of baskets by the number in each.'],
        ['Share '+(meals*n+extra)+' acorns equally among '+meals+' squirrels. How many are left over?',extra,'Find the largest multiple of '+meals+' that fits.'],
        ['Pip stores '+(meals-1)+'/'+meals+' of '+(n*meals)+' acorns. How many does Pip store?',(meals-1)*n,'Divide by '+meals+', then multiply by '+(meals-1)+'.'],
        ['Pip and Dot share '+((meals+1)*n)+' acorns in the ratio '+meals+' to 1. How many does Pip get?',meals*n,'Divide into '+(meals+1)+' equal parts. Pip takes '+meals+' parts.']
      ];
      const [q,a,why]=pick(questions);
      ask(q);
      if(studio) return studio.baskets(ui,y,meals,n,extra,a,why);
      if(y>=5){
        const parts=y===6?meals+1:meals;
        const model=make(board,'div','','shares');
        make(model,'strong',parts*n+' acorns in total');
        const bar=make(model,'div','','share-bar');
        for(let i=0;i<parts;i++)make(bar,'span','?').dataset.value=n;
        const labels=make(model,'div','','share-labels');
        make(labels,'span',(y===6?'Pip':'Stored')+' · '+(parts-1)+(parts===2?' part':' parts'));
        make(labels,'span',(y===6?'Dot':'Left')+' · 1 part');
        choose(a,mix([-1,1,-2,2,3,5,7].map(v=>a+v).filter(v=>v>0)),why,
          'Correct! '+parts*n+' ÷ '+parts+' = '+n+' per part. '+(parts-1)+' × '+n+' = '+a+' acorns.','labels',4);
        return;
      }
      big('🐿️');if(y===4)options(a,range(0,Math.max(3,meals-1)),why);else number(a,why);return;
    }
    if(key==='balloons'){
      const a=12+n*2,b=5+m;
      const [exp,result,why]=pick([
        r%2?[a+' − '+b,a-b,'Count back in parts.']:[a+' + '+b,a+b,'Add tens and ones.'],
        [n+' × '+m,n*m,'Think of '+n+' equal groups of '+m+'.'],
        [a+' × '+m,a*m,'Multiply tens and ones separately.'],
        [a+' + '+m+' × '+n,a+m*n,'Multiply before adding.'],
        [m+' − '+a+' + '+n,m-a+n,'Work from left to right on a number line.']
      ]);
      ask('Pop the answer to '+exp+'.');number(result,why,'sky');return;
    }
    if(key==='train'||key==='patterns'){
      const pattern=key==='patterns', step=pick([2,4,6,8,10])+r;
      const sequence=range(0,4).map(i=>pattern?
        pick([m+i*step,n*(i+1)+m,2**i*m+n,n+i*(i+1),n*(i+1)**2+m]):
        pick([n+step*i,n*10+i*step,120-r-i*step,m+i*(i+1)/2,2**i*n]));
      const gap=pattern?4:pick([4,3,2,4,3]);
      const clue=pattern?pick(['Check the difference.','Add the same amount each time.','Subtract '+n+' from each term and look for doubling.','Try adding 2, 4, 6, then 8.','Subtract '+m+', then look for multiples of square numbers.']):
        pick(['Count forward in equal steps.','Compare the first two terms.','Count backwards in equal steps.','Increase the step size by one each time.','Double each term.']);
      ask(pattern?'Which number continues the pattern?':'Fill the missing carriage.');
      const row=line('train');
      if(!pattern&&y<5)make(row,'div','🚂');
      sequence.forEach((v,i)=>make(row,'span',gap===i?'?':v));
      number(sequence[gap],clue);return;
    }
    if(key==='fishing'){
      const [q,a,why]=pick([
        [(100-n*3)+' + ? = 100',n*3,'Count up to the next ten, then to 100.'],
        [(n*m)+' ÷ '+m+' = ?',n,'Which number times '+m+' gives '+n*m+'?'],
        [n+' × ? = '+n*(m+10),m+10,'Divide the product by '+n+'.'],
        [(10-n*0.35).toFixed(2)+' + ? = 10',n*0.35,'Work in hundredths.'],
        [(r+1)*10+'% of '+n*30,n*3*(r+1),'Find 10% first, then multiply by '+(r+1)+'.']
      ]);
      ask('Catch the answer. '+q);
      number(a,why,'pond',y===5?.05:1,x=>y===5?x.toFixed(2):String(x));return;
    }
    if(key==='pizza'){
      const parts=y===2?4:8;
      const target=y===2?[2,1,3,4,2][r]:[3,6,5,2,7][r];
      const text=pick([['one half','one quarter','three quarters','one whole','two quarters'][r],
        target+'/8',['6/16','3/4','10/16','1/4','14/16'][r],
        ['1/4 + 1/8','1/2 + 2/8','3/8 + 1/4','1/8 + 1/8','1/2 + 3/8'][r],
        ['7/8 − 1/2','1 − 1/4','3/4 − 1/8','5/8 − 3/8','1 − 1/8'][r]]);
      ask('Top '+text+' of the pizza.');
      const wheel=make(board,'div','','pizza-wheel');
      for(let i=0;i<parts/2;i++)make(wheel,'i').style.transform='rotate('+360*i/parts+'deg)';
      let total=0;
      const label=make(board,'div','0 of '+parts);
      for(let i=0;i<parts;i++){
        const angle=(i+.5)*Math.PI*2/parts;
        const b=button(wheel,'+',()=>{
          const add=b.textContent==='+';
          b.textContent=add?'🍅':'+';
          b.setAttribute('aria-pressed',add);
          total+=add?1:-1;
          label.textContent=total+' of '+parts;hint('');
        });
        b.style.left=(50+35*Math.sin(angle))+'%';b.style.top=(50-35*Math.cos(angle))+'%';
        b.setAttribute('aria-label','Slice '+(i+1));b.setAttribute('aria-pressed','false');
      }
      check('Serve pizza',()=>total===target?win('Exactly '+target+' of '+parts+' slices!'):hint('Use '+parts+' equal parts. Try '+(total<target?'more':'fewer')+' toppings.'));
      return;
    }
    function compare(left,link,right){
      const strip=line('compare-strip');
      make(strip,'strong',left);
      make(strip,'span',link);
      make(strip,'strong',right);
    }
    if(key==='market'){
      const cost=25*n,qty=r+2,discount=10*(r+1);
      const [q,a,why]=pick([
        ['Pay for a '+money(cost)+' snack with $5. How much change?',500-cost,'Subtract the price from 500 cents.'],
        ['Buy '+qty+' apples at '+money(cost)+' each. What is the cost?',qty*cost,'Multiply the price by the quantity.'],
        ['Buy '+qty+' rolls at '+money(cost)+' each and a $1.35 drink. What is the total?',qty*cost+135,'Multiply first, then add the drink.'],
        ['A '+money(200*n)+' bag is '+discount+'% off. What do you pay?',2*n*(100-discount),'Subtract the discount from the original price.'],
        ['Pack A costs '+money(qty*cost)+' for '+qty+'. Pack B costs '+money((cost+10*n)*(qty+1))+' for '+(qty+1)+'. How much cheaper is A per item?',10*n,'Divide each total by its quantity and compare.']
      ]);
      ask(q);
      if(y===6) compare(qty+' for '+money(qty*cost),'vs',qty+1+' for '+money((cost+10*n)*(qty+1)));
      else if(y===5) compare(money(200*n),'→',discount+'% off');
      else if(studio)studio.receipt(ui,y,money(cost),qty);
      else big('🛒');
      number(a,why,'labels',10,money);return;
    }
    if(key==='clock'){
      const t=pick([480+r*60,570+r*60,527+r*53,795+r*67,1415-r*7]);
      const duration=pick([15*(1+r%3),35+10*r,48+9*r,95+13*r,75+17*r]);
      const time=v=>String(Math.floor(v/60)%24).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
      const elapsed=y===3||y===6;
      ask(elapsed?'From '+time(t)+' to '+time(t+duration)+(y===6?' the next day':'')+', how many minutes pass?':'What time is '+duration+' minutes after '+time(t)+'?');
      if(studio) return studio.clock(ui,t,duration,elapsed,time);
      if(y>=5)compare(time(t),elapsed?'→':'+',elapsed?time(t+duration)+' next day':duration+' min');
      else big('⏱️');
      number(elapsed?duration:t+duration,'There are 60 minutes in an hour. Count to the next hour first.','labels',5,elapsed?String:time);return;
    }
    if(key==='shapes'){
      if(y===2){
        const [s,a]=[['triangle',3],['square',4],['pentagon',5],['hexagon',6],['octagon',8]][r];
        ask('How many sides does a '+s+' have?');
        const shape=make(board,'div','','big');
        shape.style.cssText='width:130px;height:130px;background:#24867d;clip-path:polygon('+range(0,a-1).map(i=>(50+49*Math.sin(i*2*Math.PI/a))+'% '+(50-49*Math.cos(i*2*Math.PI/a))+'%').join(',')+')';
        number(a,'Trace around the outside once.');return;
      }
      const a=pick([0,2*(n+m),n*m,m,n*m*(r+2)]);
      ask(pick(['','A rectangle measures '+n+' cm by '+m+' cm. Find its perimeter in cm.',
        'Find the area in cm² of a rectangle '+n+' cm by '+m+' cm.',
        'A rectangle has area '+n*m+' cm² and length '+n+' cm. Find its width in cm.',
        'A box is '+n+' cm by '+m+' cm by '+(r+2)+' cm. Find its volume in cm³.']));
      if(y>=5){
        const figure=make(board,'div','','measure');
        figure.setAttribute('aria-hidden','true');
        figure.innerHTML=`<svg viewBox="0 0 310 146" fill="#10385a" text-anchor="middle">
          <g stroke="#126778" stroke-width="2" stroke-linejoin="round">
          <rect x="65" y="40" width="148" height="76" fill="#baf2e4"/>
          ${y===6?'<path d="M65 40l42 -28h148l-42 28Z" fill="#e1faf4"/><path d="M213 40l42 -28v76l-42 28Z" fill="#66cabf"/>':''}</g>
          <text x="139" y="138">${n} cm</text><text x="32" y="82">${y===6?m:'?'} cm</text>
          ${y===6?'<text x="275" y="113">'+(r+2)+' cm</text>':'<text x="139" y="83">'+n*m+' cm²</text>'}</svg>`;
      }else if(studio)studio.rectangle(ui,n,m,y);
      else big('▭');
      number(a,pick(['','Add all four sides.','Multiply length by width.','Divide area by length.','Multiply all three dimensions.']));return;
    }
    if(['words','bee','treasure','alphabet'].includes(key)){
      const bank=pick([
        'happy|hapy|glad|joyful;small|smal|tiny|little;quick|quik|fast|speedy;brave|braiv|bold|fearless;silent|silant|quiet|noiseless',
        'careful|carefull|cautious|watchful;finish|finsh|complete|conclude;bright|brite|shining|radiant;kind|kynd|caring|gentle;enormous|enourmous|huge|gigantic',
        'curious|curius|inquisitive|interested;ancient|anshent|very old|historic;difficult|dificult|hard|challenging;pleasant|plesant|enjoyable|lovely;correct|corect|accurate|right',
        'frequent|frequant|common|regular;generous|generus|giving|unselfish;essential|esential|necessary|vital;fortunate|fortunite|lucky|favoured;delicate|delicite|fragile|breakable',
        'reluctant|reluctent|unwilling|hesitant;exaggerate|exagerate|overstate|magnify;consequence|consequense|result|outcome;meticulous|meticulus|precise|thorough;persevere|perservere|persist|continue'
      ]).split(';').map(s=>s.split('|'));
      const [word,wrong,meaning,synonym]=bank[r];
      if(key==='words'){
        ask('Build a word meaning “'+meaning+'”.','Spell '+word+'. It means '+meaning+'.');
        const chunks=word.match(y<=3?/.{1}/g:/.{1,2}/g);
        orderTiles(chunks,null,word+' means '+meaning+'.');return;
      }
      if(key==='bee'){
        ask('Which spelling means “'+meaning+'”?','Which is the correct spelling of '+word+'?');
        options(word,[wrong,word.slice(0,-1)+word.at(-1).repeat(2),word[0]+word.slice(2)],'Say the word slowly. It starts with '+word.slice(0,2)+'.');return;
      }
      if(key==='treasure'){
        ask('Which word is closest in meaning to “'+word+'”?');if(y<5 && !studio)big('💎');
        options(synonym,bank.filter(b=>b[0]!==word).map(b=>b[3]),'Think of a word meaning “'+meaning+'”.');return;
      }
      const roots=pick(['bag cat dog egg frog green hat ice jam kite','barn bank band base ball back bath bare bark bay','plant plane plank place plate plain plan play plaza planet','station statue stable stack stamp staff stage stain stair stall','conserve consider constant construct consult consumer contact content contest context']);
      const words=roots.split(' ').slice(r,r+2+y).sort();
      ask('Put the words in dictionary order.');
      orderTiles(words,null,'You sorted the words alphabetically.');return;
    }
    if(key==='phonics'||key==='rhyme'){
      const sets=key==='phonics'?[
        'rain train run red;boat coat book bat;feet sheep pet fit;moon spoon foot sun;light kite sit bit',
        'play rain pan sand;tree green grey bread;phone photo pot pan;chair cheese ship cup;thin thumb then tin',
        'bread head bead seed;cloud town low snow;kite chorus chef chair;shout chef chain cat;bird turn bear bed',
        'great break treat sweat;rough enough though through;blue flew sew toe;stone grown brown down;fair pear near ear',
        'knight write net knit;science city coat cup;giant gentle gift give;measure vision mission vase;chef machine chin chorus'
      ]:[
        'rain train road run;boat coat bat boot;mouse house moon mess;cake lake lock look;feet street foot fit',
        'bear chair bee ear;night light neat net;stone phone stand seen;play grey pull plate;sky fly key fan',
        'fair pear fear fur;blue shoe bow show;rough tough through cough;bread said bead bird;know toe new now',
        'weight straight wheat wide;flight height eight hat;below snow rain cabin;delight tonight delicate ticket;explain train plan paint',
        'through blue though rough;could wood cold cloud;enough stuff cough dough;machine green mine mountain;despair square spear sport'
      ];
      const [target,answer,...others]=sets[d].split(';')[r].split(' ');
      let task='rhymes with';
      if(key==='phonics'){
        task=pick(['has the same vowel sound as',r>=2?'begins with the same sound as':'has the same vowel sound as',r===2||r===3?'begins with the same sound as':'has the same vowel sound as','has the same vowel sound as',r===3?'contains the same middle consonant sound as':r===0?'has the same vowel sound as':'begins with the same sound as']);
      }
      ask('Which word '+task+' “'+target+'”?','Which word '+task+' '+target+'? '+[answer,...others].sort().join(', '));
      choose(answer,others,'Say each word aloud. Listen to the sounds, not just the letters.',target+' and '+answer+' share the sound.','labels');return;
    }
    if(key==='sentence'){
      const starts=['A little owl','The young artist','A curious fox','The brave sailor','Our school team'];
      const verbs=['flew into the forest','painted a landscape','followed the tracks','sailed across the bay','won the final'];
      const time=['at sunset','before lunch','after dawn','on Saturday','last week'][r];
      const first=['As the sky grew dark','When the room fell silent','Although it was cold','After the wind eased','Despite the rain'][r];
      const subject=starts[r],action=verbs[r];
      const sentence=pick([subject+' '+action+'.',subject+' '+action+' '+time+'.',subject+' '+action+' '+time+' without any trouble.',first+', '+subject.toLowerCase()+' '+action+'.',first+', '+subject.toLowerCase()+' '+action+' '+time+'.']);
      if(studio) return studio.train(ui,sentence);
      ask('Rebuild the sentence. Use Listen to hear it.',sentence);
      orderTiles(sentence.split(' '),null,sentence);return;
    }
    if(key==='story'){
      const stories=[
        ['Pip left a bowl of water outside. By dawn the water was solid.','What happened?','It froze','It boiled','It spilled','The water changed into a solid.'],
        ['Ava packed a towel and goggles. She headed for the pool.','What will she probably do?','Swim','Paint','Read','Think about what goggles protect.'],
        ['The last bus pulled away. Leo looked at his watch and sighed.','Why did Leo sigh?','He missed his bus','He loved his watch','He found a seat','The bus left without him.'],
        ['Rina carried a library book in a waterproof bag. Dark clouds gathered.','Why did Rina use the bag?','To keep the book dry','To make it heavier','To return a toy','Dark clouds suggest rain.'],
        ['Mud led from the open door to Max’s bed. His paws were wet.','Who likely made the marks?','Max','A fish','A bird in a cage','Follow the muddy trail.']
      ];
      const more=[
        ['Ava put up a sign asking walkers to stay on the path. Tiny shoots were appearing beside it.','What was Ava trying to protect?','New plants','The sign','The walkers’ shoes','Shoots are young plants.'],
        ['The class planted seeds in two pots. Both got water, but only the pot by the window grew green leaves.','What might have helped the leaves turn green?','Light','Extra water','A different class','Both pots received water.'],
        ['After two missed goals, Noor practised every afternoon. At the next match she volunteered to kick first.','Which quality does Noor show?','Persistence','Carelessness','Impatience','Look at how she responds to setbacks.'],
        ['The theatre went dark. A hush fell over the crowd as the curtain rose.','What is about to begin?','A performance','A lunch break','A bus trip','The rising curtain is a clue.'],
        ['Sam read the last page twice, closed the book and immediately opened it at page one.','Which inference has the strongest support?','Sam wants to reread it','Sam wrote the book','Sam lost the book','Follow what Sam did after finishing.']
      ];
      const advanced=[
        ['The park was a patchwork quilt of picnic rugs. From the hill, Maya could barely see the grass.','What does the quilt metaphor suggest?','Many colours and shapes','The park was indoors','Everyone was asleep','Imagine the scene from above.'],
        ['Our team needs a longer lunch break, said Finn. Every player I asked agreed. He had asked just his three teammates.','What weakens Finn’s claim about the whole team?','His sample is small','He asked a question','He used a number','Think about who was left out.'],
        ['The old gate groaned as I pushed it. Even the trees seemed to hold their breath.','What mood does the author create?','Suspense','Celebration','Boredom','Notice the sounds and sudden stillness.'],
        ['The advert called the bottle unbreakable. The small print said it had only been tested on carpet.','Which evidence would best test the claim?','Drops on different surfaces','The colour range','A new slogan','The claim covers more than carpet.'],
        ['“Lovely weather,” said Lee as rain filled his shoes and wind tore his umbrella away.','What makes the remark ironic?','The scene contradicts it','The speaker is silent','The weather is pleasant','Compare the words with events.']
      ];
      const [text,q,a,b,c,why]=(y===2?stories:y===3?more:y===4?more:y===5?advanced:advanced)[r];
      const evidence=y===4||y===6;
      const evidenceSets=y===4?[
        ['Tiny shoots were appearing','Ava put up a sign','Walkers used the path'],
        ['Only the pot by the window grew green leaves','Both got water','The class planted seeds'],
        ['Noor practised every afternoon','The match took place','There were two goals'],
        ['The curtain rose','There was a crowd','The building had lights'],
        ['He immediately opened it at page one','He closed the book','The book had a last page']
      ]:[
        ['The rugs are compared to a patchwork quilt','Maya stands on a hill','The park has grass'],
        ['He asked just three teammates','Finn talks about lunch','The team has players'],
        ['The trees seemed to hold their breath','There is a gate','There are trees'],
        ['It was only tested on carpet','It was advertised','The product is a bottle'],
        ['Rain filled his shoes','Lee spoke aloud','Lee had shoes']
      ];
      const evidenceClaim=y===6?['Many colours and shapes','His sample is small','The author creates suspense','More surfaces need testing','The weather was unpleasant'][r]:a;
      ask(evidence?'Which clue best supports “'+evidenceClaim+'”?':q,text+' '+(evidence?'Which clue best supports '+evidenceClaim+'?':q));
      box(text);
      if(evidence)options(evidenceSets[r][0],evidenceSets[r].slice(1),why);
      else options(a,[b,c],why);
      return;
    }
    if(key==='memory'||key==='spot'){
      const pairs=y<=3?4:6;
      const cols=y<=3?4:y===4?4:4;
      const grid=()=>{const g=make(board,'div','','tiles mathcards');g.style.setProperty('--n',cols);return g;};
      const row=grid();
      if(key==='spot'){
        const count=cols*(y<=3?2:3);
        const diff=mix(range(0,count-1)).slice(0,y-1);
        const bottom=grid();
        let left=diff.length;
        ask('Find '+left+' changed '+(left===1?'number':'numbers')+' in the lower grid.');
        for(let i=0;i<count;i++){
          const value=(10**(Math.min(y,4)-1))+random(8*10**(Math.min(y,4)-1));
          const format=v=>y>=5?(v/100).toFixed(2):String(v);
          make(row,'span',format(value));
          const changed=diff.includes(i);
          button(bottom,format(changed?value+10**random(Math.min(3,y-1)):value),b=>{
            if(!changed)return hint('Compare each digit with the same position above.');
            b.disabled=true;b.className='found';
            if(!--left)win('Every difference found!');else hint(left+' left.');
          });
        }
        return;
      }
      ask('Match each calculation to its value.');
      const cards=range(1,pairs).flatMap(i=>{
        const a=i+r+2;
        const [exp,value]=pick([[a+' + 8',a+8],[a+' × 4',4*a],[a*6+' ÷ 6',a],[a+'/10',(a/10).toFixed(1)],['25% of '+a*8,a*2]]);
        return [[i,exp],[i,value]];
      });
      let first=null,locked=false,found=0;
      mix(cards).forEach(([id,label],i)=>{
        const b=button(row,'?',()=>{
          if(locked || b===first?.b)return;
          b.textContent=label;b.className='open';b.removeAttribute('aria-label');
          if(!first){first={id,b,hide};return;}
          const prev=first;first=null;
          if(prev.id===id){
            prev.b.disabled=b.disabled=true;
            prev.b.className=b.className='found';
            if(++found===pairs)win('Every pair matched!');else hint('Pair found!');
          }else{
            locked=true;hint('Try to remember both positions.');
            setTimeout(()=>{prev.hide();hide();locked=false;},1550);
          }
        });
        function hide(){b.textContent='?';b.className='back';b.setAttribute('aria-label','Card '+(i+1));}
        hide();
      });
      return;
    }
    if(key==='bridge'){
      const pieces=mix(range(2,y+5)).slice(0,4+d);
      const want=mix(pieces).slice(0,2+Math.floor(d/2)).reduce((a,b)=>a+b);
      const unit=y>=5?10:1;
      ask('Build a bridge '+want/unit+' m long. Use each piece at most once.');
      const progress=make(board,'progress');
      progress.max=want;progress.value=0;progress.setAttribute('aria-label','Bridge length');
      const tray=line('choices pieces labels'),used=[];
      function update(){
        const sum=used.reduce((v,p)=>v+p.n,0);
        progress.value=sum;
        if(sum===want)win('🚗 Across safely! '+used.map(p=>p.n/unit).join(' + ')+' = '+want/unit+' m');
        else hint('Built '+sum/unit+' m. '+(want-sum)/unit+' m to go.');
      }
      pieces.forEach(k=>button(tray,k/unit+' m',b=>{
        if(progress.value+k>want)return hint('Too long. Undo a piece or choose a shorter one.');
        used.push({n:k,b});b.disabled=true;update();
      }));
      button(actions,'Undo',()=>{if(used.length)used.pop().b.disabled=false;update();});update();return;
    }
    if(key==='robot'||key==='maze'){
      const robot=key==='robot',size=pick([4,5,5,6,6]);
      const grid=make(board,'div','','tiles');
      grid.style.setProperty('--n',size);
      const end=size-1, origin=(size-1)*size;
      const moves=[-size,1,size,-1];
      // Carve an unbroken path through a random field, keeping its middle key reachable.
      const path=[origin];
      mix([...Array(size-1).fill(0),...Array(size-1).fill(1)]).forEach(i=>path.push(path.at(-1)+moves[i]));
      const middle=path[size-1];
      const walls=mix(range(0,size*size-1).filter(i=>!path.includes(i))).slice(0,4+d*2+r);
      const cells=range(0,size*size-1).map(i=>make(grid,'span','',''));
      let pos=origin,hasKey=robot && y<4,busy=false,queue=[];
      const goal=robot?'⭐':'🏡',hero=robot?'🤖':'🐇';
      function paint(){
        cells.forEach((cell,i)=>{
          cell.textContent=pos===i?hero:i===end?goal:i===middle&&!hasKey?'🔑':'';
          cell.className=walls.includes(i)?'wall':'';
        });
      }
      ask((robot?'Plan moves and press Run. ':'Move with the arrows. ')+(hasKey?'Reach the star.':'Get the key and reach '+(robot?'the star.':'home.')));
      paint();
      const steps=make(board,'div','','trail');
      function move(i){
        const next=pos+moves[i];
        if(!cells[next]||Math.abs(next%size-pos%size)>1||walls.includes(next)){
          hint('Blocked. Try another direction.');return false;
        }
        if(next===end&&!hasKey){hint('Collect the key first.');return false;}
        pos=next;
        if(pos===middle)hasKey=true;
        paint();
        if(pos===end){win('You reached the goal!');return false;}
        hint(hasKey?'Keep going!':'Find the key.');return true;
      }
      const arrows=['↑','→','↓','←'],pad=line('choices');
      arrows.forEach((arrow,i)=>button(pad,arrow,()=>{
        if(busy)return;
        if(!robot)return move(i);
        if(queue.length>=12)return hint('Run your moves before adding more.');
        queue.push(i);steps.textContent=queue.map(j=>arrows[j]).join(' ');
      }).setAttribute('aria-label',['Up','Right','Down','Left'][i]));
      if(robot){
        button(actions,'Clear',()=>{if(!busy){queue=[];steps.textContent='';}});
        check('Run',async()=>{
          if(busy)return;
          if(!queue.length)return hint('Choose at least one arrow.');
          busy=true;
          for(const i of queue){
            await new Promise(resolve=>setTimeout(resolve,260));
            if(!move(i))break;
          }
          queue=[];steps.textContent='';busy=false;
        });
      }
      return;
    }
    // Fictional measurements are for practice. Units stay consistent within each table.
    const labs={
      garden:['Seedling growth','Height (cm)',['Bean','Pea','Corn'],'Which seedling is tallest?'],
      animals:['Wildlife count','Sightings',['Koala','Wombat','Possum'],'Which animal was seen most often?'],
      weather:['Rain gauge','Rain (mm)',['Monday','Tuesday','Friday'],'Which day was wettest?'],
      recycle:['School recycling','Mass (kg)',['Paper','Glass','Metal'],'Which material had the greatest mass?'],
      space:['Rover missions','Distance (m)',['Nova','Orbit','Luna'],'Which rover travelled farthest?'],
      butterfly:['Butterfly survey','Butterflies',['Creek','Garden','Hill'],'Which site had the largest count?']
    };
    const [title,unit,names,question]=labs[key];
    if(r===0 || r===3){
      const investigations={
        garden:[
          ['Which part takes up water?','Roots','Petals','Fruit'],
          ['Which part carries water up from the roots?','Stem','Flower','Seed'],
          ['Which gas do plants take in for photosynthesis?','Carbon dioxide','Helium','Hydrogen'],
          ['What should change in a fair test of light on growth?','Light exposure only','Light and water','Light and soil type'],
          ['Why repeat a growth test with several plants?','Reduce the effect of individual variation','Guarantee the prediction','Avoid measuring growth'],
          ['Two plants get different amounts of water and light. Can light alone explain the difference?','No, water also varied','Yes, light always wins','Yes, if one was taller']
        ],
        animals:[
          ['Which animal has feathers?','Magpie','Bat','Lizard'],
          ['Which animal feeds its young milk?','Whale','Shark','Penguin'],
          ['What helps a duck push against water?','Webbed feet','A small tail','Its eye colour'],
          ['Which is a producer in a grassland food chain?','Grass','Rabbit','Fox'],
          ['If insects decline, which bird loses most of its food?','An insect eater','A fish specialist','A seed specialist'],
          ['Why survey wildlife at several times of day?','Animals have different active periods','All animals sleep at midday','It guarantees every animal is seen']
        ],
        weather:[
          ['Which tool measures rain?','Rain gauge','Clock','Ruler alone'],
          ['What can a thermometer measure?','Air temperature','Wind direction','Rain volume'],
          ['When liquid water becomes vapour, what happens?','Evaporation','Freezing','Melting'],
          ['What forms tiny cloud droplets as moist air cools?','Condensation','Melting','Combustion'],
          ['Which data best describes a local climate?','Decades of records','One storm','One sunny week'],
          ['Why compare temperatures in similar shaded locations?','Reduce direct heating by sunlight','Avoid all wind','Make readings identical']
        ],
        recycle:[
          ['Which item can be used again for water?','Refillable bottle','Banana peel','Old tissue'],
          ['Which item can become compost?','Apple core','Metal lid','Glass jar'],
          ['Which material is attracted to a magnet?','Steel','Paper','Glass'],
          ['Which action prevents waste before it is made?','Avoid extra packaging','Sort used packaging','Collect litter'],
          ['Which step protects paper recycling from food contamination?','Keep it clean and dry','Mix in leftovers','Soak it in oil'],
          ['Which measure fairly compares waste across different sized schools?','Kilograms per student','Total kilograms alone','Number of classrooms']
        ],
        space:[
          ['What gives Earth light during the day?','Sun','Moon','Mars'],
          ['What causes day and night?','Earth spinning','Moon changing shape','Clouds moving'],
          ['How long does one Earth orbit around the Sun take?','About a year','One day','One week'],
          ['Why does the Moon appear to change shape?','We see different portions of its sunlit half','It shrinks','Earth blocks it every week'],
          ['What mainly causes Earth’s seasons?','Tilt of its axis as it orbits','Changes in cloud colour','Moon phases'],
          ['What keeps a satellite in orbit around Earth?','Gravity and its sideways motion','Air pushing upwards','Earth’s shadow']
        ],
        butterfly:[
          ['What hatches from a butterfly egg?','Caterpillar','Adult butterfly','Flower'],
          ['Which stage follows the caterpillar?','Pupa','Egg','Adult immediately'],
          ['Why are host plants important?','They feed the caterpillars','They turn into butterflies','They prevent all rain'],
          ['What is the change from larva to adult called?','Metamorphosis','Germination','Condensation'],
          ['What can butterflies transfer as they visit flowers?','Pollen','Roots','Bark'],
          ['Why count for the same length of time at each site?','Keep observation effort comparable','Ensure counts are equal','Prevent flowers opening']
        ]
      };
      const [prompt,correct,...other]=investigations[key][d+(r===3?1:0)];
      if(studio && key==='space') return studio.orbit(ui,prompt,correct,other,d+(r===3?1:0));
      ask(prompt);if(y<5 && !studio)big({garden:'🌱',animals:'🐾',weather:'🌦️',recycle:'♻️',space:'🪐',butterfly:'🦋'}[key]);
      choose(correct,other,'Think about what you could observe or measure.',correct+' is right.','labels');return;
    }
    const factor=1+random(4)+r;
    const values=mix(y===6?[4,4+r,5+r]:[2,3+r,7+2*r]).map(v=>v*factor);
    if(studio && (key==='space'||y<5)) studio.rovers(ui,names,values,key,unit,title);
    const table=make(board,'table','','data');
    make(table,'caption',title+' · practice data');
    const head=make(table,'tr');make(head,'th','Group');make(head,'th',unit);
    names.forEach((name,i)=>{const tr=make(table,'tr');make(tr,'td',name);const value=make(tr,'td',values[i]);if(y>=5)value.style.setProperty('--amount',100*values[i]/Math.max(...values)+'%');});
    const largest=Math.max(...values),smallest=Math.min(...values);
    if(y===2){
      const high=r%2===0;
      ask(high?question:'Which row has the lowest value?');
      options(names[values.indexOf(high?largest:smallest)],names,'Compare all three measurements.');return;
    }
    const total=values.reduce((a,b)=>a+b);
    const [q,a,why]=pick([null,
      ['How much larger is the highest reading than the lowest?',largest-smallest,'Subtract the smallest value from the largest.'],
      ['What is the total for '+names[r%3]+' and '+names[(r+1)%3]+'?',values[r%3]+values[(r+1)%3],'Add the two named readings.'],
      ['What is the mean of the three values?',total/3,'Add all three, then divide by three.'],
      ['By what percentage does the largest reading exceed the smallest?',100*(largest-smallest)/smallest,'Divide the difference by the smallest reading and multiply by 100.']
    ]);
    ask(q);number(a,why,'labels',y===6?25:1); 
  }
  return {play,describe};
})();
