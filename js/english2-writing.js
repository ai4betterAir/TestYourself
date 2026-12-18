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
})();
