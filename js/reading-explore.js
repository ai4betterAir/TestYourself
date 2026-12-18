import {mount as workspace} from './thinking-explore.js?v=reading1';
import {sampleGuide} from './thinking-player.js?v=reading1';
import {readings} from './reading-examples.js';
import {clips} from './reading-cues.js';

const titles={
  quick:'What does the passage tell you?',
  paired:'Look at both points of view',
  inference:'What is the writer hinting at?',
  vocab:'Find the meaning that fits',
  purpose:'Who is the writer speaking to?',
  poetry:'Picture the words in the poem',
  sequence:'Follow the links between ideas',
  sentence:'Read on both sides of the gap',
  matching:'Which extract has the evidence?'
};
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

export function example(id,selective,index){
  const task=readings[selective?'sel':'oc'][id][index];
  const {question,choices,passage,clue,steps,voice,full}=task;
  const [answer,...options]=choices;
  const position=(index+Object.keys(titles).indexOf(id)+(selective?1:0))%choices.length;
  options.splice(position,0,answer);
  const start=passage.indexOf(clue);
  const figure=escape(passage.slice(0,start))+'<span class="rd-evidence">'+escape(clue)+'</span>'+
    escape(passage.slice(start+clue.length));
  return {
    title:titles[id],figure,question:escape(question),answer:escape(answer),
    options:options.map(escape),hint:steps[0],full,
    steps:[steps[0]+' Look at “'+clue+'”.',steps[1],steps[2]].map(escape),
    cues:voice.map(key=>clips[key])
  };
}

export function mount(topics,oc,requested){
  const ordered=Object.keys(titles).map(key=>topics.find(t=>t[0]===key));
  return workspace(ordered,oc,requested,example);
}

export function jetty(form){
  sampleGuide(form,{
    answer:'Mia held her hat',
    steps:[
      'Look for an action that tells you about the weather. Mia holds her hat as she steps onto the jetty.',
      'Imagine her letting go. What might a strong gust do?',
      'Wind could lift the hat. Holding it down is a stronger clue than the size of the boats or where Mia steps.'
    ]
  },['s10','s3','2v5h','2v5why'].map(key=>clips[key]));
}
