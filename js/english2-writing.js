// The first 16 positions are also saved draft IDs. Enrich them in place.
(() => {
  const activities = DATA.writing[2];
  const extras = new Map([
    ['A Day at the Park', ['First I raced my sister to the swings. Then we sat under a shady tree.', 'End with a sound you remember from the park.']],
    ['The Door That Would Not Open', ['I turned the handle. The door shook, but it stayed shut.', 'Show how the character feels without using the word “sad” or “scared”.']],
    ['The Best Class Pet', ['I would choose a fish because we could watch it swim while we draw.', 'Tell the class about one job your pet would need you to do.']],
    ['How Seeds Grow', ['First the bean takes in water. Soon a tiny root pokes out.', 'Add a sentence about the shoot that grows upwards.']],
    ['How to Play a Playground Game', ['First, stand in a circle with room to stretch out your arms.', 'Read your steps to a friend. Add a rule if your friend gets stuck.']],
    ['A Busy Market', ['Sweet peaches filled the stall. A cart rattled past my feet.', 'Swap “went” for a word that tells how something moved.']],
    ['Thank you for helping', ['Dear Jo, thank you for holding the box while I tied the ribbon.', 'Tell Jo what you could do to help next time.']],
    ['The tiny visitor', ['A green frog peeped out of the pencil tub. How did it get there?', 'Add one sound that gives the visitor away.']],
    ['Sounds in the rain', ['Tap, tap, tap on my hat! A wet paw print from the cat.', 'Read it softly, then loudly. Which sounds more like your rain?']],
    ['Our class picnic', ['Can you meet us by the big tree at noon on Friday?', 'Add a new meeting place in case it rains.']],
    ['Which game shall we play?', ['I vote for statues because we can all play at once.', 'Explain how a new player could join in.']],
    ['Teach a new game', ['Put one basket at each end of the mat.', 'Change one rule so the game is easier for a younger friend.']],
    ['The missing key', ['The fox brushed the dirt off the key. A tiny star shone on it.', 'Let the same clue help the fox in both endings.']],
    ['Meet a favourite animal', ['A duck has webbed feet. They help it swim.', 'Tell how one part you labelled helps the animal.']],
    ['A book for my friend', ['I liked the page where the little bear tried to hide behind a flower.', 'Say who else might like the book and why.']],
    ['A special object', ['This blue button came from my first coat. It feels cool in my hand.', 'Start your talk with a question for your listener.']]
  ]);
  for (const item of activities) {
    const support = extras.get(item.title);
    if (support) [item.example, item.challenge] = support;
  }

  function add(group, t, title, amount, prompt, plan, check, example, challenge) {
    activities.push({
      group, t, title, prompt, goal: 'Try ' + amount + '.',
      plan: plan.split('|'), check: check.split('|'), example, challenge
    });
  }

  const stories = 'Make up a story';
  add(stories, 'Adventure', 'The runaway hat', '4 to 6 sentences',
    'The wind lifts a hat off your head. Tell the story of its trip and how you get it back.',
    'Where are you?|What does the hat fly past?|Who or what stops it?',
    'Tell where you are|Choose a word for how the hat moves|Show how the chase ends|Check your full stops',
    'My hat spun over the fence and landed on a goat.',
    'Add a funny surprise just before you catch the hat.');
  add(stories, 'Make-believe', 'My pencil can talk', '4 sentences',
    'Your pencil whispers something during drawing time. What does it want? Tell what you do about it.',
    'What are you drawing?|What does the pencil say?|How do you help?',
    'Name your drawing|Give the pencil a wish|Tell what you do|Start each sentence with a capital letter',
    'A squeaky voice came from my hand. “Please draw me a friend!”',
    'Give your pencil one more line to say at the end.');
  add(stories, 'Mystery', 'A trail of crumbs', '5 to 7 sentences',
    'A trail of crumbs starts at an empty plate. Follow two clues to find out who took the biscuit.',
    'Where do the crumbs go?|What else do you spot?|Who left both clues?',
    'Start with the empty plate|Give the reader two clues|Name the biscuit taker|Make the clues fit the ending',
    'Beside the last crumb was a small white feather.',
    'Let your reader guess before you tell the answer.');
  add(stories, 'Friendship', 'One swing left', '4 to 6 sentences',
    'Two friends reach the last empty swing at the same time. Tell how they find a fair way to play.',
    'Name the friends|What does each friend want?|What plan do they try?',
    'Give the friends names|Show the problem|Give both friends a turn|Check the names start with capital letters',
    'Ari held one chain. Kim held the other. Neither let go.',
    'Show how a friend feels by describing a smile, a frown or a small action.');
  add(stories, 'Fantasy', 'A pocket-sized town', '5 to 7 sentences',
    'You shrink to the size of a pea. Turn three things on your desk into places in a tiny town. Tell us about your first trip through it.',
    'Where does your trip start?|What is in your way?|How do you get past it?',
    'Use three desk objects|Describe how big one looks|Give yourself a problem|End the trip',
    'I climbed the ruler bridge and looked down at the blue pencil river.',
    'Let a tiny person give you directions using the words “under” and “past”.');
  add(stories, 'A different voice', 'The lost sock tells all', '5 to 8 sentences',
    'You are a sock that went missing on washing day. Tell your side of the story from the moment you left the basket.',
    'How did you get lost?|Where did you hide?|How did you meet your pair again?',
    'Use “I” for the sock|Tell events in order|Describe a hiding place|Bring the socks together',
    'I slipped through a hole in the basket. Nobody saw me go.',
    'Tell the last part again in one sentence from the other sock’s point of view.');

  const memories = 'Tell what happened';
  add(memories, 'Recount', 'Before the bell', '3 to 5 sentences',
    'Think of a real or made-up school morning. Tell what happened between waking up and reaching your classroom.',
    'What did you do first?|What happened next?|How did you reach class?',
    'Use “I”|Tell about the past|Use a time word|Finish at the classroom',
    'After breakfast, I checked my bag for my library book.',
    'Add a detail that tells us whether you hurried or took your time.');
  add(memories, 'Diary', 'I did it!', '4 to 6 sentences',
    'Write a diary page about learning to do something tricky. It might be tying a bow, riding a bike or reading a long word.',
    'What did you try?|What helped you keep going?|How did you feel at the end?',
    'Name the skill|Tell about a tricky part|Say what helped|Show how your feelings changed',
    'My first bow fell apart. This time I held both loops tight.',
    'Write a kind sentence to someone who is still practising.');
  add(memories, 'A small moment', 'The loudest minute', '4 sentences',
    'Remember or imagine a very noisy minute. Tell what happened just before the noise, during it and after it stopped.',
    'Where were you?|What made the noise?|What could you hear afterwards?',
    'Name the place|Add a sound word|Tell how you reacted|Show the change at the end',
    'Clang! The metal bowls fell off the shelf and rolled around my feet.',
    'Use one very short sentence to make the reader pause.');
  add(memories, 'Class news', 'The tower toppled', '4 to 6 sentences',
    'Write a short news story for another class. On Monday, Year 2 built a tower of 20 boxes in the hall. The top box slipped. Everyone helped build it again.',
    'Who built what?|Where and when did it happen?|What went wrong and what happened next?',
    'Give your news a title|Use the number 20|Tell the events in order|Stick to the facts in the prompt',
    'On Monday, Year 2 turned the hall into a building site.',
    'Write a headline in five words or fewer.');
  add(memories, 'Postcard', 'A day on the moon', '4 to 6 sentences',
    'Pretend you spent yesterday on the moon. Write a postcard to a friend back on Earth about one thing you saw and one thing you did.',
    'Who will read your card?|What did you see?|What did you try?',
    'Greet your friend|Describe a sight|Tell about an action in the past|Sign off at the end',
    'Dear Ren, yesterday I left a row of boot prints in the grey dust.',
    'Add a question about what your friend did back on Earth.');
  add(memories, 'Two moments', 'Then and now', '4 to 6 sentences',
    'Compare your first day in a new class or club with a day there now. You can make up both days.',
    'What felt new at first?|What did you learn?|What can you do now?',
    'Start with the first day|Use “now” for today|Compare the same thing twice|Say why something changed',
    'On my first day I followed Jo to the library. Now I can lead the way.',
    'Add one thing that has stayed the same.');

  const opinions = 'Give an opinion';
  add(opinions, 'A choice', 'A tent or a treehouse?', '3 to 5 sentences',
    'Would you rather read in a tent or a treehouse? Tell a friend which you would pick and why.',
    'Pick a place|What would you enjoy there?|What would you take?',
    'Say which place you chose|Use “because”|Give a detail about reading there|Check the end of each sentence',
    'I would pick the tent because I could make a cosy nest of cushions.',
    'Add a reason your friend might like the other place.');
  add(opinions, 'A kind request', 'Music while we pack up', '4 to 5 sentences',
    'Ask your teacher to try a short song at pack-up time. Explain how the song could help the class.',
    'Which song would you pick?|How could it help?|What should happen when it ends?',
    'Ask politely|Give a reason|Describe one job|End your question with a question mark',
    'Could we try a song while we put our paints away?',
    'Suggest what to do if the song ends before the room is tidy.');
  add(opinions, 'A review', 'The toy test', '4 to 6 sentences',
    'Pick a toy you know or invent one. Tell another child what it does, what works well and what you would change.',
    'Name the toy|What did you try with it?|Who would enjoy it?',
    'Explain how the toy works|Give one good point|Suggest one change|Say who might like it',
    'My toy truck tips sand out easily, but its little wheels get stuck.',
    'Use “so” to explain how your change would help.');
  add(opinions, 'A poster', 'Come to our puppet show', 'a heading and 3 short sentences',
    'Make a poster for a funny puppet show about a dancing duck. The show is in the hall at noon on Friday. Give people a reason to come.',
    'Think of a catchy title|What sounds funny?|Where and when is the show?',
    'Name the duck or the show|Give a reason to come|Include the hall, Friday and noon|Invite the reader',
    'Have you ever seen a duck dance in gumboots?',
    'Try two words that start with the same sound in your heading.');
  add(opinions, 'A class vote', 'Choose a mural', '5 to 6 sentences',
    'Your class can paint a wall with a sea scene or a space scene. Write a short talk to win votes for your favourite.',
    'Pick a scene|Name two things to paint|Why would others enjoy it?',
    'Tell the class your choice|Give two different reasons|Use a describing word|Ask for a vote',
    'Imagine a silver whale swimming right past our classroom door!',
    'Tell how everyone in the class could add something to the picture.');
  add(opinions, 'Two sides', 'Keep the lights on?', '4 to 6 sentences',
    'During a shadow puppet show, some children want a dark room to see the shadows. Others want a little light to read their lines. Write a plan that helps both groups.',
    'What do the watchers need?|What do the readers need?|How can both groups get what they need?',
    'Give both views|Explain a reason for each|Suggest a plan|Say why it could work',
    'The readers need some light, but the audience wants clear shadows.',
    'Add a question you could ask the class after trying your plan.');

  const explain = 'Share facts and instructions';
  add(explain, 'A lost notice', 'Whose bag is this?', 'a heading and 3 sentences',
    'A green bag with two red stars was found by the slide. It is now at the school office. Write a notice to help the owner find it.',
    'What was found?|What does it look like?|Where can the owner collect it?',
    'Give your notice a heading|Include the colour and stars|Say where it was found|Tell the owner where to go',
    'Did you leave a bag by the slide?',
    'Make your heading a question and check its end mark.');
  add(explain, 'Directions', 'Find the teddy', '3 or 4 steps',
    'A toy bear is hidden under a blue chair. Guide a friend from the door, past the red rug and around a table to the bear.',
    'Where should your friend start?|What will they pass?|Where should they look?',
    'Start at the door|Put the landmarks in order|Use “past”, “around” and “under”|Start each step with an action word',
    'Walk past the red rug.',
    'Hide the bear in a new spot. Change only the steps that need to change.');
  add(explain, 'How to', 'Draw a silly robot', '4 to 6 steps',
    'Tell a partner how to draw your robot. Give it a body made of shapes, a way to move and one funny extra part.',
    'Choose a shape for the body|Choose legs, wheels or wings|Pick a silly extra',
    'Number the steps|Name at least two shapes|Say where each part goes|Check that a partner could follow the steps',
    'Draw two small circles under the square for wheels.',
    'Ask someone to draw it from your steps. Add a word to make one step clearer.');
  add(explain, 'Compare', 'The two paper boats', '4 to 5 sentences',
    'A red paper boat has one sail and carries two buttons. A blue paper boat has two sails and carries five buttons. Both float in a tub. Write about what is the same and what is different.',
    'What do both boats do?|How are the sails different?|Which carries more buttons?',
    'Use “both”|Compare the sails|Give the right button counts|Use “but” to join two ideas',
    'Both boats are made of paper and float in the same tub.',
    'Add a sentence telling how many more buttons the blue boat carries.');
  add(explain, 'A report', 'At the bird bath', '4 to 6 sentences',
    'Use these notes to report what Mia saw. In the morning, two birds drank water. At noon, three birds splashed. In the evening, one bird sat on the rim. Write only what Mia saw.',
    'Choose a heading|Put the three visits in order|Which visit had the most birds?',
    'Name the bird bath|Match each count to the right time|Use a different action for each visit|Leave out guesses',
    'In the morning, Mia saw two birds drinking at the bird bath.',
    'Why can’t we be sure all the birds were different? Write one possible reason after your report.');
  add(explain, 'Cause and effect', 'Why the tower fell', '4 to 6 sentences',
    'A toy car bumps a table. The table shakes. A tower of blocks falls and wakes a sleeping kitten. Explain how the car woke the kitten without touching it.',
    'What did the car hit?|What happened to the blocks?|What woke the kitten?',
    'Start with the car|Explain each change in order|Use “because” or “so”|Finish with the kitten',
    'The table shook because the car bumped one of its legs.',
    'Suggest one change that would let the kitten sleep. Explain why.');

  const poems = 'Poems and word pictures';
  add(poems, 'Acrostic poem', 'A windy day', '4 lines',
    'Write WIND down the side of your page. Start each line with the next letter of WIND. Show what the wind does outside.',
    'What moves in the wind?|What sound do you hear?|What happens when the wind stops?',
    'Start with W, I, N and D in order|Use a movement word|Include a sound|Read your poem aloud',
    'Washing waves from the line.',
    'Try making the last line very still and quiet.');
  add(poems, 'A riddle', 'Guess what is in my lunchbox', '3 clues and a question',
    'Pick a food and keep its name a secret. Write clues about its shape, how it feels and how it tastes. Finish by asking the reader to guess.',
    'What shape is it?|Is it smooth, rough or bumpy?|What does it taste like?',
    'Keep the name secret|Give three clues|Use a word about taste|End with a question mark',
    'I wear a bumpy orange coat that you can peel away.',
    'Put the easiest clue last. Can someone guess before the last clue?');
  add(poems, 'A sound poem', 'The kitchen band', '4 to 6 lines',
    'Imagine the things in a kitchen are playing music. Write a poem with three different sounds. Repeat your favourite sound.',
    'Pick three kitchen things|Match a noise to each one|Choose a sound to repeat',
    'Name three things|Give each one a sound|Repeat a sound|Read the beat aloud',
    'Clink, clink, sings the spoon in my cup.',
    'Try one long line and one very short line. Listen to what happens to the beat.');
  add(poems, 'Description', 'The cloud that changed', '3 to 5 sentences',
    'Watch a cloud in your mind. At first it looks like one thing. Then it changes into something else. Help a reader picture both shapes.',
    'What shape do you see first?|Which part changes?|What does it look like now?',
    'Describe the first shape|Compare it to something using “like”|Show a slow or quick change|Describe the new shape',
    'The cloud looked like a rabbit until its long ears melted into wings.',
    'Try a word such as “curled” or “stretched” instead of “changed”.');
  add(poems, 'A pattern poem', 'In my magic garden', '5 or 6 lines',
    'Begin three lines with “In my garden”. Imagine that something surprising grows there. End with what you would pick to share.',
    'Choose three impossible plants|Give each one a colour or sound|Who gets a gift?',
    'Repeat the opening three times|Invent three plants|Add a colour or sound|Change the pattern at the end',
    'In my garden, silver bells grow on pea vines.',
    'Make the last word of one line rhyme with the last word of another.');

  const revise = 'Fix and improve writing';
  add(revise, 'Editing', 'The missing full stops', '3 sentences',
    'Fix this message. “we went to the pond ben saw a duck it swam away” Write it again as three sentences. Check the name too.',
    'Find the three ideas|Mark where each one ends|Find the person’s name',
    'Write three sentences|Start each with a capital letter|Give Ben a capital B|End each sentence with a full stop',
    'Here is another message fixed up. “We saw a frog. It jumped.”',
    'Add a fourth sentence that tells where the duck went.');
  add(revise, 'Questions', 'Ask the astronaut', '3 questions',
    'An astronaut is visiting your class. Turn these three ideas into questions. Ask about food, sleep and the view from space.',
    'What do you wonder about food?|What would you like to know about sleeping?|What might the astronaut see?',
    'Ask about all three ideas|Use two different question words|Start with capitals|End each question with a question mark',
    'How do you stop your lunch from floating away?',
    'Pretend to be the astronaut and write a full answer to one question.');
  add(revise, 'Joining ideas', 'Three ways to join', '3 sentences',
    'Join each pair of ideas. Use “and”, “but” and “because” once each. 1. I packed a hat. I packed a book. 2. I wanted to play. It was late. 3. I wore boots. The path was muddy.',
    'Which pair adds an idea?|Which pair has a surprise?|Which pair gives a reason?',
    'Use each joining word once|Keep the meaning of each pair|Leave out words you do not need|Check the three full stops',
    'Here is a different pair joined together. “I took a coat because the day was cold.”',
    'Start the sentence about the boots with “Because” and finish the whole thought.');
  add(revise, 'Stronger verbs', 'Where did the cat go?', '3 or 4 sentences',
    'Make this story easier to picture. “The cat went up the tree. It went along a branch. It went back down.” Replace each “went” with a different action word.',
    'How did the cat get up?|How did it move on the branch?|How did it come down?',
    'Keep all three moves|Choose three different action words|Tell the story in the past|Read it aloud to check it makes sense',
    'Instead of “The dog went across the grass,” try “The dog raced across the grass.”',
    'Add a final sentence that explains why the cat came down.');
  add(revise, 'Story order', 'The mixed-up snowman', '5 to 7 sentences',
    'Put these events in order and retell the story. “At noon the sun melted the snowman. At bedtime we found his carrot nose. Early in the morning we built a snowman. At ten in the morning we gave him a scarf.” Add your own ending.',
    'Which event starts the day?|What happened at ten and then at noon?|What will you do with the carrot?',
    'Put the four events in time order|Use a time word|Keep the story in the past|Add an ending of your own',
    'Early that morning, we rolled snow into two big balls.',
    'Give your story a new title that hints at your ending.');

  // Preserve earlier draft keys. Reading references use the activity numbers in the library.
  const extend = (group, t, title, amount, refs, prompt, focus, plan, check, example, challenge, starter) => {
    const week = activities.length - 49;
    activities.push({group, t, title, goal:'Try '+amount+'.', refs, prompt, focus,
      week:week <= 40 ? week : null,
      plan:plan.split('|'), check:check.split('|'), example, challenge, starter});
  };

  extend("Story detectives", "A new voice", "Under the cushion", "4 to 6 sentences", [1],
    "Read The Missing Library Book. Pretend you are the book. Tell how you got under the cushion. What can you hear while Ethan looks for you? End when he finds you.",
    "Say “I” when the book tells the story. Give it one sound to listen for.",
    "How did you slip down?|What noise comes closer?|Which bit of you sticks out?",
    "Speak as the book|Use Ethan’s name|Add a sound|Keep the ending from the story",
    "I heard three quick steps. Then a hand lifted my soft, heavy roof.",
    "Let the book hear a noise and guess the wrong thing before Ethan finds it.");

  extend("Story detectives", "Follow the clues", "The star on the lid", "5 to 7 sentences", [14],
    "Read The Lunch Swap. Tell the story from Liv’s side. She has a lid with a blue star. What does she notice? How does she find the right box?",
    "You know what Ari saw. Liv can only tell us about her side until they meet.",
    "Whose lid does Liv have?|Where can she look for Ari?|How do they fix the mix-up?",
    "Write as Liv|Match both star colours|Bring the children to the hall|End with the swap",
    "I ran my finger over the blue star. Mine was green. Where was Ari?",
    "Add a question Liv asks Ari. Put a question mark at the end.");

  extend("Story detectives", "A sound clue", "A cheep and a flap", "4 to 6 sentences", [10],
    "Read The Empty Nest. Start with Noor looking at the empty nest on Friday. Make us wait to find out where the birds are. Give us a sound clue first.",
    "Tell one small part at a time. Leave the answer until after the clue.",
    "What is missing?|What can Noor hear?|Where does she look next?",
    "Start on Friday|Use a sound before the answer|Find all three birds|Say where one flies",
    "Noor looked into the nest. Nothing moved. Then came a tiny cheep.",
    "Write one very short sentence to make the reader pause.");

  extend("Story detectives", "A tiny mystery", "The purple puddle", "5 to 7 sentences", [],
    "There is a purple puddle under a dry umbrella. A wet paintbrush, a cup on its side and a sheet of white paper lie nearby. Make up a story that explains the puddle.",
    "Pick two clues. Make each one help your reader solve the puzzle.",
    "What made the puddle?|What might someone guess first?|What gives the answer away?",
    "Keep the umbrella dry|Use two other objects|Show someone looking closely|Explain the purple colour",
    "“Rain?” wondered Pip. She felt the tip of the umbrella. It was dry.",
    "Make the white paper turn out to be the best clue.");

  extend("Story detectives", "A surprise ending", "The smallest roar", "5 to 7 sentences", [],
    "A roar comes from a doll’s house. A big toy lion is asleep outside. Write a story about a child who looks in two rooms before finding the real noise maker.",
    "Make your reader curious. Show a little clue in each room.",
    "Which room comes first?|What is shaking or moving?|Who or what can roar?",
    "Visit two rooms|Use two clues|Keep the lion asleep|Give the roar a small, funny cause",
    "The tiny cups rattled on the table. In the next room a tiny blanket rose and fell.",
    "Tell the last part again without naming the noise maker. Can a friend guess?");

  extend("Poems and playful words", "A reply poem", "One wet paw", "4 to 6 lines", [12],
    "Read Rain on the Roof. Now be the cat at the door. Write a poem about what you see outside and what you feel inside. Repeat a little sound.",
    "A poem can have short lines. Put a sound on a line of its own.",
    "What taps outside?|What feels wet?|Where is it cosy?",
    "Use the cat’s voice|Mention the paw|Repeat a sound|Give each sound its own line",
    "One paw in a puddle, / three paws on the mat.",
    "Make the sound softer the last time you use it.");

  extend("Poems and playful words", "A night picture", "Torches on the move", "4 to 6 lines", [4],
    "Read A Night at Camp. Write a poem about the walk back to the cabins. What do the stars and the moving torch lights look like? Use the word “like” to make a picture.",
    "Think about the shape of a light or the way it moves.",
    "Look up at the sky|Look down at the path|Choose a sound for the walk",
    "Include stars|Include a torch|Use a comparison with “like”|End at a cabin",
    "A torch beam skips like a white rabbit.",
    "Give the stars a job to do as the children walk.");

  extend("Poems and playful words", "Word play", "The day my bed grew legs", "4 to 6 sentences", [],
    "A bed has legs and a clock has hands. Imagine both can use them just as you do. Write about the morning they try to get you to school on time.",
    "Think of two meanings for a word. Let the funny meaning come to life.",
    "Where does the bed run?|What can the clock pick up?|Do you get there on time?",
    "Use the bed’s legs|Use the clock’s hands|Give the two a shared job|Show how the morning ends",
    "My bed raced down the hall. The clock clapped its hands.",
    "Give a chair with arms a small part in the story.");

  extend("Poems and playful words", "A colour poem", "Where a colour hides", "5 lines", [],
    "Choose one colour. Start three lines with “I found…” and name three places you found it. Give the colour a smell or a taste. Save its name for the last line.",
    "Use clues from everyday things. Let the reader guess your colour.",
    "Find three things|Choose a smell or taste|Save the colour name",
    "Write five lines|Give three clear clues|Add a smell or taste|Name the colour only at the end",
    "I found it in the middle of an egg.",
    "Try a new last line that names the colour and gives it a feeling.");

  extend("Poems and playful words", "A chain poem", "From a seed to the sky", "5 or 6 lines", [],
    "Begin with a seed. End each line with the word that will start your next line. Can your words lead all the way up to the sky?",
    "Read the last word of one line and the first word of the next. They should match.",
    "Start low on the ground|Choose something that can climb or fly|Finish high in the sky",
    "Begin with a seed|Link each pair of lines|Make a picture that grows|Finish with the word “sky”",
    "A seed wakes in the soil. / Soil feeds a tree. / Tree branches hold a nest.",
    "Write two more linked lines that bring you down to the ground.");

  extend("Little scientists", "A plant diary", "A green surprise", "two entries of 2 or 3 sentences each", [2],
    "Read Planting Sunflowers. Write a class diary with the headings “Planting day” and “One week later”. Show what changed and why the pots moved.",
    "Use “we” to tell what the class did. Put each day under its own heading.",
    "What went into each pot?|Who checked the pots?|What did the class see after a week?",
    "Use both headings|Put one seed in each pot|Describe the shoots|Give a reason for moving the pots",
    "We pushed one seed into the soil. For now, all we could see was brown.",
    "Write a question for the children who will check the pots tomorrow.");

  extend("Little scientists", "Explain a test", "Can it hold the bus?", "4 to 6 sentences", [13],
    "Read The Paper Bridge. Tell a friend what happened to the car on each bridge. Then guess what might happen with a toy bus. Give a reason for your guess.",
    "Use “I saw” for a result and “I think” for a guess.",
    "What happened to the flat paper?|What did Ravi change?|What might a bus do?",
    "Compare the flat and folded paper|Keep the books the same distance apart|Tell the car result|Make the bus result a guess",
    "The flat paper dipped in the middle, and down went the car.",
    "What would you ask Ravi about the bus before you make your guess?");

  extend("Little scientists", "A nature sign", "Quiet by the log", "a heading and 3 or 4 sentences", [7],
    "Read The Garden Visitor. Make a sign for walkers near the log. Say who is there, tell people one thing to do and explain how it helps.",
    "A short heading catches the eye. A kind request tells a walker what to do.",
    "Name the visitor|Choose a quiet action|Tell why it matters",
    "Use a short heading|Name the right animal|Ask walkers to keep their distance|Give a reason",
    "Little feet under this log! Please give our visitor room to rest.",
    "Make a second sign with no more than eight words. Keep the most useful message.");

  extend("Little scientists", "A fact card", "One foot, no shoes", "4 to 6 sentences", [16],
    "Read A Home on Its Back. Write a snail card for a younger child. Say how a snail moves, what goes with it and what clue it leaves behind. End with a question.",
    "Choose a fact your reader can use to find an answer in your card.",
    "Find the foot fact|Describe the shell|Look for a trail",
    "Mention one wide foot|Describe the shell|Tell what shines|Ask a question your card answers",
    "A snail takes its hard shell along on every trip.",
    "Write one sentence that uses both “soft” and “hard”.");

  extend("Little scientists", "Fix the instructions", "Where did the leaf lines go?", "4 or 5 steps", [15],
    "Read Make a Leaf Print. Sam put the bumpy side down and rubbed the point of a crayon straight on the leaf. Write better steps so Sam can try again.",
    "Start each step with a doing word, like “put” or “hold”.",
    "Which side faces up?|Where does the paper go?|Which part of the crayon rubs?",
    "Start with a fallen leaf|Put the bumps on top|Hold thin paper over the leaf|Use the side of the crayon gently",
    "Lay the leaf on the table with its bumps facing up.",
    "Say what the leaf lines remind you of. Try a new idea instead of little roads.");

  extend("Messages that help", "A reply note", "Ready for the pond", "3 to 5 sentences", [11],
    "Read A Note for Finn. Pretend you are Finn. Write back to Gran. Say what you packed and where you will wait. Ask her one question about the cart.",
    "A reply shows you have read the first note. Use its clues to make your answer fit.",
    "Who gets the note?|What goes inside the bag?|Where will you meet?",
    "Greet Gran|Name the rug and bag colour|Give the meeting place|Sign as Finn",
    "Dear Gran, the picnic rug is in the blue bag. Is the red cart ready yet?",
    "Add a clue to help Gran spot you if there are lots of people nearby.");

  extend("Messages that help", "A recipe card", "Fruit for two", "a short list and 4 steps", [8],
    "Read Making Fruit Salad. List what Omar used to make the salad. Then write four steps for a grown-up and a child to follow together. Make clear who helps with cutting.",
    "Use the list for things you need. Use the steps for things you do.",
    "Name the fruit and yoghurt|Find the washing and cutting jobs|Choose what happens last",
    "List all three fruits and the yoghurt|Wash first|Include the adult’s help|Finish by mixing and sharing",
    "First, wash the apple, pear and strawberries.",
    "Add a last line telling the reader how to share the salad fairly.");

  extend("Messages that help", "A spoken message", "A different way home", "4 or 5 sentences", [18],
    "Read The Long Way Home. A friend is about to take the short path. Write what Asha could say to help. Include the reason for the sign, a way to go and a surprise to look for.",
    "Give the useful news first. Imagine your friend is already putting on a backpack.",
    "Which path is shut?|Where should your friend walk?|What can be seen from the top?",
    "Speak to your friend|Explain the sign|Give the way over the hill|Describe what Asha saw",
    "Wait a moment! The path by the pond is closed today.",
    "Turn your message into a two-line sign for the start of the path.");

  extend("Messages that help", "A lost notice", "Looking for one glove", "a heading and 3 or 4 sentences", [5],
    "Read The Lost Glove. Imagine Max writes a notice just before he asks the teacher. Make up a colour and one special mark on the glove. Tell a finder where to take it.",
    "Give a detail that would help someone pick your glove out of a pile.",
    "Choose the colour|Invent a small mark|Choose a place at school for the glove",
    "Write as Max|Describe just one glove|Include a special mark|Ask for it to go to the teacher",
    "Have you seen a green glove with a tiny rocket on the thumb?",
    "Write the message Max could add once he has his glove back.");

  extend("Messages that help", "A change of plan", "The wet oval", "4 short sentences", [],
    "Year 2 was going to meet on the oval on Friday at 2 pm. The grass is wet, so the class will meet in the hall. The day and time stay the same. Write a message for families. Ask them to bring a pencil.",
    "Make the new place easy to find. Say what has changed and what stays the same.",
    "Name the new place|Check the day and time|Remember the pencil",
    "Say which class|Explain why the place changed|Keep Friday and 2 pm|Name what to bring",
    "Year 2 will meet in the hall because the oval is wet.",
    "Shorten the message to two sentences. Keep every detail a family needs.");

  extend("Give a good reason", "A class vote", "Who gets the window seat?", "4 to 6 sentences", [17],
    "Read Save a Seat for Reading. Write a reply to the class. Say whether you like the plan, give a reason and suggest a fair way to take turns if the sand timer breaks.",
    "Join your idea to a reason with “because”. Make your turn rule easy to follow.",
    "Choose your answer|Pick a detail about the seat|Think of a different way to share it",
    "Give your view|Use a detail from the letter|Say why|Explain a fair turn rule",
    "I like the quiet corner because I can hear the story in my head.",
    "A friend wants to finish a long book in one turn. What would you say?");

  extend("Give a good reason", "A kind choice", "Ask before you help", "4 or 5 sentences", [3],
    "Read The Helpful Neighbour. Tell a younger child why it was a good idea for Aria to ask first. Write the question she might have asked. Say how she helped after that.",
    "Use the story to show how one small thing made a big job easier.",
    "What was hard to carry?|How could Aria ask?|How did they share the job?",
    "Name Mrs Chen|Ask a kind question|Say who took each bag|Explain why asking matters",
    "“Would you like me to carry one bag?” Aria asked.",
    "Write what Aria could say if Mrs Chen replied, “I’m fine, thank you.”");

  extend("Give a good reason", "Pick a tool", "Chalk or crayons?", "4 to 6 sentences", [],
    "Your class can take one box to draw a giant maze on the school path. Choose chalk or wax crayons. Think about drawing long lines and cleaning up later. Tell the class what to take and why.",
    "Give two different reasons. Try one about drawing and one about packing up.",
    "Choose a tool|Think about a big path|Plan the clean-up",
    "Name your choice|Explain one reason|Give a different reason|End by asking the class to act",
    "Our maze will go all the way to the gate, so we need a tool that makes wide lines.",
    "If the maze had to fit on a postcard, would you change your mind? Say why.");

  extend("Give a good reason", "A fair plan", "Four turns on the drum", "4 or 5 sentences", [],
    "Four children have one drum and four short songs. Each child wants to play. Write a fair plan for Kai, Tess, Uma and Mo. Explain how they will know when to swap.",
    "A fair plan should work for the child who goes last as well as the child who goes first.",
    "Pick an order|Choose a swap signal|Think about the children who wait",
    "Name all four players|Give each one a turn|Tell when to swap|Explain why it is fair",
    "Kai can play for the first song. When the song stops, the drum goes to Tess.",
    "There is time for only two songs. How could all four still get a turn?");

  extend("Give a good reason", "A mini review", "A puzzle with a secret", "5 or 6 sentences", [],
    "A puzzle has 20 big pieces. Its picture is a secret until the last piece goes in. There is no picture on the lid. Write a review for a friend. What might be fun? What might be hard?",
    "A review helps someone choose. Link what you think to a fact about the puzzle.",
    "Choose a good part|Find a tricky part|Think of a friend who might like it",
    "Use the number of pieces|Mention the blank lid|Give a good and a tricky point|Say who might enjoy it",
    "I like a surprise, but my little brother likes to see what he is building.",
    "Give the puzzle a name that hints at the surprise without giving it away.");

  extend("Time and place", "A race report", "From the same line", "4 to 6 sentences", [6],
    "Read A Fair Race. Tell a class that missed it how the children ran their race. Explain one thing that made it fair. Say what you would need to know to name a winner.",
    "The story tells how the race worked. Look carefully for any scores before you name a winner.",
    "Where did the boats start?|What moved them?|What did the friends measure?",
    "Name the paper boats|Explain the start line|Say how the boats moved|Ask for the missing results",
    "Both boats set off from the same line, so neither had a head start.",
    "Make up two distances for a pretend second race. Use them to tell who won.");

  extend("Time and place", "A comic strip", "The bookmark takes a tumble", "4 captions", [9],
    "Read The Missing Bookmark. Imagine four comic pictures. Write a short sentence under each one. Begin when Hugo puts the bookmark in his book and end when it is safe again.",
    "A caption tells us about one picture. Give each picture a new action.",
    "Where does Hugo put it?|How does it fall?|Who finds it and gives it back?",
    "Number four captions|Keep the bookmark blue|Show the rug beside the sofa|End with the bookmark back in the book",
    "1. Hugo slips his blue bookmark between pages twelve and thirteen.",
    "Add a speech bubble for the bookmark as it falls.");

  extend("Time and place", "A postcard", "After dark at camp", "5 to 7 sentences", [4],
    "Read A Night at Camp. Write a postcard from Maya to someone at home. Choose a favourite moment for Maya and explain why. Include two things that really happened in the story.",
    "Write as if the night is over. Use words such as “sat”, “saw” and “walked”.",
    "Choose who gets the card|Pick two moments in order|Decide what Maya liked most",
    "Open with a greeting|Write as Maya|Keep two story details|Give a reason for the favourite part",
    "Dear Dad, we sat in a circle outside our cabins. I tried to count the stars as they came out.",
    "Add a question about home that links to something Maya saw at camp.");

  extend("Time and place", "A map in words", "Back from the bakery", "3 or 4 steps each way", [],
    "To get to the bakery, pass a pond, cross a little bridge and walk through a red gate. Write the way there. Then give a friend the way back to the starting point.",
    "On the way back, the last place you passed becomes the first place to look for.",
    "Picture the three places|Put them in order|Turn around at the bakery",
    "Label both trips|Use all three places|Reverse the order coming back|Use a different action word for each place",
    "On the way back, go out through the red gate first.",
    "Add a sound at the pond. Help your friend know they are nearly back.");

  extend("Time and place", "A family memory", "The day I was the teacher", "5 to 7 sentences", [],
    "Tell a true or made-up story about teaching an older person something. Try a card trick, a dance step or a new word. Show a part they found hard and what you did to help.",
    "Let us see what changed. Show a first try and a later try.",
    "Choose your learner|Pick a tricky part|Find another way to teach it",
    "Name the new skill|Show the first try|Describe how you helped|End with a sign of progress",
    "Grandpa clapped when I stamped. We tried again, this time as slowly as two sleepy bears.",
    "End with one thing the older person could teach you next.");

  extend("Put on a show", "Add the words", "What the sock would say", "4 to 6 spoken lines", [19],
    "Read The Silent Show. Imagine the sock and the carrot can talk. Write what they say while the carrot hides and pops up again. Let the last line fit the funny ending.",
    "Put the name of the speaker first. Start a new line when the other one talks.",
    "What does the sock want?|Where is the carrot?|What makes the class laugh?",
    "Use both voices|Give each speaker a new line|Keep the hiding part|End on the sock’s nose",
    "SOCK — I can smell lunch! / CARROT — Then follow your nose!",
    "Change just the carrot’s lines to make it sound shy.");

  extend("Put on a show", "A tiny play", "At the hall door", "6 spoken lines and one action", [14],
    "Read The Lunch Swap. Write a little play about Ari meeting Liv. Let one child ask a question and the other give a clue. Put the swap in brackets so the actors know what to do.",
    "Words in brackets tell the actors how to move. The actors do not say those words aloud.",
    "Choose who speaks first|Use the stars as clues|Decide when to swap",
    "Write three lines each|Ask a question|Match the star colours to the children|Show the swap in brackets",
    "ARI — Is that my blue star? / LIV — Only if you have my green one!",
    "Let the last line explain the joke about dance.");

  extend("Put on a show", "A radio story", "The noise at the bus stop", "4 to 6 lines and 2 sounds", [],
    "A child hears a rumble and thinks the bus is coming. It is a suitcase rolling over bumpy bricks. Write a short radio story. Add two sounds in brackets to help us guess what is there.",
    "A radio listener cannot see the street. Let the sounds help tell the story.",
    "Choose a rumble|Find a second sound a suitcase can make|Plan the surprise",
    "Put two sounds in brackets|Give a reason for the guess|Reveal the suitcase|Use words that are fun to say",
    "[Rumble, rumble.] I picked up my bag. “Here comes the bus!”",
    "Ask someone to close their eyes. Can they guess the answer before your last line?");

  extend("Put on a show", "A puppet plan", "A dance with no words", "5 or 6 action lines", [],
    "Two paper puppets want to dance, but one keeps standing on the other’s toes. Write the moves for a silent show. Give the puppets a funny way to solve the problem.",
    "Write only things an audience can see. Show a feeling with a movement.",
    "Choose a first dance step|Show a sore toe|Make a better dance",
    "Give both puppets a job|Use no talking|Show a feeling|Solve the toe problem",
    "The tall puppet lifts one foot. The little puppet rubs a toe and hops away.",
    "Repeat the first move at the end. Change it so that both puppets are safe.");

  extend("Put on a show", "A talk for two", "Can a snail win a race?", "6 to 8 spoken lines", [16],
    "Read A Home on Its Back. One speaker wants a race for speed. The other wants a race for the shiniest trail. Write their talk. Let them agree on a contest a snail could enter.",
    "Let the second speaker answer what the first speaker just said. Use a snail fact to help.",
    "Think of a fast race|Find a fact about a snail|Choose a contest together",
    "Give each speaker a turn|Use one true snail fact|Let the two disagree politely|End with a decision",
    "MIA — My race is over in ten steps. / TOM — What if you only have one foot?",
    "Add a cheerful name for the contest and a rule for picking the winner.");

  extend("Think like a reader", "Two stories", "Two things found", "5 to 7 sentences", [5, 9],
    "Read The Lost Glove and The Missing Bookmark. Tell how each lost thing gets back to its owner. Write one way the stories are alike and one way they are different.",
    "Try “Both…” for a match and “but” for a difference.",
    "Who lost each thing?|Who found it?|Who handed it back?",
    "Name both lost things|Give both owners’ names|Say what is alike|Explain one difference",
    "Both stories end with a thank you, but only one lost thing goes to a teacher.",
    "Write a new title that would suit both stories. Explain your choice.");

  extend("Think like a reader", "A careful guess", "What made Noor smile?", "4 to 6 sentences", [10],
    "Read The Empty Nest. How might Noor have felt when she first saw the empty nest? How did that feeling change? Use two clues from the story to tell us why.",
    "A writer may give a clue instead of naming a feeling. A question or a smile can help you guess.",
    "Read Noor’s question|Find the little birds|Look at Noor’s face at the end",
    "Give a first feeling|Use a clue for it|Show how the feeling changed|Give a second clue",
    "I think Noor was puzzled at first because she asked where the birds had gone.",
    "Show the first feeling with an action instead of a feeling word.");

  extend("Think like a reader", "A number story", "Who jumped more?", "4 or 5 sentences", [],
    "Ada counted 6 jumps before lunch and 4 after lunch. Sol counted 5 before lunch and 5 after lunch. A friend said, “Ada did more jumps all day!” Write a kind reply. Was the friend right about the morning? What about the whole day?",
    "Check the morning first. Then put the two parts of each child’s day together.",
    "Compare 6 and 5|Add each child’s jumps|Think of a kind opening",
    "Name both children|Compare the morning counts|Give both full-day totals|Explain the mistake kindly",
    "I can see why you picked Ada. She had one more jump before lunch.",
    "Change just one afternoon number to give Sol a win. Write a new ending.");

  extend("Think like a reader", "Two good choices", "Keeping little animals safe", "5 to 7 sentences", [7, 18],
    "Read The Garden Visitor and The Long Way Home. Tell how Priya and Asha each gave an animal room. Write one rule both children could teach a friend.",
    "Tell what each child did before you give your own advice. Use “so” to show how an action helped.",
    "Find the lizard|Follow the ducks|Choose one rule for both places",
    "Name both animals|Explain Priya’s choice|Explain Asha’s choice|Write one rule that fits both",
    "Priya stopped by the path. Asha kept walking, but she took a different path.",
    "Make the rule short enough for a sign. Use seven words or fewer.");

  extend("Think like a reader", "Two tests", "What stayed the same?", "5 to 7 sentences", [6, 13],
    "Read A Fair Race and The Paper Bridge. In the race, find something the children kept the same. In the bridge test, find something Ravi kept the same. Explain how keeping one thing the same helps make a fair test.",
    "Look for the starting line in one reading and the gap in the other.",
    "Find the two boats|Find the two books|Imagine moving one starting point",
    "Write about both tests|Name what stayed the same in each|Say what Ravi changed|Explain why a fair start matters",
    "If I started my boat halfway across the tray, I would have less room to sail.",
    "Write a question for Ravi about keeping the next test fair when he tries the bus.");

  extend("Editing workshops", "Fix the stops", "The frog on the mat", "4 sentences", [],
    "Read the messy story below. Write it as four sentences. Add capital letters and the right end marks. One sentence asks a question. Remember that a name needs a capital letter too.",
    "Read aloud and pause when one idea ends. Listen for the question.",
    "Find the frog|Spot the question|Find the child’s name",
    "Make four sentences|Use a capital for Sam|End the question with a question mark|Keep the events in order",
    "A frog sat on our mat. Was it lost?",
    "Add one more sentence that tells where the frog might go next.",
    "a frog sat on our mat was it lost sam opened the gate the frog hopped into the garden");

  extend("Editing workshops", "Clear names", "The two painters", "3 to 5 sentences", [],
    "Read the mixed-up story and the facts below it. Use the children’s names to show who did each job. Make clear what fell and what got wet.",
    "When you see “she” or “it”, ask who or what the writer means. Put in the name if you are unsure.",
    "Who had the jar?|What tipped over?|Who helped?",
    "Name both painters|Show what fell|Name the wet thing|Say who got the cloth",
    "Lila passed the paint jar to Rose.",
    "Join the last two ideas with “so”. Make sure the names are still clear.",
    "She gave her the jar. She tipped it over. It got wet. She ran for a cloth.\n\nFacts to check — Lila gave Rose a jar of paint. Rose knocked the jar over. The mat got wet. Lila fetched a cloth.");

  extend("Editing workshops", "Choose a verb", "A trip to the tunnel", "4 sentences", [],
    "The word “went” turns up four times in the rabbit story. Replace it with a different doing word each time. Keep the same trip and the same ending.",
    "Try saying “crept”, “dashed”, “hopped” and “slid”. Which movement suits each place?",
    "Look at the fence|Think about the noise|Picture the tunnel",
    "Replace all four uses of “went”|Use four different verbs|Keep the trip in order|Write as if it already happened",
    "The rabbit squeezed under the fence.",
    "Add one sound that explains why the rabbit hurried.",
    "The rabbit went under the fence. It went across the grass. A dog barked and the rabbit went towards a tunnel. It went inside.");

  extend("Editing workshops", "Put it in order", "Fruit ice blocks", "4 steps", [],
    "The steps for making ice blocks are muddled. Put them in order and leave out the sentence that does not belong. Use “First”, “Next”, “Then” and “Last”.",
    "Think about what has to happen before the juice can freeze.",
    "Find the empty moulds|Work out when to add sticks|Find the frozen treat",
    "Use four time words|Pour before adding sticks|Freeze before taking the blocks out|Leave out the bike",
    "First, pour the juice into the empty moulds.",
    "Add a tip about keeping the moulds steady on the way to the freezer.",
    "Take the frozen ice blocks out of the moulds. I like my new bike. Put one stick in each filled mould. Pour juice into the empty moulds. Put the moulds in the freezer until the juice is solid.");

  extend("Editing workshops", "Fix a message", "A much kinder note", "3 or 4 sentences", [],
    "Read the note about the missing ruler. Use the facts to write a kinder note to Bo. Say what you need and when. Ask a question instead of saying Bo took it.",
    "Tell what you know. Leave room for Bo to say what happened.",
    "Greet Bo|Describe the ruler|Ask for help",
    "Use a friendly greeting|Include the silver dots|Say when the ruler is needed|Ask without blaming",
    "Hi Bo, have you seen my red ruler with the silver dots?",
    "Add a line offering to help Bo look for it.",
    "You took my ruler! Give it back now! You always take my things!\n\nFacts to check — The red ruler has silver dots. It was on the art table. You need it for maths after lunch. You do not know who moved it.");

  extend("My own projects", "A little guide", "From pot to print", "3 short pages with 2 sentences each", [2, 15],
    "Make a tiny nature book. Use Planting Sunflowers for page one. Use Make a Leaf Print for page two. On page three, tell a reader what to look for on a plant and in a leaf print. Give each page a title.",
    "One page can teach one small idea. Read each page aloud to see if it makes sense by itself.",
    "Describe planting a seed|Explain how a leaf makes a print|Choose two details to notice",
    "Give three page titles|Use a fact from each reading|Choose a fallen leaf for the print|End with something to look for",
    "Page 1 — A little pot. Push one sunflower seed into the soil. Add water.",
    "Draw one picture for a page on paper. Label two parts with words from your guide.");

  extend("My own projects", "A story in three parts", "The lift with a button for the moon", "6 to 9 sentences", [],
    "A child steps into a lift and sees a new button shaped like the moon. Write a beginning, a middle and an ending. At the top, someone needs help. A small thing from the child’s pocket must help solve the problem.",
    "Put the pocket item in the story early. Let it become useful later.",
    "Choose the pocket item|Decide who needs help|Plan the trip home",
    "Start in the lift|Introduce the item early|Use the item to solve a problem|Bring the child back",
    "I had one piece of string in my pocket. I pressed the silver moon with my free hand.",
    "End with one tiny clue that the trip really happened.");

  extend("My own projects", "Plan a stall", "The ten-coin art shop", "a shopping list and 4 to 6 sentences", [],
    "You have 10 play coins. A pack of paper costs 3 coins, a crayon box costs 4 and a sticker sheet costs 2. Buy one pack of paper and one crayon box. Decide if you want stickers too. Write your list and tell a friend what visitors can make at your stall.",
    "Count what you spend. Check that your art idea uses things you bought.",
    "Choose your supplies|Add the prices|Plan what visitors will make",
    "Buy both things you need|Give the cost and coins left|Describe what to make|Explain your sticker choice",
    "I need seven coins for the paper and crayons. That leaves me a choice.",
    "Now you have only 8 coins. Explain what changes or why your plan still works.");

  extend("My own projects", "Two kinds of show", "Sounds or silence?", "6 to 8 sentences", [12, 19],
    "Read Rain on the Roof and The Silent Show. Your class can perform one of them at assembly. Tell how the poem uses sounds and how the puppet show uses movement. Pick one and give two reasons for your choice.",
    "Talk about both choices before you pick. Use a detail from each reading to help your audience picture it.",
    "Choose a sound in the poem|Choose a funny movement|Think about the audience",
    "Use both readings|Give a sound and an action|Name your choice|Give two different reasons",
    "We could tap our fingers for the rain. For the other show, we would need very good hopping!",
    "Write the first two lines of an invitation without giving away the ending.");

  extend("My own projects", "My final collection", "The day it rained buttons", "6 to 9 sentences in three parts", [],
    "At playtime, ten blue buttons fell from the sky. One landed in an empty lunch box. Write a short news report, a diary entry and the start of a made-up story about that moment. Give each part a heading.",
    "A reporter tells what happened. A diary tells how you felt. A story can add a new surprise.",
    "List the facts|Choose a feeling|Decide what one button can do",
    "Give three headings|Keep the facts in the news|Use “I” in the diary|Add something magical to the story",
    "News — Ten blue buttons fell at playtime. / Diary — I jumped when my lunch box went ping! / Story — One button grew tiny wings.",
    "Choose your favourite part. Add one sentence explaining why you like it.");
})();
