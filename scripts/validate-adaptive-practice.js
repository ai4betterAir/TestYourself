const assert=require('node:assert/strict');
const fs=require('node:fs');
(async()=>{
 const {practiceRecommendations:recommend}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('js/adaptive-practice.js','utf8')).toString('base64'));
 const mk=(n,c)=>({topic_ids:['a'],topic_labels:['Addition'],state:{questions:Array.from({length:n},()=>({topic:'a',choices:['1','2'],answer:0})),checked:Array(n).fill(true),answers:Array.from({length:n},(_,i)=>i<c?0:1)}});
 for(const [n,c,action] of [[2,0,'more-evidence'],[3,0,'revise'],[10,6,'revise'],[10,7,'consolidate'],[10,8,'consolidate'],[10,9,'extend'],[10,10,'extend']])assert.equal(recommend(mk(n,c))[0].action,action);
 const incomplete=mk(10,9);incomplete.state.checked[0]=false;assert.deepEqual(recommend(incomplete),[]);
 const unknown=mk(10,9);unknown.state.questions.forEach(q=>q.topic='unknown');assert.deepEqual(recommend(unknown),[]);
 const mixed=mk(10,5);mixed.topic_ids.push('b');mixed.topic_labels.push('Division');mixed.state.questions.slice(5).forEach(q=>q.topic='b');assert.equal(recommend(mixed)[0].id,'b');
 console.log('10 adaptive practice cases passed');
})().catch(e=>{console.error(e);process.exitCode=1;});
