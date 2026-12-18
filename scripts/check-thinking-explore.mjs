// Run with node scripts/check-thinking-explore.mjs from the website root.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {puzzle} from '../js/thinking-puzzles.js';
import {files,tracks} from '../js/thinking-voice.js';
globalThis.window={};
await import('../js/selective-thinking-bank.js');
const ids=window.SKILLUP_THINKING.topics.map(([id])=>id);
delete globalThis.window;
assert.equal(new Set(ids).size,20);
const used=new Set(['book']);
for(const hard of [false,true]){
  const seen=new Set();
  for(const id of ids){
    for(let n=0;n<4;n++){
      const item=puzzle(id,hard,n);
      const {voice,question,figure,answer,options,steps}=item;
      assert.doesNotMatch(JSON.stringify(item),/NaN|undefined|Infinity/);
      assert.ok(question && figure && answer && tracks[voice],id);
      assert.equal(steps.length,3);
      assert.ok(steps.every(x=>x.trim().length>5));
      assert.equal(options.length,new Set(options).size,id);
      assert.ok(options.length>=3 && options.includes(answer),id);
      const key=question+figure;
      assert.ok(!seen.has(key),id+' repeated puzzle');
      seen.add(key);
      used.add(voice);
      if(id==='seating'){
        const origin=Number(figure.match(/tk-mark">(\d+)/)[1]);
        assert.equal(Number(answer),origin+(question.includes('left')?-1:1)*(hard?2:1));
        if(hard)assert.equal(tracks[voice][3][0],'Add one more step.');
      }
      if(id==='symmetry'&&!hard){
        const tiles=[...figure.matchAll(/[ABCD] row (\d), column (\d)/g)];
        assert.equal(tiles.length,4);
        assert.ok(tiles.every(tile=>Number(tile[2])>3));
      }
      if(id==='probability'){
        const [blue,other]=figure.match(/\d+/g).map(Number),out=hard?2:1;
        const [a,b]=answer.split('/').map(Number);
        assert.equal(a,blue-out);
        assert.equal(b,blue+other-out);
        assert.equal(new Set(options.map(o=>o.split('/').reduce((a,b)=>a/b))).size,options.length);
      }
      if(id==='shapecount'){
        const [,r,c]=figure.match(/(\d+) rows of (\d+)/);
        let count=0;
        for(let x=0;x<c;x++)for(let y=0;y<r;y++)count+=Math.min(r-y,c-x);
        assert.equal(Number(answer),count);
      }
      if(id==='data' && hard){
        const scores=figure.match(/\d+/g).map(Number);
        assert.equal((scores.reduce((x,y)=>x+y)+Number(answer))/4,Number(question.match(/\d+/)[0]));
      }
      if(id==='number' && hard){
        const [l,m,r,k]=figure.match(/\d+/g).map(Number);
        assert.equal(l*answer+m,r*answer+k);
      }
      if(id==='cube'){
        const faces=[...figure.matchAll(/<text [^>]*>(\d)<\/text>/g)].map(m=>m[1]);
        assert.equal(new Set(faces).size,6);
        assert.equal(faces[5],answer);
      }
      if(id==='ocfigures'){
        let square=4;
        for(const arrow of figure.match(/[←→↑↓]/g)){
          square+=({'←':-1,'→':1,'↑':-3,'↓':3})[arrow];
          assert.ok(square>=0&&square<9);
        }
        assert.equal(answer,[...'★☀▲◆●♥■✚☾'][square]);
      }
    }
  }
  console.log(hard?'Selective':'OC',ids.length,'topics,',seen.size,'puzzles');
}
const unique=new Set();
for(const key of used){
  assert.equal(tracks[key].length,4,key);
  for(const [caption,index,start,len] of tracks[key]){
    assert.ok(caption && start>=0 && len>0);
    assert.ok(fs.existsSync('assets/guide-voice/'+files[index]),files[index]);
    unique.add([index,start,len].join('-'));
  }
}
console.log(unique.size,'spoken cues,',files.length,'Masrur recordings');
