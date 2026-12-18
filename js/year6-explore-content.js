// Audio cues reference a bank index, starting time and duration in milliseconds.
export const bank = [
  "year6-explore-1-e8cb4f107a.mp3",
  "year6-explore-2-ef9755d3e6.mp3",
  "year6-explore-3-dc03392b32.mp3",
  "year6-explore-4-ceb119c84d.mp3",
  "year6-explore-5-c9cb30ffea.mp3",
  "year6-explore-6-497b01c01a.mp3"
];
export const introductions = {
  "plusSix": {
    "scene": "plusJumps",
    "definition": "When we add two distances, we find the total distance. You can move part of one amount to the other without changing the total.",
    "question": "How many metres did we walk?",
    "story": "The first stretch is two thousand four hundred and eighty metres. Add the second stretch in a single jump to a friendly number, then step back by the extra distance.",
    "tracks": [
      [
        0,
        46,
        6902
      ],
      [
        0,
        7048,
        9404
      ]
    ]
  },
  "minusSix": {
    "scene": "minusJumps",
    "definition": "Subtraction can tell us what is left or how far apart two numbers are. A number line lets us check the direction of each move.",
    "question": "How much of the trail is left?",
    "story": "The trail is three thousand metres long. Round the distance walked up to the next hundred. Subtract that amount, then put back the extra metres you took away.",
    "tracks": [
      [
        0,
        16552,
        6759
      ],
      [
        0,
        23411,
        9153
      ]
    ]
  },
  "integerSix": {
    "scene": "gridSix",
    "definition": "The integers include zero, the positive whole numbers and their negatives. We use positive and negative directions to locate points on a grid.",
    "question": "Where is the campsite?",
    "story": "Start at the origin. The first coordinate tells you how far to move right or left. The second tells you how far to move up or down. Follow the arrows to the tent.",
    "tracks": [
      [
        0,
        32665,
        8212
      ],
      [
        0,
        40977,
        10624
      ]
    ]
  },
  "shapeSix": {
    "scene": "circleSix",
    "definition": "Geometry helps us describe shapes, angles and positions. A circle is made of points that are all the same distance from its centre.",
    "question": "How much edging does a round garden need?",
    "story": "The radius runs from the centre to the edge. Double it to get the diameter. Multiply the diameter by pi to find the distance around the garden. Try doubling the radius and watch the area too.",
    "tracks": [
      [
        1,
        46,
        7420
      ],
      [
        1,
        7566,
        12261
      ]
    ]
  },
  "measureSix": {
    "scene": "boxSix",
    "definition": "Length measures distance. Area measures the surface you cover. Volume measures the space a solid takes up.",
    "question": "How many cubes fill the box?",
    "story": "Each cube measures one centimetre along every edge. Count four across and three deep. That gives twelve cubes in each layer. Add layers to see how the volume changes.",
    "tracks": [
      [
        1,
        19927,
        6238
      ],
      [
        1,
        26265,
        11769
      ]
    ]
  }
};
export const strategies = {
  "placeSix": {
    "title": "Compare decimals",
    "formula": "1 tenth = 10 hundredths",
    "why": "Add a zero at the end of the shorter decimal. Compare from the left until the digits differ.",
    "prompt": "Which is larger, 7.8 or 7.76?",
    "result": "7.80 > 7.76",
    "example": [
      "Seven point eight is seven and eighty hundredths. Seven point seven six has only seventy six hundredths after the seven. So seven point eight is larger.",
      1,
      38134,
      8400
    ]
  },
  "addSix": {
    "title": "Regroup by place",
    "formula": "10 of one unit = 1 of the next",
    "why": "Line up matching places. Write the ones digit and carry each new group to the left.",
    "prompt": "4,786 + 2,547",
    "result": "6 + 7 = 13 → carry 1 ten. Total = 7,333",
    "example": [
      "Six plus seven gives thirteen. Write three and carry one ten. Eight plus four plus one gives thirteen tens. Write three and carry one hundred. Seven plus five plus one gives thirteen hundreds. Write three and carry one thousand. Four plus two plus one gives seven. The total is seven thousand three hundred and thirty three.",
      2,
      46,
      19288
    ]
  },
  "addParts": {
    "title": "Split the second number",
    "formula": "a + (b + c) = (a + b) + c",
    "why": "Add the thousands first, then add the part left over.",
    "prompt": "18,650 + 3,275",
    "result": "21,650 + 275 = 21,925",
    "example": [
      "Split three thousand two hundred and seventy five into three thousand and two hundred and seventy five. Add three thousand to get twenty one thousand six hundred and fifty. Add two hundred and seventy five more to reach twenty one thousand nine hundred and twenty five.",
      2,
      19434,
      15120
    ]
  },
  "subSix": {
    "title": "Exchange through zero",
    "formula": "1 hundred = 10 tens = 100 ones",
    "why": "Exchange a hundred for ten tens. Exchange one of those tens for ten ones.",
    "prompt": "503 − 268",
    "result": "4 hundreds, 9 tens, 13 ones → 235",
    "example": [
      "In five hundred and three there are no tens to exchange. Turn one hundred into ten tens. Change one ten into ten ones. Thirteen minus eight gives five. Nine minus six gives three. Four minus two gives two. We have two hundred and thirty five.",
      2,
      34654,
      15346
    ]
  },
  "subParts": {
    "title": "Count up to find the gap",
    "formula": "a − b = the amount from b to a",
    "why": "Jump to a round number, then to the target. Add the jumps.",
    "prompt": "5,024 − 4,876",
    "result": "124 + 24 = 148",
    "example": [
      "Start at four thousand eight hundred and seventy six. Jump one hundred and twenty four to reach five thousand. Another twenty four gets us to five thousand and twenty four. The two jumps total one hundred and forty eight.",
      3,
      46,
      10800
    ]
  },
  "multiSix": {
    "title": "Multiply by two digits",
    "formula": "a × (10b + c) = 10ab + ac",
    "why": "A digit in the tens place counts tens. Multiply by the full value of each part.",
    "prompt": "326 × 24",
    "result": "6,520 + 1,304 = 7,824",
    "example": [
      "Split twenty four into twenty and four. Three hundred and twenty six times twenty is six thousand five hundred and twenty. Times four gives another one thousand three hundred and four. Add the two products to get seven thousand eight hundred and twenty four.",
      3,
      10946,
      13507
    ]
  },
  "divSix": {
    "title": "Check a remainder",
    "formula": "total = divisor × quotient + remainder",
    "why": "A remainder must be smaller than the divisor. Otherwise you can make another full group.",
    "prompt": "1,257 ÷ 12",
    "result": "12 × 104 + 9 = 1,257",
    "example": [
      "Start with one thousand two hundred and fifty seven. Take away a hundred groups of twelve. That leaves fifty seven. Four more groups use forty eight, leaving nine. We have a hundred and four groups, with nine left over.",
      3,
      24553,
      13040
    ]
  },
  "decimalSix": {
    "title": "Divide by a decimal",
    "formula": "a ÷ b = (10a) ÷ (10b), b ≠ 0",
    "why": "Scale both numbers by the same power of ten until the divisor is a whole number.",
    "prompt": "4.68 ÷ 1.2",
    "result": "46.8 ÷ 12 = 3.9",
    "example": [
      "Multiply both numbers by ten. Now divide forty six point eight by twelve. Three groups of twelve use thirty six. The remaining ten point eight is nine tenths of twelve. Our answer is three point nine.",
      3,
      37693,
      11295
    ]
  },
  "coordSix": {
    "title": "Plot a point",
    "formula": "(x, y) → across, then vertically",
    "why": "Negative x means left of zero. Negative y means below zero.",
    "prompt": "Plot (−3, 2) from the origin.",
    "result": "3 left, then 2 up",
    "example": [
      "Start at zero. Move three units to the left because the first number is negative three. The second number is positive two. Go up two units and mark your point.",
      3,
      49088,
      9192
    ]
  },
  "capacitySix": {
    "title": "Volume and capacity",
    "formula": "1 cm³ = 1 mL · 1,000 mL = 1 L",
    "why": "Use the inside measurements of a container to work out how much it can hold.",
    "prompt": "Inside a tank measuring 30 cm × 20 cm × 15 cm",
    "result": "9,000 cm³ = 9,000 mL = 9 L",
    "example": [
      "Thirty times twenty gives six hundred square centimetres on the base. Multiply by fifteen for a volume of nine thousand cubic centimetres. That holds nine thousand millilitres, or nine litres.",
      4,
      46,
      10720
    ]
  },
  "areaSix": {
    "title": "Triangle area",
    "formula": "A = {1;2} × b × h",
    "why": "Use the perpendicular height to the chosen base. Two matching triangles can form a parallelogram.",
    "prompt": "Base 14 cm, height 9 cm",
    "result": "14 × 9 ÷ 2 = 63 cm²",
    "example": [
      "Multiply the base of fourteen centimetres by the perpendicular height of nine centimetres. That gives one hundred and twenty six. Halve it because the triangle fills half the parallelogram. Its area is sixty three square centimetres.",
      4,
      10866,
      14149
    ]
  },
  "circleSixRule": {
    "title": "Circles",
    "formula": "C = 2πr · A = πr²",
    "why": "Circumference measures the edge. Area measures the inside. Here r is the radius and π is about 3.14.",
    "prompt": "Radius 5 m, using π ≈ 3.14",
    "result": "C ≈ 31.4 m · A ≈ 78.5 m²",
    "example": [
      "Double the radius of five metres to get a diameter of ten metres. Multiply by pi for a circumference of about thirty one point four metres. For area, multiply five by five, then by pi. That gives about seventy eight point five square metres.",
      4,
      25115,
      14724
    ]
  },
  "expectedSix": {
    "title": "Expected frequency",
    "formula": "expected count = trials × probability",
    "why": "An expected count is a prediction. Actual results can vary from one set of trials to the next.",
    "prompt": "A quarter of a fair spinner is green. Spin it 80 times.",
    "result": "80 × {1;4} = 20 green results expected",
    "example": [
      "One quarter of the spinner is green. Multiply eighty by one quarter. That gives twenty expected green results. A real set of spins might give more or fewer.",
      4,
      39939,
      8954
    ]
  },
  "unitSix": {
    "title": "Find the unit rate",
    "formula": "unit rate = total ÷ number of units",
    "why": "Compare prices for the same quantity. Keep the units with your answer.",
    "prompt": "Six notebooks cost $15.",
    "result": "$15 ÷ 6 = $2.50 per notebook",
    "example": [
      "Six notebooks cost fifteen dollars. Divide fifteen dollars by six to find the cost of one notebook. Each costs two dollars and fifty cents.",
      4,
      48993,
      9200
    ]
  },
  "changeSix": {
    "title": "Percentage change",
    "formula": "change as a % = {size of change;original amount} × 100%",
    "why": "Use the starting amount as the whole. State whether the amount increased or decreased.",
    "prompt": "A club grows from 80 to 100 members.",
    "result": "20 ÷ 80 × 100% = 25% increase",
    "example": [
      "The club gained twenty members. Compare the gain to the original eighty members. Twenty divided by eighty is one quarter, so the increase is twenty five per cent.",
      5,
      46,
      8772
    ]
  }
};
