// Extension activities follow the existing lessons so stored progress keeps its meaning.
// Each row holds the prompt, key, three alternatives and the teaching explanation.
// Practice and tests shuffle copies of the choices.
(() => {
  const grammar = [], spelling = [];
  function lesson(kind, title, learn, rows) {
    const bank = kind === 'grammar' ? grammar : spelling;
    const group = 'Challenge · Term ' + (1 + Math.floor(bank.length / 4));
    const unit = {t:title, learn, group, challenge:true};
    if (kind === 'grammar') {
      unit.qs = rows.map(row => {
        const [ask, answer, b, c, d, why] = row.split('|');
        return [ask, [answer, b, c, d], 0, why];
      });
    } else {
      unit.exercises = rows.map(row => {
        const [text, answer, b, c, d, why] = row.split('|');
        return {text, ask:'Which spelling fits?', answer, options:[answer, b, c, d], why};
      });
      unit.words = unit.exercises.map(item => item.answer);
    }
    bank.push(unit);
  }

  lesson("grammar", "Agreement across long phrases",
    "Find the main noun before choosing the verb. Try removing the words between them.", [
      "The box of medals from three tournaments ___ under the stage. Which verb agrees?|belongs|belong|have belonged|are belonging|The subject is one box. The medals and tournaments sit inside phrases describing it.",
      "Neither of the paths through the dunes ___ marked. Use formal singular agreement.|is|are|were|have been|Neither means neither one. In formal singular agreement use is, even with paths nearby.",
      "The plates that the potter sells at the market ___ uneven rims. Choose the main verb.|have|has|is having|was having|The noun plates is plural. The singular potter controls sells inside the smaller clause only.",
      "Which sentence makes the verb agree with the speaker’s main subject?|The captain, together with the twins, is waiting.|The captain, together with the twins, are waiting.|The twins, together with the captain, is waiting.|The captain and both twins is waiting.|Together with adds information. The main subject is the captain, so the verb is singular.",
      "A number of flights ___ delayed, but the number of complaints ___ small.|were / was|was / were|was / was|were / were|A number of means several flights. The number of complaints refers to a single count.",
      "Which word controls “needs” in “Each of the lanterns on the steps needs a battery”?|Each|lanterns|steps|battery|Each singles out one lantern at a time. Battery belongs to the object of needs.",
      "There ___ two explanations for the noise and one for the smell. Use the formal present tense.|are|is|was|has been|In this construction look beyond there. The first group alone contains two explanations.",
      "Why is “Ten kilometres is too far for this walk” acceptable?|The distance counts as one amount|Kilometres is a singular word|Walk is the subject of is|A number always takes is|The speaker treats the whole distance as a single measure. Ten walkers would take a plural verb."
    ]);

  lesson("grammar", "Relative clauses that change meaning",
    "Read the sentence with and without the extra clause. Decide whether it picks out a smaller group or comments on everyone.", [
      "Only the cracked tiles were replaced. Which version keeps that limit?|The tiles that had cracks were replaced.|The tiles, which had cracks, were replaced.|The tiles were replaced before they cracked.|The tiles were replaced to prevent cracks.|Without commas, that had cracks selects the tiles receiving the work.",
      "“The runners, who had trained indoors, struggled in the heat.” What do the commas suggest?|All the runners mentioned trained indoors|Only the indoor runners struggled|Training continued during the race|Some runners trained outside|The commas set off extra information about the whole group already identified.",
      "The artist ___ mural won the prize is visiting. Which form shows ownership?|whose|who’s|whom|which|Whose links the artist to the mural. Who’s expands to who is or who has.",
      "Which sentence can lose its relative pronoun and stay grammatical?|The song that we chose was short.|The song that won was short.|The singer who waved was smiling.|The bells that rang woke us.|We is already the subject of chose. That is its object and can be left out here.",
      "Which clause describes the bridge in “The bridge that crosses the creek shakes when buses pass”?|that crosses the creek|when buses pass|the bridge that crosses|shakes when buses pass|The clause immediately after bridge identifies it. When buses pass tells us when it shakes.",
      "Our guide, ___ knows the caves well, checked the tide. Choose the subject of the extra clause.|who|whom|whose|which|Who performs the action knows. Whom would have to be an object.",
      "Which revision clearly makes the lens, rather than the camera, the damaged part?|We replaced the cracked lens on the camera.|We replaced the lens on the cracked camera.|We replaced the camera with a new lens.|We replaced the camera that held the lens.|Putting cracked directly before lens attaches the description to the intended object.",
      "“The match was abandoned, which upset Jo.” What does “which” refer to?|The decision to abandon the match|The person called Jo|The word match alone|The place where Jo stood|The final clause comments on the whole event described by the first clause."
    ]);

  lesson("grammar", "Time shifts and verb forms",
    "Put events in order. Decide which action was in progress, which was complete and which still matters now.", [
      "When we reached the platform, the last train ___. Make clear it left before we arrived.|had departed|departs|will depart|was departing|Past perfect marks a completed departure before the past moment when we arrived.",
      "I ___ this violin since I was eight, and I still own it. Choose the form that connects past and present.|have owned|had owned|am owning|will own|Have owned covers the time from age eight up to now. Own describes a continuing state.",
      "Which version shows an action in progress interrupted by another event?|I was measuring the shelf when the lights failed.|I measured the shelf after the lights failed.|I had measured the shelf before the lights failed.|I will measure the shelf if the lights fail.|Was measuring puts us inside an unfinished action when the interruption occurs.",
      "By next June the team ___ all twelve islands. Which form looks back from a future deadline?|will have visited|had visited|has visited|was visiting|Will have plus a past participle places completion before a point in the future.",
      "The water had ___ above the painted mark. Which form belongs after had?|risen|rose|rise|rising|Use rise, rose, risen. Had needs the past participle risen.",
      "Which edit keeps a past-tense account consistent when all three actions happened yesterday?|Noor bent down, picked up the tag and read it.|Noor bent down, picks up the tag and read it.|Noor bends down, picked up the tag and reads it.|Noor bent down, picked up the tag and reads it.|Bent, picked and the past form of read belong to the same sequence. Past read sounds like red.",
      "“The crowd had been waiting for an hour when the gates opened.” What does the verb emphasise?|How long the wait had lasted by opening time|How many people entered after an hour|That everyone arrived as the gates opened|That the wait began after the gates opened|Had been waiting draws attention to the duration leading up to another past event.",
      "Which statement can be true if “I used to collect shells, but now I sketch them” is accurate?|Collecting was a past habit|The first sketch is still in the future|The collection began this morning|Collecting and sketching are both future plans|Used to describes a former habit. The second clause supplies the new habit."
    ]);

  lesson("grammar", "Opening phrases and misplaced modifiers",
    "Check who performs the opening action. Put a description close to the person or object it belongs to.", [
      "Choose the opening that makes sense before “the cyclist spotted a loose stone”.|Rounding the bend,|Painted bright white on the road,|Buried under the gravel,|Fastened to the handlebars,|The cyclist must be able to perform the opening action. A cyclist can round the bend.",
      "“Looking through the telescope, the moon filled my view.” Which edit makes the observer explicit?|Looking through the telescope, I saw the moon.|Looking through the telescope, the moon seemed huge.|Looking through the telescope, my view changed.|Looking through the telescope, a crater appeared.|The subject after the comma should be the person looking. Only I can do that here.",
      "Which sentence says the parcel was wrapped in paper?|Wrapped in paper, the parcel felt light.|Wrapped in paper, Sal lifted the parcel.|Sal carried the parcel past a box wrapped in paper.|Sal, wrapped in paper, carried the parcel.|The opening description belongs to the following subject, the parcel.",
      "“Having checked the ropes, Lin signalled the crew.” Which event came first?|Lin checked the ropes|Lin signalled the crew|The crew checked the ropes|Both actions began together|Having checked presents a finished action by Lin before her signal.",
      "Which revision puts “with a bent handle” next to the tool it describes?|Using a spade with a bent handle, I dug a trench.|I used a spade to dig a trench with a bent handle.|With a bent handle, I used a spade to dig.|I dug with a spade beside a gate with a bent handle.|The phrase immediately follows spade, so the reader can attach the handle to the tool.",
      "“To protect the seedlings, a cover was needed.” Which version names the person taking action?|To protect the seedlings, Ari fitted a cover.|To protect the seedlings, a cover was fitted.|To protect the seedlings, the rain was kept out.|To protect the seedlings, a frame was necessary.|Ari is the only named person who deliberately acts to protect the plants.",
      "What is wrong with “Exhausted after the hike, the tent took us an hour to pitch”?|The opening seems to describe the tent|Took should be in the present tense|The word exhausted needs an object|The phrase after the hike is a sentence|The hikers feel exhausted. Try “Exhausted after the hike, we took an hour to pitch the tent.”",
      "Which addition describes the spectators rather than the players?|The spectators in red cheered the players.|The spectators cheered the players in red.|The spectators cheered the players wearing red.|The spectators cheered as the players put on red.|In red follows spectators directly in the intended version. The other choices connect red to players."
    ]);

  lesson("grammar", "Pronoun reference and case",
    "Trace every pronoun to its owner. For a pair of names, try saying the sentence with only the pronoun.", [
      "“Mei told Tess that she had won.” Which edit makes Tess the winner without changing the messenger?|Mei told Tess, “You have won.”|Tess told Mei, “You have won.”|Mei told Tess, “I have won.”|Mei said that both girls had won.|Mei still speaks, and you addresses Tess. The original she could refer to either girl.",
      "The librarian handed the atlas to Omar and ___. Which pronoun fits?|me|I|my|mine|Try to me without Omar. The object form follows the preposition to.",
      "___ and my cousin designed the shelter. Choose a subject pronoun.|I|Me|Myself|Mine|Remove and my cousin. I designed the shelter works because I is the subject.",
      "Which sentence uses a reflexive pronoun for an action directed back at the doer?|The actor saw herself in the mirror.|The actor herself signed my book.|The actor saw her sister in the mirror.|The actor handed the mirror to me.|The actor does the seeing and is also seen. In the signing example herself only adds emphasis.",
      "“The owls fed their chicks before they flew away.” Which replacement identifies the adults as the ones leaving?|before the adult owls flew away|before they all flew away|before the chicks flew away|before flying became possible|Both nouns are plural. Naming the adults removes the uncertainty without including the chicks.",
      "Which replacement avoids repetition in “I gave my ticket to Jo because Jo had lost Jo’s own ticket”?|I gave my ticket to Jo because she had lost hers.|I gave my ticket to Jo because I had lost hers.|I gave my ticket to Jo because she had lost mine.|I gave her ticket to Jo because I had lost mine.|She refers back to Jo and hers stands for Jo’s ticket. Mine would change whose ticket was lost.",
      "“Sam shut the gate without checking the field. This worried Dad.” Which edit names the concern most precisely?|Sam’s failure to check the field worried Dad.|This thing worried Dad after Sam left.|It worried Dad that the gate existed.|The field was there, which worried Dad.|Naming the missed check makes the cause clear without inventing a concern about the gate or field itself.",
      "In formal writing, which word follows “to” in “The scientist to ___ we wrote replied today”?|whom|who|whose|who’s|Whom is the object of the preposition to. Compare “We wrote to her.”"
    ]);

  lesson("grammar", "Parallel lists and paired conjunctions",
    "Compare the words on either side of and, or and but also. Match their grammatical jobs as well as their meaning.", [
      "The survey asks us to count birds, record calls and ___. Keep the list parallel.|map nests|mapping nests|a map of nests|mapped nests|The one to serves three base verbs, count, record and map.",
      "Which choice balances “either” and “or”?|We can either walk home or catch a bus.|We can either walk home or a bus.|We can either walking home or catch a bus.|We can either walk home or caught a bus.|Walk home and catch a bus are both verb groups after can.",
      "Complete “The guide was patient, resourceful and ___” with a matching adjective.|observant|observation|observantly|observing us|Patient and resourceful describe the guide. Observant does the same job.",
      "Which edit compares two things of the same kind?|Our field is larger than their field.|Our field is larger than their school’s players.|Our field is larger than they practise.|Our field is larger than they train.|Repeating field makes the comparison fair. The shorter “larger than theirs” also works.",
      "“Not only did the wind shake the tent, but it also ___ the pegs loose.” Choose the past-tense partner.|pulled|pull|pulling|has pulling|Did carries the past tense in the first part. The second part needs the past verb pulled.",
      "Which heading contains three parallel noun groups?|Water quality, soil depth and air temperature|Testing water, soil depth and warm air|Clean water, measuring soil and air|How clean is water, soil depth and air?|All three groups name quantities or features to be measured, with no switch to an action or question.",
      "Choose the pair that completes “The warning was ___ clear ___ accurate. Nobody understood it, and its dates were wrong.”|neither / nor|both / and|not only / but also|either / or|Both qualities are missing, so use neither with nor.",
      "Which revision removes the break in pattern in “She likes rowing, skating and to swim”?|She likes rowing, skating and swimming.|She likes to row, skating and swimming.|She likes rowing, to skate and to swim.|She likes to row, to skate and swimming.|All three activities now use the same -ing form after likes."
    ]);

  lesson("grammar", "Direct speech and reported questions",
    "Identify who spoke, who listened and when the words are being retold. In a reported question, restore statement word order.", [
      "Which line correctly separates the speaker’s exact words from the reporting clause?|“Wait here,” said Max.|“Wait here, said Max.”|“Wait here” said Max.|“Wait here,” Said Max.|The comma closes the spoken part inside the quotation marks. Said continues the sentence.",
      "Which punctuation keeps a spoken question and its reporting clause together?|“Is it locked?” she asked.|“Is it locked,” she asked?|“Is it locked”? she asked.|“Is it locked?” She asked.|The question mark belongs to the words spoken. The reporting clause begins with lower-case she.",
      "Yesterday Eva said, “I will bring my notes tomorrow.” Which report today keeps Eva as the owner and uses a past reporting verb?|Eva said she would bring her notes today.|Eva said I would bring my notes today.|Eva says she will bring her notes tomorrow.|Eva said she had brought my notes yesterday.|I and my refer to Eva. Yesterday’s tomorrow is today, and will becomes would in this report.",
      "Turn “Where are the keys?” into a reported question after “Dad asked”.|where the keys were.|where were the keys.|where did the keys were.|where the keys was.|In a reported question the subject comes before the verb. The plural subject keys takes were.",
      "“The ranger asked, ‘Did you hear the owl?’” Which version reports a yes-or-no question?|The ranger asked whether I had heard the owl.|The ranger asked why I had heard the owl.|The ranger said I had heard the owl.|The ranger told me to hear the owl.|Whether introduces two possibilities and leaves the answer open.",
      "Which sentence places a reporting clause inside a single uninterrupted sentence of speech?|“If it rains,” Jo said, “we will wait.”|“If it rains.” Jo said, “we will wait.”|“If it rains,” Jo said. “we will wait.”|“If it rains” Jo said “we will wait.”|The spoken sentence continues after the interruption, so use commas around Jo said and a small w.",
      "“Keep off the wet paint,” the caretaker said to us. Which indirect report preserves the instruction?|The caretaker told us to keep off the wet paint.|The caretaker asked if we had painted the floor.|The caretaker told us the paint was dry.|The caretaker said we had kept away.|Told us to reports an instruction. The other options change its purpose or timing.",
      "Why does “I wonder where the path ends.” take a full stop in ordinary prose?|The whole sentence states what I wonder|Every sentence with where needs a full stop|The verb ends makes it a command|Only spoken words can take a question mark|The embedded question sits within a statement. A direct question would be “Where does the path end?”"
    ]);

  lesson("grammar", "Commas, dashes and sentence boundaries",
    "Find the complete clauses first. Decide whether the second part explains, contrasts with or interrupts the first.", [
      "Which punctuation alone fixes “The tide turned, we headed back” while keeping both clauses in one sentence?|The tide turned; we headed back.|The tide turned we headed back.|The tide, turned we headed back.|The tide turned. We headed back.|A semicolon can join the two closely linked complete clauses. A full stop would produce two sentences.",
      "Where does a colon correctly introduce a list after a complete idea?|Bring three things: string, tape and chalk.|Bring: string, tape and chalk.|Our supplies include: string, tape and chalk.|We need some: string, tape and chalk.|Bring three things can stand as a complete instruction before the list explains what those things are.",
      "Which revision sets off an interruption with a matching pair of dashes?|The hut — empty for years — still stood.|The hut — empty for years, still stood.|The hut empty — for years — still stood.|The hut — empty for years still stood.|Remove the two dashes and the words between them. The hut still stood remains complete.",
      "Choose the sentence where a comma marks the person addressed.|Please listen, Ada.|Please, listen Ada.|Please listen Ada,|Please listen to, Ada.|Ada names the listener. The comma separates that name from the request.",
      "What does the colon signal in “We turned back: a tree blocked the track”?|A reason for turning back follows|A quotation from the walkers begins|The walkers have changed speakers|An unrelated event follows|The second complete clause explains the first. A colon asks the reader to expect that explanation.",
      "Which option repairs the fragment “Although the rain eased.” without changing the idea of contrast?|Although the rain eased, the oval stayed closed.|Although the rain eased, because the oval closed.|Although the rain eased and the wind dropped.|Although the rain eased, while we waited.|The oval stayed closed can stand alone and supplies the unexpected result.",
      "Which sentence uses commas to prevent the opening words from being misread?|While she cooked, the rice boiled over.|While she cooked the rice, boiled over.|While, she cooked the rice boiled over.|While she, cooked the rice boiled over.|The comma ends the opening clause so the rice becomes the subject of boiled over.",
      "Choose the correctly punctuated link between two complete thoughts.|It was late; however, we stayed.|It was late, however, we stayed.|It was late however we stayed.|It was late; however we, stayed.|However signals contrast but cannot join two full sentences with commas alone. A semicolon marks their boundary."
    ]);

  lesson("grammar", "Conditions, wishes and consequences",
    "Decide whether the condition is possible now, imagined now or already missed. Match the result to that time.", [
      "If the wind drops this afternoon, we ___ the crossing. Choose a possible future result.|will attempt|would have attempted|had attempted|attempted yesterday|The condition is still open. A present verb after if can lead to a future result with will.",
      "If I ___ the principal, I would move assembly indoors. Choose the traditional formal form for an imagined situation.|were|am|will be|have been|Were can mark a hypothetical situation even with I. The speaker is imagining holding the job.",
      "If we had seen the sign, we ___ the wrong turn. Which result imagines a different past?|would have avoided|will avoid|had avoided|are avoiding|Had seen sets up a past condition that was missed. Would have avoided supplies the imagined past result.",
      "“Unless the alarm sounds, keep working.” What is the equivalent instruction?|Keep working if the alarm does not sound.|Keep working only when the alarm sounds.|Stop working if the alarm stays silent.|Sound the alarm before you start work.|Unless means except if. Silence leaves the instruction to keep working in force.",
      "Which sentence guarantees cancellation in rain but allows other causes too?|If it rains, the game will be cancelled.|The game will be cancelled only if it rains.|If it rains, the game may continue.|The game will continue whether it rains or not.|The first clause gives one condition that guarantees cancellation. Other causes remain possible.",
      "“I wish I had kept the receipt.” What does the form suggest?|The speaker regrets a past decision|The speaker is writing a new receipt|The speaker still plans to keep this receipt|The speaker has kept it safely|Had kept after wish points to a different version of the past that the speaker now wants.",
      "Which sentence promises action regardless of the weather?|Even if it rains, we will perform.|If it rains, we might perform.|Unless it rains, we will perform.|Only if it rains will we perform.|Even if removes rain as a reason to change the decision.",
      "“Had the keeper checked the latch, the gate would have stayed shut.” Which opening preserves the condition?|If the keeper had checked the latch|After the keeper checked the latch|Because the keeper checked the latch|When the keeper checks the latch|Moving had before the subject is a formal way of expressing a missed if condition."
    ]);

  lesson("grammar", "Modality and strength of evidence",
    "Distinguish permission, obligation, possibility and deduction. Choose wording no stronger than the evidence.", [
      "Which notice makes helmets compulsory?|Riders must wear helmets.|Riders might wear helmets.|Riders could wear helmets.|Riders usually wear helmets.|Must imposes a requirement here. Usually reports a habit and leaves exceptions open.",
      "“The lights are on, so somebody must be inside.” What does must express here?|A strong deduction|Permission to enter|An order to remain indoors|A polite offer|The lights provide evidence for a conclusion. Nobody is giving an instruction.",
      "Only two of ten ponds were checked. Both had tadpoles. Which report best limits its claim?|Both ponds we checked contained tadpoles.|Every pond in the reserve contains tadpoles.|Only two ponds in the reserve contain tadpoles.|The other eight ponds cannot support tadpoles.|The finding concerns the two checked ponds. Untested ponds could contain tadpoles too.",
      "“Visitors need not book.” Which version keeps the rule unchanged?|Booking is optional for visitors.|Visitors are forbidden to book.|Visitors must book on arrival.|Booking is compulsory for visitors.|Need not removes an obligation. Must not would create a ban.",
      "Which edit changes a prediction into permission?|You may leave once the bell rings.|You will leave once the bell rings.|You left once the bell rang.|You often leave when the bell rings.|In a classroom instruction may grants permission. Will predicts or directs the action.",
      "Which sentence expresses the least certainty about the cause?|A loose wire might explain the fault.|A loose wire certainly caused the fault.|The fault was definitely electrical.|The test proved a wire caused the fault.|Might leaves the cause open. Certainly, definitely and proved present conclusions as settled.",
      "“Ana should have checked the totals before printing.” What is the speaker doing?|Criticising a missed precaution|Confirming that the totals were checked|Predicting a future printing date|Granting permission to print|Should have checked looks back at what would have been wise to do earlier.",
      "The garden grew faster after more frequent watering and warmer weather. Which conclusion is most careful?|More frequent watering may have helped.|Watering alone explains all the growth.|Warmer days had no effect at all.|The garden would grow equally fast without water.|Two changes occurred together. May have helped leaves room for an effect from temperature too."
    ]);

  lesson("grammar", "Voice, emphasis and responsibility",
    "Locate the action, its doer and its receiver. Change the focus while preserving time, meaning and responsibility.", [
      "Turn “The crew had secured the sail” into the passive without changing tense.|The sail had been secured by the crew.|The sail was secured by the crew.|The crew had been secured by the sail.|The sail has been secured by the crew.|Had been secured keeps the past perfect and puts the receiver first.",
      "Which sentence is active even though it contains “was”?|The keeper was checking the lock.|The lock was checked by the keeper.|The key was hidden by the keeper.|The visitor was seen by the keeper.|Was checking is a continuous action performed by the subject. The other subjects receive actions.",
      "“The samples were damaged overnight.” What is left unstated?|Who or what damaged the samples|When the damage happened|Which things were damaged|Whether damage occurred|The passive identifies the affected samples and the time but omits the cause or doer.",
      "Choose an active rewrite of “The mural will be restored by two students”.|Two students will restore the mural.|Two students restored the mural.|The mural will restore two students.|Two students are being restored by the mural.|The students become the subject. Will keeps the planned action in the future.",
      "A paragraph is about a particular turtle. Which sentence keeps that turtle as the starting point and names the rescuers?|The turtle was carried ashore by lifeguards.|Lifeguards carried the turtle ashore.|The turtle was carried ashore.|Carrying the turtle ashore took time.|The passive can keep a familiar topic first and still include a by phrase naming the doer.",
      "Which transformation wrongly reverses who did what in “The terrier chased the cat”?|The terrier was chased by the cat.|The cat was chased by the terrier.|It was the cat that the terrier chased.|It was the terrier that chased the cat.|In the reversed version the cat does the chasing. In the original the terrier does it.",
      "Which version keeps the possibility in “The board may postpone the vote”?|The vote may be postponed by the board.|The vote must be postponed by the board.|The vote was postponed by the board.|The board will postpone the vote.|The modal may remains before be postponed. Must and will change the degree of commitment.",
      "Why might a science report say “Each jar was weighed twice” when several pupils did the weighing?|The method matters more here than the names|A passive sentence always proves a result|The pupils did not take part in the test|The writer is describing a future experiment|The jars and repeated measurement are the focus. Voice alone cannot show that a result is reliable."
    ]);

  lesson("grammar", "Turning actions into nouns",
    "A noun can package an earlier idea. Unpack it when a reader needs to know who acted.", [
      "Which noun turns the action in “The council approved the plan” into a thing to discuss?|approval|approved|approvingly|approves|Approval names the action or decision, as in the council’s approval of the plan.",
      "“After the removal of the fence, access improved.” Which version names the workers and uses an active verb for removal?|After workers removed the fence, access improved.|After the fence was removed, access improved.|The removal of the fence improved access.|Improved access followed the fence’s removal.|Workers did the removing. The verb removed puts their action directly into the sentence.",
      "Which version turns “The river rose rapidly” into a noun group without losing the speed?|the rapid rise of the river|the river rising slowly|the rise of the rapid river|the river rose rapidly|Rapid modifies rise, preserving how quickly the level changed. A rapid river could describe the current.",
      "What is lost when “Mira rejected the offer” becomes “The rejection came yesterday”?|The identity of the decision-maker|The fact that something was rejected|All reference to time|The idea that the event is finished|The noun rejection can stand without a named person. Yesterday adds time while Mira disappears.",
      "“The track was closed for repairs. This closure delayed the race.” What does closure do?|It names the previous event so the writer can discuss its effect|It introduces the result before the cause|It identifies the person who repaired the track|It replaces the need for a main verb in the second sentence|This closure packages the first sentence as the subject of delayed.",
      "Which edit makes “We conducted an investigation into the leak” shorter while keeping the investigators?|We investigated the leak.|The leak was investigated.|An investigation took place.|We discovered the leak.|Investigated takes the place of conducted an investigation into. Discovering a leak is a different action.",
      "Which word group is the subject in “The sudden disappearance of the birds puzzled us”?|The sudden disappearance of the birds|the birds|puzzled us|of the birds|The whole noun group names what caused the puzzlement. Its main noun is disappearance.",
      "Which rewrite keeps responsibility and makes the order of actions clear in “Lila checked the measurements before she cut the wood”?|Lila’s check of the measurements came before she cut the wood.|The cutting of the wood came before Lila’s check.|The measurements were checked after the wood was cut.|The check came before the cut, whoever made it.|Lila’s check ties the noun to the person, and before preserves the sequence."
    ]);

  lesson("grammar", "Adverbs and the reach of only",
    "Move one word at a time. Notice which action, person or quantity falls inside its meaning.", [
      "Which sentence makes clear that nobody except Mina solved the puzzle?|Only Mina solved the puzzle.|Mina solved only the puzzle.|Mina solved the puzzle only yesterday.|Mina almost solved the puzzle.|Only before Mina limits the people who solved it. The other positions limit the task or time.",
      "“The keeper counted almost fifty eggs.” Which statement matches the usual meaning?|The total fell just short of fifty|The keeper decided against counting|There were exactly fifty eggs|The total was well above fifty|Almost modifies fifty. Moving almost before counted would suggest the action came close to happening.",
      "Which version says the team practised on no day except Friday?|The team practised only on Friday.|Only the team practised on Friday.|The team nearly practised on Friday.|The team practised on Friday too.|Placing only before on Friday singles out the day.",
      "In “Fortunately, the door opened quietly”, which word comments on the whole event?|Fortunately|quietly|opened|door|Fortunately gives the writer’s judgement. Quietly describes the manner of opening.",
      "Which phrase tells us how often the action happens in “Twice a week, we carefully inspect the nets at dawn”?|Twice a week|carefully|at dawn|the nets|Twice a week gives frequency. At dawn locates the inspection within a day.",
      "What does “barely” suggest in “The last runner barely reached the finish before dark”?|The runner made it with very little time left|The runner stopped well before the finish|The runner finished early in the morning|The runner was prevented from finishing|Barely reached means just managed to get there. The time margin was very small.",
      "Which sentence uses “hard” to describe how someone worked?|The drummer practised hard.|The drummer hardly practised.|The drummer played a hard piece.|The hard drumsticks snapped.|Hard is an adverb meaning with effort here. Hardly means scarcely at all.",
      "Which sentence limits the number of books without singling out the borrowers?|We borrowed only three books.|Only our group borrowed three books.|We borrowed three books only yesterday.|We almost borrowed three books.|Only directly before three limits the amount to that number."
    ]);

  lesson("grammar", "Connecting ideas across paragraphs",
    "Name the relationship before you choose a link. Check that a pronoun or summary noun points to one clear idea.", [
      "“The hall was full. ___, several people watched from the doorway.” Which link signals a result?|Consequently|Nevertheless|For instance|Similarly|The lack of space leads to people standing outside. Consequently introduces that result.",
      "“The soil was dry. ___, the seedlings survived.” Choose the link that marks a surprising outcome.|Nevertheless|Therefore|In addition|For example|The survival runs against the expectation created by dry soil.",
      "“A few tools need no electricity. ___, a hand saw works without a power point.”|For example|In contrast|As a result|Meanwhile|The saw is a particular example of the general claim about tools.",
      "“Nadia sketched the bay while Arlo measured the tide.” Which word signals overlapping actions?|while|sketched|the|measured|While links events happening at the same time here. In other sentences it can mark contrast.",
      "“The first plan saves time. The second saves materials.” Which addition compares their different strengths most directly?|By contrast, the second saves materials.|As a result, the second saves materials.|For instance, the second saves materials.|In other words, the second saves materials.|Different benefits are being set against each other. Saving materials is a separate advantage.",
      "“The buses arrived late and the lift broke. This delayed the tour.” Which replacement makes both causes explicit?|These two setbacks delayed the tour.|This mechanical fault delayed the tour.|The late arrival delayed the tour.|That breakdown delayed the tour.|Two setbacks reaches back to both events. The other phrases pick out just one.",
      "Which sentence best bridges a paragraph on the cost of a new pool and one about its water use?|Construction is only one cost. Filling the pool also uses a scarce resource.|The builders will work for six weeks during the holidays.|The first pool opened near the railway station in June.|Swimming lessons can be booked in pairs on Mondays.|The bridge looks back to construction costs and points forward to the water needed to fill the pool.",
      "“Some pupils interviewed residents. Others did so by phone.” What does “did so” replace?|interviewed residents|some pupils|used a phone|other residents|Did so stands for the earlier action and its object, avoiding an exact repetition."
    ]);

  lesson("grammar", "Possession, contractions and shared ownership",
    "Decide who owns what. Try expanding a contraction before choosing an apostrophe.", [
      "One coach owns several whistles. Which label is correct?|the coach’s whistles|the coaches’ whistles|the coaches whistles|the coachs’ whistles|Start with the singular owner coach and add ’s. The number of whistles does not affect the apostrophe.",
      "Three teams share a storage room. Which phrase correctly shows possession by all three?|the teams’ storage room|the team’s storage room|the teams storage room’s|the teams’s storage room|Teams is already a plural ending in s, so its possessive form adds just an apostrophe.",
      "Which phrase shows that the drawings belong to several children?|the children’s drawings|the childrens’ drawings|the childrens drawings|the children drawings’|Children is already plural without an s ending. Add ’s to mark ownership.",
      "Maya and Arun own one tent together. Which phrase expresses joint ownership most clearly?|Maya and Arun’s tent|Maya’s and Arun’s tents|Maya and Aruns’ tents|Maya’s tent and Arun’s tent|For one shared tent put the possessive ending on the second name and keep tent singular.",
      "“___ too early to tell whether the foal will keep ___ white markings.”|It’s / its|Its / it’s|It’s / it’s|Its / its|The first space expands to it is. The second indicates markings belonging to the foal.",
      "“___ left a bag here, and ___ bag is it?” Choose the correct pair.|Who’s / whose|Whose / who’s|Who’s / who’s|Whose / whose|Who’s expands to who has in this question. Whose asks about ownership.",
      "Select the correct time expression for a delay lasting two weeks.|two weeks’ delay|two week’s delay|two weeks’s delay|two week delay’s|The delay is of two weeks. Put the apostrophe after the plural s. A two-week delay is another way to say it.",
      "Which sentence needs no apostrophe in any word?|Those folders are theirs.|Those folders arent ready.|The teachers bag is here.|Its going to rain.|Theirs is a possessive pronoun. Aren’t, teacher’s or teachers’, and it’s would each require an apostrophe in the other sentences."
    ]);

  lesson("grammar", "Editing for precision and meaning",
    "Read like an editor. Keep the facts and tone while removing uncertainty, repetition or a misleading comparison.", [
      "A notice says “Return all items back by Friday.” Which word can be removed without changing the deadline or the action?|back|all|Friday|by|Return already means bring or send back. Removing all could change the quantity required.",
      "“After feeding the dog, the bowl was washed by Ari.” Which edit makes Ari perform both actions?|After feeding the dog, Ari washed the bowl.|After the dog fed Ari, the bowl was washed.|The bowl fed the dog before Ari washed it.|After washing the bowl, Ari fed the dog.|Ari now follows the opening phrase and is the subject of washed. The order remains feeding then washing.",
      "A reporter writes “All forty pupils arrived.” The register shows thirty-eight arrivals and two absences. Which revision is both exact and concise?|Thirty-eight of the forty pupils arrived.|Nearly every single one of the pupils was there.|Forty pupils arrived except for a few.|Two pupils arrived before the other thirty-eight.|The fraction of the group is explicit and no arrival order is invented.",
      "Choose the least ambiguous way to say Jae used binoculars to see a bird.|Through binoculars, Jae spotted a bird.|Jae spotted a bird with binoculars.|Jae spotted a bird beside some binoculars.|A bird spotted Jae with binoculars.|The opening phrase tells the reader how Jae looked. With binoculars after bird could attach to either the bird or the action.",
      "Which edit keeps the comparison in “Our bus took less time than the train” and removes any doubt about what is compared?|Our bus took less time than the train did.|Our bus cost less than the train did.|Our bus left later than the train did.|Our bus took the same time as the train did.|Did stands for took. It keeps the comparison about duration without repeating the full verb phrase.",
      "The author wants a polite request, not a question about past behaviour. Which line works?|Could you please lower the blind?|Did you lower the blind yesterday?|Why did you lower the blind?|You lowered the blind, didn’t you?|Could you please is a conventional way to ask someone to act now.",
      "“Every one of the maps have a key, but the north arrow are missing on this map.” Which changes repair agreement without changing quantities?|have → has and are → is|have → has and arrow → arrows|one → ones and are → is|maps → map and are → is|Every one takes has, and this single north arrow takes is. Keep the quantities unchanged.",
      "Which concluding sentence keeps a cautious tone after just one successful trial?|The design worked once and needs further testing.|The design will work under all conditions.|Further testing is a complete waste of time.|The design failed to work in the first trial.|One success supports a limited claim. More evidence is needed before making a general prediction."
    ]);

  lesson("spelling", "When to double a consonant",
    "Say the final syllable aloud. A stressed final syllable ending in one short vowel and one consonant often doubles that consonant before a vowel suffix.", [
      "The umpire ___ that the ball had crossed the line.|admitted|admited|addmitted|admitid|Stress falls on mit. Double the final t before adding -ed to admit.",
      "The pianist is ___ a difficult piece tonight.|performing|performming|preforming|perfforming|Perform ends in two consonants, r and m. Add -ing without doubling m.",
      "The class ___ the shorter version of the play.|preferred|prefered|preffered|prefferred|Prefer ends in a stressed syllable, so the r doubles. The f stays single.",
      "The visitors were ___ a second chance to enter.|offered|offerred|ofered|offfered|Offer already has ff. Its last syllable is unstressed, so add -ed without an extra r.",
      "A sudden change ___ halfway through the experiment.|occurred|occured|ocurred|occurreed|Occur contains cc. Its stressed final syllable makes the r double before -ed.",
      "The volunteer was ___ directions to the late arrivals.|giving|givving|giveing|giiving|Drop the silent e from give before -ing. The base does not end in a bare v.",
      "The boat began ___ away from the jetty as the tide turned.|drifting|driffting|driftting|drifteing|Drift ends in the consonant pair ft. Add -ing to the complete base.",
      "The artist was ___ the outline of the face onto thin paper.|transferring|transfering|transfuring|transpherring|The verb transfer stresses fer. Double the final r before adding -ing."
    ]);

  lesson("spelling", "Keeping and changing final letters",
    "Check the letter before a final y. Also check whether a final e protects the sound of c or g.", [
      "Several ___ reported the broken streetlight.|families|familys|famillies|family’s|Family ends in a consonant plus y. Change y to i and add -es for the plural.",
      "The class is ___ three possible solutions to the puzzle.|trying|triing|tryying|tryeing|Keep the y before -ing to avoid writing consecutive i letters.",
      "The conductor ___ the passengers when the platform changed.|notified|notifyed|notifeid|notiffyed|Notify ends in consonant plus y. Replace y with i before adding -ed.",
      "The campers ___ the quiet walk along the ridge.|enjoyed|enjoied|enjoyyed|enjoyd|A vowel comes before the y in enjoy. Keep y and add -ed.",
      "The new strings made a ___ difference to the sound.|noticeable|noticable|noticeible|notiseable|Retain the e in notice before -able to preserve the soft c sound.",
      "The steep slope made the last section quite ___ for beginners.|challenging|challengeing|challanging|chalenging|The i in -ing keeps g soft, so the final e of challenge can go. Keep both l letters.",
      "The nurse made sure the patient was ___ on her side.|lying|lieing|lyeing|liying|For lie plus -ing, change the final ie to y before the suffix.",
      "The coach admired the team’s ___ to adapt at short notice.|willingness|willingnes|willingess|willingnesss|Keep willing intact and add -ness. The ending begins with n and closes with two s letters."
    ]);

  lesson("spelling", "Endings that sound like shun",
    "Find a related verb. Compare invent with invention, extend with extension and discuss with discussion.", [
      "The engineers asked for permission to begin ___ of the bridge.|construction|construcsion|construcshun|constructtion|Keep construct and add -ion. The t already belongs to the base.",
      "Our class held a lively ___ about the surprise ending.|discussion|discusion|discuscion|discusshion|Discuss ends with ss. Both letters remain when -ion is attached.",
      "The principal announced an ___ to the deadline.|extension|extention|extenssion|extenction|Extend changes its final d to s in extension. Compare expand and expansion.",
      "The young ___ tuned the violin before the performance.|musician|musition|musican|musicain|The person ending -ian joins music to give musician. The c comes from music.",
      "A moment of ___ followed the conflicting instructions.|confusion|confution|confussion|confusian|Remove the e from confuse before -ion. Keep its single s.",
      "The committee’s final ___ was to repair the roof.|decision|decission|decicion|desicion|Link decide and decision. The first c stays and the d near the end changes to s.",
      "The rescue team paused to check the exact ___ of the boat.|position|posision|possition|posittion|Break position into po-si-tion. The middle s and the t each occur once.",
      "The magician created the ___ of a floating coin.|illusion|ilusion|illussion|illution|The beginning is ill- with two l letters. The ending is -sion with one s."
    ]);

  lesson("spelling", "Adjectives ending in -ous",
    "Listen for the unstressed ending. Look for changes to the base before you add -ous, -ious or -eous.", [
      "Our neighbour made a ___ donation to the library fund.|generous|generious|genorous|generouse|Generous shares the stem gener- with generosity. Add -ous with no final e.",
      "The puppy gave the unattended sandwich a ___ glance before stealing it.|mischievous|mischievious|mischevious|mischivous|The ending follows mischiev-. There is no extra i between v and ous.",
      "The guide was ___ enough to test the ice from the shore first.|cautious|cautous|cautios|cautionus|Compare caution and cautious. Replace the final -ion of caution with -ious after caut.",
      "The award honoured a ___ rescue during the storm. Choose the adjective related to courage.|courageous|couragous|courageus|couragious|Keep the e in courage to preserve the soft g before -ous.",
      "The old factory gave off a ___ smell that reminded us of rotten eggs.|hideous|hidious|hideus|hiddeous|Hideous has the vowel sequence eou before the final s. Say hid-e-ous slowly.",
      "Several ___ plants grew in the abandoned courtyard.|poisonous|poisonious|poisounous|poisenous|The base poison is complete before -ous. The first vowel pair is oi.",
      "The actor became ___ for playing a detective in a long-running series.|famous|fameous|famouse|fammous|Drop the final e of fame before -ous. The m remains single.",
      "The audience fell silent at the ___ sound from behind the curtain.|mysterious|mystirious|mystereous|mysteryous|Mystery keeps its first y but changes the final y to i before -ous."
    ]);

  lesson("spelling", "Prefixes that meet a root",
    "Remove the prefix mentally. A double letter can appear when the last letter of the prefix meets the first letter of the base.", [
      "The final paragraph was ___ to the topic and had to be cut.|irrelevant|irelevant|irrelevent|irrellevant|Add ir- to relevant. The two r letters meet and the ending stays -ant.",
      "The tiny print was ___ even under a bright lamp.|illegible|ilegible|illegable|illlegible|The negative prefix il- meets the l in legible. Keep the ending -ible.",
      "The referee was ___ and treated both teams fairly.|impartial|inpartial|immpartial|impartcial|The negative prefix becomes im- before the p in partial. Impartial means fair.",
      "It seemed ___ that a whole bridge could fit inside that box.|impossible|inpossible|imposible|impossable|Combine im- with possible. Keep the double s and the -ible ending.",
      "The crowd began to ___ when the scores were announced incorrectly.|disagree|dissagree|disaggree|disagrea|Dis- joins agree without a repeated s or g. The two e letters stay.",
      "A faulty compass can ___ a walker on an unfamiliar trail.|mislead|misslead|misleed|misled|Mis- adds the idea of going wrong to lead. After can use lead, not the past form led.",
      "The message was ___, so two groups turned up on different days.|misunderstood|missunderstood|misunderstoud|misunderstode|Attach mis- to understood. The past form still ends in stood.",
      "A bright purple sky looked ___ in the otherwise realistic painting.|unnatural|unatural|unnaturel|unnaterual|Un- meets natural, giving nn. Keep the final -al from natural."
    ]);

  lesson("spelling", "Silent letters and unusual clusters",
    "Use related words to recover a silent letter. Where that fails, learn the letters as a small visual group.", [
      "The castle was built on a small rocky ___ off the coast.|island|iland|iseland|islelend|Remember the silent s after i. The last four letters spell land.",
      "The plumber tightened the pipe with a ___.|wrench|rench|wrenche|whrench|The initial w is silent in wr-, as in wrist and write.",
      "A single ___ of bread lay beside the empty plate.|crumb|crum|crumm|crumbe|Crumb ends in a silent b. Crumble makes the b easier to hear.",
      "There was no ___ that the missing key belonged to the caretaker.|doubt|dout|dowt|doubht|The b in doubt is silent. Remember the group oubt, also seen in doubtful.",
      "The climbers began their ___ down the mountain at dawn.|descent|desent|decent|dissent|Descent means movement down. Descend helps recover the sc. Dissent means disagreement.",
      "The pianist kept a steady ___ throughout the piece.|rhythm|rythm|rhythym|rhythem|Start with rh, use y as the vowel and end with thm. There is no e before m.",
      "The new museum was built to a striking modern ___.|design|desine|dezign|desighn|The silent g in design is easier to hear in designate.",
      "The builder marked the exact position of each support ___ with chalk.|column|colum|collumn|colomn|A column ends in a silent n. The n can be heard in columnist."
    ]);

  lesson("spelling", "Homophones in context",
    "Say the sentence with a short definition in the gap. Use the meaning to decide which spelling belongs there.", [
      "The school ___ will present the awards at assembly.|principal|principle|principals|principles|A principal can lead a school. A principle is a rule or belief.",
      "The pilot asked whether the ___ would clear by noon.|weather|whether|wether|wither|Weather refers to conditions outside. Whether introduces a choice, as it does earlier in this sentence.",
      "The cook mixed the ___ with water to make dough.|flour|flower|floury|flowery|Flour is the ground ingredient in dough. A flower is the blooming part of a plant.",
      "The actor had to pause in the middle of the opening ___ of the play.|scene|seen|seeing|seem|Scene names part of a play. Seen is a form of the verb see.",
      "We could hear the distant ___ of a church bell across the valley.|peal|peel|plea|pale|A peal is a ringing sound. Peel is the outer skin of fruit or the act of removing it.",
      "We worked in ___ until the neighbours began drilling next door.|peace|piece|peas|pease|Peace means quiet here. A piece is a portion of something.",
      "A seam came loose at the ___ of the dancer’s costume, just above the hips.|waist|waste|west|wist|Waist is part of the body. Waste can mean unwanted material.",
      "The coastal town has a small fishing ___ with boats moored along it.|quay|key|queue|cue|A quay is a landing place for boats. It sounds like key."
    ]);

  lesson("spelling", "Australian usage and easily confused words",
    "In Australian English some nouns end in -ce while the matching verbs end in -se. Decide what job the missing word does.", [
      "The team will ___ serving before tomorrow’s match.|practise|practice|practises|practices|Will requires a verb. In Australian English practise is the verb and practice is the noun.",
      "Our choir has an extra ___ after lunch.|practice|practise|practised|practising|An extra signals a noun. The noun practice ends in -ice.",
      "The driver showed her ___ at the counter.|licence|license|licenced|licensing|In Australian English the document is a licence, a noun ending in -ce.",
      "The council may ___ another ferry operator next year.|license|licence|licenses|licensed|After may use the base verb license. The noun for the permit ends in -ce.",
      "Could you ___ me on the most suitable route?|advise|advice|advises|advised|Advise is the verb and has a z sound at the end. Advice is the noun.",
      "Engineers will ___ a way to lower the bridge safely.|devise|device|devices|devised|Devise means invent or plan. A device is a thing made for a purpose.",
      "Pens, envelopes and writing paper are all items of ___.|stationery|stationary|stationeries|stationing|Stationery means writing materials. Stationary describes something that is still.",
      "The teacher asked us to ___ the source beneath the quotation.|cite|sight|site|side|Cite means name a source. Site means a location and sight relates to seeing."
    ]);

  lesson("spelling", "Choosing -able and -ible",
    "Look for a base word and related nouns. Some families change their stem, so check the whole word as well as the ending.", [
      "The fragile display case was easily ___, so we moved it away from the door.|breakable|breakible|brakeable|breakabel|The base break remains intact before -able. Brake is a different word.",
      "The muddy track was no longer ___ to wheelchairs.|accessible|accessable|accesible|acessible|Keep both c letters and both s letters of access. This word takes -ible.",
      "The stain was barely ___ under ordinary light, yet the camera could detect it.|detectable|detectible|detecable|detectabel|The full verb detect is followed by -able. Keep its final t.",
      "After a long climb, we enjoyed a ___ view of the valley.|remarkable|remarkible|remarcable|remarkabel|A view worth remarking on is remarkable. Add -able to remark.",
      "The coach wanted a ___ timetable that could change with the weather.|flexible|flexable|fleksible|flexibel|Link flexible to flexibility. Both keep the x and the i immediately after it.",
      "The art teacher asked for ___ paint that could be rinsed out of clothes.|washable|washible|washeable|woshable|Wash plus -able gives washable. No extra e is needed.",
      "Each team is ___ for returning its borrowed equipment.|responsible|responsable|responcible|resposible|Responsibility helps you remember the s and the i in responsible.",
      "The sudden drop in temperature was almost ___, even with a thick coat.|unbearable|unbareable|unbearible|unberable|Bear here means endure. Put un- before bear and -able after it."
    ]);

  lesson("spelling", "Nouns ending in -ance and -ence",
    "Match each noun to its adjective or verb. Use the family to recover letters that sound very faint.", [
      "The long journey tested the hikers’ ___ and strength.|endurance|endurence|endurants|endurrance|Endure loses the final e before -ance. The r stays single.",
      "The border between the two colours was so faint that we could hardly see the ___.|difference|differance|diffrence|diference|Different and difference share differ-. Change the final -ent to -ence.",
      "Regular ___ keeps the old railway clock working.|maintenance|maintainance|maintenence|maintainence|Maintain changes to mainten- in maintenance. Then add -ance.",
      "The witness gave a detailed account in the ___ of a lawyer.|presence|presance|pressence|prezence|Present and presence both start with pres-. The noun ends in -ence.",
      "The judges praised her ___ when repeated attempts failed.|persistence|persistance|persisstence|percistence|Persistent ends in -ent. Change that ending to -ence for the noun.",
      "The committee agreed on the ___ of protecting the wetland.|importance|importence|importanse|importants|Important and importance keep -ant and -ance in the same family.",
      "We waited in complete ___ for the curtain to rise.|silence|silance|silents|sillence|Silent becomes silence. The single l is followed by -ence.",
      "The club voted on whether to allow late ___ to the competition. Choose the word meaning admission.|entrance|entrence|enterance|entranse|Enter changes to entr- in entrance. Finish with -ance."
    ]);

  lesson("spelling", "Unusual plurals and unchanged forms",
    "Look for number clues. Some plurals change a vowel, some change an ending and some keep the singular form.", [
      "Two different ___ of the poem appeared in the journal. Use the plural of analysis.|analyses|analysises|analysis|analysies|Analysis ends in -is. Its plural changes that ending to -es, giving analyses.",
      "The judges used three ___ to score each performance. Use the plural of criterion.|criteria|criterions|criterias|criterion|For this judging term, the usual plural replaces -on with -a. Criteria already refers to more than one.",
      "Both ___ of the steep roof needed replacing. Use the plural of half.|halves|halfs|halfes|halve’s|Half changes f to v before the plural -es. Compare leaf and leaves.",
      "The photographer checked both ___ before leaving. Use the plural of lens.|lenses|lens|lense|lens’|Lens already ends in s. Add -es to form the plural.",
      "Six ___ took shelter beside the fence. Use the plural of sheep.|sheep|sheeps|sheep’s|sheepes|The plural of sheep has the same spelling as the singular. Six shows the number.",
      "The museum displayed three old ___ from different families. Use the plural of piano.|pianos|pianoes|piano’s|pianose|Piano adds just s. Compare tomatoes, which takes -es.",
      "The laboratory keeps several ___ of fungi. Use the plural of species.|species|specieses|specie|specie’s|Species is the same for one kind and for several kinds.",
      "Two separate ___ blocked the road after the storm. Use the plural of crisis.|crises|crisises|crisis|crisees|Change the final -is to -es, just as in analysis and analyses."
    ]);

  lesson("spelling", "Greek and Latin building blocks",
    "Split a long word into meaningful parts. Check both spelling and meaning before you decide.", [
      "A scientist who studies living things is a ___.|biologist|bioligist|biologest|byologist|Bio relates to life. Change the end of biology to form biologist.",
      "The instrument used to measure temperature was a ___.|thermometer|thermometre|thermometor|thermometerre|Thermo relates to heat. A measuring instrument uses -meter even where the unit of length is written metre.",
      "The writer told her own life story in an ___.|autobiography|autobiogrophy|autobiografy|otobiography|Auto means self, bio means life and graph relates to writing. Keep ph in biography.",
      "The ancient town received water through a stone ___.|aqueduct|aquaduct|aqueduck|acqueduct|Aqueduct combines a water root with duct, a channel. Notice the e between aqu and duct.",
      "The teacher asked us to arrange the events in ___ order, earliest first.|chronological|cronological|chronalogical|chronologicle|Chrono relates to time. Start with chr and finish with -logical.",
      "The underwater vessel was a research ___.|submarine|submerine|submarrine|submarene|Sub means under and marine relates to the sea. Keep marine after the prefix.",
      "A map of the world appeared in our ___ textbook.|geography|geografy|geogrophy|jeography|Geo refers to Earth and -graphy uses ph. Keep the two g letters with different sounds.",
      "A figure with eight straight sides is an ___.|octagon|octogon|octagan|oktagen|Oct signals eight. The middle vowel in octagon is a, and the word ends in gon."
    ]);

  lesson("spelling", "Unstressed vowels and hidden syllables",
    "Slow down and look for vowels that disappear in quick speech. Break the word into parts before checking it.", [
      "The school ___ lists the date of every excursion.|calendar|calender|calandar|callendar|A calendar for dates ends in -dar. The middle syllable uses e.",
      "The first paragraph should introduce the main idea in a ___ sentence. Choose the word meaning distinct or apart.|separate|seperate|seperete|separete|Remember the two a letters in the middle of separate. Think sep-a-rate.",
      "The principal appointed a ___ to take notes at the meeting.|secretary|secratary|secretery|secrtary|Keep secret at the start and finish with -ary. The second e can sound very weak.",
      "She described the walk as a ___ experience that she would always remember.|memorable|memerable|memorible|memmorable|Link memorable to memory. Keep memor- before -able.",
      "The audience gave the young violinist a ___ round of applause. Choose the word meaning unusually impressive.|tremendous|tremendos|tremandous|tremmendous|Break it into tre-men-dous. Keep both e letters and finish with -ous.",
      "The library sits directly ___ the railway station, across the street.|opposite|opposit|oppossite|oposite|Opposite begins with opp-, has only one s and ends in -ite.",
      "The explorer carried a small ___ for looking up unfamiliar words.|dictionary|dictionery|dictionry|dictonary|Keep diction intact, then add -ary. The a can be difficult to hear.",
      "The drummer made a ___ effort to play more softly. Choose the word meaning intentional.|deliberate|delibrite|delibberate|delibarate|Think de-lib-er-ate. The unstressed e after b is easy to miss."
    ]);

  lesson("spelling", "Words from science and geography",
    "Visualise a diagram, then use the subject meaning and the parts of the word to check your spelling.", [
      "Water changing from a liquid to a gas at the surface is called ___.|evaporation|evaperation|evapouration|evaporration|Think evaporate and evaporation. This family uses evapor- even where the noun vapour contains ou.",
      "Droplets formed on the cold glass through ___.|condensation|condencation|condansation|condensasion|Start with condense, drop the last e and add -ation.",
      "The living things in a pond and their surroundings form an ___.|ecosystem|ecosytem|ecosistem|eccosystem|Eco- joins system. Keep the y and both s letters in system.",
      "The imaginary line halfway between the poles is the ___.|equator|equater|equetor|equaitor|Equator starts with equ-, like equal, and ends in -ator.",
      "The guide measured the ___ of the mountain summit above sea level.|altitude|altatude|alltitude|altitute|Altitude has one l and ends in -tude. Think al-ti-tude.",
      "The diagram showed the ___ of blood around the body.|circulation|cerculation|circulasion|circluation|Keep circul- from circulate. The middle syllable contains u and the ending is -ation.",
      "The earthquake caused strong ___ that shook the windows. Use the plural of vibration.|vibrations|viberations|vibrasions|vibratons|Vibrate loses the e before -ion. Add s for more than one vibration.",
      "The rock broke into tiny ___ that settled at the bottom. Choose the word for small pieces of matter.|particles|particals|particels|partickles|The ending of particle is -icle, like the end of article. Add s for the plural."
    ]);

  lesson("spelling", "Word families with a changing stem",
    "Compare the base and the new word letter by letter. Listen for a stress shift that can disguise their relationship.", [
      "The path grew narrower as we measured its ___. Use the noun related to wide.|width|wideth|withd|witdh|Wide loses e before -th. Keep d before th in width.",
      "The bridge must have enough ___ to support a bus. Use the noun related to strong.|strength|strenght|strenth|strongth|The vowel changes from o to e. Keep the g before th in strength.",
      "The students measured the ___ of the shadow at noon. Use the noun related to long.|length|lenght|lenth|longth|Long changes to leng- before -th. The last three letters are gth.",
      "The council held a public ___ about the new park. Use the noun related to consult.|consultation|conseltation|consultasion|consulltation|Keep consult and add -ation. The t at the end of the base remains.",
      "The editor asked for a new ___ to the magazine. Use the noun related to subscribe.|subscription|subscribtion|subscrition|subscripsion|Subscribe changes to subscript- before -ion. Notice how b becomes p.",
      "The rescue team reacted with great ___. Use the noun related to urgent.|urgency|urgancy|urgensy|urjency|The g stays in place. Replace the final t in urgent with cy.",
      "The scientist made a careful ___ between the two samples. Use the noun related to distinguish.|distinction|distingtion|distincshon|distiction|The related noun uses distinct plus -ion. Keep the n before ct.",
      "We admired the ___ of the stage set. Use the noun related to simple.|simplicity|simplecity|simplicety|simplisity|Simple becomes simplic- before -ity. The c sounds like s here."
    ]);

  lesson("spelling", "Proofreading real-word traps",
    "Every choice is a real word. Substitute a definition, check the grammar and read the full sentence once more.", [
      "The new path will ___ cyclists to avoid the busy road. Choose the word meaning make it possible for.|enable|unable|enables|enabled|Enable is a verb meaning make possible. Will takes the base form.",
      "The winner had to ___ the prize before the office closed. Choose the word meaning collect as a right.|claim|climb|calm|clam|Claim means ask for or take something due to you. Look for the ai pair.",
      "The museum will ___ an old machine so visitors can see how it works. Choose the word meaning put on show.|display|displace|delay|deploy|Display means show. Displace would mean move something from its usual position.",
      "The long walk had an ___ effect on the tired group. Choose the word meaning unfavourable.|adverse|averse|advise|advert|An adverse effect is harmful or unfavourable. Averse describes someone unwilling to do something.",
      "From the footprints, the ranger could ___ that two animals had passed. Choose the word for drawing a conclusion.|infer|imply|refer|defer|Readers or observers infer from clues. A writer or sign can imply something indirectly.",
      "We needed to ___ the wide gap between the two tables. Choose the verb meaning span.|bridge|badge|barge|budge|To bridge a gap is to connect the two sides. Budge means move slightly.",
      "The mayor gave a brief ___ to the visitors before opening the exhibition. Choose the word for a speech.|address|access|assess|excess|An address can be a speech. It begins with a followed by two d letters.",
      "The travellers needed a ___ of blankets for the cold night. Choose the word meaning an extra supply kept for later.|reserve|reverse|rehearse|resolve|A reserve is a supply held back. Reverse changes the order or direction of something."
    ]);
  window.Year6Extension = {grammar, spelling};
})();
