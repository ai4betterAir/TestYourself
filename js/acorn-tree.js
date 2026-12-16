// A star is a first-time win for one numbered round in one year and game.
const titles = {
  "squirrel": "Feed the Squirrel",
  "balloons": "Balloon Pop Maths",
  "alphabet": "Alphabet Catcher",
  "memory": "Memory Match",
  "train": "Number Train",
  "phonics": "Phonics Rocket",
  "shapes": "Shape Castle",
  "words": "Word Builder",
  "fishing": "Fishing Adventure",
  "patterns": "Pattern Detective",
  "robot": "Robot Coding",
  "garden": "Grow a Garden",
  "pizza": "Pizza Maker",
  "market": "Little Supermarket",
  "clock": "Tick Tock Clock",
  "bee": "Spelling Bee",
  "rhyme": "Rhyming Frog",
  "treasure": "Treasure Hunt",
  "sentence": "Sentence Train",
  "story": "Story Detective",
  "maze": "Maze Adventure",
  "spot": "Spot the Difference",
  "bridge": "Build a Bridge",
  "animals": "Animal Kingdom",
  "weather": "Weather Station",
  "recycle": "Recycling Hero",
  "space": "Space Explorer",
  "butterfly": "Butterfly Adventure"
};
const levels = [
  [0,'Little Acorn','🌰'],[25,'First Sprout','🌱'],[75,'Growing Plant','🌿'],
  [150,'Young Tree','🌳'],[300,'Fruit Tree','🍎'],[500,'Treehouse','🏡'],[1000,'Magical Forest','🌲'],
  [1750,'Waterfall Grove','🌊'],[2450,'Starlight Woods','✨'],
  [3150,'Coastal Forest','🏝️'],[3850,'Crystal Grove','💎'],[4550,'Crown Forest','👑']
];
const prizes = [
  [5,'Ladybird','🐞'],[25,'Butterfly','🦋'],[50,'Bluebird','🐦'],[75,'Sunflower','🌻'],
  [100,'Busy bee','🐝'],[150,'Forest rabbit','🐇'],[225,'Rainbow','🌈'],[300,'Apple basket','🧺'],
  [400,'Forest fox','🦊'],[500,'Treehouse key','🔑'],[750,'Koala','🐨'],[1000,'Night owl','🦉'],
  [1200,'Shooting star','🌠'],[1400,'Forest champion','🏆'],
  [1750,'Waterfall','💦'],[2100,'Mountain explorer','⛰️'],[2450,'Star gazer','🔭'],
  [2800,'Island explorer','🏝️'],[3150,'Ocean guardian','🐬'],[3500,'Northern lights','🌌'],
  [3850,'Gem collector','💎'],[4200,'Comet rider','☄️'],[4550,'Golden crown','👑'],[4900,'Acorn master','🏅']
];
function node(parent,tag,text='',cls='') {
  const el=document.createElement(tag);
  el.className=cls;
  el.textContent=text;
  parent.append(el);
  return el;
}
export const starId=r=>[r.year_code,r.game_key,r.round_no].join('/');
export async function readStars(client,id) {
  const {data,error}=await client.from('acorn_game_stars')
    .select('year_code,game_key,round_no,earned_at').eq('student_id',id)
    .order('earned_at',{ascending:false}).limit(980);
  if(error || !Array.isArray(data)) throw error || Error('No result');
  return data;
}
function summary(rows) {
  const unique=new Map(rows.map(r=>[starId(r),r]));
  const scores=new Map();
  for(const r of unique.values()){
    const k=r.year_code+'/'+r.game_key;
    scores.set(k,(scores.get(k)||0)+1);
  }
  const points=unique.size*5;
  const stage=levels.filter(l=>points>=l[0]).length-1;
  const collected=prizes.filter(p=>points>=p[0]);
  const complete=[...scores.values()].filter(n=>n===5).length;
  return {scores,points,stage,collected,complete};
}
// The game panel uses the same stage thresholds and star totals as reports.
function gameHeader(box,{points,stage,complete}) {
  const [base,title]=levels[stage], next=levels[stage+1];
  const top=node(box,'div','','ac-growth');
  const picture=(parent,index)=>{
    const tile=node(parent,'span','','ac-growth-art');
    tile.setAttribute('aria-hidden','true');
    tile.style.backgroundPosition=(1+index%4*98/3)+'% '+(1+Math.floor(index/4)*98/3)+'%';
  };
  picture(top,stage);
  const info=node(top,'div','','ac-growth-info');
  node(info,'span','My Acorn Tree','ac-growth-label');
  node(info,'h3',title);
  const stat=node(info,'div','','ac-growth-total');
  node(stat,'strong',points.toLocaleString('en-AU')+' acorns');
  node(stat,'span','Stage '+(stage+1)+' of '+levels.length);
  const meter=node(info,'progress');
  meter.max=next?next[0]-base:1;
  meter.value=next?points-base:1;
  meter.setAttribute('aria-label',next?'Growth towards '+next[1]:'Fully grown');
  const note=node(info,'div','','ac-growth-next');
  if(next){
    node(note,'strong',(next[0]-points)+' more');
    note.append(' to reach '+next[1]);
  }else note.textContent='Your Crown Forest is fully grown!';
  const stats=node(top,'div','','ac-growth-stats');
  function metric(icon,count,label) {
    const row=node(stats,'div');
    picture(row,icon);
    const value=node(row,'div');
    node(value,'strong',count);
    node(value,'span',label);
  }
  metric(12,points/5,points===5?'Star earned':'Stars earned');
  metric(13,complete+' / '+(Object.keys(titles).length*7),'Levels finished');
}
export function renderTree(host,rows,{name='',report=false,year='',compact=false}={}) {
  const {scores,points,stage,collected,complete}=summary(rows);
  const [base,title,icon]=levels[stage],next=levels[stage+1];
  const expanded=host.querySelector("details")?.open;
  host.replaceChildren();
  const box=node(host,'section','','ac-tree');
  if(name)node(box,'h3',name);
  const inGame=host.id==='acTree';
  if(inGame) gameHeader(box,{points,stage,complete});
  else {
    const top=node(box,'div','','ac-top');
    const art=node(top,'div','','ac-art stage-'+stage);
    art.setAttribute('aria-hidden','true');
    node(art,'span',stage>=6?'🌲🌳🌲':stage===4?'🌳':icon);
    if(stage===4 || stage>6)node(art,'i',icon);
    if(stage>6)art.classList.add('stage-6');
    if(collected.length) node(art,'b',collected.at(-1)[2]);
    const copy=node(top,'div','','ac-copy');
    node(copy,'strong',title+' · '+points+' acorns');
    const meter=node(copy,'progress');
    meter.max=next?next[0]-base:1;
    meter.value=next?points-base:1;
    meter.setAttribute('aria-label','Growth towards next tree stage');
    node(copy,'small',next?(next[0]-points)+' more to reach '+next[1]:'Your Crown Forest is fully grown!');
    node(copy,'small',rows.length+(rows.length===1?' star · ':' stars · ')+complete+' of 196 game levels finished');
  }
  if(compact && !inGame) return;
  const rewards=node(box,'details');
  if(inGame && expanded) rewards.open=true;
  const nextReward=prizes[collected.length];
  if(inGame) {
    const heading=node(rewards,'summary');
    node(heading,'strong','My rewards · '+collected.length+'/'+prizes.length);
    node(heading,'span',nextReward?'Next reward: '+nextReward[1]+' at '+nextReward[0]+' acorns':'Full collection!');
  } else node(rewards,'summary','Collectibles ('+collected.length+'/'+prizes.length+')'+(nextReward?' · Next up: '+nextReward[1]+' at '+nextReward[0]:' · Full collection!'));
  const shelf=node(rewards,'div','','ac-shelf');
  prizes.forEach(([cost,label,symbol])=>{
    const locked=points<cost;
    node(shelf,'span',(locked?'🔒':symbol)+' '+label+(locked?' · '+cost:''),locked?'ac-locked':'');
  });
  node(inGame?rewards:box,'small','Each new round star earns 5 acorns. Replays are for practice. All seven years share one tree.');
  if(report){
    const latest=rows[0]?.earned_at;
    node(box,'small',latest?'Last new star on '+new Date(latest).toLocaleDateString('en-AU',{dateStyle:'medium'}):'No game stars recorded yet.');
    if(scores.size){
      const detail=node(box,'details');
      node(detail,'summary','Game results by year');
      for(const [key,value] of [...scores].sort(([a],[b])=>a.replace(/^K/,'0').localeCompare(b.replace(/^K/,'0')))){
        const [y,id]=key.split('/');
        const row=node(detail,'div','','ac-row');
        node(row,'span',(y==='K'?'Kindergarten':'Year '+y)+' · '+(titles[id]||id));
        node(row,'strong',value+'/5 ★');
      }
    }
  }
  if(year) {
    for(const card of document.querySelectorAll('.card[data-key]')){
      card.querySelector('.ac-mark')?.remove();
      const count=scores.get(year+'/'+card.dataset.key);
      if(count)node(card.lastElementChild,'small',count===5?'★ 5/5 · Complete':'★ '+count+'/5 earned','ac-mark');
    }
  }
}
export function mountReports(client,host,scope,verify,student) {
  let revision=0,closed=false;
  function clear(){
    revision++;
    host.replaceChildren();
    host.hidden=true;
  }
  async function refresh(){
    clear();
    if(closed)return;
    const token=revision, learners=scope();
    if(!learners.length)return;
    try{
      await verify();
      const results=await Promise.all(learners.map(child=>readStars(client,child.id)));
      if(token!==revision || closed)return;
      const part=document.createDocumentFragment();
      node(part,'h2',student?'My Acorn Tree':'Play & Learn · Acorn Trees');
      node(part,'p','Stars show rounds completed with unlimited retries. They are separate from assessment marks.','panel-subtitle');
      learners.forEach((child,i)=>{
        renderTree(node(part,'div'),results[i],{name:student?'':child.full_name||'Learner',report:true});
      });
      if(student){
        const a=node(part,'a','Play & Learn →','ac-link');
        a.href='play-and-learn.html?year='+(/^[1-6]$/.test(learners[0].year_level)?learners[0].year_level:'K');
      }
      host.replaceChildren(part);
    }catch{
      if(token!==revision || closed)return;
      host.textContent='Game progress is unavailable. Try refreshing.';
    }
    const reload=node(host,'button','Refresh game progress','ac-refresh');
    reload.type='button';
    reload.onclick=refresh;
    host.hidden=false;
  }
  document.addEventListener('dashboard-access-invalidated',()=>{closed=true;clear();});
  document.addEventListener('parent-scope-changed',refresh);
  document.addEventListener('visibilitychange',()=>document.hidden?clear():refresh());
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});
  window.addEventListener('focus',refresh);
  refresh();
}
