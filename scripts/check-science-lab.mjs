// Run from the repository root with node scripts/check-science-lab.mjs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';

const context=vm.createContext({window:{}});
for (const name of ['lessons','scenes','lab']) {
  const filename='js/science-'+name+'.js';
  vm.runInContext(readFileSync(filename,'utf8'),context,{filename});
}
for(const file of ['space-topics','space-data','space-scenes','science-studio','space-player']){
  vm.runInContext(readFileSync('js/'+file+'.js','utf8'),context);
}
const {ScienceStudio,SpacePlayer,SpaceScenes,SpaceTopics,ScienceLessons,ScienceScene,scienceQuestions}=context.window;
const {years,lines,files,tracks}=ScienceLessons;
assert.equal(tracks.length,lines.length);
const durations=files.map(filename=>{
  const audio=readFileSync('assets/guide-voice/'+filename);
  const digest=createHash('sha256').update(audio).digest('hex').slice(0,10);
  assert.ok(filename.endsWith('-'+digest+'.mp3'),filename);
  return audio.length/5; // 40 kbit/s CBR
});
const ends=files.map(()=>0);
for(const [id,[file,start,length]] of tracks.entries()){
  assert.ok(lines[id].trim());
  assert.ok(length>200 && start>=ends[file] && start+length<=durations[file],lines[id]);
  ends[file]=start+length;
}
assert.ok(ends.every(n=>n>0));
assert.equal(Object.keys(years).length,7);
for(const year of 'K123456'){
  assert.equal(years[year].length,SpaceTopics[year]?7:6);
  const animated=years[year].flat().filter(SpaceScenes.has).length*2;
  assert.ok(animated>=10);
  const studio=years[year].flat().filter(ScienceStudio.has);
  if(year==='3')assert.ok(years[year].slice(0,3).flat().every(ScienceStudio.has));
  for(const pair of studio){
    assert.ok(!SpaceScenes.has(pair));
    assert.ok(SpacePlayer.supports(pair));
    assert.ok(SpacePlayer.title(pair).endsWith('?'));
  }
  for(const topic of years[year]){
    assert.equal(topic.length,5);
    assert.equal(new Set(topic.map(p=>p[1])).size,5);
    for(const [spec,title,...ids] of topic){
      assert.equal(new Set(ids.map(id=>lines[id])).size,6,title);
      assert.ok(ids.every(id=>Number.isInteger(id)&&lines[id]),title);
      const drawings=[0,1].map(side=>ScienceScene(spec,side,title));
      assert.notEqual(drawings[0],drawings[1],title);
      for(const svg of drawings){
        assert.match(svg,/^<svg .*class="ex-.*<\/svg>$/s,title);
        assert.doesNotMatch(svg,/undefined|NaN|Infinity|<script|<foreignObject/i,title);
      }
    }
    const variations=new Set();
    for(let run=0;run<=30;run++){
      const items=scienceQuestions(topic,run>0);
      assert.equal(items.length,20);
      assert.equal(new Set(items.map(q=>q.cue.join('-'))).size,20);
      assert.equal(new Set(items.map(q=>q.i)).size,10);
      if(run)variations.add(JSON.stringify(items.map(q=>q.cue)));
      for(const {i,steps,choices,answer,cue,kind} of items){
        assert.equal(new Set(choices.map(id=>lines[id])).size,2);
        assert.ok(choices.includes(answer));
        assert.ok([...choices,...cue].every(id=>lines[id]));
        const pair=topic[i>>1],a=2+(i%2)*2;
        assert.deepEqual([...steps],[pair[a],pair[a+1],pair[6]]);
        assert.equal(answer,[pair[a+1],pair[a],pair[6],cue[1]===pair[a+1]?4:5][kind]);
      }
    }
    assert.ok(variations.size>1);
  }
  console.log(year+' passed · '+animated+' space examples, '+studio.length*2+' studio examples and 30 test runs per topic');
}
console.log(lines.length+' indexed voice lines in '+files.length+' verified audio files');
