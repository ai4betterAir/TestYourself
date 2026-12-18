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
  window.Year6Writing = rows;
})();
