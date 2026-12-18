// Recording cues use file index, offset and duration in milliseconds.
export const bank = [
  "numeracy5-1-4309c9a125.mp3",
  "numeracy5-2-cd60de371a.mp3",
  "numeracy5-3-175f2cafea.mp3",
  "numeracy5-4-fb65e5fd12.mp3",
  "numeracy5-5-6d73d32bbd.mp3",
  "numeracy5-6-1fd2cb6fd5.mp3",
  "numeracy5-7-3d723cacf2.mp3"
];
export const introductions = {
  "npAdd": {
    "scene": "sumDots",
    "definition": "Addition puts groups together. Subtraction tells us what is left, or how far apart two amounts are.",
    "question": "How many counters do we have?",
    "story": "Start with eight blue counters. Move enough gold counters across to make ten. Count on from ten, then try taking the gold counters away.",
    "tracks": [
      [
        0,
        46,
        5533
      ],
      [
        0,
        5669,
        9243
      ]
    ]
  },
  "npDivide": {
    "scene": "shareDots",
    "definition": "Division can tell us how many equal groups we can make. A remainder is the amount left over.",
    "question": "How many bags can we fill?",
    "story": "Each bag holds four marbles. Count the full bags, then look for loose marbles. We need another bag if we want to pack every marble.",
    "tracks": [
      [
        0,
        15002,
        5342
      ],
      [
        0,
        20434,
        9903
      ]
    ]
  },
  "npShape": {
    "scene": "polygon",
    "definition": "We call a closed flat shape with straight sides a polygon. Each corner where two sides meet is called a vertex.",
    "question": "How can we name a tile?",
    "story": "Follow the edge of the tile all the way around. Count each side once. Try a different tile and compare the number of sides with the number of corners.",
    "tracks": [
      [
        0,
        30427,
        6941
      ],
      [
        0,
        37458,
        9532
      ]
    ]
  },
  "npAngles": {
    "scene": "angle",
    "definition": "An angle measures the turn between two arms. A right angle is a quarter turn, or ninety degrees.",
    "question": "How wide is the opening?",
    "story": "Compare the opening with a square corner. A smaller turn is acute. A larger turn that is less than a straight line is obtuse.",
    "tracks": [
      [
        1,
        46,
        6508
      ],
      [
        1,
        6644,
        9658
      ]
    ]
  },
  "npMedian": {
    "scene": "scores",
    "definition": "The mean and the median tell us different things about a set of scores. The median is the middle score when the scores are in order.",
    "question": "Which score is in the middle?",
    "story": "Read the five scores from smallest to largest. Find the middle one. Change the highest score and see what happens to the mean and the median.",
    "tracks": [
      [
        1,
        16392,
        6549
      ],
      [
        1,
        23031,
        8217
      ]
    ]
  },
  "npDecimal": {
    "scene": "decimalGrid",
    "definition": "A decimal shows parts of a whole using place value. The first two places after the point are tenths and hundredths.",
    "question": "How much of the grid is shaded?",
    "story": "Each full row is one tenth. Each little square is one hundredth. Count the full rows first and then the extra squares.",
    "tracks": [
      [
        1,
        31337,
        5995
      ],
      [
        1,
        37422,
        8126
      ]
    ]
  },
  "npMeasure": {
    "scene": "litres",
    "definition": "We measure the capacity of a container by how much it can hold. There are a thousand millilitres in one litre.",
    "question": "How much juice is in the jug?",
    "story": "Read the scale from the bottom up. Four equal steps make one litre. Divide one thousand by four to find the value of each step.",
    "tracks": [
      [
        2,
        46,
        6548
      ],
      [
        2,
        6684,
        8870
      ]
    ]
  },
  "npShare": {
    "scene": "portions",
    "definition": "A fraction of a collection tells us how many equal groups to take. The denominator tells us how many groups to make.",
    "question": "How many stickers can we share?",
    "story": "Split twelve stickers into four equal groups. Each group is one quarter of the collection. Choose how many quarters to give away.",
    "tracks": [
      [
        2,
        15644,
        6144
      ],
      [
        2,
        21878,
        8320
      ]
    ]
  }
};
export const strategies = {
  "plusCols": {
    "title": "Add in parts",
    "formula": "a + b = a + tens + ones",
    "why": "Split the second two-digit number into tens and ones.",
    "prompt": "Add 48 and 35.",
    "result": "48 + 30 + 5 = 83",
    "cues": [
      [
        "Split the second number into tens and ones.",
        2,
        30288,
        2875
      ],
      [
        "Add the tens to the first number.",
        2,
        33253,
        2216
      ],
      [
        "Count on the remaining ones.",
        2,
        35559,
        1822
      ]
    ],
    "example": [
      "Split thirty five into thirty and five. Add thirty to forty eight to get seventy eight. Five more makes eighty three.",
      2,
      37470,
      7222
    ]
  },
  "minusCols": {
    "title": "Subtract in parts",
    "formula": "a − b = a − tens − ones",
    "why": "Split the two-digit amount you take away into tens and ones.",
    "prompt": "Take 27 away from 64.",
    "result": "64 − 20 − 7 = 37",
    "cues": [
      [
        "Split the amount being taken away into tens and ones.",
        3,
        46,
        3063
      ],
      [
        "Take away the tens first.",
        3,
        3199,
        1742
      ],
      [
        "Take away the remaining ones.",
        3,
        5032,
        1652
      ]
    ],
    "example": [
      "Subtract twenty from sixty four to get forty four. Then take away seven more to get thirty seven.",
      3,
      6773,
      5115
    ]
  },
  "remainder": {
    "title": "Find the remainder",
    "formula": "left over = total − groups × size",
    "why": "Make as many full groups as possible. The remainder is smaller than one group.",
    "prompt": "Pack 19 apples in bags of 4.",
    "result": "19 − 4 × 4 = 3 left",
    "cues": [
      [
        "Find how many complete groups fit.",
        3,
        11978,
        2315
      ],
      [
        "Multiply to count the items in those groups.",
        3,
        14383,
        2955
      ],
      [
        "Subtract to find how many are left over.",
        3,
        17428,
        2607
      ]
    ],
    "example": [
      "Four groups of four use sixteen apples. Take sixteen from nineteen and three apples are left.",
      3,
      20125,
      5835
    ]
  },
  "polygon": {
    "title": "Sides and corners",
    "formula": "vertices = sides",
    "why": "Trace the outline of one simple polygon. Each side ends at the next vertex.",
    "prompt": "Count the corners of a pentagon.",
    "result": "5 sides → 5 vertices",
    "cues": [
      [
        "Trace the outside of one shape.",
        3,
        26050,
        1946
      ],
      [
        "Count the straight sides once each.",
        3,
        28086,
        2131
      ],
      [
        "Match each side to a corner.",
        3,
        30308,
        1905
      ]
    ],
    "example": [
      "A pentagon has five straight sides. Follow each side to its next corner. That gives five corners.",
      3,
      32302,
      6470
    ]
  },
  "edges": {
    "title": "Separate tiles",
    "formula": "total sides = tiles × sides per tile",
    "why": "Count each tile separately, with no shared sides.",
    "prompt": "Find the total sides on 4 separate hexagons.",
    "result": "4 × 6 = 24 sides",
    "cues": [
      [
        "Count the sides on one tile.",
        3,
        38863,
        2549
      ],
      [
        "Count the separate tiles.",
        3,
        41502,
        1515
      ],
      [
        "Multiply to find the total number of sides.",
        3,
        43107,
        2869
      ]
    ],
    "example": [
      "A hexagon has six sides. Four separate hexagons have four times six, or twenty four sides altogether.",
      3,
      46066,
      6491
    ]
  },
  "classify": {
    "title": "Types of angles",
    "formula": "right angle = 90°",
    "why": "An acute angle is smaller than a right angle. An obtuse angle is between a right angle and a straight angle.",
    "prompt": "Which type of angle measures 120°?",
    "result": "90° < 120° < 180° → obtuse",
    "cues": [
      [
        "Start by looking at the angle in degrees.",
        4,
        46,
        2475
      ],
      [
        "Compare it with a right angle and a straight angle.",
        4,
        2611,
        2224
      ],
      [
        "Use the comparison to name the angle.",
        4,
        4925,
        2590
      ]
    ],
    "example": [
      "One hundred and twenty degrees is larger than ninety but smaller than one hundred and eighty. That is an obtuse angle.",
      4,
      7604,
      5598
    ]
  },
  "straight": {
    "title": "Angles on a line",
    "formula": "missing angle = 180° − known angle",
    "why": "Two adjacent angles on a straight line make a half turn.",
    "prompt": "One angle measures 65°.",
    "result": "180° − 65° = 115°",
    "cues": [
      [
        "A straight line makes a half turn.",
        4,
        13292,
        2075
      ],
      [
        "Subtract the angle you already know.",
        4,
        15457,
        2493
      ],
      [
        "Check that the two angles add to one hundred and eighty degrees.",
        4,
        18040,
        3835
      ]
    ],
    "example": [
      "Subtract sixty five degrees from one hundred and eighty degrees. The other angle is one hundred and fifteen degrees.",
      4,
      21965,
      7275
    ]
  },
  "median": {
    "title": "Find the middle",
    "formula": "middle position = (count + 1) ÷ 2",
    "why": "For an odd number of scores, sort them and find the middle position.",
    "prompt": "Put 7, 3, 10, 5 and 8 in order.",
    "result": "3, 5, 7, 8, 10 → median 7",
    "cues": [
      [
        "Put the scores in order from smallest to largest.",
        4,
        29330,
        2475
      ],
      [
        "Count in from both ends to find the middle position.",
        4,
        31895,
        2461
      ],
      [
        "Now look at the value in the middle position.",
        4,
        34445,
        2706
      ]
    ],
    "example": [
      "Put the five scores in order. The third score has two scores on each side. The median is seven.",
      4,
      37241,
      5490
    ]
  },
  "hundredths": {
    "title": "Tenths and hundredths",
    "formula": "1 tenth = 10 hundredths",
    "why": "Read the first digit after the decimal point as tenths and the next as hundredths.",
    "prompt": "How many hundredths make 0.47?",
    "result": "4 × 10 + 7 = 47 hundredths",
    "cues": [
      [
        "Find the first digit after the decimal point.",
        4,
        42821,
        2670
      ],
      [
        "Change the tenths to hundredths.",
        4,
        45581,
        2176
      ],
      [
        "Add the remaining hundredths.",
        4,
        47847,
        1958
      ]
    ],
    "example": [
      "Four tenths make forty hundredths. Add seven more to give forty seven hundredths.",
      4,
      49895,
      4876
    ]
  },
  "litres": {
    "title": "Litres to millilitres",
    "formula": "millilitres = litres × 1,000",
    "why": "Convert each whole litre before adding any extra millilitres.",
    "prompt": "A jug contains 2 L and 150 mL.",
    "result": "2 × 1,000 + 150 = 2,150 mL",
    "cues": [
      [
        "There are a thousand millilitres in one litre.",
        5,
        46,
        2198
      ],
      [
        "Multiply the number of litres by one thousand.",
        5,
        2334,
        2624
      ],
      [
        "Add any extra millilitres.",
        5,
        5048,
        2096
      ]
    ],
    "example": [
      "Two litres gives us two thousand millilitres. Add another hundred and fifty millilitres for the total.",
      5,
      7234,
      5822
    ]
  },
  "readPoint": {
    "title": "Read a grid",
    "formula": "point = (x, y)",
    "why": "Start at zero. Read across first, then up.",
    "prompt": "Move 3 right and 5 up.",
    "result": "(x, y) = (3, 5)",
    "cues": [
      [
        "Find the starting point where the axes meet.",
        5,
        13146,
        3115
      ],
      [
        "Read the horizontal position first.",
        5,
        16351,
        2472
      ],
      [
        "Read the vertical position and write the pair in order.",
        5,
        18913,
        2711
      ]
    ],
    "example": [
      "Move three places across and five places up. The first coordinate is three and the second is five.",
      5,
      21714,
      5426
    ]
  },
  "slide": {
    "title": "Slides and flips",
    "formula": "slide = same move for every point",
    "why": "A slide moves a shape without turning it. A flip makes a mirror image.",
    "prompt": "Slide (2, 3) four steps right.",
    "result": "(2 + 4, 3) = (6, 3)",
    "cues": [
      [
        "Read the starting coordinates.",
        5,
        27230,
        1689
      ],
      [
        "A horizontal slide changes only the first coordinate.",
        5,
        29009,
        3595
      ],
      [
        "Keep the height the same and write the new point.",
        5,
        32694,
        2083
      ]
    ],
    "example": [
      "Start at two, three. Move four steps right. The first number becomes six and the second stays three.",
      5,
      34867,
      5619
    ]
  },
  "quotient": {
    "title": "Equal groups",
    "formula": "groups = total ÷ group size",
    "why": "Use multiplication to check the number of groups.",
    "prompt": "Put 84 cards into packs of 12.",
    "result": "84 ÷ 12 = 7 packs",
    "cues": [
      [
        "Find the size of one group.",
        5,
        40576,
        1557
      ],
      [
        "Use a multiplication fact to find how many groups fit.",
        5,
        42223,
        3195
      ],
      [
        "Multiply back to check the total.",
        5,
        45508,
        2310
      ]
    ],
    "example": [
      "Twelve times seven is eighty four. So eighty four cards make seven packs of twelve.",
      5,
      47908,
      5262
    ]
  },
  "simpleRule": {
    "title": "Input and output",
    "formula": "output = input × multiplier + extra",
    "why": "Use the same two steps for every input.",
    "prompt": "Double 7 and add 3.",
    "result": "7 × 2 + 3 = 17",
    "cues": [
      [
        "Start with the input number.",
        6,
        46,
        1674
      ],
      [
        "Apply the multiplication rule first.",
        6,
        1810,
        1893
      ],
      [
        "Add the extra amount to find the output.",
        6,
        3793,
        2555
      ]
    ],
    "example": [
      "Double seven to get fourteen. Add three more and the output is seventeen.",
      6,
      6438,
      4934
    ]
  }
};
