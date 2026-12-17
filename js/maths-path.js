// Keep published lesson numbers stable. Operations have their own links and banks.
window.mathsPath=(year,topics)=>{
  const index=year==='6'?2:1;
  const ops=['add','subtract','multiply','divide'];
  const titles={add:'Addition',subtract:'Subtraction',multiply:'Multiplication',divide:'Division'};
  const result=[];
  topics.forEach((topic,i)=>{
    if(i===index || (year==='3'&&i===2)){
      for(const op of (year==='3'?(i===1?ops.slice(0,2):ops.slice(2)):ops))result.push({topic:[titles[op],'Explore '+titles[op].toLowerCase()+' with worked examples.'],op,i});
    }else result.push({topic,i});
  });
  return result.map(item=>({...item,href:'early-topic.html?year='+year+'&subject=maths&lesson='+item.i+(item.op?'&op='+item.op:'')}));
};
