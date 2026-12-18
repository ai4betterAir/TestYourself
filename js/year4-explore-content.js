// Audio cues reference a bank index, starting time and duration in milliseconds.
export const bank = [
  "year4-explore-1-0d1c79dc51.mp3",
  "year4-explore-2-a6d589e5c8.mp3",
  "year4-explore-3-fe1fdb4bea.mp3",
  "year4-explore-4-381731cfb7.mp3",
  "year4-explore-5-a6f875342b.mp3",
  "year4-explore-6-ace1a2e702.mp3",
  "year4-explore-7-1161f4b7b4.mp3"
];
export const introductions = {
  "digits4": {
    "scene": "digits4",
    "definition": "A digit gets its value from its position. In a whole number, each place is worth ten times the place on its right.",
    "question": "How many people visited the fair?",
    "story": "Choose a place for the digit four. Say the name of the place. Now count four groups of that size.",
    "tracks": [
      [
        0,
        46,
        6166
      ],
      [
        0,
        6312,
        8151
      ]
    ]
  },
  "add4": {
    "scene": "trade4",
    "definition": "Addition joins amounts to find a total. Begin in the ones column. Exchange ten single stickers for one strip of ten.",
    "question": "How many stickers are there altogether?",
    "story": "We have forty eight stickers and get twenty seven more. Join the ones first. Trade ten single stickers for a strip of ten. Now count all the strips and the singles.",
    "tracks": [
      [
        0,
        14563,
        6480
      ],
      [
        0,
        21143,
        11851
      ]
    ]
  },
  "sub4": {
    "scene": "borrow4",
    "definition": "Subtraction tells us how much is left or how far apart two numbers are. We can exchange one ten for ten ones without changing the amount.",
    "question": "How many stickers are left?",
    "story": "Start with sixty two stickers. We want to give away twenty five. Two singles are too few to give away five, so open a strip of ten. Now take away five singles and two strips.",
    "tracks": [
      [
        0,
        33094,
        7577
      ],
      [
        0,
        40771,
        13579
      ]
    ]
  },
  "divide4": {
    "scene": "packs4",
    "definition": "Division makes equal groups. If there are too few items to fill another group, they form a remainder.",
    "question": "How many full packets can we make?",
    "story": "Put six pencils in each packet. Count the full packets, then count any loose pencils. Change the number of pencils and watch what happens when the next packet fills up.",
    "tracks": [
      [
        1,
        46,
        5053
      ],
      [
        1,
        5199,
        10620
      ]
    ]
  },
  "garden4": {
    "scene": "garden4",
    "definition": "Perimeter is the distance around a shape. Area is the amount of space inside it.",
    "question": "How much lawn and fencing do we need?",
    "story": "Each square covers one square metre of lawn. Count the squares in one row and multiply by the number of rows. For the fence, add the lengths of the four sides. Try another garden with the same fence.",
    "tracks": [
      [
        1,
        15919,
        4920
      ],
      [
        1,
        20939,
        13517
      ]
    ]
  },
  "shop4": {
    "scene": "shop4",
    "definition": "A timetable shows when things happen. A shop sign shows how much things cost. Use minutes for time and cents for money.",
    "question": "Can we finish before the bus comes?",
    "story": "The craft stall opens at a quarter to ten. The bus leaves at ten twenty. Choose a craft to see its finish time and the change from ten dollars. Which crafts fit before the bus leaves?",
    "tracks": [
      [
        1,
        34556,
        7280
      ],
      [
        1,
        41936,
        11590
      ]
    ]
  },
  "pencils4": {
    "scene": "kits4",
    "definition": "A problem can need more than one calculation. First decide what to find. Then use that result to answer the question.",
    "question": "How much will the class spend on kits?",
    "story": "Each kit has four paintbrushes and costs six dollars. Give one brush to each student. Find how many whole kits we must buy. Then multiply by six to find the cost.",
    "tracks": [
      [
        2,
        46,
        5978
      ],
      [
        2,
        6124,
        12720
      ]
    ]
  }
};
export const strategies = {
  "value4": {
    "title": "Read a large number",
    "formula": "Digit value = digit × place value",
    "why": "Read the places from left to right. A zero holds a place open.",
    "prompt": "What does the 6 in 36,405 stand for?",
    "result": "6 × 1,000 = 6,000",
    "example": [
      "In thirty six thousand four hundred and five, the six is in the thousands place. Six groups of one thousand make six thousand.",
      2,
      18944,
      7552
    ]
  },
  "compare4": {
    "title": "Compare from the left",
    "formula": "10 hundreds = 1 thousand",
    "why": "Check the largest place first. Stop at the first different digit.",
    "prompt": "Which is greater, 42,618 or 42,681?",
    "result": "8 tens > 1 ten, so 42,681 > 42,618",
    "example": [
      "Both numbers have forty two thousand and six hundred. Now compare the tens. Eight tens are more than one ten. So forty two thousand six hundred and eighty one is greater.",
      2,
      26596,
      10111
    ]
  },
  "round4": {
    "title": "Round to a hundred",
    "formula": "Half of 100 = 50",
    "why": "Find the hundreds on either side. At halfway or above, round up.",
    "prompt": "Round 3,762 to the nearest hundred.",
    "result": "3,700 → 3,750 → 3,800. Choose 3,800.",
    "example": [
      "The hundreds on either side are three thousand seven hundred and three thousand eight hundred. Halfway is three thousand seven hundred and fifty. We are above halfway, so round up to three thousand eight hundred.",
      2,
      36806,
      10102
    ]
  },
  "join4": {
    "title": "Exchange ten ones",
    "formula": "10 ones = 1 ten",
    "why": "Write the leftover ones. Count the new ten with the other tens.",
    "prompt": "48 + 27",
    "result": "8 + 7 = 15. Then 4 + 2 + 1 = 7 tens. Total = 75.",
    "example": [
      "Eight plus seven gives fifteen ones. Keep five ones and move one ten to the tens column. Four tens plus two tens plus the new ten gives seven tens. Seven tens and five ones make seventy five.",
      3,
      46,
      13154
    ]
  },
  "joinParts4": {
    "title": "Add in parts",
    "formula": "Total = start + hundreds + tens + ones",
    "why": "Break up the second number. Add one part at a time.",
    "prompt": "1,245 + 326",
    "result": "1,245 + 300 + 20 + 6 = 1,571",
    "example": [
      "Start with one thousand two hundred and forty five. Add three hundred to get one thousand five hundred and forty five. Add twenty, then six more. That makes one thousand five hundred and seventy one.",
      3,
      13300,
      11077
    ]
  },
  "joinNear4": {
    "title": "Add almost a thousand",
    "formula": "Add 999 = add 1,000, then subtract 1",
    "why": "Use the nearest thousand and undo the extra amount.",
    "prompt": "3,456 + 998",
    "result": "3,456 + 1,000 − 2 = 4,454",
    "example": [
      "Nine hundred and ninety eight is two less than a thousand. Add one thousand to get four thousand four hundred and fifty six. Take away the extra two. The total is four thousand four hundred and fifty four.",
      3,
      24477,
      11248
    ]
  },
  "take4": {
    "title": "Open a ten",
    "formula": "1 ten = 10 ones",
    "why": "Exchange one ten if there are too few ones. Remember to reduce the tens by one.",
    "prompt": "62 − 25",
    "result": "12 − 5 = 7 ones. 5 − 2 = 3 tens. Left = 37.",
    "example": [
      "Open one of the six tens. That leaves five tens and twelve ones. Twelve minus five leaves seven ones. Five tens minus two tens leaves three tens. The answer is thirty seven.",
      3,
      35825,
      10118
    ]
  },
  "gap4": {
    "title": "Count up to find the difference",
    "formula": "Smaller number + gap = larger number",
    "why": "Count on to a round number, then count on to the target.",
    "prompt": "502 − 487",
    "result": "487 + 13 = 500. Another 2 gives a gap of 15.",
    "example": [
      "Start at four hundred and eighty seven. Add thirteen to reach five hundred. Two more brings us to five hundred and two. Thirteen plus two gives a difference of fifteen.",
      3,
      46044,
      9520
    ]
  },
  "takeNear4": {
    "title": "Take away almost a thousand",
    "formula": "Subtract 999 = subtract 1,000, then add 1",
    "why": "Subtract a round number. Put back anything extra you took away.",
    "prompt": "5,240 − 995",
    "result": "5,240 − 1,000 + 5 = 4,245",
    "example": [
      "Take a thousand from five thousand two hundred and forty. That gives four thousand two hundred and forty. We took five too many, so put five back. The answer is four thousand two hundred and forty five.",
      4,
      46,
      11490
    ]
  },
  "split4": {
    "title": "Multiply in parts",
    "formula": "Groups × (tens + ones)",
    "why": "Split a two-digit number into tens and ones before multiplying.",
    "prompt": "6 × 24",
    "result": "6 × 20 + 6 × 4 = 120 + 24 = 144",
    "example": [
      "Break twenty four into twenty and four. Six twenties make one hundred and twenty. Six fours make twenty four. Together they make one hundred and forty four.",
      4,
      11636,
      8450
    ]
  },
  "share4": {
    "title": "Share a large number",
    "formula": "Share = total ÷ number of groups",
    "why": "Choose two parts you can divide exactly by the same number.",
    "prompt": "156 stickers shared by 6 students",
    "result": "120 ÷ 6 + 36 ÷ 6 = 20 + 6 = 26",
    "example": [
      "Split one hundred and fifty six into one hundred and twenty and thirty six. Share the first part among six students. Each gets twenty. Share the other thirty six. Each gets six more. That makes twenty six each.",
      4,
      20185,
      12605
    ]
  },
  "pairs4": {
    "title": "Find factor pairs",
    "formula": "Factor × factor = number",
    "why": "Try equal rows. If every row is full, the row size is a factor.",
    "prompt": "Which pairs make 24?",
    "result": "1 × 24, 2 × 12, 3 × 8, 4 × 6",
    "example": [
      "One row of twenty four works. So do two rows of twelve, three rows of eight, and four rows of six. These are all the factor pairs for twenty four.",
      4,
      32891,
      7451
    ]
  },
  "multiple4": {
    "title": "List multiples",
    "formula": "Multiple = number × whole number",
    "why": "Start at zero. Add the same number at each jump.",
    "prompt": "Count in sixes.",
    "result": "0, 6, 12, 18, 24, 30, …",
    "example": [
      "Start at zero. Jump six each time. Six, twelve, eighteen, twenty four, thirty. These are multiples of six.",
      4,
      40442,
      7709
    ]
  },
  "meet4": {
    "title": "Find the first shared multiple",
    "formula": "First positive match = least common multiple",
    "why": "List the times for each event. Find the first time after the start that appears on both lists.",
    "prompt": "Two bells ring now and then every 4 and 6 minutes.",
    "result": "4, 8, 12 and 6, 12 → 12 minutes",
    "example": [
      "One bell rings after four, eight and twelve minutes. The other rings after six and twelve minutes. The first time they ring together again is after twelve minutes.",
      4,
      48251,
      9200
    ]
  },
  "equal4": {
    "title": "Make equal fractions",
    "formula": "Same fraction = same share of the whole",
    "why": "Multiply the top and bottom by the same non-zero number. The pieces get smaller and you count more of them.",
    "prompt": "Cut each third in half.",
    "result": "{2;3} = {4;6}",
    "example": [
      "Start with two thirds. Cut each third into two smaller pieces. You now have four of the six equal pieces. Four sixths is the same amount as two thirds.",
      5,
      46,
      10026
    ]
  },
  "frac4": {
    "title": "Find part of a set",
    "formula": "One share = total ÷ bottom number",
    "why": "Multiply one share by the top number to find how much you need.",
    "prompt": "Find three quarters of 28.",
    "result": "28 ÷ 4 = 7, then 3 × 7 = 21",
    "example": [
      "Divide twenty eight into four equal groups. Each group has seven. Three quarters means take three groups. Three times seven is twenty one.",
      5,
      10172,
      7651
    ]
  },
  "dec4": {
    "title": "Compare decimals",
    "formula": "1 tenth = 10 hundredths",
    "why": "Write the same number of decimal places. The extra zero at the end keeps the value the same.",
    "prompt": "Which is greater, 0.6 or 0.56?",
    "result": "0.60 > 0.56",
    "example": [
      "Six tenths is sixty hundredths. Compare sixty hundredths with fifty six hundredths. Sixty is greater, so zero point six is the larger decimal.",
      5,
      17923,
      8320
    ]
  },
  "calc4": {
    "title": "Add hundredths",
    "formula": "100 hundredths = 1 whole",
    "why": "Line up the decimal points. Add hundredths to hundredths and tenths to tenths.",
    "prompt": "1.35 + 0.48",
    "result": "{135;100} + {48;100} = {183;100} = 1.83",
    "example": [
      "One point three five is one hundred and thirty five hundredths. Add forty eight hundredths to get one hundred and eighty three hundredths. That is one whole and eighty three hundredths, or one point eight three.",
      5,
      26343,
      11118
    ]
  },
  "border4": {
    "title": "Fence a rectangle",
    "formula": "P = 2 × (length + width)",
    "why": "Add a long side and a short side. Double the result for the other two sides.",
    "prompt": "A garden is 6 m long and 4 m wide.",
    "result": "2 × (6 + 4) = 20 m",
    "example": [
      "Six metres plus four metres makes ten metres. The two opposite sides have those same lengths. Double ten to get twenty metres of fencing.",
      5,
      37562,
      8800
    ]
  },
  "area4": {
    "title": "Cover a rectangle",
    "formula": "A = length × width",
    "why": "Count the squares along one row. Multiply by the number of rows.",
    "prompt": "A garden is 6 m long and 4 m wide.",
    "result": "6 × 4 = 24 m²",
    "example": [
      "There are six square metres in one row. Four rows of six cover twenty four square metres. The little two above the letter m means square metres.",
      5,
      46462,
      8232
    ]
  },
  "time4": {
    "title": "Read 24-hour time",
    "formula": "For 1–11 pm, add 12 to the hour",
    "why": "For 1 pm to 11 pm, add twelve to the hour. The minutes stay the same.",
    "prompt": "What is 3:25 pm in 24-hour time?",
    "result": "3 + 12 = 15 → 15:25",
    "example": [
      "Three twenty five is in the afternoon. Add twelve to three to get fifteen. Keep the twenty five minutes. The time is fifteen twenty five.",
      6,
      46,
      8810
    ]
  },
  "scale4": {
    "title": "Read a bar chart",
    "formula": "Value = number of intervals × step size",
    "why": "Check how much the scale goes up each time. Count the spaces from zero.",
    "prompt": "A bar reaches the third interval on a scale of twos.",
    "result": "3 × 2 = 6 votes",
    "example": [
      "Each step up the chart means two votes. Count two, four, six. A bar three steps high stands for six votes.",
      6,
      8956,
      7655
    ]
  },
  "packs4": {
    "title": "Buy enough packs",
    "formula": "Cost = packs needed × price per pack",
    "why": "If any students are left without a brush, buy one more pack.",
    "prompt": "17 students need one brush each. A pack of 4 costs $6.",
    "result": "17 ÷ 4 = 4 remainder 1 → 5 × $6 = $30",
    "example": [
      "Four packs give sixteen brushes. One student still needs a brush. Buy one more pack, making five packs altogether. Five times six dollars is thirty dollars.",
      6,
      16711,
      10158
    ]
  }
};
