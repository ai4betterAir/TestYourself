// Load the unmodified meSpeak 2.0.2 modules (Norbert Landsteiner, GPL)
// from https://github.com/mikolalysenko/mespeak only when browser speech fails.
// No question text is included in these static resource requests.
const base='https://cdn.jsdelivr.net/npm/mespeak@2.0.2/';
const hashes={
  "src/ESpeak.js": "sha256-jFs6bql42vkYH5WaPKzT4NCcSPtzyrUcEEQWvraK/Gs=",
  "src/index.js": "sha256-wmHD1dgzxsk/LmBifdIDDX7/uQDUzUo71odhrxMmjPU=",
  "src/mespeak_config.json": "sha256-MEGjopmOxuqQPUY/Y7bE2pQOUsoUiZe0aDUHTR75mDU=",
  "voices/en/en.json": "sha256-wudgxMd935w/YAvKk0KGsFEnRpM/Yd3sbKtk0wad4eI="
};
async function resource(path) {
  const response=await fetch(base+path,{integrity:hashes[path],credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('Voice files unavailable');
  return path.endsWith('.json')?response.json():response.blob();
}
function loadModule(script){
  const address=URL.createObjectURL(new Blob([script],{type:'text/javascript'}));
  self.module={exports:{}};
  try { importScripts(address);return self.module.exports; }
  finally { URL.revokeObjectURL(address); }
}
async function initialise(){
  const [engine,wrapper,config,english]=await Promise.all(Object.keys(hashes).map(resource));
  const ESpeak=loadModule(engine);
  self.require=()=>ESpeak;
  const reader=loadModule(wrapper);
  reader.loadConfig(config);
  reader.loadVoice(english);
  return reader;
}
let pending;
self.onmessage=async({data:{id,text}})=>{
  try {
    pending ??= initialise();
    const reader=await pending;
    const wav=reader.speak(text,{rawdata:true,speed:144,pitch:49,amplitude:105});
    if(!wav || wav.byteLength<=44)throw Error('Empty audio');
    postMessage({id,wav},[wav]);
  }catch(error){
    pending=null;
    postMessage({id,error:String(error)});
  }
};
