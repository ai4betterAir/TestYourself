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
})();

// Resolve a numbered link only after the full course and the older writing tasks load.
// The next course render (english-six-question.js) displays the selected activity.
if (isYear4Writing()) {
  const activity = Number(params.get('activity'));
  if (Number.isInteger(activity) && activity > 0 && activity <= currentLessons().length) {
    lesson = activity - 1;
  }
}
