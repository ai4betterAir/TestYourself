// Read-only presentation scope, never a substitute for server-side RLS.
export function teacherGroups(groups,owner,selected='all'){
 return (groups||[]).filter(g=>g.teacher_id===owner&&!g.archived_at&&(selected==='all'||g.id===selected));
}
export function teacherScope(rows,groups,owner,group='all',learner='all'){
 const ids=new Set(teacherGroups(groups,owner,group).map(g=>g.id));
 return (rows||[]).filter(r=>r.teacher_id===owner&&ids.has(r.class_id)&&(learner==='all'||r.student_id===learner));
}
export function groupLearners(members,groups,owner,group='all'){
 const ids=new Set(teacherGroups(groups,owner,group).map(g=>g.id));
 return [...new Set((members||[]).filter(m=>ids.has(m.class_id)).map(m=>m.student_id))];
}
export function teacherScopeSignature(groups,members,owner){
 const ids=teacherGroups(groups,owner).map(g=>g.id).sort();
 const allowed=new Set(ids);
 return JSON.stringify([ids,(members||[]).filter(m=>allowed.has(m.class_id)).map(m=>JSON.stringify([m.class_id,m.student_id])).sort()]);
}
