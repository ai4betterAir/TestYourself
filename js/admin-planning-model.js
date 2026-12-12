// Exact counts only; null means unavailable, never zero.
export function validCount(value){return Number.isSafeInteger(value)&&value>=0?value:null;}
export function sumCounts(values){return values.every(v=>validCount(v)!==null)?values.reduce((a,b)=>a+b,0):null;}
export function windowBounds(days,now=Date.now()){
 if(![1,7,28].includes(days)||!Number.isFinite(now))throw new Error('Invalid reporting window');
 return {start:new Date(now-days*86400000).toISOString(),end:new Date(now).toISOString()};
}
export function otherYears(total,years){
 const known=sumCounts(years);
 return validCount(total)!==null&&known!==null&&total>=known?total-known:null;
}
