import {supabase} from './supabase-client.js?v=profile-setup-fix';

export function showPlanning(host) {
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  const report=document.createElement('div');report.setAttribute('aria-live','polite');
  host.replaceChildren(report);report.textContent='Loading aggregate account and submission counts…';
  function table(title,columns,rows){
    const t=document.createElement('table'),head=t.createTHead().insertRow(),body=t.createTBody();
    columns.forEach(col=>{const th=node('th',col);th.scope='col';head.append(th);});
    for(const cells of rows){const row=body.insertRow();cells.forEach(value=>row.insertCell().textContent=value);}
    report.append(node('h2',title),t);
  }
  async function count(query){try{const {count,error}=await query;return !error&&Number.isSafeInteger(count)&&count>=0?count:'Unavailable';}catch{return 'Unavailable';}}
  async function load(){
    try{
      const {data,error}=await supabase.rpc('current_role');
      if(error||data!=='admin')throw new Error('Admin role required');
      const roles=['student','parent','teacher'];
      const grades=['K','1','2','3','4','5','6'];
      const accounts=await Promise.all(roles.map(async role=>[role,await count(supabase.from('profiles').select('id',{count:'exact',head:true}).eq('role',role).eq('status','active'))]));
      const years=await Promise.all(grades.map(async year=>[year,await count(supabase.from('profiles').select('id',{count:'exact',head:true}).eq('role','student').eq('status','active').eq('year_level',year))]));
      const now=Date.now();
      const activity=await Promise.all([1,7,28].map(async days=>['Last '+(days===1?'24 hours':days+' days'),await count(supabase.from('submissions').select('id',{count:'exact',head:true}).gte('submitted_at',new Date(now-days*86400000).toISOString()).lte('submitted_at',new Date(now).toISOString()))]));
      const registrations=await Promise.all([1,7,28].map(async days=>['Last '+(days===1?'24 hours':days+' days'),await count(supabase.from('profiles').select('id',{count:'exact',head:true}).in('role',roles).gte('created_at',new Date(now-days*86400000).toISOString()).lte('created_at',new Date(now).toISOString()))]));
      const totalStudents=accounts.find(row=>row[0]==='student')?.[1];
      const yearCounts=years.map(row=>row[1]);
      const knownYears=yearCounts.every(Number.isSafeInteger)?yearCounts.reduce((a,b)=>a+b,0):null;
      const otherYear=Number.isSafeInteger(totalStudents)&&knownYears!==null&&totalStudents>=knownYears?totalStudents-knownYears:'Unavailable';
      years.push(['Other / not specified (reconciled)',otherYear]);
      const again=await supabase.rpc('current_role');
      if(again.error||again.data!=='admin')throw new Error('Admin role required');
      if(!report.isConnected)return;
      report.replaceChildren();
      table('Active registered accounts',['Role','Accounts'],accounts);
      table('Active student accounts by year',['Year','Accounts'],years);
      report.append(node('p','Snapshot requested: '+new Date(now).toLocaleString('en-AU',{timeZone:'Australia/Sydney'})+' (Sydney time). Counts are separate queries and may change during loading; the other-year row is a reconciliation, not a separate count.'));
      table('New non-admin profile records',['Rolling period','New profiles'],registrations);
      table('Recorded assignment submissions',['Rolling period','Submission records'],activity);
      report.append(node('p','New profiles include all account statuses and are not necessarily new active learners. Submission records are not unique students, website visits or all learning activity. Counts use rolling elapsed time, not Sydney calendar days. Missing counts are not zero.'));
      table('Analytics not yet available',['Measure','Status'],[['Public homepage visits','Tracking paused'],['Country of study','Not available in current profile schema'],['Distinct active learners','Not yet implemented'],['Independent practice activity','Cloud practice storage not available in inspected schema'],['Subject popularity','Not yet implemented']]);
      report.append(node('p','Only aggregate counts are requested here. No new visitor tracking is enabled. Keep small-group counts within authorised administration; do not publish them as demographic reports.'));
    }catch{if(report.isConnected)report.textContent='Aggregate planning data is unavailable or administrator access could not be verified.';}
  }
  load();
}
