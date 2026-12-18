// The Year 2 reading library and the English skills page use the same passages.
(() => {
  const stories=[];
  function add(t,p,glossary,rows){
    const w=glossary.split('|').map(s=>s.split('/'));
    const qs=rows.map(line=>{
      const [prompt,answer,b,c,d,why]=line.split('|');
      return [prompt,[answer,b,c,d],0,why];
    });
    stories.push({t,p,w,learn:'Find a clue in the text. Tell a partner which words helped you decide.',qs});
  }
  add('The Empty Nest','On Monday, Noor saw three little birds in a nest. On Friday, the nest was empty. “Where did they go?” she asked. Then she heard a soft cheep. Three young birds sat on a low branch. One flapped its wings and flew to the fence. Noor smiled. She knew now why the nest was empty.',
    'empty/with nothing inside|cheep/a little bird call|flapped/moved up and down',[
      'What is the story mainly about?|Noor finds out where the young birds went.|Noor makes a nest.|A bird builds a fence.|Three birds learn to sing.|The empty nest is the puzzle that Noor solves.',
      'How many little birds did Noor see on Monday?|Three|Two|Four|One|The first line gives the number.',
      'What did Noor hear when the birds went “cheep”?|A soft bird call|A bell|The wind|An old gate|Noor hears the birds before she sees them.',
      'What happened just after Noor heard the sound?|She saw birds on a branch.|She built a nest.|She went home.|She saw eggs.|Read the line after the soft cheep.',
      'Why was the nest probably empty?|The birds were ready to leave it.|Noor moved the nest.|It was too wet to see.|The fence fell down.|One bird could already fly to the fence.',
      'Which detail best shows that Noor felt happy at the end?|She smiled.|She asked a question.|It was Friday.|The nest was empty.|The smile gives a clue about her feeling.'
    ]);
  add('A Note for Finn','Dear Finn,\nI have gone to the shed to fix the red cart. Please put the picnic rug in the blue bag. Then bring the bag to the big tree. I will meet you there when the cart is ready. We can pull our lunch all the way to the pond!\nLove, Gran',
    'shed/a small building for tools|rug/a thick cover to sit on|cart/a small wagon',[
      'Why did Gran write this note?|To tell Finn how to help with the picnic|To teach Finn to swim|To sell the cart|To say the trip is over|Gran tells Finn what to pack and where to go.',
      'What colour is the bag?|Blue|Red|Green|Yellow|Red describes the cart. The bag is blue.',
      'What is a cart in this note?|A small wagon|A blanket|A tool box|A tree|Gran plans to pull the lunch in it.',
      'What should Finn do before taking the bag to the tree?|Put the rug in it.|Fix the shed.|Go to the pond.|Wash the cart.|The word “Then” comes after the packing job.',
      'Why might Gran want the cart for the trip?|It will help carry lunch.|It will catch fish.|It will keep the pond full.|It will help them climb.|Gran says they can pull their lunch to the pond.',
      'Where will Finn meet Gran first?|By the big tree|Inside the shed|At the pond|In the kitchen|“There” points back to the big tree.'
    ]);
  add('Rain on the Roof','Tip, tap, tip, tap,\nRain wakes up my sleepy cat.\nDrip, drop, drip, drop,\nLittle feet begin to hop.\nOut she runs to catch a drop,\nBack she comes with one wet paw.\nTap, tap, tap again,\nNow she watches from the door.',
    'paw/a cat’s foot|hop/a small jump|drip/fall in little drops',[
      'What happens in this poem?|A cat tries to catch the rain.|A dog chases a cat.|A child builds a roof.|A cat gets lost.|The lines follow the cat from sleep to the door.',
      'What wakes the cat?|Rain|A bell|Food|A dog|Rain wakes the sleepy cat in the second line.',
      'Which word means a cat’s foot?|Paw|Roof|Tap|Drop|The cat comes back with one wet paw.',
      'What does the cat do after running out?|Comes back with a wet paw|Falls asleep|Eats lunch|Climbs the roof|The next line begins with “Back”.',
      'Why might she stay by the door at the end?|She wants to watch without getting wetter.|She cannot see rain there.|She is waiting for a train.|She wants to wake the rain.|She returns after getting wet.',
      'Which two words rhyme in the poem?|Drop and hop|Rain and cat|Feet and paw|Door and tap|Listen to the ending sound in drop and hop.'
    ]);
  add('The Paper Bridge','Ravi set two books a little way apart. He laid a flat sheet of paper across the gap. He put a toy car on top. The paper sagged and the car fell. Then Ravi folded the paper back and forth like a fan. He put it across the same gap. This time the paper held the car. “Let’s try a bus!” he said.',
    'gap/a space between things|sagged/bent down in the middle|flat/smooth and level',[
      'What is Ravi trying to do?|Make a paper bridge hold a toy|Read a book about cars|Find a lost bus|Draw a road|Ravi tries two ways to hold the car over a gap.',
      'What did Ravi place at each side of the gap?|A book|A block|A cup|A fan|He put two books a little way apart.',
      'What did the paper do when it sagged?|Bent down|Flew up|Changed colour|Got wet|The car fell as the paper bent down.',
      'What did Ravi change after the car fell?|He folded the paper.|He moved the books together.|He got a new car.|He took away one book.|The second try uses folds.',
      'Why does Ravi want to try a bus?|To see if the bridge can hold another toy|To go to school|To buy paper|To read a map|The bridge held one toy and Ravi wants to test it again.',
      'Which part stayed the same in both tries?|The gap between the books|The shape of the paper|The result|The number of folds|He used the same gap both times.'
    ]);
  add('The Lunch Swap','Ari opened his lunch box. Inside was a little note that said, “Good luck at dance, Liv!” Ari did not have dance today. His sister Liv did. He looked at the lid. It had a green star. His box had a blue star. Ari found Liv by the hall. She was holding a lid with a blue star. They both laughed and swapped boxes.',
    'lid/the top of a box|swapped/traded one thing for another|luck/a hope that things go well',[
      'What problem do Ari and Liv solve?|They have each other’s lunch boxes.|They miss a bus.|They cannot find the hall.|They lose a dance shoe.|The stars and note help them work out the mix-up.',
      'Which star belongs on Ari’s box?|Blue|Green|Red|Gold|Ari remembers that his own box has a blue star.',
      'What did they do when they swapped?|Traded boxes|Threw the boxes away|Wrote notes|Ate together|Each child gave the other a box.',
      'Which clue did Ari find first?|The note|Liv’s blue lid|Liv at the hall|A dance shoe|He reads the message before checking the lid.',
      'Why did the note seem odd to Ari?|It was for Liv.|It had no words.|It was wet.|It was a map.|The note names his sister and mentions her dance.',
      'What might stop this mix-up next time?|Check the stars before packing.|Use two plain lids.|Hide the boxes.|Leave the lids at home.|Each colour tells whose box it is.'
    ]);
  add('Make a Leaf Print','Find a fallen leaf. Put it on a table with the bumpy side up. Lay a sheet of thin paper over it. Hold the paper still with one hand. Rub the side of a crayon gently across the paper. Lift the paper to see your print. Can you see lines that look like little roads?',
    'bumpy/not smooth|gently/softly and with care|print/a picture made from a shape',[
      'What does the text teach you?|How to make a leaf print|How to grow a tree|How to make a crayon|How to read a road map|The steps make a picture from a leaf.',
      'Which side of the leaf faces up?|The bumpy side|The smooth side|The paper side|The wet side|Read the second instruction.',
      'What does gently mean?|With care|With a hard push|At top speed|With a shout|A light touch helps keep the paper still.',
      'What do you put over the leaf before rubbing?|Thin paper|A heavy book|Another leaf|Paint|The paper goes between the leaf and the crayon.',
      'Why hold the paper still?|To stop the picture from slipping out of place|To water the leaf|To make the crayon longer|To change the table colour|The lines will stay together if the paper does not move.',
      'What are the little roads most likely to be?|Lines from the leaf|Cracks in the table|Streets near the school|New crayons|Rubbing shows the raised lines of the leaf.'
    ]);
  add('A Home on Its Back','A garden snail has a soft body and a hard shell. When it moves, the shell goes too. The snail moves on one wide foot. It leaves a shiny trail behind. When our class went outside after rain, we saw a trail on a pot. We followed it slowly. At the other end, under a leaf, was a snail.',
    'shell/a hard cover|trail/a mark left along a path|shiny/bright when light falls on it',[
      'What is this text mostly about?|How a snail moves and leaves a clue|How to paint a pot|How a bird flies|Why rain falls|The class follows the mark made by a snail.',
      'How many wide feet does this snail use?|One|Two|Four|Six|The text says it moves on one wide foot.',
      'What is a trail here?|A mark showing where the snail went|A shell|A leaf|A foot|The children can follow the trail to its end.',
      'What did the class do after seeing the trail?|Followed it|Went inside at once|Picked flowers|Washed the pot|The next line says they followed it slowly.',
      'Why is the shell like a home on the snail’s back?|The snail carries its cover as it moves.|The shell grows on a pot.|The shell is made of leaves.|The shell can run away alone.|The shell stays with the snail.',
      'Which two words describe different parts of the snail?|Soft and hard|Hot and cold|Big and tiny|Fast and loud|The body is soft and the shell is hard.'
    ]);
  add('Save a Seat for Reading','I think our class needs a reading seat near the window. The light there helps me see the words. That corner is quiet, too. We could put a cushion on our spare chair. We could take turns and use a little sand timer. When the sand runs out, it is the next reader’s turn. Can we try it on Monday?',
    'spare/extra and free to use|cushion/a soft pad|timer/a thing that shows how much time has passed',[
      'What does the writer want?|A reading seat by the window|A longer lunch|A new classroom|A bigger window|The first line states the request.',
      'What could make the chair softer?|A cushion|A timer|A book|A pencil|A cushion could go on the spare chair.',
      'What does spare mean here?|Extra and ready to use|Broken|Too small|Already taken|The chair is free for the new reading spot.',
      'What happens when the sand runs out?|Another reader gets a turn.|The window shuts.|Everyone goes home.|The class buys a seat.|The timer marks a change of reader.',
      'Why use a timer?|To give readers fair turns|To make the light brighter|To keep the cushion clean|To count the books|Each reader gets a turn of the same length.',
      'Which reason supports the choice of corner?|It is quiet and light.|It has a noisy door.|It is far from light.|It has two clocks.|The writer gives two reasons near the start.'
    ]);
  add('The Long Way Home','On the walk home, Asha always took the short path by the pond. Today a sign said, “Path closed. Baby ducks crossing.” She took the long path up the hill instead. From the top she saw a line of tiny ducks following their mother into the water. “I’m glad I came this way,” she told Dad.',
    'path/a track to walk on|closed/not open for use|instead/in place of something else',[
      'What changes on Asha’s walk?|She takes a new path and sees ducks.|She rides to school.|She loses a sign.|She takes a boat home.|The closed path leads to a surprise on the hill.',
      'Where did the long path go?|Up the hill|Across a bridge|Into a shop|Through a tunnel|The text describes the long path up the hill.',
      'What does closed mean on the sign?|People cannot use the path now.|The path is short.|The path is new.|The path is near a shop.|Asha needs a different route.',
      'What did Asha see first on this walk?|The sign|A baby duck in the water|The view from the top|Ducks in a line|She reads the sign before going up the hill.',
      'Why was Asha glad about the longer walk?|She could watch the duck family.|She wanted to miss dinner.|The hill was shorter.|She could remove the sign.|Her words come just after the lovely view.',
      'Who led the baby ducks?|Their mother|Asha|Dad|A dog|The young ones followed their mother.'
    ]);
  add('The Silent Show','A red cloth hung between two chairs. Behind it, Ben held a sock with long paper ears. Mina made a small carrot pop up. The sock hopped towards it. The carrot hid. The sock looked left, then right. At last the carrot landed on its nose! The whole class laughed. Ben and Mina had told a story without saying one word.',
    'silent/with no talking or sound|pop up/appear quickly|towards/in the direction of',[
      'What did Ben and Mina do?|Put on a show without words|Planted a carrot|Washed their socks|Sang to the class|The children tell a story with things that move.',
      'What did Ben add to the sock?|Long paper ears|A red hat|Two wheels|A bell|The ears were made of paper.',
      'What did the carrot do when it popped up?|Appeared quickly|Broke in half|Grew in soil|Rolled away slowly|It came into view suddenly.',
      'What happened just before the class laughed?|The carrot landed on the sock’s nose.|The cloth went up.|Mina found a chair.|Ben made the ears.|Look at the event right before the laugh.',
      'Which animal did the sock probably play?|A rabbit|A fish|A snake|A duck|Long ears, hopping and a carrot are the clues.',
      'How could the class follow the story?|By watching the movements|By reading a long letter|By listening to a song|By asking the sock questions|The sock moved and looked for the carrot.'
    ]);
  window.English2Stories=stories;
})();
