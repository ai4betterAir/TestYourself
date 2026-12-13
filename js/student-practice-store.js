import {validSession} from './student-practice-model.js';
const storageOrNull=()=>{try{return window.localStorage;}catch{return null;}};
export function practiceStore(client,owner,storage=storageOrNull()){
  const prefix='acorn-practice:'+owner+':',indexKey=prefix+'index',clearMarkerKey='acorn-practice-cleared:'+owner;
  const marker=()=>{try{return storage?.getItem(clearMarkerKey)??null;}catch{return undefined;}};
  const initialMarker=marker();
  // An old tab must never recreate drafts after this account clears its device history.
  const isCurrent=()=>initialMarker!==undefined&&marker()===initialMarker;
  const read=id=>{try{const row=JSON.parse(storage?.getItem(prefix+id)||'null');return validSession(row,owner)?row:null;}catch{return null;}};
  const localList=()=>{try{return JSON.parse(storage?.getItem(indexKey)||'[]').map(read).filter(Boolean);}catch{return [];}};
  function write(row){try{if(!storage||!isCurrent()||!validSession(row,owner))return false;storage.setItem(prefix+row.id,JSON.stringify(row));const ids=[row.id,...JSON.parse(storage.getItem(indexKey)||'[]').filter(id=>id!==row.id)].slice(0,50);storage.setItem(indexKey,JSON.stringify(ids));return true;}catch{return false;}}
  function merge(cloud){const rows=new Map(cloud.filter(r=>validSession(r,owner)).map(r=>[r.id,r]));for(const local of localList()){const remote=rows.get(local.id);if(!remote||local.unsynced&&local.version>=remote.version)rows.set(local.id,local);}return [...rows.values()].sort((a,b)=>String(b.updated_at).localeCompare(String(a.updated_at)));}
  async function verifyOwner(){try{if(!isCurrent())return false;const a=await client.auth.getUser();if(a.error||a.data?.user?.id!==owner)return false;const r=await client.rpc('current_role');return !r.error&&r.data==='student'&&isCurrent();}catch{return false;}}
  async function allowed(){try{if(!await verifyOwner())return false;const {data,error}=await client.rpc('practice_cloud_allowed');return !error&&data===true&&await verifyOwner();}catch{return false;}}
  function clearLocal(){
    if(!storage||!isCurrent())return false;
    try{storage.setItem(clearMarkerKey,globalThis.crypto.randomUUID());const keys=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(typeof key==='string'&&key.startsWith(prefix))keys.push(key);}for(const key of keys)storage.removeItem(key);return keys.every(key=>storage.getItem(key)===null);}catch{return false;}
  }
  async function list(){if(!await verifyOwner())return {rows:[],cloud:false};if(!await allowed())return {rows:await verifyOwner()?merge([]):[],cloud:false};try{const {data,error}=await client.from('student_practice_sessions').select('*').eq('student_id',owner).order('updated_at',{ascending:false}).limit(50);if(error)throw error;if(!await verifyOwner())return {rows:[],cloud:false};return {rows:merge(data||[]),cloud:true};}catch{return {rows:await verifyOwner()?merge([]):[],cloud:false};}}
  async function load(id){if(!await verifyOwner())return null;if(!await allowed())return await verifyOwner()?read(id):null;let cloud=null;try{const {data,error}=await client.from('student_practice_sessions').select('*').eq('id',id).eq('student_id',owner).maybeSingle();if(!error&&validSession(data,owner))cloud=data;}catch{}if(!await verifyOwner())return null;const local=read(id);return local&&(!cloud||local.unsynced&&local.version>=cloud.version)?local:cloud;}
  async function save(row){
    if(!validSession(row,owner))throw new Error('Invalid practice session');
    if(!await allowed())throw new Error('Cloud practice is not authorised; your draft remains browser-only.');
    const {data,error}=await client.rpc('save_student_practice',{session_input:row.id,year_input:row.year_level,subject_input:row.subject,topics_input:row.topic_ids,labels_input:row.topic_labels,state_input:row.state,version_input:row.version});
    if(error)throw error;if(!await verifyOwner())throw new Error('Account changed during save.');return data;
  }
  return {write,list,load,save,verifyOwner,clearLocal,isCurrent,clearMarkerKey};
}
