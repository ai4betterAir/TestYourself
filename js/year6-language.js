// Each five-week sequence includes a sentence workshop and a related word study.
(() => {
  const units = [];
  function unit(t, learn, grammar, spelling) {
    const qs = grammar.map(row => {
      const [ask,a,b,c,d,why] = row.split('|');
      return [ask,[a,b,c,d],0,why];
    });
    const exercises = spelling.map(row => {
      const [text,answer,b,c,d,hint] = row.split('|');
      return {text,ask:'Which word fits the meaning and spelling?',answer,options:[answer,b,c,d],why:hint};
    });
    units.push({grammar:{t,learn,qs},spelling:{t:t+' · Word study',learn:'Use the meaning and the word family. Explain why one tempting alternative fails.',exercises,words:exercises.map(q=>q.answer)}});
  }
  unit('Clauses and viewpoint','Locate the main clause. Check what a dependent clause adds and when each event takes place.',[
    'Which clause can stand alone in “Although the house leaned, the door still closed”?|The door still closed|Although the house leaned|Although the house|Still closed|The subject and complete verb express a whole idea without a subordinating word.',
    'In “Dad, who usually decided everything, waited”, what does the embedded clause add?|His usual behaviour|The reason for the flood|The place he waited|A second command|The clause describes Dad and makes this pause surprising.',
    'By the time the paint arrived, the water ___ away. Which form marks an earlier completed action?|had drained|will drain|is draining|has drained|Past perfect places the draining before the past arrival.',
    'Which sentence handles direct speech correctly?|“Leave this bit,” I said.|“Leave this bit” I said.|“Leave this bit, I said.”|“Leave this bit.” i said.|The comma belongs inside the quotation and the reporting clause stays outside.',
    'Which opening signals a concession rather than a cause?|Although the wall was dry|Because the wall was dry|Since the damp caused damage|As a result of the flood|Although sets an expectation that the main clause may overturn.'
  ],[
    'A clue you can see is ___.|visible|visable|visibel|vissible|Link visible with vision. The ending is -ible.',
    'Dad gave no ___ for his silence.|explanation|explaination|explanasion|explination|The vowel changes between explain and explanation.',
    'The house needed major ___.|repairs|repaires|repares|repair’s|A plural noun needs s here, with no apostrophe.',
    'A strip of tape was ___.|necessary|neccessary|necesary|nessessary|Use one c and two s letters.',
    'The line was ___, far from straight.|irregular|iregular|irreguler|inregular|The negative prefix ir- joins regular. Keep both r letters.'
  ]);
  unit('Sound, form and register','Match sentence length and word choice to the purpose of a poem or a formal record.',[
    'Which line gives a non-human object a human action?|The platform held its breath.|The platform was long.|We held our breath.|The train left at six.|Holding its breath gives the platform a human response.',
    'Which pair uses alliteration most clearly?|silver suitcase|metal wheels|copper wire|grey steam|Silver and suitcase both begin with the same s sound.',
    'What is deliberately missing from the spoken fragment “Your bag.”?|A finite verb|A noun|A possessive determiner|A reference to an object|A listener supplies the implied instruction from context.',
    'Which version belongs in a formal log?|A passenger reported a fault.|Someone kicked up a fuss.|What a dreadful racket!|We all felt awful.|Reported describes an observable action without judging the passenger.',
    'Which word links two results that contrast? “The sound failed. ___, the board worked.”|However|Therefore|Similarly|Consequently|However marks a contrast. The working board was not a result of the sound failure.'
  ],[
    'A worker made an ___ over the speaker.|announcement|announcment|anouncement|announsement|Keep the e of announce before -ment.',
    'The train stood ___ at the platform.|stationary|stationery|stationery’s|stationnary|Stationary means still. Stationery means writing materials.',
    'The words were barely ___.|audible|audiable|audabel|audibal|The root aud relates to hearing. Use -ible.',
    'The poem uses deliberate ___.|repetition|repeatition|repetion|repitition|Listen for the changed middle syllables in repeat and repetition.',
    'The journey was a new ___.|experience|experiance|expereince|experiense|The noun ends in -ence.'
  ]);
  unit('Claims and cohesion','Test whether verbs match the evidence. Trace pronouns and links between sentences.',[
    'Which statement is closest to an observation?|The counter recorded 42 entries.|The room was perfect.|Everyone loved the chairs.|The club is obviously right.|A counter reading can be checked without asking for an opinion.',
    'Which verb best expresses a possible cause?|may have influenced|certainly caused|proved|guaranteed|May allows room for other explanations.',
    '“Jo told Pat that she had counted twice.” What is unclear?|Who counted twice|Whether anyone spoke|How many times|The tense of told|Both names could be the person referred to by she.',
    '“Chess moved indoors. This change affected visits.” What does “This change” refer to?|Moving chess indoors|Buying more books|The storm|The opening time|The noun phrase summarises the previous sentence.',
    'Which version removes needless repetition without changing the meaning of “Each individual pupil voted once”?|Each pupil voted once.|Pupils voted often.|One pupil voted.|All votes counted.|Each already singles out a pupil. Individual repeats that work.'
  ],[
    'Could weather ___ the count?|affect|effected|affects|affective|After could, use the base verb affect, meaning influence.',
    'The new timetable had an ___ on visits.|effect|affecting|effects|effective|The article an points to a singular noun meaning result.',
    'The pupils made a ___.|recommendation|reccomendation|recomendation|recommondation|Recommend has one c and two m letters.',
    'A fair test needs good ___.|evidence|evidance|evidense|evidents|Connect evident to evidence.',
    'The club counted each ___ once.|visitor|visiter|visittor|visitour|Visit takes the person ending -or.'
  ]);
  unit('Precision and voice','Track the action, the doer and the object. Explain what a sentence puts first.',[
    'Which verb gives a precise direction for a test?|Measure|Do|Handle|Try|Measure asks for a quantity that others can compare.',
    'Which link gives a result? “The moth blocks more rays. ___, the shadow widens.”|Consequently|In contrast|Meanwhile|For instance|Consequently signals that the second idea follows from the first.',
    'Which passive sentence preserves “Mia moved the screen”?|The screen was moved by Mia.|The screen moves Mia.|Mia was moved by the screen.|The screen will be moved by Mia.|Keep the past tense and make the original object the new subject.',
    'Which sentence uses agreement correctly?|The width of both wings is fixed.|The width of both wings are fixed.|The widths is fixed.|Both wings is fixed.|The head noun width is singular even beside the plural wings.',
    'Which revision turns “we measured the shadow” into a noun group?|our measurement of the shadow|we will measure it|measuring carefully, we stopped|the shadow grew|Measurement names the action so the whole group can act as a subject.'
  ],[
    'Check the ___ between the objects.|distance|distence|distants|distanse|Distant and distance share the same beginning.',
    'They wrote a clear ___ of the test.|description|discription|describtion|descripsion|Describe changes its b to p before -tion.',
    'Make a careful ___.|measurement|measurment|mesurement|meassurement|Keep the e in measure before -ment.',
    'Repeat the test for greater ___.|accuracy|acuracy|accurasy|accuracey|The noun from accurate ends in -acy.',
    'Compare the two ___ of light.|sources|sauces|sorces|source’s|A source is an origin. Use its regular plural.'
  ]);
  unit('Reporting and attribution','Separate a source’s words from your own. Use tense, punctuation and reporting verbs carefully.',[
    'Which phrase clearly attributes a claim?|According to Ellis,|Without a doubt,|It is obvious that|As everyone knows,|A named source lets the reader check who made the claim.',
    'Change “I remember the thread,” Ellis said, into reported speech with tense backshift.|Ellis said they remembered the thread.|Ellis said I remember the thread.|Ellis asked about thread.|Ellis will remember it.|The pronoun refers back to Ellis and the tense moves into the past.',
    'Which phrase shows a hall used by several builders and belonging to them?|the builders’ hall|the builder’s hall|the builders hall’s|the builder hall|Form the plural builders, then add the apostrophe for possession.',
    'Which verb accurately reports a personal memory without calling it proof?|recalled|verified beyond doubt|guaranteed|disproved|Recalled identifies a memory and leaves room to check it.',
    'Which phrase introduces a difference between sources?|Unlike the caption,|In the same way,|For example,|As a result,|Unlike makes a direct contrast with the caption.'
  ],[
    'The museum kept the original ___.|receipt|reciept|receit|reseipt|Notice the silent p and the order ei.',
    'The cloth was stitched by a ___.|volunteer|volonteer|volenteer|voluntear|Keep the -eer ending in volunteer.',
    'Each ___ wrote a label.|historian|historien|historyan|hystorian|History becomes historian with the ending -ian.',
    'The source was difficult to ___.|identify|identafy|identifie|iddentify|The verb ends in -ify.',
    'The ___ agreed to pay.|committee|commitee|comittee|committe|Committee has three pairs of double letters.'
  ]);
  unit('Argument and audience','Choose the strength of a claim. Use concession and questions without distorting a source.',[
    'Which word most clearly reveals approval?|visionary|proposed|recorded|dated|Visionary praises the plan. The other words can simply describe it.',
    'Which connective acknowledges a difficulty before defending a position?|Although|Therefore|Because|Whenever|Although allows a writer to concede a difficulty without accepting the conclusion.',
    'Which instruction is polite and precise?|Please walk your bike for the marked 60 metres.|Be sensible.|No silly riders!|Try to act better.|The request gives a specific action and distance without insult.',
    'Which is a neutral question?|How long did the walk take?|Why was the walk so awful?|Surely nobody enjoyed that?|Who designed this useless path?|A neutral question does not supply a judgement in advance.',
    'Where does a colon introduce a list after a complete statement?|We need two facts: cost and time.|We need: cost and time.|The two: facts are here.|We: need two facts.|The words before the colon can stand alone and announce what follows.'
  ],[
    'The committee asked for practical ___.|advice|advise|advises|advized|Advice is a noun. Advise is a verb.',
    'The safest ___ is still unclear.|route|root|rouute|routte|Route names a way from place to place.',
    'A ___ will inspect the path.|surveyor|surveyer|survayor|surveior|Add -or to survey.',
    'The groups reached an ___.|agreement|agreemant|agrement|agreeement|Keep agree intact before -ment.',
    'The two letters gave ___ accounts.|different|diferent|differrent|differant|Differ takes -ent. Keep both f letters.'
  ]);
  unit('Dramatic language','Read directions and dialogue together. Decide what pauses, interruptions and shifts in tense achieve.',[
    'In “Put it on”, why can Asha make a joke?|The pronoun has no object named in that line.|The verb is past tense.|On is a noun.|Asha is outside.|The intended object must be inferred, so she can choose another one.',
    'What does the dash at the end of Kit’s unfinished line signal?|An interruption|A list of props|A change of location|A complete explanation|The stage cue cuts off an unfinished thought.',
    'Choose the opening that correctly modifies Kit.|Holding the letter, Kit stepped out.|Holding the letter, the curtain opened.|Holding the letter, the bell rang.|Holding the letter, the stage was dark.|The subject immediately following the phrase must be the person holding the letter.',
    'Which line uses a comma for direct address?|Kit, wait for the bell.|Kit waited, for the bell.|The bell, rang.|Wait for, the bell Kit.|The name is separated because Kit is being spoken to.',
    'Which sentence links two complete, closely related thoughts correctly?|Kit stepped out; Asha waited.|Kit stepped out; while waiting.|When Kit stepped out; Asha waited.|Kit; stepped out and waited.|Each side of the semicolon has an independent clause.'
  ],[
    'The group held a final ___.|rehearsal|rehersal|rehearsel|rehearsle|Replace the final e of rehearse with -al.',
    'The ___ watched in silence.|audience|audiance|audiense|audients|The word for listeners ends in -ence.',
    'It was an excellent ___.|performance|performence|preformance|performanse|Add -ance to perform.',
    'The stage was ___ empty.|completely|completly|compleatly|completeley|Keep complete before adding -ly.',
    'Asha offered a simple ___.|solution|solusion|sollution|soloution|The ending -tion makes the final shun sound.'
  ]);
  unit('Synthesis and qualification','Check what each number refers to. Combine claims without making them stronger than the evidence.',[
    'Which caption is accurate for a dash on the map?|Site not visited|No animals present|Zero calls heard|Recording failed|A missing measurement is not an observed zero.',
    'Choose the most careful claim.|Traffic may have masked calls.|Traffic removed every frog.|The north bank has no life.|The map proves extinction.|May signals a possible explanation that has not been proved.',
    'Which sentence makes a fair comparison?|Both teams recorded bursts over ten minutes.|One side recorded frogs and the other recorded minutes.|The busiest site is always best.|Nothing ever changes.|A comparison needs the same unit and observation period.',
    'Which sentence uses parallel verb forms?|Record the time, note the weather and count calls.|Record the time, noting weather and calls were counted.|Recording time, note weather and counts.|Record time, weather and counting calls.|All three instructions begin with base verbs.',
    'Which phrase links the library count to the frog survey by similarity?|In both investigations,|In spite of the difference,|In the following year,|By contrast,|In both signals a shared feature across the two cases.'
  ],[
    'Each site needs a separate ___.|observation|observasion|obserwation|observition|Observe loses its final e before -ation.',
    'The teams used ___ equipment.|identical|identicle|identecal|iddentical|The ending is -ical.',
    'The ___ of calls varied.|frequency|frequancy|frequensy|freqency|Frequent changes to frequency. Keep the u after q.',
    'Their report included a ___.|comparison|comparision|comparisson|compareson|Compare becomes comparison, ending in -ison.',
    'One survey is not ___ to settle the question.|sufficient|suficient|sufficent|sufficiant|Keep the double f and the ending -cient.'
  ]);
  window.Year6Language = units;
})();
