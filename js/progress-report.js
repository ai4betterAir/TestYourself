// Summarise already authorised records only; no network or storage.
export function summarizeReport(records,days,now){
 const cutoff=days===0?-Infinity:now-days*86400000;
 const unique=new Map();
 for(const r of records||[]){
  const t=Date.parse(r.submitted_at);
  if(!r.student_id||!r.assignment_id||!Number.isFinite(t)||t>now||t<cutoff)continue;
  const key=JSON.stringify([r.student_id,r.assignment_id]);
  if(!unique.has(key)||t>Date.parse(unique.get(key).submitted_at))unique.set(key,r);
 }
 const rows=[...unique.values()];
 const scored=rows.filter(r=>r.score!=null&&r.max_score!=null&&Number.isFinite(Number(r.score))&&Number.isFinite(Number(r.max_score))&&Number(r.max_score)>0&&Number(r.score)>=0&&Number(r.score)<=Number(r.max_score));
 const marks=scored.reduce((s,r)=>s+Number(r.score),0),max=scored.reduce((s,r)=>s+Number(r.max_score),0);
 return {rows,scored,marks,max,accuracy:max?Math.round(100*marks/max):null,learners:new Set(rows.map(r=>r.student_id)).size};
}
