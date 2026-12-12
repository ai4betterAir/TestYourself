// Pure presentation analytics over already authorised assignment records.
export function scoreValid(r){
 const numeric=v=>(typeof v==='number'||(typeof v==='string'&&v.trim()!==''))&&Number.isFinite(Number(v));
 return numeric(r.score)&&numeric(r.max_score)&&Number(r.max_score)>0&&Number(r.score)>=0&&Number(r.score)<=Number(r.max_score);
}
export function subjectName(value){
 const key=String(value||'').trim().toLowerCase();
 return ({maths:'Maths',mathematics:'Maths',math:'Maths',english:'English',science:'Science',vocabulary:'Vocabulary',oc:'OC',selective:'Selective','general knowledge':'General Knowledge','general-knowledge':'General Knowledge'})[key]||String(value||'Learning').trim()||'Learning';
}
export function progressAnalytics(records,days=0,now=Date.now()){
 if(![0,7,30].includes(days)||!Number.isFinite(now))throw Error('Invalid reporting period');
 const cutoff=days?now-days*86400000:-Infinity,unique=new Map();
 for(const r of records||[]){
  const time=Date.parse(r.submitted_at);
  if(!r.student_id||!r.assignment_id||!Number.isFinite(time)||time>now||time<cutoff)continue;
  const key=JSON.stringify([r.student_id,r.assignment_id]);
  if(!unique.has(key)||time>Date.parse(unique.get(key).submitted_at))unique.set(key,{...r,subject:subjectName(r.subject)});
 }
 const rows=[...unique.values()].sort((a,b)=>Date.parse(b.submitted_at)-Date.parse(a.submitted_at));
 const scored=rows.filter(scoreValid);
 const aggregate=list=>{const valid=list.filter(scoreValid),marks=valid.reduce((a,r)=>a+Number(r.score),0),max=valid.reduce((a,r)=>a+Number(r.max_score),0);return {completed:list.length,scored:valid.length,marks,max,accuracy:max?Math.round(100*marks/max):null};};
 const bySubject=new Map(),byDay=new Map();
 const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney',year:'numeric',month:'2-digit',day:'2-digit'});
 for(const r of rows){
  const day=date.format(new Date(r.submitted_at));
  if(!bySubject.has(r.subject))bySubject.set(r.subject,[]);
  if(!byDay.has(day))byDay.set(day,[]);
  bySubject.get(r.subject).push(r);byDay.get(day).push(r);
 }
 return {rows,scoredRows:scored,...aggregate(rows),subjects:[...bySubject].map(([subject,list])=>({subject,...aggregate(list)})).sort((a,b)=>a.subject.localeCompare(b.subject)),days:[...byDay].map(([day,list])=>({day,...aggregate(list)})).reverse(),unscored:rows.length-scored.length};
}
export function recommendations(records,now=Date.now()){
 const {scoredRows:scored}=progressAnalytics(records,0,now);
 return ['Maths','English','Science'].map(subject=>{
  const recent=scored.filter(r=>r.subject===subject).slice(0,5),max=recent.reduce((a,r)=>a+Number(r.max_score),0);
  const accuracy=max?recent.reduce((a,r)=>a+Number(r.score),0)/max*100:null;
  const enough=recent.length>=3&&max>=20;
  const priority=enough?(accuracy<70?0:accuracy<85?1:3):2;
  return {subject,count:recent.length,priority,message:!enough?'Explore this subject; more results are needed for a personalised suggestion.':accuracy<70?'Review examples and practise familiar skills.':accuracy<85?'Consolidate your skills with more practice.':'Try a new topic or a suitable challenge.'};
 }).sort((a,b)=>a.priority-b.priority);
}
