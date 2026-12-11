// Formative, session-only recommendations; not a mastery assessment.
export function practiceRecommendations(session){
 const s=session?.state;
 if(!Array.isArray(s?.questions)||!Array.isArray(s.checked)||!Array.isArray(s.answers)||!s.questions.length||s.checked.length!==s.questions.length||s.answers.length!==s.questions.length||!s.checked.every(v=>v===true))return [];
 const ids=Array.isArray(session.topic_ids)?session.topic_ids:[], labels=Array.isArray(session.topic_labels)?session.topic_labels:[];
 const rows=new Map();
 ids.forEach((id,i)=>{if(typeof id==='string'&&id&&!rows.has(id))rows.set(id,{id,label:typeof labels[i]==='string'&&labels[i].trim()?labels[i]:id,total:0,correct:0});});
 s.questions.forEach((q,i)=>{const row=rows.get(q?.topic);if(!row||!Array.isArray(q.choices)||!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.choices.length||!Number.isInteger(s.answers[i])||s.answers[i]<0||s.answers[i]>=q.choices.length)return;row.total++;if(s.answers[i]===q.answer)row.correct++;});
 return [...rows.values()].filter(r=>r.total>0).map(r=>({...r,action:r.total<3?'more-evidence':r.correct*100<70*r.total?'revise':r.correct*100<90*r.total?'consolidate':'extend'})).sort((a,b)=>a.correct/a.total-b.correct/b.total||b.total-a.total);
}
