// Topic-specific choices avoid duplicating the independent check at seed 37.
// The four cohorts use different examples, including where they share a rule.
const focus={
  n3:{placevalue:'compare3',division:'share3',time:'tell3',mass:'massAdd3',wordproblems:'trip3'},
  n5:{numeration:'swap',rounding:'estimate',evenodd:'odd',patterns:'grow',mental:'subtract',
    remainders:'remainder',operations:'order',comparison:'compare',fractionoperations:'sum',
    algebra:'solve',perimeterarea:'area',angles:'classify',missingangles:'triangle',
    probability:'chance',scale:'mapback',mean:'median',wordproblems:'budget'},
  oc:{wordproblems:'hireOC',bars:'moveOC',intervals:'loopOC',combinations:'excludeOC',
    placevalue:'swap',rounding:'low',evenodd:'odd',factors:'lcm',multiplication:'productOC',
    division:'divideOC',remainders:'pack',patterns:'grow',equations:'solve',fractions:'compare',
    fractionoperations:'diff',portions:'remain',decimals:'decsub',ratio:'gap',money:'costOC',
    time:'clock',capacity:'pourOC',measurement:'mass',rate:'travel',geometry:'edges',angles:'around',
    coordinates:'reflect',perimeter:'borderOC',area:'costAreaOC',volume:'section',data:'charts',
    mean:'missing',probability:'without',venn:'overlap'},
  sel:{sel_estimation:'low',sel_multiplication:'order',sel_factors:'lcm',sel_fraction_sense:'compare',
    sel_fraction_addsub:'diff',sel_fraction_multdiv:'divide',sel_decimals:'dectimes',sel_prob_stats:'twice',
    sel_perimeter_area:'cut',sel_volume3d:'surface',sel_measure_time:'mass',sel_coords_scale:'mapback',
    sel_integers:'int',sel_ratio_percent:'gap',sel_problem_solving:'recover',sel_exponents_order:'power',
    sel_logic_venn:'union',sel_solid_views:'paint',sel_unit_fractions:'unitback',sel_fractions_decimals:'convert',
    sel_percent_patterns:'repeat',number:'add',fractions:'improper',decimals:'decimal',percentage:'reverse',
    ratio:'share',powers:'root',algebra:'both',volume:'tank',wordproblems:'balance',rounding:'estimate',
    evenodd:'odd',fractiondecimal:'decfrac',money:'discount',probability:'chance',angles:'triangle',
    measurement:'length',elapsed:'time',graphs:'table',operations:'divideint',integers:'negative',
    ratiopercent:'percent',sel_multistep:'average',sel_fraction:'remain',sel_data:'missing',
    sel_probability:'twice',sel_algebra:'solve',sel_patterns:'grow',sel_spatial:'rotate'}
};

const seeds={
  n3:{addition:10,multiplication:10,fractions:12,angles:5,volume:23},
  n5:{placevalue:11,rounding:13,multiplication:11,division:12,remainders:13,decimals:17,fractiondecimal:13,percentage:14,measurement:11,capacity:12,geometry:13,angles:18,missingangles:11,coordinates:12,symmetry:13},
  oc:{conversion:22,time:17,scale:17,perimeter:18},
  sel:{sel_fraction_sense:29,fractiondecimal:28,sel_spatial:29}
};

export function prediction(models,course,topic){
  const methods=models.courses[topic].split(' ');
  const method=focus[course][topic]||methods[0];
  const base={n3:4,n5:10,oc:16,sel:23}[course];
  const seed=seeds[course][topic]??base+Object.keys(models.courses).indexOf(topic)%8;
  const q=models.question(topic,method,seed);
  // These tasks normally present choices. Ask for a direct response here.
  if(method==='likely3')q.text=q.text.replace('Which statement is true?','Which colour is more likely, or are they equally likely?');
  return q;
}

// An extra thinking question for models whose voice cue is a strategy hint.
export const coach={
  compare3:'Which place will help you decide first?',
  part:'What does one small piece stand for?',
  ruler3:'Does the pencil start at zero?',
  jug3:'How much does the water rise between two marks?',
  turn3:'Would the turn open wider than a square corner?',
  readPoint:'Which way should you move first from zero?',
  border3:'If you know one side, how many equal lengths can you count?',
  tile3:'Can you count a whole row in one go?',
  layer3:'Would counting only the top layer miss any cubes?',
  graph:'What would one extra square mean?',
  likely3:'Does a colour need to be certain to be more likely?',
  digit:'Which digit belongs in the place you need?',
  swap:'Which digit will change the value most when it moves?',
  odd:'Where would the average sit among three equally spaced numbers?',
  hundredths:'How many hundredths hide in the tenths place?',
  scaleup:'What must stay the same when the number of beads changes?',
  simpleRule:'Which operation happens to the input first?',
  litres:'Which unit lets you combine both amounts?',
  clock:'Does the clock keep running while the bus is stopped?',
  speed:'How far would the train travel in one hour at its average speed?',
  mapback:'Should a longer real path look longer or shorter on this map?',
  median:'Could putting the scores in order change which score is in the middle?',
  chance:'What would be a fair way to count all possible outcomes?',
  moveOC:'If you move one bead, how much smaller does the gap become?',
  loopOC:'Where does the last gap finish on a circle?',
  excludeOC:'How many choices would you have if every combination were allowed?',
  patternOC:'What happens when the position is an exact multiple of the block length?',
  remain:'Which total does the second fraction refer to?',
  gap:'How many equal parts make up the difference?',
  dayOC:'Would a whole week change the day of the week?',
  mass:'Which part of the mass cannot go into the bags?',
  pourOC:'Can the water left over fill another cup?',
  edges:'Are any sides shared between these separate tiles?',
  costAreaOC:'Do you pay for the distance around the floor or the space inside?',
  section:'Which dimensions stay the same in a slice parallel to the base?',
  charts:'Could a lead on one day disappear when you combine the two days?',
  without:'Which two counts change when a blue counter is removed?',
  overlap:'Who would be counted twice if you simply added both teams?',
  twice:'After a blue draw, is the next blue more likely or less likely?',
  recover:'What would one equal share be worth?',
  binary:'Which places contribute nothing to the value?',
  union:'How can you count each student just once?',
  mid:'Will the midpoint need a smaller unit than the two endpoints?',
  paint:'How many faces are painted on a corner cube?',
  between:'Should either endpoint be included?',
  unitback:'How many identical shares make up the full harvest?',
  improper:'How many complete wholes can you make?',
  share:'Which share should be larger?',
  root:'Which two equal lengths give the area?',
  tank:'Would the answer for a full tank be too large or too small?',
  balance:'What could you remove to make the boxes equal?',
  decfrac:'Which power of ten could be the first denominator?',
  time:'Does every minute between the two times count as teaching?',
  table:'Which price belongs to each quantity?',
  profit:'Which amount should represent the original 100%?',
  calendar:'How many meetings would there be if there were just one gap?'
};
