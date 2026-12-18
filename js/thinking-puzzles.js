// Each topic has an opening prediction, two worked examples and a fresh challenge.
// All values in the markup below are fixed lesson content or computed numbers.
const names = [
  ['Mina','Joel','Amir','Leah','Tom'], ['Sam','Eva','Kai','Nia','Jo'],
  ['Lin','Ali','Rose','Dev','Ada'], ['Noor','Max','Zoe','Ben','Ivy']
];
const row = (...lines) => '<div class="tk-clues">'+lines.map((line,i)=>
  '<div><b>'+String.fromCharCode(65+i)+'</b><span>'+line+'</span></div>').join('')+'</div>';
const strip = (items, mark=-1) => '<div class="tk-strip">'+items.map((x,i)=>
  '<span'+(mark===i?' class="tk-mark"':'')+'>'+x+'</span>').join('')+'</div>';
const pad = n=>String(n).padStart(2,'0');
const clock = mins=>pad(Math.floor(mins/60))+':'+pad(mins%60);
const blue = '#1467aa', plum = '#854488', orange = '#b04b10';
const diagram = (label,w,h,body)=>`<svg role="img" aria-label="${label}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const box = (x,y,w,h,fill,stroke='#a7b9ca')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}" />`;
const label = (x,y,s,colour='#102c48')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="15" font-weight="800" fill="${colour}">${s}</text>`;
const tags = ['A','B','C','D'];
const shapes = ['circle','triangle','square','diamond'];
const symbol = (n,colour=blue)=>{
  const form=['<circle cx="16" cy="16" r="12"/>','<path d="M16 2L30 28H2Z"/>','<rect x="4" y="4" width="24" height="24"/>','<path d="M16 1L28 16L16 31L4 16Z"/>'][n];
  return `<svg class="tk-symbol" viewBox="0 0 32 32" role="img" aria-label="${shapes[n]}" fill="${colour}">${form}</svg>`;
};
const figures = (seq,colours=false)=>'<div class="tk-figures">'+seq.map((x,j)=>x===-1?'<b>?</b>':symbol(x,colours?[blue,plum,orange][j%3]:blue)).join('')+'</div>';
const group = (cells)=>'<div class="tk-groups">'+cells.map((g,j)=>'<div><b>'+tags[j]+'</b>'+g+'</div>').join('')+'</div>';
const numeral = (x,n)=>((x%n)+n)%n;
export function puzzle(topic,selective,i){
  const hard=selective, [a,b,c,d,e]=names[i];
  const offset=hard?1:0;
  function make(voice,title,question,figure,answer,others,steps){
    const options=[...others.map(String)];
    options.splice((i*5+offset+topic.length)%(options.length+1),0,String(answer));
    return {voice,title,question,figure,answer:String(answer),options,steps};
  }
  switch(topic){
    case 'logic':{
      const [role,token]=[['team captain','a blue badge'],['choir member','a music folder'],['finalist','a gold ticket'],['guide','a radio']][i];
      const rule=`Every ${role} has ${token}.`;
      const forward=i===1||i===3;
      const given=hard?(forward?`${a} does not have ${token}.`:`${a} is not a ${role}.`):
        (forward?`${a} is a ${role}.`:`${a} has ${token}.`);
      const claim=hard?(forward?`${a} cannot be a ${role}`:`${a} cannot have ${token}`):
        (forward?`${a} must have ${token}`:`${a} must be a ${role}`);
      const yes='Yes, it must follow',maybe='It could be true or false';
      return make('logic',forward?'Use a necessary condition':'Check the reverse',`Does this follow? “${claim}.”`,row(rule,given),
        forward?yes:maybe,[forward?maybe:yes,'It must be false'],[
        `Being a ${role} guarantees having ${token}.`,given,
        forward?(hard?`Without ${token}, ${a} cannot be a ${role}. That would break the rule.`:`The rule applies to ${a}, so ${a} has ${token}.`):
        `Other people may have ${token} too. The rule works in just one direction, so the claim is uncertain.`]);
    }
    case 'evidence':{
      const [club,idea]=[['chess club','more chess tables'],['swim squad','a longer pool session'],['art club','a mural'],['choir','a music room']][i];
      const n=hard?24+i*4:10+i*2,k=hard?n/2+1+i:n-2;
      const who=hard?`the ${n} respondents`:'those who answered';
      return make('evidence','Who was asked?',`A school headline says “Most students want ${idea}.” Which statement does the poll establish?`,
        row(`Only members of the ${club} replied. There are ${hard?80:40} members in all.`,`${k} of the ${n} replies supported ${idea}.`),
        `Most of ${who} supported it.`,['Most students at school supported it.',`Most members of the ${club} supported it.`],[
          `We have ${n} replies from one group. Other students had no say in these results.`,
          `Half of ${n} is ${n/2}. With ${k} votes in favour, a majority of respondents supported it.`,
          `We do not know how the other ${(hard?80:40)-n} members would vote, let alone the whole school.`]);
    }
    case 'order':{
      const [x,y,z]=i%2?[c,a,b]:[a,b,c];
      return make('order','Build a chain',hard?'Five runners finished without a tie. Who came third?':'Three runners finished without a tie. Who came second?',
        row((hard?`${d} beat ${x}. `:'')+`${y} finished after ${x}.`,`${z} finished after ${y}.`+(hard?` ${e} finished after ${z}.`:'')),
        y,hard?[d,z,x]:[x,z],[
          (hard?`${d} → `:'')+`${x} → ${y}. Write the faster runner first.`,
          `Place ${z} after ${y}`+(hard?`, then put ${e} after ${z}.`:'.'),
          (hard?[d,x,y,z,e]:[x,y,z]).join(' → ')+`. The middle runner is ${y}.`]);
    }
    case 'seating':{
      const left=i%2===0,seat=[3,5,6,4][i],dir=left?'left':'right',move=left?-1:1;
      const result=seat+move*(hard?2:1);
      return make(hard?dir+'Two':dir,'Use the fixed seat',`${a} sits in the marked seat. ${b} sits immediately to the ${dir} of ${a}. `+
        (hard?`${c} sits next to ${b} on the other side from ${a}. `:'')+`Which seat is ${hard?c:b} in?`,
        strip([1,2,3,4,5,6,7,8],seat-1),result,[seat,seat-move,hard?seat+move:seat+move*2],[
        `${a} is in seat ${seat}. The numbers increase to the right.`,
        `Move one place ${dir} from ${seat}. That puts ${b} in seat ${seat+move}.`,
        hard?`Move one more seat ${dir}. That puts ${c} in seat ${result}, with ${b} between ${a} and ${c}.`:`Seat ${result} is immediately ${dir} of seat ${seat}, just as the clue requires.`]);
    }
    case 'family':{
      const aunt=i%2===0;
      return make('family','Trace the family links',`How is ${a} related to ${hard?d:c}?`,
        row(hard?`${a} is ${b}’s ${aunt?'sister':'brother'}.`:`${a} is ${b}’s ${aunt?'mother':'father'}.`,
          hard?`${b} is a parent of ${c}, and ${c} and ${d} have the same parents.`:`${b} is a parent of ${c}.`),
        hard?(aunt?'Aunt':'Uncle'):(aunt?'Grandmother':'Grandfather'),
        hard?['Parent','Grandparent','Cousin']:['Sibling','Parent','Cousin'],[
          hard?`${a} and ${b} are siblings, so they belong to the same generation.`:`${a} is one generation above ${b}.`,
          hard?`${b} is also a parent of ${d} because the two children share both parents.`:`${c} is one generation below ${b}.`,
          hard?`Follow ${d} to parent ${b}, then to ${b}’s ${aunt?'sister':'brother'} ${a}. That makes ${a} an ${aunt?'aunt':'uncle'}.`:
          `Follow ${c} → ${b} → ${a}. A parent’s ${aunt?'mother':'father'} is a ${aunt?'grandmother':'grandfather'}.`]);
    }
    case 'argument':{
      const [resource,problem,need,weak,reason]=[
        ['another water tap','long queues','A count of students still waiting at the bell','More bottles were sold this term','Bottles can be filled at home.'],
        ['a second school bus','overcrowding','Counts of students left behind on each trip','More students have bus passes','Pass holders may travel at different times.'],
        ['more bike racks','a shortage of spaces','Counts of bikes without a space when all racks are full','A new cycle path opened nearby','A new path tells us nothing about spare spaces.'],
        ['more library desks','a shortage of study places','A tally of students turned away when every desk is taken','Library visits increased','Visitors may simply be borrowing books.']
      ][i];
      return make('argument','Test the reason',`The council wants ${resource} because of ${problem}. Which evidence would best support the request?`,
        row(`Proposal • ${resource}`,`Reason • ${problem}`),need,[hard?weak:'The favourite colour of the students',hard?'A survey of how popular the idea sounds':'The date of the next meeting'],[
          `The argument depends on whether the school actually has a problem with ${problem}.`,
          hard?reason+' A popularity vote does not measure demand either.':'A colour preference or a meeting date cannot show how many people need help.',
          `${need} would show how often the current facilities fall short.`]);
    }
    case 'sets':{
      const [x,y,z]=[['kites','gifts','red'],['roses','prizes','white'],['trains','models','electric'],['novels','donations','new']][i];
      const some=hard&&i%2===0;
      return make('sets','Track “all” and “some”','In this collection, what can you conclude?',
        row(`${some?'Some':'All'} ${x} are ${y}.`,`${hard&&!some?'Some':'All'} ${y} are ${z}.`),
        !hard?`All ${x} are ${z}.`:some?`Some ${x} are ${z}.`:`We cannot tell whether any ${x} are ${z}.`,
        [hard?`All ${x} are ${z}.`:`All ${y} are ${x}.`,`No ${x} are ${z}.`],[
          `${some?'At least one of the':'All the'} ${x} ${some?'belongs':'belong'} to the group of ${y}.`,
          hard&&!some?`Only some ${y} are known to be ${z}.`:`Every item in the group of ${y} is ${z}.`,
          hard&&!some?`The ${z} items might all be other ${y}. We cannot be sure about the ${x}.`:
            some?`Those ${x} in the group are definitely ${z}. We need more information about the rest.`:`Both clues say “all”, so the property passes to all ${x}.`]);
    }
    case 'time':{
      const mm=12+i*3,rest=hard?43+i*4:22+i*5;
      if(hard){
        const deadline=16*60+mm,leave=16*60-rest;
        return make('rStart','Work back from arrival','When must the bus leave to arrive exactly on time?',
          row(`Journey • ${rest+mm} minutes`,`Arrival • ${clock(deadline)}`),clock(leave),[clock(leave+mm),clock(leave-5),clock(leave+10)],[
          `Go back ${mm} minutes from ${clock(deadline)} to 16:00.`,
          `${rest+mm} − ${mm} = ${rest} minutes of travel still to allow.`,
          `Go back ${rest} minutes from 16:00. The bus must leave at ${clock(leave)}.`]);
      }
      return make('tElapsed','Cross the hour','How many minutes are there between these two activities?',
        row(`Training ends at ${clock(600-mm)}`,`The bus leaves at ${clock(600+rest)}`),mm+rest,[rest,mm+rest+10,60-mm+rest],[
        `From ${clock(600-mm)} to 10:00 takes ${mm} minutes.`,`From 10:00 to ${clock(600+rest)} takes ${rest} minutes.`,`${mm} + ${rest} = ${mm+rest} minutes.`]);
    }
    case 'number':{
      const x=5+i*2,n=3+i,k=i+2,u=x*n+k;
      if(hard)return make('vBalance','Balance two expressions','Both sides have the same value. What is x?',
        strip([`${n+2}x + ${k}`,'=',`2x + ${u}`]),x,[x+1,x-2,x*2],[
          `Subtract 2x from both sides. Now ${n}x + ${k} = ${u}.`,
          `Take ${k} from each side. That leaves ${n}x = ${u-k}.`,
          `Divide by ${n}. With x = ${x}, both sides equal ${u+2*x}.`]);
      const count=2*x+k;
      return make('rPair','Make equal piles','How many cards are in the smaller pile?',
        row(`Two piles contain ${count} cards altogether.`,`One pile has ${k} more than the other.`),x,[x+k,x+1,count-k],[
        `Remove the ${k} extra cards. There are ${count-k} cards left.`,`The piles are equal now. The smaller pile has not changed.`,`${count-k} ÷ 2 = ${x}. Check by adding ${x} and ${x+k}.`]);
    }
    case 'rate':{
      const n=i+2,v=hard?32+i*6:3+i,m=n+3;
      if(hard)return make('vSpeed','Keep speed constant',`A train covers ${v*n} km in ${n} hours. How far will it travel in ${m} hours at this speed?`,
        row(`${n} hours → ${v*n} km`,`${m} hours → ? km`),v*m,[v*n+3,v*(m-1),v*m+n],[
          `${v*n} ÷ ${n} = ${v} km in one hour.`,`Each of the ${m} hours accounts for the same ${v} km.`,`${v} × ${m} = ${v*m} km. An extra 3 hours adds ${3*v} km.`]);
      return make('vRate','Find the price of one',`What will ${m} identical notebooks cost at the same price per book?`,
        row(`${n} notebooks cost $${n*v}`,`${m} notebooks cost ?`),'$'+m*v,['$'+v,'$'+(v*n+3),'$'+(m*v+v)],[
          `$${v*n} ÷ ${n} = $${v} per notebook.`,`${m} × $${v} = $${m*v}.`,`Check the original purchase. ${n} × $${v} = $${n*v}.`]);
    }
    case 'data':{
      const v=12+2*i,n=i+2,x=3+i;
      if(hard)return make('vMissingMean','Recover the missing score',`Four scores have a mean of ${v}. What is the missing score?`,
        strip([v-x,v+1,v+2,'?']),v+x-3,[v+7,v-1,v+x],[
          `The four scores must add to 4 × ${v} = ${4*v}.`,
          `${v-x} + ${v+1} + ${v+2} = ${3*v-x+3}.`,
          `${4*v} − ${3*v-x+3} = ${v+x-3}. Dividing the completed total by 4 gives ${v}.`]);
      const books=x*n,total=books+v;
      return make('tBarMissing','Read the key',`Blue and Gold read ${total} books in all. How many did Gold read?`,
        row('Blue • '+'▰ '.repeat(x),'Gold • ?','Each block represents '+n+' books'),v,[total-x,books+1,total+n],[
          `The total of ${total} already includes both teams.`,
          `Blue has ${x} blocks worth ${n} books each. That is ${x*n} books.`,
          `Gold read the other ${total} − ${books} = ${v} books.`]);
    }
    case 'probability':{
      const n=4+i,m=5+2*i,r=hard?2:1;
      const f=(b,t)=>b+'/'+t;
      return make(hard?'vNoReplace':'rKeep','Draw without replacement',
        `A bag holds the counters shown. ${hard?'Two blue counters are':'One blue counter is'} taken out and kept. What is the chance of drawing blue next at random?`,
        row(n+' blue',m+' gold'),f(n-r,n+m-r),[f(n,n+m),f(n-r,n+m),f(n,n+m-r)],[
          `${n} − ${r} = ${n-r} blue counters remain.`,`The total also drops from ${n+m} to ${n+m-r}. The ${m} gold counters stay.`,
          `Each counter is equally likely. ${n-r} of ${n+m-r} are blue, so the chance is ${f(n-r,n+m-r)}.`]);
    }
    case 'visual':{
      const compass=['↑','→','↓','←'],words=['up','right','down','left'];
      const turns=hard?[[3,-2],[2,1],[-3,1],[3,2]][i]:[i%2===0?1:-1];
      const turn=t=>Math.abs(t)+' quarter turn'+(Math.abs(t)>1?'s':'')+(t>0?' clockwise':' anticlockwise');
      const actions=turns.flatMap(t=>Array(Math.abs(t)).fill(Math.sign(t)));
      let p=i;const trace=actions.map(t=>compass[p=numeral(p+t,4)]);
      return make(hard?'tTurn':'zTurn','Follow the turns','Which way will the arrow point after all the turns?',
        strip([compass[i]])+row(...turns.map(turn)),compass[p],compass.filter((_,j)=>j!==p),[
          `The arrow starts pointing ${words[i]}.`,`Trace one quarter turn at a time. ${[compass[i],...trace].join('  ')}`,
          `After ${actions.length} quarter turns, the last arrow points ${words[p]} ${compass[p]}.`]);
    }
    case 'cube':{
      const n=[[4,2,5,1,6,3],[6,1,2,4,3,5],[2,4,1,5,3,6],[3,6,4,5,2,1]][i].slice();
      if(hard)n.reverse();
      const xy=[[1,1],[1,0],[2,1],[1,2],[0,1],hard?[1,3]:[3,1]];
      const cells=xy.map(([x,y],j)=>box(4+42*x,4+42*y,41,41,j?'#fff':blue)+label(24+42*x,30+42*y,n[j],j?'#152a49':'white')).join('');
      return make('vNet','Fold the net',`Which number will be opposite the blue face (${n[0]}) when this net folds into a cube?`,
        diagram(`Centre ${n[0]}. Top ${n[1]}, right ${n[2]}, bottom ${n[3]}, left ${n[4]}. ${n[5]} extends ${xy[5][1]===3?'below the bottom':'beyond the right'}.`,xy[5][1]===3?134:176,xy[5][1]===3?176:134,cells),n[5],[n[4],n[2],n[3]],[
          `Keep ${n[0]} flat as the base.`,`Faces ${n.slice(1,5).join(', ')} each share an edge with ${n[0]}. They fold up to form the walls.`,
          `Face ${n[5]} folds over the top, opposite ${n[0]}.`]);
    }
    case 'ocfigures':{
      const cells=['★','☀','▲','◆','●','♥','■','✚','☾'];
      const moves=(hard?[[1,-3,-1,-1,3,3],[-3,1,3,3,-1,-1],[-1,3,1,1,-3,-3],[3,-1,-3,-3,1,1]]:
        [[1,-3],[-3,-1],[-1,3],[3,1]])[i];
      const symbols={'1':'→','-1':'←','3':'↓','-3':'↑'};
      const steps=moves.map(m=>symbols[m]);
      let end=4;const path=moves.map(m=>cells[end+=m]);
      const grid=cells.map((s,j)=>box(j%3*40+2,Math.floor(j/3)*40+2,39,39,'white')+label(21+j%3*40,27+Math.floor(j/3)*40,s,j===4?blue:'#23394f')).join('');
      return make('yRoute','Trace a path','Start at the blue dot. Follow the arrows in order. Which symbol do you land on?',
        diagram('Three by three grid. Rows are star, sun, triangle. Diamond, blue dot, heart. Square, plus, moon.',124,124,grid)+strip(steps),
        cells[end],[cells[(end+2)%9],cells[(end+5)%9],cells[(end+1)%9]],[
          'Begin in the centre square. Keep the grid still.',
          steps.map((s,j)=>s+' '+path[j]).join('   '),
          `The last move takes you to row ${Math.floor(end/3)+1}, column ${end%3+1}. The symbol is ${cells[end]}.`]);
    }
    case 'symmetry':{
      const x=[0,2,1,0][i],y=[1,2,0,2][i],mirror=hard?4:3;
      const reflected=2*mirror-x,cols=hard?9:6;
      const correct=hard?reflected:reflected-1;
      const nearby=!hard&&correct===mirror?correct+1:correct-1;
      const options=[[correct,y],[correct,(y+1)%3],[nearby,y],[nearby,(y+2)%3]];
      const index=(i+1)%4;options.unshift(...options.splice(4-index));
      let body='',gridLines='';
      const point=(j,r)=>hard?'('+j+', '+(2-r)+')':'row '+(r+1)+', column '+(j+1);
      for(let r=0;r<3;r++){
        for(let j=0;j<cols;j++){
          const px=22+32*j,py=6+32*r,source=x===j&&r===y;
          const choice=options.findIndex(([a,b])=>a===j&&b===r);
          if(!hard)body+=box(px,py,31,31,source?blue:'#fff');
          else gridLines+=`<path d="M${px+16} 22V86 M38 ${py+16}H294" stroke="#b4c9da"/>`;
          if(source&&hard)body+=`<circle cx="${px+16}" cy="${py+16}" r="6" fill="${blue}"/>`;
          if(!hard&&choice>=0)body+=label(px+15,py+21,tags[choice]);
          if(hard&&r===2)body+=label(px+16,108,j);
        }
        if(hard)body+=label(12,27+32*r,2-r);
      }
      const axis=22+32*mirror+(hard?16:0);
      body+=`<path d="M${axis} 1V99" stroke="#b44819" stroke-width="3" stroke-dasharray="6 3"/>`;
      const alt=hard?`Point ${point(x,y)}. Mirror x = 4.`:`Blue tile ${point(x,y)}. Mirror after column 3. `+options.map(([a,b],j)=>tags[j]+' '+point(a,b)).join('. ');
      const choices=hard?options.map(([a,b])=>point(a,b)):tags;
      return make(hard?'vReflect':'zMirror','Reflect across a line',hard?'Reflect the blue point across x = 4. What are its new coordinates?':'Which letter marks the reflection of the blue tile across the dashed line?',
        diagram(alt,hard?315:235,114,gridLines+body),choices[index],choices.filter((_,j)=>j!==index),hard?[
          'The vertical mirror is at x = 4.',`From x = ${x} to the mirror is 4 − ${x} = ${4-x} spaces.`,
          `Go ${4-x} spaces past 4 and keep the height ${2-y}. The point lands at ${point(correct,y)}.`]:[
          `Stay in row ${y+1}, counting from the top.`,`Count from the mirror towards the left. The blue tile is number ${3-x}.`,
          `Count ${3-x} tiles to the right of the line in the same row. You reach ${tags[index]}.`]);
    }
    case 'visualpatterns':{
      const block=hard?[i,(i+1)%4,(i+3)%4]:[i,(i+2)%4];
      const gap=hard?[1,0,2,1][i]:0;
      const seq=hard?[...block,...block.map((v,j)=>j===gap?-1:v),...block]:[...block,...block,-1];
      const target=shapes[block[gap]],phrase=block.map(x=>shapes[x]).join(', ');
      return make(hard?'kTriple':'kPattern','Find the repeating block',hard?'The same three shapes repeat. Which shape fills the gap?':'Which shape comes next if this pair keeps repeating?',
        figures(seq),target,shapes.filter(s=>s!==target),[
          `Read the first ${block.length} shapes. They are ${phrase}.`,
          `The next block follows the same order. Position ${gap+1} holds a ${target}.`,
          `Put a ${target} in the gap. Reading in blocks gives ${phrase} each time.`]);
    }
    case 'figurematch':{
      const ref=hard?[i,(i+2)%4,(i+1)%4,i,(i+3)%4]:[i,(i+1)%4,(i+2)%4];
      const pos=hard?[1,3,2,1][i]:[0,2,1,2][i];
      const o=ref.slice();o[pos]=-1;
      const answer=shapes[ref[pos]];
      return make('figurematch','Match positions','The second strip must be an exact copy of the first. Which shape is missing?',
        figures(ref)+figures(o),answer,shapes.filter(s=>s!==answer),[
          'Read left to right. The top strip is '+ref.map(x=>shapes[x]).join(', ')+'.',
          `The gap is in position ${pos+1}. Look directly above it in the first strip.`,
          `Insert a ${answer}. Every column now contains two matching shapes.`]);
    }
    case 'figureodd':{
      const index=(3+i+offset)%4;
      const patterns=tags.map((_,j)=>{
        const n=(i+j)%4, next=(n+1)%4,other=(n+2)%4;
        return hard?[n,next,other,j===index?other:next,n]:[n,j===index?other:n,next];
      });
      return make('figureodd','Test a common rule',hard?'Three strips read the same forwards and backwards. Which one breaks that rule?':'In three strips the first two shapes match. Which strip is different?',
        group(patterns.map(p=>figures(p,true))),tags[index],tags.filter((_,j)=>j!==index),[
          'Ignore colour. Compare the shapes from left to right.',
          hard?'For a mirror pattern, positions 1 and 5 must match, and positions 2 and 4 must match.':'Look for two identical shapes at the start of each strip.',
          `In ${tags[index]}, the ${hard?'second and fourth':'first and second'} shapes are different. Check the other three strips to confirm the rule.`]);
    }
    case 'shapecount':{
      const counts=hard?[[3,4],[4,2],[4,5],[5,3]][i]:[[2,2],[2,3],[3,3],[2,4]][i];
      const [r,col]=counts;
      let body='';
      for(let y=0;y<r;y++)for(let j=0;j<col;j++)body+=`<rect x="${2+32*j}" y="${2+32*y}" width="32" height="32" stroke="#204d74" fill="${(j+y)%2?'#d5f0ff':'#fff2ce'}"/>`;
      const parts=Array.from({length:r},(_,j)=>Math.max(0,(r-j)*(col-j))).filter(Boolean);
      const total=parts.reduce((x,y)=>x+y,0);
      return make('kSort','Count by size','How many squares of all sizes are outlined by the grid lines?',
        diagram(`${r} rows of ${col} square tiles`,4+32*col,4+32*r,body),total,[parts[0],total+1,total+parts[1]+1],[
          `Count single squares first. There are ${r} × ${col} = ${r*col}. A long rectangle does not count.`,
          parts.slice(1).map((v,j)=>`For size ${j+2} × ${j+2}, the top left corner has ${r-j-1} rows and ${col-j-1} columns to choose from, giving ${v}.`).join(' '),
          `Add the groups once each. ${parts.join(' + ')} = ${total} squares.`]);
    }
    default: throw new Error('Unknown thinking topic '+topic);
  }
}
