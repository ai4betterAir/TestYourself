'use strict';
(()=>{
const {register}=AcornArcade;
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
register('alphabet','Match letter cases|Put letters in order|First letters|Second letters|Dictionary order|Shared prefixes|Precision sorting',
({y,r,ask,match,build,seq,caption,mix,scene})=>{
  if(!y){
    const chars=letters.slice(5*r,r===4?26:5*r+5);
    const pairs=[...chars].map(c=>[c,c.toLowerCase()]);
    ask('Match each capital letter with its small letter.');
    return match({pairs,cls:'ax-abc',why:'Look at the shape of each letter. Try the other small letters.',success:pairs.map(a=>a.join('')).join('   ')});
  }
  const banks=[
    'ant bee cat dog egg fox goat hat ink jam kite leaf',
    'bark beak bike boat bug card desk dive dove drum duck dune',
    'pin pit pig pie pile pipe pick pink pine pitch pilot picnic',
    'steam stand still stitch storm stop star step steep store stone style',
    'construct consult constant context contest continue control contrast contact contain contract content'
  ];
  const items=y===1?[...letters.slice(5*r,r===4?26:5*r+5)]:mix(banks[y-2].split(' ')).slice(0,y+2).sort();
  ask(y===1?'Catch the letters in alphabetical order.':'Sort the books into dictionary order.');
  caption(y===1?'A  →  Z':'Library return shelf');
  build({items,cls:'ax-books',why:'Compare from left to right. If the start matches, look at the next letter.',success:items.join(' → '),auto:true});
});

// The sound in each group is independent of its spelling.
const sounds=[
  'ball bat bee dog fox;cat cow cup hen pig;dog duck doll cat bee;fish fox fan dog sun;sun sock sand cat hen',
  'ship shell shop chip thin;chair chess chick ship shoe;thin bath teeth pen tin;stop star step spin top;frog free fruit flag fan',
  'rain train day sad cap;see green leaf red pet;light kite my lid sit;boat goat snow hot sock;moon spoon blue book good',
  'play eight snail bread clap;tree feet beach head grey;phone photo fish pot pan;chair cheese chalk ship kite;thin thumb bath fin tin',
  'bread head said bead seed;cloud town shout low snow;kite chorus school chef chair;shout chef ocean chain cat;bird turn fern bear bed',
  'great break weight treat sweat;rough enough stuff though through;blue flew moon sew toe;stone grown throat brown down;fair pear care near ear',
  'knight write right net knit;city science cycle coat cup;giant gentle judge gift give;measure vision treasure mission vase;chef machine nation chin chorus'
];
const rhymes=[
  'cat hat bat dog pig;dog log frog sun cat;bee tree key cow hat;fox box socks cat car;sun fun run fish pig',
  'cake snake lake cat duck;hop mop top hat tip;hen pen ten hand man;fish dish wish ship shell;blue shoe two bay ball',
  'rain train plane road run;boat coat goat bat boot;mouse house blouse moon mess;night light kite knit nest;bear pear chair beer bird',
  'sea key free say eye;phone stone own song gone;hair square pear here fear;know show toe now shoe;high sky buy hill play',
  'through blue grew though rough;right height kite eight lightest;break ache lake back speak;sew grow slow cow few;heard bird word hard beard',
  'ocean motion notion open often;pair there stair steer fear;weigh grey play why wet;enough tough stuff though cough;great weight straight greet ground',
  'division vision revision mission season;station nation creation action static;delight unite invite little weight;repair compare unfair appear retire;conclusion illusion confusion cushion cousin'
];
function soundGame(rhyme){
  return ({y,r,scene,make,ask,caption,collect,display,photo})=>{
    const [base,a,b,c,d]=(rhyme?rhymes:sounds)[y].split(';')[r].split(' ');
    const cue=rhyme?'rhyme with':y===0?'start with the same sound as':y===1&&r>=3?'start with the same blend as':'share the focus sound in';
    const focus=y===0?'':y===1?["sh","ch","th","st","fr"][r]:[
      ['ai','ee','igh','oa','oo'],['ay','ee','ph','ch','th'],['ea','ou','k','sh','ir'],['ea','ough','ue','one','air'],['igh','c','g','s','ch']
    ][y-2][r];
    const task=`Find two words that ${cue} “${base}”.`;
    ask(task,task+' Your choices include '+[c,a,d,b].join(', ')+'.');
    display(base);
    if(!rhyme&&focus)caption('Listen for “'+focus+'” in '+base);
    const examples=new Set(['cat','dog','bee','fox','fish','ball','bat','cow','hen','pig','frog','duck','box','snake','goat','mouse','bear','bird','ant']);
    collect({right:[a,b],wrong:[c,d],cls:rhyme?'ax-lilies':'ax-rockets',render(btn,word){if(!y&&examples.has(word))photo(btn,word,'');},
      why:rhyme?'Say the words aloud. Listen from the last stressed vowel to the end.':'Listen to the sound. The same sound can have different spellings.',
      success:base+', '+a+' and '+b+(rhyme?' rhyme.':' share that sound.')});
  };
}
register('phonics','First sounds|Blends and digraphs|Long vowels|Spelling patterns|Different spellings|Vowel choices|Complex sounds',soundGame(false));
register('rhyme','Rhyming pairs|Word families|Rhyming endings|Sound and spelling|Tricky endings|Multisyllable rhymes|Stressed endings',soundGame(true));

const vocabulary=[
 'cat:pet that purrs;dog:pet that barks;fox:bushy-tailed animal;hen:bird that lays eggs;pig:farm animal that grunts',
 'duck:bird with webbed feet;frog:animal that hops;fish:animal with fins;crab:animal with claws;goat:farm animal with horns',
 'happy:glad;small:tiny;quick:fast;brave:bold;silent:quiet',
 'careful:cautious;finish:complete;bright:shining;kind:caring;enormous:huge',
 'curious:eager to learn;ancient:very old;difficult:hard to do;pleasant:enjoyable;correct:accurate',
 'frequent:happening often;generous:willing to share;essential:necessary;fortunate:lucky;delicate:easily damaged',
 'reluctant:unwilling;exaggerate:overstate;consequence:result of an action;meticulous:extremely careful;persevere:keep trying'
];
register('words','Build short words|Blends and digraphs|Letters and sounds|Word meanings|Spelling patterns|Word structure|Advanced vocabulary',
({y,r,build,photo,scene,caption,ask,mix})=>{
  const [word,meaning]=vocabulary[y].split(';')[r].split(':');
  ask(y<2?'Spell the name of this animal.':'Build a word meaning “'+meaning+'”.','Spell '+word+'. '+(y<2?'':'It means '+meaning+'.'));
  if(y<2)photo(scene,word);else caption(meaning);
  const items=y<4?[...word]:word.match(/.{1,2}/g);
  const pool=items.concat(y<2?[]:mix(['e','i','s','a','oo','er'].filter(s=>!items.includes(s)&&s.length===(y<4?1:2))).slice(0,2));
  build({items,pool,cls:'ax-blocks',why:i=>'Listen again. Space '+(i+1)+' starts with “'+items[i][0]+'”.',success:word+' — '+meaning+'.',auto:y<2});
});
const beeWords=[
 'cat dog hen pig fox','ship clock green beach brush','rabbit letter sunny school little',
 'because friend answer people enough','separate beautiful library surprise believe',
 'necessary environment opportunity familiar definitely','accommodate conscientious privilege pronunciation perseverance'
];
register('bee','First letters|Missing sounds|Double letters|Tricky spelling|Silent letters|Proofreading|Advanced spelling',
({y,r,scene,ask,display,photo,btn,bar,make,caption,done,miss,ping,mix})=>{
  const word=beeWords[y].split(' ')[r];
  const indices=[[0,0,0,0,0],[1,1,2,1,3],[3,3,3,2,3],[3,2,2,2,3],[3,2,3,3,3],[2,6,4,3,5],[3,5,5,3,8]];
  const first=indices[y][r],second=word.length-2;
  const holes=[...new Set([first,...(y>=3?[second]:[]),...(y>=5?[1]:[])])].sort((a,b)=>a-b);
  const clue=['pet that purrs','pet that barks','egg-laying bird','farm animal that grunts','wild animal with a bushy tail'][r];
  ask(y<2?'Fill the missing letter.':'Fill the empty honeycombs to spell the word.','Spell '+word+'. Fill the missing letters.');
  if(!y)photo(scene,word);
  const strip=bar('ax-hive',scene);
  const cells=[...word].map((c,i)=>make(strip,'b',holes.includes(i)?'?':c,holes.includes(i)?'empty':''));
  const pool=mix([...new Set([...holes.map(i=>word[i]),...'aeiostrbcfn'.split('').filter(c=>!word.includes(c)).slice(0,3)])]);
  let pos=0;
  function update(){
    cells[holes[pos]].className='active';
    note.textContent=y===0?clue:'Missing letters • '+(pos+1)+' / '+holes.length;
  }
  const note=caption('');update();
  const tray=bar('ax-bee-bank');
  pool.forEach(c=>btn(tray,c,b=>{
    const i=holes[pos];
    if(c!==word[i])return miss(i&&word[i]===word[i-1]?'Double the letter before this gap.':'Use Listen. Try the highlighted gap again.',b);
    cells[i].textContent=c;cells[i].className='fixed';ping(pos++);
    if(pos===holes.length){note.textContent='Hive complete';done('You spelled “'+word+'” correctly.');}
    else update();
  }));
});

const treasures=[
 'cat dog bee fox hen pig cow ant bat duck goat frog',
 'fish crab duck frog bear bird goat sheep horse snake mouse turtle',
 'happy:glad small:tiny quick:fast brave:bold quiet:silent start:begin end:finish tidy:neat mad:angry cold:chilly',
 'huge:enormous bright:radiant calm:peaceful help:assist select:choose clever:smart mend:repair gather:collect reply:answer rapid:swift',
 'ancient:old cautious:careful delicate:fragile scarce:rare vanish:disappear purchase:buy journey:trip accurate:correct observe:watch eager:keen',
 'reluctant:unwilling abundant:plentiful sufficient:enough conceal:hide demonstrate:show crucial:vital obtain:acquire inquire:ask diminish:decrease preserve:protect',
 'impartial:unbiased ambiguous:unclear meticulous:thorough inevitable:unavoidable resilient:tough concise:brief plausible:believable diminish:reduce substantial:considerable persist:persevere'
];
register('treasure','Picture clues|Read and match|Synonyms|Word pairs|Precise vocabulary|Word meanings|Nuances of meaning',
({y,r,match,photo,ask,seq})=>{
  const words=treasures[y].split(' ');
  const pairs=seq(y<2?3:y<4?4:5,i=>{
    const word=words[(r*2+i)%words.length];return y<2?[word,word]:word.split(':');
  });
  ask(y<2?'Unlock the treasure. Match each animal to its word.':'Unlock the treasure. Match words with similar meanings.');
  match({pairs,cls:'ax-keys',why:y<2?'Say the animal name. Look at the first letter.':'Try using each word in the same sentence.',success:'All the locks are open!',draw(b,v,side){if(!side&&y<2){b.textContent='';photo(b,v);}}});
});

// passage, question, inference, alternatives, observation that supports it
const cases=[
['The dog is wet.|It ran in the rain.|Did the dog get wet or dry?|Wet|Dry|It ran in the rain.',
 'A cat is asleep.|It curls up on a mat.|Where is the cat?|On a mat|In a box|It curls up on a mat.',
 'A bird sees a seed.|It picks it up in its beak.|What did the bird pick up?|A seed|A leaf|A bird sees a seed.',
 'The pig is hot.|It sits in cool mud.|What helps the pig cool down?|Mud|Sand|It sits in cool mud.',
 'A hen makes a nest.|She sits on three eggs.|How many eggs are there?|Three|Two|She sits on three eggs.'],
['The sand was dry.|A wave washed over the castle.|What made the sand wet?|A wave|A shovel|A wave washed over the castle.',
 'Tim had a red scarf.|He wrapped it round his neck and shivered.|How did Tim feel?|Cold|Hot|He wrapped it round his neck and shivered.',
 'Kay put a seed into a pot.|A green shoot appeared a week later.|What happened to the seed?|It grew|It blew away|A green shoot appeared a week later.',
 'The bell rang.|Children packed their bags and went home.|What had just ended?|School|Breakfast|Children packed their bags and went home.',
 'The path was long.|After the walk, Ali drank two glasses of water.|How did Ali probably feel?|Thirsty|Angry|After the walk, Ali drank two glasses of water.'],
['Ava put her book down.|She switched off the lamp and pulled the quilt up.|What will Ava probably do next?|Go to sleep|Go cycling|She switched off the lamp and pulled the quilt up.',
 'The field was covered in puddles.|The referee sent everyone back inside.|Why did the match stop?|The ground was too wet|It was too sunny|The field was covered in puddles.',
 'A parcel sat on the porch.|Dad hid it and fetched wrapping paper.|What was Dad planning?|A surprise|A repair|Dad hid it and fetched wrapping paper.',
 'The bus pulled away.|Mo raced to the stop but only saw its tail lights.|What happened to Mo?|He missed the bus|He was driving the bus|Mo raced to the stop but only saw its tail lights.',
 'Fresh crumbs led from the bag to the kennel.|The kitchen door was open.|Who most likely took the bread?|The dog|A fish|Fresh crumbs led from the bag to the kennel.'],
['The class tested soil on a slope.|The uncovered soil washed away when the roots were removed.|What did the roots help prevent?|Erosion|Sunburn|The uncovered soil washed away when the roots were removed.',
 'The library was still open.|Mia whispered and walked on tiptoe past the study group.|What does this suggest about Mia?|She was considerate|She was impatient|Mia whispered and walked on tiptoe past the study group.',
 'The team lost the first game.|Every afternoon they met to practise the same pass.|What quality did the team show?|Determination|Carelessness|Every afternoon they met to practise the same pass.',
 'A long queue stretched past the corner.|The last ticket sold before the doors opened.|What can you infer about the show?|It was popular|It was free|The last ticket sold before the doors opened.',
 'Ben shut the book at the last page.|He immediately turned back to chapter one and smiled.|How did Ben probably feel?|Keen to read it again|Relieved to be rid of it|He immediately turned back to chapter one and smiled.'],
['A cracked path wound through the park.|Ava fenced off the patch where tiny shoots were emerging.|Why did Ava put up the fence?|To protect new growth|To mark a race|Ava fenced off the patch where tiny shoots were emerging.',
 'Both seedlings were watered equally.|Only the one beside the window developed strong green leaves.|Which difference might explain the result?|Light exposure|Amount of water|Only the one beside the window developed strong green leaves.',
 'The final was approaching.|Despite the early start, Noor never missed a training session.|Which description fits Noor best?|Committed|Indifferent|Despite the early start, Noor never missed a training session.',
 'The curtain began to rise.|My knees shook as I tried to remember my first line.|What emotion does the narrator convey?|Stage fright|Boredom|My knees shook as I tried to remember my first line.',
 'The shop displayed a shiny new bike.|Sam counted his savings for the third time and sighed.|What is the likely problem?|The bike costs too much|The tyres need air|Sam counted his savings for the third time and sighed.'],
['From the hill the picnic rugs were a patchwork quilt.|Families waved from the grass below.|What does the metaphor emphasise?|A pattern of different colours|The temperature of the grass|From the hill the picnic rugs were a patchwork quilt.',
 'Finn claimed that the entire school wanted longer lunches.|His survey included just three teammates.|What weakens the claim?|The sample may be biased|The topic is unimportant|His survey included just three teammates.',
 'The wind dropped as I opened the gate.|Even the trees seemed to hold their breath.|Which mood is created by the personification?|Suspense|Celebration|Even the trees seemed to hold their breath.',
 'An advert described the bottle as unbreakable.|The fine print mentioned only drops onto thick carpet.|What should the tester vary next?|Landing surface|Label colour|The fine print mentioned only drops onto thick carpet.',
 '“Lovely weather,” Lee muttered.|Rain filled his shoes and wind tore his umbrella away.|How should we interpret his remark?|It is ironic|It is sincere praise|Rain filled his shoes and wind tore his umbrella away.'],
['The council credited new bins for a fall in litter.|Volunteer clean-ups doubled during the same period.|Why is the causal claim uncertain?|Another change may explain it|Bins cannot affect litter|Volunteer clean-ups doubled during the same period.',
 'We were promised a garden for everyone.|The only entrance was a steep flight of steps.|What is the writer implicitly criticising?|A gap between promise and access|The choice of flowers|The only entrance was a steep flight of steps.',
 'The mayor called the closure a brief inconvenience.|For us, it meant two extra buses every day for a year.|How does the narrator challenge the mayor?|By contrasting the claim with lived experience|By quoting a second mayor|For us, it meant two extra buses every day for a year.',
 'The museum described the compass as a reliable guide.|Its needle pointed north only when the case was tilted.|What makes the description questionable?|Its accuracy depends on a condition|It is displayed in a museum|Its needle pointed north only when the case was tilted.',
 'A company reported that satisfaction had risen from 60% to 90%.|Only customers who renewed their membership were surveyed this year.|What should a critical reader question?|Whether the samples are comparable|Whether 90 is greater than 60|Only customers who renewed their membership were surveyed this year.']
];
register('story','Listen for details|Cause and effect|Read between the lines|Support an inference|Find the evidence|Language and bias|Evaluate a claim',
({y,r,scene,make,ask,btn,bar,mix,done,hint,miss,caption})=>{
  const [a,b,q,answer,other,evidence]=cases[y][r].split('|');
  const clues=mix([a,b]);
  caption('Case '+(r+1)+'  /  Reading detective');
  const page=make(scene,'div','','ax-paper');
  make(page,'p',a+' '+b);
  const tray=bar('ax-stories');
  ask(q,a+' '+b+' '+q+(y<2?' '+[answer,other].sort().join(' or ')+'?':''));
  mix([answer,other]).forEach(value=>btn(tray,value,button=>{
    if(value!==answer)return miss('Read both sentences again. Which answer fits what happened?',button);
    if(y<2)return done(answer+'. '+evidence);
    tray.replaceChildren();hint('Your answer: '+answer);
    ask('Which sentence best supports your answer?',answer+'. Which sentence is the strongest clue? '+a+' '+b);
    clues.forEach(s=>btn(tray,s,choice=>{
      if(s!==evidence)return miss('Look for a detail that directly supports “'+answer+'”.',choice);
      choice.classList.add('ax-hit');done('Evidence found! '+answer+'.');
    }));
  }));
});
})();
