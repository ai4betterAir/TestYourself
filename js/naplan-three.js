// A Year 3 menu and question set. The Year 5 and Selective banks supply
// reusable diagrams, worked cards and voice cues for individual skills.
import {catalogue as buildCatalogue,searchLesson} from './reasoning-topics.js?v=2';
import {prepare as sharedSkills} from './naplan-five.js?v=1';
import {bank,strategies,introductions} from './naplan-three-content.js';
import {rules} from './explore-content.js';
import {make,illustration,interactive} from './naplan-three-models.js';
export {searchLesson};
export const year=3;

const syllabus=[
  ['Whole numbers',[
    ['placevalue','Place Value & Ordering','123','numeration','digit compare3','whole numbers compare digits hundreds thousands'],
    ['rounding','Rounding & Estimation','≈','rounding','round estimate','nearest ten hundred estimate'],
    ['patterns','Number Patterns','line','rise','jump3 gap3','skip counting sequences missing terms']
  ]],
  ['Calculations',[
    ['addition','Addition','+','npAdd','plusCols add3','sum add regroup carry'],
    ['subtraction','Subtraction','−','sub','minusCols sub3','take away difference subtract exchange'],
    ['multiplication','Multiplication','×','times3','rows3 times','arrays times tables equal groups'],
    ['division','Division & Remainders','÷','npDivide','share3 remainder','sharing equal groups divide'],
    ['equations','Missing Numbers','□','equations','missing3 start3','equations inverse operations unknown']
  ]],
  ['Fractions',[
    ['fractions','Equal Parts & Fractions','pie','fractions','part equiv','fractions equivalent halves quarters eighths'],
    ['portions','Fractions of Sets','½','npShare','unit of','unit fractions sharing quantities collections']
  ]],
  ['Everyday measures',[
    ['money','Money & Change','$','money','coins3 money','coins shopping prices dollars cents'],
    ['time','Clocks & Elapsed Time','time','elapsed','tell3 finish3','minutes hours duration time'],
    ['measurement','Length','cm','measurement','ruler3 length','measurement centimetres metres ruler'],
    ['mass','Mass','kg','mass3','grams3 massAdd3','measurement weight kilograms grams'],
    ['capacity','Capacity','mL','npMeasure','jug3 litres','measurement volume jug litres millilitres']
  ]],
  ['Shapes & space',[
    ['geometry','Shapes & Polygons','triangle','npShape','polygon edges','geometry sides corners vertices triangles'],
    ['angles','Angles & Turns','angle','npAngles','turn3 classify','geometry square corner right angles'],
    ['coordinates','Grid Maps & Movement','grid','coordinates','readPoint slide','geometry coordinates position directions slides'],
    ['perimeter','Perimeter','□','per','border3 perimeter','measurement boundary distance around fence'],
    ['area','Area','grid','mat','tile3 area','measurement unit squares tiles rows'],
    ['volume','Volume','cube','volume','layer3 volume','measurement cubes layers solid shapes']
  ]],
  ['Data & chance',[
    ['data','Graphs & Tables','graph','graphs','graph charts','picture graphs data statistics surveys'],
    ['mean','Averages & Fair Shares','x̄','mean','fair3 mean','data statistics mean average'],
    ['probability','Chance','pie','probability','likely3 chance','probability likelihood data outcomes']
  ]],
  ['Problem solving',[
    ['wordproblems','Word Problems','book','wordproblems','story3 trip3','multi step reasoning vans real life']
  ]]
];
export const sections=syllabus.map(([name,rows])=>[name,rows.map(([id,title,symbol,,,keywords])=>[title,symbol,{[id]:''},keywords])]);
export const plans=Object.fromEntries(syllabus.flatMap(([,rows])=>rows.map(([id,,,lesson,skills])=>[id,[lesson,skills]])));
const aliases={
  number:'placevalue',placevalue:'placevalue',addsubconcepts:'equations',fractionconcepts:'fractions',
  perimeterarea:'perimeter',graphs:'data',elapsed:'time',chance:'probability'
};
export function resolveTopic(params){
  const key=params.get('topic');
  if(!key)return ['test','mock','practice'].includes(params.get('view'))?'mixed':'placevalue';
  const id=key.replace(/^(y3|y4adv)::/,'');
  return Object.hasOwn(aliases,id)?aliases[id]:id;
}
export function catalogue(entries){
  return buildCatalogue(entries.map(({id,name})=>[aliases[id]||id,'',name.replace(/^\d+\.\s*/,'')]),sections);
}
function shuffle(list){
  const out=list.slice();
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [out[j],out[i]]=[out[i],out[j]];
  }
  return out;
}
function mixedTopics(){
  const groups=shuffle(sections.map(([,rows])=>shuffle(rows)));
  return Array.from({length:20},()=>{
    const group=groups.shift(),id=Object.keys(group.pop()[2])[0];
    if(group.length)groups.push(group);
    return id;
  });
}
// Express the same rules in the words used when working with the figures.
const simpleRules={
  round:['Halfway = (lower + upper) ÷ 2','If the number is halfway between the two marks, round up.'],
  estimate:['Estimate = sum of rounded numbers','First round each number. Then add the rounded numbers.'],
  plusCols:['Sum = start + tens + ones','Split the number you add into tens and ones.'],
  minusCols:['Left = start − tens − ones','Split the number you take away into tens and ones.'],
  times:['Rows × 12 = rows × 10 + rows × 2','Split a row of 12 into 10 and 2. Multiply each part by the number of rows.'],
  equiv:['{1;2} = {2;4} = {4;8}','Multiply both numbers by the same whole number greater than zero.'],
  unit:['One share = total ÷ groups','Split the whole into equal groups. For one quarter, make four equal groups.'],
  of:['Amount = one share × shares chosen','Divide by the bottom number, then multiply by the top number.'],
  money:['Change = paid − total cost','Multiply the price of one item by how many you buy to find the total cost.'],
  perimeter:['P = 2 × (length + width)','Add the length and width. Double the result to count the other two sides.'],
  area:['Area = length × width','Count the squares along one row and multiply by the number of rows.'],
  volume:['Volume = length × width × height','Count the cubes in one layer and multiply by the number of layers.'],
  chance:['Chance = {matching counters;all counters}','Use this rule when each counter is equally likely to be picked.']
};
export function prepare(base,recordings){
  const {models:shared,voice}=sharedSkills(base,recordings);
  const common=shared.explore;
  const offset=voice.files.length;
  voice.files.push(...bank);
  for(const [method,card] of Object.entries(strategies)){
    voice.methods[method]=card.cues.map(([text,f,start,len])=>[text,offset+f,start,len]);
  }
  const courses=Object.fromEntries(Object.entries(plans).map(([id,[,methods]])=>[id,methods]));
  const question=(id,method,n)=>make(id,method,n,shuffle)||shared.question(id,method,n);
  function set(topic,mode){
    const learn=mode==='learn',mixed=topic==='mixed',count=learn?10:20;
    const ids=mixed?mixedTopics():Array(count).fill(topic);
    const seen=new Set();
    const items=ids.map((id,i)=>{
      const methods=courses[id].split(' ');
      const method=methods[mixed?Math.floor(Math.random()*2):Math.floor(2*i/count)];
      const position=i%(count/2);
      // Spread each skill over progressively larger quantities, then mix the test.
      const seeds={
        polygon:[0,1,2,3,5],edges:[0,10,19,28,33],turn3:[1,0,4,17,2],classify:[3,14,10,34,8],
        part:[1,9,3,19,21],equiv:[0,1,2,9,26],volume:[1,6,27,49,72],mean:[1,4,8,13,18],
        rows3:[0,3,9,21,42],times:[1,10,20,31,50],share3:[1,9,21,29,42],
        tile3:[0,2,9,19,28],area:[1,11,22,32,51],border3:[0,2,5,9,17],likely3:[1,9,14,20,57],
        grams3:[0,1,3,5,9],tell3:[0,1,2,3,20],finish3:[0,5,2,32,57]
      };
      const first=learn?(seeds[method]?.[position]??[0,7,18,34,57][position]):
        mode==='mock'?Math.floor(Math.random()*90):position*8+Math.floor(Math.random()*8);
      for(let k=0;k<90;k++){
        const q=question(id,method,(first+k)%90);
        const key=q.text+JSON.stringify(q.diagram);
        if(seen.has(key))continue;
        seen.add(key);
        return q;
      }
      throw new Error('No unused questions for '+method);
    });
    return mode==='mock'?shuffle(items):items;
  }
  const explore={plans,bank,introductions,strategies,
    interactive:(type,i)=>interactive(type,i)||common.interactive(type,i)};
  // Keep shared clip indices independent of the number of Year 3 recordings.
  const shift=([f,start,len])=>[f+bank.length,start,len];
  explore.bank=bank.concat(common.bank);
  explore.introductions={...introductions};
  for(const [id,intro] of Object.entries(common.introductions)){
    explore.introductions[id]={...intro,tracks:intro.tracks.map(shift)};
  }
  explore.strategies={...strategies};
  for(const [key,card] of Object.entries(common.strategies)){
    explore.strategies[key]={...card,example:[card.example[0],...shift(card.example.slice(1))]};
  }
  for(const [key,[formula,why]] of Object.entries(simpleRules)){
    explore.strategies[key]={...(explore.strategies[key]||rules[key]),formula,why};
  }
  return {voice,models:{courses,set,question,explore,
    illustration:(q,worked)=>illustration(q,worked)||shared.illustration(q,worked)}};
}
