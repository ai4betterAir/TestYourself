import {supabase} from './supabase-client.js?v=profile-setup-fix';

export function showPlanning(host) {
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  const label=node('label','Reporting period ');
  const period=document.createElement('select');
  period.add(new Option('Last 7 days','7'));period.add(new Option('Last 28 days','28'));
  label.append(period);
  const report=document.createElement('div');
  report.setAttribute('aria-live','polite');
  host.replaceChildren(label,report);
  function table(title,columns,rows) {
    const t=document.createElement('table'),head=t.createTHead().insertRow(),body=t.createTBody();
    columns.forEach(col=>head.append(node('th',col)));
    for(const cells of rows){const row=body.insertRow();cells.forEach(value=>row.insertCell().textContent=value);}
    report.append(node('h2',title),rows.length?t:node('p','No records yet.'));
  }
  let sequence=0;
  async function load(){
    const current=++sequence;
    report.textContent='Loading planning data…';
    try {
      const {data,error}=await supabase.rpc('admin_planning',{period_days:Number(period.value)});
      if(current!==sequence||!report.isConnected)return;
      if(error)throw error;
      if(!data || !Array.isArray(data.daily) || !Array.isArray(data.classes) || !data.countries || !data.grades)throw new Error('Incomplete planning response');
      report.replaceChildren();
      table('Student engagement',['Measure','Students'],[
        ['Registered students',data.registered],['Active today (Sydney)',data.daily?.[0]?.[2]??'Unavailable'],['Active in the last 7 days',data.weekly],
        ['Active in selected period',data.active],['Active on two or more days in period',data.repeat]]);
      report.append(node('p','Activity counts distinct students who started or completed a saved practice session or submitted homework. Dates use Sydney time.'));
      table('Daily activity',['Date','Homepage visits','Active students'],data.daily.map(([date,visits,active])=>[date,visits??'No count recorded',active]));
      report.append(node('p','Public homepage tracking is paused pending secure analytics deployment. Historical counts, if available, are estimates rather than unique visitors. Missing counts are not zero.'));
      const regions=new Intl.DisplayNames(['en'],{type:'region'});
      table('Student countries',['Country of study','Students'],Object.entries(data.countries).map(([code,n])=>[/^[A-Z]{2}$/.test(code)?regions.of(code):'Unknown',n]).sort((a,b)=>b[1]-a[1]));
      table('Student grades',['Grade','Students'],Object.entries(data.grades).sort(([a],[b])=>['K','1','2','3','4','5','6','Unknown'].indexOf(a)-['K','1','2','3','4','5','6','Unknown'].indexOf(b)));
      table('Current classes',['Class','Grade','Enrolments'],data.classes);
    }catch{if(current===sequence&&report.isConnected)report.textContent='Planning data is unavailable. The analytics database endpoint has not been verified. Missing statistics must not be interpreted as zero activity.';}
  }
  period.onchange=load;load();
}
