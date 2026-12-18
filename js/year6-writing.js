// Five connected lessons per text, then four independent term assessments.
(() => {
  const groups = ['Voice and inference','Poetry and form','Claims and evidence','Explanations',
    'History and viewpoint','Persuasion','Drama and performance','Inquiry and publication','Term assessments'];
  const rows = [];
  const add = (t,title,amount,prompt,plan,check,example,challenge) => {
    const block = Math.floor(rows.length / 5);
    rows.push({t,title,group:groups[block],source:block < 8 ? block : null,goal:'Aim for '+amount+'.',
      prompt,plan:plan.split('|'),check:check.split('|'),example,challenge});
  };

  add('Inference','What happened to the house?','100–140 words',
    'Explain what probably happened before the story began. Use two clues and explain why the author might leave the event unnamed.',
    'Name the likely event|Pair each clue with an inference|Explain what the reader must do',
    'Give a clear inference|Use two short quotations|Explain each clue|Distinguish probable from certain',
    'The chairs all point the same way, as if one force has swept them across the garden.',
    'Test another explanation against the same two details. Where does it fall short?');
  add('Character study','The answers Dad keeps back','130–180 words',
    'Does Dad avoid responsibility or give the narrator more control? Make the strongest case you can for one reading.',
    'Find an early reply|Compare the tape scene|Consider a different interpretation',
    'State your view|Use an action as evidence|Explain the tennis ball comparison|Answer a rival reading',
    'At first, the returned questions sound like a nuisance. Later, the tape makes them look like an invitation.',
    'Explain why the author gives us no direct access to Dad’s thoughts.');
  add('Narrative','Six weeks above the bakery','180–240 words',
    'Write a missing scene from the narrator’s stay above the bakery. Let an ordinary smell or sound trigger a memory, then return to the room.',
    'Choose a present detail|Build a brief flashback|Return through the same sense',
    'Keep first person|Signal the time change|Use a precise sensory verb|Keep events consistent with the story',
    'The baker dropped a tray downstairs. For one second I was back at our gate.',
    'Use past perfect to enter the memory and simple past to return.');
  add('Dialogue','Behind the door','150–200 words',
    'Retell the painting scene from Mrs Tran’s viewpoint. Let her misunderstand the pause before she sees the birthday marks.',
    'List what she could see|Give her a mistaken idea|Choose the action that changes it',
    'Limit what she knows|Start new speakers on new lines|Punctuate speech|Show the change through action',
    '“Need a smaller brush?” I asked. The child did not look round.',
    'Write the pause without using “paused”, “waited” or “silent”.');
  add('Literary response','A line worth keeping','200–260 words',
    'Explain how the blue line changes from damage to a record of family life. Connect the title, the ruler and the final exchange.',
    'Trace the line at three moments|Decide what changes|Draft a claim and two linked paragraphs',
    'Make an interpretive claim|Embed short quotations|Analyse the ending|Link the final idea to the title',
    'The ruler could correct the line on the wall, but it could also erase part of the story.',
    'Record or deliver a one-minute defence of your interpretation. Answer one question without rereading your paragraph.');

  add('Close reading','What the ticket reveals','100–140 words',
    'Infer why the brother folds his ticket so carefully. Compare the old paper boats with the squares and explain the effect of repetition.',
    'Find the contrast|Choose a repeated word|Link the action to a feeling',
    'Identify the change|Quote briefly|Explain repetition|Avoid claiming to know his thoughts',
    '“Again, again” makes the neat folds feel less like play and more like a task he cannot stop.',
    'Offer a second possible reason for tearing the ticket.');
  add('Poetry','A sound left behind','12–18 lines',
    'Write a free-verse farewell in a different place. Let a sound carry on after somebody has gone. Perform it twice at different speeds.',
    'Collect three sounds|Choose one line to isolate|Decide which sound remains',
    'Use a specific place|Give one object a human action|Use purposeful line breaks|Read for pace',
    'The lift clears its throat. / Your floor lights up. / Mine goes dark.',
    'Explain how moving one line break changes the way a listener hears the poem.');
  add('Formal writing','Handover for the next shift','60–90 words',
    'Turn the station log into a handover. Separate completed checks from work still needing attention and request one follow-up.',
    'Identify unresolved work|Keep useful times and locations|Give the next shift an action',
    'Select relevant facts|Use neutral verbs|Distinguish checked from fixed|Avoid invented outcomes',
    'Platform four was checked at 06.20. Further reports should include the time.',
    'Cut ten words while preserving every instruction.');
  add('Comparison','One departure, two purposes','180–230 words',
    'Compare the announcement and the scratch in both texts. Explain why the writer of each version selects different details.',
    'Pair two details|Identify each audience|Organise by detail, not by text',
    'Refer to both texts in each paragraph|Compare vocabulary|Connect form to purpose|Use a contrast link',
    'The log treats the mark as a cleaning job, while the poet makes it part of a difficult goodbye.',
    'Identify one thing neither account establishes.');
  add('Speaking and listening','The unsaid speech','one minute and a short reflection',
    'Write what the speaker might have wanted to say. Read the original farewell to a partner, then deliver your version. Ask which feels more powerful and why.',
    'Choose what was left unsaid|Mark a pause|Prepare a listening question',
    'Stay in character|Use pitch and pace deliberately|Paraphrase the listener’s view|Explain one revision',
    'I had practised the first sentence all week. Now I want to say something else.',
    'Read the poem silently first, then explain which meaning you gained by hearing it aloud.');

  add('News editing','Repair the headline','90–130 words',
    'Replace the library headline with a fair one. Write a lead paragraph that reports the weekly totals without treating visits as readers.',
    'Add each week|Identify what was counted|Write headline and lead',
    'Check each total|Use “entries” accurately|Name the period|Avoid unsupported causes',
    'Lunch entries rose during the first week with new chairs, but the counter did not track reading.',
    'Include the percentage change and identify its starting value.');
  add('Data commentary','Friday in context','130–180 words',
    'Compare the whole-week change with the Friday change. Explain how selecting one day could influence a reader.',
    'Calculate Friday’s increase|Compare both weeks|Explain a possible influence',
    'Use both comparisons|Separate weather from proof|Use a qualifying verb|Check the units',
    'Friday tells a more dramatic story than the five days together.',
    'Recalculate both totals without Friday and explain why the change is still uncertain.');
  add('Interview','What would count as reading?','six questions and a short introduction',
    'Prepare an interview for the librarian. Include a follow-up to Lin’s account and ask how someone reading aloud to a sibling would be counted.',
    'Introduce the question|Move from method to examples|End with a proposed improvement',
    'Use open questions|Avoid leading language|Quote Lin accurately|Ask a clarifying follow-up',
    'When one visitor leaves and returns, how does your counter treat the second visit?',
    'Have a partner answer one question. Paraphrase the answer before asking a new question.');
  add('Visual communication','A chart for the council','one chart and 100–140 words',
    'Draw a paired column chart of daily lunch entries. Write a caption and a short explanation of what the chart cannot tell the council.',
    'Choose a scale from zero|Pair the days and add a key|Explain the biggest gap',
    'Label both axes|Use equal intervals|Include all ten counts|Name a limitation',
    'The widest gap occurs on Friday, the day the oval closed.',
    'Sketch how starting the vertical scale at 15 would alter the impression.');
  add('Recommendation','Chairs, books or more evidence?','200–260 words',
    'Write to the council recommending a decision before Wednesday. Weigh the deadline against the weaknesses of the data.',
    'State your recommendation|Weigh both pupil accounts|Suggest a realistic next step',
    'Use a formal opening|Cite the counts accurately|Address the strongest objection|End with a feasible request',
    'I recommend a small trial because the entrance count alone cannot tell us how many pupils read.',
    'State which new finding would change your recommendation.');

  add('Procedure','Instructions for a new puppeteer','110–150 words',
    'Write instructions for repeating the shadow test with the three marked distances. Explain how to keep it fair.',
    'List equipment|Fix the starting conditions|Describe measurement and recording',
    'Number the steps|Use exact units|Keep the screen fixed|Say what to record',
    'Measure from the light to the card, keeping the card upright at every mark.',
    'Add a troubleshooting note for a puppet tilted towards the screen.');
  add('Explanation','Why the moth grows','160–220 words',
    'Explain the changing shadow to Year 4. Include a labelled sketch on paper and a caption that adds information.',
    'Define the source and screen|Trace the two outer rays|Connect the drawing to two measurements',
    'Use present tense|Explain cause and effect|Label the rays|Choose words for younger readers',
    'Think of two straight paths that just brush the tips of the wings.',
    'Replace your comparison with a precise technical sentence for an older audience.');
  add('Sentence craft','Change the focus','three pairs of sentences and a comment',
    'Report three actions from the experiment in active voice. Transform each into passive voice without changing time or meaning. Explain which version suits a report.',
    'Identify doer and object|Move the object to the front|Check tense and emphasis',
    'Keep the same facts|Preserve tense|Use the correct participle|Explain the effect of one change',
    'The crew marked the floor. The floor was marked by the crew.',
    'Omit the agent in one passive sentence. Explain what information is lost.');
  add('Scientific argument','One change at a time','170–220 words',
    'A designer claims a broader lamp will always make a better shadow. Respond using the limits of the original test and outline a fair comparison.',
    'Define “better”|List what stayed fixed|Design a repeatable comparison',
    'Challenge the word “always”|Use one trial result|Name the variable to change|Give a measurable outcome',
    'We measured width, so we cannot yet say which lamp gives a sharper edge.',
    'Explain how repeating the trial could reveal measurement variation.');
  add('Oral explanation','A director’s briefing','90 seconds',
    'Recommend starting and ending marks for the moth. Use a diagram, explain your numbers and respond to a question about the unused mark.',
    'Restate the two size limits|Choose and justify positions|Rehearse the change',
    'Use two measurements|Identify the direction of movement|Pause at the diagram|Respond to a question',
    'Start at B. The shadow will fit, and there is space to move closer to the light.',
    'Describe another valid start if you can find one. Explain your choice.');

  add('Source analysis','What can a photograph prove?','120–160 words',
    'Distinguish what is visible in the catalogue description from what the caption claims. Identify a question the photograph cannot answer.',
    'List visible details|Underline an interpretation|Name missing evidence',
    'Use two details|Distinguish description and caption|Avoid naming the hand as fact|Ask a testable question',
    'The ribbon shows a ceremony. It cannot show every person who helped before that day.',
    'Write two alternative captions that use exactly the same facts but shift the emphasis.');
  add('Oral history','A careful follow-up','five questions plus a reflection',
    'Prepare a respectful follow-up interview with Ellis. Explore one clear memory and one uncertain detail. Role-play with a partner using only the source.',
    'Ask permission|Select a sensory detail|Check your understanding',
    'Invite rather than suggest answers|Allow uncertainty|Paraphrase before asking more|Separate memory from proof',
    'You remember the thread very clearly. What else, if anything, do you recall about the table?',
    'Explain why a leading question could change the record.');
  add('Synthesis','Forty words on the wall','a caption of up to 40 words and a 100-word note',
    'Write the museum caption. In a separate note, explain one fact you kept, one you left out and why.',
    'Select evidence from two sources|Qualify the uncertain detail|Count the caption words',
    'Keep within 40 words|Respect the builders|Acknowledge other work|Explain your selection',
    'A later interview recalls volunteers who sewed curtains beyond the camera’s view.',
    'Fit a third source into the caption without overstating what it proves.');
  add('Literature study','Place, voice and context','200–260 words',
    'With a teacher or library, choose a published work by a First Nations Australian author. Read a scene in context. Compare how this author and the interview writer reveal a connection to place. Name the author and work.',
    'Read the author’s own context notes|Choose a detail from each work|Compare how the voices differ',
    'Credit both works|Support each idea with evidence|Discuss a specific author’s choices|Avoid generalising about a whole culture',
    'The narrator returns to one sound from childhood. Ellis instead remembers a taste.',
    'Check whether the author’s own comments change your first interpretation. Explain the change.');
  add('Historical fiction','Before the shutter clicked','230–300 words',
    'Imagine an assistant standing beside the photographer in 1958. Write the minute before the picture was taken. Follow it with a note separating your inventions from the sources.',
    'Choose a restricted viewpoint|Work backwards from the recorded pose|Mark the invented details',
    'Keep the scene consistent|Use a vivid object|Control past tense|Label invention clearly',
    'The scissors caught the light. I stepped sideways, trying to keep my own shadow out of history.',
    'Make the hand at the edge matter without identifying its owner.');

  add('Rhetoric','Six minutes at the fence','140–180 words',
    'Analyse how the cycling club turns a measurement into a feeling. Explain how the letter might affect two different readers.',
    'Find the measurement|Identify the image|Compare two audiences',
    'Quote a key phrase|Describe its effect|Test the assumption about lateness|Consider another response',
    'An exact number lends authority to an imagined scene at the fence.',
    'Rewrite the same argument in strictly neutral language and compare its force.');
  add('Counterargument','The strongest opposing case','160–210 words',
    'Choose a side in the path debate. Present the other side so fairly that its writer would recognise it, then respond.',
    'Summarise the opposing goal|Concede a valid point|Defend your position',
    'Avoid mocking the other side|Use evidence from both letters|Link the reply to the objection|Use a concession such as “although”',
    'Although delay may add a cost, the estimate covers only one part of the work.',
    'Name one condition under which you would switch sides.');
  add('Situational writing','A notice for path users','100–140 words',
    'Imagine the council has approved a one-week trial starting Monday. Riders must walk bicycles for 60 metres at the bend. Feedback is due at the pool desk on Sunday. Write a clear public notice.',
    'Lead with the change|Explain the exact action|Invite useful feedback',
    'Include both dates by day|State where and how far|Use a courteous tone|Give the feedback location',
    'From Monday, please walk your bicycle through the marked bend beside the creek.',
    'Make a second version under 35 words for a sign at the bend.');
  add('Discussion','Chair the meeting','two minutes plus notes',
    'Introduce the disagreement, invite a partner’s view and summarise it fairly. Ask for evidence before proposing a compromise.',
    'Open neutrally|Plan one question for each side|Agree a measure of success',
    'Explain the problem|Wait and paraphrase|Ask for clarification|Give a testable proposal',
    'Have I understood you correctly that the bend, rather than the entire path, is your concern?',
    'Respond to a new objection without abandoning the shared goal.');
  add('Editorial','What should happen at the bend?','260–330 words',
    'Write an editorial for families. Justify a decision using travel times, nesting sites and costs. Anticipate one objection and identify one missing fact.',
    'Take a clear position|Build a paragraph for each priority|End with an accountable next step',
    'Integrate three details|Distinguish cost from saving|Address a counterclaim|Vary sentence length deliberately',
    'Saving six minutes matters. So does knowing what those minutes might cost.',
    'Cut the strongest emotional phrase. Decide whether the evidence can carry the argument.');

  add('Drama analysis','A joke with a job','140–190 words',
    'Explain why Asha puts the clipboard on her head. Offer two possible motives and use later events to decide which is stronger.',
    'Locate the unclear pronoun|Imagine two performances|Check each against the final scene',
    'Explain the misunderstanding|Support two readings|Refer to a stage direction|Justify a preference',
    'If Asha smiles, the gesture buys time. If she stares at Kit, it becomes a challenge.',
    'Perform both versions for someone who has not read your explanation.');
  add('Script','Two minutes earlier','one page of dialogue',
    'Write a scene just before the play begins. Give Kit and Asha different goals. Make a prop reveal something the characters avoid saying.',
    'Set a deadline|Choose the prop|End where the printed scene begins',
    'Use speaker labels|Write playable directions|Give each speaker a distinct voice|Keep the timing possible',
    '[Kit crosses out one name, then rubs the paper until it tears.]',
    'Remove the line that explains the most. Let the audience infer it from an action.');
  add('Narrative adaptation','Counting to three','200–260 words',
    'Retell Kit’s walk onto the stage in first person. Slow the interval between reaching the lamp and delivering the line.',
    'Anchor the viewpoint|Select three sensory details|Return to the exact stage cue',
    'Limit knowledge to Kit|Use precise verbs|Control the pace|Preserve the original dialogue',
    'On the first count I could hear a programme being folded somewhere in the dark.',
    'Write one version in seven sentences and another in three. Explain the difference in pace.');
  add('Review','Two ways to play Asha','190–250 words',
    'Imagine one production in which Asha is impatient and another in which she is frightened. Review how voice, timing and movement could support each version.',
    'Pick the same two lines|Plan contrasting directions|Judge which reading fits better',
    'Name both interpretations|Compare one gesture|Compare delivery|Explain the effect on an audience',
    'In the quieter version, the joke about the crown almost sounds like a request for help.',
    'Describe one detail that does not fit your preferred reading.');
  add('Comparative essay','Who leads when plans fail?','270–340 words',
    'Compare how responsibility changes hands in The stand-in and The blue line. Use a short quotation from each and explain how drama differs from first-person narration.',
    'Read both endings|Choose a point of comparison|Connect form to what the reader knows',
    'Present one central claim|Compare within paragraphs|Analyse both forms|Return to the question at the end',
    'Both adults and children can step back. On stage we see the pause, while in the story we hear what the pause means to one person.',
    'Add a counterexample that prevents your comparison becoming too simple.');

  add('Map reading','When zero is not a dash','100–150 words',
    'Write an accessible description of the midnight map for someone who cannot see it. Explain the key before interpreting the pattern.',
    'Orient the listener|Describe both banks|Explain missing data',
    'Name all six points|Distinguish zero from missing|Count bursts rather than frogs|Avoid unsupported causes',
    'On the north bank, only B was visited. Its zero means the team heard no bursts during that count.',
    'Read it aloud and ask a listener to reconstruct the map.');
  add('Correction','A headline under review','a headline and two sentences',
    'Follow the editor’s brief in The midnight map. Replace the first headline and use your two sentences to report a finding and explain the biggest uncertainty.',
    'Choose a short headline|State one verified number|Name a missing observation',
    'Use a phone-sized headline|Write exactly two body sentences|Report the correct unit|Explain a limitation',
    'Calls recorded south of the river',
    'Write a second headline in six words or fewer. Explain which is fairer.');
  add('Investigation plan','Three evenings, two recorders','180–240 words',
    'Write a plan for volunteers to compare the banks after the path reopens. Give a schedule, list controls and explain what one visit per site cannot establish.',
    'Pair the six sites|Set a common listening time|Plan a record of traffic and rain',
    'Use two sites per evening|Include all six points|Control time and duration|Acknowledge remaining uncertainty',
    'On the first evening, teams at B and E should start together and record passing traffic.',
    'Explain how a fourth evening could test one doubtful result.');
  add('Evidence briefing','What does silence mean?','two minutes and one visual',
    'Present a recommendation for the second survey. Use a map or chart and respond to a listener who says there are no frogs on the north bank.',
    'Choose a visual|Explain the strongest finding|Prepare for a difficult question',
    'Label missing values|Give a numerical comparison|Use appropriate volume and pauses|Answer with evidence',
    'Before we call a bank silent, we should check which parts of it we actually heard.',
    'Ask a partner to report your claim in their own words. Revise anything they misunderstood.');
  add('Final synthesis','The story behind a number','300–400 words',
    'Compare The midnight map with A library after lunch. Write a feature showing how counting decisions can change a headline. Propose one fairer measure for each case.',
    'Identify what was counted|Compare two misleading leaps|Finish with a rule for readers',
    'Use accurate numbers from both|Compare rather than list|Distinguish absence and uncertainty|Edit for a general audience',
    'A library door and a riverbank seem to have little in common until someone starts counting.',
    'Include a two-sentence correction box that could accompany either headline.');

  add('Term 1 assessment','An ordinary thing changes','220–300 words',
    'Write an original story in which an ordinary object means something different at the end. Read it aloud, then annotate one revision.',
    'Choose a recurring object|Plan the turning point|Echo the opening in the ending',
    'Establish viewpoint|Imply a feeling|Control dialogue or inner thought|Explain a revision',
    'On Monday the spare key was just another job on my list.',
    'Remove the sentence naming the main emotion. Check that two clues remain.');
  add('Term 2 assessment','Did the quiet room work?','200–280 words',
    'A club reports 12 finished puzzles before opening a quiet room and 18 afterwards. Attendance rose from 15 to 30. Each visitor could finish only one puzzle. Write a report judging the claim that visitors became more likely to finish.',
    'Compare totals|Calculate both completion rates|Suggest a fair follow-up',
    'Distinguish counts and rates|Show both fractions|Avoid a causal claim|Propose a better comparison',
    'The larger total answers a different question from the chance of finishing.',
    'Show how 80% could fall to 60% even while the number of successes rose.');
  add('Term 3 assessment','Keep the old sign?','240–320 words',
    'A faded market sign is hard to read. A new sign costs $240. Restoring the old one costs $360. Traders value its history and visitors need directions. Write a proposal for a committee with $400.',
    'Identify two needs|Compare costs|Defend a workable decision',
    'Respect both groups|Stay inside the budget|Address an objection|Give a practical recommendation',
    'A sign can welcome visitors only if they can read it.',
    'Deliver a one-minute argument for the option you rejected.');
  add('Term 4 assessment','A record for next year','300–400 words plus a short talk',
    'Choose two works you read this year, including a published work from outside this course. Compare how each writer makes a reader reconsider a first impression. Present one finding and answer a question.',
    'Name titles and authors|Pair two contrasting passages|Rehearse a concise conclusion',
    'Credit sources|Analyse specific language|Support a comparison across texts|Respond thoughtfully to a question',
    'Both openings invite a quick judgement, but only one narrator admits the mistake.',
    'Submit the first and final versions with a note justifying three substantial edits.');
  // Preserve earlier draft keys. Reading references use the activity numbers in the library.
  const extend = (group, t, title, amount, refs, prompt, focus, plan, check, example, challenge, starter) => {
    rows.push({group, t, title, goal:'Aim for '+amount+'.', refs, prompt, focus,
      plan:plan.split('|'), check:check.split('|'), example, challenge, starter});
  };

  extend("Fiction and point of view", "Missing scene", "The walk home in the rain", "180–240 words", [17],
    "Retell the girl’s first visit to the lost property counter in The umbrella clerk. Carry the story into the rain. Give her a reason to return tomorrow without letting her know what the clerk finds after closing.",
    "Stay inside one character’s knowledge. Let an action show a feeling that the narrator never names.",
    "Choose what the girl notices first|Replay one exchange in her voice|End with her decision to return",
    "Keep the girl’s viewpoint|Echo two details from the story|Show a feeling through an action|Leave the discovery to the clerk",
    "I pulled the plastic bag over my schoolbag. In the rain, the ink on my hand was already running. I could still make out the first three letters of “oranges”.",
    "Make the reader understand why the clerk hesitated, even though the girl misreads the hesitation.");

  extend("Fiction and point of view", "Twin accounts", "Two seats, one promise", "two entries of 100–140 words", [18],
    "Write short diary entries for the woman with the baby and the official with the yellow flag in A seat in the shade. Let each notice the same sound but draw a different conclusion. Keep both entries consistent with the race.",
    "Give two people different priorities so that their accounts sound different even without names.",
    "Mark where each person stands|Choose a sound both can hear|Decide what each gets wrong",
    "Distinguish the voices|Respect each person’s position|Keep the race sequence clear|Make both interpretations plausible",
    "The whistles cut through the cheering. Finally, I thought, someone had seen the queue winding back to the road.",
    "Remove the headings. Can a reader still identify each writer from the first two lines?");

  extend("Fiction and point of view", "Speculative fiction", "A minute for sale", "250–320 words", [],
    "In a town where people can trade spare minutes, a child buys one minute from an older neighbour to finish a race. Write the story of what the neighbour misses. Establish one rule for trading time and follow it even when it becomes inconvenient.",
    "Make the consequences of a made-up rule clear through a choice and its cost.",
    "Decide how a minute changes hands|Give both characters a reason to trade|Bring their stories together at the finish",
    "Reveal the rule through action|Make both motives believable|Show the lost opportunity|Keep the ending within the rule",
    "A minute cost less than a bus fare. Mrs Vale counted out my change and looked up just as the last carriage slid past.",
    "End with a second offer. Let a gesture show whether the child has changed.");

  extend("Fiction and point of view", "Mystery", "Mud on the inside", "220–300 words", [],
    "A locked greenhouse has muddy footprints on the inside of its roof. Write a fair mystery for a school magazine. Plant two clues that support the solution and one true detail that points readers in the wrong direction. No magic is allowed.",
    "A good twist changes the meaning of clues already on the page.",
    "Work out the solution first|Hide the clues among ordinary details|Return to one detail at the reveal",
    "Make the solution physically possible|Plant both clues early|Explain the misleading detail|Avoid a last-minute witness",
    "From the ground the marks looked enormous. Up on the ladder, I could cover one with the end of my thumb.",
    "Write a two-sentence note explaining how a careful reader could solve the mystery before your detective.");

  extend("Fiction and point of view", "Narrative structure", "The trophy in the bin", "260–340 words", [],
    "Begin with a child lowering a trophy into a recycling bin. Move back to the moment it was awarded, then return to the bin. By the final line, the reader should have changed their mind about the child’s decision.",
    "Use a flashback to change a reader’s judgement. Signal the return to the present clearly.",
    "Choose the first impression|Reveal one unexpected fact at the ceremony|Repeat a sound as you return to the bin",
    "Begin at the bin|Signal both time changes|Change the reader’s judgement|Finish with a specific action",
    "The lid squeaked exactly like the microphone in the hall. For a second I was standing on the stage again, waiting for the wrong name.",
    "Keep the same opening and write a second ending in which keeping the trophy is the harder choice.");

  extend("Poetry, humour and imagery", "Companion poem", "What the quiet heard", "14–22 lines and a short note", [19],
    "Read The night the town went quiet. Write a companion poem in the voice of one overlooked object in the house. Let its usual sound disappear and reveal another sound. Add two sentences explaining where you broke a line and why.",
    "A line break can hold back a surprising image or let a sound linger.",
    "Choose an object and its usual rhythm|List three sounds it could notice|Break the rhythm at a discovery",
    "Sustain the object’s voice|Use one repeated sound|Make the silence matter|Explain a deliberate line break",
    "All night I hold the window shut. / At dawn a bee / knocks from the inside.",
    "Read the poem aloud twice, moving one break. Explain which reading makes the discovery more surprising.");

  extend("Poetry, humour and imagery", "Fable", "The queen’s longest wait", "220–280 words", [20],
    "Retell the king’s three journeys as a fable from the queen’s side of the harbour. Give her a task that changes during each wait. Use the actual journey times where known and let the reader discover what the silver cup achieved.",
    "Build humour by repeating a pattern twice and changing it on the third occasion.",
    "Choose a task for the queen|Match each wait to the correct journey|Reverse a repeated line on Wednesday",
    "Keep the three days in order|Distinguish journey time from arrival time|Repeat a line with a change|Suggest a lesson without stating it",
    "On Monday I taught the parrot to say, “Any moment now.” By Tuesday it had learnt to laugh afterwards.",
    "Make the last sentence mean one thing to the king and another to the reader.");

  extend("Poetry, humour and imagery", "Extended metaphor", "The orchestra at the bus stop", "140–190 words", [],
    "Describe a busy bus stop as if it were an orchestra preparing for a concert. Include a late arrival, a sudden silence and a new rhythm. The scene should still make sense to a reader who knows nothing about music.",
    "Build several related comparisons around one image and keep the setting recognisable.",
    "Match three ordinary sounds to instruments|Choose who sets the beat|Decide what interrupts the performance",
    "Keep the bus stop visible|Develop three linked comparisons|Vary sentence length with the tempo|End on a sound or silence",
    "A loose wheel on the pram kept time. Behind it, a lunch box full of cutlery came in two beats late.",
    "Rewrite the busiest paragraph with half as many adjectives. Let the verbs carry the sound.");

  extend("Poetry, humour and imagery", "Two-voice poem", "From opposite banks", "16–24 lines", [],
    "Write a poem for two readers. One lives upstream and loves the sound of rain. The other lives downstream and listens anxiously. Give both a good reason. Mark who speaks each line and include a line they say together twice.",
    "A shared line can carry different meanings when the lines around it change.",
    "Give each speaker a particular place|Choose one phrase they can share|Arrange a turn in the second half",
    "Label the two voices|Give each speaker a concrete reason|Repeat the shared line twice|Change its meaning through context",
    "UPSTREAM — The tank has started singing. / DOWNSTREAM — The step has disappeared. / BOTH — Listen to it coming.",
    "Let the speakers exchange one image near the end without suddenly agreeing.");

  extend("Poetry, humour and imagery", "Microfiction", "The last light in the shop", "exactly 100 words, excluding the title", [],
    "An empty shop lights up for ten seconds every evening. Write a complete story of exactly 100 words in which a small act of kindness explains the light. Include one line of dialogue. Count only the story in the draft box.",
    "Cut repetition and let a carefully chosen object do the work of a longer explanation.",
    "Draft the discovery in about 130 words|Choose one detail that hints at kindness|Cut to 100 words and check aloud",
    "Keep the ten-second pattern|Make the kindness understandable|Include one spoken line|Reach exactly 100 story words",
    "Every night the empty shop winked at the last bus. Every night the driver lifted one hand from the wheel.",
    "Replace five general words with five more precise ones. Keep the count unchanged and explain your best swap.");

  extend("Journalism and public information", "Fact-check feature", "Twelve degrees cooler for whom?", "220–280 words", [21],
    "Write a fact-check for families who saw the Hill Street headline in A cooler way home? Explain the noon and afternoon results, why the parent’s comment is tricky to interpret and what walkers still need to know. Give the article a fair headline.",
    "Check exactly what a number measures before turning it into a claim about people.",
    "Separate road and air readings|Compare both times of day|End with a question for the next trial",
    "Name the measured surfaces|Give both temperature differences|Explain the shade problem|Avoid promising cooler air",
    "At noon a twelve-degree gap separated two patches of road. A metre above them, the two instruments agreed.",
    "Cut your headline to eight words or fewer while keeping its most important limit.");

  extend("Journalism and public information", "Broadcast script", "A fair vote in sixty seconds", "120–155 words", [22],
    "Write a new opening for the next episode of Who gets heard? Two presenters must correct the earlier claim, invite pupils who usually switch off and explain how paper and online responses will be handled. Leave the outcome open.",
    "Turn a complicated survey problem into speech a listener can follow the first time.",
    "Give each presenter a role|Choose one number that needs context|Finish with a neutral invitation",
    "Use two distinct speakers|Identify who voted|Explain the risk of counting twice|Ask a question that favours neither side",
    "PRIYA — Imagine voting on the ending of a film when the ballot box is inside the cinema, after the credits.",
    "Read it at a steady pace for a minute. Cut words before cutting the explanation of who might be missing.");

  extend("Journalism and public information", "News report", "The race nobody won", "200–260 words", [],
    "At the Harbour Fun Run, 84 starters set off at 9 am. A direction sign fell at 9.08. Twelve runners took a shorter route. Officials recorded finish times but declared no winner. A volunteer said, “I saw the arrow lying flat.” Write a local news report that explains the decision without blaming anyone.",
    "Lead with the consequence. Keep observations, official decisions and guesses separate.",
    "Choose the most newsworthy fact|Reconstruct the sequence|Finish with one unanswered question",
    "State the outcome early|Use both numbers accurately|Attribute the exact quotation|Avoid guessing who caused the problem",
    "Officials declared no winner in the Harbour Fun Run after twelve of the eighty-four runners took a shorter route.",
    "Write a second opening for the runners’ newsletter. Explain one difference in emphasis.");

  extend("Journalism and public information", "Public notice", "Two doors to the same concert", "90–130 words", [],
    "A concert starts at 6.30 pm. The main steps close at 6 pm for repairs. The level entrance on Park Lane opens at 5.45 pm and stays open throughout. Tickets work at either entrance while it is open. Write a notice for families, including someone arriving at 6.15 with a pram.",
    "Put the action readers must take before the background explanation.",
    "List the times in order|Lead with the reliable entrance|Check the notice as a late arrival",
    "Name Park Lane|Distinguish opening time from show time|Give a clear instruction after 6 pm|Keep the ticket rule accurate",
    "Coming straight from training? The Park Lane door will still be open when you arrive.",
    "Reduce the notice to a 25-word reminder for the school display without losing the route or the start time.");

  extend("Journalism and public information", "Profile", "The person behind the scoreboard", "250–320 words", [],
    "Write a feature about fictional scorekeeper Imani. She arrives 40 minutes early, checks names with both teams and keeps a pencil copy in case the screen fails. Last Saturday she stopped a match to correct a score in the visitors’ favour. Her only recorded quote is “I want both captains to trust my numbers.” Open with a scene and return to it at the end.",
    "Let an observed routine and a difficult decision reveal character.",
    "Choose a moment of tension|Step back to explain the routine|Return to the corrected score",
    "Build a scene from supplied facts|Use the quote accurately|Show why the decision mattered|Avoid inventing interview answers",
    "For a moment the most important number at the ground was written in pencil, on a sheet very few people could see.",
    "Retell the opening in 45 words for a younger reader while preserving the central dilemma.");

  extend("Science, maps and design", "Field report", "Beyond the first landing", "240–310 words", [23],
    "Write a report for another school about The island of travelling seeds. Describe the fan test and the painted seed. Explain what each observation supports and design one follow-up that separates travel through air from travel along the ground.",
    "Distinguish what investigators measured from what they think might have happened.",
    "Describe the comparison in the hall|Follow the marked wing outdoors|Specify a fair second test",
    "Name one controlled condition|Explain the middle distance carefully|Acknowledge the unseen journey|State what to measure next",
    "The team measured the end of a flight. It may have been measuring the middle of a journey.",
    "Describe a result that would make you change your preferred explanation.");

  extend("Science, maps and design", "Travel advisory", "A bridge you can see but cannot cross", "150–210 words", [24],
    "Write an audio guide for a visitor at East Jetty at 1 pm on 8 June in When the map forgot the bridge. Give a usable route to West Market, explain the map difference and calculate an arrival time. The listener cannot see your screen.",
    "Turn map information into clear spoken directions, using landmarks at decisions.",
    "Check the dates and the ferry hours|Trace the open route in three stages|Add the whole journey to 1 pm",
    "Give directions in order|Explain why the bridge is missing|Account for all three walking times|Say when the visitor should arrive",
    "Keep the water on your left as you head north. The little red roof ahead is a landmark today, not a shortcut.",
    "Add a 30-word alternative for a visitor leaving at 11.30 am. Do not invent a ferry timetable.");

  extend("Science, maps and design", "Cause and effect", "A roof that saves rain", "180–240 words", [],
    "Explain a model rainwater system to Year 3. Rain runs down a sloping roof into a gutter. A screen catches leaves. Water flows through a pipe into a tank. When the tank fills, an overflow pipe carries extra water to a garden. Explain what might happen if the screen becomes blocked.",
    "Show how each part affects the next. Define a technical word through what it does.",
    "Follow one drop|Explain the screen and overflow|Trace the effect of a blockage",
    "Keep the sequence accurate|Define overflow simply|Use two cause-and-effect links|Predict a problem without claiming certainty",
    "A full tank has a second exit near the top. Think of the small opening near the rim of a bathroom basin.",
    "Explain why an empty tank after rain does not prove that the screen was blocked. Offer another possibility.");

  extend("Science, maps and design", "Design brief", "Keep the library cart quiet", "190–250 words", [],
    "A library cart rattles on tiles and must fit a 78 cm doorway. It is 72 cm wide. Soft wheels cost $36, shelf liners $18 and a handle cover $12. The budget is $50. Write a brief for the caretaker recommending a change and a way to check whether it worked.",
    "Build a recommendation from constraints. Explain what a trial could reveal about the source of the noise.",
    "List the limits|Choose an affordable change|Plan a before-and-after comparison",
    "Stay within budget|Check the doorway constraint|Keep the route and load consistent|Admit what the change might miss",
    "If the rattle comes from books sliding against the shelves, quieter wheels may leave us with an expensive rattle.",
    "Design a second plan for a budget of $55 and explain when you would prefer it.");

  extend("Science, maps and design", "Data explanation", "The missing hour of sunshine", "210–270 words", [],
    "A class recorded hours of sunshine from Monday to Friday. Roof sensor readings were 6, 5, 7, 4 and 8. Garden readings were 5, 4, 6, missing and 7. A pupil claims the garden lost eight hours because of a new fence. Write a response for the science display. Compare matching days and suggest a better test.",
    "Keep a missing observation separate from a measured zero. Compare like with like.",
    "Pair the four complete days|Calculate both comparable totals|Test the fence claim against another cause",
    "Identify the missing day|Use the same days for both totals|Explain the eight-hour mistake|Propose one extra observation",
    "Thursday has a roof reading. It has no partner in the garden record, so it cannot tell us the gap between the two sites.",
    "Find a possible Thursday value that would change the weekly gap. Label it as an assumption.");

  extend("History, memory and belonging", "Museum audio tour", "Who painted the moon?", "200–260 words", [25],
    "Create a museum audio stop for The name under the name. Guide visitors from the old label to the invoice, Ada’s letter and the repair notes. Distinguish credit for the design from evidence about the painting. Leave one important question open.",
    "Explain how a new source can change a claim without settling every detail.",
    "Open with a feature of the cloth|Connect each document to a claim|End with an unresolved question",
    "Use three kinds of evidence|Explain what the fingerprints cannot prove|Name each person fairly|Write for the ear",
    "Look closely at the edge of a white petal. A fingertip has left a trail there, but a trail is not a signature.",
    "Cut the narration to 90 words while keeping the distinction between design and painting.");

  extend("History, memory and belonging", "Memoir", "A word too small for its meaning", "240–320 words", [26],
    "Use The word for home as a model. Write a real or invented memory in which an ordinary word such as welcome, fair or ready turns out to mean more than its dictionary definition. Show its meaning through a family or community routine. End with a small change in that routine.",
    "Let a repeated action carry an idea that would be too large to explain in a definition.",
    "Choose the ordinary word|Show the routine in one precise scene|Change one detail on its return",
    "Choose a consistent narrator|Use a concrete object|Earn the change in meaning|Avoid ending with a definition",
    "At our house, “ready” meant that six shoes were by the door. We were a family of four.",
    "Explain in three sentences how the blue cup or the extra plate in the source influenced one of your choices.");

  extend("History, memory and belonging", "Historical fiction", "The first message through", "260–340 words", [],
    "In the fictional town of Salt Bend, residents usually wait two days for news from the port. Today a telegraph office opens. A clerk receives short written messages sent over a wire. Each word costs money. Write about a child who must reduce a family message to eight words and deal with a misunderstanding.",
    "Use the limits of a setting to drive the plot. A missing word should have a consequence.",
    "Draft the full message|Cut it to exactly eight words|Let one omission change what someone does",
    "Show why every word costs money|Include the eight-word message|Make the misunderstanding believable|Resolve it without modern technology",
    "I crossed out “blue”. There was only one trunk in our kitchen, so who could possibly need to know its colour?",
    "Rewrite the eight words to prevent the mistake. Explain which other detail you sacrificed.");

  extend("History, memory and belonging", "Oral history", "Three memories of one tree", "230–300 words", [],
    "For a fictional school history, Pat recalls planting a tree in 1986. Lee remembers reading under its branches in 1985. A receipt dated 1986 lists two replacement trees but gives no location. Write a short chapter that respects both speakers and offers two possible explanations for the difference.",
    "Use attribution to show whose memory you are reporting. Keep a possible explanation separate from a fact.",
    "List what each source says|Develop two explanations|Name a record that could help",
    "Attribute each memory|Report the receipt accurately|Mark both theories as uncertain|Propose a useful next source",
    "There may have been two trees in this story long before there were two stories about the tree.",
    "Add a respectful interview question for each speaker that does not suggest the answer.");

  extend("History, memory and belonging", "Curator’s argument", "What belongs in the time capsule?", "260–340 words", [],
    "A class can seal just three items for pupils to open in 50 years. Choose from a perfect test paper, a repaired shoe, a lunch menu, a playground map, a class joke book and a bus timetable. Write to the selection panel. Explain whose daily life your choices reveal and whose could disappear.",
    "Use a consistent principle to justify a selection and recognise the limits of that principle.",
    "Decide what future pupils should learn|Choose three items with different uses|Defend one difficult exclusion",
    "Name exactly three items|Connect each item to a future question|Discuss one missing voice|Answer an objection fairly",
    "A perfect test paper records one pupil’s best hour. A bus timetable might explain why half the class was yawning by nine.",
    "Replace one item with a different choice and explain how the story of the school changes.");

  extend("Persuasion and public decisions", "Budget proposal", "What counts as a fair share?", "240–320 words", [27],
    "Use The price of free fruit to propose a four-week trial. Show what the school can spend, what four paid deliveries cost and how you would share a half-full crate. Address a pupil who thinks that cutting apples merely hides a shortage.",
    "Connect a budget decision to a clear definition of fairness.",
    "Separate deposits from spending money|Plan for both crate sizes|Choose a measure of success",
    "Protect the refundable money|Calculate the cost and balance|Give a workable distribution rule|Respond to the shortage objection",
    "Counting apples tells us what arrived. Counting the pupils who leave empty-handed tells us who the plan missed.",
    "Set a rule for continuing the scheme after week four and state what evidence would make you stop.");

  extend("Persuasion and public decisions", "Consumer advice", "Read this before booking", "190–250 words", [28],
    "Write a guide to the Silent Cinema in Five stars for the dark for a family of four. Explain the blanket, the deposit and the risk of missing the workshop. Use Ellis and Bo to recommend the event for one kind of audience and advise another to think twice.",
    "Match a recommendation to a reader’s needs. Check sales promises against the conditions.",
    "Sort promises from conditions|Compare the reviewers’ priorities|Recommend with a clear qualification",
    "Calculate the refundable deposit|Explain what to bring|Give both reviewers a fair hearing|Avoid guaranteeing a workshop place",
    "If talking through a favourite scene is half the fun for you, the headphones may make four friends feel surprisingly far apart.",
    "Rewrite the advertisement’s survey claim in a way that reveals who responded.");

  extend("Persuasion and public decisions", "Formal letter", "The last quiet corner", "250–330 words", [],
    "The library plans to turn its only quiet corner into a recording booth. It has two group tables, one small enclosed room used for storage and no extra staff. Write to the librarian on behalf of pupils who need quiet and pupils who make podcasts. Recommend a trial using the existing space.",
    "Use a respectful tone and turn competing needs into a practical compromise.",
    "Describe the two needs|Choose a workable use of space or time|Set a review date and a measure",
    "Address the librarian directly|Protect time for both groups|Avoid assuming extra staff|Explain how to judge the trial",
    "A microphone picks up every chair scrape. A reader trying to concentrate notices the very same thing.",
    "Write a 60-word reply from the librarian raising the strongest practical difficulty with your plan.");

  extend("Persuasion and public decisions", "Debate rebuttal", "Whose turn is it to lead?", "180–240 words", [],
    "A speaker argues that only the fastest players should captain school teams because they set a high standard. Write a rebuttal that concedes one strength of this idea, tests it against a specific example and offers a fairer selection method. Make the example openly hypothetical.",
    "Challenge a claim without attacking the person who made it.",
    "Restate the claim fairly|Imagine a moment when leadership matters|Propose a test for captains",
    "Concede a genuine benefit|Label the imagined example|Explain how it challenges the claim|Give an achievable alternative",
    "I would follow our fastest runner down the straight. At the changeover, I would also want a captain who had noticed the new runner was missing.",
    "Argue for the opposite side in 70 words. Then improve the weakest sentence in your rebuttal.");

  extend("Persuasion and public decisions", "Ethical discussion", "Can a robot win the art prize?", "300–380 words", [],
    "A student sketches a bird, asks a computer tool to generate a background and spends two hours changing the colours. The art prize rules say only “Submit your own work.” Write a balanced discussion for the judges. Decide what to do this year and propose a clearer rule for next year.",
    "Distinguish a judgement under the current rules from a rule you would like to introduce.",
    "Identify the student’s contributions|Compare two interpretations of own work|Give a decision and draft a new rule",
    "Use only the supplied facts|Explain two reasonable positions|Justify the current decision|Make the future rule testable",
    "The sketch tells us who chose the shape of the bird. The question for the judges is how much of the sky belongs to the entry.",
    "Test your rule against a photograph cropped with a computer tool. Revise the rule if it treats unlike cases as identical.");

  extend("Scripts and staging", "Director’s notebook", "Six holes and a pause", "200–260 words", [29],
    "Use The understudy’s shadow to write a director’s note about the moment Kit changes course. Give stage directions for two possible versions of the three looks. Choose one version and explain what the watching children would understand and what only the backstage audience would know.",
    "Use timing, gesture and silence as evidence of a decision.",
    "Find the three looks|Stage a quick and a slow version|Compare the effect on both audiences",
    "Keep the order of the looks|Give playable directions|Distinguish the two audiences|Defend one interpretation",
    "Kit studies the spot of light for two beats, glances at the scissors, then follows the dancing shadows with a slow turn of the head.",
    "Restage the moment with Kit’s back to the audience. Communicate the change through posture and sound.");

  extend("Scripts and staging", "Sports commentary", "A second take at the bend", "150–200 words plus a short note", [30],
    "Rewrite the last section of the broadcast in The slowest runner. The commentator now knows the siblings’ story, but has no evidence that Sami finished the fun run. Use one detail from Jo’s account and correct the earlier interpretation. Add a note explaining one claim you deliberately left out.",
    "Separate what the commentator saw from what a participant later explained.",
    "Mark the visible action|Choose a detail to attribute to Jo|Finish with the limit of the evidence",
    "Keep a live speaking rhythm|Correct who was helping whom|Attribute the private memory|Avoid inventing the fun-run result",
    "It looked like a runner coming back to help. Jo tells us that the important thing on that bend was the effort it took to slow down.",
    "Write a 20-second version for a news bulletin. Keep both the correction and the uncertainty.");

  extend("Scripts and staging", "Radio drama", "Platform zero", "a two-minute script of about 220–280 words", [],
    "Two travellers hear an announcement for a platform that does not appear on the station map. Write a radio scene in which one wants to follow the announcement and the other wants to stay. Use three ordinary sounds as clues to what is really happening. The listener cannot see any action.",
    "Give sound a job in the plot. Distinguish voices through wording and rhythm.",
    "Decide what the announcement really means|Choose three sounds a listener can recognise|Resolve the disagreement through a clue",
    "Label speakers and sound cues|Give each traveller a motive|Make each clue audible|Resolve the puzzle without a narrator",
    "[SOUND — Coins tumble into a tray.] NIA — There it is again. Why does every train arrive just after somebody pays?",
    "Remove the most obvious clue. Strengthen the other two so that the solution is still fair.");

  extend("Scripts and staging", "Dramatic monologue", "Before the curtain rises", "170–230 words", [],
    "A stage manager has just realised that the winning play used an idea suggested by someone whose name is missing from the programme. Write a monologue delivered in the two minutes before the prizes are announced. Let the speaker rehearse two possible actions and finally choose one.",
    "Use self-correction, a pause and a repeated phrase to show a mind changing.",
    "Give the speaker a reason to stay silent|Let an object prompt a memory|End with the first step of a decision",
    "Use one speaking voice|Show a genuine cost on each side|Make the deadline felt|End with an action the audience can recognise",
    "There are two hundred programmes out there. Two hundred copies of the same little mistake. I keep calling it little.",
    "Replace the final spoken sentence with a single stage direction that communicates the same decision.");

  extend("Scripts and staging", "Adaptation", "The apology without the word sorry", "one scene of 220–300 words", [],
    "Two friends built a model town. One moved the other’s carefully made homes to improve the view of the railway. The model won a prize. Write a stage scene after the judging in which the friends negotiate a repair. Neither may say sorry, apologise or forgive. Let the model itself change on stage.",
    "Use subtext. Allow the audience to infer a feeling from words that appear to be about something else.",
    "Decide what each friend wants restored|Give the prize a place on stage|End with a visible change to the model",
    "Avoid the three forbidden words in speech|Give each friend a distinct voice|Use silence or interruption|Make the repair meaningful",
    "[Dev shifts the trophy to the floor.] DEV — There. You can see the whole street from here now.",
    "Write an alternative final exchange in which the same movement of the trophy means the friendship is still strained.");

  extend("Reasoning and synthesis", "Evidence timeline", "An empty hook at fourteen past", "200–270 words", [31],
    "Write a report for the exhibition manager in The clock that lied twice. Give the four events in tower time. Explain why the visitor’s account can fit both photographs and why correcting the clocks cannot prove the exact moment the kite lifted.",
    "Convert times to a common scale before drawing a conclusion.",
    "Convert both camera times|Place the signature and window closing|State what is known about the interval",
    "List all four corrected times|Explain both clock adjustments|Use the camera’s field of view|Leave the exact lift time open",
    "The stamp on the second photograph reads 3.14. By the clock everyone could see through the window, it was already two minutes later.",
    "Give two possible lift times, one before and one after the window closed. Test both against the evidence.");

  extend("Reasoning and synthesis", "Open letter", "Leave room for another memory", "240–320 words", [32],
    "Reply to the makers and the next class in The last square on the quilt. Decide whether to accept their sketch, adapt it or keep the square unchanged. Cite a detail from each letter and the sketch. Suggest how a fourth visitor could add a conflicting account later.",
    "Build a position that respects two different reasons for caring about the same object.",
    "Name what the makers want to protect|Explain what the reunion revealed|Offer a plan for a new contribution",
    "Address both classes|Use evidence from all three parts|Treat memories as attributed accounts|Explain how future evidence would fit",
    "The question mark has already done something a finished picture might never do. It has invited somebody to disagree.",
    "Write a museum label of 35 words or fewer that explains the disagreement without settling the fence colour.");

  extend("Reasoning and synthesis", "Investigative brief", "The disappearing library books", "230–300 words", [],
    "The catalogue shows 60 books missing from the shelves. Of these, 26 are on loan, 14 are in classrooms and 8 are being repaired. The groups do not overlap. Write a briefing about the claim “Sixty books stolen”. Explain the remaining gap, suggest two explanations and plan a check before a public announcement.",
    "Distinguish missing from a location, unaccounted for and proven stolen.",
    "Reconcile the three known groups|Name two possible reasons for the gap|Put the checks in a sensible order",
    "Calculate the unexplained total|Avoid accusing anyone|Link each explanation to a check|Recommend a precise public statement",
    "A shelf is a useful place to begin a search. It is a poor place to end one.",
    "Change one condition so that four books appear on two lists. Explain how that alters your calculation.");

  extend("Reasoning and synthesis", "Comparative response", "Two kinds of courage", "280–360 words", [17, 30],
    "Compare the clerk in The umbrella clerk with Jo in The slowest runner. Which character takes the greater social risk? Discuss what onlookers might think, how the narration shapes our judgement and one detail that challenges your own conclusion.",
    "Organise paragraphs around shared ideas so the two texts stay in conversation.",
    "Define social risk in your own words|Pair two moments of public pressure|Weigh an objection before deciding",
    "Discuss both texts in each main paragraph|Use a short quotation from each|Explain one difference in narration|Respond to a rival judgement",
    "The clerk hears two boys giggle. Jo can see the other teams at the finish. Both know that a small act of kindness could look ridiculous to someone watching.",
    "Remove the names from your opening paragraph. Make the contrast clear through actions alone, then restore the names where needed.");

  extend("Reasoning and synthesis", "Policy memo", "An award for a fair test", "260–340 words", [21, 23],
    "A science club can fund one follow-up investigation. Compare the road coating trial in A cooler way home? and the seed study in The island of travelling seeds. Recommend which should go first. Judge the strength of each method, the missing evidence and what a small team could learn next.",
    "Apply the same criteria to two investigations before choosing a priority.",
    "Choose two criteria|Compare the studies under each one|Design a realistic next step for the winner",
    "State the decision early|Name a strength in each study|Identify a limit in each study|Explain what a useful next result would show",
    "The road team measured a surface when its readers cared about people. The seed team measured a landing when its question concerned a whole journey.",
    "Write the strongest 60-word appeal for the project you turned down. State what would change your decision.");

  extend("Editing workshops", "Copy-editing", "A notice with a hidden deadline", "a notice of 50–80 words and a two-sentence note", [],
    "Edit the supplied swimming notice for families. Keep every practical detail and make it clear that the form is due on Wednesday while the swimming session is on Friday. Explain the two changes most likely to prevent a mistake.",
    "Order information by what a family needs to do first. Use punctuation to separate actions.",
    "Identify the two key times|Group time, place and equipment|Read the result as a busy parent",
    "Separate the two days|Retain both times and the gate|Correct spelling and sentence boundaries|Keep the spare towel optional",
    "Please return the signed form by 3 pm on Wednesday. On Friday, meet at the east gate at 8.20 am.",
    "Turn the edited notice into a 25-word reminder for families who have already returned their forms.",
    "The swimming groups is meeting at the east gate at 8.20 am on Friday bring goggles and a towel an extra towel is optional. Your signed form needs to be back by 3 pm on Wednesday before we go swimming on Friday and dont forget your water bottle.");

  extend("Editing workshops", "Reference repair", "Who left the microphone on?", "100–150 words including an editor’s note", [],
    "Rewrite the studio incident so a reader knows exactly who did what. Use the verified roles below to resolve the pronouns. Keep the earlier events in the past and explain why you repeated one name instead of using a pronoun.",
    "A pronoun saves space only when its reference is clear.",
    "Match each action to a name|Put the events in order|Check every she, her and it",
    "Follow the verified roles|Keep the recording sequence clear|Remove all ambiguous references|Explain one naming choice",
    "While Eva checked the sound levels, Nia stepped into the hall.",
    "Rewrite two adjacent sentences so their subjects differ but neither sentence starts with a name.",
    "Nia handed Eva her microphone before she went into the hall. She was checking the levels when she called out that it was still on. She rushed back and she switched it off. The recording caught her warning.\n\nVerified roles — Nia owned the microphone and went to the hall. Eva checked the levels and called the warning. Nia ran back. Eva switched off the microphone.");

  extend("Editing workshops", "Tone and register", "The complaint that gets a reply", "140–200 words", [],
    "Turn the angry draft into a firm, courteous email to a fictional bus company. Preserve every checkable detail, remove unsupported claims and ask for a specific response. Give the email a useful subject line and sign with an invented name.",
    "Replace an accusation with a dated observation and a request the reader can act on.",
    "Separate facts from guesses|Explain the effect of the delay|Ask for a practical remedy",
    "Keep the stop, route and date|Preserve the scheduled and actual times|Avoid guessing the driver’s motives|Request a clear response",
    "Could you check the arrival record for Route 14 at Willow Street on Tuesday 6 May?",
    "Add a one-sentence reply that would be polite but unhelpful. Strengthen your original request to make that reply less likely.",
    "Your buses are always useless. Nobody there cares. I waited at Willow Street on Tuesday 6 May for Route 14. The timetable said 8.05 am and it came at 8.28 am. I missed the start of my class presentation. Your driver must have stopped for breakfast. Fix everything now!");

  extend("Editing workshops", "Structural editing", "The backwards explanation", "130–180 words", [],
    "Reorganise the supplied notes into a clear explanation of a cardboard marble run for a younger class. Open with its purpose, sequence the moving parts, remove the irrelevant detail and close with a fault a builder can check. Use a cause-and-effect link in each main paragraph.",
    "Distinguish the order in which notes were made from the order a reader needs.",
    "Trace the marble’s journey|Choose the job of each paragraph|End with a useful check",
    "Lead with the purpose|Explain the two moving parts|Remove the unrelated note|Link a problem to its likely cause",
    "A marble can ring a bell without touching it. In this model, a ruler passes the push along.",
    "Reduce the explanation to five caption sentences for a diagram. Each caption must name the object it describes.",
    "The bell rings when the raised end of a ruler taps it. The paint on our model took two days to dry. A marble starts at the top of a cardboard ramp. The ruler rests across a pencil like a seesaw. The marble rolls down and lands in a cup fixed to one end of the ruler. That end drops. The other end rises. A gap that is too wide between ruler and bell leaves the model silent.");

  extend("Editing workshops", "Line editing", "Three versions of one storm", "180–250 words across two versions and a note", [],
    "Revise the supplied draft twice. First write an objective match report. Then write a tense first-person account from a player’s position. Keep the same time, score, sequence and outcome. Explain how two language choices changed the effect.",
    "Change the reader’s experience by varying rhythm and viewpoint while the underlying facts stay fixed.",
    "Mark the facts both versions must share|Write a neutral report|Retell the moment through one player’s senses",
    "Preserve all four key facts|Use two distinct registers|Vary sentence lengths deliberately|Explain two exact changes",
    "At 3.12 pm the referee stopped play. / Three minutes left. One goal each. Then the whistle came too soon.",
    "Cut the word suddenly from both versions. Make the interruption feel abrupt through punctuation or paragraphing.",
    "There were three minutes left and it was one goal each. At 3.12 pm the rain got really, really heavy and the referee stopped the match and everyone went inside. It was very disappointing and bad. The match did not restart that afternoon. Both teams agreed to finish the remaining minutes on Monday.");

  extend("Independent projects", "Literary essay", "A machine, a plate and a memory", "300–380 words", [19, 26],
    "How can everyday objects carry a family memory? Compare the sewing machine in The night the town went quiet with the extra plate in The word for home. Use the poet’s letter to test one interpretation. Explain how a repeated sound or phrase in each text changes what a reader understands.",
    "Give each paragraph a question that both texts can answer. Follow a short quotation with your own thinking.",
    "Find a detail that appears again|Trace a change in meaning in each text|Decide where the comparison breaks down",
    "Make a claim about both texts|Quote each work accurately|Use the letter to refine an idea|Explain a difference in form",
    "The machine can bring back a sound that has vanished. The plate does something different. It makes space for a person who has yet to arrive.",
    "Write a new final paragraph from the point of view of a reader who thinks the pencil matters more than the plate.");

  extend("Independent projects", "Science fiction", "The day the shadows voted", "320–420 words", [],
    "In a town where every person and every shadow gets one vote, your shadow has just voted against you. Write the story of the next hour. Show how the voting system works, give the shadow a convincing reason and make the final choice cost the narrator something.",
    "Let a strange rule feel ordinary to the characters. Reveal it through the trouble it causes.",
    "Decide what hangs on the vote|Plant a clue to the shadow’s motive|Choose what the narrator will give up",
    "Keep the voting rule consistent|Control the one-hour timeline|Give the shadow a fair argument|Make the ending grow from an earlier clue",
    "At nine the clerk gave me a pencil and slid a stick of chalk across the floor. My shadow had already made up its mind.",
    "Retell the last minute in six sentences from the shadow’s perspective. Change the reader’s judgement without changing the vote.");

  extend("Independent projects", "Grant application", "A garden without a garden bed", "280–360 words", [],
    "Your school has a paved courtyard, a tap and $360 for a portable garden. A planter costs $45, soil for one costs $12, a seed pack for two planters costs $6 and a watering can costs $15. Buy at least four planters, enough soil and seeds, and one can. Write a proposal with a cost breakdown, a holiday care plan and a way to test success after six weeks. Explain one trade-off.",
    "Link a spending decision to a benefit a school committee can check.",
    "Price two possible designs|Choose a layout that leaves a clear path|Assign jobs and set a review date",
    "Show quantities and total cost|Meet the minimum within budget|Address care when school is closed|Give a measurable six-week target",
    "A fifth planter would need a third packet of seeds. We could save the unused seeds for a second planting if the first seedlings struggle.",
    "The grant falls to $270. Revise your proposal and explain one risk that your new budget creates or leaves unresolved.");

  extend("Independent projects", "Media investigation", "Four in five or nine in ten?", "300–380 words", [22, 28],
    "For a school magazine, investigate the vote in Who gets heard? and the advertisement in Five stars for the dark. Explain what each figure measures, who could be missing and why the larger percentage need not be stronger evidence. Give each headline a fair rewrite. Propose a better way to gather replies for one case.",
    "Distinguish the people who answered from everyone the headline seems to speak for.",
    "Recover the two vote counts|Compare how people were reached|Draft two precise headlines",
    "Name both groups and their sizes|Explain one limit of each method|Avoid guessing missing opinions|Describe a fairer follow-up",
    "The preview result rests on just nine yes cards. The tenth card matters too, but the empty space in the story is the number of cards handed out.",
    "Add a paragraph explaining why the 180 classroom slips cannot simply be added to the 90 online votes.");

  extend("Independent projects", "Final portfolio", "One event, three ways to tell it", "350–450 words in total", [],
    "At noon on Friday, a sealed box was found under the school stage. At 2 pm it was opened in front of two pupils and a caretaker. Inside was a map with the school missing. Write a factual bulletin, a diary entry by one witness and the opening of a mystery. Finish with a short editor’s note explaining two deliberate changes of language. Keep invented theories out of the bulletin.",
    "Adapt voice, structure and detail to three different readers while keeping the facts consistent.",
    "List the facts that cannot change|Choose a purpose for each piece|Compare and revise the three openings",
    "Preserve the timeline and witnesses|Separate facts from speculation|Give each piece its own voice|Quote and explain two choices in the note",
    "Bulletin — The map does not show the school. Diary — I traced our street with my thumb three times. Mystery — Our street was there. So was the bakery that burnt down before I was born.",
    "Swap the order in which a reader sees the pieces. Explain how the new order changes which detail seems most suspicious.");
  window.Year6Writing = rows;
})();
