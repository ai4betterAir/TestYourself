// Append only. Saved progress and writing drafts are keyed by lesson number.
(() => {
  if(typeof DATA==='undefined')return;
  const passage=(t,learn,p,items)=>{
    const qs=items.map(row=>{
      const [ask,a,b,c,d,why]=row.split('|');
      return [ask,[a,b,c,d],0,why];
    });
    DATA.reading[4].push({t,p,learn,qs});
  };
  passage('A seat by the window','Notice what changes between the first and last lines.',
    'Every morning Finn spread his schoolbag across the empty bus seat beside him. It was the only way to keep his precious window corner quiet. On Tuesday a new boy stood in the aisle, clutching a cardboard tube. When the bus jolted, a drawing slid out. Finn recognised the curling tail of a sea dragon. He had spent all Sunday trying to draw one. Without a word, Finn lifted his bag. By the next stop, two pencils were moving across the paper. On Wednesday morning, Finn put his bag on his knees before the bus had even left his street.',[
      'Where did Finn usually put his bag?|On the seat beside him|Under the driver’s seat|In the aisle|Inside a tube|The opening sentence describes his usual routine.',
      'Why did Finn keep the seat covered at first?|He liked having quiet space.|The seat was wet.|He was saving it for a teacher.|The bus was empty.|Finn calls the quiet corner precious.',
      'What caused the paper to slip out?|A sudden movement of the bus|A torn bag|An open window|A sharp pencil|A jolt is a sudden movement.',
      'What first connected the two boys?|An interest in drawing sea dragons|The same schoolbag|A shared address|A game of cards|Finn had tried to draw the creature he recognised.',
      'How did Finn offer a seat without speaking?|He moved his bag.|He stood in the aisle.|He borrowed a tube.|He waved a pencil.|Lifting his bag opened up the seat.',
      'Why does the author end with the bag on Finn’s knees?|His choice shows he hopes for company.|He has forgotten how to pack.|The bag is broken.|He plans to change buses.|Compare the empty seat at the end with his old habit.'
    ]);
  passage('Two trays of seedlings','Find what changed, what stayed the same and what the results can support.',
    'Nell wanted to know whether a layer of dry leaves could slow water loss from soil. She filled two identical trays with equal amounts of soil and planted six bean seedlings in each. She added the same amount of water to both. She covered the soil in tray A with dry leaves and left tray B uncovered. Both trays sat beside the same sunny window. Each morning she weighed the trays. Over three days A lost 40 grams and B lost 95 grams. Nell wrote, “This looks promising. Next week I will swap the trays’ positions and repeat the trial.”',[
      'What was Nell investigating?|Whether a leaf covering slows water loss|Which beans taste best|Which window faces east|How many leaves grow on a bean|The first sentence states the investigation question.',
      'Which feature did Nell deliberately change?|The cover on the soil|The tray size|The starting amount of water|The number of seedlings|Only A received a layer of leaves.',
      'Why use equal amounts of soil?|To make the comparison fairer|To ensure both trays lose 40 grams|To keep the leaves dry|To avoid using scales|Changing several conditions would make the result harder to explain.',
      'What did Nell actually measure each morning?|The mass of each tray|The colour of each leaf|The height of the window|The length of each root|She weighed the trays.',
      'Which statement is supported by this trial?|The covered tray lost less mass.|Leaves stop all water loss.|No soil lost water.|Every plant needs dry leaves.|A lost 40 grams, which is less than 95 grams.',
      'Why might Nell swap the trays next time?|One position might receive more sun.|The trays are broken.|She wants to change the plant species.|She no longer needs measurements.|Swapping helps check whether position affected the result.'
    ]);
  passage('The last light','Listen for images and sounds. Ask which parts could happen literally.',
    'The sun slips down behind the hill,\nA copper coin, so round and still.\nThe sleepy shops pull shutters tight,\nThe street puts on its coat of night.\nOne window keeps a square of gold,\nWhere stories wait and tea grows cold.\nI turn the page. The day is done.\nInside my book, a brand-new sun.',[
      'When does the poem begin?|At sunset|At breakfast|At midday|Just before sunrise|The sun slips down behind a hill.',
      'What is compared to a copper coin?|The sun|A cup|A book|A shop|The second line describes the sun’s colour and shape.',
      'Which words give a human action to a street?|puts on its coat|behind the hill|tea grows cold|a square of gold|Putting on clothes is a human action.',
      'Which pair of line endings rhymes?|tight and night|hill and gold|day and page|coin and cold|Say the ending of each word aloud.',
      'What is the square of gold most likely to be?|Light in a window|A treasure chest|A coin on the road|A piece of metal|Only one window remains bright after dark.',
      'What does the final sun suggest?|Reading opens a new world as the real day ends.|The clock is broken.|The sun has fallen into the street.|A coin is missing.|The speaker turns a page and finds daylight inside the story.'
    ]);
  passage('Should we move the bell?','Separate a claim from the evidence and look for a fair response to disagreement.',
    'Dear school council, please move the end-of-lunch bell five minutes later on library days. Last Thursday, 18 of the 24 students in our library queue left before borrowing a book. The librarian explained that checking in returns took the first ten minutes. Some teachers worry that a later bell would shorten lessons. We could start lunch five minutes earlier on those days and keep the total break the same. Could we try this for two Thursdays and record how many people leave empty-handed? Yours sincerely, Priya, Year 4.',[
      'Who is the intended audience?|The school council|A bookseller|A sports coach|New library members|The greeting names the decision makers.',
      'What change does Priya request?|A later bell on library days|No afternoon lessons|A longer queue|A new library building|Her first sentence makes the request.',
      'Which detail is numerical evidence?|18 of 24 left without a loan.|The letter is polite.|The idea sounds fair.|The library is important.|The count describes the size of the problem.',
      'What concern does Priya acknowledge?|Losing teaching time|Returning too many books|Paying for books|Missing sports training|The teachers are worried about shorter lessons.',
      'What does empty-handed mean here?|Leaving without borrowing a book|Forgetting lunch|Losing a bag|Having no pencils|The aim is for more pupils to borrow successfully.',
      'Which result would most strongly support continuing the trial?|Fewer of the same number of pupils leave without a loan.|The bell sounds louder.|The library buys a clock.|More teachers read the letter.|Keep the queue size similar and compare the outcome Priya chose.'
    ]);
  passage('A bridge of paper','Follow the order of instructions. Read each warning before deciding what to do.',
    'Place two thick books of equal height a handspan apart. Lay a sheet of paper flat across the gap. Add identical counters to the middle, one at a time. Stop when the paper touches the table and record the number. Remove the counters. Fold the same sheet back and forth like a fan, keeping the long folds running from one book to the other. Replace the folded sheet across the same gap and repeat the test. If a book shifts, reset the gap before recording a result.',[
      'What must be equal about the two books?|Their height|Their colour|Their number of chapters|Their price|The opening instruction asks for equal height.',
      'Where do the counters go?|In the middle of the paper|Inside a book|On the floor|Along one edge of a book|The middle is the part being tested.',
      'When should the count stop?|When the paper touches the table|At exactly ten counters|When the paper bends slightly|Before adding the first counter|The writer sets one clear stopping point.',
      'What must happen immediately before folding?|Take off the counters.|Move the books closer.|Throw away the paper.|Add a third book.|The line before the folding step tells you to remove the counters.',
      'Why keep the gap the same?|So the comparison tests the fold rather than the distance|To make the books heavier|To avoid counting|To make the paper longer|A narrower gap would change the difficulty of the task.',
      'Which heading fits this text best?|Testing a flat and a folded paper bridge|A history of libraries|How to draw a fan|My favourite board game|Both tests are needed to capture the main purpose.'
    ]);
  passage('The stamp on the envelope','Compare two sources and notice how the same purpose can be served in different ways.',
    'Grandad’s postcard, 1972. “Dear Lin, we reached the lighthouse on Tuesday. The caretaker showed us the lamp. I have drawn it on the back. I hope the post reaches you before I do!”\n\nMika’s message, today. “Hi Lin! We just climbed the lighthouse. Tap the photo to see the lamp up close. Wish you were here. Can you send me the picture Grandad drew? I want to see what has changed.”',[
      'What place appears in both messages?|A lighthouse|A post office|A castle|A train station|Each writer mentions the lighthouse.',
      'How did Grandad show Lin the lamp?|With a drawing|With a video|With a voice call|With a link|He drew it on the back.',
      'Which clue suggests that delivery once took time?|Grandad hopes the card arrives before he does.|Mika climbed stairs.|The lamp is bright.|Lin has a photo.|His return and the arrival of the post are in a race.',
      'How can Lin look closely at the modern lamp?|Tap the photo.|Ask the post worker.|Turn over a stamp.|Draw a tower.|Mika gives a digital instruction.',
      'Why does Mika want the older picture?|To compare the two lamps|To post it to the caretaker|To find a missing stamp|To learn Lin’s address|Mika says the aim is to see what has changed.',
      'What purpose do the messages share?|Sharing a travel experience with Lin|Selling lighthouse tickets|Giving safety rules|Asking for a job|Different media are used to tell someone about a visit.'
    ]);
  passage('Footprints in flour','Check a prediction when a later detail gives you new evidence.',
    'There was flour on the kitchen floor and a trail of small prints leading towards the laundry. “The cat again,” sighed Noor. Then she bent closer. Four straight lines crossed the heel of every print. The cat was fast asleep on a chair, its paws spotless. A giggle came from behind the washing basket. Two tiny trainers stuck out, each with four ridges across the heel. Noor picked up a dustpan. “I think our mystery visitor owes me a hand,” she said.',[
      'Where did the trail lead?|Towards the laundry|Into the garden|Upstairs|Under the table|Follow the direction given in the first sentence.',
      'Who was blamed first?|The cat|Noor|A neighbour|A visitor at the door|The word “again” shows Noor suspects the cat.',
      'Which clue most strongly connects the prints to the trainers?|Four matching ridges|The colour of the cat|The kitchen light|A chair|The repeated pattern links the shoes to the marks.',
      'What does spotless mean here?|Completely clean|Covered in dots|Very sleepy|Very small|There was no flour on the paws.',
      'Why is a child probably hiding behind the basket?|There is a giggle and a pair of tiny shoes.|The basket is heavy.|The cat is awake.|Noor closes a door.|Use both the sound and the size of the trainers.',
      'What does Noor want the visitor to do?|Help clean up|Pay money|Fetch the cat|Buy shoes|A dustpan and the expression “a hand” point to helping.'
    ]);
  passage('When the creek rose','Trace each event back to its cause. Notice how the ending changes the meaning of the opening.',
    '“Another pile of sticks,” I grumbled as our class dragged branches up the bank. Our guide explained that we would tuck them around new plants to slow the water after heavy rain. I thought the bank looked untidy. A week later the creek rose. On the bare bend, brown water carried soil away and exposed a tangle of roots. On our bend, leaves and mud had collected behind the branches. The little plants still stood. On Monday I was the first to volunteer for another pile of sticks.',[
      'Who tells the story?|A student who took part|The guide|A reporter who stayed home|A gardener from another town|“Our class” and “I” identify a participant.',
      'How did the narrator feel at first?|Annoyed by the job|Proud of the result|Eager to start|Afraid of the guide|The verb grumbled suggests dissatisfaction.',
      'What did the guide expect the branches to do?|Slow the water|Make the creek deeper|Attract more rain|Remove all the plants|The purpose is explained before the flood.',
      'What happened on the bare bend?|Roots became visible.|Branches caught mud.|New flowers appeared.|The water stayed clear.|Soil washed away and exposed the roots.',
      'Which comparison helps explain the change of mind?|The bare bank lost soil while the planted bend held it.|The class had two teachers.|Monday came after Sunday.|The branches had different colours.|The two bends show contrasting outcomes.',
      'Why repeat “another pile of sticks” in the ending?|To show the same job now feels worthwhile|To suggest the class did nothing|To show that time has stopped|To introduce a different narrator|The pupil who complained is now first to volunteer.'
    ]);
  const write=(t,title,prompt,plan,check,goal='Try 120–180 words.')=>DATA.writing[4].push({t,title,prompt,plan:plan.split('|'),check:check.split('|'),goal});
  write('Mystery','The muddy key','A key appears on your clean windowsill. Leave two clues that a reader can use to solve the mystery.','Describe the key|Follow two clues|Reveal the owner','A clear setting|Two linked clues|Speech marks around spoken words|A fair solution');
  write('Letter','A quieter corner','Write to your principal asking for a quiet area in the playground. Address a concern about space.','Make a request|Support it with examples|Answer an objection','Polite greeting|Specific reasons|A practical compromise|A closing request');
  write('Procedure','A playground game','Teach a new classmate a game that uses only chalk and a beanbag.','List equipment|Explain the set-up|Explain play and scoring','Numbered steps|Action verbs|One clear rule per step|A way to decide who wins');
  write('Poetry','The street wakes up','Write a poem that moves from the first dawn sound to the busiest moment of the morning.','Choose a viewpoint|Collect three sounds|Decide on a final image','A clear change|A comparison|A repeated sound|Line breaks that work aloud','Try 8–12 lines.');
  write('Review','Worth a second read?','Recommend a book to a younger reader. Use two details from the book without revealing the ending.','Introduce the book|Give two reasons|Name the audience','Title and author|Opinion supported by details|No ending spoilers|A clear recommendation');
  write('Speech','One small change','Prepare a one-minute talk about one way your class can reduce waste. Rehearse it with a listener.','Open with a question|Describe the problem|Propose one action','A clear opening|One checkable detail|A pause before the main point|A specific action','Try 80–120 words. Read it aloud.');
  write('Retelling','From the other side','Retell a familiar story from the point of view of a minor character. Keep the main events recognisable.','Choose the character|List what they saw|Explain their reaction','Consistent viewpoint|Events in order|Thoughts and feelings|An ending that fits');
  write('Information report','An animal after dark','Choose a nocturnal animal. Use a book or museum fact sheet to explain two features that help it live at night.','Name your source|Group two facts under headings|Plan a labelled sketch','Accurate facts|Subject vocabulary|A link between feature and function|A caption for the sketch');
})();

