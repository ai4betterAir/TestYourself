// Original texts and simulated data for close reading. Keep the eight earlier warm-ups.
(() => {
  const texts = [];
  function text(t, learn, p, questions) {
    const qs = questions.map(row => {
      const [ask, answer, b, c, d, why] = row.split('|');
      return [ask, [answer, b, c, d], 0, why];
    });
    texts.push({t, learn, p, qs, group:'Close reading'});
  }

  text('The blue line', 'Track a repeated detail. When its meaning changes, look for a change in the narrator too.',
`By the time the neighbours arrived with rollers, I had drawn a blue line around the room. At the door it came almost to my shoulder. Under the window it sloped towards the floor. I had used the good pencil, the one Dad kept for marking tiles.

“Straight enough for you?” I asked.

Dad put the lid back on the paint. “You tell me.”

That was the trouble with Dad lately. Once he could have told you exactly how many bags of cement a job would take, right down to the last half bag. Now every question came back like a tennis ball.

We had spent six weeks in the flat above the bakery. Each morning I woke to the smell of hot bread and, for a second or two, felt lucky. Then I would remember our chairs lying on their sides in the garden, all pointing the same way.

Mrs Tran held a roller out to me. “Start with the marks. They can show through two coats.”

I covered the line under the window. It took three strokes. The water had done that bit in less time, I thought. At the door I stopped. Behind it were pencil marks from every birthday since I could stand. The blue line crossed my name halfway between nine and ten.

“Can we leave this strip?”

Dad picked up a roll of tape. He waited for me to show him where to put it.

That evening, as we washed the brushes, I noticed something. The line I had traced had risen towards the door because the whole house leaned a little. I reached for the ruler to straighten it.

Then I put the ruler away.

On moving day Dad brought out the good pencil. We stood with our backs to the door, first me and then him. He had grown, I told him, at least half a centimetre. For once he didn't ask me what I thought.`, [
    'What has most likely kept the family away?|A flood damaged the house|The bakery needed workers|The house had no windows|A planned extension ran late|Water marks and chairs swept in the same direction connect the two scenes.',
    'Why does the narrator briefly feel lucky?|A pleasant smell comes before the memory of damage|The neighbours have finished|The family owns the bakery|The chairs are safe indoors|The order of the two thoughts matters. Pleasure lasts only until the memory returns.',
    'What does the tennis ball comparison suggest?|Dad returns decisions to the speaker|Dad used to play professionally|Answers arrive too slowly|The narrator wants to go outside|Each question comes back instead of being settled by Dad.',
    'Which detail best supports the idea that Dad trusts the narrator’s judgement?|He waits for directions with the tape|He once counted cement bags|He keeps a pencil for tiles|He brings out a ruler|Waiting gives the narrator control over what to keep.',
    'Why keep the line uneven?|Its shape records what actually happened|The ruler is broken|The roller cannot reach it|The tape has run out|The line joins a record of growing up. Making it neat would change that record.',
    'Which description best explains the ending?|A familiar ritual returns with the roles reversed|Dad has forgotten the birthday marks|The family decides to leave again|The narrator regrets saving the strip|The child now measures the adult. The gentle joke suggests renewed ease.'
  ]);

  text('Two departures', 'Read the poem aloud twice. Compare what a traveller notices with what the station records.',
`A • Platform four

At six the station shakes itself awake.
A shutter rattles up. A kettle sings.
A suitcase with a wheel that will not turn
writes one long scratch across the morning.

My brother folds his ticket into squares.
He used to fold a boat from anything,
but now the corners must be made to meet,
again, again, until the paper tears.

The speaker swallows half the town we need.
A silver door slides sideways into blue.
I have a speech about the friends he'll make.

I say, “Your bag.”

He lifts it through the narrowing strip of light.
His empty hand comes back to wave at me.
The rails keep humming when the train has gone.
I wait until the sound has gone as well.

B • Station log

06.00 — East entrance opened. Food kiosk serving.
06.08 — A passenger reported that part of the announcement could not be heard on platform four. The destination remained visible on the board.
06.12 — Northbound train departed on schedule. All doors operational.
06.16 — Inspection found a long mark on the surface beside the kiosk. No loose tiles. Cleaning requested.
06.20 — Sound check completed. Please log any further reports with the platform number and time.

The morning supervisor used the log to prepare a handover for the next shift. Only faults still needing attention were copied onto the handover sheet.`, [
    'What links the scratch to the station log?|The suitcase likely made the reported mark|The kettle damaged the tiles|The cleaner scratched the train|The door fell off|A jammed wheel and a long surface mark are matching clues, although the log cannot prove the cause.',
    'What does the folded ticket most strongly suggest?|The brother may be anxious|He has forgotten how to read|He needs a smaller ticket|He intends to miss the train|Repeated precision and the tear contrast with his earlier playful folding.',
    'Why place “Your bag” on its own?|The small practical remark replaces a planned speech|It announces another train|It copies the station log|It identifies the destination|The space makes us notice what the speaker cannot bring themselves to say.',
    'How does “the speaker swallows” work?|A machine is given a human action to convey missing words|It proves the brother ate breakfast|It describes a ticket machine|It means the train arrived early|The log confirms that part of an announcement was lost.',
    'Which question could the log answer more reliably?|Was the departure on time?|What did the farewell mean?|Why did the ticket tear?|How close were the siblings?|Timekeeping belongs to the log’s purpose. Feelings and motives do not.',
    'What can a reader say about the sound check?|It happened, but a lasting fix is unconfirmed|It proved the complaint false|The train waited for it|It happened at the east entrance|Completion of a check alone does not establish a permanent repair.'
  ]);

  text('A library after lunch', 'Separate a count from an explanation. Ask who was counted, how often and what else changed.',
`A • School newsletter

Our new reading chairs have doubled the number of readers! A month ago the library seemed deserted at lunchtime. Last Friday almost every cushion was occupied. The reading club has asked the council to order twelve more chairs while the introductory price lasts. Imagine the books we could finish if every class had its own set.

B • Librarian’s notes

For two weeks I pressed a counter each time a pupil came through the entrance during the lunch break. A pupil returning after collecting a forgotten bag counted again. I did not record which visitors read books, used computers or spoke to friends.

Lunch entries               Mon   Tue   Wed   Thu   Fri
Week before delivery         18    20    22    19    21
Week after delivery          24    29    28    27    42

The new chairs arrived over the weekend between counts. The chess club moved into the library on the second Monday. A storm closed the oval on the second Friday. Both weeks had five lunch breaks of the same length.

C • Two voices

“I finally have a place to sit with my little brother. We finished a whole mystery in three visits,” wrote Jude.

“I was there four times on Friday,” said Lin. “Once to set up the chessboards, once to find a missing piece and twice to play. I didn't touch a book.”

The council can afford chairs or a new set of books this term. It has asked the librarian for one more week of evidence before it votes. The introductory price expires on Wednesday.`, [
    'What did the counter actually measure?|Entries during lunch|Different readers|Books completed|Minutes spent reading|A pupil could be counted more than once, including visits for chess.',
    'What changed across the two full weeks?|Entries rose from 100 to 150|Readers doubled from 21 to 42|Entries rose by 100|The number of visits fell|Add all five days. A change of 50 on a base of 100 is a 50% rise.',
    'Which comparison probably inspired the word “doubled”?|Friday entries alone|The two weekly totals|The number of chairs|Jude’s completed books|Friday changed from 21 to 42, but one day cannot stand for both weeks.',
    'Why include Lin’s account?|It challenges both the counting unit and the assumption about reading|It proves nobody read|It contradicts the storm report|It shows chess must be banned|One pupil accounted for four entries without reading a book.',
    'Which wording most clearly pushes for a quick purchase?|while the introductory price lasts|five lunch breaks|the second Monday|each time a pupil came through|A deadline creates pressure to act before further evidence is available.',
    'What should the council measure next to test the reading claim?|Distinct pupils actually reading in matched lunch breaks|The colour of the cushions|Total books on shelves|Staff opinions on the storm|This measures readers directly and allows comparison under similar conditions.'
  ]);

  text('Where the light lands', 'Follow the path of the light. Check the explanation against the measurements and the labelled diagram.',
`A theatre group wanted a paper moth to grow on a screen without cutting a second puppet. Their first attempt was spectacular for the wrong reason. The moth grew so wide that its wings disappeared beyond the edges of the sheet.

The group used a small light source, a card moth 6 cm wide and a white screen. The light and the screen stayed 120 cm apart. The moth was kept upright, facing the screen. Only its distance from the light changed.

Side view, not to scale
[small light] → [card moth] → [white screen]
The first gap was measured from the light to the moth.

Trial A • first gap 30 cm • shadow width 24 cm
Trial B • first gap 60 cm • shadow width 12 cm
Trial C • first gap 90 cm • shadow width 8 cm

Light travels in straight lines through the air in this model. Imagine drawing two lines from the small source, one just touching each wingtip. Extend those lines until they meet the screen. The space between them on the screen gives the width of the shadow. Close to the light, the moth blocks a wider fan of rays. The shadow grows even though the card stays the same size.

For the performance the director wanted a shadow no more than 15 cm wide at the start and at least 20 cm wide at the end. The puppeteer marked two positions on the floor. A second performer suggested replacing the small light with a broad panel. The group decided to test that idea separately. Changing both the position and the light at once would make it hard to explain any new effect.`, [
    'What does “first gap” refer to?|Light to moth|Moth to screen|Wingtip to wingtip|Light to screen|The diagram places the moth between the two fixed objects.',
    'Which change produced a wider shadow?|Moving the moth towards the source|Moving the screen back in every trial|Trimming the wings|Using a larger lamp in trial B|The smallest gap produced the widest shadow.',
    'Which pair of positions meets both stage directions in order?|B then A|A then B|B then C|A then C|The initial 12 cm fits within 15 cm and the final 24 cm exceeds 20 cm.',
    'Why does the author use “fan”?|To help us picture rays spreading apart|To describe air moving the moth|To name an audience member|To suggest that light curves|The two imagined lines spread out from a small source.',
    'What would be lost if the table of trials were removed?|The exact sizes needed to choose stage positions|The goal of the theatre group|The identity of the puppet|The warning about changing two things|The prose gives the direction of change but the measurements support a precise choice.',
    'Which is a fair next investigation?|Change only the light and repeat the same positions|Change the puppet, screen and light together|Keep no measurements|Assume every puppet doubles in size|Keeping other conditions stable makes the light source the clearest explanation for any difference.'
  ]);

  text('Outside the frame', 'Treat the photograph, memory and receipt as different kinds of evidence. Notice what each leaves out.',
`A • Catalogue entry, written in 1998

Opening of Bell Street Hall, 1958. Five men stand on a platform beneath a paper chain. The man in the middle holds scissors against a white ribbon. At the far left of the photograph, a small hand grips the edge of a striped curtain. The original caption reads “The five who built our hall”. Photographer unknown.

B • Interview recorded in 2018

INTERVIEWER — Is that your hand?

ELLIS — I have always said it was. I was ten. My job was to pull the curtain when the band started. In the photograph you can count four stripes. In my mind there are dozens. We sewed those curtains at the long table in the bakery, after the trays had cooled.

INTERVIEWER — Who was there?

ELLIS — Mum, my cousins, half the street, I should think. Ask me their names and I get stuck. Ask me what the thread tasted like when I bit through it and I am right back at that table.

INTERVIEWER — Did the men in the picture build the hall?

ELLIS — Certainly they did. I watched two of them fixing the roof. But if you turn that camera round, there is a queue of people with paint on their elbows and no place in the picture.

C • Receipt found inside a biscuit tin

Bell Street Hall Committee, 12 May 1958. Payment received for twelve metres of striped cotton and six reels of cream thread. Collected by a committee member. Signature unreadable.

The museum has room for a caption of only forty words beside the photograph. The old caption will remain in the catalogue so visitors can compare it with the new one.`, [
    'Which detail could be checked directly in the photograph as described?|A hand holds the curtain|Ellis made the first stitch|The photographer lived nearby|The band played first|The entry describes the hand but does not establish whose it is.',
    'What does the receipt support most directly?|The committee bought striped material|Ellis paid for the roof|Five people did all the work|The hall opened on 12 May|A purchase date is evidence of materials, not an opening date or a list of workers.',
    'Why contrast forgotten names with the taste of thread?|A vivid memory can coexist with uncertainty|Ellis disliked the bakery|The interview happened in 1958|Taste proves the exact number of volunteers|A sensory detail survives even where names do not.',
    'What is implied by “turn that camera round”?|Other contributors may be outside the official record|The image was printed upside down|The five men did no work|The curtains needed replacing|Ellis accepts the roof work but challenges the limits of the caption.',
    'Which caption best respects the evidence?|Five builders at the opening. A later account recalls other volunteers making curtains and painting.|Ellis, clearly visible, opens the hall alone.|Only five people worked on the hall.|The committee bought twelve curtains in 1998.|The careful caption separates a recorded scene from a later recollection.',
    'Why keep the earlier caption?|To show how an interpretation can change with new evidence|To prove every memory is mistaken|To replace the receipt|To identify the photographer|Comparing the two labels lets visitors examine how history is told.'
  ]);

  text('One path, two letters', 'Identify each writer’s strongest evidence, then ask whose experience is missing.',
`A • Letter from the cycling club

Dear Council,

Last month our volunteers timed the trip from the estate to the pool. By road, the shortest ride took fourteen minutes. A rider taking the old creek path managed it in eight. Those six minutes are the difference between joining the first swimming lesson and watching it through the fence.

The creek path is too narrow for a bicycle and a pram to pass side by side. Please widen it now, while the machinery for the new playground is already on site. The contractor says bringing the machines back next year would cost another $900.

We counted 64 bicycles outside the pool on Saturday. Imagine how many more families would leave the car at home if the path were easier to use.

B • Letter from the creek group

Dear Council,

I ride to the pool too. I also spend Tuesday mornings counting birds beside the creek. Last spring our group mapped six nesting sites. Four lie beside the bend where the proposed wider path would run.

The council drawing marks this stretch as “unused land”. At seven in the morning, with three volunteers holding notebooks and a dozen birds chasing insects, it feels fairly well occupied.

We propose widening the straight sections first. At the bend, riders could walk their bicycles for sixty metres while an independent survey checks the nesting sites. We have yet to measure how much time that would add. Our offer to help with a trial still stands.

C • Council note

The contractor’s estimate covers the return of machinery only. Neither letter gives a full construction cost. The pool runs Saturday lessons and weekday training sessions.`, [
    'What do both writers accept?|Cyclists use the route to reach the pool|The bend must be widened now|Birds have left the creek|The complete cost is known|The second writer cycles to the same destination but proposes a different solution.',
    'Why describe a child watching through the fence?|To make a time difference feel personal|To give the exact timetable|To prove all riders are children|To criticise the swimming teacher|A concrete image makes exclusion feel real, though the letter gives no lesson start time.',
    'What is the point of “fairly well occupied”?|It quietly challenges what counts as use|It agrees with the label on the drawing|It gives a precise population count|It objects to visitors taking notebooks|The understated phrase contrasts living activity with the label “unused”.',
    'Which claim exceeds the evidence?|Widening will take 64 cars off the road|Four sites lie near the bend|One measured route took eight minutes|Returning the machines would cost extra|Counting parked bicycles tells us nothing certain about future car trips.',
    'Which detail weakens a claim about the total saving?|The $900 only covers bringing equipment back|The pool opens on Saturday|The volunteers carry notebooks|The creek group meets weekly|A partial cost cannot settle the whole budget.',
    'Which trial would best test the compromise?|Time trips with the walking section and observe passing space at the bend|Ask only club leaders which letter is nicer|Count parked cars on one wet day|Measure only the width of the straight sections|The proposed change concerns time and sharing at the bend. Both can be observed.'
  ]);

  text('The stand-in', 'Read the stage directions as evidence. Consider what the audience knows before each character does.',
`A short play

[Backstage. A paper crown rests on a chair. Asha is wearing a plain grey coat. Kit holds a clipboard. Through a gap in the curtain we hear a restless audience.]

KIT — Two minutes. The king is still stuck on the bus. You know the words.

ASHA — I know everybody’s words. You made me hold the book for six weeks.

KIT — Then put it on.

[Asha places the clipboard on her head.]

KIT — Very good. The crown, please.

ASHA — You said the coat was important. You said when the messenger walks in, the whole kingdom changes.

KIT — I meant it.

ASHA — There are seven kings in the costume cupboard. Show me a second messenger.

[Kit looks at the coat. A bell sounds. Asha takes a folded letter from her pocket and gives it to Kit.]

KIT — I can't. I have to keep track of the—

[From the stage, a voice calls, “Has nobody brought word from the coast?” The audience falls silent.]

ASHA — First you cross to the lamp. Count to three. Let them see your hand shake.

KIT — It is shaking.

ASHA — Good. You won't have to pretend.

[Kit steps through the curtain. Asha picks up the crown. It is too large. She folds a page from the rehearsal schedule and slips it under the band.]

KIT, from the stage — Your Majesty, the tide has turned.

[Asha waits. Her fingers count silently against the back of the chair. On three, she steps into the light.]`, [
    'Why is Asha able to play the king at short notice?|She followed all the lines during rehearsals|She owns the crown|She wrote the play|She has been on the bus|Holding the book for six weeks explains why she knows the other parts.',
    'What makes the clipboard action funny?|Asha deliberately gives “it” the wrong meaning|Kit has lost the script|The audience can see the bus|The chair breaks|The intended object is the crown. Asha briefly pretends otherwise.',
    'What is Asha protecting when she mentions a second messenger?|An easily overlooked role that drives the plot|The price of a new costume|A secret about the bus driver|The exact length of the show|Even if somebody becomes king, someone must deliver the news.',
    'What does the unfinished line show?|Events force Kit to stop making excuses|The actor has left the building|The letter is blank|Kit has lost the ability to speak|The stage cue interrupts Kit before the objection is complete.',
    'Why repeat the count of three at the end?|Asha uses her own advice to time her entrance|It proves three kings are missing|It tells the audience to clap|It signals that the bus arrived|Her fingers echo her coaching and suggest she too needs composure.',
    'Which theme best fits both characters?|Leadership can move between people|Only the lead role needs practice|Rules always prevent invention|Nervous people should avoid the stage|Kit first directs Asha. Asha then directs Kit, and both adapt.'
  ]);

  text('The midnight map', 'Compare the headline with the method and the map key. Distinguish a missing observation from a zero.',
`A • Headline on a community website

OUR NORTH BANK IS SILENT
Volunteers find all the singing frogs on the south side of the river. A new south-bank reserve should be our first priority.

B • Field notebook

On the first warm Friday in October, volunteers visited four of the six listening points beside the river. At each point they listened for ten minutes and recorded the number of separate bursts of calling. A single frog could call many times. Two teams set out just after dusk. The last team reached its point forty minutes later, as rain began.

C • Map, looking north

North bank     A  —       B  0       C  —
River          ~~~~~~~~ footbridge ~~~~~~~~
South bank     D  7       E  3       F  2

Key • A number shows bursts heard in ten minutes. A dash means no visit. Points B and E are at opposite ends of the footbridge. Traffic crossed the bridge throughout the count at B. The path to A and C was closed.

D • Editor’s message

We have space beside the map for one headline and two sentences. Keep the headline short enough for a phone screen. Readers will decide on Saturday where to send a second team. Please explain what we know and what we still need to find out.

A local resident has offered to lend the next team two identical sound recorders. The path will reopen on Monday. The volunteers can return on three evenings, but only two listening points can be staffed at the same time.`, [
    'What does the mark beside C mean?|Nobody visited|No frogs live there|No call was heard in ten minutes|A recording was lost|The key distinguishes a missing visit from a measured zero.',
    'Which total is justified?|Twelve bursts were heard across the three southern sites|Twelve individual frogs live on the south bank|Three frogs live at E|All six sites were surveyed|Seven plus three plus two counts bursts. One animal may call many times.',
    'Why is B a weak basis for the headline?|It was the only northern point visited and traffic might mask calls|The recorder at B broke|B is south of the river|Only B had a ten-minute count|Both coverage and listening conditions limit the inference.',
    'Which detail complicates a comparison even among visited sites?|Start times and weather varied|The map faces north|The editor has limited space|Saturday follows Friday|A later, rainy observation may differ for reasons unrelated to location.',
    'Which headline is most defensible?|Calls heard at three southern sites, north still uncertain|North bank empty of frogs|Bridge traffic destroys frog population|Twelve frogs choose new reserve|It reports observations and keeps the unmeasured sites open to investigation.',
    'Which plan best uses two recorders over three evenings?|Record one point on each bank together each evening, covering all six|Record D twice every night|Send both recorders to B and leave the others unvisited|Visit only the loudest places|Three matched pairs improve coverage and reduce time differences within each pair. More repeat visits would still help.'
  ]);
  window.Year6Texts = texts;
})();
