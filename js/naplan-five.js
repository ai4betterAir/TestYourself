// Year 5 Numeracy has its own skill map. Old year-bank identifiers are
// accepted as deep links, but no longer appear as duplicate menu rows.
import {catalogue as buildCatalogue, searchLesson} from './reasoning-topics.js?v=2';
import {bank, introductions, strategies} from './naplan-five-content.js';
import {questionFor, illustration, interactive} from './naplan-five-models.js';

export {searchLesson};
export const sections=[
  ['Whole numbers',[
    ['Place Value','123',{placevalue:'Reading digits',numeration:'Changing places'},'numeration ordering whole numbers'],
    ['Rounding & Estimation','≈',{rounding:''},'nearest estimate'],
    ['Odd & Even Numbers','2n',{evenodd:''},'pairs parity'],
    ['Factors & Multiples','grid',{factors:''},'prime GCF HCF LCM'],
    ['Squares, Cubes & Roots','√',{powers:''},'powers exponents']
  ]],
  ['Calculations',[
    ['Addition & Subtraction','plus',{addition:'Tens & ones',mental:'Mental strategies'},'add subtract regroup'],
    ['Multiplication','×',{multiplication:''},'times product arrays'],
    ['Division','÷',{division:'Equal groups',remainders:'Remainders'},'sharing packs divide'],
    ['Mixed Operations','plus',{operations:''},'number operations computation arithmetic brackets']
  ]],
  ['Fractions & decimals',[
    ['Fractions','pie',{fractions:'Equal parts',comparison:'Comparing fractions'},'simplest form equivalent ordering'],
    ['Calculating with Fractions','½',{fractionoperations:'Add & subtract',portions:'Fractions of quantities'},'fraction operations addition subtraction'],
    ['Decimals','0.1',{decimals:'Tenths & hundredths',decimalmath:'Decimal calculations'},'decimal place value computation multiply'],
    ['Fractions to Decimals','¾',{fractiondecimal:''},'conversion equivalent values'],
    ['Percentages','%',{percentage:''},'percent discounts'],
    ['Ratios','ratio',{ratio:''},'sharing proportion']
  ]],
  ['Patterns & algebra',[
    ['Number Patterns','line',{patterns:''},'sequences missing terms'],
    ['Rules & Equations','x',{equations:'Input & output',algebra:'Missing numbers'},'variables functions inverse operations']
  ]],
  ['Measurement',[
    ['Metric Units','cm',{measurement:'Length & mass',capacity:'Capacity'},'conversion metres grams litres millilitres'],
    ['Time & Duration','time',{elapsed:''},'elapsed time clock minutes calendar'],
    ['Perimeter & Area','grid',{perimeterarea:''},'rectangle square triangle circle missing area composite'],
    ['Volume','cube',{volume:''},'rectangular prism layers unit cubes'],
    ['Speed & Distance','time',{rate:''},'rates travel time']
  ]],
  ['Geometry',[
    ['Shapes & Polygons','triangle',{geometry:''},'sides corners vertices shape properties'],
    ['Angles','angle',{angles:'Types of angles',missingangles:'Missing angles'},'degrees straight lines triangles turns'],
    ['Coordinates','grid',{coordinates:''},'plotting points grid'],
    ['Symmetry & Transformations','explore',{symmetry:''},'slide translation reflection flip mirror'],
    ['Maps & Scale','explore',{scale:''},'drawing map distance']
  ]],
  ['Data & probability',[
    ['Graphs & Tables','graph',{graphs:''},'statistics data charts picture graphs'],
    ['Mean & Median','x̄',{mean:''},'averages statistics central value'],
    ['Probability','pie',{probability:''},'chance outcomes']
  ]],
  ['Everyday problems',[
    ['Money & Change','$',{money:''},'shopping costs budget'],
    ['Multi-Step Word Problems','book',{wordproblems:''},'problem solving reasoning sharing']
  ]]
];

// Each lesson pairs a real-world demonstration with its ordered methods.
export const plans={
  placevalue:['numeration','digit round'],numeration:['sel_number','digit swap'],
  rounding:['rounding','round estimate low'],evenodd:['evenodd','even odd'],
  factors:['factors','factor prime lcm'],powers:['powers','square power root'],
  addition:['npAdd','plusCols minusCols'],mental:['npAdd','add subtract estimate'],
  multiplication:['sel_multiplication','times square'],division:['npDivide','divideint quotient'],
  remainders:['npDivide','remainder pack'],operations:['operations','times divideint order'],
  fractions:['fractions','part equiv simplify'],comparison:['sel_fraction_sense','equiv simplify compare'],
  fractionoperations:['sel_fraction_addsub','sum diff'],portions:['npShare','unit of recover'],
  decimals:['npDecimal','hundredths decfrac'],decimalmath:['decimals','decimal decsub dectimes'],
  fractiondecimal:['fractiondecimal','convert decfrac'],percentage:['percentage','percent discount'],
  ratio:['ratio','scaleup share'],patterns:['patterns','pattern grow'],
  equations:['sel_algebra','simpleRule back'],algebra:['algebra','back solve'],
  measurement:['measurement','length mass'],capacity:['npMeasure','litres tank'],
  elapsed:['elapsed','clock time calendar'],perimeterarea:['perimeterarea','area perimeter cut'],
  volume:['volume','volume section'],rate:['rate','speed travel'],
  geometry:['npShape','polygon edges'],angles:['npAngles','classify straight'],
  missingangles:['angles','straight triangle around'],coordinates:['coordinates','readPoint point'],
  symmetry:['symmetry','slide reflect'],scale:['scale','map mapback'],
  graphs:['graphs','graph table charts'],mean:['npMedian','mean median missing'],
  probability:['probability','chance without'],money:['money','money budget'],
  wordproblems:['wordproblems','pack balance budget of']
};

