// New topics extend the original bank without renumbering any clip or lesson.
(() => {
  const bank=window.ScienceLessons;
  if(!bank || bank.years['2'].length>6)return;
  const topics={
  "2": [
    [
      "day",
      "From dawn to dusk",
      0
    ],
    [
      "globe",
      "Our place on Earth",
      6
    ],
    [
      "length",
      "Measuring a shadow",
      12
    ],
    [
      "moon",
      "Moon watching",
      18
    ],
    [
      "stars",
      "A sky full of stars",
      24
    ]
  ],
  "4": [
    [
      "globe",
      "Following a place",
      30
    ],
    [
      "orbit",
      "Two ways Earth moves",
      36
    ],
    [
      "moon",
      "A month of changes",
      42
    ],
    [
      "tilt",
      "Seasons in Australia",
      48
    ],
    [
      "series 14,12,10 10,12,14",
      "A daylight diary",
      54
    ]
  ],
  "5": [
    [
      "planets",
      "Planets in order",
      60
    ],
    [
      "planets",
      "Rocky worlds and giants",
      66
    ],
    [
      "race",
      "Whose year is shorter?",
      72
    ],
    [
      "satellite",
      "What orbits what?",
      78
    ],
    [
      "orbit",
      "A clock in space",
      84
    ]
  ],
  "6": [
    [
      "alignment",
      "How eclipses happen",
      90
    ],
    [
      "crossing",
      "Why not every month?",
      96
    ],
    [
      "coverage",
      "A solar eclipse from Earth",
      102
    ],
    [
      "lunar",
      "Through Earth’s shadow",
      108
    ],
    [
      "distinguish",
      "Phase or eclipse?",
      114
    ]
  ]
};
  const lines=[
  "Watch the Sun rise above the hills.",
  "The land gets brighter.",
  "Watch the Sun set behind the hills.",
  "The land gets darker.",
  "Earth turns, so the Sun seems to move across our sky.",
  "The Sun switches itself off each evening.",
  "Our town turns towards the Sun.",
  "Our day begins.",
  "Our town turns away from the Sun.",
  "Our night begins.",
  "One side of Earth faces the Sun while the other side is dark.",
  "Every town has night at the same time.",
  "The morning Sun is low.",
  "The tree makes a long shadow.",
  "The midday Sun is high.",
  "The tree makes a short shadow.",
  "A shadow changes as the Sun appears to move.",
  "A shadow changes because the tree grows and shrinks.",
  "A little of the bright side faces us.",
  "We see a thin crescent.",
  "The bright side faces us fully.",
  "We see a round full Moon.",
  "The Moon stays round, but we see different amounts of its bright side.",
  "The Moon changes its real shape every night.",
  "The daytime sky is bright blue.",
  "Most stars are very hard to spot.",
  "The night sky is clear and dark.",
  "Many stars stand out.",
  "The stars are still there when sunlight brightens the sky.",
  "Stars vanish from space each morning.",
  "Follow a place from darkness into sunlight.",
  "People there see sunrise.",
  "Follow that place from sunlight into darkness.",
  "People there see sunset.",
  "Earth spins eastwards, carrying places into and out of sunlight.",
  "The Sun circles Earth once each day.",
  "Watch Earth spin around its axis.",
  "One complete turn takes about a day.",
  "Watch Earth travel around the Sun.",
  "One trip takes a year.",
  "Earth turns many times while it travels around the Sun.",
  "One spin and one orbit take the same time.",
  "After a new Moon, watch the bright part grow.",
  "The Moon is waxing.",
  "After a full Moon, watch the bright part shrink.",
  "The Moon is waning.",
  "As the Moon goes around Earth, our view of its sunlit half changes.",
  "Earth blocks sunlight to make every Moon phase.",
  "The south of Earth tilts towards the Sun.",
  "Australia gets more direct sunlight.",
  "The south of Earth tilts away from the Sun.",
  "Australia gets less direct sunlight.",
  "Earth keeps its tilt as it moves around the Sun, giving us seasons.",
  "All countries have summer at the same time.",
  "A town records fourteen, twelve and ten hours of daylight.",
  "The days are getting shorter.",
  "It later records ten, twelve and fourteen hours.",
  "The days are getting longer.",
  "Compare the hours from one reading to the next to spot the seasonal pattern.",
  "Every day has exactly twelve hours of sunlight.",
  "Start at the Sun and follow the four closest planets.",
  "They are Mercury, Venus, Earth and Mars.",
  "Follow the four planets beyond Mars.",
  "They are Jupiter, Saturn, Uranus and Neptune.",
  "The eight planets orbit the same star, our Sun.",
  "All eight planets are the same distance from the Sun.",
  "Look at the four planets closest to the Sun.",
  "They have rocky surfaces.",
  "Look at the four outer planets.",
  "They are gas giants and ice giants.",
  "Distance from the Sun helps us group the rocky inner planets and the outer giants.",
  "All planets have solid ground like Earth.",
  "Track Mercury on its small orbit.",
  "It finishes a lap in about eighty eight Earth days.",
  "Track Earth on its larger orbit.",
  "It finishes a lap in about three hundred and sixty five days.",
  "Mercury has a shorter path and moves faster, so its year is shorter.",
  "Mercury takes longer because it is nearer the Sun.",
  "Trace the Moon's path around Earth.",
  "The Moon is a natural satellite of Earth.",
  "Trace Earth's path around the Sun.",
  "Earth is a planet orbiting a star.",
  "A moon orbits a planet while the planet travels around its star.",
  "The Moon stays fixed while Earth travels away.",
  "Use one full spin of Earth as a clock.",
  "It measures about one day.",
  "Use one complete orbit as a clock.",
  "It measures one year.",
  "A year contains about three hundred and sixty five and a quarter days.",
  "A single spin takes a whole year.",
  "The Moon passes between the Sun and Earth in a straight line.",
  "Its shadow can reach Earth in a solar eclipse.",
  "Earth passes between the Sun and Moon in a straight line.",
  "The Moon can enter Earth's shadow in a lunar eclipse.",
  "Identify the object in the middle to see which one blocks the light.",
  "Both eclipses happen when the Moon is in the middle.",
  "At new Moon, the Moon passes above the line to the Sun.",
  "Its shadow misses Earth.",
  "At new Moon, the Moon crosses the line to the Sun.",
  "Its shadow can reach Earth.",
  "The Moon's orbit is tilted, so most new moons do not bring an eclipse.",
  "Every new Moon produces a solar eclipse.",
  "An observer is inside the darkest part of the Moon's shadow.",
  "The whole bright disc of the Sun is hidden.",
  "Another observer is in the lighter outer shadow.",
  "Only part of the bright disc is hidden.",
  "A total or partial eclipse depends on where the observer is in the shadow.",
  "Everyone on Earth sees the same eclipse.",
  "Part of the full Moon enters Earth's dark central shadow.",
  "We see a partial lunar eclipse.",
  "The whole Moon enters that central shadow.",
  "We see a total lunar eclipse.",
  "The amount of the Moon inside Earth's dark shadow determines which eclipse we see.",
  "A lunar eclipse happens when the Sun passes between Earth and the Moon.",
  "The full Moon passes above Earth's shadow.",
  "It stays fully lit on the side we see.",
  "The full Moon passes through Earth's shadow.",
  "Its visible surface darkens.",
  "Ordinary phases come from our viewing angle. An eclipse needs a shadow to fall on another body.",
  "Earth's shadow causes every crescent Moon."
];
  const files=[
  "space-1-86b174d620.mp3",
  "space-2-755a334bef.mp3",
  "space-3-708c8b417e.mp3",
  "space-4-91430df1ee.mp3",
  "space-5-b3b1d22e7a.mp3",
  "space-6-800dca5b9d.mp3",
  "space-7-ba2ae0c599.mp3",
  "space-8-f2eba74c82.mp3"
];
  const tracks=[[0, 46, 2423], [0, 2559, 1434], [0, 4082, 2715], [0, 6887, 1194], [0, 8171, 2848], [0, 11109, 2371], [0, 13570, 2384], [0, 16043, 1355], [0, 17488, 2219], [0, 19797, 1260], [0, 21147, 3146], [0, 24383, 2760], [0, 27233, 1558], [0, 28881, 2395], [0, 31366, 1882], [0, 33338, 2067], [0, 35495, 2394], [0, 37979, 3435], [0, 41504, 2196], [0, 43790, 1791], [0, 45671, 2463], [0, 48224, 1876], [0, 50190, 3152], [1, 46, 3028], [1, 3164, 2075], [1, 5329, 1995], [1, 7414, 2315], [1, 9819, 1560], [1, 11468, 3328], [1, 14886, 2247], [2, 46, 2066], [2, 2202, 1755], [2, 4047, 3020], [2, 7157, 1755], [2, 9002, 4359], [2, 13451, 2461], [2, 16002, 2263], [2, 18356, 2346], [2, 20792, 1889], [2, 22770, 1358], [2, 24218, 3494], [2, 27802, 2864], [2, 30756, 3047], [2, 33894, 1320], [2, 35303, 2306], [2, 37699, 1195], [2, 38984, 3521], [2, 42596, 3488], [2, 46173, 2447], [2, 48711, 2875], [2, 51676, 2370], [3, 46, 2348], [3, 2484, 3755], [3, 6329, 2221], [3, 8640, 3961], [3, 12691, 1632], [3, 14414, 3545], [3, 18048, 1511], [3, 19649, 3872], [3, 23612, 2736], [4, 46, 2715], [4, 2851, 2461], [4, 5402, 2281], [4, 7772, 3478], [4, 11340, 3039], [4, 14469, 3192], [4, 17751, 2211], [4, 20052, 1583], [4, 21725, 1878], [4, 23692, 2795], [4, 26577, 4395], [4, 31062, 2635], [4, 33787, 2254], [4, 36132, 2958], [4, 39179, 1571], [4, 40840, 3400], [4, 44331, 4210], [4, 48630, 2806], [4, 51527, 2078], [5, 46, 2001], [5, 2137, 2209], [5, 4436, 2785], [5, 7311, 3131], [5, 10532, 3021], [5, 13643, 3195], [5, 16928, 1638], [5, 18657, 2315], [5, 21062, 1622], [5, 22774, 3414], [5, 26277, 2365], [6, 46, 3352], [6, 3488, 3073], [6, 6651, 3396], [6, 10137, 3408], [6, 13635, 3755], [6, 17480, 2395], [6, 19965, 3637], [6, 23692, 1697], [6, 25479, 2977], [6, 28546, 1535], [6, 30170, 3939], [6, 34200, 2715], [6, 37004, 3915], [6, 41010, 2071], [6, 43170, 2817], [6, 46077, 2037], [6, 48204, 3449], [7, 46, 2395], [7, 2531, 3108], [7, 5729, 2795], [7, 8614, 2385], [7, 11089, 2789], [7, 13968, 4228], [7, 18286, 4056], [7, 22432, 2542], [7, 25063, 2943], [7, 28096, 2261], [7, 30448, 2155], [7, 32693, 5828], [7, 38610, 2787]];
  const offset=bank.lines.length,base=bank.files.length;
  for(const [year,topic] of Object.entries(topics)){
    bank.years[year].push(topic.map(([spec,title,id])=>
      [spec,title,...Array.from({length:6},(_,i)=>offset+id+i)]));
  }
  bank.tracks.push(...tracks.map(([k,start,len])=>[base+k,start,len]));
  bank.files.push(...files);
  bank.lines.push(...lines);
})();