// Present the same guided items in the older Skills page. Never add them
// to the unique question count a second time or expose topic test keys here.
(() => {
  if(typeof DATA==='undefined'||!window.English4Bank)return;
  const units=window.English4Bank;
  for(const i of [0,1,3,5,6,7,8,9,10]){
    const u=units[i];
    DATA.grammar[4].push({t:u.title+' in context',learn:u.description,
      qs:u.practice.map(q=>[q.text+' — '+q.ask,q.options.slice(),0,q.why])});
  }
  const bonus=[
    ['save + ing','saving','saveing','savving','saiving'],
    ['jog + ing','jogging','joging','joginng','joggeng'],
    ['More than one butterfly','butterflies','butterflys','butterflyes','buterflies'],
    ['The noun related to attract','attraction','atraction','attractian','attracsion'],
    ['a person who designs buildings','architect','arkitect','architecht','archetect']
  ];
  units[2].groups.forEach((group,i)=>{
    const [text,...options]=bonus[i];
    const exercises=[...group.slice(2,6),{text,ask:'Choose the correct spelling.',options,answer:options[0],why:group[0].rule}];
    DATA.spelling[4].push({t:group[0].name+' in context',learn:group[0].rule,words:exercises.map(q=>q.answer),exercises});
  });
  if(typeof spellingQuestions==='function'){
    const standard=spellingQuestions;
    spellingQuestions=l=>l.exercises?l.exercises.map(q=>({q:q.text+' — '+q.ask,c:q.options.slice(),a:q.answer,hint:q.why})):standard(l);
  }
})();
