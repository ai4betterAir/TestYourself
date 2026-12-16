// Each group of ten stays on one taught skill. The second set is for independent practice.
(() => {
  const course = {};
  const range = Array.from({length:20}, (_, i) => i);
  function unit(key, goal, instruction, guide, make) {
    course[key] = {goal, instruction, guide, questions:range.map(i => make(i))};
  }
  function item(picture, model, answer, choices, working, voice = [], prompt = '') {
    return {picture, model, answer:String(answer), choices:choices.map(String), working, voice, prompt};
  }
  function nearby(n) {
    return [n, n === 0 ? 2 : n-1, n+1];
  }
  const digits = [10,11,14,17,20,21,23,26,30,32,12,15,18,19,22,24,28,29,31,33];
  unit('maths0','Make numbers with tens and ones','How many apples are there?',
    'Count ten for each full box. Then count the loose apples one by one.', i => {
      const n = digits[i], a = Math.floor(n/10), b = n%10;
      return item(['tens',a,b], '', n, [n,n+1,n>10?n-10:n-1],
        [a+' '+(a===1?'ten':'tens')+' = '+a*10, a*10+' + '+b+' = '+n]);
    });
  const sums = [[1,2],[2,2],[3,2],[4,3],[5,1],[5,3],[6,3],[7,3],[8,4],[9,4],
    [2,3],[4,2],[3,4],[5,4],[6,4],[7,5],[8,3],[9,5],[10,6],[11,7]];
  unit('maths1','Join two groups within 20','How many apples altogether?',
    'Start with the first group. Count on for each apple in the second group.', i => {
      const [a,b]=sums[i];
      return item(['add',a,b],a+' + '+b+' = ?',a+b,nearby(a+b),
        ['Start at '+a+'. Count on '+b+'.',a+' + '+b+' = '+(a+b)]);
    });
  const away = [[3,1],[4,2],[5,1],[6,2],[7,3],[8,3],[9,4],[10,2],[11,4],[12,5],
    [4,1],[5,2],[6,3],[7,2],[8,4],[9,3],[10,4],[12,3],[15,5],[18,6]];
  unit('maths2','Take away within 20','How many balls are left?',
    'Cross out the balls that roll away. Count only the balls that stay.', i => {
      const [a,b]=away[i];
      return item(['take',a,b],a+' − '+b+' = ?',a-b,nearby(a-b),
        ['Start with '+a+'. Take away '+b+'.',a+' − '+b+' = '+(a-b)]);
    });
  const patterns = ['cs','sc','ct','tc','st','ts','ccs','ssc','cst','stc','cs','sc','ct','tc','st','ts','csc','scc','tsc','tcs'];
  const shape = {c:'Circle',s:'Square',t:'Triangle'};
  unit('maths3','Extend a repeating pattern','Which shape comes next?',
    'Point to the first group. Say the shapes in order. Start the group again.', i => {
      const block=patterns[i], length=block.length===2?(i<10?4:5):6;
      const line=block.repeat(4).slice(0,length), answer=shape[block[length%block.length]];
      return item(['pattern',line,block.length], '', answer, Object.values(shape),
        [[...block].map(c=>shape[c]).join(' · '),'Next comes the '+answer.toLowerCase()+'.']);
    });
  const ribbons=[[3,1],[1,4],[2,4],[4,1],[5,3],[3,4],[3,2],[2,5],[4,3],[1,5],
    [1,3],[4,2],[3,5],[2,3],[5,1],[2,1],[4,5],[5,2],[1,2],[5,4]];
  unit('maths4','Compare lengths using blocks','Which ribbon is longer?',
    'Line up the ends. Count the same size blocks under each ribbon. More blocks means a longer ribbon.', i => {
      const [r,b]=ribbons[i];
      return item(['measure',r,b],'',r>b?'Red':'Blue',['Red','Blue'],
        ['Red = '+r+'  ·  Blue = '+b,Math.max(r,b)+' blocks reach further than '+Math.min(r,b)+'.']);
    });
  const prices=[[5],[10],[5,5],[10,5],[10,10],[5,5,5],[10,5,5],[20],[20,5],[20,10],
    [5,10],[5,5,10],[5,20],[10,20],[10,10,5],[10,10,10],[20,5,5],[20,10,5],[20,20],[20,20,10]];
  unit('maths5','Add Australian coin values','How many cents altogether?',
    'Read the value of each coin. Add the cents, one coin at a time.',i=>{
      const coins=prices[i],n=coins.reduce((a,b)=>a+b);
      return item(['coins',...coins],'',n+'c',[n,n+5,n===5?15:n-5].map(v=>v+'c'),
        [coins.map(c=>c+'c').join(' + '),n+' cents']);
    });
  const hours=[1,3,5,8,10,2,4,6,7,9,2,4,6,9,11,1,3,5,8,10];
  unit('maths6','Read o’clock and half past','What time does the clock show?',
    'The long hand at twelve means o’clock. At six it means half past. Find the hour with the short hand.', i => {
      const h=hours[i], half=i%10>=5, answer=h+(half?':30':':00');
      return item(['clock',h,half],'',answer,[answer,h+(half?':00':':30'),(h+1)+(half?':30':':00')],
        ['Long hand at '+(half?'6':'12'),half?'Half past '+h:h+' o’clock']);
    });
  unit('maths7','Read and compare picture graphs','Which pet got more votes?',
    'One picture means one vote. Line up the rows. Find the row with extra votes.', i => {
      const [a,b]=ribbons[(i+2)%20];
      return item(['graph',a,b],'',a>b?'Cats':'Dogs',['Cats','Dogs'],
        ['Cats = '+a+'  ·  Dogs = '+b, (a>b?'Cats':'Dogs')+' win by '+Math.abs(a-b)+'.']);
    });
  unit('maths8','Solve a story by adding','How many ducks are at the pond now?',
    'Some ducks are here. More swim over. Join the groups and count all the ducks.', i => {
      const [a,b]=sums[i];
      const story=a+(a===1?' duck swims. ':' ducks swim. ')+b+(b===1?' more joins.':' more join.');
      return item(['ducks',a,b],story,a+b,nearby(a+b),
        [a+' here and '+b+' more',a+' + '+b+' = '+(a+b)],[story]);
    });

  // Shared characters let children revisit familiar words while learning a new skill.
  // animal, name, action, connected sentence, sound match, other word
  const pets = [
    ['cat','Kit','sleeps','She curls up on her mat.','cow','dog'],
    ['dog','Pip','runs','He chases a ball.','duck','cat'],
    ['frog','Finn','jumps','He lands on a leaf.','fish','pig'],
    ['rabbit','Dot','hops','She hops into a hole.','red','dog'],
    ['bird','Blue','sings','His song wakes me up.','bat','fox'],
    ['pig','Pam','digs','She finds a root.','pen','hen'],
    ['duck','Dan','swims','He makes little waves.','dog','fish'],
    ['hen','Hetty','pecks','She finds a seed.','hat','bat'],
    ['fox','Max','hides','His tail sticks out.','frog','cat'],
    ['bee','Bea','buzzes','She lands on a flower.','bird','ant'],
    ['fish','Fin','swims','He dives under a rock.','fox','sheep'],
    ['goat','Gus','climbs','He reaches the top.','gate','cow'],
    ['mouse','Mia','nibbles','She eats a crumb.','moon','hen'],
    ['tiger','Tom','roars','His roar is loud.','turtle','bear'],
    ['bear','Ben','fishes','He catches a fish.','bee','goat'],
    ['sheep','Meg','grazes','She eats the green grass.','ship','sun'],
    ['lion','Leo','yawns','He opens his mouth wide.','leaf','pig'],
    ['cow','Coco','walks','Her calf comes close.','cat','bee'],
    ['snake','Sam','slides','He slips under a log.','sun','duck'],
    ['turtle','Tess','rests','She sits on a warm rock.','tiger','fish']
  ];
  const sentence = i => 'The '+pets[i][0]+' '+pets[i][2]+'.';
  unit('english0','Build a complete sentence','Which is a whole sentence?',
    'Find who the sentence is about. Then find a word that tells what happens.', i => {
      const [pet,,action]=pets[i],s=sentence(i);
      return item(['pet',pet],'',s,[s,'The '+pet, 'The little '+pet],
        ['Who?  The '+pet,'Action?  '+action+'  →  '+s]);
    });
  unit('english1','Find nouns and verbs','Which word names the animal?',
    'The noun names the animal. The verb tells what it does.', i => {
      const [pet,,action]=pets[i],verb=i%10>=5,s=sentence(i);
      return item(['pet',pet],s,verb?action:pet,[pet,action],
        ['Noun  →  '+pet,'Verb  →  '+action],[s],verb?'Which word shows the action?':'');
    });
  const spell = ['cat','dog','pig','hen','bat','fox','ant','frog','duck','fish','cow','bee','goat','bird','bear','lion','sheep','snake','mouse','rabbit'];
  const mistakes = ['cot','dig','peg','pen','bag','box','and','fog','deck','dish','how','bed','coat','girl','pear','line','ship','snack','house','ribbon'];
  unit('english2','Spell a familiar animal word','Which spelling matches the picture?',
    'Say the word slowly. Follow the letters from left to right. Blend the parts and check the word.',i=>{
      const w=spell[i],parts=['c · a · t','d · o · g','p · i · g','h · e · n','b · a · t','f · o · x','a · n · t','f · r · o · g','d · u · ck','f · i · sh','c · ow','b · ee','g · oa · t','b · ir · d','b · ear','li · on','sh · ee · p','s · n · ake','m · ou · se','rab · bit'];
      return item(['pet',w],'',w,[w,mistakes[i],spell[(i+3)%20]],[parts[i],w],['Spell '+w+'.']);
    });
  unit('english3','Write two connected sentences','What could you write next?',
    'Stay with the same animal and action. Say the two sentences together, then write them on paper.',i=>{
      const [pet,,,s]=pets[i],first=sentence(i);
      return item(['pet',pet],first,s,[s,['I pack my school bag.','We paint a wall.','I make some toast.','The train is late.','I brush my teeth.'][i%5],['The bus is late.','My pencil is red.','I open my book.','We sing at school.','My shoes are blue.'][i%5]],
        [first,s],[first]);
    });
  unit('english4','Listen for a matching first sound','Which word starts with the same sound?',
    'Say the animal name slowly. Listen to the very first sound. Say both words and compare.',i=>{
      const [pet,,,,match,other]=pets[i];
      return item(['pet',pet],pet,match,[match,other],[pet+'  →  '+match,'Listen to the start.'],[pet+'.']);
    });
  unit('english5','Choose an end mark','Which mark goes at the end?',
    'Read the words. A question asks something. A statement tells something.',i=>{
      const [pet]=pets[i],ask=[0,3,4,6,9,11,12,15,17,18].includes(i);
      const s=ask?'Can you see the '+pet+'?':sentence(i);
      return item(['pet',pet],s.slice(0,-1)+' …',s.slice(-1),['.','?'],
        [ask?'It asks a question.':'It tells us something.',s],[s]);
    });
  unit('reading0','Read a sentence and find its meaning','What does the animal do?',
    'Read to the end. Look for the word that tells what the animal does.',i=>{
      const [pet,,action]=pets[i],s=sentence(i);
      return item(['pet',pet],s,action,[action,pets[(i+1)%20][2],pets[(i+3)%20][2]],
        [s,pet+'  →  '+action],[s]);
    });

  // Each row holds a story, a topic and two details in time order.
  const stories = [
    ['A cat eats. Then the cat naps.','cat','eats','naps'],
    ['A dog runs. Then the dog rests.','dog','runs','rests'],
    ['A frog jumps. Then the frog swims.','frog','jumps','swims'],
    ['A rabbit digs. Then the rabbit hides.','rabbit','digs','hides'],
    ['A bird sings. Then the bird flies.','bird','sings','flies'],
    ['A pig eats. Then the pig rolls.','pig','eats','rolls'],
    ['A duck swims. Then the duck dives.','duck','swims','dives'],
    ['A hen pecks. Then the hen sits.','hen','pecks','sits'],
    ['A fox sniffs. Then the fox digs.','fox','sniffs','digs'],
    ['A bee lands. Then the bee drinks.','bee','lands','drinks'],
    ['A fish hides. Then the fish swims.','fish','hides','swims'],
    ['A goat climbs. Then the goat stops.','goat','climbs','stops'],
    ['A mouse runs. Then the mouse hides.','mouse','runs','hides'],
    ['A tiger wakes. Then the tiger roars.','tiger','wakes','roars'],
    ['A bear yawns. Then the bear sleeps.','bear','yawns','sleeps'],
    ['A sheep walks. Then the sheep eats.','sheep','walks','eats'],
    ['A lion roars. Then the lion rests.','lion','roars','rests'],
    ['A cow drinks. Then the cow walks.','cow','drinks','walks'],
    ['A snake slides. Then the snake stops.','snake','slides','stops'],
    ['A turtle swims. Then the turtle rests.','turtle','swims','rests']
  ];
  unit('reading1','Connect details to a main idea','Who is the whole story about?',
    'Read both parts. Point to the animal that both sentences tell us about.',i=>{
      const [story,pet,a,b]=stories[i];
      return item(['book',pet],story,pet,[pet,pets[(i+7)%20][0],pets[(i+4)%20][0]],
        [pet+'  →  '+a,pet+'  →  '+b],[story]);
    });
  unit('reading2','Identify a character','What is the animal’s name?',
    'A character can have a name. Read the words that introduce the animal. Find the capital letter.',i=>{
      const [pet,name,action]=pets[i],s='This is '+name+'. The '+pet+' '+action+'.';
      return item(['pet',pet],s,name,[pets[(i+1)%20][1],name,pets[(i+2)%20][1]],
        ['This is '+name+'.',pet+'  →  '+name],[s]);
    });
  unit('reading3','Put two events in order','What happens first?',
    'Look for the word then. The first action comes before it. The next action comes after it.',i=>{
      const [story,pet,a,b]=stories[i],last=i%10>=5;
      return item(['pet',pet],story,last?b:a,[a,b],['1. '+a,'2. '+b],[story],last?'What happens last?':'');
    });
  const things=['hat','ball','leaf','carrot','nest','apple','boat','seed','log','flower',
    'rock','hill','crumb','tree','fish','gate','cub','calf','pond','shell'];
  unit('reading4','Find a detail in a sentence','What does the animal see?',
    'Look just after the word sees. Find the thing the animal can see.',i=>{
      const [pet]=pets[i],w=things[i],s='The '+pet+' sees '+(/^[aeiou]/.test(w)?'an ':'a ')+w+'.';
      return item(['pet',pet],s,w,[w,things[(i+2)%20],things[(i+5)%20]],
        ['Find “sees”.','sees  →  '+w],[s]);
    });
  const clues = [
    ['The ant is tiny. It is very small.','ant','tiny','small','big'],
    ['The dog is swift. It runs fast.','dog','swift','fast','slow'],
    ['The frog is still. It does not move.','frog','still','not moving','jumping'],
    ['The rabbit is sleepy. It needs a nap.','rabbit','sleepy','tired','hungry'],
    ['The bird is silent. It makes no sound.','bird','silent','quiet','loud'],
    ['The pig is muddy. It is covered in dirt.','pig','muddy','dirty','clean'],
    ['The duck is damp. Its wings are a bit wet.','duck','damp','a bit wet','dry'],
    ['The hen is cosy. She is warm in her nest.','hen','cosy','warm','cold'],
    ['The fox is timid. It hides in fear.','fox','timid','shy','bold'],
    ['The bee is busy. It works all day.','bee','busy','working','asleep'],
    ['The fish is quick. It swims fast.','fish','quick','fast','slow'],
    ['The goat is brave. It is not afraid.','goat','brave','bold','scared'],
    ['The mouse is little. It fits in my hand.','mouse','little','small','huge'],
    ['The tiger is fierce. Its growl scares us.','tiger','fierce','scary','gentle'],
    ['The bear is huge. It is very big.','bear','huge','big','tiny'],
    ['The sheep is fluffy. Its wool feels soft.','sheep','fluffy','soft','hard'],
    ['The lion is weary. It needs a rest.','lion','weary','tired','lively'],
    ['The cow is calm. It rests in peace.','cow','calm','relaxed','worried'],
    ['The snake is long. It stretches across the path.','snake','long','not short','short'],
    ['The turtle is slow. It takes a long time to move.','turtle','slow','not fast','fast']
  ];
  unit('reading5','Use a clue to understand a new word','What does the word mean?',
    'Read the next sentence. It gives a clue. Try the new meaning in the first sentence.',i=>{
      const [story,pet,word,answer,other]=clues[i];
      return item(['pet',pet],story,answer,[answer,other],[story.split('. ')[1],word+'  →  '+answer],
        [story],'What does '+word+' mean?');
    });
  window.YearOneQuestions = course;
})();
