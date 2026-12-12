import {supabase} from './supabase-client.js?v=profile-setup-fix';
import {validCount,sumCounts,windowBounds,otherYears} from './admin-planning-model.js';

export async function showPlanning(host,{verify,isCurrent}){
 const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
 const controls=document.createElement('div');controls.className='catalogue-controls';
 const label=node('label','Activity period');const select=document.createElement('select');select.id='planningPeriod';
 for(const [days,text] of [[1,'Last 24 hours'],[7,'Last 7 days'],[28,'Last 28 days']])select.append(new Option(text,String(days)));
 select.value='7';label.append(select);
 const refresh=node('button','Refresh');refresh.type='button';refresh.className='outline';controls.append(label,refresh);
 const report=document.createElement('div');report.id='planningReport';report.setAttribute('aria-live','polite');
 host.replaceChildren(controls,report);
 let version=0;
 const current=v=>isCurrent()&&report.isConnected&&version===v;
 const display=v=>v===null?'Unavailable':String(v);
 function table(title,columns,rows){
  const wrap=document.createElement('div');wrap.className='admin-table-wrap';
  const t=document.createElement('table'),head=t.createTHead().insertRow(),body=t.createTBody();
  columns.forEach(col=>{const th=node('th',col);th.scope='col';head.append(th);});
  for(const cells of rows){const row=body.insertRow();cells.forEach(value=>row.insertCell().textContent=value===null?'Unavailable':String(value));}
  wrap.append(t);report.append(node('h2',title),wrap);
 }
 async function count(query){try{const {count,error}=await query;return error?null:validCount(count);}catch{return null;}}
 const head=table=>supabase.from(table).select('id',{count:'exact',head:true});
 const roles=['student','parent','teacher'],grades=['K','1','2','3','4','5','6'];
 async function load(){
  const v=++version;report.textContent='Loading aggregate counts…';
  try{
   await verify();if(!current(v))return;
   const days=Number(select.value),now=Date.now(),{start,end}=windowBounds(days,now);
   const [accounts,years,groups,registrations,activity,homework]=await Promise.all([
    Promise.all(roles.map(async role=>[role,await count(head('profiles').eq('role',role)),await count(head('profiles').eq('role',role).eq('status','active'))])),
    Promise.all(grades.map(async year=>[year,await count(head('profiles').eq('role','student').eq('status','active').eq('year_level',year))])),
    count(head('classes').is('archived_at',null)),
    count(head('profiles').in('role',roles).gte('created_at',start).lte('created_at',end)),
    count(head('submissions').gte('submitted_at',start).lte('submitted_at',end)),
    count(head('family_homework').gte('submitted_at',start).lte('submitted_at',end))
   ]);
   await verify();if(!current(v))return;
   const students=accounts.find(r=>r[0]==='student')?.[2]??null;
   years.push(['Other / not specified (reconciled)',otherYears(students,years.map(r=>r[1]))]);
   report.replaceChildren();
   const kpis=document.createElement('div');kpis.className='admin-planning-kpis';
   for(const [title,value,detail] of [['Registered accounts',sumCounts(accounts.map(r=>r[1])),'Non-admin profiles, all statuses'],['Active students',students,'Current active student profiles'],['Active learning groups',groups,'Non-archived groups'],['Submitted work',sumCounts([activity,homework]),'Both assignment sources · selected period']]){
    const card=document.createElement('article');card.className='admin-planning-kpi';card.append(node('span',title),node('strong',display(value)),node('small',detail));kpis.append(card);
   }
   report.append(kpis,node('p','Snapshot requested: '+new Date(now).toLocaleString('en-AU',{timeZone:'Australia/Sydney'})+' (Sydney time). Counts are separate queries and may change during loading.'));
   table('Registered accounts by role',['Role','All statuses','Active'],accounts);
   table('Active student accounts by school year',['Year','Accounts'],years.map(([year,value])=>[year==='K'?'Kindergarten':/^[1-6]$/.test(year)?'Year '+year:year,value]));
   table('Activity · '+select.options[select.selectedIndex].text,['Measure','Records'],[['New non-admin profile records',registrations],['Activity-link assignment submissions',activity],['Family / teacher topic-homework submissions',homework],['Combined submission records',sumCounts([activity,homework])]]);
   report.append(node('p','Submission records are not unique learners, website visits or all learning activity. Counts use rolling elapsed time. Missing counts are not zero.'));
   table('Analytics coverage',['Measure','Status'],[['Website visitors / unique visitors','Unavailable — tracking paused'],['Country of study','Unavailable — no profile country field'],['Distinct active learners','Unavailable — no validated activity definition'],['Independent practice activity','Unavailable — cloud persistence not verified'],['Subject popularity','Unavailable — validated aggregate mapping pending']]);
   report.append(node('p','Aggregate counts only. Do not publish small-group demographic counts. No new tracking or personal records are downloaded by this planning view.'));
  }catch(error){if(current(v))throw error;}
 }
 async function reload(){try{await load();}catch{if(isCurrent())report.textContent='Aggregate planning data is unavailable or administrator access could not be verified.';}}
 select.onchange=reload;refresh.onclick=reload;
 await load();
}