export const aliases={};
for(const [source,map] of Object.entries({
  y4:{placevalue:'placevalue',addsubconcepts:'mental',addition:'addition',multiplication:'multiplication',
    division:'division',division2digit:'division',measurement:'measurement',data:'graphs',
    fractionconcepts:'fractions',fractionoperations:'fractionoperations',geometry:'geometry',
    perimeterarea:'perimeterarea',decimals:'decimals',equations:'equations'},
  y5:{number:'operations',fractions:'portions',decimals:'decimalmath',percentage:'percentage',
    ratio:'ratio',powers:'powers',algebra:'algebra',rate:'rate',volume:'volume',
    geometry:'missingangles',data:'mean',wordproblems:'wordproblems'},
  y5extra:{numeration:'numeration',rounding:'rounding',evenodd:'evenodd',factors:'factors',patterns:'patterns',
    fractions:'comparison',fractiondecimal:'fractiondecimal',decimals:'decimalmath',money:'money',
    mean:'mean',probability:'probability',coordinates:'coordinates',geometry:'geometry',symmetry:'symmetry',
    angles:'angles',perimeterarea:'perimeterarea',volume:'volume',measurement:'capacity',elapsed:'elapsed',
    graphs:'graphs',scale:'scale',rate:'rate',equations:'algebra',operations:'operations',wordproblems:'wordproblems'}
}))for(const [original,id] of Object.entries(map))aliases[source+'::'+original]=id;

export function catalogue(entries){
  return buildCatalogue(entries.map(e=>[aliases[e.source+'::'+e.id],'',e.name.replace(/^\d+\.\s*/,'')]),sections);
}
export function resolveTopic(params){
  const id=params.get('topic');
  if(!id)return ['test','mock','practice'].includes(params.get('view'))?'mixed':'placevalue';
  return aliases[id]||id;
}
const shuffled=values=>{
  const copy=values.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
};
export function prepare(base,original){
  const voice={...original,files:original.files.concat(bank),methods:{...original.methods}};
  for(const [method,s] of Object.entries(strategies)){
    voice.methods[method]=s.cues.map(([text,index,start,length])=>[text,index+original.files.length,start,length]);
  }
  const courses=Object.fromEntries(Object.entries(plans).map(([id,[,methods]])=>[id,methods]));
  const question=(id,method,n)=>questionFor(id,method,n,shuffled)||base.question(id,method,n);
  const keys=Object.keys(plans);
  // Use consecutive side counts and include both a right and a straight angle.
  const exampleSeeds={geometry:[0,1,2,3,4,8,17,26,35,44],angles:[1,0,4,17,2,6,9,14,19,24]};
  const set=(topic,mode)=>{
    const mixed=topic==='mixed',learn=mode==='learn',test=mode==='mock';
    // Distribute a mixed test across sections and avoid sampling two focuses
    // of the same topic before another topic gets a turn.
    const buckets=shuffled(sections.map(([,rows])=>shuffled(rows)));
    const used=new Set(),items=[];
    for(let i=0;i<(learn?10:20);i++){
      let id=topic;
      if(mixed){
        const bucket=buckets.shift(),row=bucket.pop();
        if(bucket.length)buckets.push(bucket);
        id=shuffled(Object.keys(row[2]))[0];
      }
      const methods=courses[id].split(' ');
      const method=methods[mixed?Math.floor(Math.random()*methods.length):Math.floor(i*methods.length/(learn?10:20))];
      const example=exampleSeeds[id]?.[i]??(i*(i+1)/2+keys.indexOf(id)%4);
      const first=learn?example:test?Math.floor(Math.random()*80):Math.floor(i/5)*12+Math.floor(Math.random()*18);
      for(let d=0;d<90;d++){
        const q=question(id,method,(first+d)%90);
        const key=q.text+JSON.stringify(q.diagram);
        if(used.has(key))continue;
        used.add(key);items.push(q);break;
      }
      if(items.length!==i+1)throw new Error('Not enough question variations for '+id);
    }
    return test?shuffled(items):items;
  };
  const models={courses,question,set,illustration,
    explore:{bank,introductions,strategies,interactive,plans}};
  return {models,voice};
}
