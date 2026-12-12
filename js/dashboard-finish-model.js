// Local presentation only: no background delivery, tracking or persistent reminder data.
export function reminderSummary(rows,now=Date.now()){
 if(!Array.isArray(rows))return null;
 const result={overdue:0,dueSoon:0,scheduled:0,recent:0,closed:0};
 for(const r of rows){
  const submitted=Date.parse(r.submitted_at),due=Date.parse(r.due_at),opens=Date.parse(r.opens_at);
  if(Number.isFinite(submitted)&&submitted<=now){if(submitted>=now-7*86400000)result.recent++;continue;}
  if(r.closed||r.status==='closed'){result.closed++;continue;}
  if(Number.isFinite(opens)&&opens>now){result.scheduled++;continue;}
  if(Number.isFinite(due)&&due<now){result[r.allow_late?'overdue':'closed']++;continue;}
  if(Number.isFinite(due)&&due<=now+7*86400000)result.dueSoon++;
 }
 return result;
}
export function profileChanges(role,name,year){
 if(!['student','teacher','parent'].includes(role))throw Error('Account role unavailable.');
 const cleaned=String(name??'').trim().replace(/\s+/g,' ');
 if(!cleaned||cleaned.length>80||/[\x00-\x1f\x7f]/.test(cleaned))throw Error('Enter a name of 1 to 80 characters.');
 if(role==='student'&&!['K','1','2','3','4','5','6'].includes(year))throw Error('Choose a valid school year.');
 return {full_name:cleaned,...(role==='student'?{year_level:year}:{})};
}
