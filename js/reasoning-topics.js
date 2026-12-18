// Selective Maths only. The IDs remain the keys for URLs, recordings, saved
// questions and question banks. Each lesson belongs to exactly one menu row.
export const sections=[
  ['Whole numbers',[
    ['Place Value','123',{numeration:'Reading digits',sel_number:'Moving digits'},'numeration digit swaps'],
    ['Rounding & Estimation','≈',{rounding:'Rounding',sel_estimation:'Estimating sums'},'nearest add subtract'],
    ['Odd & Even Numbers','2n',{evenodd:''},'parity'],
    ['Factors, Primes & Multiples','grid',{factors:'Factors & multiples',sel_factors:'Prime factors'},'GCF HCF LCM composite'],
    ['Integers','−3',{integers:'Temperature changes',sel_integers:'Negative numbers'},'number line signed'],
    ['Binary & Decimal Numbers','01',{sel_number_enrichment:''},'number systems']
  ]],
  ['Calculations',[
    ['Number Operations','plus',{number:'Four operations',operations:'Mental strategies'},'computation addition subtraction multiplication division'],
    ['Multiplication','×',{sel_multiplication:''},'products times tables'],
    ['Division & Remainders','÷',{sel_division:''},'sharing groups'],
    ['Powers & Roots','√',{powers:'Squares & cubes',sel_exponents_order:'Order of operations'},'exponents indices BODMAS BIDMAS']
  ]],
  ['Fractions & decimals',[
    ['Fractions','pie',{fractions:'Overview',sel_fraction_sense:'Comparing fractions'},'equivalent simplifying mixed improper'],
    ['Unit Fractions','½',{sel_unit_fractions:''},'one part'],
    ['Adding & Subtracting Fractions','plus',{sel_fraction_addsub:''},'addition subtraction common denominator'],
    ['Multiplying & Dividing Fractions','×',{sel_fraction_multdiv:''},'multiplication division fraction of a quantity'],
    ['Fractions on a Number Line','line',{sel_rational_numbers:'Rational numbers',sel_density_fractions:'Between fractions'},'density midpoint'],
    ['Decimals','0.1',{decimals:'Decimal operations',sel_decimals:'Tenths & hundredths'},'decimal reasoning'],
    ['Fractions & Decimals','¾',{fractiondecimal:'Equivalent values',sel_fractions_decimals:'Converting fractions'},'fractions to decimals conversion']
  ]],
  ['Ratios, percentages & money',[
    ['Ratios','ratio',{ratio:'Scaling a ratio',sel_fraction:'Sharing in a ratio'},'fractions proportions'],
    ['Percentages','%',{percentage:'Finding percentages',sel_percent:'Discounts & profit'},'percent original price'],
    ['Ratio & Proportion','ratio',{ratiopercent:'Ratios as percentages',sel_ratio_percent:'Proportional changes'},'percent recipes'],
    ['Percentage Changes','%',{sel_percent_patterns:''},'percent patterns repeated discounts'],
    ['Money & Change','$',{money:''},'cost price budget dollars cents']
  ]],
  ['Patterns & algebra',[
    ['Number Patterns','line',{patterns:'Growing patterns',sel_patterns:'Sequences'},'next term rules'],
    ['Equations','x',{algebra:'Balancing both sides',equations:'Working backwards'},'algebra unknown inverse operations'],
    ['Algebraic Rules','x²',{sel_algebra:''},'patterns equations sequences']
  ]],
  ['Geometry',[
    ['Angles','angle',{angles:'Straight lines & triangles',geometry:'Turns around a point'},'degrees right angle missing angles'],
    ['Perimeter & Area','triangle',{perimeterarea:'Measuring a floor',sel_perimeter_area:'Edges & cut-outs'},'rectangle square triangle circle radius carpet composite shapes'],
    ['Volume & Surface Area','cube',{volume:'Cubes & capacity',sel_volume3d:'Faces & sections'},'3D measurement cuboid prisms'],
    ['3D Views & Cross-Sections','cube',{sel_solid_views:''},'solids slices'],
    ['Coordinates & Transformations','grid',{coordinates:'Plotting points',symmetry:'Reflections & rotations'},'symmetry mirror movement'],
    ['Spatial Reasoning','explore',{sel_spatial:''},'rotations 3D views'],
    ['Mixed Shape Problems','triangle',{sel_geometry:''},'angles perimeter area composite shapes']
  ]],
  ['Measurement & time',[
    ['Units & Conversions','cm',{measurement:'Length & mass',sel_measure:'Volume & capacity',sel_measure_time:'Mixed units & time'},'measurement litres metres grams'],
    ['Time & Timetables','time',{elapsed:'Elapsed time',sel_time:'Repeating events'},'duration clock calendar schedules'],
    ['Speed, Distance & Time','time',{rate:'Constant speed',sel_rate:'Average speed'},'rate travel average speed'],
    ['Maps & Scale','explore',{scale:'Map distances',sel_coords_scale:'Map coordinates'},'scale drawing']
  ]],
  ['Data & probability',[
    ['Graphs & Tables','graph',{graphs:'Reading graphs',sel_data:'Totals & averages',sel_comparative_graphs:'Comparing graphs'},'data displays charts'],
    ['Mean & Missing Values','x̄',{mean:''},'average statistics'],
    ['Probability','pie',{probability:'Finding a probability',sel_probability:'Successive draws'},'chance without replacement'],
    ['Data & Chance','graph',{data:'Spinner results',sel_prob_stats:'Estimating chance'},'data statistics frequency outcomes']
  ]],
  ['Problem solving',[
    ['Venn Diagrams','∩',{sel_logic_venn:''},'logic sets overlap'],
    ['Multi-Step Word Problems','book',{wordproblems:'Grouping',sel_multistep:'Costs',sel_problem_solving:'Quantities left over'},'challenging multi step reasoning']
  ]]
];

// Match the words students use as well as old book titles. Keep a direct
// match on a specific lesson more useful than a match on its section.
const normalise=s=>s.toLowerCase().replace(/\b(and|the|of|in|a|to)\b/g,' ')
  .replace(/[^a-z0-9]+/g,' ').trim();
export function catalogue(entries,groupsToUse=sections){
  const old=new Map(entries.map(([id,,name])=>[id,name]));
  old.set('sel_patterns','Patterns & Sequences');
  old.set('sel_probability','Probability problems');
  const index=new Map();
  const groups=groupsToUse.map(([name,rows])=>({
    name,rows:rows.map(([title,symbol,focus,keywords])=>{
      const lessons=Object.entries(focus).map(([id,label])=>({
        id,label,alias:normalise(old.get(id)||''),terms:normalise([label,old.get(id)].join(' '))
      }));
      const row={title,symbol,lessons,section:normalise(name),terms:normalise(title+' '+keywords)};
      for(const lesson of lessons)index.set(lesson.id,{row,...lesson});
      return row;
    })
  }));
  return {index,groups};
}
export function searchLesson(row,input,current){
  const query=normalise(input);
  const active=row.lessons.find(l=>l.id===current);
  if(!query)return active||row.lessons[0];
  if(row.section.startsWith(query)&&!row.section.includes(' '))return active||row.lessons[0];
  if(row.section===query)return active||row.lessons[0];
  const words=query.split(' ');
  const matches=text=>words.every(word=>(' '+text).includes(' '+word));
  const exact=row.lessons.find(l=>normalise(l.label)===query||l.alias===query);
  return exact||row.lessons.find(l=>matches(l.terms))||
    (matches(row.terms)?active||row.lessons[0]:row.lessons.find(l=>matches(row.terms+' '+l.terms)));
}
