// Every pose is a function of the vocal timeline, including after a seek.
(() => {
  const ink='#102555', green='#007564', purple='#4435b8', gold='#ffb83e';
  const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>.5-.5*Math.cos(Math.PI*clamp(x));
  const lerp=(a,b,t)=>a+(b-a)*ease(t);
  const txt=(x,y,s,size=40,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="900" font-size="${size}" fill="${c}">${s}</text>`;
  const box=(x,y,w,h,c,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line=(x,y,a,b,c,w=6)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const pic=(name,x,y,w)=>`<image href="assets/k-maths/art/${name}.webp?v=2" x="${x-w/2}" y="${y-w/2}" width="${w}" height="${w}"/>`;
  const turn=(s,x,y,a)=>`<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let previous='';
  window.drawMathSong=(svg,s,j,p)=>{
    const q=Math.round(p*60);
    const key=[s,j,q].join('/');
    if (key===previous) return;
    previous=key;
    p=q/60;
    const t=reduced.matches ? 1 : p;
    const beat=n=>Math.min(n-1,Math.floor(n*p));
    const wave=i=>reduced.matches?0:Math.sin(6.28*t+i);
    const label=(x)=>txt(340,278,x,44,green);
    let scene='';
    if(s===4){
      const gap=j>=10&&j<=13, hide=j===10||j===11;
      const focus=[beat(5),4,3,p<.7?3:2,p<.5?2:3,3,p<.6?3:4,4,4,p<.5?3:4,2,2,beat(5),2,p<.5?2:3,3][j];
      scene=loop(5,i=>{
        const x=100+i*120,hit=i===focus;
        return pic('star',x,65-(hit?8*wave(0):0),hit?82:60)+box(x-48,120,96,90,hit?purple:'#fff',18)+txt(x,184,hide&&i===2?'?':i+(gap?6:1),55,hit?'white':ink);
      })+label(gap?(hide?'7   ?   9':'7   8   9'):j===3?'3  ←  4':j<2?'1   2   3   4   5':j===2?'3   4   5':'4  →  5');
    } else if(s===5){
      const beds=j<6?2:j<12?3:4;
      scene=loop(4,i=>{
        const x=103+i*158,y=82+wave(i)*4;
        const bear=dot(x-32,y-29,18,'#8f512a')+dot(x+32,y-29,18,'#8f512a')+dot(x,y,45,'#bb7541')+dot(x,y+12,20,'#ffdab0')+dot(x,y+5,7,'#593126')+box(x-36,y+38,72,25,'#467fc6');
        const bed=box(x-61,149,122,63,'#925434')+box(x-56,144,112,48,'white')+box(x-56,162,112,35,'#dd5c48');
        return (i<3?bear:'')+(i<beds?bed:'');
      })+label(beds===2?'3 bears   ·   2 beds':beds===3?'3 bears   ·   3 beds':'3 bears   ·   4 beds');
    } else if(s===6||s===7){
      const adding=s===6, start=j<6?0:j<12?6:12;
      const [a,b]=adding?(start===0?[2,3]:start===6?[5,3]:[8,2]):(start===0?[5,2]:start===6?[8,3]:[5,5]);
      const result=adding?a+b:a-b;
      const phase=clamp(j-start-((start===12&&adding)?0.44:1)+p);
      const count=a+(adding?1:-1)*Math.round(phase*b);
      const total=Math.max(a,result);
      scene=loop(total,i=>{
        const k=i-Math.min(a,result);
        const change=k<0?0:ease(phase*b-(adding?k:b-1-k));
        const shift=k<0?0:(adding?1-change:change);
        const cols=total<=5?total:5;
        const x=340+(i%cols-(cols-1)/2)*114+shift*700;
        const y=(total<=5?114:62+Math.floor(i/5)*101)+wave(i)*7;
        const counting = j === 9 ? (adding ? 5+beat(3) : 6-beat(3)) : j === 3 && adding ? beat(5) : -1;
        const size = i === counting ? 108 : 89;
        return pic('fish',x,y,size);
      })+label(phase===0?a:phase<1?count:a+(adding?' + ':' − ')+b+' = '+result);
    } else if(s===8){
      const base=[10,10,9,9,9,9,8,8,7,7,7,7,6,5,10,10][j];
      const fill=[3,5,7,9,11,12,13].includes(j);
      const lit=base+(fill?Math.round(p*(10-base)):0);
      scene=box(65,10,550,210,'#213058',24)+loop(10,i=>{
        const x=96+104*(i%5),y=27+95*Math.floor(i/5);
        return box(x,y,72,80,i<lit?'#ffe38b':'#48587d',7)+line(x+36,y,x+36,y+80,'#23365c',5)+line(x,y+40,x+72,y+40,'#23365c',5);
      })+label(base+' + '+(fill && lit===10||j>13?10-base:'?')+' = 10');
    } else if(s===9){
      const plates=j<8?2:3;
      const dealt=[0,0,0,0,0,2,4,6,0,0,0,2,3,5,6,6][j];
      const take=[4,5,6,10,12].includes(j)?2:[11,13].includes(j)?1:0;
      const center=i=>340+(i-(plates-1)/2)*(plates===2?290:212);
      scene=loop(plates,i=>`<ellipse cx="${center(i)}" cy="172" rx="${plates===2?128:94}" ry="52" fill="#fff" stroke="#7e9dd4" stroke-width="6"/>`);
      scene+=loop(6,i=>{
        const amount=clamp(dealt+take*t-i);
        const x=center(i%plates)+(Math.floor(i/plates)-(6/plates-1)/2)*70;
        return pic('apple',lerp(110+92*i,x,amount),lerp(51,158,amount),65);
      })+label(dealt===6?(plates===2?'3 + 3 = 6':'2 + 2 + 2 = 6'):plates+' plates');
    } else if(s===10){
      const circle=j<4,tri=j>=6&&j<10,square=j===10||j===11;
      const pts=tri?[[340,24],[472,211],[208,211]]:square?[[244,20],[436,20],[436,212],[244,212]]:[[189,32],[491,32],[491,201],[189,201]];
      const shape=circle?'<circle cx="340" cy="118" r="98"':`<polygon points="${pts.join(' ')}"`;
      scene=shape+' fill="#fff" stroke="#c3c7fb" stroke-width="10"/>'+shape+` fill="none" stroke="${green}" stroke-width="10" pathLength="100" stroke-dasharray="${100*t} 100"/>`;
      if(!circle)scene+=pts.map(([x,y],i)=>dot(x,y,i===beat(pts.length)?15:9,gold)).join('');
      scene+=label(circle?'Circle  ·  0 corners':tri?'Triangle  ·  3 sides':square?'Square  ·  4 sides':'Rectangle  ·  4 sides');
    } else if(s===11){
      if(j<10){
        const cube=j===2||j===3,can=j>=6;
        const x=cube||j===6||j===8?340:lerp(170,510,j%2?1-t:t);
        scene=turn(pic(cube?'cube':can?'cylinder':'ball',x,120,198),x,120,cube?wave(0)*6:can?([7,9].includes(j)?90:0):360*t)+label(cube?'Cube':can?'Cylinder':'Sphere');
      } else {
        const below=j===12||j===13, inside=j>=14;
        const y=below?17:117;
        scene=box(210,y,260,105,'#a96837')+pic('ball',340,below?178:inside?(j===14?lerp(56,170,t):178):58,92)+box(210,y+31,260,82,'#e6a859',6)+box(324,y+31,32,82,'#f6d495',3)+label(below?'Below':inside?'Inside':'Above');
      }
    } else if(s===12){
      const unit=j<6?['Clap','Tap']:j<12?['Clap','Clap','Tap']:['Clap','Tap','Stamp'];
      const seq=unit.concat(unit),gap=[2,8,14].includes(j);
      const active=gap?seq.length-1:[3,9,15].includes(j)?seq.length-1:beat(seq.length);
      scene=seq.map((word,i)=>{
        const x=340+(i-(seq.length-1)/2)*101;
        const art={Clap:'star',Tap:'ball',Stamp:'apple'}[word];
        const missing=gap&&i===active;
        return box(x-48,43,96,145,i===active?purple:'white',16)+(missing?txt(x,121,'?',56,'white'):pic(art,x,98,72)+txt(x,165,word,26,i===active?'white':ink));
      }).join('')+label(gap?'What comes next?':seq[active]);
    } else if(s===13){
      const tower=j>=12;
      scene=[5,3].map((n,k)=>{
        const c=k?'#3778d8':'#cf4148',y=25+104*k;
        if(tower)return loop(n,i=>box(195+216*k,188-43*i,65,43,c,4))+txt(228+216*k,278,n,42);
        return box(80,y,90*n,41,c,5)+loop(n,i=>box(80+i*90,y+42,90,48,j===4&&i>beat(n)?'#cccfe3':'#ffcf65',3)+txt(125+i*90,y+78,i+1,30))+txt(80+n*90+43,y+60,n,41);
      }).join('')+label(tower?'Taller':'5 − 3 = 2');
    } else if(s===14){
      if(j<6){
        const dy=j<2?0:34*ease(j===2?t:1);
        scene=box(328,138,24,87,ink)+line(180,157+dy,500,157-dy,green,12)+dot(340,157,14,gold);
        for(const side of [-1,1]){
          const x=340+160*side,y=157-side*dy;
          scene+=box(x-80,y-8,160,16,ink)+pic(side<0?'apple':'feather',x,y-60,98);
        }
        scene+=txt(180,275,'Heavier',37,green)+txt(500,275,'Lighter',37,green);
      }else{
        const [a,b]=[[0,0],[0,.5],[.5,1],[1,1],[1,0],[1,1],[1,.5],[.5,.5],[.5,0],[0,0]][j-6];
        const fill=j===10?[1,.5,0][beat(3)]:lerp(a,b,t);
        scene=box(227,224-fill*200,226,fill*200,'#43b6ed',0)+'<path d="M225 22 V225 H455 V22" stroke="#193d6d" stroke-width="8" fill="none"/>'+line(225,125,263,125,ink,5)+label(fill===1?'Full':fill===.5?'Half full':fill===0?'Empty':'');
      }
    } else if(s===15){
      const hr=j<6?3:j<12?6:9;
      const moving=(j===6 || j===12) && t<1;
      const hourAngle=30*(moving ? hr-3+3*ease(t) : hr);
      const minuteAngle=moving ? 1080*ease(t) : 0;
      scene=dot(340,115,111,green)+dot(340,115,104,'white')+loop(12,i=>txt(340+85*Math.sin(i*Math.PI/6),124-85*Math.cos(i*Math.PI/6),i||12,25))+turn(line(340,115,340,43,purple,8),340,115,minuteAngle)+turn(line(340,115,340,62,'#d14a24',11),340,115,hourAngle)+dot(340,115,9,ink);
      scene+=label(moving?'Tick, tock':j===10?beat(6)+1:hr+' o’clock');
    } else if(s===16){
      if(j<6){
        const order=j===1||j===2||j===3?[0,2,4,1,3,5]:j===5?[0,4,1,2,5,3]:[0,1,2,3,4,5];
        scene=loop(6,i=>{
          const pos=lerp(i,order[i],j===1||j===5?t:1),x=90+100*pos;
          const c=i===1||i===4?'#2866ce':'#dc4141';
          return i===2||i===5?dot(x,115+wave(i)*6,40,c):box(x-39,76,78,78,c,4);
        })+label(j>=4?'Colour':'Shape');
      }else{
        scene=['star','apple','ball'].map((a,i)=>{
          const n=[4,2,3][i],y=44+i*76;
          const count=[0,4,6][i];
          return box(112,y-36,450,72,(j===12&&i===0)||(j===13&&i===1)?'#ffdf92':'white')+loop(n,k=>pic(a,170+k*86,y, j===11 && beat(9)===count+k ? 76 : 60))+txt(514,y+14,n);
        }).join('')+label(j===11?(p<.8?beat(9)+1:'4 + 2 + 3 = 9'):j===12?'Most votes':j===13?'Fewest votes':'1 picture = 1 vote');
      }
    }
    svg.innerHTML=scene;
  };
})();
