// Original Year 6 extension reading. Events, records and data are fictional.
// Keep in term order. Append after earlier lessons so stored progress stays valid.
(() => {
  const groups = ['Voice and form', 'Evidence and inquiry', 'Perspective and argument', 'Performance and synthesis'];
  const bank = [];
  function add(t, genre, learn, p, rows, prompt, model) {
    const qs = rows.map(row => {
      const [ask, answer, b, c, d, reason] = row.split('|');
      return [ask, [answer, b, c, d], 0, reason];
    });
    const group = 'Challenge · ' + groups[Math.floor(bank.length / 4)];
    bank.push({t, genre, learn, p, qs, prompt, model, group});
  }

  add("The umbrella clerk", "Literary fiction",
    "Follow the narrator’s choice of verbs. Compare what the clerk says about the rules with what the clerk actually does.",
`On wet afternoons I ran the lost property counter at the swimming pool. My uniform was a lanyard that said HELPER, although by the end of the first month I had added a cardboard rectangle underneath. CLAIMS, it said, in my best capitals. There is a difference.

Behind me stood a forest of black umbrellas. The small ones hung from hooks. The tall ones stood in a bin that had once held pool noodles. I could distinguish every one of them, even the twins with the handles shaped like a duck’s head. One duck was missing a nostril.

On Friday a girl in a damp blazer asked for a black umbrella.

“Distinguishing features?”

She thought about this. “It smells like oranges.”

I pushed the claim form across to her. There were boxes for colour, size, brand and damage. She wrote oranges under damage. I crossed it out.

“Anything I can check?”

“You could smell them.”

Behind her, two little boys began to giggle. I straightened my cardboard badge. Nobody who had spent three afternoons sorting goggles by the distance between the eyes was going to stand in front of a queue sniffing umbrellas.

She left. Through the glass I watched her fit a plastic shopping bag over her schoolbag before walking into the rain.

At closing time I carried the bin into the storeroom. Something rolled across the tiles and came to rest against the grate. It was a small round tin of the sweets my grandmother kept in the car. Even with the lid on, the smell was unmistakable. I lifted each umbrella by its strap. One had a pocket sewn into the cover, exactly the width of the tin.

I put the tin back and set that umbrella aside.

The next afternoon the girl was first in line. I asked her what she kept in the pocket. She answered without hesitation. I gave her the umbrella and an elastic band for the lid.

She glanced at my lanyard. “Have you changed jobs?”

“Same job,” I said.

It had taken nearly half an hour to get the sticky tape off. You could still see the dull patch under HELPER.`, [
      "What does the second badge initially give the narrator?|A sense of authority over other people|Permission to keep valuable items|A reminder to help younger swimmers|Proof of a promotion by the pool manager|The narrator makes the badge and uses official language, although nobody has changed the job.",
      "What is the effect of the duck’s missing nostril?|It makes the clerk’s extreme precision amusing|It identifies the umbrella that the girl needs|It suggests that most umbrellas are badly damaged|It explains the rule against describing smells|Spotting such a tiny difference is impressive and slightly ridiculous in a forest of umbrellas.",
      "Why include the two boys at that moment?|The clerk imagines how ridiculous sniffing will look|They confirm that the girl has invented her story|They distract the clerk from a familiar smell|Their impatience makes the queue too long to serve|The clerk straightens the badge and imagines sniffing umbrellas in public.",
      "What does the girl’s use of the damage box suggest?|The form has no suitable space for her best clue|She thinks the sweets have ruined the fabric|She expects to pay for a damaged umbrella|The clerk has asked for a description of the pocket|She puts a smell into the nearest available category after describing it as a feature.",
      "Which detail most quietly shows the cost of the refusal?|The girl covers her schoolbag before heading out|The pool noodles have lost their bin|The narrator sorts goggles for three afternoons|The queue forms again the next day|We see the girl improvising protection while the narrator stays dry behind glass.",
      "Why ask what is in the pocket?|To ask for something only the owner would know|To find out which sweets smell like oranges|To test whether the girl has learnt the rules|To check whether the girl has noticed the new band|Knowing the hidden contents ties the girl to one umbrella more securely than colour alone.",
      "What has most likely taken half an hour?|Peeling off the extra badge|Repairing the hole in the duck’s head|Sealing the round tin against rain|Preparing a revised claim form|The girl notices the lanyard and a dull patch remains beneath the original word.",
      "How does “Same job” work at the end?|The duties remain while the clerk’s idea of them changes|The clerk is disappointed about losing a promotion|The girl has mistaken the clerk for another worker|The clerk still believes that every form must be complete|The original job was to help. The extra title goes once the narrator listens and finds another way to check."
    ],
    "Has the narrator become less careful? Use a detail from each visit.",
    "The clerk is still careful. On Friday a useful clue is crossed out because it does not fit a box. On Saturday the clerk checks a fact only the owner is likely to know. The standard of proof is still high, but the way of finding proof has improved.");

  add("A seat in the shade", "Two diaries",
    "Build one timeline from two voices. Decide what each writer can see and what each has guessed.",
`Mira’s diary, Saturday

If you have ever tried to save a seat at a crowded oval, you will know how much space one person can occupy with a hat and two elbows. I had been occupying enough for two since a quarter to nine. From the top row you could see the whole finish straight. Better still, the roof reached just far enough to keep the sun off your knees.

At nine the announcer called for the first runners. Grandpa had said he would be beside me before the first race. He had even drawn a star beside my brother’s name in the programme. I sent a message. One grey tick.

Below me a man with a yellow flag waved people away from the side gate. A group in blue tracksuits came up the steps, carrying their folded chairs like enormous pairs of scissors. I made myself wider.

By the third race the seat had become an accusation. A woman with a baby asked if it was free. I moved my hat.

My brother won his heat by the length of a shoelace. In the noise I heard, quite distinctly, three short whistles. For a second I was eight again, lost among the fruit stalls, following that signal back to a familiar green coat.

Grandpa’s notebook, Saturday

8.35. Good time from the bus stop. Side gate locked. Sign gives directions to main entrance, six hundred metres round. Told the chap with the flag that some of us had deliberately chosen the gate with the level path. He agreed with great enthusiasm and continued waving his flag.

8.55. Reached main entrance. Phone flat. Borrowed a pen from the ticket lady and drew the side gate on her map. She promised to pass it on.

9.10. From here the grandstand looks like a ship under full sail. About as easy to board, too. Found a spot against the rail next to the finish. Cannot see the start from here. Can see every face as it comes towards me.

9.24. Young fellow looked over his shoulder twice. Must speak to him about that. Still, first is first. Gave our old signal. Somewhere up in that ship a straw hat went round and round.`, [
      "What agreement does Mira think Grandpa has broken?|He would join her before racing began|He would reserve seats at the rail|He would meet her at the fruit stalls|He would bring chairs through the side gate|Mira expects him beside her before the first race, even though he is already at the grounds.",
      "How do the blue tracksuits contribute to the scene?|Saving a seat becomes a physical effort|They identify which team her brother runs for|They show that the side gate has reopened|They explain how Grandpa gets a seat|The bulky chairs approach just before Mira makes herself wider.",
      "What does “an accusation” suggest about the empty seat?|Mira feels judged for keeping it unused|Mira believes Grandpa has accused her of leaving|The announcer has publicly criticised her|A stranger has claimed ownership of the hat|The pressure is felt rather than spoken. She soon gives up the seat to someone who needs it.",
      "Which earlier detail does “Phone flat” best explain?|The silence after Mira sends a message|The star beside the runner’s name|The route shown on the printed sign|The official’s decision to shut the gate|A flat phone accounts for the silence without suggesting Grandpa ignored her.",
      "Why is the flag official’s enthusiasm funny?|His agreement leaves the difficult route unchanged|He waves a flag even though the race is over|He is more excited about the race than the athletes|He confuses the ticket lady with a runner|The official agrees about the difficulty and carries on directing people around the long route.",
      "What does the second ship reference add to the first?|A grand sight also presents a difficult climb|A shaded seat resembles a cabin below deck|The spectators are preparing to leave together|The rail is moving like a boat at sea|The first comparison describes appearance. Boarding brings the difficulty of getting up there into focus.",
      "Why return briefly to the fruit stalls?|To show how a familiar signal can cut through noise|To explain why the family is meeting at the oval|To identify the colour Grandpa wears on Saturday|To show that Mira has mistaken one event for another|The memory links a familiar signal to her grandfather without naming him in the first account’s ending.",
      "What is most strongly suggested by the final image?|Mira has answered Grandpa’s signal across the crowd|The woman is returning a lost hat to its owner|The flag official is sending runners to the start|Grandpa has finally joined Mira in the stand|Mira has a hat and recognises the whistles. Grandpa sees a hat moving just after giving the signal."
    ],
    "Would the story lose anything if Grandpa’s account came first? Explain with two details.",
    "We would know about the locked gate and the flat phone before Mira began to worry. Reading her diary first lets us share her uncertainty. The sight of the spinning hat then answers a question left open by her account.");

  add("The night the town went quiet", "Poetry and a letter",
    "Listen for changes in line length and sound. Ask whose work becomes audible when a familiar noise disappears.",
`Poem • Eleven past two

The mill has swallowed every night
since I was small enough to sleep
across two chairs.
It chews the evening into flour,
it rattles spoons inside their drawer,
it shakes the sugar down.

Tonight
at eleven past two
it stops.

A teaspoon settles on its side.

From down the hill the patient creek
unpicks a silver thread of sound
and draws it through the houses.
A boot goes slowly up the lane.
Another follows.
Someone turns a page.

I hold my breath to hear the town
as it must once have been,
before the wheel,
before the belt,
before the long brick throat.

Then from the room beyond the wall
my mother’s little sewing foot
begins its run of stitches.
It hems the edges of the dark,
it runs a bright and crooked seam
from here to morning.

At six the great machine coughs twice.
The teaspoons start to dance.
I put my ear against the wall
and find the smaller engine
going still.
Going still.

Letter from the poet to a school magazine, many years later

Your editor asks whether I wrote this poem on the night the mill broke down. I wish I had been so industrious. At that age I kept a notebook largely for drawing ships in the margins. I spent most of the four hours inventing reasons to stay out of bed. The poem came along when my sister sent me the old sewing machine, wrapped in a blanket that smelt faintly of the cupboard under the stairs.

My sister objects to the crooked seam. Mother, she says, could stitch a line so straight that people used her work to check their rulers. She is probably right. I was trying to describe the path of a sound through several rooms and a very sleepy head.

There is one thing I did check. I found the old repair book at the mill. Against the date, in beautifully neat figures, someone had written 2.11. I cannot explain why getting those two digits right mattered so much to me when I was quite content to send a creek uphill.`, [
      "What dominates the first stanza?|A machine seems to consume time itself|A child is learning to work at the mill|A kitchen is being prepared for breakfast|A family struggles to hear a distant creek|Swallowing nights and chewing evenings give the mill an appetite for time.",
      "What effect do the three short lines ending in “it stops” create?|They break the steady rhythm of the mill|They imitate the steady fall of flour|They speed up a long account of repairs|They introduce a second person speaking|The earlier flowing lines break into small units just as the machine falls silent.",
      "Why give the settling teaspoon a line of its own?|A tiny movement now commands attention|The spoon has caused the breakdown|The speaker has moved into the kitchen|The poet is counting the passing hours|The isolated line makes room for an ordinary sound previously buried in noise.",
      "Which image prepares the reader for the sewing machine?|The creek draws a thread through houses|The mill chews the evening into flour|Two boots climb the lane|The teaspoons begin to dance|Thread and unpicking introduce the language of sewing before Mother appears.",
      "What is the strongest reading of “going still” in context?|The softer rhythm continues underneath|Both machines stop when the sun rises|The speaker leaves the room to find the creek|The mill slowly comes to a second stop|Going suggests motion and still can mean continuing. Repetition keeps the small rhythm alive under the louder one.",
      "What does “industrious” mean in the letter?|Hard-working|Mechanically skilled|Easily distracted|Wide awake|The writer jokes about spending hours making excuses instead of composing a poem.",
      "What does the sister’s objection reveal?|A sound image is taken as a judgement of skill|The sister remembers a different night of repairs|The mother taught the children to use rulers|The sewing machine was broken when it arrived|The sister reads the seam literally. The poet explains it as the route of a sound.",
      "What tension does the last sentence leave us with?|The poet values both accuracy and invention|The repair book and the time in the poem disagree|The poet now doubts that the creek existed|The writer regrets losing the original manuscript|A recorded time is carefully preserved alongside a deliberately impossible journey for the creek."
    ],
    "Is the town ever quiet? Explain using two different sounds.",
    "The mill stops, but the silence lasts only long enough for a spoon to settle. Once the creek and the sewing machine can be heard, we realise that the town has several layers of sound. Quiet depends on what the listener has grown used to.");

  add("The king’s shortest road", "Fable",
    "Look for a change in the meaning of the prize. Ask what a map can measure and what a traveller experiences.",
`A king offered a silver cup to anyone who could make the journey from the palace to the harbour shorter. The queen had taken to sending him little notes from the ship as she waited for him to arrive. The most recent had consisted entirely of a drawing of a snail.

The royal surveyor came with a roll of paper as long as a carpet. In red ink she had drawn a perfectly straight road through a pear orchard and across the steep shoulder of a hill. A string laid along it was half the length of a string laid along the old road.

The king was already polishing the cup when the keeper of the royal mules asked permission to borrow it.

“For what purpose?”

“To carry water, Your Majesty. I shall be thirsty on that hill.”

The king ordered a trial. On Monday he took the new route, which the surveyor had marked out with flags. By the tenth flag he was removing his cloak. By the twentieth he was carrying it. By the thirtieth the mule was carrying both of them. At the harbour he found a note folded into the shape of a snail.

On Tuesday the keeper led him along the old road. At the first bend stood a baker with two warm buns. At the second a child was teaching a little dog to bow. Halfway down, three musicians were trying to remember the last verse of a song. The king supplied it, rather badly, and was invited to try again.

“What a short journey!” he said as they reached the quay.

The queen had finished reading a book.

The surveyor produced her watch. Monday’s journey had taken fifty minutes. Tuesday’s had taken an hour and a quarter. The old road, on an ordinary day, took exactly one hour.

The king considered the cup. Then he sent for the palace clockmaker.

On Wednesday, for the first time in his reign, the king reached the ship before the queen. He had taken the old road. No bun had been withheld. No song had been shortened.

In the palace kitchen a new bell now rang half an hour before the king generally thought of getting up. The silver cup was hanging upside down, with a spoon on a string inside it.`, [
      "Why begin with the queen’s drawing?|It reveals the problem through gentle mockery|It provides a model for the new road|It shows the queen’s interest in animals|It explains where the prize came from|A snail is a pointed message to someone who repeatedly keeps her waiting.",
      "What does the string comparison establish?|The new route measures less on the map|A mule will travel at twice its usual speed|The old journey includes half an hour of rest|The new road avoids difficult ground|The string traces length. Hills and travelling speed require other evidence.",
      "What is the keeper doing by asking to borrow the cup?|Politely hinting at a difficult climb|Claiming the reward before presenting a plan|Asking the king to travel without a mule|Suggesting a new use for the orchard|The expected thirst hints at the steep climb while the keeper remains polite.",
      "What makes the sequence of flags comic?|More of the burden ends up on the mule|The flags change colour with the weather|The king counts the flags incorrectly|The keeper gradually overtakes the surveyor|First the king removes a cloak, then carries it, then needs carrying himself.",
      "Who would win if the only measure were minutes spent travelling?|The surveyor on Monday|The keeper on Tuesday|The king on an ordinary day|The queen on Wednesday|Fifty minutes beats the usual sixty and Tuesday’s seventy-five. Wednesday’s early arrival gives no shorter travelling time.",
      "Why mention the queen’s finished book just after the king’s exclamation?|Her long wait undercuts his sense of a brief trip|Her reading explains why the ship is delayed|The book contains the missing song verse|She has timed both trips with the same book|The two travellers experience Tuesday differently. The watch then confirms the long journey.",
      "What does the repeated “No” on Wednesday establish?|The king can keep the pleasures of the route|The keeper has removed the roadside distractions|The king now dislikes music and warm food|The musicians have refused to return|The ending leaves the enjoyable stops intact while changing when the king starts.",
      "Why is the cup’s final position especially fitting?|The cup itself solves the problem of lateness|The king secretly awards the cup to the baker|The surveyor needs a tool to measure time|The keeper wins a new drinking vessel|An early bell addresses the queen’s waiting time. The object offered as a reward does the work."
    ],
    "Did the surveyor fulfil the king’s request? Explain why two answers are possible.",
    "Her route is shorter in distance and saves ten minutes against an ordinary journey. Yet the queen still has to wait. If the king meant that he wanted to arrive on time, the bell answers his real need better.");

  add("A cooler way home?", "News and research notes",
    "Check the headline against the location, the time and the thing actually measured. The following trial is fictional.",
`The Hill Street Herald • Monday

WHITE ROAD CUTS HEAT BY TWELVE DEGREES

Families walking home from Hill Street School this summer have a new reason to smile. A pale coating tested on the road beside the school has beaten ordinary black road surfacing by twelve degrees in a council trial. Work on a second block could begin next month.

“It was like stepping out of an oven,” said one parent who turned the corner into Hill Street on Friday. A photograph sent to the Herald shows three children eating icy poles beneath the enormous fig tree on that corner.

The company that supplied the coating has offered to donate enough material for the school entrance. Its brochure describes the trial as a breakthrough for everyone who travels on foot. Our readers seem to agree. Of the forty people who clicked on our online poll, thirty selected “Paint the whole town”.

Extract from the council team’s field notebook • Friday

At the closed end of Hill Street we marked out two equal rectangles on the same stretch of black road. We coated one last week and left the other as it was. Neither rectangle received any shade between ten in the morning and three in the afternoon.

At noon the surface of the original rectangle measured 52 degrees, the coated one 40. At three the readings were 44 and 39 respectively. At both times a pair of shaded instruments placed a metre above the two surfaces gave the same air temperature as each other. We did not take readings under the fig tree or at the school entrance.

We had intended to ask walkers to rate their comfort as they crossed each rectangle. The road remained fenced off because a delivery vehicle had damaged a drain cover the previous evening. We shall need to return.

Email to the editor • Tuesday

Please keep the photograph. It shows where families actually wait. Could you also print the picture our photographer took facing the opposite way? From the same spot you can see the orange fence, the two rectangles and the length of a cricket pitch between the children and the trial.

Rae, student reporter`, [
      "Which comparison produces the headline figure?|The two road surfaces at noon|The two air readings at three|The coated road at noon and three|The original road at noon and three|The noon readings of 52 and 40 differ by twelve. They describe surfaces.",
      "What work does “respectively” do?|It pairs 44 with black and 39 with pale|It puts the lower reading first in both pairs|It gives the time taken for each measurement|It indicates that the instruments disagreed|The order follows the earlier naming of the two rectangles.",
      "Why might the opening sentence mislead families?|It implies a change in comfort for people walking home|It implies the company supplied enough coating for a town|It reports that the children crossed the rectangles at noon|It claims the school entrance was closed on Friday|Comfort ratings were postponed. A cooler surface alone cannot tell us how walking home felt.",
      "Which detail makes the parent’s comment especially difficult to interpret?|The corner also has a large shade tree|The poll had only two possible responses|The work could continue next month|The council coated one rectangle last week|Shade offers another reason for relief. The parent never identifies the test surfaces.",
      "What can the poll support?|Three in four respondents backed the proposal|Three quarters of all families walked along the test road|Most residents experienced a temperature drop|Thirty walkers took part in the council trial|Thirty of forty volunteers chose that answer. Other residents may have different views.",
      "How does the damaged cover affect the evidence?|It puts the planned survey of walkers on hold|It invalidates both temperature instruments|It explains the difference between the surface readings|It leads the team to test beneath the tree|The fence keeps walkers off the test area, so the team postpones the comfort comparison.",
      "Why does Rae want both photographs printed?|They show how far the test area is from the families|They prove which child first noticed the coating|Together they show the temperature at two times|They show how much material the company donated|Opposite views preserve the human scene while restoring the location omitted by the first frame.",
      "Which headline is most faithful to the combined evidence?|Cooler road surface, comfort still untested|Council confirms cooler air on both school routes|Shade tree defeats new road coating in local trial|School families vote to paint every street|This headline names what changed and what remains unknown. The other claims lack the stated comparisons or voters."
    ],
    "Rewrite the opening in two sentences for a cautious editor. Include the afternoon figures.",
    "A test patch on Hill Street was twelve degrees cooler at the surface than a neighbouring untreated patch at noon. By three the difference was five degrees, and the council has yet to find out whether walkers feel any benefit.");

  add("Who gets heard?", "Survey and radio transcript",
    "Track the people included at each stage. A percentage is only useful if you know who had the chance to answer.",
`Extract from a school radio broadcast

HOST. Today we settle a question that has divided this school since the very first edition of our podcast. Should we keep the ten minutes of sport at the end? Here is Priya from our audience team with the results.

PRIYA. Last month we hid a word in the final minute of each Friday episode. Anyone who heard it could use it to open our voting page. We counted one vote per school account across the whole month. Of the ninety pupils who voted, seventy-two wanted the sport to stay.

HOST. Four in five! If you are listening to this in the staffroom, please leave our timetable alone.

PRIYA. There is a little more.

HOST. There always is with you.

PRIYA. We also asked the six class teachers to hand out a slip during roll call on Monday. We received a slip from every one of the hundred and eighty pupils in those classes. Some ticked more than one box, as we asked them to. Sixty said they usually listened right to the end. Ninety said they usually stopped when the sport began. Forty said they sometimes shared a device with a friend.

HOST. Hang on. If only sixty listen to the end, where did ninety votes come from?

PRIYA. I said “usually”. I stayed to the end once myself, because my cousin was reading out the scores. And the password was written on the canteen blackboard for most of the second week.

HOST. So we throw out the vote?

PRIYA. I would keep it. I would also move the question.

Production notes found on the studio desk

For Friday’s recording, put the invitation just after the opening music. Ask all six classes the same question on paper as well. Keep the two sets of replies separate. For once, ask pupils who switch off what they would put in those ten minutes instead.

If the segment survives, tell the host that we can fit a short interview into the time he normally spends announcing how little time we have left.

Pencil note in the margin, in the host’s handwriting

I heard that.`, [
      "Which claim is justified by the online result?|Four fifths of the voters preferred to keep sport|Four fifths of the school usually hear the scores|Seventy-two listeners hear every Friday episode|Seventy-two pupils voted during the final minute|The voting records establish a preference among respondents. They do not establish listening habits.",
      "Why might the password’s original position favour one side?|Some opponents stop before hearing how to vote|Sports fans are allowed to vote more than once|Only sport presenters have school accounts|Teachers count only the final Friday’s votes|Those who turn off as sport begins have less opportunity to discover the invitation.",
      "Why can the three slip totals exceed 180?|Sharing can overlap with either habit|Teachers collected several slips per pupil|The online votes are included in the totals|Pupils from other classes submitted slips|A pupil can share a device and also stop at the start of sport. Multiple ticks were invited.",
      "What distinction answers the host’s objection about sixty and ninety?|One occasion differs from a regular habit|The poll was repeated for ninety weeks|The slips counted only teachers’ listening|A shared device always registers one account|Priya’s cousin gives her a reason to listen through on one occasion despite her usual habit.",
      "How does the blackboard complicate the result?|A pupil could vote without hearing the episode|It proves that every class had an equal chance|It allows several votes from one account|It reveals which pupils oppose the segment|The displayed word opens another route to the poll. Its effect on the result is unknown.",
      "What does Priya mean by “move the question”?|Invite responses earlier in the broadcast|Replace the host before the next vote|Change the subject from sport to music|Delay releasing results until the end of term|The production notes place the invitation just after the music, before listeners drop out.",
      "Why keep the new paper and broadcast replies separate?|Some pupils may answer through both routes|The paper survey contains no preference question|The producers expect identical results|Teachers have already chosen the winning side|The same six classes can hear the radio invitation. Simply adding responses could count people twice.",
      "What makes the last two lines playful?|A written comeback answers a joke as if it had been spoken|The host pretends that the podcast has already ended|The presenter forgets to read out the final score|The notes accidentally reveal the password|The production team teases the host about wasting time and he responds in the language of radio on paper."
    ],
    "Should the school remove the sport segment now? Defend a position using both sources.",
    "I would wait for another vote. The current poll shows real support among voters, but ninety pupils say they generally leave when sport starts. The new plan would ask those pupils directly what they want before a decision is made.");

  add("The island of travelling seeds", "Science investigation",
    "Separate an observation from a possible explanation. Look for what the researchers held steady and what they changed.",
`On the imaginary island of Temba, a tree called the lantern grows on a single ridge. Each lantern seed sits inside a papery wing. When the seed drops, the wing catches the air and spins. At least, that was how the young researchers at Ridge School explained the thin line of seedlings they found beside the coast road, well below the last adult tree.

“The wind carries them all the way down,” said Enzo. He released a handful from shoulder height. One landed in the hood of his jacket. The others fell very prettily around his shoes.

Nila thought the experiment had started in the wrong place. A seed that leaves the top of a tree has a longer journey to the ground. Perhaps even a gentle breeze can carry it some distance during that extra time.

In the school hall the class built a platform and placed a fan at one end. They released twenty winged seeds, one at a time, from the lower rail, then the same twenty from the upper rail. They left the fan running at the same setting. They measured from the floor directly below the release point to the spot where each seed first touched down.

The middle distance for the higher drop was nearly twice that for the lower drop. Nila began her report with the sentence “We now know how the lantern trees reached the coast road.”

On the walk home she found a seed lying in a dry gutter. She put a small dot of bright paint on the wing, drew a circle around the seed with chalk and went home for tea.

That night it rained. Next morning the circle was gone. Nila followed the gutter downhill until she reached a heap of wet leaves against a grate. Among them was a crumpled wing with a bright dot.

At school she took a pair of scissors to her report. Enzo watched her cut off the first sentence. She kept the strip, turned it over and wrote a question on the back.

“How far does a journey continue after the first landing?”

They pinned the strip above the fan. It fluttered there for the rest of the week.`, [
      "What does Enzo’s first demonstration actually show?|These seeds barely travel sideways when dropped|Wings prevent seeds from reaching the road|Lantern seeds need rain before they can spin|The wind on the ridge blows towards the school|The hood and shoes show where this handful landed under those conditions.",
      "Which idea prompts the use of two rails?|A longer fall may mean more drift|Older seeds may grow larger wings|A stronger fan might destroy a seed|Seeds may travel in the gutter after landing|Nila first questions the starting height. The gutter observation happens later.",
      "Why use the same twenty seeds twice?|To limit the effect of different wing shapes|To double the number of different seeds tested|To make every seed land in exactly the same place|To reproduce the weather on the ridge|Wing shape may vary between seeds. Reusing the group helps isolate the effect of height.",
      "Which words in the method matter most after the rain?|“first touched down”|“one at a time”|“at one end”|“the same twenty”|The investigation stops measuring precisely where a second stage of travel could begin.",
      "Which conclusion fits the hall result?|The typical distance rose with release height|Every higher drop travelled twice as far|The fan copied the wind along the coast road|All seedlings started on the highest branch|A middle value describes a group. It cannot tell us what every seed did in the wild.",
      "What does the paint add that the chalk alone cannot?|A way to identify the seed elsewhere|A measurement of the rainfall overnight|A way to show which direction the breeze blew|A record of how quickly the seed moved|The circle marks a place and washes away. The dot travels with the wing.",
      "Why would it be premature to say that rain carried all the seeds?|Only one marked wing was found and its journey was unseen|The class had already proved that only wind matters|The chalk circle survived in the same spot|No lantern seed could fit into a gutter|The observation suggests another mechanism but leaves its frequency and actual cause uncertain.",
      "How does the fluttering strip contribute to the ending?|It echoes a wing and keeps the new question alive|It records the exact speed of the school fan|It proves the second explanation is correct|It shows that Enzo has discarded the investigation|The report’s confident claim becomes a moving scrap bearing a question, just like the object under study."
    ],
    "Suggest a fair follow-up using a model gutter. Say what you would keep constant.",
    "I would put marked seeds at the same point on two equally sloping model gutters. I would run water down one, leave the other dry and measure how far each seed moved after one minute. I would repeat the test, swapping gutters.");

  add("When the map forgot the bridge", "Geography and instructions",
    "Use the key before tracing a route. Keep track of the time each source describes.",
`A page from the fictional walking guide to Lark Inlet

Visitors often think the two villages face each other across a lake. Follow the water south with your finger and you will find the narrow opening to the sea. Follow it north and it dwindles to a stream so small that a child could stand with one foot on either bank.

Our route begins at East Jetty, level with West Market on the other shore. The ferry crosses directly between the two. For those who prefer to walk, a path leads north from East Jetty to the footbridge at Reed Point. Allow fifteen minutes. The bridge takes five minutes to cross. From the western end, the path runs south past the pottery to West Market in twenty minutes.

There is also a longer path around the head of the inlet. It takes thirty minutes to walk from the eastern end of the bridge to its western end by this path. All times allow for a steady walk without stops.

Key to the pocket map, printed in March

Solid line • public walking path
Double line • bridge open to walkers
Blue dots • ferry route
Small black triangle • high ground with a view

Note from a visitor, 8 June

I had the new map on my phone. At Reed Point the two solid lines met in a loop around the stream. There was no double line. Yet there was the bridge, complete with its little red roof, reflected perfectly in the water. I thought I had discovered a mistake. I even took a photograph to send the publisher.

Then I walked far enough to see the entrance.

Update from the map editor, 10 June

We revised the phone edition on 1 June, the day the bridge gate was locked for repairs to the boards. The roof remains in place. Printed copies will change with the next edition. The ferry still runs each morning, making its last crossing from East Jetty at noon. Afternoon travellers on foot should allow an extra twenty-five minutes for the journey between the villages.

The visitor’s photograph is lovely. We have asked permission to put it on the cover.`, [
      "What makes “lake” an incomplete description?|The water has an opening to the sea|The villages look directly at each other|A ferry runs across the water|The northern stream is shallow|The opening at the southern end connects the inlet to the sea, a detail hidden from the villages.",
      "Which way does a walker go immediately after crossing the bridge from East Jetty?|South towards the pottery|North towards East Jetty|East to the market|West around the stream|The guide leads from the western end down the west bank past the pottery.",
      "What does a double line promise beyond the existence of a structure?|Walkers may use the crossing|The crossing has a roof|The route has two separate lanes|A ferry stops beside the bridge|The key explicitly includes access for walkers. A closed bridge no longer qualifies.",
      "Why does the visitor first suspect a mistake?|A bridge in plain sight seems to be missing|The printed guide gives two times for the ferry|The ferry has arrived on the wrong bank|The roof differs in colour from the key|From a distance the visitor can see the roof and its reflection but cannot yet see the locked entrance.",
      "What does the break after “entrance” invite a reader to do?|Predict what the visitor has spotted|Assume the traveller has reached the market|Calculate the cost of the repairs|Change the direction of the walking route|The visitor stops short of naming the obstacle. The dated update supplies it.",
      "How does the editor obtain the extra twenty-five minutes?|Thirty minutes around the inlet replaces five across|The eastern approach is added to half the western path|The entire forty-minute walk is reduced by fifteen|The ferry crossing is compared with the whole loop|Only the middle section changes. The two approaches stay the same.",
      "Which journey is supported for a 1 pm departure on 8 June?|A walk of one hour and five minutes|A forty-minute walk over the roofed bridge|A direct afternoon sailing from East Jetty|A thirty-minute walk from the jetty to the market|The ferry has finished. Fifteen minutes plus thirty plus twenty gives sixty-five.",
      "Why can the editor use the photograph and still defend the map?|A cover can show a landmark while a route map records access|The photograph was taken before the gate closed|The print edition is always more current than the phone|The visitor has photographed a different crossing|The photograph and map serve different purposes and can both be accurate on 8 June."
    ],
    "Write a correction slip for someone with the March map. Include the time and the route change.",
    "From 1 June the Reed Point bridge is closed for repairs. Follow the path around the stream between the two bridge entrances. Allow 65 minutes from East Jetty to West Market, or check the morning ferry before the last departure at noon.");

  add("The name under the name", "Archive mystery",
    "Arrange the documents by the date they were written. Then arrange the events they describe. Watch how the meaning of “made by” changes.",
`From the collection of the fictional Bell Yard Museum

Exhibit label, written in 1984

The Night Garden, a hand-painted cloth that once covered the entire back wall of the Bell Yard Theatre. Made by Edwin Pike in 1911. The cloth shows white flowers above a garden wall. During the final scene of the play, light shines through tiny holes in the centres of the flowers and the garden becomes a sky full of stars.

Invoice, 3 May 1911

Received from Bell Yard Theatre the sum of twelve pounds for design and supply of one garden cloth, including timber roller and delivery to the stage door. E. Pike and Daughters, Scenic Artists.

Letter from Ada Pike to a friend, 1 May 1911

Father has come downstairs twice today to ask why we have put the moon on the left when his little drawing plainly shows it on the right. I have explained twice that if we follow the drawing the moon will rise directly behind the head of the tallest actor in the company. He will look like an egg in an eggcup. Even Father laughed the second time.

My sister Nell has finished the flowers at last. You should see the ends of her fingers. She has been dipping them in the paint to make five quick petals, then going back with a fine brush to give each one a shadow. My own contribution so far has been forty feet of excellent brickwork, all of which the director now wishes to hide behind a bench.

I shall wait until the cloth is hung before I make the holes. There is a beam behind the stage that I must avoid.

Repair notes, 2025

On removing a strip of replacement lining from the lower edge we found the painted words “E. Pike”. Beneath them in faint pencil were the words “Ada, can you bring my lunch up?” The last word may be “in”. Several white flowers carry the ridges of a fingertip. No prints from members of the Pike family are available for comparison.

Curator’s draft

I had hoped to put three names on a new label and write one neat sentence about what each person did. The more I read, the more I wonder where to put the verb. Did Ada move the moon, or did the family move it? Did Edwin make the cloth, or did he make the drawing? And who, after all, thought of turning flowers into stars?

The museum opens in an hour. I have room for forty words.`, [
      "What does the invoice add to the older label?|A family firm was paid for design and supply|Edwin personally painted every flower on the cloth|The theatre paid Ada separately to deliver the work|The cloth was first displayed in 1984|The invoice names a firm and includes design, materials and delivery. It does not divide the labour.",
      "Why does Ada prefer the moon on the left?|A tall actor would seem to be wearing the moon|The left side has the strongest wooden support|Nell has already painted flowers over the right side|The director wants the moon hidden behind a bench|Ada imagines the actor’s head against the moon and recognises an unintended comic effect.",
      "Which detail best supports Ada’s claim about Nell’s technique?|Ridges visible in the white paint|The painted name beneath the lining|A pencil request for lunch|A charge for a timber roller|The ridges match the use of fingertips. They support the method without proving the painter’s identity.",
      "Which action is still a plan when Ada writes?|Making holes in the hanging cloth|Painting the wall across the scene|Explaining the moon to her father|Adding shadows to the flower petals|“I shall wait” looks ahead. Ada describes the other work as already done.",
      "What can be inferred safely from the pencil message?|Someone addressed a request to Ada|Ada signed her own name under Edwin’s|Nell always worked on an upper floor|Edwin brought food to the theatre|Ada is the person addressed. Neither the writer nor the exact direction of travel is clear.",
      "How does the letter differ from the invoice as evidence?|It explains the thinking behind the design|It records the price more precisely than the invoice|It was written decades after the work was finished|It settles who first imagined the stars|A private account explains the change in the moon. The invoice lists services and payment.",
      "Why is the curator troubled by a verb?|A verb can assign shared work to one person|The invoice lacks any dates for the work|The curator cannot read the name under the lining|The museum forbids sentences with several subjects|The draft tests how words such as made and moved attach responsibility to individual names.",
      "Which proposed sentence handles the evidence most carefully?|Ada’s account credits her father with a design and both daughters with painting|Nell invented the star effect and painted the entire garden alone|The signatures prove Edwin and Ada worked together after delivery|The family followed Edwin’s original drawing without any changes|Ada identifies her father’s sketch, her own wall and Nell’s flowers. The origin of the star effect is open."
    ],
    "Write a replacement label of at most forty words. Give credit without inventing certainty.",
    "The Night Garden, 1911, supplied by E. Pike and Daughters. Ada Pike’s letter describes her father’s drawing, Nell’s fingertip flowers and her own painted wall. Light passing through holes turns the garden into a sky of stars.");

  add("The word for home", "Memoir and translation",
    "Watch a word move between languages, people and places. Where does a definition stop being enough?",
`The first time I translated for my grandmother, I was nine and the washing machine was making a noise like a spoon in a blender. The repairman wanted to know when the noise had started. Grandma told me a story about the price of tomatoes.

“Tuesday,” I told him.

You had to know about the tomatoes. On Tuesdays the van from the farm came to our street and Grandma washed the cloth bags as soon as she had put the vegetables away. I was proud of the time I had saved everybody.

Three years later the neighbourhood centre asked us for a recipe to put in a book. They wanted the name of the dish, the ingredients and a few words explaining why we cooked it. I wrote down the first two parts while Grandma measured rice in the chipped blue cup that nobody was allowed to drink from.

“And why do we cook it?” I asked.

She gave me a single word in the language she had spoken as a girl. I knew the word. I could recognise it through a closed door, through the roar of a football crowd on the television, through the crackle of a telephone call that had come halfway around the earth. I wrote “home”.

Grandma read it. She can read quite a lot more English than people suppose.

“Which one?”

I drew a little square house in the margin, the sort with a chimney that comes out of the roof at an impossible angle. I had drawn the same house in my first year of school. Neither of us had ever lived in a house with a chimney.

Grandma set out a third plate. In a minute my uncle would arrive from his late shift. She took a spoonful from the pot, put it in a saucer and slid it across to me. We always did this part together, trying to guess whether he would ask for more pepper before he had even tasted it.

I crossed out the square house. Under “home” I wrote, “You set out a plate for somebody who is still on the bus.”

When the book came back from the printer, Grandma went straight to our page. A photograph showed the blue cup, the rice and a spoon. Underneath, in small grey letters, the editor had added, “Serves three.”

Grandma found a pencil.

On the day the centre held its first community lunch, I watched her open the book for a woman who had just come in from the rain. There, beside the printed three, in Grandma’s careful writing, were two more words.

“And you.”`, [
      "How does the child arrive at “Tuesday”?|By linking bag washing to delivery day|By remembering the date on a repair bill|By guessing when the tomatoes became expensive|By reading the washing machine’s display|The van comes on Tuesdays and the bags go straight into the wash.",
      "Why does the narrator first feel proud?|A long account has become an efficient answer|The repairman has praised the family’s cooking|Grandma has taught the narrator a new word|The problem has been fixed without a repair|The child celebrates saving people time, setting up a later problem with brief translations.",
      "What effect does repeating “through” have?|The word is recognisable across noise and distance|It suggests that the narrator cannot hear Grandma at home|It places all three interruptions in the kitchen|It marks three different translations of the word|The repeated structure carries recognition past several obstacles even though meaning is harder to explain.",
      "What assumption does “Which one?” challenge?|One word conveys exactly what she means|Only a large house can hold the family|The recipe must be written in two languages|The narrator has used the wrong amount of rice|The word may refer to several places or experiences. Grandma asks the child to be more precise.",
      "Why mention that neither has lived with a chimney?|The drawing fails to reflect their lives|The old drawing helps locate Grandma’s birthplace|The recipe requires a modern stove|The child’s drawing is architecturally accurate|A conventional picture stands in for experience until the narrator notices what the family actually does.",
      "Which detail most directly prompts the new definition?|The plate laid for the absent uncle|The blue cup is chipped|The editor uses small grey letters|The washing machine makes a loud sound|The plate anticipates someone still travelling. The child turns that action into words.",
      "How does Grandma’s pencilled addition change the printed line?|A statement of quantity becomes an invitation|A family recipe becomes a shopping list|An error in the ingredient amounts is corrected|A translation is replaced by a photograph|The reader is addressed directly and offered a place at the table.",
      "How do the opening and ending work together?|The child first values cutting words, then sees what a few added words can do|Grandma gradually stops needing help with household repairs|The editor finally explains the tomato story to the child|The family learns to follow exact measurements|Tuesday efficiently answers a practical question. The handwritten invitation expands a meaning the printed number leaves out."
    ],
    "Would “family” be a better translation than “home”? Use the uncle and the final visitor.",
    "Family fits the plate waiting for the uncle, but the woman coming in from the rain may be a stranger. Grandma’s extra words welcome her too. I would keep the image of a place being made for someone because it includes both people.");

  add("The price of free fruit", "Persuasion and budgeting",
    "Test a proposal against its promises. Track money, time and who would carry the risk if the plan changed.",
`Speech to the student council by Kit, garden captain

I have brought twenty apples to this meeting. Please take one as the basket goes round. If you are wondering why I have arrived with enough for exactly half the people here, you now know what it feels like to be near the back of the queue at our Friday fruit stall.

The orchard down the road has offered us a crate of eighty apples each Friday for the next ten school weeks. The apples are small, or spotted, or the wrong shape for the shops. Inside they are as crisp as the one our chairperson is enjoying at this moment.

The grower wants nothing for them. All we need is a weekly delivery costing twelve dollars. Our garden club has already raised a hundred and twenty dollars. For the cost of getting a single crate to school we can put fruit into eighty hands. I ask you to approve the full ten weeks today.

Reply from Sal, treasurer

I was at the back of the room. Your demonstration worked. I am hungry and I would like the plan to succeed.

I have also read the grower’s letter to the end. The last two lines say that the offer depends on the harvest and that some weeks the crate may be half full. I rang the driver. The fee is the same whatever the number of apples.

Of the money in our account, thirty dollars is a deposit collected from families who borrowed garden tools. We must give it back when the tools come in. We have enough of our own money for seven deliveries, with six dollars left.

May I suggest a trial of four Fridays? Put the basket in a different part of the playground each week. Count how many people go away empty-handed as well as how many apples we hand out. Ask the orchard if we may collect a small crate ourselves when a parent is already making the trip.

Note added to the minutes

The council approved four paid deliveries. The vote was close. On the way out, Kit stopped at the door with a knife, a board and the remaining ten apples from a second basket. This time nobody left without a piece.`, [
      "Why start with twenty apples for forty people?|To let councillors experience the shortage|To show how many apples the orchard sends in a poor week|To compare the flavour of two varieties|To demonstrate the size of the garden club|The audience encounters unequal access directly before Kit mentions the Friday queue.",
      "What is the effect of mentioning the chairperson?|It highlights a leader enjoying what others missed|It proves that the chairperson has already endorsed the plan|It suggests that the chairperson owns the orchard|It establishes who ordered the fruit for the meeting|The person enjoying an apple is in full view of people who did not get one.",
      "Which assumption links twelve dollars to “eighty hands”?|A full crate with one apple for each recipient|The grower will reduce the fee for small fruit|The club has enough cash for the entire term|Families will return all the tools on Friday|A half load or several apples going to one pupil breaks the promised link between a payment and eighty recipients.",
      "How does Sal build agreement before raising objections?|By admitting that the example worked|By promising to pay the driver personally|By dismissing the queue as unimportant|By suggesting the orchard is unreliable|Sal admits to being hungry and shares Kit’s aim. The disagreement concerns the plan.",
      "Why can the council spend only ninety dollars now?|Thirty dollars must be available for refunds|The orchard charges thirty dollars for packing|The driver requires a thirty-dollar deposit|The council has already paid for a trial|Having money in the account does not make refundable deposits available for purchases.",
      "Why count people who go away empty-handed?|Some pupils can go without even if the basket is empty|It is the only way to check how many apples arrived|It proves the fruit is popular with every class|The driver bases the fee on that count|Distribution totals measure supply. People left waiting tell the council about unmet demand.",
      "Which part of Sal’s suggestion is definitely authorised in the minutes?|Paying for four deliveries|Using parent transport for every small crate|Moving the basket each Friday|Extending the trial after four weeks|Only the number of paid deliveries is recorded as approved. Other suggestions remain possible.",
      "What does the final scene add to the debate?|Cutting up apples allows more people to share them|The orchard has guaranteed a second crate every week|Kit has proved that ninety dollars will cover ten weeks|The council now requires everyone to eat half an apple|Cutting fruit gives more people a piece. It leaves the uncertainty about future supply unresolved."
    ],
    "How fair is the word “free” in a notice to families? Draft a more accurate line and explain it.",
    "“Donated apples, delivered with garden club funds.” The orchard charges nothing for the fruit, but each trip costs twelve dollars even when the crate is half full. Families should know why a donation still needs a budget.");

  add("Five stars for the dark", "Advertising and reviews",
    "Compare the promises, the conditions and the reviewers’ reasons. Look for a benefit that changes meaning with the audience.",
`Advertisement for a fictional outdoor event

ONE NIGHT ONLY • THE SILENT CINEMA

Imagine a film with no rustling packets, no whispered questions and no tall adult in the seat in front. At Fern Park the screen floats above the lake. Choose your own patch of grass. Put on our wireless headphones. The music belongs to you alone.

Nine out of ten preview guests would come again. Book a family blanket before Friday and receive four headsets at no extra charge. Come early for a free workshop with the people who made the film.

Booking information

A family blanket is a marked space for up to four people. Please bring a rug. The front lawn is reserved for guests who need a level entrance. The remaining lawn slopes towards the water. The workshop has twelve places, allocated in order of arrival. Guests may borrow a headset by leaving a refundable deposit of five dollars per set. The film has no spoken dialogue. Music and sound effects are transmitted to the headsets. Written descriptions of important sounds appear on the screen.

Review by Ellis, aged eleven • five stars

There is a scene in which a tiny boat drifts out of a cave. Just as its nose touches the moonlight, the sound of the waves vanishes. You can see the oars moving. You know there ought to be a splash. I thought the batteries had died.

Then I saw the words “All sound fades” at the bottom of the screen. I looked across at Mum. She had taken one side of her headset off to listen to the real lake. I tried it too. For a moment it seemed as though our lake had got into the film.

Review by Bo, aged twelve • three stars

We came straight from football and missed the last workshop place by about two minutes. The film itself was beautiful. I would have liked to ask the musician why the boat scene went quiet. Nobody could hear my question until I tapped them on the shoulder. I had imagined that a night out with three friends would involve more of the “with”.

Editor’s note

We asked the organiser for the preview survey. Ten guests returned cards. Nine ticked yes. All ten had attended the workshop. We do not know how many cards were handed out.`, [
      "Which meaning of “silent” does the advertisement chiefly sell?|Relief from other viewers’ noise|A film made without music or effects|A rule that nobody may move during the film|A lake where no sound can be heard|The opening examples are sounds from the audience. The headphones still deliver a soundtrack.",
      "What should a family booking a blanket expect?|Space for four who bring their own rug|Four seats with a woollen cover supplied|A guaranteed place on the front lawn|An automatic booking for the workshop|The booking notes define a blanket as an area, which corrects a possible reading of the offer.",
      "How can four headsets involve no extra charge and still require twenty dollars?|The five dollars per set can be returned|The first four guests pay on behalf of everyone|The cost comes out of the workshop fee|The family pays only if the film has dialogue|A deposit must be available at the start even when the family can recover it later.",
      "What changes Ellis’s understanding of the sudden silence?|The caption confirms the silence is planned|The musician replaces the batteries|The boat returns to the cave|Mum explains that the lake is calm|The on-screen words match the silence, so equipment failure becomes unlikely.",
      "What does the lake getting “into the film” convey?|Real sounds briefly seem to belong to the scene|The cinema screen has slipped into the water|The film crew used Fern Park as its location|The audience can hear the same recorded splash twice|Ellis uncovers one ear and blends the actual lake with the silent image.",
      "Why does Bo put “with” in quotation marks?|To question how much time they really shared|To quote the musician’s answer about the cave|To identify an error in the booking instructions|To show that the friends sat in different areas|Bo has to tap a shoulder to communicate. The criticism is about the quality of being together.",
      "What limits the survey’s usefulness for a late arrival?|Every respondent had an experience latecomers might miss|The survey asked only how much guests had spent|The two reviewers disagreed about the quality of the film|Only one guest was allowed to submit a card|All ten respondents attended the limited workshop. Their answers may reflect more than the screening.",
      "Which feature best explains the different ratings?|The headsets encourage discovery but get in the way of talk|The film has a different ending at the back of the park|Only Ellis could read the descriptions of sounds|One reviewer disliked the appearance of the film|Both value the film. The same separation from others opens up a private experience for one and costs the other a conversation."
    ],
    "Recommend the event to one particular reader. Include an attraction and a limitation supported by different sources.",
    "A young musician might enjoy hearing how the composer uses silence when the boat leaves the cave, as Ellis describes. The booking information promises only twelve workshop places, so anyone hoping to ask about that scene should arrive early.");

  add("The understudy’s shadow", "Stage script",
    "Read the stage directions as evidence. Compare what an audience in the story can see with what you can see as a reader.",
`A short play for two actors and a shadow screen

The audience for this play sees the space behind a white sheet. On the other side sits an imaginary audience of small children. They can see only the shadows cast on the sheet. All the sounds of the sea are made by dried peas rolling in a tray.

KIT holds a cardboard ship on a stick. MO has a pair of scissors and a cardboard whale. A smaller shape lies face down on a stool.

KIT. Where is your brother?

MO. At the dentist. I know the whole show.

KIT. You know the whale. Can you do the voice?

MO. Which voice?

KIT. The one that makes the babies cry.

MO. I thought we were trying to get them to sleep.

A bell. KIT tips the tray with one foot. The sea begins.

KIT, grandly. For seven years Captain Flint searched the ocean for the beast that had swallowed the sun.

MO lifts the whale. One fin catches the edge of the stool and bends double. A little ripple of laughter comes from the other side of the sheet.

KIT, very quietly. Straighten it.

MO bends the other fin to match. The whale now looks remarkably like a large black teapot.

KIT. And on the seventh morning he found it.

MO, in a thin, polite voice. Would anybody care for a cup?

The children roar. KIT stops tipping the tray. The sea dies away.

KIT, through clenched teeth. The sun.

MO turns the whale upside down. A small circle of light appears on its belly where the stick has torn the cardboard.

MO. One lump or two?

KIT looks at the spot of light. Then at the scissors. Then at the children’s shadows dancing along the bottom of the sheet.

KIT. Seven, please. One for each year.

MO cuts six more little holes. KIT slowly turns the tray. The waves return.

KIT. And that, my friends, is how the stars came out over the sea.

The bell rings. MO reaches for the small shape on the stool. It is a perfect cardboard sun, complete with curling rays. KIT takes it, turns it over and writes something on the back.

MO. What are you doing?

KIT. Writing down the story before we forget it.`, [
      "Why specify which side of the sheet we see?|We see the accidents behind the children’s delight|We are meant to see only the finished shadows|The actors need to hide the imaginary audience from us|The children are performing for the two actors|Readers see the props and hurried decisions as well as the effects the children enjoy.",
      "What does “I know the whole show” become in light of the ending?|Ironic, as they invent a different show|A promise to imitate the missing brother exactly|A warning that Mo has hidden all the original props|Proof that Mo planned the torn cardboard|Whatever Mo knows of the old show, Kit needs to record the new one after the performance.",
      "Why bend the second fin?|To turn a damaged shape into a different object|To stop the whale catching on the stool again|To let the cardboard sun pass through the whale|To restore the exact outline Kit expected|Matching the fins completes a teapot silhouette, which Mo then gives a voice.",
      "What does the first disappearance of the waves tell us about Kit?|Kit is startled out of the routine|Kit wants to show that seven years have passed|Kit has run out of dried peas|Kit is giving the children a planned rest|The sea depends on Kit’s foot. Its sudden stop and the clenched teeth show alarm.",
      "What is the purpose of Kit’s three successive looks?|They show Kit working towards a new solution|They warn Mo to remove the children from the stage|They establish the exact time of sunset|They show that Kit has forgotten where the tray is|Light, scissors and delighted children supply an idea, a tool and a reason to continue.",
      "How does “Seven, please” connect two stories?|A tea order recalls the captain’s long search|It explains the number of children watching|It counts the holes Mo must still cut|It tells the whale how many suns were swallowed|Kit accepts Mo’s offer of sugar while carrying forward the original seven years.",
      "Why are only six new holes needed?|The tear provides the first light|The seventh star is drawn on the sheet|The children can see the sun through the tray|Mo has already cut a star in each fin|The initial point of light plus six new ones makes Kit’s requested seven.",
      "How does the cardboard sun’s final use express the change in Kit?|A prop from the old ending preserves the new script|A ruined prop shows Kit still blames Mo|The original ending is restored without the children seeing|The new script is hidden so Mo cannot repeat it|Kit writes on the unused sun to preserve the version created together."
    ],
    "At what exact point does Kit join Mo’s improvisation? Give a direction and a line as evidence.",
    "The three looks show Kit considering the possibilities, but “Seven, please” is the public commitment. Kit takes up the joke and connects it to the captain. Starting the waves again makes their new story feel like a performance.");

  add("The slowest runner", "Sports commentary and reflection",
    "Separate what a commentator can see from the motives supplied by a participant. Notice what the participant cannot know either.",
`From a recording made beside the finish line at the fictional Harbour Relay

COMMENTATOR. Here comes North Street in the green singlet. There is quite a gap back to the yellow of Ridge, and then, unless my eyes deceive me, two runners in blue coming around the bend together. Only one blue runner has the baton. The other appears to be running on the grass beside the track.

Well, we usually ask the crowd to stay behind the rope. There is an official heading across now. No, she has stopped. She is watching.

The runner on the grass has dropped back. Our last runner is coming down the straight on her own. Listen to that welcome! I think we have just seen a lovely example of a faster friend coming back to help a slower one home.

From the blue team’s newsletter, written by Jo, who carried the baton

If you play the recording at half speed, just before the cheering starts you can hear somebody shouting “Windows!” That was my brother Sami. When we were little we used to race the bus along the footpath outside our block of flats. It stopped so often that we could sometimes beat it to the corner. He would count the windows as we passed them. If he ran out of breath, I counted for him.

Last year Sami had an operation on his knee. For weeks he practised walking between two strips of tape on the kitchen floor. On Saturday morning he showed me an entry card for the short fun run after the relay. He had folded it into such a small square that the number had split down the middle.

“Just the bend,” he said. “If I can do that much while you’re there, I’ll know I can start.”

I am the slowest runner on our team. This is a matter of public record, available on the noticeboard beside the lost socks. What you cannot get from the noticeboard is how hard it is to slow down a little more when you can already see the other teams drinking orange juice at the finish.

On the bend I counted to eight. At nine my brother called out our old word and let me go.

I would like to tell you that Sami finished his fun run. I was on the bus home with the team by then. But if you look carefully at the photograph on the next page you can see him in the front row at the start, wearing two separate halves of the same number.`, [
      "Which observation in the recording does Jo’s account confirm?|Two people in blue run together on the bend|The grass runner is normally the faster runner|The official has ordered a spectator to leave|Both runners are competing in the relay|Jo and Sami share the bend. Their purpose and comparative speeds cannot be seen directly.",
      "What does “unless my eyes deceive me” signal?|The speaker is surprised but open to correction|The speaker has already recognised the siblings|The race has been deliberately staged for the crowd|The commentator knows the race result is wrong|The phrase qualifies an unexpected observation as the speaker tries to interpret it.",
      "Why is the bus memory important?|It explains the siblings’ private way of offering help|It explains how Jo reached the relay late|It establishes that Sami can outrun any bus|It accounts for the team leaving before the ceremony|The old habit of taking over the count gives the word an emotional history.",
      "What is suggested by the tightly folded entry card?|Sami may be nervous about starting|Sami plans to give the entry away|Jo has entered using her brother’s number|The organisers require numbers to be split|The fidgeted-with card and the request to try one bend together suggest uncertainty about starting.",
      "Why add “beside the lost socks”?|It gently mocks the grand sound of “public record”|It identifies a rule that disqualified Jo|It explains why the team cannot find its times|It suggests the siblings have forgotten their uniform|A formal phrase is deflated by an ordinary school detail, making Jo’s voice wry.",
      "What does the orange juice detail make clear?|Rivals are already resting as Jo slows|The team needs Jo to bring drinks to the finish|Sami has promised a prize if Jo wins|The crowd has blocked Jo’s view of the track|The other runners are already resting. Losing even more time costs Jo some pride.",
      "What is the strongest claim supported by the described photograph?|Sami lined up wearing both pieces of his number|Sami completed the entire fun run without stopping|The official personally entered Sami in the race|Jo stayed to watch her brother finish|The front row at the start answers Sami’s immediate worry. Jo explicitly leaves the result unknown.",
      "How does the second account revise the recording?|It changes our view of who was helping whom|It proves that the commentator invented both runners|It shows that the cheering was for a different race|It reveals that Jo had secretly won the relay|The commentator thinks a faster runner helps Jo. Jo explains why she slowed to help her brother start."
    ],
    "Write two sentences a careful commentator could say live, before hearing Jo’s story.",
    "Two runners in blue are moving together, one carrying the baton on the track and one on the grass. The runner on the grass has dropped back and the crowd is cheering as the baton comes home.");

  add("The clock that lied twice", "Logic mystery",
    "Keep three clocks separate. Convert each reading to the same clock before you decide whether two accounts conflict.",
`When the silver kite vanished from its hook at the exhibition, the first thing everyone did was look at the clock. This was unfortunate. The exhibition was called A Hundred Years of Time and the room contained thirty-seven clocks.

Only three matter to this story. The desk clock stood beside the visitors’ book. The tower clock was visible through the high window. The little clock in the camera printed a time across the bottom of every picture.

At the beginning of the day, the caretaker checked all three against the same time signal. The tower was exactly right. The desk clock was five minutes fast. The camera clock was two minutes slow. She wrote the differences on a card and slipped it under the desk calendar. All three clocks kept the same time differences throughout the day.

At the end of the afternoon we found two photographs taken automatically whenever the exhibition door opened. In the first, stamped 3.08, the silver kite was on its hook. In the second, stamped 3.14, the hook was empty. Both pictures showed the entire wall, from the skirting board to the high window. Neither showed the ceiling.

A visitor had signed the book at 3.17 by the desk clock. In the comments column she had written, “What a clever way to use the breeze!” When we rang her, she remembered seeing the silver kite tugging upwards on a long thread as she wrote. She was quite certain that she had already been in the room for several minutes.

The guide remembered closing the high window when the tower showed 3.15. He remembered because he was due to give a talk at a quarter past three and he disliked talking over the rattle of the loose glass.

“Impossible,” said the exhibition manager. “The camera shows an empty hook at fourteen minutes past. He must have closed the window after the kite disappeared. And how did our visitor see the kite three minutes later?”

The caretaker handed him the card.

He studied it. Then he looked at the photograph again. “I suppose we had better find out who took it.”

The caretaker, who had been looking up for some time, fetched a ladder. When she came back she was carrying the kite. A pale length of thread still connected it to a small brass ring above the empty hook.

The next morning there was a new exhibit beside the visitors’ book. It was the caretaker’s card. The manager had given it a title of his own.

Two ways of being perfectly punctual and completely wrong.`, [
      "Why does the opening call looking at a clock unfortunate?|There are many possible time displays to consult|The visitors have arrived before the exhibition opens|A single broken clock controls the entire building|The missing kite has covered the tower face|The next sentence turns a sensible action into a comic problem by revealing thirty-seven clocks.",
      "What time did the tower show in the first photograph’s moment?|3.10|3.06|3.08|3.13|The camera runs two minutes behind the tower, so add two to its 3.08 stamp.",
      "What was the tower time when the visitor signed?|3.12|3.15|3.19|3.22|The desk shows five minutes later than the actual time. Subtract five from 3.17.",
      "Which sequence is supported after correction?|First photo, signature, window closed, second photo|Signature, first photo, second photo, window closed|First photo, window closed, second photo, signature|Window closed, signature, first photo, second photo|Tower times are 3.10, 3.12, 3.15 and 3.16 in that order.",
      "Which point about the window remains uncertain?|Whether the kite left the hook before 3.15|Whether the guide could see the tower|Whether the guide was due to speak at 3.15|Whether the high window could be opened|The two photographs bracket the closing time. The visitor reports movement without giving the moment of departure from the hook.",
      "Why mention the limits of the camera’s view?|They leave room for the kite above the frame|They show why the photograph’s time is inaccurate|They establish who last opened the door|They prove the visitor could see the caretaker|The camera misses the ceiling. An empty hook is compatible with a kite suspended higher up.",
      "What assumption survives the manager’s first correction?|An empty hook means someone carried the kite away|All three clocks show the tower time|The window must have shut after the second picture|The visitor signed in after the guide’s talk|After reading the card the manager still asks who took the kite, although no removal has been shown.",
      "What are the manager’s two chief errors in reasoning?|Comparing mismatched times and assuming someone took the kite|Trusting the tower and questioning the camera clock|Asking the visitor for evidence and checking the guide’s memory|Looking at the second photograph and keeping the card|One error concerns the time scale. The second concerns what the limited photograph can establish."
    ],
    "Could the kite have lifted off at 3.13 by the tower? Give a reason for your answer and one limit on your certainty.",
    "Yes. The hook is occupied at 3.10 and empty at 3.16. A lift at 3.13 would also fit the visitor noticing movement at 3.12. No photograph captures the moment of release, so another time in the interval is possible.");

  add("The last square on the quilt", "Paired arguments and synthesis",
    "Find the value each writer is protecting. Then look for a decision that honours more than one value without pretending the disagreement has disappeared.",
`Letter from the outgoing Year 6 class

Dear next year’s class,

When we started the anniversary quilt, we drew a square for every year the school had been open. A hundred years, a hundred squares. An excellent plan, if you happen to know something interesting about every single year.

We chose our own year first. Our square shows the day the hail came through the roof of the music room and landed inside the big drum. We were there. We know what it sounded like. We spent a whole lesson deciding how to sew a noise.

Other years were easy too. The first school bus survives in three photographs. Somebody kept a programme from the concert when all the instruments were made of vegetables. We even found a receipt for forty-eight cabbages.

For the thirty-seventh year we found almost nothing. The register gives us names, the caretaker’s book says the west fence was mended and a page has been torn out of the school magazine. We embroidered a white square with a very small question mark in the middle.

Please leave it that way. Otherwise, when the quilt hangs in the hall, people will think we knew everything.

Reply from next year’s class, written the following March

Dear makers,

We put your quilt on a table at the reunion. Three people stopped at the white square. One of them was a pupil that year. She remembers sitting on a fence with her best friend, waiting to see who could spot the school bus first. She cannot remember which fence. Another visitor remembers painting the west fence blue. A third says it had always been green.

We like your question mark. It did something none of the other squares did. It got strangers talking to one another. We also think that a whole year of getting up, walking to school, losing pencils, making friends and waiting for a bus deserves more than a small black curl of thread.

We are sending you a sketch.

Description of the enclosed sketch

The white square is unchanged except for a line of loose stitches along its lower edge. From this line hangs a narrow pocket, made from the same cloth as the back of the quilt. Three cards stick out. Each carries a visitor’s words, the date of the reunion and the words “as remembered by”, followed by a name. There is room for more cards.

On the back of the sketch someone has written, “Do you still have the leftover white cotton?”`, [
      "Why include the struggle to sew a noise?|Representing an eyewitness account takes imagination|It explains why the class abandoned the music square|It establishes that no one heard the hail clearly|It suggests the class wanted a quilt that could play music|Knowing what happened still leaves the problem of turning sound into stitches.",
      "What does the cabbage receipt contribute?|A routine purchase supports an unusual story|It confirms which vegetables each musician played|It records the exact year the school bus appeared|It explains how the roof was repaired|The receipt supports the vegetable theme without identifying an instrument or its player.",
      "Why is “almost” important in “almost nothing”?|A few records survive but leave much untold|The students are certain the register is a forgery|The missing page has already been recovered|The class has found no evidence that the school opened|Names and a fence repair are known. The gap concerns what those facts can tell the makers.",
      "What can the caretaker’s book confirm about the new accounts?|The west fence needed work that year|The friends sat on the west fence|The west fence was painted blue after repairs|The bus stopped directly beside the fence|The record says the fence was mended. It gives neither its colour nor the place where the friends waited.",
      "How do the two classes value the question mark differently?|One values an honest gap, the other the conversation it starts|One wants to hide the missing year, the other wants to replace every square|One sees a joke, the other sees a challenge to find the torn page|One trusts memories alone, the other accepts only written records|The original makers worry about appearing certain. The next class has watched visitors respond to the gap.",
      "Why list ordinary activities such as losing pencils?|To defend the value of everyday history|To identify the people named in the register|To prove what happened on the day of the reunion|To suggest that the class has misplaced its research|The list widens the idea of what is worth showing beyond unusual events like a hailstorm.",
      "Why put “as remembered by” on each card?|To keep the stories while making their source clear|To certify the speaker’s version as the final one|To indicate that every visitor agreed on the details|To give the date when the fence was painted|Attribution allows readers to weigh conflicting memories without presenting either colour as settled.",
      "What is the effect of the last question about cotton?|It offers the first class a part in the new plan|It proves the pocket has already been sewn on|It asks the first class to withdraw its letter|It confirms that the cards will replace the quilt|Asking for a practical contribution suggests shared work ahead while leaving the response open."
    ],
    "Should one of the fence colours be embroidered permanently? Use the book, a memory and the sketch in your argument.",
    "I would keep the cloth white. The book confirms a repair, but one visitor remembers blue and another recalls green. The pocket can hold both accounts with names attached. Embroidering one colour would give it a certainty the surviving record cannot supply.");
  window.Year6Challenges = bank;
})();
