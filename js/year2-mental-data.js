// The first pair is the worked example. Both following pairs use the same method.
(() => {
  const groups = [
    ['parts','Add tens and ones', [13,12],[24,13],[32,26]],
    ['bridge','Make the next ten', [29,4],[18,5],[37,6]],
    ['double','Use a near double', [7,8],[6,7],[8,9]],
    ['jump','Add in two jumps', [34,23],[43,25],[26,32]],
    ['regroup','Make a new ten', [27,15],[36,17],[48,25]],
    ['nine','Add nine', [25,9],[34,9],[53,9]],
    ['take','Take away tens and ones', [35,12],[46,23],[58,34]],
    ['back','Step back to a ten', [43,6],[32,7],[54,8]],
    ['gap','Count up to find the gap', [32,28],[41,36],[53,47]],
    ['jumpBack','Take two jumps back', [57,24],[68,35],[76,42]],
    ['exchange','Trade a ten', [42,17],[51,26],[63,28]],
    ['missing','Find the missing part', [25,8],[34,6],[45,9]]
  ];
  const make = (name,title,a,b,plus) => {
    const sign = plus ? '+' : '−';
    const answer = plus ? a+b : a-b;
    const x=a%10, y=b%10, t=a-x, u=b-y;
    const question = name==='missing' ? '□ + '+b+' = '+a : a+' '+sign+' '+b+' = ?';
    const steps=[];
    const step=(label,sum)=>steps.push({label,sum});
    let path,story='';
    switch(name) {
      case 'parts':
      case 'take':
        step(plus?'Add the tens':'Take away the tens',t+' '+sign+' '+u+' = '+(plus?t+u:t-u));
        step(plus?'Add the ones':'Take away the ones',x+' '+sign+' '+y+' = '+(plus?x+y:x-y));
        step('Put the parts together',(plus?t+u:t-u)+' + '+(plus?x+y:x-y)+' = '+answer);
        break;
      case 'bridge':
      case 'back': {
        const first=plus?10-x:x, mid=plus?a+first:a-first;
        path=[a,mid,answer];
        step('Split '+b+' into two parts',b+' = '+first+' + '+(b-first));
        step(plus?'Reach the next ten':'Go back to '+mid,a+' '+sign+' '+first+' = '+mid);
        step(plus?'Add the rest':'Take away the rest',mid+' '+sign+' '+(b-first)+' = '+answer);
        break;
      }
      case 'double':
        step('Spot one more',b+' = '+a+' + 1');
        step('Double '+a,a+' + '+a+' = '+(2*a));
        step('Add one more',(2*a)+' + 1 = '+answer);
        break;
      case 'jump':
      case 'jumpBack': {
        const mid=plus?a+u:a-u;
        path=[a,mid,answer];
        if(!plus) story='There are '+a+' apples. We sell '+b+'. How many are left?';
        step('Split '+b,b+' = '+u+' + '+y);
        step(plus?'Jump forward by tens':'Jump back by tens',a+' '+sign+' '+u+' = '+mid);
        step(plus?'Jump forward by ones':'Jump back by ones',mid+' '+sign+' '+y+' = '+answer);
        break;
      }
      case 'regroup':
        step('Add the tens',t+' + '+u+' = '+(t+u));
        step('Make a ten from the ones',x+' + '+y+' = 10 + '+(x+y-10));
        step('Include the new ten',(t+u)+' + 10 + '+(x+y-10)+' = '+answer);
        break;
      case 'nine':
        story='We pick '+a+' apples. Then we pick 9 more. How many apples altogether?';
        path=[a,a+10,answer];
        step('Nine is one less than ten','9 = 10 − 1');
        step('Add ten',a+' + 10 = '+(a+10));
        step('Take one back',(a+10)+' − 1 = '+answer);
        break;
      case 'gap':
        path=[b,t,a];
        step('Start at '+b+' and reach '+t,b+' + '+(t-b)+' = '+t);
        step('Count up to '+a,t+' + '+x+' = '+a);
        step('Add the two jumps',(t-b)+' + '+x+' = '+answer);
        break;
      case 'exchange':
        step('Trade one ten for ten ones',a+' = '+(t-10)+' + '+(x+10));
        step('Take away the ones',(x+10)+' − '+y+' = '+(x+10-y));
        step('Take away the tens',(t-10)+' − '+u+' = '+(t-10-u));
        step('Put the parts together',(t-10-u)+' + '+(x+10-y)+' = '+answer);
        break;
      case 'missing':
        step('Split '+b+' to subtract it',b+' = '+x+' + '+(b-x));
        step('Start with the whole',a+' − '+x+' = '+t);
        step('Take away the rest of '+b,t+' − '+(b-x)+' = '+answer);
        step('Check by adding',answer+' + '+b+' = '+a);
        break;
    }
    return {name,title,a,b,answer,sign,question,steps,path,story};
  };
  window.MentalMaths = groups.map(([key,title,...pairs],i) =>
    pairs.map(([a,b])=>make(key,title,a,b,i<6)));
})();
