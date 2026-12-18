// Each topic runs from an independent attempt through two examples to a new challenge.
// The first choice is the answer in the source. The player varies its location.
// Voice keys refer to the opening prompt, evidence, clue and conclusion in reading-cues.
export const readings = {
  "oc": {
    "quick": [
      {
        "passage": "At dusk, bats leave their roosts. Some feed on insects. Others visit flowers for nectar.",
        "question": "Which heading covers all three sentences?",
        "choices": [
          "Food for bats at dusk",
          "How insects escape bats",
          "Where bats sleep at night"
        ],
        "clue": "feed",
        "steps": [
          "Notice when the bats leave. Both sentences that follow describe a search for food.",
          "Find what both groups of bats are doing. A main idea needs to cover both examples.",
          "The sentences describe when bats feed and what they eat."
        ],
        "voice": [
          "3r0q",
          "3r0p",
          "3r0h",
          "3r0why"
        ],
        "full": true
      },
      {
        "passage": "After the storm, a wet line marked the wall above the garden beds. Twigs lay caught in the fence wire.",
        "question": "Which detail best supports the idea that water rose above the beds?",
        "choices": [
          "The wet line on the wall",
          "The twigs in the wire",
          "The timing of the storm"
        ],
        "clue": "above the garden beds",
        "steps": [
          "Separate evidence of rain from evidence of how high the water climbed.",
          "Look for a clue that shows the height the water reached, rather than just signs of rain.",
          "The height of the mark gives direct evidence of the water level."
        ],
        "voice": [
          "4r0q",
          "4r0p",
          "4r0h",
          "4r0why"
        ],
        "full": true
      },
      {
        "passage": "A class counted litter, added labelled bins and checked the playground a week later. They found less rubbish.",
        "question": "Which sentence best summarises the passage?",
        "choices": [
          "The class found less litter after adding labelled bins.",
          "The class counted litter but left the playground unchanged.",
          "A new bin stopped all littering within a week."
        ],
        "clue": "less rubbish",
        "steps": [
          "Find what the class changed and what it noticed a week later.",
          "Keep the action and its result. Leave out small details like the exact day.",
          "A summary includes the main action and its result."
        ],
        "voice": [
          "3r5q",
          "3r5p",
          "3r5h",
          "3r5why"
        ],
        "full": true
      },
      {
        "passage": "On the path to camp, the group had to jump over a pool of water. The scouts found a blocked drain, cleared leaves from its grate and watched the puddle shrink. Within minutes they could walk back in single file without wetting their socks.",
        "question": "Which summary keeps the cause and result?",
        "choices": [
          "Removing a blockage allowed the path to drain.",
          "A puddle washed leaves out of the drain.",
          "The scouts moved to a drier campsite."
        ],
        "clue": "puddle shrink",
        "steps": [
          "Look for what changed immediately after the leaves came out.",
          "Connect the action that removed the blockage to the change in the water.",
          "It connects what the scouts did with the change they observed."
        ],
        "voice": [
          "4r5q",
          "4r5p",
          "4r5h",
          "4r5why"
        ],
        "full": false
      }
    ],
    "paired": [
      {
        "passage": "A · Ari wanted the old tree to stay because birds nested there.\nB · Lee wanted space for a bigger court.",
        "question": "What matters most to Ari in this passage?",
        "choices": [
          "Keeping a nesting place safe",
          "Giving players room to practise",
          "Moving a court away from the birds"
        ],
        "clue": "because birds nested there",
        "steps": [
          "Read each person’s reason separately. Which reason belongs to Ari?",
          "Follow the reason Ari gives. Lee has a different priority.",
          "Ari gives the birds’ nests as the reason for keeping the tree."
        ],
        "voice": [
          "3r4q",
          "3r4p",
          "3r4h",
          "3r4why"
        ],
        "full": false
      },
      {
        "passage": "A · We stood beside the stage. Even the pavement shook with the drums.\nB · We stayed near the food stalls. I still remember the smell of toasted coconut.",
        "question": "How could a student learn why these accounts of one festival differ?",
        "choices": [
          "Ask each family where they stood and what they noticed.",
          "Decide the quieter account must be incorrect.",
          "Assume the two families went on different days."
        ],
        "clue": "beside the stage",
        "steps": [
          "Find one detail each writer noticed that the other left out.",
          "People notice different parts of an event. Ask what each family saw before comparing their accounts.",
          "Different accounts can show what an event means to different people."
        ],
        "voice": [
          "3g2q",
          "3g2p",
          "3g2h",
          "3g2why"
        ],
        "full": false
      },
      {
        "passage": "A · Museum label\nWooden butter paddles, each the length of a hand.\nB · Recorded memory\n“We soaked them first. Otherwise the butter stuck to the wood.”",
        "question": "What does the recorded account add to the museum label?",
        "choices": [
          "A trick the owner learnt while making butter",
          "The exact length in centimetres",
          "The year the wood was cut"
        ],
        "clue": "soaked them first",
        "steps": [
          "Decide which source shows the tool and which describes using it.",
          "An object shows its shape. A firsthand account can explain what happened when someone used it.",
          "A first-hand account can explain a particular experience."
        ],
        "voice": [
          "4g2q",
          "4g2p",
          "4g2h",
          "4g2why"
        ],
        "full": false
      },
      {
        "passage": "A · My diary\nThe rain washed our chalk drawings down the drain. A ruined afternoon!\nB · Farm report\nAfter a dry month the seedlings have had a welcome soaking.",
        "question": "What explains the difference?",
        "choices": [
          "The rain spoilt one activity but helped another.",
          "Only the farmer knew that it had rained.",
          "The diary describes a longer shower."
        ],
        "clue": "welcome soaking",
        "steps": [
          "Find the words each writer uses for the very same afternoon.",
          "The rainfall is the same. Ask what each writer wanted to do that day.",
          "Rain disrupted one person’s plans and helped the farm."
        ],
        "voice": [
          "5r4q",
          "5r4p",
          "5r4h",
          "5r4why"
        ],
        "full": false
      }
    ],
    "inference": [
      {
        "passage": "Ravi scanned the empty platform, checked his watch again and tightened his grip on his ticket.",
        "question": "What can you infer about Ravi?",
        "choices": [
          "He is worried about the train.",
          "He is looking for the ticket he lost.",
          "He is glad that his journey has ended."
        ],
        "clue": "checked his watch again",
        "steps": [
          "Find the small word that shows Ravi has already looked at the time.",
          "Notice repeated actions. Checking the time again suggests that waiting is making Ravi uneasy.",
          "Checking the time repeatedly and gripping the ticket suggest worry."
        ],
        "voice": [
          "3r1q",
          "3r1p",
          "3r1h",
          "3r1why"
        ],
        "full": true
      },
      {
        "passage": "Asha slid a folded note under the door, paused to listen, then hurried down the empty corridor.",
        "question": "Which inference fits these actions?",
        "choices": [
          "She would rather deliver the message unnoticed.",
          "She hopes someone will invite her in.",
          "She wants everyone to hear the news."
        ],
        "clue": "paused to listen",
        "steps": [
          "Trace what Asha does between delivering the note and leaving.",
          "Consider the pause and the quick departure together. Which intention would explain both?",
          "Listening and using the empty corridor suggest she wants to avoid attention."
        ],
        "voice": [
          "4r1q",
          "4r1p",
          "4r1h",
          "4r1why"
        ],
        "full": true
      },
      {
        "passage": "The clock ticked in the kitchen. The mouse moved across the floor without waking the cat. Only a tiny trail in the flour showed where it had been.",
        "question": "Which verb most clearly suggests quiet, careful movement?",
        "choices": [
          "Crept",
          "Bounded",
          "Clattered"
        ],
        "clue": "without waking the cat",
        "steps": [
          "Use the sleeping cat to work out the kind of movement that would fit.",
          "Choose a verb that tells us how the mouse moved, as well as what it did.",
          "Crept gives a more precise picture of quiet movement."
        ],
        "voice": [
          "3v5q",
          "3v5p",
          "3v5h",
          "3v5why"
        ],
        "full": false
      },
      {
        "passage": "The kite was flying again, though no one had seen it leave the shed. When asked who repaired the kite, Dev glanced at his taped fingers and pushed the spare string behind his chair.",
        "question": "What is most strongly implied?",
        "choices": [
          "Dev probably helped mend it in secret.",
          "Dev hopes someone will lend him string.",
          "Dev has just damaged the kite."
        ],
        "clue": "taped fingers",
        "steps": [
          "Find one sign on Dev’s hands and one object he tries to hide.",
          "Combine a physical sign of repair with an action that suggests Dev wants to hide something.",
          "The tape and spare string connect Dev to the repair."
        ],
        "voice": [
          "5r1q",
          "5r1p",
          "5r1h",
          "5r1why"
        ],
        "full": false
      }
    ],
    "vocab": [
      {
        "passage": "The hall was packed. Every seat was taken and people stood along the walls.",
        "question": "What does packed mean in this passage?",
        "choices": [
          "Full of people",
          "Ready for a journey",
          "Neatly arranged"
        ],
        "clue": "Every seat was taken",
        "steps": [
          "Read the sentence after “packed”. Where could late arrivals sit?",
          "Replace packed with a phrase that explains why some people had to stand.",
          "Full seats and people standing show the hall was crowded."
        ],
        "voice": [
          "3v0q",
          "3v0p",
          "3v0h",
          "3v0why"
        ],
        "full": true
      },
      {
        "passage": "“Sam sat on the bank and watched the river.”",
        "question": "Which meaning of bank fits?",
        "choices": [
          "The sloping edge of water",
          "A place to deposit money",
          "A row of switches"
        ],
        "clue": "river",
        "steps": [
          "Try the possible meanings beside the word “river”.",
          "The surrounding scene matters. Try each meaning of bank and keep the one that fits.",
          "The river tells you which meaning is intended."
        ],
        "voice": [
          "4v3q",
          "4v3p",
          "4v3h",
          "4v3why"
        ],
        "full": true
      },
      {
        "passage": "“Leah peered through the narrow gap.” She leaned closer to make out a shape inside.",
        "question": "Which meaning fits peered?",
        "choices": [
          "Looked carefully",
          "Stepped backwards",
          "Pointed suddenly"
        ],
        "clue": "leaned closer",
        "steps": [
          "Find the action Leah takes to see the object more clearly.",
          "Imagine trying to see through a small gap. Choose a meaning that matches that effort.",
          "The narrow gap and need to lean closer suggest careful looking."
        ],
        "voice": [
          "4v0q",
          "4v0p",
          "4v0h",
          "4v0why"
        ],
        "full": true
      },
      {
        "passage": "A narrow track led down to the crossing. The creek was usually shallow, but after the storm it surged over the low bridge. By noon the track had vanished under brown water.",
        "question": "What does surged suggest?",
        "choices": [
          "Rushed with force",
          "Rose almost unnoticed",
          "Turned back upstream"
        ],
        "clue": "over the low bridge",
        "steps": [
          "Compare the usual height of the creek with its height after the storm.",
          "Compare the creek before and after the storm. Think about how fast the water was moving.",
          "Water rising over a bridge after a storm suggests strong movement."
        ],
        "voice": [
          "3r2q",
          "3r2p",
          "3r2h",
          "3r2why"
        ],
        "full": false
      }
    ],
    "purpose": [
      {
        "passage": "A leaflet says, “Bring your reusable bottle on Tuesday. Together we can cut the rubbish after sports day.”",
        "question": "What does the writer mainly want readers to do?",
        "choices": [
          "Ask students to bring a reusable bottle",
          "Explain how bottles are made",
          "Announce the sports day results"
        ],
        "clue": "Bring",
        "steps": [
          "Find the verb that tells the reader what to do on Tuesday.",
          "Find the action the leaflet asks the reader to take. That tells you its purpose.",
          "The direct request invites readers to take action."
        ],
        "voice": [
          "4r3q",
          "4r3p",
          "4r3h",
          "4r3why"
        ],
        "full": true
      },
      {
        "passage": "A pupil is writing to the principal. A persuasive letter gives a request and a reason that matters to its reader.",
        "question": "Which reason supports planting a shade tree at school?",
        "choices": [
          "It would keep the playground cooler at lunchtime.",
          "The school has a garden club on Mondays.",
          "Some trees lose their leaves in autumn."
        ],
        "clue": "reason",
        "steps": [
          "Find the request and think about who would benefit.",
          "Imagine you are the reader. Which benefit would help you agree to the request?",
          "Shade is a benefit that directly supports the request."
        ],
        "voice": [
          "3e4q",
          "3e4p",
          "3e4h",
          "3e4why"
        ],
        "full": false
      },
      {
        "passage": "You are writing to request a meeting with the school principal.",
        "question": "Which wording has the most suitable tone?",
        "choices": [
          "Could we arrange a time to discuss my idea?",
          "I expect you in my room after lunch.",
          "I might tell my friends about the meeting."
        ],
        "clue": "principal",
        "steps": [
          "Picture the reader and the response you hope to receive.",
          "Choose language that respects the reader and makes your request clear without demanding a response.",
          "The wording is specific and respectful."
        ],
        "voice": [
          "5v5q",
          "5v5p",
          "5v5h",
          "5v5why"
        ],
        "full": true
      },
      {
        "passage": "“Who wants to see another picnic spot buried in litter?” begins a speech about park bins. The speaker then points to a bin so full that its lid will not close.",
        "question": "Why open with this question?",
        "choices": [
          "To get the audience to agree there is a problem",
          "To ask for a count of visitors",
          "To discover where listeners last had lunch"
        ],
        "clue": "Who wants",
        "steps": [
          "Try answering the first sentence aloud. Would many listeners say yes?",
          "Imagine the answer the speaker expects. How might that answer prepare listeners for the proposal?",
          "The rhetorical question encourages a shared starting point."
        ],
        "voice": [
          "5r3q",
          "5r3p",
          "5r3h",
          "5r3why"
        ],
        "full": false
      }
    ],
    "poetry": [
      {
        "passage": "At sunrise, the ridge wore a scarf of mist.\nBy breakfast, the hills had slipped it off.",
        "question": "What does the scarf image help the reader picture?",
        "choices": [
          "Mist curving around the ridge",
          "A narrow path across the hill",
          "Snow falling onto a jacket"
        ],
        "clue": "scarf of mist",
        "steps": [
          "Find the item of clothing in the line and the thing wearing it.",
          "Picture how a scarf sits around a neck. Transfer that shape to the landscape.",
          "The metaphor compares the position of the mist to a scarf."
        ],
        "voice": [
          "5r2q",
          "5r2p",
          "5r2h",
          "5r2why"
        ],
        "full": false
      },
      {
        "passage": "A breeze played softly with the mat.\nA sudden ___ blew off my hat.",
        "question": "Which word best fits the second line?",
        "choices": [
          "Gust",
          "Drip",
          "Glow"
        ],
        "clue": "blew off my hat",
        "steps": [
          "Look at the speed of the wind and what happens to the hat.",
          "The wind now has enough force to lift a hat. It has changed from a gentle breeze.",
          "A gust is a short, strong rush of wind. The word “sudden” helps you hear the change."
        ],
        "voice": [
          "2v5q",
          "2v5p",
          "2v5h",
          "2v5why"
        ],
        "full": false
      },
      {
        "passage": "When the curtain rose, butterflies filled Amira’s stomach.\nShe took one breath and sang.",
        "question": "What does the expression suggest?",
        "choices": [
          "She was nervous before singing.",
          "She had forgotten to eat.",
          "She was watching insects fly."
        ],
        "clue": "butterflies",
        "steps": [
          "Find the moment on stage and the image that goes with it.",
          "Consider the moment just before a performance. The image describes a feeling inside the body.",
          "The idiom describes a fluttery feeling before an important moment."
        ],
        "voice": [
          "5v3q",
          "5v3p",
          "5v3h",
          "5v3why"
        ],
        "full": false
      },
      {
        "passage": "The city exhaled as the last bus left.\nOne window blinked, then all was still.",
        "question": "What technique gives the city a human action?",
        "choices": [
          "Personification",
          "An exact description of the weather",
          "A list of directions"
        ],
        "clue": "exhaled",
        "steps": [
          "Ask which action normally belongs to a living creature.",
          "Ask whether a city can literally breathe. Identify the living action given to a place.",
          "Exhaling is a human action attributed to the city."
        ],
        "voice": [
          "6r2q",
          "6r2p",
          "6r2h",
          "6r2why"
        ],
        "full": false
      }
    ],
    "sequence": [
      {
        "passage": "First, rinse the seeds. Next, place them on damp paper. Finally, cover the tray.",
        "question": "How is this text organised?",
        "choices": [
          "A procedure in time order",
          "A problem with two solutions",
          "A list of similarities"
        ],
        "clue": "Finally",
        "steps": [
          "Circle the words at the start of each instruction.",
          "Find the words introducing each instruction. They tell us how the author organised the text.",
          "The time words guide the reader through a procedure."
        ],
        "voice": [
          "3r3q",
          "3r3p",
          "3r3h",
          "3r3why"
        ],
        "full": true
      },
      {
        "passage": "An ice cube keeps its shape in a cup. When it melts, the water takes the shape of the cup.",
        "question": "What changed when the ice melted?",
        "choices": [
          "The ice became liquid and took the cup’s shape.",
          "The water became a solid block.",
          "The cup changed shape to fit the ice."
        ],
        "clue": "melts",
        "steps": [
          "Find the object before and after the word “melts”.",
          "Compare solid ice with liquid water. The material stays the same while its form changes.",
          "Solid water changed into liquid water."
        ],
        "voice": [
          "3s1q",
          "3s1p",
          "3s1h",
          "3s1why"
        ],
        "full": true
      },
      {
        "passage": "“Jai handed his map to Ben when he got lost.” The word he could refer to either boy.",
        "question": "Which revision makes it clear that Ben was lost?",
        "choices": [
          "When Ben got lost, Jai handed him the map.",
          "He gave him the map when he got lost.",
          "When Jai got lost, he handed Ben the map."
        ],
        "clue": "either boy",
        "steps": [
          "Find the word that could stand for either Jai or Ben.",
          "Replace the unclear pronoun with a name so that the reader knows exactly who got lost.",
          "Naming Ben in the opening clause removes the uncertainty."
        ],
        "voice": [
          "4e5q",
          "4e5p",
          "4e5h",
          "4e5why"
        ],
        "full": true
      },
      {
        "passage": "“The class tested three bridges. The second design held the most weight.” Add a linking phrase that highlights a contrast.",
        "question": "Which phrase best begins a sentence about the weakest design?",
        "choices": [
          "By contrast,",
          "For the same reason,",
          "For example,"
        ],
        "clue": "contrast",
        "steps": [
          "Check which result comes first and how the next result will differ.",
          "Decide how the ideas relate. To highlight a difference, choose a link that signals a change.",
          "By contrast signals a difference between the two results."
        ],
        "voice": [
          "5e0q",
          "5e0p",
          "5e0h",
          "5e0why"
        ],
        "full": true
      }
    ],
    "sentence": [
      {
        "passage": "A paragraph about a rock pool begins with its location and describes the animals living there.",
        "question": "Which sentence belongs in the same paragraph?",
        "choices": [
          "Tiny crabs shelter in its cracks.",
          "A bus leaves the beach at noon.",
          "Campsites close for winter."
        ],
        "clue": "rock pool",
        "steps": [
          "Look for the subject shared by the location and animal details.",
          "Ask whether each detail could be seen in this setting. Keep the paragraph on one idea.",
          "The crabs add detail about the rock pool."
        ],
        "voice": [
          "3e3q",
          "3e3p",
          "3e3h",
          "3e3why"
        ],
        "full": true
      },
      {
        "passage": "A paragraph begins, “The night market was full of sound.”",
        "question": "Which detail best develops that opening?",
        "choices": [
          "Metal spoons clinked and a drum tapped out a beat.",
          "Rows of lanterns lit the stalls.",
          "The smell of bread drifted across the lane."
        ],
        "clue": "sound",
        "steps": [
          "Find the sense named in the first line.",
          "Imagine closing your eyes at the market. Which detail could you hear?",
          "Both sounds help the reader hear the market."
        ],
        "voice": [
          "4e4q",
          "4e4p",
          "4e4h",
          "4e4why"
        ],
        "full": true
      },
      {
        "passage": "A paragraph argues that the school needs a sheltered waiting area. [Missing sentence] A roof over the waiting area would keep these families dry.",
        "question": "Which sentence gives specific supporting evidence?",
        "choices": [
          "On three rainy afternoons, families waited under one narrow awning.",
          "Families arrive by car and on foot.",
          "Our school has more than one gate."
        ],
        "clue": "sheltered",
        "steps": [
          "Look for an observation that shows what happens while people wait.",
          "Test whether each detail shows a need for protection from the weather.",
          "The observation gives a concrete reason for the proposed change."
        ],
        "voice": [
          "5e3q",
          "5e3p",
          "5e3h",
          "5e3why"
        ],
        "full": false
      },
      {
        "passage": "The creek had almost dried up. [Missing sentence] A beetle stepped across without getting its wings wet.",
        "question": "Which sentence fits between the others?",
        "choices": [
          "A thin ribbon of water trickled past the reeds.",
          "A torrent crashed over the bank.",
          "Water surged over the stepping stones."
        ],
        "clue": "almost dried up",
        "steps": [
          "Find the words that tell you how much water is moving.",
          "The beetle can walk across. A torrent would make that impossible.",
          "“Trickled” describes a small flow, which fits the clues on both sides."
        ],
        "voice": [
          "3e3q",
          "4v5p",
          "4v5h",
          "4v5why"
        ],
        "full": false
      }
    ],
    "matching": [
      {
        "passage": "A · Someone heard the park might close.\nB · Council notice, 4 May. The park will close on 7 May for repairs.\nC · Our park has two gates.",
        "question": "Which extract could help you verify a park closure?",
        "choices": [
          "B · The council notice",
          "A · The rumour",
          "C · The park description"
        ],
        "clue": "Council notice",
        "steps": [
          "Look for the one extract that names an issuer and gives a date.",
          "Find the original source. Check who issued it and whether the date is still relevant.",
          "Checking the source and date helps establish whether a report is current."
        ],
        "voice": [
          "s10",
          "3g5p",
          "3g5h",
          "3g5why"
        ],
        "full": false
      },
      {
        "passage": "A · Steep hills ring the town.\nB · A creek crosses our paddocks.\nC · Boats shelter in the estuary.",
        "question": "Which feature most clearly indicates a coastal location?",
        "choices": [
          "C · The estuary",
          "A · The hills",
          "B · The creek"
        ],
        "clue": "estuary",
        "steps": [
          "Look for the place where fresh water meets salt water.",
          "Look for a feature where water from the land meets the sea.",
          "An estuary connects a river system with the sea."
        ],
        "voice": [
          "4g0q",
          "4g0p",
          "4g0h",
          "4g0why"
        ],
        "full": false
      },
      {
        "passage": "A · Scale. Each centimetre represents two kilometres.\nB · Key. A triangle marks a campsite.\nC · Compass. The arrow shows north.",
        "question": "Which part helps estimate the distance between two towns?",
        "choices": [
          "A · The scale",
          "B · The key",
          "C · The compass"
        ],
        "clue": "two kilometres",
        "steps": [
          "Which extract relates a length on paper to a real distance?",
          "A key explains what a symbol means. Look for the tool that relates two lengths.",
          "The scale converts a measured map length to a distance on the ground."
        ],
        "voice": [
          "3g1q",
          "3g1p",
          "3g1h",
          "3g1why"
        ],
        "full": false
      },
      {
        "passage": "A · A historian describes the voyage fifty years later.\nB · A novelist invents a passenger on the ship.\nC · A traveller’s diary reads, “Day 5. My sleeves are stiff with salt.”",
        "question": "Which is a primary source for the traveller’s own experience?",
        "choices": [
          "C · The diary entry",
          "A · The history",
          "B · The novel"
        ],
        "clue": "Day 5",
        "steps": [
          "Find the account written by the person making the trip at that very time.",
          "Identify which source was created by a participant at the time of the event.",
          "The diary records a participant’s experience at the time."
        ],
        "voice": [
          "5g2q",
          "5g2p",
          "5g2h",
          "5g2why"
        ],
        "full": false
      }
    ]
  },
  "sel": {
    "quick": [
      {
        "passage": "An advert says, “Everyone loves our new oval.” It quotes two players who enjoyed the opening match.",
        "question": "Which conclusion is supported by this evidence?",
        "choices": [
          "At least two players enjoyed the opening match.",
          "Most local families support the new oval.",
          "The two players represent every team.",
          "The new oval is more popular than the old one."
        ],
        "clue": "two players",
        "steps": [
          "Check who actually spoke and who the advert claims to represent.",
          "Compare the size of the claim with the number of people actually quoted.",
          "Two positive reports cannot establish what every resident thinks."
        ],
        "voice": [
          "5r0q",
          "5r0p",
          "5r0h",
          "5r0why"
        ],
        "full": true
      },
      {
        "passage": "“Last ferry cancelled for the whole summer!” A dramatic online headline quotes no source and gives no date. A screenshot of the headline spreads from phone to phone. The timetable at the wharf still lists an evening service.",
        "question": "What is a sensible first step?",
        "choices": [
          "Find the original publication and check its date and evidence.",
          "Treat the screenshot as the latest timetable.",
          "Assume the wharf sign was printed yesterday.",
          "Count how often the image has been shared."
        ],
        "clue": "no source",
        "steps": [
          "Check whether the reader can trace the headline to when and where it was published.",
          "Trace the headline back to its origin. Check the date and see whether the evidence supports the claim.",
          "Source checks help establish credibility and relevance."
        ],
        "voice": [
          "6g5q",
          "6g5p",
          "6g5h",
          "6g5why"
        ],
        "full": false
      },
      {
        "passage": "Residents recall deeper water in the street last year. A report claims the new drain reduced flooding. It provides rainfall totals and flood depths from comparable storms before and after installation. A neighbour says the new drain is twice as wide.",
        "question": "Which evidence most helps assess the claim?",
        "choices": [
          "Water depths before and after installation in similar storms",
          "The heaviest rainfall in either year",
          "The number of residents who remember flooding",
          "A comparison of the two drain widths"
        ],
        "clue": "comparable storms",
        "steps": [
          "Find the two things recorded for every storm. Which comparison would isolate the drain’s effect?",
          "Match rainfall conditions before comparing flood levels. Otherwise the amount of rain could explain the difference.",
          "Comparable conditions make the before-and-after measurements more informative."
        ],
        "voice": [
          "6r4q",
          "6r4p",
          "6r4h",
          "6r4why"
        ],
        "full": false
      },
      {
        "passage": "The headline reads “A town that never sleeps”. A poll of twelve club members found that ten wanted longer opening hours. The editor predicts that staying open until midnight would double the club’s income.",
        "question": "Which claim is supported?",
        "choices": [
          "Most of the members surveyed favoured longer hours.",
          "Most members of the club supported midnight closing.",
          "The town would use the club every night.",
          "Longer hours would cover the extra wages."
        ],
        "clue": "twelve club members",
        "steps": [
          "Draw a boundary around the people actually surveyed.",
          "Limit the conclusion to the people who answered. A majority in a sample is not necessarily a majority everywhere.",
          "The poll describes its respondents, not the entire town."
        ],
        "voice": [
          "6r0q",
          "6r0p",
          "6r0h",
          "6r0why"
        ],
        "full": false
      }
    ],
    "paired": [
      {
        "passage": "A · Visitor\nThere was barely room to turn. Every time I did, I discovered another stall. I stayed for hours.\nB · Stallholder\nI could barely turn to reach the scales. Twice I lost track of whose order I was weighing.",
        "question": "What best explains the difference?",
        "choices": [
          "The same crowd offers the visitor variety but complicates the seller’s work.",
          "The visitor arrived earlier than the stallholder.",
          "Only the stallholder noticed how crowded it was.",
          "Both speakers wish the stalls were further apart."
        ],
        "clue": "lost track",
        "steps": [
          "Work out what each person has to do in the same crowd.",
          "Compare the responsibilities of the two observers. A crowd can create excitement and extra work.",
          "The visitor experiences entertainment while the stallholder manages customers."
        ],
        "voice": [
          "6r3q",
          "6r3p",
          "6r3h",
          "6r3why"
        ],
        "full": false
      },
      {
        "passage": "A · Path survey\nIn May, the first month after the path opened, daily cyclist counts rose from 45 to 68.\nB · Gate log\nIn the same month, the number of cars arriving each morning fell by 12.",
        "question": "Which summary uses both texts without overstating the evidence?",
        "choices": [
          "Cycling increased while fewer cars arrived at the gate.",
          "Twelve drivers switched directly to cycling.",
          "The new path explains every change in travel.",
          "All the additional cyclists were school pupils."
        ],
        "clue": "same month",
        "steps": [
          "Extract a change from each report. Check whether either report tracked particular travellers.",
          "Combine the two changes. Timing alone cannot tell you whether one change caused the other.",
          "The two observations can be combined without claiming a proven cause."
        ],
        "voice": [
          "5r5q",
          "5r5p",
          "5r5h",
          "5r5why"
        ],
        "full": false
      },
      {
        "passage": "Two accounts of opening night survive.\nA · A caretaker’s diary, 1912\nI turned the key on a silent hall just before eight.\nB · A jubilee booklet, 1962\nOn opening night the last dance ended at midnight.",
        "question": "Which approach helps investigate the disagreement?",
        "choices": [
          "Compare their dates, authors and evidence with the original event programme.",
          "Accept the later account because it had more time for research.",
          "Accept the diary solely because it uses “I”.",
          "Treat the midpoint between the times as the closing time."
        ],
        "clue": "1912",
        "steps": [
          "Check how the two authors came by their information.",
          "The caretaker was present. The booklet was written fifty years later and may draw on other sources.",
          "Check each account against independent evidence before deciding why the times differ."
        ],
        "voice": [
          "6g2q",
          "6g2p",
          "6g2h",
          "6g2why"
        ],
        "full": false
      },
      {
        "passage": "A · River trail study\nIn June, counters on the new path recorded a third more bicycle trips than in May.\nB · School travel study\nCar drop-offs fell in June. The survey does not track how any individual child travelled.",
        "question": "Which combined conclusion is justified?",
        "choices": [
          "The results suggest a change in travel patterns, but the two groups may differ.",
          "Every extra bike trip replaced a school car journey.",
          "The school survey measured the exact effect of the path.",
          "Both studies tracked the same families."
        ],
        "clue": "does not track",
        "steps": [
          "Compare the units being counted. A person may make several trips.",
          "Separate a pattern across two studies from a claim about the same individuals.",
          "The studies show associated changes without proving the journeys were directly exchanged."
        ],
        "voice": [
          "6r5q",
          "6r5p",
          "6r5h",
          "6r5why"
        ],
        "full": false
      }
    ],
    "inference": [
      {
        "passage": "Nina thanked the judges, folded her unused speech and smiled at the winner before looking away.",
        "question": "Which inference is most reasonable?",
        "choices": [
          "She may be disappointed while remaining gracious.",
          "Her smile proves she never hoped to win.",
          "She holds the judges responsible for a mistake.",
          "She knows she will be asked to speak later."
        ],
        "clue": "unused speech",
        "steps": [
          "Compare what Nina does for the winner with what she does with her speech.",
          "Weigh the polite public gesture against the speech and the glance away. Allow for mixed feelings.",
          "Her unused speech and looking away suggest disappointment without proving hostility."
        ],
        "voice": [
          "6r1q",
          "6r1p",
          "6r1h",
          "6r1why"
        ],
        "full": true
      },
      {
        "passage": "Students are choosing between a practice court and a reading garden. A school surveys students about a proposed shared space. Only the basketball team replies. Every reply favours a court.",
        "question": "What should the organisers do before claiming school-wide support?",
        "choices": [
          "Seek responses from students outside the team.",
          "Count another vote from each player.",
          "Assume that silence means agreement.",
          "Publish the result as a school-wide mandate."
        ],
        "clue": "Only the basketball team",
        "steps": [
          "Check whether all the people affected had a voice in the result.",
          "Ask whose views are missing. One group may have priorities that other students do not share.",
          "A wider range of voices gives a more representative picture."
        ],
        "voice": [
          "5g5q",
          "5g5p",
          "5g5h",
          "5g5why"
        ],
        "full": false
      },
      {
        "passage": "A team repeats each ramp test five times. One run is much longer than the others. The other four distances sit within a few centimetres of one another. A pencilled note beside the long run reads “table bumped?”",
        "question": "What is the most useful first response?",
        "choices": [
          "Inspect the notes and conditions for that run before drawing a conclusion.",
          "Keep only the four similar results.",
          "Treat the longest distance as the best estimate.",
          "Conclude that someone moved the table deliberately."
        ],
        "clue": "One run",
        "steps": [
          "Look for the result that does not fit the pattern.",
          "Investigate an unusual measurement before deciding what to do with it. Look for a recorded cause.",
          "Investigate a surprising result before deciding how to interpret it."
        ],
        "voice": [
          "5s5q",
          "5s5p",
          "5s5h",
          "5s5why"
        ],
        "full": false
      },
      {
        "passage": "Earlier that afternoon Asha had practised what she would say to the new conductor. Now a thin strip of light shone beneath the rehearsal room door. Asha slid a folded note under the door, paused to listen, then hurried down the empty corridor. She kept the second copy of her message folded in her fist.",
        "question": "Which inference fits these actions?",
        "choices": [
          "She wants the message delivered without a conversation just then.",
          "She is certain that nobody is in the room.",
          "She intends to interrupt the rehearsal.",
          "She has forgotten why she came."
        ],
        "clue": "paused to listen",
        "steps": [
          "Notice the contrast between Asha’s careful delivery and her quick exit.",
          "An occupied room would explain both her caution and her decision to hurry away.",
          "Her actions suggest that she wants to avoid attention. They do not establish whether anyone is inside."
        ],
        "voice": [
          "4r1q",
          "4r1p",
          "4r1h",
          "4r1why"
        ],
        "full": false
      }
    ],
    "vocab": [
      {
        "passage": "“The old route was impractical: deliveries took twice as long and the van could not turn around.”",
        "question": "What does impractical mean here?",
        "choices": [
          "Unsuitable for the job",
          "No longer legally permitted",
          "Difficult to remember",
          "Too dangerous for every vehicle"
        ],
        "clue": "twice as long",
        "steps": [
          "Read beyond the unfamiliar word. The writer gives two examples of the problem.",
          "Use the two problems after the colon to work out why the route was unsuitable.",
          "The details show why the route does not work well for the task."
        ],
        "voice": [
          "5v0q",
          "5v0p",
          "5v0h",
          "5v0why"
        ],
        "full": true
      },
      {
        "passage": "“The proposal was feasible, but the budget still needed approval.”",
        "question": "What does feasible mean?",
        "choices": [
          "Possible to carry out",
          "Fully funded",
          "Already completed",
          "Certain to be profitable"
        ],
        "clue": "but",
        "steps": [
          "Read the parts on either side of “but”. What still needs to happen?",
          "Separate what can be done from what has been approved. The contrast tells us they are different.",
          "It can be done, although approval remains necessary."
        ],
        "voice": [
          "6v0q",
          "6v0p",
          "6v0h",
          "6v0why"
        ],
        "full": true
      },
      {
        "passage": "For months, the team had heard nothing. Then a telegram arrived at dawn. “The news was a bolt from the blue.” By midday, all six sailors were packing.",
        "question": "What does the expression suggest?",
        "choices": [
          "An unexpected turn of events",
          "A warning about a storm",
          "The end of a predictable routine",
          "A decision reached after public debate"
        ],
        "clue": "bolt from the blue",
        "steps": [
          "Picture the sky just before the lightning. Was there any warning?",
          "Imagine lightning in a clear sky. Apply that sense of surprise to hearing news.",
          "The idiom suggests something unexpected."
        ],
        "voice": [
          "6v3q",
          "6v3p",
          "6v3h",
          "6v3why"
        ],
        "full": false
      },
      {
        "passage": "The commission asked for a bridge that could support 30 tonnes and cost no more than $2 million. The proposal supports 35 tonnes at a cost of $2.2 million. In a report, evaluate means to judge using relevant criteria and evidence.",
        "question": "Which response evaluates a design?",
        "choices": [
          "The design exceeds the strength target but misses the budget limit.",
          "The bridge is known as the East Crossing.",
          "The proposal includes diagrams and a budget.",
          "The bridge is an impressive achievement."
        ],
        "clue": "criteria",
        "steps": [
          "Look for a judgement based on two stated requirements.",
          "Look for a judgement that compares results against named standards, including tradeoffs.",
          "It judges the design against strength and cost criteria."
        ],
        "voice": [
          "6v4q",
          "6v4p",
          "6v4h",
          "6v4why"
        ],
        "full": false
      }
    ],
    "purpose": [
      {
        "passage": "Your audience is a local council deciding whether to fund new bike racks.",
        "question": "Which opening best suits a persuasive letter?",
        "choices": [
          "Please fund racks near the library so visitors can secure their bikes.",
          "We all know that bikes are wonderful.",
          "Explain immediately why the racks have not arrived.",
          "I had a fascinating ride through town yesterday."
        ],
        "clue": "local council",
        "steps": [
          "Identify who will make the decision and what that person can change.",
          "Match the tone to the reader. A polite request is stronger when it includes a public benefit.",
          "It names the requested action and gives the council a reason."
        ],
        "voice": [
          "5e4q",
          "5e4p",
          "5e4h",
          "5e4why"
        ],
        "full": true
      },
      {
        "passage": "“Who wants to see another picnic spot buried in litter?” begins a speech about park bins. The speaker pauses, then asks the council to put covered bins beside every picnic table. No one is asked to raise a hand.",
        "question": "Why open with this question?",
        "choices": [
          "To establish a point of agreement before asking for action",
          "To measure the exact number opposed to new bins",
          "To shift responsibility to the council gardeners",
          "To introduce a choice of picnic destinations"
        ],
        "clue": "Who wants",
        "steps": [
          "Try supplying the answer the speaker hopes to hear.",
          "Imagine the answer the speaker expects. How might that answer prepare listeners for the proposal?",
          "The rhetorical question encourages a shared starting point."
        ],
        "voice": [
          "5r3q",
          "5r3p",
          "5r3h",
          "5r3why"
        ],
        "full": false
      },
      {
        "passage": "Students who borrowed more books tended to score higher in a spelling test. No one recorded how often they read at home. A writer wants to express uncertainty accurately.",
        "question": "Which wording fits evidence that suggests a possible link?",
        "choices": [
          "The results suggest a relationship between borrowing and scores.",
          "Borrowing extra books guarantees higher scores.",
          "The difference must be explained by reading at home.",
          "There can be no link between the two findings."
        ],
        "clue": "uncertainty",
        "steps": [
          "Decide how certain the writer can be from what was observed.",
          "Choose a verb that leaves room for another explanation. Avoid claiming more than the evidence supports.",
          "Suggest communicates a supported possibility."
        ],
        "voice": [
          "6v5q",
          "6v5p",
          "6v5h",
          "6v5why"
        ],
        "full": false
      },
      {
        "passage": "The student editors need permission to interview former pupils before Friday. You are writing to request a meeting with the school principal. You can meet at lunchtime or after school.",
        "question": "Which wording has the most suitable tone?",
        "choices": [
          "Could we arrange a time this week to discuss the interviews?",
          "I have booked your lunch break tomorrow.",
          "It would be nice to chat at some point about things.",
          "You must answer before we publish your decision."
        ],
        "clue": "principal",
        "steps": [
          "Identify the writer’s aim and the position of the reader.",
          "Choose language that respects the reader and makes your request clear without demanding a response.",
          "The wording is specific and respectful."
        ],
        "voice": [
          "5v5q",
          "5v5p",
          "5v5h",
          "5v5why"
        ],
        "full": false
      }
    ],
    "poetry": [
      {
        "passage": "The city exhaled as the last bus left.\nA newspaper folded its wings in the gutter.\nEven the clocks spoke softly tonight.",
        "question": "How does the poet make the street seem to settle down for the night?",
        "choices": [
          "By giving the city a breath and the clocks voices",
          "By comparing people directly to clocks",
          "By counting the passengers who left",
          "By describing a sudden change in the weather"
        ],
        "clue": "exhaled",
        "steps": [
          "Find the verb that turns a place into something alive.",
          "The city breathes out, the paper folds its wings and even the clocks speak quietly. Each image softens the scene.",
          "Personification makes the street seem like a living thing winding down for sleep."
        ],
        "voice": [
          "6r2q",
          "6r2p",
          "6r2h",
          "6r2why"
        ],
        "full": false
      },
      {
        "passage": "At sunrise, the ridge wore a scarf of mist.\nBy noon, a single thread\nclung to the tallest pine.",
        "question": "How does “a single thread” develop the scarf image?",
        "choices": [
          "The mist has thinned to a narrow strand.",
          "The trees have grown above the mist.",
          "The sunlight has turned the ridge white.",
          "A hiker has dropped a scarf in a tree."
        ],
        "clue": "scarf of mist",
        "steps": [
          "Picture the shape of the scarf and the position of the ridge.",
          "A thread is only one strand of a scarf. By noon the scarf has almost disappeared.",
          "What began as a band of mist has thinned to a wisp around the pine."
        ],
        "voice": [
          "5r2q",
          "5r2p",
          "5r2h",
          "5r2why"
        ],
        "full": false
      },
      {
        "passage": "A poet wants a short, forceful final line after “Beyond the silent stepping stones”. The draft reads, “The creek was very, very noisy and made a lot of noise.”",
        "question": "Which revision keeps the meaning and adds precision?",
        "choices": [
          "The creek roared over the rocks.",
          "The creek made a very noisy noise.",
          "The creek slipped under a leaf.",
          "The creek was a silver line."
        ],
        "clue": "very, very noisy",
        "steps": [
          "Listen for the idea repeated in the draft. Which verb can carry the sound on its own?",
          "Find the repeated idea. Replace it with one specific verb that lets us hear the scene.",
          "Roared conveys the sound in one vivid verb."
        ],
        "voice": [
          "5e5q",
          "5e5p",
          "5e5h",
          "5e5why"
        ],
        "full": false
      },
      {
        "passage": "One hundred faces, still as chairs.\nWhen the curtain rose, butterflies filled Amira’s stomach.\nThe first note shook. The second flew.",
        "question": "What change does the poet suggest by moving from butterflies to a note that “flew”?",
        "choices": [
          "Nervous energy gives way to confidence.",
          "The singer forgets a difficult verse.",
          "The audience starts to leave.",
          "Performance gives way to silence."
        ],
        "clue": "butterflies",
        "steps": [
          "Read the image in the light of what happens just before Amira sings.",
          "The shaking first note echoes a fluttering sensation. The second note suggests she gains confidence.",
          "The first note shakes with nerves. The next flies freely as Amira finds her voice."
        ],
        "voice": [
          "5v3q",
          "5v3p",
          "5v3h",
          "5v3why"
        ],
        "full": false
      }
    ],
    "sequence": [
      {
        "passage": "Although the wind rose, the crew stayed on course. The dependent clause adds a challenge.",
        "question": "Which clause can stand alone?",
        "choices": [
          "The crew stayed on course.",
          "Although the wind rose",
          "Although the wind",
          "Stayed on course"
        ],
        "clue": "Although",
        "steps": [
          "Separate the difficulty from the action that takes place despite it.",
          "Test each clause alone. The part that makes a complete statement carries the main idea.",
          "The main clause expresses a complete thought."
        ],
        "voice": [
          "6e0q",
          "6e0p",
          "6e0h",
          "6e0why"
        ],
        "full": true
      },
      {
        "passage": "Read: “After the final whistle, the players shook hands.”",
        "question": "What job does the comma do?",
        "choices": [
          "It marks the end of the opening time phrase.",
          "It separates two independent events with separate subjects.",
          "It signals that the players are speaking.",
          "It makes the handshake happen before the whistle."
        ],
        "clue": "After the final whistle",
        "steps": [
          "Separate the time phrase from the action it introduces.",
          "Find the words that tell us when. The comma marks the boundary before the main action.",
          "The comma shows where the introductory phrase ends."
        ],
        "voice": [
          "5e1q",
          "5e1p",
          "5e1h",
          "5e1why"
        ],
        "full": true
      },
      {
        "passage": "The draft says, “Due to the fact that it rained, the match was cancelled.”",
        "question": "Which revision is more concise?",
        "choices": [
          "Because it rained, the match was cancelled.",
          "The match was cancelled before it rained.",
          "Although it rained, the match went ahead.",
          "The match was cancelled owing to the fact that there was rain."
        ],
        "clue": "Due to the fact that",
        "steps": [
          "Keep both events and the direction of cause and effect.",
          "The opening phrase gives a cause. Try replacing it with one word that keeps that relationship.",
          "Because expresses the reason directly."
        ],
        "voice": [
          "6e5q",
          "6e5p",
          "6e5h",
          "6e5why"
        ],
        "full": true
      },
      {
        "passage": "The rescue team needed an exact sequence of events. “Jai handed his map to Ben when he got lost.” The word he could refer to either boy. The report must specify that Ben was lost.",
        "question": "Which revision makes it clear that Ben was lost?",
        "choices": [
          "When Ben got lost, Jai handed him the map.",
          "Jai gave Ben his map because he was lost.",
          "Lost on the ridge, Jai offered Ben his map.",
          "When he got lost, he handed the map to Ben."
        ],
        "clue": "either boy",
        "steps": [
          "List both people the pronoun could refer to. Then look for a sentence that settles the question.",
          "Replace the unclear pronoun with a name so that the reader knows exactly who got lost.",
          "Naming Ben in the opening clause removes the uncertainty."
        ],
        "voice": [
          "4e5q",
          "4e5p",
          "4e5h",
          "4e5why"
        ],
        "full": false
      }
    ],
    "sentence": [
      {
        "passage": "“The class tested three bridges. The second design held the most weight.” Add a linking phrase that highlights a contrast.\n[Missing link] the flat sheet collapsed under a single coin.",
        "question": "Which phrase best begins a sentence about the weakest design?",
        "choices": [
          "By contrast,",
          "Similarly,",
          "As a further example of strength,",
          "For that same reason,"
        ],
        "clue": "contrast",
        "steps": [
          "Compare the result already reported with the result that comes next.",
          "Decide how the ideas relate. To highlight a difference, choose a link that signals a change.",
          "By contrast signals a difference between the two results."
        ],
        "voice": [
          "5e0q",
          "5e0p",
          "5e0h",
          "5e0why"
        ],
        "full": false
      },
      {
        "passage": "A paragraph argues that the school needs a sheltered waiting area. [Missing sentence] Extending the roof would keep the queue dry without blocking the footpath.",
        "question": "Which sentence gives specific supporting evidence?",
        "choices": [
          "On three wet afternoons, families waiting under the narrow awning spilled out into the rain.",
          "The old library roof has recently been painted.",
          "Many students enjoy outdoor games in summer.",
          "There is a wide path near the staffroom."
        ],
        "clue": "sheltered",
        "steps": [
          "Read the claim before the gap and the proposed solution after it.",
          "Test whether each detail shows a need for protection from the weather.",
          "The observation gives a concrete reason for the proposed change."
        ],
        "voice": [
          "5e3q",
          "5e3p",
          "5e3h",
          "5e3why"
        ],
        "full": false
      },
      {
        "passage": "A paragraph begins, “The night market was full of sound.” [Missing sentence] Above that rhythm, a vendor called the day’s last price.",
        "question": "Which detail best develops that opening?",
        "choices": [
          "Metal spoons clinked while a drummer tapped a steady beat.",
          "A row of jackets swung in the breeze.",
          "Awnings cast long shadows over the street.",
          "The market had changed hands twice."
        ],
        "clue": "that rhythm",
        "steps": [
          "Use the topic sentence to identify which sense must connect the two lines.",
          "Only the clinking spoons and tapping drum give “that rhythm” a clear reference.",
          "The sounds continue the opening idea and prepare the reader for the vendor’s voice."
        ],
        "voice": [
          "4e4q",
          "4e4p",
          "4e4h",
          "4e4why"
        ],
        "full": false
      },
      {
        "passage": "An argument needs a claim and relevant support.\nThe committee wants more shaded seating. [Missing sentence] A sail above the benches would make the area usable at noon.",
        "question": "Which evidence best supports a request for more shaded seating?",
        "choices": [
          "Every existing bench was in direct sun during the lunch break.",
          "The benches had been repainted last year.",
          "The committee meets at lunchtime.",
          "A nearby path already has a sign."
        ],
        "clue": "relevant support",
        "steps": [
          "Identify the need the proposal must demonstrate before the reader reaches the solution.",
          "Identify exactly what the claim proposes. Choose evidence that demonstrates the need for it.",
          "The observation identifies the need the proposal addresses."
        ],
        "voice": [
          "6e4q",
          "6e4p",
          "6e4h",
          "6e4why"
        ],
        "full": false
      }
    ],
    "matching": [
      {
        "passage": "A · An editor introduces an exhibition a century after the crossing.\nB · A deckhand writes on day four, “We have lost sight of land.”\nC · A novelist recreates the crossing using the captain’s maps.\nD · A historian compares the ships ten years later.",
        "question": "Which is a primary source for the traveller’s own experience?",
        "choices": [
          "B · The deckhand’s diary",
          "A · The introduction",
          "C · The novel",
          "D · The comparison"
        ],
        "clue": "day four",
        "steps": [
          "Look for both a participant and a record made during the journey.",
          "Identify which source was created by a participant at the time of the event.",
          "The diary records a participant’s experience at the time."
        ],
        "voice": [
          "5g2q",
          "5g2p",
          "5g2h",
          "5g2why"
        ],
        "full": false
      },
      {
        "passage": "A · The blue panel looks best.\nB · The blue panel must stay cool because I expect it to.\nC · In each of six trials the blue panel stayed cooler, so it is the better choice for this test.\nD · Both panels were delivered on Tuesday.",
        "question": "Which response justifies a conclusion?",
        "choices": [
          "C · The trial report",
          "A · The preference",
          "B · The expectation",
          "D · The delivery record"
        ],
        "clue": "six trials",
        "steps": [
          "Look for the writer who links an observation to a claim.",
          "A justification should tell the reader what was measured or observed to support the claim.",
          "Repeated observations provide evidence for the conclusion."
        ],
        "voice": [
          "5v4q",
          "5v4p",
          "5v4h",
          "5v4why"
        ],
        "full": false
      },
      {
        "passage": "Two methods for transporting parcels are being tested.\nA · The new method was tried once on the shortest route.\nB · Staff were told which method was expected to win.\nC · Each team chose its own definition of success.\nD · Both methods were timed over the same route on five mornings.",
        "question": "Which extract gives the strongest basis for comparing the methods?",
        "choices": [
          "D · Repeated timings",
          "A · A single short route",
          "B · Staff expectations",
          "C · Different measures"
        ],
        "clue": "same route",
        "steps": [
          "Find the extract that describes a comparison carried out under matching conditions.",
          "Use the same measures for both methods. Repeating the comparison helps check consistency.",
          "Comparable evidence supports a meaningful assessment."
        ],
        "voice": [
          "s10",
          "s1213",
          "6g4h",
          "6g4why"
        ],
        "full": false
      },
      {
        "passage": "Two classes, one twice the size of the other, collect lunch waste.\nA · Report grams per pupil over the same five days.\nB · Count each class’s bags for a week.\nC · Compare the largest bag in each room.\nD · Record one day for the smaller group and a week for the larger.",
        "question": "Which measure makes the comparison fairer?",
        "choices": [
          "A · The per-pupil report",
          "B · The weekly bag count",
          "C · The largest bag",
          "D · Different time periods"
        ],
        "clue": "per pupil",
        "steps": [
          "Identify the proposal that accounts for group size as well as time.",
          "A larger class may produce more waste simply because it has more people. Compare equal time periods per person.",
          "A per-student measure accounts for different class sizes."
        ],
        "voice": [
          "5s4q",
          "5s4p",
          "5s4h",
          "5s4why"
        ],
        "full": false
      }
    ]
  }
};
