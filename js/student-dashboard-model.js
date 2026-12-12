// Student dashboard presentation helpers. No network, storage, or account privileges.
const validTime=value=>value!=null&&Number.isFinite(Date.parse(value));
export function studentWorkState(row,now=Date.now()){
 if(row.submitted_at)return 'completed';
 if(row.closed||row.status==='closed')return 'closed';
 if(validTime(row.opens_at)&&Date.parse(row.opens_at)>now)return 'scheduled';
 if(validTime(row.due_at)&&Date.parse(row.due_at)<now)return row.allow_late?'overdue':'closed';
 return 'waiting';
}
export function studentWorkSummary(rows,now=Date.now()){
 const completed=rows.filter(r=>studentWorkState(r,now)==='completed');
 const scored=completed.filter(r=>r.score!=null&&r.total!=null&&Number.isFinite(Number(r.score))&&Number.isFinite(Number(r.total))&&Number(r.total)>0&&Number(r.score)>=0&&Number(r.score)<=Number(r.total));
 const marks=scored.reduce((n,r)=>n+Number(r.score),0),total=scored.reduce((n,r)=>n+Number(r.total),0);
 const actionable=rows.filter(r=>['waiting','overdue'].includes(studentWorkState(r,now)));
 return {completed,scored,marks,total,accuracy:total?Math.round(marks/total*100):null,actionable,overdue:actionable.filter(r=>studentWorkState(r,now)==='overdue').length,scheduled:rows.filter(r=>studentWorkState(r,now)==='scheduled').length,closed:rows.filter(r=>studentWorkState(r,now)==='closed').length};
}
export function studentAssignmentHref(resource,id,base){
 try{
   if(typeof resource!=='string'||!resource||!id)return null;
   const url=new URL(resource,base),origin=new URL(base).origin;
   if(url.origin!==origin||url.username||url.password||!url.pathname.endsWith('.html'))return null;
   for(const key of ['demo','preview','homework-preview','next','redirect'])url.searchParams.delete(key);
   url.searchParams.set('assignment',String(id));
   return url.pathname+url.search;
 }catch{return null;}
}
export function studentRows(response,label){
 if(response?.error||!Array.isArray(response?.data))throw new Error(label+' could not load. Refresh your dashboard or sign in again.');
 return response.data;
}
