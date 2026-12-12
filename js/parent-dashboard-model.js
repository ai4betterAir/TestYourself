// Presentation-only scope for already authorised active children.
export function parentScope(rows,children,selected='all'){
 const ids=new Set((children||[]).map(c=>c.id));
 return (rows||[]).filter(r=>ids.has(r.student_id)&&(selected==='all'||r.student_id===selected));
}
export function parentReportRecords(rows){
 return (rows||[]).filter(r=>r.submitted_at).map(r=>({assignment_id:r.kind+':'+r.id,student_id:r.student_id,subject:r.subject,score:r.score,max_score:r.total,submitted_at:r.submitted_at}));
}
export function sameChildScope(a,b){
 return JSON.stringify([...new Set(a||[])].sort())===JSON.stringify([...new Set(b||[])].sort());
}
