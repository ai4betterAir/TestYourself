// Keep earlier entries in place. Progress and drafts use the original array index.
(() => {
  const activities = DATA.writing[4];
  function add(group, t, title, goal, prompt, plan, check, example, challenge) {
    activities.push({
      group, t, title, goal: 'Try ' + goal + '.', prompt,
      plan: plan.split('|'), check: check.split('|'), example, challenge
    });
  }

  const story = 'Stories and characters';
  add(story, 'Adventure', 'The last dot on the map', '150–200 words',
    'A dot on your map moves whenever you take a step. Write an adventure in which following the dot leads to a difficult choice.',
    'Where does the dot first appear?|What makes the journey harder?|What does the choice cost your explorer?',
    'Introduce the map early|Use a strong movement verb|Start a new paragraph at the choice|Show what changes afterwards',
    'I stepped back. The dot slid towards the edge of the paper.',
    'Return to the first sentence at the end, changing one word to give it a new meaning.');
  add(story, 'Dialogue', 'Two captains, one boat', '90–130 words',
    'Two children have built a model boat. One wants to race it and the other wants to keep it on display. Write their conversation as they work out what to do.',
    'Give each child a reason|Decide what each is willing to risk|Find an agreement they can both accept',
    'Give each speaker a new line|Put speech marks around spoken words|Show one action between remarks|Make the solution clear',
    '“Look at that wind!” Noor held the little sail against her sleeve.',
    'Give each character a recognisable way of speaking. Remove two speaker names and check that a reader still knows who spoke.');
  add(story, 'Fantasy', 'The shop that trades in minutes', '160–220 words',
    'A shop offers extra time for a favourite activity. In return, you must give up the same number of minutes from another part of your day. Tell the story of one trade.',
    'What time do you want to buy?|Which minutes will you give away?|How do you discover their value?',
    'Explain the rule of the shop|Keep the minutes equal|Include an unexpected consequence|Show a change of mind',
    'The price tag read “Ten minutes of Saturday”. I reached for my purse out of habit.',
    'Plant a clue about the cost before your character makes the trade.');
  add(story, 'Fable', 'The crab and the kite', '110–160 words',
    'A crab is proud of staying close to the ground. A kite boasts about flying high. Write a fable in which each needs the other.',
    'Choose a problem at the beach|Give both characters a useful skill|Decide what they learn together',
    'Give both characters a voice|Show why the first attempt fails|Use both skills in the solution|End with a lesson that fits',
    '“You have never even seen the other side of that rock,” the kite called down.',
    'Leave out the final lesson and ask a reader to work it out from the ending.');
  add(story, 'Suspense', 'The silent grandstand', '120–180 words',
    'A crowd is cheering at a school match. Suddenly every voice stops. Slow the next ten seconds down, then reveal what everyone saw.',
    'Pick a spot in the crowd|List three details someone might notice|Choose a surprising but possible cause',
    'Set the scene quickly|Keep one viewpoint|Use one very short sentence|Explain the sudden silence',
    'A paper cup rolled under my seat. For the first time all afternoon, I could hear it.',
    'Build tension without using the words scared, nervous or suddenly.');
  add(story, 'Two viewpoints', 'The missing slice', '160–220 words',
    'The last slice of cake has disappeared. Write two first-person accounts of the same moment, one from the baker and one from the person who took it. Give them different reasons to believe the slice was theirs.',
    'List two facts both people know|Choose a secret only one knows|Plan how the reader discovers the misunderstanding',
    'Label each account|Use “I” in each voice|Keep shared facts consistent|Reveal why the opinions differ',
    'I left the slice under a blue bowl. That was our signal, or so I thought.',
    'Repeat one line of dialogue in both accounts and show how each speaker understood it differently.');

  const persuade = 'Persuasion and debate';
  add(persuade, 'Persuasive note', 'A reading buddy for Friday', '80–110 words',
    'Write to a Year 1 class inviting them to read with Year 4 on Friday. Persuade a child who worries about getting stuck on a word.',
    'Open with a friendly invitation|Describe what a reading pair will do|Explain where and when to meet',
    'Use words a younger reader knows|Give a reason to join|Offer help with tricky words|End with a clear invitation',
    'If a word gets tangled, we can untangle it together.',
    'Replace a promise such as “It will be fun” with a detail that shows why.');
  add(persuade, 'Argument', 'The last ten minutes', '140–190 words',
    'Should the final ten minutes of class be for quiet reading or for a class puzzle? Convince your teacher to try one option for a week.',
    'Choose one option|Match each of two reasons to an example|Plan how to tell if the trial worked',
    'State your choice early|Give different reasons|Link reasons to classroom examples|Suggest a fair way to check the result',
    'After a noisy afternoon, ten quiet minutes could help us settle before we pack our bags.',
    'Explain one advantage of the other choice and why you still prefer yours.');
  add(persuade, 'Advertisement', 'Borrow a box of surprises', '60–90 words',
    'The library has a free mystery box with a puzzle, a comic and a drawing challenge. Students may borrow it for two days from the front desk. Write a poster that makes readers want to try it.',
    'Draft a short headline|Pick two things that will appeal to readers|Give borrowing instructions',
    'Catch attention in the headline|Use the supplied details accurately|Explain the two-day limit|Tell readers where to go',
    'What fits in one box and gives you three adventures?',
    'Write a second headline using alliteration. Choose the one you think works best.');
  add(persuade, 'Debate speech', 'Teams by choice or by chance?', '130–170 words',
    'Should students choose their own sports teams or draw team colours from a bag? Write a speech for a class debate. Think about how a new student might feel.',
    'State the question and your side|Describe a moment that shows why it matters|Answer a point from the other side',
    'Address your classmates|Give a realistic example|Treat the other side fairly|Finish with a memorable line',
    'Imagine standing at the edge of the oval on your very first day.',
    'Use a repeated phrase three times. Read aloud to check that it adds emphasis.');
  add(persuade, 'Proposal', 'Spend the class tokens', '150–210 words',
    'Your class has 30 tokens. A chess set costs 18, a skipping rope costs 6 and a sketch pad costs 4. Propose a shopping list within budget. Show how students with different interests can share the items.',
    'Choose quantities and check the total|Explain who could use each item|Plan a borrowing rule',
    'Give a total of 30 or less|Explain two benefits|Acknowledge something you left out or bought less of|Finish with a clear request',
    'Two ropes would cost 12 tokens, leaving us 18 to spend on another activity.',
    'Compare your plan with a second affordable shopping list and defend your choice.');
  add(persuade, 'Discussion', 'Keep the surprise?', '180–240 words',
    'A class is choosing a novel. Some readers want to know the ending first. Others want a surprise. Write a balanced article for the school magazine and suggest a fair solution.',
    'Explain the disagreement|Give a strong reason for each side|Find a solution that respects both groups',
    'Introduce both views|Use separate paragraphs for the two sides|Include an example for each view|Give a reason for your conclusion',
    'For some readers, knowing the ending makes it easier to notice clues along the way.',
    'Use “although” to recognise a different view in your conclusion.');

  const facts = 'Reports and explanations';
  add(facts, 'Information report', 'Meet the lantern lizard', '100–150 words',
    'Create a field guide entry for an imaginary lizard. Use these facts. It lives in cool caves, eats moths, clings to walls with sticky toes and flashes its tail to signal to other lizards. Keep the tone factual.',
    'Introduce the imaginary species|Group its habitat and food|Explain how its body helps it survive',
    'Use two subheadings|Include all four facts|Use present tense|Link a feature to its use',
    'A lantern lizard can rest upside down because its sticky toes grip the cave roof.',
    'Add a caption for a close-up picture of its tail. Include a detail the picture alone could not show.');
  add(facts, 'News report', 'The great book swap', '120–170 words',
    'Report on an imaginary event. On Tuesday, Year 4 held a swap in the hall. Pupils brought 86 books and took home 79. The rest went to the reading corner. Organiser Ari said, “My old favourite found a new reader.”',
    'Draft a headline and opening|Put the numbers in a useful order|Choose where the quotation belongs',
    'Name who, what, when and where|Report both numbers correctly|Copy the quotation accurately|Keep your own opinion out',
    'Year 4 pupils gave old books a new home at a swap in the school hall on Tuesday.',
    'Work out how many books went to the corner and explain the result in your closing sentence.');
  add(facts, 'Explanation', 'Why the marble rings a bell', '100–150 words',
    'A marble rolls down a slope, hits the first of six upright blocks and starts them falling in a row. The last block knocks a hanging bell. Explain how the machine works to someone who cannot see it.',
    'Describe the starting position|Trace the movement from part to part|Explain how the sound is made',
    'Use present tense|Explain what causes each change|Name the moving parts clearly|Finish at the ringing bell',
    'As the marble hits the first block, the block tips into its neighbour.',
    'Explain what would happen if the gap between two blocks were too wide.');
  add(facts, 'Compare and contrast', 'Two ways to get to camp', '130–180 words',
    'Write a guide comparing two routes. The river track takes 30 minutes, has shade and crosses three bridges. The hill track takes 20 minutes, has little shade and offers a wide view. Both end at the same campsite.',
    'Name the shared destination|Compare time, shade and scenery|Match each route to a kind of walker',
    'Mention a similarity|Compare both times accurately|Use a linking word such as “whereas”|Give reasons for your recommendations',
    'Both tracks lead to camp, but only the river route takes walkers across bridges.',
    'Organise the middle by features, comparing both tracks in each paragraph.');
  add(facts, 'Survey summary', 'What should the club build?', '110–160 words',
    'Twenty children each voted once. Nine chose a cardboard town, seven a puppet theatre and four a marble run. Write a summary for the club leader. Explain whether more than half the children chose the most popular idea.',
    'Explain how the vote worked|Compare the results|Suggest a fair next step',
    'Include all three counts|Identify the most popular choice|Compare its votes with half of 20|Separate the results from your advice',
    'The town led the theatre by two votes.',
    'Explain why “Everyone wants a town” would be a misleading headline.');
  add(facts, 'Evidence report', 'Which paper bridge held more?', '150–210 words',
    'Two teams tested paper bridges across the same gap using identical sheets and counters. A flat sheet held 3, 4 and 3 counters. A folded sheet held 11, 9 and 10. Write up the question, test, results and conclusion.',
    'Identify the one thing that changed|Compare the three trials for each design|Say what the results support',
    'Name two things kept the same|Report the results accurately|Use numbers to support a claim|Limit the claim to these tests',
    'Even the lowest result for the folded bridge was higher than the best result for the flat one.',
    'Suggest a follow-up test that changes just one feature of the bridge.');

  const practical = 'Everyday writing';
  add(practical, 'Instructions', 'Draw my secret flag', '70–110 words',
    'Design a flag with a border, three shapes and two colours. Write instructions so a friend can draw the same flag without seeing yours.',
    'Decide which way the paper sits|Place the largest shape first|Describe the smaller details in order',
    'Begin steps with action verbs|Use words for size and position|Name the two colours|Check that all three shapes can be placed',
    'Draw a small circle halfway between the top edge and the centre of the flag.',
    'Ask a partner to follow the steps exactly. Rewrite the step that caused the biggest difference.');
  add(practical, 'Email', 'A question for the illustrator', '80–120 words',
    'An illustrator is visiting your school to talk about drawing story characters. Write an email on behalf of your class asking two different questions and inviting the visitor to demonstrate one skill.',
    'Write a useful subject line|Explain what your class is learning|Choose two questions and a request',
    'Include a greeting and sign-off|Introduce your class|Use a question mark for each question|Make a polite request',
    'Could you show us how to draw the same character at two different ages?',
    'Replace any question that could be answered with just yes or no.');
  add(practical, 'Notice', 'Rehearsal has moved', '50–80 words',
    'Write a notice for the school choir. Thursday rehearsal has moved from the hall to Room 8. It now starts at 1 pm instead of 12.30 pm and ends at 1.30 pm. Singers need a pencil and their song folder.',
    'Name the group and the change|Make the new details easy to find|List what singers must bring',
    'Give a clear heading|Identify Thursday and Room 8|Make the new start and finish times unmistakable|Include both items',
    'Choir members, head straight to Room 8 this Thursday.',
    'Cut ten words without losing information. Ask someone to find the new time in five seconds.');
  add(practical, 'Directions', 'From the gate to the show', '80–120 words',
    'Guide visitors to the puppet show. From the gate a straight path leads to a fountain. The left path goes to the oval. The right path passes a mural and ends at the library. The show is through the library’s blue side door.',
    'Start at the gate|Identify the correct turn|Give a landmark and the exact entrance',
    'Use the landmarks in order|Tell readers which way to turn|Warn about a possible wrong turn|End at the correct door',
    'When you reach the fountain, turn right and look for the painted wall.',
    'Write a short return route from the library to the gate. Check the turn in reverse.');
  add(practical, 'Interview', 'Behind the curtain', '130–180 words',
    'Imagine interviewing the person who makes sound effects for a school play. Write four questions and four answers. Include a sound made with an everyday object and a moment when something went wrong.',
    'Introduce the job|Ask how a sound was created|Follow up on a mishap and its solution',
    'Label each speaker|Ask four open questions|Build a question on a previous answer|Give a clear example of a sound effect',
    'Interviewer — How did you make a tiny classroom sound like a storm at sea?',
    'Turn the most surprising answer into a one-sentence introduction for a podcast.');
  add(practical, 'Formal letter', 'The puzzle with two corners missing', '120–170 words',
    'The school bought a new 100-piece puzzle called Harbour Lights. Two corner pieces were missing and one edge piece appeared twice. Write to the puzzle company to explain the problem and ask for a solution.',
    'Identify the product|Describe what you checked|Request a practical remedy',
    'Open and close politely|Include the puzzle name and size|Explain both problems accurately|Say what you would like the company to do',
    'We checked the box and counted the pieces again before writing to you.',
    'Add a useful detail the company might need, such as how to identify a missing corner, without giving personal information.');

  const language = 'Poetry and description';
  add(language, 'Sound poem', 'Rain on three roofs', '9–15 lines',
    'Write three short verses about rain hitting a metal roof, a tent and a roof of leaves. Make each surface sound different when your poem is read aloud.',
    'Collect a sound for each surface|Decide how fast the rain falls|Choose how the rain stops',
    'Give each roof a verse|Use a sound word in each verse|Change the pace with line breaks|End on a quiet image',
    'On the tent, a thousand fingertips drum.',
    'Make one verse twice as fast as another without using the word “fast”.');
  add(language, 'Description', 'The mystery parcel', '80–120 words',
    'Choose an everyday object and hide its name. Describe the wrapped parcel by its weight, shape, sound and texture so a reader can guess what is inside. Reveal it only in the final line.',
    'Pick an object you know well|Order clues from broad to precise|Save the strongest clue until last',
    'Use at least three senses|Choose exact adjectives|Include a comparison|Keep the name for the final line',
    'When I tipped the parcel, something inside rolled from end to end.',
    'Replace two adjectives with verbs that show how the object moves or sounds.');
  add(language, 'Personification', 'A tired backpack speaks', '90–140 words',
    'Write a monologue in the voice of a school bag at the end of term. Give it one complaint, one happy memory and one wish for the holidays.',
    'Choose the bag’s personality|Link its memories to objects inside|Decide what it wants most',
    'Speak as the bag throughout|Give an object a human feeling|Include a specific school memory|Finish with a wish',
    'I have carried that banana since Monday, and my front pocket has had enough.',
    'Make the reader laugh without using the words funny or silly.');
  add(language, 'Free verse', 'A pocket museum', '10–16 lines',
    'Imagine a museum that holds only three tiny things from one special day. Write a poem that lets each object tell a little of the story.',
    'Choose three pocket-sized objects|Connect each one to a moment|Choose an image to link them',
    'Give each object a clear detail|Repeat a phrase with a small change|Choose line breaks on purpose|Connect the three objects at the end',
    'One bent ticket still remembers the wheel turning above the town.',
    'Remove the name of the special day. Leave enough clues for a reader to guess it.');
  add(language, 'Setting', 'One room, two moods', '120–180 words',
    'Describe the same empty classroom twice. In the first paragraph, someone is about to receive good news. In the second, someone is waiting for an awkward conversation. Keep the furniture in the same place.',
    'Choose three fixed objects|Collect warm and uneasy words|Change how each object seems',
    'Keep the room recognisable|Use different verbs in each paragraph|Show mood through details|Avoid naming the feelings directly',
    'The clock skipped towards three. Later, the same clock dragged each second across the wall.',
    'Use exactly the same opening sentence in both paragraphs. Let the second sentence change the mood.');
  add(language, 'Performance poem', 'The echo team', '12–18 lines',
    'Write a poem for two voices at a sports carnival. One voice is a runner and the other is the crowd. Let them speak together at the finish.',
    'Give the runner a steady rhythm|Give the crowd a repeated call|Choose the line they share',
    'Mark who says each line|Give the two voices different rhythms|Include a pause for breath|End with both voices together',
    'Runner — One bend left. Crowd — One more bend!',
    'Rehearse both parts. Mark where the voices overlap to build excitement.');

  const revise = 'Editing and creative challenges';
  add(revise, 'Sentence craft', 'Rescue the repeated sentence', '45–70 words',
    'Rewrite this short scene. “I saw a dog. I saw a gate. I saw the gate open. I saw the dog run out. I saw a boy catch the dog.” Keep the events and make the action easier to picture.',
    'Underline the repeated opening|Join two events that belong together|Choose precise verbs for the escape',
    'Keep the same order of events|Use three different openings|Link two ideas in one sentence|Check that the reader knows who caught the dog',
    'As the gate swung open, a muddy paw slipped through the gap.',
    'Write the scene again from the boy’s viewpoint in just two sentences.');
  add(revise, 'Editing', 'The mixed-up diary', '60–100 words',
    'Repair this diary entry, then add a final thought. “yesterday i walk to the oval with sam we finds a red scarf whose scarf is this asked sam we took it to the office”',
    'Mark where each sentence ends|Locate names and past-tense verbs|Identify the exact words Sam spoke',
    'Capitalise names and “I”|Use past tense for the events|Use speech marks and a question mark|Add a reflection that fits the day',
    'A different example is “Where is my hat?” asked Lin.',
    'Explain one change you made and how it helps a reader.');
  add(revise, 'Paragraph repair', 'Sort the shelter notes', '100–140 words',
    'Turn these jumbled notes into two connected paragraphs for new volunteers. “Cats have a quiet room. Dogs walk twice a day. Cats climb tall shelves. Dogs use a fenced yard. Cats hide in boxes. Dogs play fetch.”',
    'Sort the notes by animal|Draft a topic sentence for each group|Link each supporting detail to the topic',
    'Use all six details|Give each paragraph one main idea|Vary repeated animal names clearly|Use a link between the paragraphs',
    'While the dogs have space to run, the cats have places to climb and hide.',
    'Try a different structure by grouping facts about exercise and facts about spaces. Which version is easier to follow?');
  add(revise, 'Audience and tone', 'One delay, two messages', '100–150 words in total',
    'The school bus for a museum visit will leave at 10 am instead of 9 am on Friday. Meet in the hall at 9.45 am and bring lunch. Write a friendly message to a classmate and a formal notice for families.',
    'List facts both readers need|Choose a friendly opening|Choose a formal opening and closing',
    'Label each message|Keep all times and details consistent|Change the tone for each reader|Check that the new departure time is clear',
    'A friend might read “See you in the hall!” Families might read “Please remind students to meet in the hall.”',
    'Underline two phrases that would sound odd if you swapped the readers.');
  add(revise, 'Summary', 'The garden in four sentences', '45–65 words',
    'Summarise this story in four sentences for a newsletter. “Our garden beds dried out over the holidays. On Monday the class held a meeting. Sam wore a green cap. We covered the soil with straw and made a watering roster. Each pair took a turn before class. After two weeks, the soil stayed damp and new leaves appeared. Our meeting poster was purple.”',
    'Find the problem|Pick out both actions|Select the result and remove distractions',
    'Write exactly four sentences|Include the problem and both actions|Describe the result in your own words|Leave out irrelevant colours',
    'First ask yourself whether the colour of a cap helps explain the change in the garden.',
    'Give your summary a headline of no more than five words. Keep it outside the four sentences.');
  add(revise, 'Alternative ending', 'The envelope on the stage', '180–240 words',
    'Continue this scene in two different ways. “The hall fell quiet. I opened the prize envelope. Inside was a drawing of our old treehouse, with a tiny cross under the ladder.” Write one realistic ending and one magical ending. Make the cross matter in both.',
    'List what the opening tells you|Plan a possible real explanation|Change one rule of the world for the magical version',
    'Label both endings|Keep the same narrator|Use the ladder clue twice|Resolve each version in a different way',
    'I knew that crooked ladder. My brother and I had drawn it a hundred times.',
    'Let the last line be identical in both endings but mean something different.');

  // Preserve earlier draft keys. Reading references use the activity numbers in the library.
  const extend = (group, t, title, amount, refs, prompt, focus, plan, check, example, challenge, starter) => {
    const week = activities.length - 49;
    activities.push({group, t, title, goal:'Aim for '+amount+'.', refs, prompt, focus,
      week:week <= 40 ? week : null,
      plan:plan.split('|'), check:check.split('|'), example, challenge, starter});
  };

  extend("Stories with hidden clues", "New viewpoint", "The drawing that escaped", "130–180 words", [9],
    "Read A seat by the window. Tell Tuesday’s bus ride as the boy with the cardboard tube. Show what he thinks when the paper slips out and how his opinion of Finn changes. Finish at the next stop.",
    "Use “I” for the new boy. He can see Finn lift the bag, but he cannot read Finn’s thoughts.",
    "Choose a place to stand on the bus|Describe the moment the paper slips|Show how two people end up drawing",
    "Stay in the new boy’s voice|Keep two details from the story|Show a feeling through a movement|Finish with both pencils in use",
    "I tried to catch the dragon by its tail. The paper sailed straight under a schoolbag.",
    "Give Finn one line of speech after he moves his bag. Make it an invitation without using the word “sit”.");

  extend("Stories with hidden clues", "Detective story", "The case of the purple wheels", "140–190 words", [15],
    "Read Footprints in flour. Now write a different mystery. Two thin purple tracks cross the art room floor. A toy truck stands by the door, but its wheels are clean. Give your detective a second clue that points to the real cause. Let the reader see it before the answer.",
    "A good clue first looks ordinary. Later the reader realises why it mattered.",
    "Decide what made the tracks|Choose a reason to suspect the truck|Give the detective a way to check",
    "Explain both tracks|Show why the first guess fails|Plant a second clue early|Solve the mystery without magic",
    "Luca set the truck on the tracks. One wheel fitted perfectly. The other missed by the width of his thumb.",
    "Change one clue so that a different solution works. Rewrite the last two sentences to match.");

  extend("Stories with hidden clues", "Flashback", "The ribbon in my shoe", "150–200 words", [],
    "Start with a runner finding a short red ribbon inside one shoe just before a race. Go back to yesterday to explain how it got there. Return to the starting line and show how the ribbon changes what the runner does.",
    "Signal a jump in time with a clear phrase and a new paragraph. A sound can bring the reader back.",
    "Choose who put the ribbon there|Pick one moment from yesterday|Decide on an unexpected race-day action",
    "Start just before the race|Signal the move to yesterday|Bring the reader back clearly|Make the ribbon affect the ending",
    "The whistle brought me back to the track. I was still holding one shoe.",
    "Let the reader work out who left the ribbon without using that person’s name.");

  extend("Stories with hidden clues", "Fantasy rule", "The door that opens for a question", "150–210 words", [],
    "A door in the school library opens only when somebody asks a question they genuinely want answered. Write a story in which two questions fail and a third succeeds. What does your character discover on the other side?",
    "Show why each attempt fails through what the character already knows or cares about.",
    "Choose a reason to get through|Try two unhelpful questions|Find the question the character is afraid to ask",
    "Follow one magic rule|Punctuate each question|Make the third attempt different|Connect the discovery to the question",
    "“How many legs does a spider have?” I asked. The door stayed shut. Eight. I had counted them myself.",
    "Finish with the same door opening for someone else. Give that person a very different question.");

  extend("Stories with hidden clues", "Silent scene", "A place in the circle", "120–170 words", [],
    "A group is playing a clapping game. A newcomer watches, tries to join and misses a beat. Tell the story without dialogue. Make the reader notice the exact moment the group decides what to do.",
    "Use hands, eyes, space and rhythm to show how people feel. A tiny movement can do the work of a whole explanation.",
    "Describe the pattern|Show the missed beat|Choose one small gesture that changes the game",
    "Use no spoken words|Make the rhythm easy to imagine|Show two different reactions|End with a changed pattern",
    "Nine pairs of hands clapped. One pair hung in the air a moment longer.",
    "Remove every word that names a feeling. Read the scene aloud and check that the feelings still come through.");

  extend("Poetry and word play", "Companion poem", "When the book closes", "8–12 lines and a short note", [11],
    "Read The last light. Write a new poem that starts when the reader shuts the book. Move from the room to the street outside. Turn one ordinary object into something surprising, then explain your favourite comparison in one sentence.",
    "A comparison works when two things share a shape, colour, sound or movement. Rhyme is optional.",
    "List three objects in the room|Match one object to an unexpected image|Carry a colour or sound outdoors",
    "Begin as the book closes|Move from inside to outside|Give one object a surprising role|Explain what the two things share",
    "My bookmark pokes its striped tail out. / The story is asleep for now.",
    "Bring the first image back in the last line, but make it much larger.");

  extend("Poetry and word play", "Shape in words", "A staircase for a snail", "10–14 lines", [],
    "Write a poem about a snail climbing a garden step. Begin with short lines that grow longer as the snail climbs. At the top, use a line of just one word. Show what the snail sees from there.",
    "Line length controls the speed of a poem. Read each line with a little pause at the end.",
    "Imagine the step from below|Choose a word for the top|Pick one tiny thing that looks huge",
    "Lengthen the first few lines|Use a one-word turning point|Include a close-up detail|End with a view from above",
    "Up. / A little. / A little further. / One wet wrinkle at a time.",
    "Read the poem backwards, line by line. Change two lines to make the return journey work.");

  extend("Poetry and word play", "Riddle", "The object with two jobs", "6–10 lines", [],
    "Choose a zip, a peg or a rubber band. Write a riddle in the object’s voice. Give clues about its shape, the way it moves and two things people use it for. Put the answer on a separate line at the end.",
    "Begin with a clue that could fit several things. Save the strongest clue until the reader has had a chance to guess.",
    "Choose your object and its two jobs|List a sound and a movement|Order the clues from tricky to clear",
    "Speak as the object|Describe two real uses|Keep the name out of the clues|Make the last clue settle the answer",
    "I have two long rows of teeth. / I bite when you pull my nose.",
    "Write a new first clue that could fit all three objects without being misleading.");

  extend("Poetry and word play", "Wordplay story", "A very literal helper", "100–150 words", [],
    "A helper at the school concert takes every saying literally. When someone says “Keep an eye on the door”, the helper draws an eye on it. Invent two more misunderstandings. Let one of them help solve a problem.",
    "Give each saying its everyday meaning and a funny picture meaning. Let the action show the difference.",
    "Choose two familiar sayings|Picture what the helper would do|Turn one mistake into a useful surprise",
    "Include two new sayings|Make both meanings clear|Use speech marks correctly|Let a mistake help the concert",
    "“Give me a hand,” called the drummer. The helper reached for the scissors and a sheet of pink paper.",
    "Write a final instruction that the helper cannot possibly misunderstand, then see if you can find a loophole.");

  extend("Poetry and word play", "Short fiction", "The smallest lost property office", "exactly 80 words, leaving out the title", [],
    "A mouse runs a lost property office inside a matchbox. Write an 80-word story about a visitor who has lost something too big to fit. Include one line of speech and a solution that uses something tiny. Write only the story in the draft box.",
    "Give each sentence a job. Cut repeated details before removing a clue the reader needs.",
    "Pick the missing thing|Choose a tiny tool|Draft freely and then count the words",
    "Introduce the office quickly|Give the visitor one spoken line|Solve the problem with a tiny object|Use exactly 80 words",
    "The elephant lowered one ear to the counter. “Could you speak up?” whispered the mouse.",
    "Keep the word count at 80 while replacing two ordinary verbs with more exact ones.");

  extend("Science and the outdoors", "Field journal", "Two visits to the same bend", "two entries of 60–85 words each", [3],
    "Read How a Billabong Changes. Imagine you watch the same spot from a lookout in a wet month and a dry month. Write two dated field notes. Use the same leaning tree to show how the water level has changed. Add one question for your next visit.",
    "Record what you see or hear first. Use “perhaps” or “might” when you offer a reason you cannot check.",
    "Choose two dates in different months|Picture the tree beside the water|List one change in the plants or animals",
    "Give each visit a date|Return to the leaning tree|Describe a change in water level|Leave a question you could investigate",
    "In March the lowest branch dipped into the water. Today a patch of cracked mud lies beneath it.",
    "Replace the words “wet” and “dry” with details that let a reader work out which month was wetter.");

  extend("Science and the outdoors", "Experiment report", "Nell’s surprising numbers", "110–160 words", [10],
    "Write a science display for Year 3 about Two trays of seedlings. Say what Nell changed, what she kept the same and what she measured. Use the two results to calculate the difference. Explain why she plans another test.",
    "Use “lost” carefully. The numbers show how much mass each tray lost, not how much each tray weighed at the end.",
    "Name the tray with the leaves|Find two things kept equal|Subtract the smaller loss from the larger one",
    "Match the numbers to the trays|Give the difference in grams|Describe a fair comparison|Explain why the positions might matter",
    "Nell gave both trays the same amount of water. Only one tray got a blanket of dry leaves.",
    "A visitor says, “Leaves stop all water loss.” Answer in two sentences using one number from the test.");

  extend("Science and the outdoors", "Troubleshooting guide", "Why did the bridge test go wrong?", "100–150 words", [13],
    "Read A bridge of paper. A class put the books farther apart for the folded sheet, used heavier counters the second time and stopped when the first crease appeared. Write a repair guide with three headings. Explain how to fix each error and why the fix matters.",
    "Pair each instruction with a reason. Keep the stopping rule the same so the two results can be compared.",
    "Find the correct gap|Check what goes on the paper|Find the exact stopping point",
    "Use one heading per error|Repair all three changes|Choose clear action verbs|Explain what each repair makes fair",
    "Check the gap. A longer gap gives the second bridge a harder job before you add a single counter.",
    "Add a one-sentence warning about what to do if a book slides during the test.");

  extend("Science and the outdoors", "Cause and effect", "Why the sticks stayed", "130–180 words", [16],
    "Read When the creek rose. Explain the two bends to a class that missed the trip. Follow the water as it reaches each bend. Use the bare roots, the trapped mud and the young plants as evidence. End with a question about the next big rain.",
    "Use “because” to give a reason and “so” to show a result. Explain what happened at this creek without promising the same result everywhere.",
    "Sketch the two bends in words|Trace where the soil went|Choose a detail to check next time",
    "Contrast both bends|Include three visible clues|Link slower water to trapped soil|Ask a question about a later visit",
    "The little plants were still standing. The clue to their survival lay in the mud caught behind the branches.",
    "Retell the journey in four sentences from the point of view of a leaf floating downstream.");

  extend("Science and the outdoors", "Science interview", "The robot that never got built", "five question-and-answer pairs, about 130–180 words", [2],
    "Read The Science Fair Choice. Interview Mina for the school podcast. Ask about the robot, the rules, the ice test and how she judged her work. Make your fifth question follow up something she has just said. Do not invent a winning material or a prize.",
    "Use questions that invite an explanation. A follow-up picks up a detail in the last answer.",
    "List three facts you know|Choose one thing Mina could explain|Listen for a word to use in a follow-up",
    "Label both speakers|Ask five different questions|Keep the result within the facts|Use a follow-up that fits the previous reply",
    "HOST — What did you want people to notice at first? / MINA — The robot. I hadn’t thought much about what they might ask me.",
    "Replace a question that could get a one-word answer with one beginning “How” or “Why”.");

  extend("News and community", "Photo captions", "A forest in three frames", "three captions of 30–45 words each", [1],
    "Read A Tiny Forest in the City. Imagine three photographs taken from the same spot before planting, on planting day and two years later. Write a caption for each. Include one fact in each caption that a picture alone might not tell us.",
    "Give the reader something to look at, then explain why it matters. Keep the time of each photo clear.",
    "Choose a feature visible in each frame|Find a fact to add to each image|Decide how to show the change over time",
    "Write three time labels|Describe a visible detail each time|Add information from the reading|Keep the last trees young",
    "Before planting — The dry grass beside the community centre hides a surprise. This is the patch volunteers have chosen for a tiny forest.",
    "Write a single exhibition title of six words or fewer that ties all three pictures together.");

  extend("News and community", "School news", "The wall that could travel", "130–180 words", [7],
    "Report the opening of the new display in Saving the School Mural. Lead with what pupils can do now. Explain the problem with the wall, how the photographs helped and why the panels matter to future classes. Use only information the passage supports.",
    "News readers need the biggest change first. Follow it with the steps that made it possible.",
    "Choose a short headline|Explain the repair problem|Trace the pictures from wall to panels",
    "Lead with the new display|Credit the people involved accurately|Explain why the panels can change|Avoid made-up quotes and dates",
    "A school mural once painted on a brick wall can now grow one panel at a time.",
    "Write a second headline for former pupils who helped paint the original wall. Give them a different reason to read.");

  extend("News and community", "Public information", "The noticeboard that speaks", "90–130 words", [6],
    "Read The Community Noticeboard. The council wants a spoken guide for visitors who cannot scan a QR code. For this task, a printed list is now at the library desk and staff can read it aloud. Tell visitors what the board does and give two ways to get information without a phone.",
    "Write for the ear. A listener cannot point at a coloured section or reread a long sentence.",
    "Choose a friendly opening|Explain where to find the list|Offer a way to hear the information",
    "Name the board’s purpose|Give the library location|Explain both phone-free choices|Use short sentences that sound natural",
    "Looking for something free to do this month? Start at the noticeboard in the shopping area.",
    "Cut your guide to a 25-word announcement. Keep the place and one way to get help.");

  extend("News and community", "Fact check", "Was the hall really empty?", "100–140 words", [],
    "A school newsletter says, “Nobody came to games night.” At 5 pm a photograph showed an empty hall. Doors opened at 5.15 pm. By 6 pm, 32 children and 14 adults had signed in. Write a correction with a fair headline. Explain what the picture shows and what it cannot show.",
    "Check when the evidence was collected. A true photo can give a false impression if the time is missing.",
    "Put the three times in order|Work out the number who signed in|Choose a headline the records support",
    "Include all three times|Give the correct sign-in total|Explain the empty photograph|Avoid claiming everyone stayed",
    "Fifteen minutes before the doors opened, the camera caught an empty hall.",
    "Write a caption of no more than 15 words that would stop the same photograph misleading another reader.");

  extend("News and community", "Event instructions", "No book to bring? Come anyway!", "100–150 words", [8],
    "Read The Library Swap. Write a welcome card for a child who has no spare book. At this swap every visitor gets one choice ticket and can exchange it for one book at the exit. Explain how to join, where to look and how to leave with a book.",
    "Speak directly to “you”. Put the answer to a worried visitor’s biggest question first.",
    "Reassure the visitor|Explain how to browse by interest|Describe the ticket exchange",
    "Make donations optional|Give the steps in order|Explain how books are sorted|Say what happens at the exit",
    "You can arrive with empty hands. Every reader gets a choice ticket, even if they have no book to swap.",
    "Write a matching sign for donors. Explain in 25 words why an expensive book does not earn extra choices.");

  extend("Opinions and fair decisions", "Council reply", "A longer lunch by mistake?", "130–180 words", [12],
    "Read Should we move the bell? Reply to Priya as a school councillor. Use her queue figures to explain the size of the problem. Point out what happens to the length of lunch if it begins five minutes earlier and ends five minutes later. Offer a fair two-day trial.",
    "Check a suggestion by drawing a timeline. Moving both ends of a break can change its length.",
    "Find how many left without borrowing|Check both ends of the break|Choose what to count on two Thursdays",
    "Use the queue figures accurately|Explain the change in minutes|Respect the teachers’ concern|Give a way to judge the trial",
    "Dear Priya, your count tells us something important. Most of the children waiting that day went away without a book.",
    "Keep lunch exactly the same length. Write two sentences explaining a plan that could still give pupils more borrowing time.");

  extend("Opinions and fair decisions", "Rebuttal", "Three voices, three minutes", "110–160 words", [4],
    "Read The Debate Team. A teammate says, “Our best speaker should get the whole three minutes.” Write Noah’s reply. Admit one advantage of this plan, explain a drawback and divide the three minutes among the three speakers. Give each a job.",
    "A rebuttal answers an idea. Show that you understand the idea before giving a reason to change it.",
    "Name a benefit of one speaker|Choose a job for each teammate|Check that the times add to three minutes",
    "Reply calmly as Noah|Recognise a fair point|Use something Noah learnt|Give three jobs and a total of three minutes",
    "One speaker might find it easier to keep the ideas in order. But who will be listening for a point we need to answer?",
    "Imagine the team gets only two minutes. Keep all three voices and explain what you would cut.");

  extend("Opinions and fair decisions", "Persuasive comparison", "Shade now and shade later", "140–190 words", [5, 1],
    "Read A Cooler Playground and A Tiny Forest in the City. The school can move two benches under an existing shelter now and plant young trees next term. Write to the principal. Explain why both actions could help, using one detail from each reading. Say what to check next summer.",
    "Use the tiny forest as an example of what could happen. The two places may grow differently.",
    "Find a reason for shade now|Choose a forest detail about time|Plan a check in the playground",
    "Make a clear request|Use evidence from both texts|Separate quick and slow changes|Suggest a comparison at the same time of day",
    "The trees in the tiny forest were still young after two years. Our benches could be in the shade by tomorrow.",
    "A classmate says the forest proves the playground will be cool in exactly two years. Write a kind, careful reply.");

  extend("Opinions and fair decisions", "Ethical choice", "Who owns the winning joke?", "130–180 words", [],
    "Mae dreamed up a joke. Arun changed its last line. Jo performed it and won a single book voucher. The rules say, “The winning act gets one voucher.” Write to the organisers. Recognise what each child did, suggest a fair use for the voucher and improve the rule for next year.",
    "Fairness can mean sharing a reward or recognising different kinds of work. Explain the reason behind your choice.",
    "List the three contributions|Choose one use for the voucher|Draft a rule for the next contest",
    "Give all three children credit|Use only one voucher|Answer one possible objection|Write a clear future rule",
    "The audience heard Jo’s voice, but three people helped to make the laugh happen.",
    "Write the strongest objection to your own plan from one child’s point of view. Change one detail to address it.");

  extend("Opinions and fair decisions", "Review", "The game with the long wait", "120–170 words", [],
    "Review a made-up board game called Island Dash. Four people play. A round lasts 20 minutes. Players build a path together, but only one may move a piece each turn. In a trial, one player waited six minutes for a turn. Recommend it for one group and explain who might prefer another game.",
    "Connect an opinion to a feature. Explain why the same feature might please one player and annoy another.",
    "Choose a type of player|Find one strength and one drawback|Decide whether to recommend the game",
    "Use facts from the trial|Explain the teamwork|Avoid saying every player waits six minutes|Name a suitable audience",
    "If you enjoy planning your friends’ next moves together, the time between turns might be the best part.",
    "Suggest a rule that reduces waiting without losing teamwork. Explain how you would test it.");

  extend("Time, place and memory", "Postcard and message", "The lighthouse replies", "two messages of 55–80 words each", [14],
    "Read The stamp on the envelope. Imagine Lin replying to Grandad in 1972 and to Mika today. Write a postcard and a short digital message. In both, ask about the same detail of the lamp. In the modern reply, answer Mika’s request for the drawing.",
    "Think about what each person knows at the time. A postcard can carry a sketch, while a message can carry a photo.",
    "Choose one detail to ask about|Plan how Lin replies in 1972|Decide how Lin can share the drawing today",
    "Label the two times|Keep both replies in Lin’s voice|Ask about the lamp twice|Respond to Mika’s request",
    "Dear Grandad, I turned your postcard over before I even read it. Is that little line a crack in the glass or a slip of your pencil?",
    "Reuse a phrase from the postcard in the modern message. Let it show how much time has passed.");

  extend("Time, place and memory", "Museum label", "The boot with a paper sole", "90–130 words", [],
    "A museum has a small boot with a piece of folded newspaper tucked inside the sole. The paper is dated 1948. A note says “Found in the old station cupboard.” Write a label that describes the boot, suggests two reasons for the paper and explains why the boot’s exact age is a mystery.",
    "Separate things a visitor can see from ideas about the past. Use “may” or “perhaps” for a guess.",
    "Record two facts|Imagine two uses for folded paper|Decide what the date can tell you",
    "Mention the cupboard|Give the year accurately|Offer two different possibilities|Avoid dating the boot from the paper alone",
    "We can put a date on the news. The boot itself is keeping its birthday a secret.",
    "Write one question for the person who found the boot. Explain how the answer might help.");

  extend("Time, place and memory", "Route description", "The path that runs backwards", "100–150 words", [],
    "A walking trail goes east from the station to a fountain, north from the fountain to a bakery and west from the bakery to a garden. Write a guide from the garden back to the station. Include a smell or sound at two stops and a final check that the walker has arrived.",
    "Reverse both the order of the places and the direction of each journey. Draw a small map first if it helps.",
    "Start at the garden|Reverse each direction|Read your route as a walker",
    "Visit the bakery before the fountain|Give all three compass directions|Use two sensory landmarks|Finish at the station",
    "Leave the garden heading east. Before long you may smell warm bread.",
    "Add a warning for a traveller who turns north at the bakery. Explain where the fountain really lies.");

  extend("Time, place and memory", "Memory writing", "The place marked with a pencil line", "150–200 words", [],
    "A family is leaving a home. Someone finds a row of pencil marks on a doorframe. Write a real or invented memory about one mark. Begin on moving day, step back to the day the mark was made and return to the empty room.",
    "Choose one small detail to carry a big feeling. Give the reader a reason to remember that particular line.",
    "Choose whose mark it is|Describe what happened that day|Decide what to take away from the room",
    "Anchor the opening in moving day|Use a clear time change|Include a sound or touch|Return to the mark at the end",
    "The tallest line belonged to my brother. The shortest one had two long ears drawn above it.",
    "Write a new ending that keeps the memory without taking a photograph or removing the doorframe.");

  extend("Time, place and memory", "Oral history", "The day the clock stopped", "130–180 words", [],
    "Ari remembers the town clock stopping just before the parade. Kim remembers hearing it strike while the band played. A repair note says “Hands stuck at ten. Bell still working.” Write a short history for the town website that shows how both memories could be true.",
    "Name the person behind each memory. Use the repair note to explain how what someone saw could differ from what someone heard.",
    "Separate the two memories|Find the two clock parts|Explain how the parts could behave differently",
    "Give both accounts fairly|Use the repair note accurately|Connect sight and sound|Avoid inventing the time of the parade",
    "Ari looked up at the hands. Kim, in the middle of the crowd, was listening.",
    "Write two questions you would ask the repairer to find out how long the clock looked frozen.");

  extend("Scripts and performance", "Sound drama", "The last parcel on the train", "a script of 140–190 words", [],
    "Two travellers hear a ticking sound inside an unclaimed parcel on a toy train at a model railway show. It turns out to be a harmless wind-up toy. Write a radio play with two speakers and three sound clues. Let listeners guess the toy before either character names it.",
    "A listener cannot see a clue. Put sounds in square brackets and let the characters react to them.",
    "Choose a toy with a recognisable sound|Build a pattern of three clues|Plan a funny discovery",
    "Label each speaker|Give three playable sound cues|Keep the toy secret until late|Make the ending clear by ear",
    "[The train rattles to a stop. The ticking continues.] / ZED — That isn’t coming from the wheels.",
    "Remove the line that names the toy. Add one sound that makes its identity clear.");

  extend("Scripts and performance", "Stage scene", "The truth behind the washing basket", "120–170 words", [15],
    "Turn the last part of Footprints in flour into a scene for Noor and the child behind the basket. Begin just before the giggle. Let the audience spot the trainers before Noor does. End with both characters doing something about the mess.",
    "Stage directions tell actors what to do. Use short, visible actions to give the audience a head start.",
    "Place the chair and basket|Choose when the shoes appear|Plan a shared final action",
    "Keep the four ridges|Show the audience a clue first|Use speech and stage directions|Finish with an action",
    "[Two small shoes slide out. Noor is still studying the sleeping cat.] / NOOR — Not a speck of flour.",
    "Give the child just three spoken words in the whole scene. Use movement to do the rest.");

  extend("Scripts and performance", "Sports commentary", "The pass nobody noticed", "90–130 words", [],
    "With 30 seconds left, the Reds and Blues are level. Red player Sam wins the ball, passes backwards to Lee, then runs into space. Lee sends the ball back. Sam scores just before the whistle. Write live commentary that helps a listener understand why the backwards pass mattered.",
    "Use present tense to make action feel immediate. Slow down for the key move, then speed up at the finish.",
    "Mark the passes in order|Decide when to explain the space|Choose a short final line",
    "Keep the score level at first|Name the player with the ball|Explain Lee’s part|End just after the whistle",
    "Backwards? Yes, Sam sends it back to Lee. Now watch the gap opening ahead of Sam.",
    "Give Lee credit in a ten-word headline without suggesting that Lee scored.");

  extend("Scripts and performance", "Monologue", "The understudy’s pocket", "100–140 words", [],
    "The main actor has lost their voice. As the understudy, you know all the lines but have never worn the costume. A note in its pocket says, “Leave the last word for me.” Speak your thoughts aloud as you decide what the note means and what you will do.",
    "A monologue lets one character speak their thoughts. Use a pause or a change of mind so we can hear the decision happen.",
    "Find the note|Try two possible meanings|Choose what happens when the curtain rises",
    "Use one speaker|Explain the problem quickly|Consider two meanings|Finish with a decision the audience can see",
    "I know every word. Even the last one. Especially the last one. [Unfolds the note again.]",
    "Use the word “ready” twice. Make it sound doubtful the first time and confident the second time.");

  extend("Scripts and performance", "Comedy sketch", "The wrong weather report", "120–180 words", [],
    "A presenter reads yesterday’s sunny forecast while a reporter at the oval is standing in rain. Write a comedy sketch in which the reporter tries three increasingly obvious hints before the presenter checks the date. Finish with a useful update for the audience.",
    "Comedy often grows through repetition. Make each hint stronger and let the last one change the scene.",
    "Pick a tiny hint|Choose a louder hint and a final surprise|Plan the corrected update",
    "Give each speaker a different voice|Build three hints in order|Reveal the date mistake|Finish with a clear report",
    "PRESENTER — A perfect day for a picnic! / REPORTER — Yes. My sandwiches have just learnt to swim.",
    "Let the audience spot the wrong date at the very start. Keep the presenter unaware until the final hint.");

  extend("Reading and reasoning", "Character comparison", "Two quiet changes of mind", "150–200 words", [9, 16],
    "Compare Finn in A seat by the window with the narrator in When the creek rose. What does each think at first? What changes their mind? Write a paragraph about the change in each story and a final sentence comparing the endings.",
    "Use a character’s action as evidence. Explain what you think the action means instead of just listing it.",
    "Find the first action in each story|Mark the surprise in each one|Compare what each child does at the end",
    "Use both titles or clear short names|Give an early and a late detail for each|Explain why each change happens|Finish with a comparison",
    "Finn never announces that he wants company. His schoolbag does the talking for him.",
    "Decide which change is easier for a reader to miss. Support your answer with a short quotation.");

  extend("Reading and reasoning", "Evidence check", "Did everyone get the news?", "110–150 words", [6],
    "Read The Community Noticeboard. A headline says, “Now everyone knows about every event!” Write to the editor. Explain what the follow-up survey really showed, why some residents might need another option and what question you would ask next.",
    "Words such as “more”, “some” and “every” change the size of a claim. Choose the word the evidence supports.",
    "Underline the two sweeping words|Find what the survey actually says|Write a question that allows a negative answer",
    "Explain why the headline goes too far|Keep the survey result accurate|Mention a printed option|Ask a fair follow-up question",
    "“More residents” is good news. It still leaves room for someone who missed the swimming day.",
    "Replace the headline with one of eight words or fewer that celebrates the result accurately.");

  extend("Reading and reasoning", "Missing information", "The hat that did not add up", "120–160 words", [],
    "On Monday the lost property box held 11 hats. During the week, 7 more arrived and 9 were collected. On Friday the monitor counted 8 hats. Write a message to the teacher explaining the expected count, the difference and two possible explanations. Suggest what to check first.",
    "Put the numbers in time order. A difference is a reason to check the records before blaming anyone.",
    "Work out how many hats were available|Take away the collections|Think of two ways a count can go wrong",
    "Give the expected total|Compare it with Friday’s count|Offer two possibilities without blame|Suggest a useful first check",
    "I checked the arrivals first. Seven extra hats took Monday’s eleven up to eighteen.",
    "Write a question for the monitor that helps check the count without sounding accusing.");

  extend("Reading and reasoning", "Paired reading", "A fair turn for every reader", "150–200 words", [8, 12],
    "Compare The Library Swap with Should we move the bell? One child has no spare book. Another has waited in a queue and must leave. Explain the different problems and suggest a lunchtime swap that could help both children. Give a way to see if your plan works.",
    "Use one idea from each text. Explain how the ideas fit together in a new plan.",
    "Identify what stops each child|Choose one useful detail from each text|Decide what a volunteer could count",
    "Explain both problems|Use the donated collection|Address the time available|Give a way to check the result",
    "A pile of donated books solves one problem. It cannot help a child who is still in line when the bell rings.",
    "The library can spare only one adult. Revise one part of your plan so pupils can help with it.");

  extend("Reading and reasoning", "Reasoned prediction", "Will a new layer help?", "150–200 words", [10, 16],
    "In Two trays of seedlings, dry leaves covered soil. In When the creek rose, branches protected a bank. A gardener asks, “Will a layer of leaves stop soil washing out of my sloping garden?” Write a careful reply. Explain what each text shows and propose a small model test with two trays.",
    "Slowing water loss and slowing moving water are different problems. Choose details that help you explain the difference.",
    "Find what Nell measured|Find what the class saw at the creek|Change just one thing in two model gardens",
    "Distinguish the two results|Avoid a promise about the garden|Keep the slopes and water equal|Say how to compare washed-away soil",
    "Nell’s scales tell us about a change in mass. They cannot tell us how much soil would move downhill in a shower.",
    "Explain how using twice as much water on one tray might spoil your comparison.");

  extend("Editing workshops", "Speech punctuation", "A clue in the costume room", "a corrected scene and two more lines of dialogue", [],
    "Edit the passage so that readers can follow Ben and Pia. Add capitals, speech marks and punctuation. Begin a new line when the speaker changes. Keep the actions outside the speech marks. Add two spoken lines that explain the feathers.",
    "Read the words aloud. Mark what the characters actually say before adding punctuation around their speech.",
    "Circle the words spoken by Ben|Find where Pia takes over|Choose a reason for the feathers",
    "Punctuate the question|Separate speech from action|Start a new line for a new speaker|Explain the feathers in two extra lines",
    "“Where did the red cape go?” asked Ben. He bent down to look under the chair.",
    "Replace one use of “said” or “asked” with an action that makes the speaker clear.",
    "where did the red cape go asked ben he bent down to look under the chair i put it beside the crown said pia she opened the costume box then why are there feathers everywhere ben whispered");

  extend("Editing workshops", "Clear references", "Whose kite was it?", "70–110 words including a short editing note", [],
    "Repair the confusing account using the facts below. Make every “she”, “her” and “it” easy to follow. Keep the events in the past. Add a sentence explaining why you repeated a name in one place.",
    "After writing a pronoun, ask which person or thing it could mean. If two answers fit, use a name or a noun.",
    "Match each job to a person|Name the damaged part|Read each pronoun as if you were a new reader",
    "Give the kite to the right owner|Identify who spotted the tear|Separate the repair from the launch|Explain one naming choice",
    "Zara passed her kite to Liv. Liv spotted a tear in the tail, so Zara fetched the tape.",
    "Join two short sentences with “while” or “because” without making the people hard to follow.",
    "Zara gave Liv her kite while she checked it. She saw a tear in it and she went to find the tape. She held it still while she fixed it. Then she ran with it and she cheered.\n\nFacts to check — Zara owned the kite. Liv spotted a tear in the tail. Zara fetched the tape and repaired the tail while Liv held the kite. Zara launched it and Liv cheered.");

  extend("Editing workshops", "Paragraph order", "A pancake with no ending", "80–120 words in two paragraphs", [],
    "Put the kitchen story into time order. Begin a fresh paragraph when the problem appears. Remove one detail that belongs in a different story. Add a final sentence showing how the two cooks reacted to their surprising pancake.",
    "A paragraph can begin when a plan goes wrong. Let the reader understand the plan before you reveal the problem.",
    "Find the first job|Locate the surprise|Choose one detail to leave out",
    "Explain the plan before the surprise|Use two paragraphs|Keep the reason the ears joined|Add a reaction that fits",
    "Dad and I drew a rabbit on the paper beside the bowl. Two round eyes, two long ears and one very small nose.",
    "Replace “then” with two different ways to show that time has passed.",
    "When Dad flipped the pancake, it looked like a whale. Our neighbour has a yellow bicycle. First we drew a rabbit on paper. We mixed the batter and Dad poured a round face into the pan. He added two long ears. The batter spread until both ears joined into one wide tail. We had promised my sister a rabbit for breakfast.");

  extend("Editing workshops", "Word choice", "A much better goal", "80–120 words", [],
    "Revise the sports report. Replace vague words such as “nice”, “good” and “thing” with exact nouns and verbs. Use the match notes below, keep the score accurate and end with a short sentence. Add a headline.",
    "Select a verb that shows how something moved. Facts about speed and direction can make a report exciting without extra praise.",
    "Mark the vague words|Match each action to the notes|Choose the moment for a short sentence",
    "Name the scorer and team|Describe the ball’s path|Give the correct final score|Avoid adding unsupported details",
    "Asha tapped the ball past the goalkeeper’s left foot. It rolled towards the far post.",
    "Read the report without its headline. Write another headline that adds a useful clue without giving away the result.",
    "The game was good. At the end Asha did a really nice thing with the ball. It went over there and everyone went very loud. There was a lot of noise. It was a great way to end the game.\n\nMatch notes — The Owls and the Jets were level at one goal each. In the last minute Asha of the Owls tapped the ball past the goalkeeper’s left foot. It rolled towards the far post and crossed the line. The crowd cheered. The whistle went with the Owls ahead 2–1.");

  extend("Editing workshops", "Tone and detail", "A note that earns a reply", "80–120 words", [],
    "Rewrite the complaint as a polite email to the organiser of an imaginary craft club. Keep the useful facts, remove the guesses and ask for a practical solution before the next session. Add a subject line and sign with a made-up name.",
    "A precise request gives the reader something to answer. A complaint can sound firm and still be respectful.",
    "Find the date and the missing item|Separate what happened from a guess|Decide what the organiser could do",
    "Include both Thursdays and the time|Explain the problem with the kit|Avoid blaming the organiser|Ask for a clear next step",
    "Could you please let me know whether I can collect the missing wheel before we meet again?",
    "Turn the email into a 20-word reminder. Keep enough detail for the organiser to recognise your kit.",
    "You never check anything! At craft club on Thursday 3 April at 4 pm my model car kit had three wheels instead of four. You probably lost the other one. I could not finish my car. Our next club meeting is Thursday 10 April at 4 pm. Give me everything again!");

  extend("Independent projects", "Illustrated guide", "A pocket guide to a growing forest", "160–210 words across four panels", [1, 10],
    "Make a four-panel guide for younger pupils. Use A Tiny Forest in the City to show how the block changed and Two trays of seedlings to explain why a ground cover is worth testing. Include a caption for each picture you would draw. Finish with a question for a young visitor.",
    "Give each panel one job. A caption can direct the reader to a detail in a drawing you describe in words.",
    "Choose two panels for the change over time|Use the other two for the test and result|Decide what a visitor should look for",
    "Write four short headings and captions|Use evidence from both readings|Keep leaves and forest mulch distinct|End with a question a visitor could answer",
    "Panel 1 — Before the planting. Look closely at the dry grass. Can you find a single patch of shade from a tree?",
    "Describe one picture for a listener who cannot see it. Include the position of two objects.");

  extend("Independent projects", "Adventure", "The island in the school hall", "180–240 words", [],
    "After a night of rain, a tiny island appears in a puddle in the school hall. Every time somebody speaks, the island shrinks. Write an adventure in which two children must work together without speaking to help someone on the island. Use one school object in an unusual way.",
    "Show the rule through an early mistake. Give both children a different job in the rescue.",
    "Choose the first words that cause trouble|Invent a silent signal|Find a new use for an ordinary object",
    "Reveal the rule in action|Show both children helping|Keep the size of the objects believable|Let the first mistake help solve the problem",
    "“Look!” I called. A strip of beach as long as my little finger vanished beneath the water.",
    "Write a final sentence that hints at a second island without using “island”, “puddle” or “water”.");

  extend("Independent projects", "Design proposal", "A travelling puzzle club", "150–200 words", [],
    "Your class has $40 for a puzzle club that visits three classrooms. A puzzle costs $6, a storage box costs $5 and a pack of scorecards costs $3. Buy at least four puzzles, one box and one pack. Write a plan showing the total, the money left and how each class gets a turn over three days. Explain what to do if a piece goes missing.",
    "Choose what to buy before you explain the cost. A timetable should work with the number of boxes you actually have.",
    "Try two shopping lists|Give each room a day|Choose a way to check the pieces",
    "Show quantities and prices|Stay within $40 and include every required item|Give three rooms a turn|Plan for a missing piece",
    "One box can visit all three rooms if it travels at the end of each day. A list inside the lid will travel with it.",
    "The budget drops to $35. Decide what you can still buy and explain what you would give up or keep.");

  extend("Independent projects", "Paired-text feature", "Two ways to save a picture", "170–220 words", [7, 14],
    "Write a magazine feature about Saving the School Mural and The stamp on the envelope. Explain how a photograph helps in each text and what a drawing can show that a photograph might miss. Recommend how to keep a record of a new class artwork for pupils ten years from now.",
    "Start with a question that both texts help answer. Use the final paragraph to apply what you learnt to your own class.",
    "Find how the mural was saved|Explain why Mika wants both pictures|Choose how to store and label your class record",
    "Use a detail from each text|Distinguish a drawing from a photograph|Avoid claiming the lamp has changed|Give a practical plan for future pupils",
    "A photograph helped a class put a wall back together in pictures. At the lighthouse, a photograph started a new question.",
    "Write a 30-word label for the back of your class picture. Include something a future pupil could never guess from looking at it.");

  extend("Independent projects", "Final portfolio", "The day the playground turned blue", "200–260 words in total", [],
    "At 8 am on Monday the playground looked blue. At 8.15 a caretaker lifted a blue sheet from the roof of the covered play area. By 8.20 the playground looked its usual colour. Nobody had painted it. Write a factual news brief, a witness’s diary entry and the opening of a fantasy story. Add one sentence explaining how you changed your words for different readers.",
    "Keep the observed events in order. Save guesses for the diary and magic for the story.",
    "List the three times|Choose a feeling for the witness|Imagine a magical explanation",
    "Keep the facts straight in the news|Give the diary a personal voice|Start a fantasy with a new possibility|Explain one language choice",
    "News — By 8.20 am the blue colour was gone. Diary — Even my white shoelaces looked blue. Fantasy — The sky had dropped its blanket again.",
    "Use the same four words at the start of all three pieces. Change what follows so each opening still sounds different.");
})();
