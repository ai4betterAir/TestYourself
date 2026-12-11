const assert = require('node:assert/strict');
const fs = require('node:fs');
(async()=>{
 const source=fs.readFileSync('js/shine-tutor.js','utf8');
 const {tutorHints}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
 let count=0;
 for(const subject of ['Maths','English','Science','Unknown']) for(const year of ['K','1','2','3','4','5','6']){
  const hints=tutorHints(subject,year);
  assert.equal(hints.length,2);assert.ok(hints.every(h=>typeof h==='string'&&h.trim()));assert.notEqual(hints[0],hints[1]);count++;
 }
 for(const subject of ['Maths','English','Science']) assert.notDeepEqual(tutorHints(subject,'K'),tutorHints(subject,'6'));
 console.log('Validated '+count+' tutor subject/year cases and 3 age-band comparisons');
})().catch(error=>{console.error(error);process.exitCode=1;});
