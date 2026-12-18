// Audio cues reference a bank index, starting time and duration in milliseconds.
export const bank = [
  "numeracy3-1-36512521d3.mp3",
  "numeracy3-2-672b0f8efd.mp3",
  "numeracy3-3-5c598fccc4.mp3",
  "numeracy3-4-9fa5d54445.mp3",
  "numeracy3-5-ed3ba9d253.mp3",
  "numeracy3-6-86130bf263.mp3",
  "numeracy3-7-90921eb567.mp3",
  "numeracy3-8-3278567098.mp3"
];
export const introductions = {
  "sub": {
    "scene": "take",
    "definition": "Subtraction tells us how many are left when we take some away. It can also tell us the difference between two numbers.",
    "question": "How many pencils are left?",
    "story": "Start with fourteen pencils. Take four away to reach ten. Then take away two more. The pencils without a cross are the ones you keep.",
    "tracks": [
      [
        0,
        46,
        6136
      ],
      [
        0,
        6282,
        8736
      ]
    ]
  },
  "per": {
    "scene": "fence",
    "definition": "Perimeter is the distance all the way around the outside of a shape. We measure it in units such as metres.",
    "question": "How much fence do we need?",
    "story": "Walk around the garden. Count each side once. Watch what happens to the total when the garden gets longer.",
    "tracks": [
      [
        0,
        15117,
        5920
      ],
      [
        0,
        21137,
        6540
      ]
    ]
  },
  "mat": {
    "scene": "mat",
    "definition": "Area measures the space a flat shape covers. We can measure area by counting equal squares with no gaps or overlaps.",
    "question": "How many tiles cover the floor?",
    "story": "Count the tiles in one row. Now count the rows. Each row has the same number of tiles, so we can multiply.",
    "tracks": [
      [
        0,
        27777,
        6934
      ],
      [
        0,
        34811,
        7567
      ]
    ]
  },
  "mass3": {
    "scene": "balance3",
    "definition": "Mass tells us how heavy something is. We measure it in grams and kilograms. One kilogram is one thousand grams.",
    "question": "What is the mass of the parcel?",
    "story": "When the scales balance, both sides have the same mass. Add the weights on the right to find the mass of the parcel.",
    "tracks": [
      [
        0,
        42478,
        7551
      ],
      [
        0,
        50129,
        8085
      ]
    ]
  },
  "times3": {
    "scene": "seats",
    "definition": "Multiplication is a quick way to count equal groups. Each row in an array has the same number of objects.",
    "question": "How many chairs are ready?",
    "story": "There are five chairs in each row. Add one more row and count how many new chairs appear. Try multiplying the rows by five.",
    "tracks": [
      [
        1,
        46,
        6080
      ],
      [
        1,
        6226,
        8693
      ]
    ]
  },
  "rise": {
    "scene": "steps3",
    "definition": "A number pattern follows a rule. We can use the rule to find a missing number or to keep counting.",
    "question": "Where will the next jump land?",
    "story": "Start at ten. Each jump adds the same amount. Try counting in twos, fives and tens. Watch how the landing points change.",
    "tracks": [
      [
        1,
        15019,
        4599
      ],
      [
        1,
        19718,
        8734
      ]
    ]
  }
};
export const strategies = {
  "compare3": {
    "title": "Compare numbers",
    "formula": "Larger digit → larger value at the first different place",
    "why": "Read from the left when the numbers have the same number of digits.",
    "prompt": "Which is larger, 426 or 462?",
    "result": "6 tens > 2 tens → 462",
    "cues": [
      [
        "Start with the largest place.",
        1,
        28552,
        1600
      ],
      [
        "Move right until the digits are different.",
        1,
        30252,
        2400
      ],
      [
        "Choose the number with the bigger digit in that place.",
        1,
        32752,
        2957
      ]
    ],
    "example": [
      "Four hundred and twenty six and four hundred and sixty two both have four hundreds. Six tens are more than two tens, so four hundred and sixty two is larger.",
      1,
      35809,
      8414
    ]
  },
  "jump3": {
    "title": "Count on",
    "formula": "Next number = last number + jump",
    "why": "Check that each jump is the same size.",
    "prompt": "Continue 15, 20, 25.",
    "result": "25 + 5 = 30",
    "cues": [
      [
        "Find how much the numbers go up by.",
        1,
        44323,
        2400
      ],
      [
        "Is the next jump the same size?",
        1,
        46823,
        1899
      ],
      [
        "Add one more jump to the last number.",
        1,
        48822,
        2075
      ]
    ],
    "example": [
      "From fifteen to twenty we add five. From twenty to twenty five we add five again. One more jump of five takes us to thirty.",
      1,
      50997,
      7789
    ]
  },
  "gap3": {
    "title": "Find a missing term",
    "formula": "Missing number = next number + jump",
    "why": "In a decreasing pattern, you can work backwards by adding.",
    "prompt": "Fill the gap in 32, 28, □, 20.",
    "result": "20 + 4 = 24",
    "cues": [
      [
        "Find the size of the downward jump.",
        2,
        46,
        2320
      ],
      [
        "Now add the jump to the number after the gap.",
        2,
        2466,
        2560
      ],
      [
        "Check by counting back from the number before the gap.",
        2,
        5126,
        3040
      ]
    ],
    "example": [
      "Thirty two drops to twenty eight. That is a jump of four. Add four to twenty to get twenty four. Check by counting back four from twenty eight.",
      2,
      8266,
      8473
    ]
  },
  "add3": {
    "title": "Add in parts",
    "formula": "Total = start + hundreds + tens + ones",
    "why": "Split the second number by place value.",
    "prompt": "Add 358 and 124.",
    "result": "458 + 20 + 4 = 482",
    "cues": [
      [
        "Add the hundreds first.",
        2,
        16839,
        1600
      ],
      [
        "Now add the tens.",
        2,
        18539,
        1600
      ],
      [
        "Add the ones to finish the total.",
        2,
        20239,
        1643
      ]
    ],
    "example": [
      "Start with three hundred and fifty eight. Add a hundred to get four hundred and fifty eight. Add twenty to get four hundred and seventy eight. Four more makes four hundred and eighty two.",
      2,
      21982,
      9101
    ]
  },
  "sub3": {
    "title": "Subtract in parts",
    "formula": "Left = start − hundreds − tens − ones",
    "why": "Split the amount you take away into smaller steps.",
    "prompt": "Subtract 126 from 452.",
    "result": "352 − 20 − 6 = 326",
    "cues": [
      [
        "Take away the hundreds first.",
        2,
        31184,
        1440
      ],
      [
        "Now take away the tens.",
        2,
        32724,
        1600
      ],
      [
        "Subtract the ones to find what is left.",
        2,
        34424,
        2160
      ]
    ],
    "example": [
      "Start with four hundred and fifty two. Take away a hundred to get three hundred and fifty two. Take away twenty, then six. Three hundred and twenty six are left.",
      2,
      36684,
      8714
    ]
  },
  "rows3": {
    "title": "Count an array",
    "formula": "Total = rows × items per row",
    "why": "You can add equal rows or multiply.",
    "prompt": "There are 3 rows of 5 chairs.",
    "result": "5 + 5 + 5 = 15",
    "cues": [
      [
        "Count how many chairs are in one row.",
        3,
        46,
        2480
      ],
      [
        "Count the equal rows.",
        3,
        2626,
        1680
      ],
      [
        "Multiply the rows by the chairs in each row.",
        3,
        4406,
        3282
      ]
    ],
    "example": [
      "There are five chairs in each of three rows. Five plus five plus five makes fifteen. Three times five is fifteen.",
      3,
      7788,
      7760
    ]
  },
  "share3": {
    "title": "Share equally",
    "formula": "Each share = total ÷ groups",
    "why": "Everyone gets the same number.",
    "prompt": "Share 20 cards among 4 players.",
    "result": "20 ÷ 4 = 5",
    "cues": [
      [
        "Find the total number of cards.",
        3,
        15648,
        1840
      ],
      [
        "Count the players who share the cards.",
        3,
        17588,
        1840
      ],
      [
        "Divide equally and check by multiplying.",
        3,
        19528,
        2400
      ]
    ],
    "example": [
      "Share twenty cards between four players. Each player gets five. Four groups of five make twenty.",
      3,
      22028,
      6110
    ]
  },
  "missing3": {
    "title": "Find a missing part",
    "formula": "Missing part = total − known part",
    "why": "Use subtraction to undo addition.",
    "prompt": "18 + □ = 35",
    "result": "35 − 18 = 17",
    "cues": [
      [
        "Find the total and the part you know.",
        3,
        28237,
        2123
      ],
      [
        "Subtract the known part from the total.",
        3,
        30460,
        2000
      ],
      [
        "Put your answer in the gap and check the sum.",
        3,
        32560,
        2544
      ]
    ],
    "example": [
      "Eighteen plus what makes thirty five? Take eighteen from thirty five. That leaves seventeen. Eighteen plus seventeen is thirty five.",
      3,
      35204,
      8576
    ]
  },
  "start3": {
    "title": "Find the start",
    "formula": "Start = amount left + amount removed",
    "why": "Add back what was taken away.",
    "prompt": "□ − 12 = 21",
    "result": "21 + 12 = 33",
    "cues": [
      [
        "Look at how many are left.",
        3,
        43880,
        1200
      ],
      [
        "Add back the amount taken away.",
        3,
        45180,
        2000
      ],
      [
        "Check by subtracting from your starting number.",
        3,
        47280,
        2436
      ]
    ],
    "example": [
      "Twelve were taken away and twenty one were left. Add twelve back to twenty one to get thirty three. Thirty three minus twelve is twenty one.",
      3,
      49817,
      7120
    ]
  },
  "ruler3": {
    "title": "Length on a ruler",
    "formula": "Length = end mark − start mark",
    "why": "Count the spaces between marks. The object may start after zero.",
    "prompt": "A pencil runs from 2 cm to 9 cm.",
    "result": "9 − 2 = 7 cm",
    "cues": [
      [
        "Read the mark at the start of the pencil.",
        4,
        46,
        2240
      ],
      [
        "Read the mark at the other end.",
        4,
        2386,
        1522
      ],
      [
        "Subtract the starting mark from the end mark.",
        4,
        4008,
        2320
      ]
    ],
    "example": [
      "A pencil starts at two centimetres and ends at nine centimetres. Nine minus two is seven. The pencil is seven centimetres long.",
      4,
      6428,
      7493
    ]
  },
  "grams3": {
    "title": "Kilograms to grams",
    "formula": "Grams = kilograms × 1,000",
    "why": "A kilogram contains one thousand grams.",
    "prompt": "A parcel weighs 3 kg.",
    "result": "3 × 1,000 = 3,000 g",
    "cues": [
      [
        "Read the number of kilograms.",
        4,
        14021,
        2080
      ],
      [
        "Each kilogram is one thousand grams.",
        4,
        16201,
        2598
      ],
      [
        "Count in thousands to find the mass in grams.",
        4,
        18899,
        2800
      ]
    ],
    "example": [
      "A parcel weighs three kilograms. Count in thousands. One thousand, two thousand, three thousand grams.",
      4,
      21799,
      6040
    ]
  },
  "massAdd3": {
    "title": "Combine weights",
    "formula": "Total mass = first mass + second mass",
    "why": "Use grams for both masses before adding.",
    "prompt": "Combine 2 kg and 300 g.",
    "result": "2,000 + 300 = 2,300 g",
    "cues": [
      [
        "Change the kilograms into grams.",
        4,
        27939,
        2240
      ],
      [
        "Find the extra grams.",
        4,
        30279,
        1600
      ],
      [
        "Add the two masses together.",
        4,
        31979,
        1414
      ]
    ],
    "example": [
      "Two kilograms is two thousand grams. Add three hundred grams. The total is two thousand three hundred grams.",
      4,
      33492,
      6800
    ]
  },
  "jug3": {
    "title": "Read a measuring jug",
    "formula": "Volume = steps × value of a step",
    "why": "Start at zero and count equal spaces up to the water line.",
    "prompt": "The water reaches step 3. Each step is 100 mL.",
    "result": "3 × 100 = 300 mL",
    "cues": [
      [
        "First, find how much one step is worth.",
        4,
        40392,
        2183
      ],
      [
        "Count the steps up to the water line.",
        4,
        42675,
        2000
      ],
      [
        "Now multiply the two numbers to find the volume.",
        4,
        44775,
        2480
      ]
    ],
    "example": [
      "Each step is worth one hundred. Count up to the water line. One hundred, two hundred, three hundred. The water reaches the three hundred mark.",
      4,
      47355,
      7185
    ]
  },
  "tell3": {
    "title": "Read the clock",
    "formula": "Minutes = jumps from 12 × 5",
    "why": "The short hand shows the hour. Count in fives for the long hand.",
    "prompt": "The short hand is past 7. The long hand points to 3.",
    "result": "3 × 5 = 15 → 7:15",
    "cues": [
      [
        "Look at the short hand to find the hour.",
        5,
        46,
        2160
      ],
      [
        "Count in fives from twelve to the long hand.",
        5,
        2306,
        3120
      ],
      [
        "Put the hour and minutes together.",
        5,
        5526,
        1760
      ]
    ],
    "example": [
      "The short hand is past seven. The long hand points to three. Count five, ten, fifteen. The time is seven fifteen.",
      5,
      7386,
      6155
    ]
  },
  "finish3": {
    "title": "Find the finish time",
    "formula": "Finish = start + time passed",
    "why": "A full hour has 60 minutes. Move to the next hour when you reach 60.",
    "prompt": "Start at 9:45 and add 30 minutes.",
    "result": "9:45 → 10:00 → 10:15",
    "cues": [
      [
        "Find the time when the activity starts.",
        5,
        13641,
        2160
      ],
      [
        "Count on in minutes. Move to the next hour if you reach sixty.",
        5,
        15901,
        3374
      ],
      [
        "Read the new time.",
        5,
        19376,
        1248
      ]
    ],
    "example": [
      "Start at nine forty five. Fifteen minutes takes us to ten o'clock. Another fifteen minutes takes us to ten fifteen.",
      5,
      20724,
      6693
    ]
  },
  "coins3": {
    "title": "Count coins",
    "formula": "Total cents = dollars × 100 + extra cents",
    "why": "Count the dollar coins first. Then count the smaller coins.",
    "prompt": "Two $1 coins and one 50c coin.",
    "result": "200 + 50 = 250 cents",
    "cues": [
      [
        "Count the dollars and change them to cents.",
        5,
        27516,
        2400
      ],
      [
        "Add up the smaller coins.",
        5,
        30016,
        1600
      ],
      [
        "Combine both amounts in cents.",
        5,
        31716,
        1920
      ]
    ],
    "example": [
      "Two one dollar coins make two hundred cents. Add fifty cents to get two hundred and fifty cents.",
      5,
      33736,
      5820
    ]
  },
  "border3": {
    "title": "Follow the boundary",
    "formula": "Perimeter = sum of all side lengths",
    "why": "Start at a corner and follow each edge once.",
    "prompt": "A square has four sides of 5 m.",
    "result": "5 + 5 + 5 + 5 = 20 m",
    "cues": [
      [
        "Start at a corner and read one side length.",
        5,
        39656,
        2549
      ],
      [
        "A square has four equal sides.",
        5,
        42305,
        2400
      ],
      [
        "Add the four lengths to find the distance around.",
        5,
        44805,
        2544
      ]
    ],
    "example": [
      "Each side of a square garden is five metres. Five plus five plus five plus five makes twenty metres around the garden.",
      5,
      47448,
      6919
    ]
  },
  "tile3": {
    "title": "Count square units",
    "formula": "Area = number of unit squares",
    "why": "Each tile covers one square unit. Count each tile only once.",
    "prompt": "Cover a floor with two rows of 4 tiles.",
    "result": "4 + 4 = 8 square units",
    "cues": [
      [
        "Count the squares across one row.",
        6,
        46,
        1840
      ],
      [
        "Find how many equal rows there are.",
        6,
        1986,
        2960
      ],
      [
        "Add the rows to find the area in square units.",
        6,
        5046,
        2640
      ]
    ],
    "example": [
      "There are four square tiles in one row. There are two rows. Four plus four gives an area of eight square units.",
      6,
      7786,
      7119
    ]
  },
  "layer3": {
    "title": "Count cubes",
    "formula": "Cubes in all = cubes per layer × layers",
    "why": "Every layer has the same number of cubes, including any hidden cubes.",
    "prompt": "There are 3 layers of 6 cubes.",
    "result": "6 + 6 + 6 = 18 cubes",
    "cues": [
      [
        "Count the cubes in one layer.",
        6,
        15005,
        1840
      ],
      [
        "Find how many layers are stacked.",
        6,
        16945,
        2087
      ],
      [
        "Multiply to count all the cubes.",
        6,
        19132,
        2320
      ]
    ],
    "example": [
      "Each layer holds six cubes. There are three layers, so count six, twelve, eighteen. There are eighteen cubes altogether.",
      6,
      21552,
      8534
    ]
  },
  "fair3": {
    "title": "Make equal groups",
    "formula": "Equal share = total ÷ number of groups",
    "why": "Move counters between groups without changing the total.",
    "prompt": "Three groups have 3, 4 and 8 counters.",
    "result": "15 ÷ 3 = 5 each",
    "cues": [
      [
        "Add the counters in all three groups.",
        6,
        30185,
        2160
      ],
      [
        "Share the total equally between the groups.",
        6,
        32445,
        3360
      ],
      [
        "Multiply by three to check the total.",
        6,
        35905,
        2711
      ]
    ],
    "example": [
      "Three plus four plus eight makes fifteen. Share the counters equally among three groups. Five counters in each group gives fifteen altogether.",
      6,
      38716,
      8880
    ]
  },
  "likely3": {
    "title": "Compare chances",
    "formula": "More matching counters → more likely",
    "why": "Every counter has the same chance of being picked. Compare how many there are of each colour.",
    "prompt": "A bag has 5 blue counters and 2 gold counters.",
    "result": "5 > 2 → blue is more likely",
    "cues": [
      [
        "Find the number of blue counters.",
        7,
        46,
        2160
      ],
      [
        "Compare it with the number of gold counters.",
        7,
        2306,
        2960
      ],
      [
        "The colour with more counters is more likely. Equal counts give equal chances.",
        7,
        5366,
        4480
      ]
    ],
    "example": [
      "There are five blue counters and two gold counters. Five is more than two. Picking blue is more likely, but picking gold is still possible.",
      7,
      9946,
      8081
    ]
  },
  "trip3": {
    "title": "Plan the seats",
    "formula": "Vans needed = full vans + any extra van",
    "why": "A single passenger left over still needs a seat.",
    "prompt": "There are 14 children and 5 seats per van.",
    "result": "14 = 2 × 5 + 4 → 3 vans",
    "cues": [
      [
        "Find how many vans can be filled.",
        7,
        18127,
        1840
      ],
      [
        "How many children still need seats?",
        7,
        20067,
        2640
      ],
      [
        "Count one more van if anyone is left.",
        7,
        22807,
        2260
      ]
    ],
    "example": [
      "Fourteen children need seats. Two full vans hold ten children. Four children still need seats, so three vans are needed.",
      7,
      25167,
      6972
    ]
  },
  "story3": {
    "title": "Find what is left",
    "formula": "Left = groups × items per group − items used",
    "why": "Find how many you had altogether before taking any away.",
    "prompt": "There are 4 packs of 6 stickers. Use 5 stickers.",
    "result": "4 × 6 − 5 = 19",
    "cues": [
      [
        "Find the number of packs and the number in each pack.",
        7,
        32240,
        3438
      ],
      [
        "Multiply to count all the stickers.",
        7,
        35777,
        2400
      ],
      [
        "Take away the stickers that were used.",
        7,
        38277,
        1840
      ]
    ],
    "example": [
      "Four packs of six stickers give twenty four stickers in all. Use five stickers. Nineteen stickers are left.",
      7,
      40217,
      6184
    ]
  },
  "turn3": {
    "title": "Compare with a corner",
    "formula": "Square corner = quarter turn",
    "why": "An opening narrower than a square corner is acute. A wider opening below a half turn is obtuse.",
    "prompt": "A 60° opening is smaller than 90°.",
    "result": "60° < 90° → acute",
    "cues": [
      [
        "Look at the angle and the square corner.",
        7,
        46501,
        1693
      ],
      [
        "Compare the opening with a quarter turn.",
        7,
        48294,
        1984
      ],
      [
        "Use that comparison to choose the description.",
        7,
        50378,
        2400
      ]
    ],
    "example": [
      "A square corner is ninety degrees. Sixty degrees is less than ninety degrees. The opening is smaller than a quarter turn.",
      7,
      52878,
      7040
    ]
  }
};
