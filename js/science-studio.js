// Illustrations share the audio player's clock. All motion is a function of
// the current clip and its progress, so even a backwards seek is reproducible.
(() => {
  'use strict';
  const {PI,sin,cos,max,min,abs,sqrt}=Math;
  const clamp=n=>min(1,max(0,n));
  const mix=(a,b,k)=>a+(b-a)*k;
  function ease(x){x=clamp(x);return x*x*(3-2*x);}
  function noise(i){const n=sin(i*78.233+4)*43758.5453;return n-Math.floor(n);}
  const titles={
    pollen:'How does a bee carry pollen?',fruit:'Where do seeds grow?',
    scatter:'How far can a seed travel?',chain:'Where does the energy go?',
    'chart 5 2':'Where do bees visit more often?',
    melt:'How does water change state?',flow:'Does the amount of water change?',
    rain:'What happens to a puddle?',mix:'What happens when we stir?',
    bend:'Which material bends?',light:'What makes a shadow?',
    beam:'Can you change the size of a shadow?',sound:'What makes a bell ring?',
    magnet:'What can a magnet pull?',surface:'How far will it roll?'
  };
  // Some old illustrations were shared between experiments with different objects.
  const specific={
    'chart 5 2':['A garden survey'],light:['Make a shadow','Let light through'],
    bend:['Test a property','Test flexibility','Bend it'],
    fruit:['Making new plants'],scatter:['Seed travel','Travelling seeds','Seed structures','Plant structures']
  };
  const has=([key,name])=>Object.hasOwn(titles,key)&&(!specific[key]||specific[key].includes(name));
  let meadow;
  function mount(canvas,[key,name],side){
    const c=canvas.getContext('2d',{alpha:false}),B=!!side;
    let w=0,t=0,dead=false,small=false;
    const phase=(start,end)=>ease((t-start)/(end-start));
    function local(x,y,scale,angle,fn){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);fn();c.restore();
    }
    function paint(fill,stroke,width=1,path){
      if(fill){c.fillStyle=fill;path?c.fill(path):c.fill();}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;path?c.stroke(path):c.stroke();}
    }
    function shape(d,...args){paint(args[0],args[1],args[2],new Path2D(d));}
    function oval(x,y,a,b,fill,stroke,size=1,angle=0){
      c.beginPath();c.ellipse(x,y,a,b,angle,0,2*PI);paint(fill,stroke,size);
    }
    function box(x,y,a,b,r,...args){
      c.beginPath();c.roundRect(x,y,a,b,r);paint(...args);
    }
    function line(points,color,size){
      c.beginPath();c.moveTo(points[0],points[1]);
      for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
      paint(null,color,size);
    }
    function tones(g,colors){colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;}
    const vertical=(y,h,...colors)=>tones(c.createLinearGradient(0,y,0,y+h),colors);
    const horizontal=(x,d,...colors)=>tones(c.createLinearGradient(x,0,x+d,0),colors);
    const glow=(x,y,r,...colors)=>tones(c.createRadialGradient(x,y,0,x,y,r),colors);
    function halo(x,y,r,color){oval(x,y,r,r,glow(x,y,r,color,color.slice(0,7)+'00'));}
    function shadow(x,y,r,h=15){
      c.save();c.translate(x,y);c.scale(1,h/r);halo(0,0,r,'#07102eb0');c.restore();
    }
    function arrow(x,y,X,Y,col='#ffdb65',size=5){
      const a=Math.atan2(Y-y,X-x);
      line([x,y,X,Y],col,size);
      for(const k of [-.57,.57])line([X-3.7*size*cos(a+k),Y-3.7*size*sin(a+k),X,Y],col,size);
    }
    function text(str,x,y,size,col){
      c.font='800 '+size+'px Nunito, system-ui, sans-serif';
      c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';
      c.fillText(str,x,y);
    }
    function tag(str,x,y,X,Y,accent='#fff'){
      const size=small?30:26;
      c.save();c.font='800 '+size+'px Nunito, system-ui, sans-serif';
      const r=c.measureText(str).width/2+18;
      x=min(w-r-10,max(r+10,x));
      if(X!=null){
        line([x,y,X,Y],'#0b234c88',6);line([x,y,X,Y],accent,3);
        oval(X,Y,6,6,accent,'#19284d99',2);
      }
      c.shadowColor='#07102466';c.shadowBlur=6;c.shadowOffsetY=2;
      box(x-r,y-25,2*r,50,24,'#081e3aec','#ffffff7a',1.5);
      c.shadowColor='transparent';text(str,x,y+1,size,accent);c.restore();
    }
    function garden(flowers=false){
      box(0,0,w,400,0,vertical(0,400,'#ffde79','#688e33','#245d2b'));
      if(meadow?.naturalWidth){
        const sw=min(1536,w*1.28),sh=min(506,sw*400/w);
        c.drawImage(meadow,(1536-sw)/2,flowers?509-sh:515,sw,sh,0,0,w,400);
      }
    }
    function bee(x,y,s,flight,load){
      shadow(x,277,80*s,12*s);
      local(x,y,s,.19-.27*flight,()=>{
        const dark='#251725',gold='#ffc143';
        // Legs and antennae
        for(let i=0;i<3;i++){
          const a=i*29-25,lift=flight*(8+i*4);
          line([a,6,a-7,30,a-22+i*20,50-lift,a-14+i*20,51-lift],dark,5);
        }
        for(let i=0;i<2;i++){
          shape('M55 -9 Q'+(57+i*13)+' -43 '+(72+i*16)+' -43',null,dark,3);
          oval(72+i*16,-43,4,3,dark);
        }
        oval(-33,0,57,34,vertical(-34,68,'#ffec95','#ffae13','#ae4c09','#662702'));
        c.save();c.clip();
        for(let i=0;i<3;i++){
          const dx=-85+29*i;
          shape(`M${dx} -40 q-18 40 6 80 h18 q-23 -40 -4 -80Z`,vertical(-30,64,'#805336','#211729','#160f1c'));
        }
        c.restore();
        oval(53,0,27,26,glow(47,-14,42,'#70534c','#291e27','#100e18'));
        oval(11,-2,37,39,glow(-1,-17,52,'#fff39b','#fca91c','#753315'));
        for(let i=0;i<200;i++){
          const a=i*2.4,r=29+noise(i)*8;
          line([11+r*cos(a),r*sin(a),11+(r+6)*cos(a),(r+6)*sin(a)],sin(a)<0?'#ffe88caa':'#9a4e1b88',1.5);
        }
        for(const k of [1,0]){
          local(10,-24,k ? 0.82:1,.04+k*.71+flight*.42*sin(t*180),()=>{
            const d='M0 0 C-21 -62 -96 -80 -101 -49 Q-106 -11 0 0Z';
            shape(d,vertical(-59,64,'#ffffffed','#caf5ffe6','#8dddf7a8'),'#fffeea',3);
            shape('M0 0 Q-55 -23 -98 -52 M-35 -15 l-16 -33 M-58 -29 l-28 5 M-51 -48 l-33 -10',null,'#558397ac',1.6);
          });
        }
        for(let i=0;i<22&&load>.02;i++){
          const a=2.4*i,r=15*sqrt(i/22);
          oval(-7+r*cos(a)*1.4,31+r*sin(a),6*load,6*load,'#ffcd18','#bc5a04',1.3);
          oval(-9+r*cos(a)*1.4,29+r*sin(a),2.4*load,2.4*load,'#fff39e');
        }
      });
    }
    function flowers(){
      garden(true);
      const a=w/2-250,b=w/2+250,s=small ? 0.8:1;
      const h=min(506,1536*400/w),bed=400-400*186/h;
      const arrive=phase(.02,.30),leave=phase(.46,.84),drop=phase(.34,.53);
      const fly=B?arrive:leave,hover=B?phase(.58,.76):1-arrive;
      const x=max(101*s,min(w-90*s,mix(a,b,fly)-13+(B?hover*32:-hover*66)));
      const y=max(110*s,bed-52*s-sin(fly*PI)*94-hover*83+sin(51*t)*4);
      const load=B?1-drop*.86:phase(.24,.43);
      if(fly>.03){
        c.save();c.setLineDash([6,12]);
        shape(`M${a} ${bed-22} Q${w/2} ${bed-245} ${b} ${bed-22}`,null,'#fffdecbb',4);
        c.restore();
      }
      bee(x,y,s,max(hover,sin(PI*fly)),load);
      if(B)for(let i=0;i<16;i++){
        const k=ease(drop*1.6-noise(i)*.55);
        oval(b-20+noise(i+11)*33,bed-28+18*k+noise(i)*13,k*5,k*5,'#ffde27','#9d4800',1);
      }
      if(!B&&t<.27)tag('Bee',w*.62,55,x+44*s,y);
      else if(B&&drop>.45)tag(name==='Helping flowers'?'Stigma':'Pollen',w*.58,345,b-6,bed-6,'#ffe568');
      else tag('Pollen',w*.48,348,x-13*s,y+31*s,'#ffe568');
    }
    // A lit bench top and out-of-focus lab lights behind the experiment.
    function bench(dark=false){
      box(0,0,w,400,0,vertical(0,340,...dark?['#090e2c','#243267','#15516c']:['#0b4773','#279cbe','#b5f8ff']));
      for(let i=0;i<23;i++)halo(w*noise(i),noise(i+70)*300,24+noise(i+31)*76,dark?'#85a7ea28':'#ecffff52');
      box(0,313,w,87,0,vertical(313,87,...dark?['#24365a','#0c1b39','#142549']:['#c9faff','#8ed2e9','#397da4']));
      line([0,313,w,313],'#e5faff5a',2);
    }
    function vessel(x,W,H){
      const left=x-W/2,base=338,top=base-H;
      shadow(x,347,W*.75,25);
      box(left,top,W,H,18,horizontal(left,W,'#d9ffffaa','#ffffff21','#a3e7ff15','#f5ffff55','#a7e3ffd9'),'#edffff',4);
      oval(x,top+6,W/2,11,'#afe7fc49','#edffff',4);
      return ()=>{
        box(left+3,top+7,W-6,H-10,15,horizontal(left,W,'#deffff9f','#e3ffff16','#ffffff00','#cffaff21','#ffffffbb'),'#f8ffffac',2);
        line([left+12,top+19,left+12,base-25],'#ffffffc7',5);
        line([left+21,top+19,left+21,base-65],'#ffffff74',3);
        line([x+W/2-15,top+21,x+W/2-15,base-32],'#ffffff85',6);
        box(left+14,base-10,W-28,7,3,'#eeffffad');
      };
    }
    function water(x,W,H,motion=1){
      if(H<1)return;
      const level=327-H,left=x-W/2;
      box(left,level,W,H,9,vertical(level,H,'#57ecff','#10b5ee','#027acc','#034198'));
      oval(x,level,W/2,min(H,9),'#6ae4ff','#ccffff',2);
      for(let i=0;i<4;i++){
        const k=sin(t*19+i*1.4)*motion;
        oval(left+W*(.15+i*.23),level+2*k,W*.098,2,'#dffbffab');
      }
      for(let i=0;i<42;i++){
        const a=left+12+noise(17+i)*(W-24),b=320-((noise(i)+motion*t*.56)%1)*max(0,H-14);
        oval(a,b,1+noise(i+21)*3,1+noise(i+21)*3,'#c3f4ff36','#c5fbff94',1);
      }
    }
    function ice(x,bottom,k){
      if(k<.01)return;
      local(x,bottom,k,0,()=>{
        // Refracting faces, bubbles and fractures inside the ice.
        const outline='M-102 -10 Q-113 -14 -113 -33 L-113 -195 Q-113 -212 -93 -217 L-14 -235 Q-5 -237 6 -234 L99 -213 Q113 -208 113 -190 L113 -32 Q113 -17 97 -13 L13 -2 Q2 0 -12 -1Z';
        shape(outline,vertical(-237,237,'#ebffff','#55c4f4','#1f9aea','#b2ffff'),'#fff',5);
        c.save();c.clip(new Path2D(outline));
        shape('M-113 -207 L-2 -186 L-2 3 H-115Z',horizontal(-110,115,'#198ed3','#9beaff','#43a5ef','#0864b4'));
        shape('M-2 -186 L113 -209 L115 -4 L-2 3Z',horizontal(0,113,'#97e8fe','#dbffff','#59c5f3','#0685c3'));
        for(let i=0;i<62;i++){
          const a=224*noise(i)-112,b=-noise(i+71)*208;
          shape(`M${a} ${b} l${noise(i+19)*80-40} ${noise(i+16)*80} l${-noise(i+61)*45} ${noise(i+4)*47}Z`,i%2?'#0084d025':'#ffffff3a');
        }
        for(let i=0;i<140;i++){
          const r=.6+noise(i+39)**4*4;
          oval(noise(i)*200-100,-12-noise(i+80)*170,r,r,'#f4ffff63','#eeffffab',1);
        }
        shape('M-113 -209 L-3 -187 L110 -209 L0 -238Z','#d4fbffbd','#fbffff',4);
        shape('M-108 -192 V-39 Q-110 -16 -86 -16 L-8 -6 M-6 -183 L-4 -16 M7 -183 L7 -99 M101 -199 V-154 M12 -5 L89 -15',null,'#e2ffffcf',6);
        shape('M-90 -195 l56 11 M24 -201 l38 -9 M-98 -180 v93 M81 -27 l13 -4 v-37 M18 -168 L86 -182',null,'#fff',3);
        c.restore();
        for(const [a,b] of [[-100,-209],[0,-186],[96,-22]]){
          halo(a,b,29,'#ffffffee');
          shape(`M${a} ${b-20} l3 17 17 3 -17 3 -3 17 -3 -17 -17 -3 17 -3Z`,'#fff');
        }
      });
    }
    function freeze(){
      bench();
      const p=phase(.18,.63),frozen=B?1-p:p,x=w*.50,W=small?282:328;
      const h=155*(1-frozen**3);
      const finish=vessel(x,W,285);
      ice(x,327,frozen);
      c.save();c.globalAlpha=.78;water(x,W-12,h);c.restore();finish();
      const temperature=(B?1:-1)*Math.round(6*(phase(0,.2)+phase(.63,.86)-1));
      const tx=w*.128,color=temperature>0?'#ff6334':'#0091ff';
      const y=175-temperature*10;
      box(tx-19,80,38,205,18,'#fff','#7ccee8',4);
      for(let i=0;i<9;i++)line([tx-30,95+i*20,tx-(i===4?50:40),95+i*20],'#f5ffff',4);
      oval(tx,286,34,34,'white','#7ccee8',4);
      box(tx-8,y,16,284-y,8,color);
      oval(tx,285,24,24,glow(tx-9,276,30,'#fff',color,temperature>0?'#da2910':'#0054bc'));
      tag(temperature+' °C',tx,43);
      if(name==='Reversing a change'){
        const ax=w*.855;
        oval(ax,195,small?77:103,small?77:103,'#063865','#fff',4);
        for(let i=0;i<16;i++){
          const u=(i%4-1.5),v=Math.floor(i/4)-1.5;
          const a=ax+u*28+(1-frozen)*13*cos(t*31+i),b=195+v*28+(1-frozen)*14*sin(t*29+5*i);
          oval(a,b,10,10,glow(a-3,b-3,11,'#fff','#91f9ff','#0191eb'));
        }
        tag('Molecules',ax,64);
      }else{
        tag(B?'Warming':'Cooling',w*.855,58,null,null, B?'#ffe597':'#adfaff');
        for(let i=0;i<3;i++){
          const X=w*.85+(i-1)*32,Y=143+(B?-1:1)*sin(15*t+i)*11;
          arrow(X,B?Y+71:Y,X,B?Y:Y+71,B?'#ffdc78':'#d0ffff',6);
        }
      }
      tag(frozen>.9?'Solid ice':frozen<.09?'Liquid water':B?'Melting':'Freezing',x,365);
    }
    function pour(){
      bench();
      const both=key==='flow',W=both?(B?258:160):small?304:410,x=w/2;
      const level=both?216*(148/(W-12))**2:192;
      const amount=both ? 0.15+.85*phase(0,.43):1;
      const finish=vessel(x,W,272);
      water(x,W-12,amount*level);
      if(both){
        if(t<.43){
          box(x-12,-20,24,350-amount*level,8,horizontal(x-12,24,'#f1ffff','#48d4ff','#0886ee','#adffff'));
          oval(x,327-amount*level,35+8*sin(t*100),8,'#87edff','#fff',3);
        }
        tag(B?'Wide glass':'Tall glass',w*.16,55);
        tag('Same volume',x,364);
        tag(B?'Lower':'Higher',w*.83,200,x+W*.43,327-level*amount);
      }else{
        const stop=phase(.23,.45),a=x+sin(53*t)*68*(1-stop);
        local(a,270-stop*340,1,.23,()=>{
          box(-9,-275,18,267,8,horizontal(-9,18,'#557592','#fff','#a6cddc','#426683'));
          oval(0,0,24,42,horizontal(-24,48,'#344b75','#a3cbe4','#fff','#5484a4'),'#defaff',2);
        });
        const p=phase(.32,.64);
        for(let i=0;i<195;i++){
          const X=x+(noise(i)-.5)*(W-38)+sin(26*t+i)*8*(1-p);
          const Y=mix(151+noise(i+72)*144+sin(36*t+i)*9,318-noise(i+11)*10,p);
          const r=(B?4.4*(1-p):3.5)*(.6+noise(i+42)*.7);
          oval(X,Y,r,r,B?'#fff':'#f9c75f',B?'#ddffff':'#9b560e',B?0:1);
        }
        const what=B?name==='Soluble or insoluble?'?'Sugar':'Salt':'Sand';
        tag(what,w*.17,61);
        tag(p===0?'Stirring':p<.99?(B?'Dissolving':'Settling'):(B?'Dissolved':'Settled'),x,365);
      }
      finish();
    }
    function wood(x,y,W,H){
      box(x,y,W,H,6,vertical(y,H,'#ffda8f','#df964c','#b16427','#da8a42'),'#773615',2);
      for(let i=0;i<23;i++){
        const a=x+noise(i)*W*.5,b=y+5+noise(i+54)*(H-10);
        line([a,b,a+noise(i+24)*W*.48,b+sin(i)*3],i%2?'#ffd88c73':'#96360956',1+noise(i)*2);
      }
      line([x+4,y+4,x+W-4,y+4],'#ffedb6',3);
    }
    function optics(){
      bench(true);
      const block=key==='beam',clear=!B&&!block,card=name==='Let light through';
      const start=w*.21,end=w*.85,Y=189,reach=end-start;
      const k=block?mix(B ? 0.38:.75,B ? 0.75:.38,phase(.07,.53)):.49;
      const x=start+reach*k,H=block?37:55,W=block?34:small?35:52;
      const r=135,S=min(w*.109,127);
      const cy=Y+(block?0:116*(1-phase(.04,.36)));
      const top=(cy-H-Y)/k,bottom=(cy+H-Y)/k;
      const near=max(-r,min(r,top)),far=min(r,bottom);
      const beam=horizontal(start,reach,'#fffbdbee','#ffdf873f','#fff5b38c');
      shadow(end,353,S*1.23);
      box(end-7,290,14,60,5,'#637793');
      box(end-S*.73,343,1.46*S,12,6,'#788ba6');
      box(end-S-9,Y-158,2*S+18,316,14,vertical(31,316,'#dce6ef','#687788','#b1bdcd'));
      box(end-S,Y-150,2*S,300,9,vertical(39,300,'#b7c2da','#536279'));
      // Project onto the screen; stop light rays at its surface. Clip the
      // occluded cone using similar triangles from the torch's optical centre.
      oval(end,Y,S*.9,r,glow(end,Y,151,'#fff','#fffbd0','#ffdf73'),'#fff7ba',3);
      if(!clear&&near<far){
        c.save();c.clip();
        const R=min(S*.68,H/k*.49);
        box(end-R,Y+near,R*2,far-near,5,vertical(Y+near,far-near,'#262846','#10132b','#282843'));c.restore();
      }
      const cone=new Path2D(`M${start} ${Y} L${end} ${Y-r} L${end} ${Y+r}Z`);
      c.save();c.clip(cone);
      c.fillStyle=beam;
      if(clear)c.fill(cone);
      else{
        shape(`M${start} 0 H${end} V${Y+top} L${x} ${cy-H} V${cy+H} L${end} ${Y+bottom} V400 H${start}Z`,beam);
      }
      for(let i=0;i<100;i++){
        const p=(noise(i)+t*.44)%1,h=(noise(i+200)-.5)*2*r;
        if(!clear&&p>k&&h>top&&h<bottom)continue;
        oval(start+p*reach,Y+h*p,1.6,1.6,'#fffce58a');
      }
      c.restore();
      for(const sign of [1,-1]){
        line([start,Y,end,Y+sign*r],'#fff8c19a',2);
        const edge=sign===1?bottom:top;
        if(!clear&&abs(edge)<=r)line([start,Y,x,cy+sign*H,end,Y+edge],'#ffd87cc7',2);
      }
      // Brushed aluminium torch with ridged grip, bevel and glowing reflector.
      local(start,Y,min(1,w/938),0,()=>{
        const steel=vertical(-52,104,'#05152c','#5783a8','#c1e3fe','#32668b','#0e2443','#000919','#264873');
        box(-182,-33,145,66,13,steel,'#05132b',3);
        for(let i=0;i<14;i++)box(-173+i*7,-31,4,62,2,'#0319359f');
        box(-118,-41,34,11,5,'#ffc343','#552600',2);
        shape('M-73 -36 Q-51 -35 -39 -55 H-4 V55 H-39 Q-52 34 -73 36Z',steel,'#0a1a37',3);
        for(let i=0;i<3;i++)box(-37+9*i,-54,4,108,2,'#0b173d8c');
        oval(-4,0,15,54,'#fff6b2','#abbfcc',6);
        halo(2,0,97,'#ffd951af');halo(0,0,49,'#fffcd0');
        oval(0,0,11,39,'white');
      });
      shadow(x,324,W*2.2);
      c.save();c.translate(0,cy-Y);
      if(block)wood(x-W/2,Y-H,W,H*2);
      else if(clear){
        box(x-W/2,Y-86,W,172,5,horizontal(x-W/2,W,'#cbfaff8c','#85e6ff26','#fff7'),'#caffff',3);
        shape(`M${x-W/2+4} 158 l${W-8} -43 v26 l${8-W} 43Z`,'#edffffad');
        line([x+W/2-6,Y-78,x+W/2-6,Y+78],'#efffff98',3);
      }else if(card){
        box(x-W/2,Y-H,W,H*2,2,horizontal(x-W/2,W,'#a16535','#f1c38a','#d69860'),'#945122',2);
        for(let i=-2;i<=2;i++)line([x+i*6,Y-H+2,x+i*6,Y+H-2],'#743b2238',2);
      }
      else{
        box(x-W/2,Y-H,W,H*2,6,'#d12b40','#571531',2);
        box(x-W/2+5,Y-H+4,W-9,10,4,'#ffefc8');
        box(x-W/2,Y-H+14,W,2*H-14,4,horizontal(x-W/2,W,'#902333','#ff5050','#e73742','#ae1f38'));
        box(x-W/2+6,Y-H+24,W-12,60,2,null,'#ffca78',2);
        shape(`M${x-5} 143 h11 v25 l-6 -6 -5 6Z`,'#ffc343');
      }
      c.restore();
      tag('Torch',w*.125,73,start-33,145);
      tag(block?'Block':clear?'Clear sheet':card?'Cardboard':'Book',x,357,x,min(325,cy+(clear?80:H-5)));
      tag(clear||near>=far?'Light':'Shadow',w*.82,45,end,clear?Y:Y+(near+far)/2,clear?'#fff1ab':'#fff');
      if(block)arrow(start+.47*reach,282,start+(B ? 0.65:.29)*reach,282);
    }
    function fruit(){
      garden();
      const x=w*.5,k=B?1:phase(.58,.95),p=B?1:phase(.18,.58);
      const seedColor=vertical(200,43,'#ae6737','#532018','#220e13');
      local(x,220,.63+k*.37,0,()=>{
        shape('M-8 -88 Q-24 -156 19 -185 L29 -181 Q-9 -134 6 -87Z',horizontal(-14,32,'#4d2518','#a26d38','#4d2518'));
        shape('M6 -153 Q56 -214 130 -170 Q81 -113 6 -153',vertical(-204,67,'#aada4f','#4c931d','#155227'),'#315619',3);
        shape('M6 -153 Q61 -165 115 -170',null,'#edff8c',3);
        if(k<1){
          c.save();c.globalAlpha=1-k;
          for(let i=0;i<5;i++)local(0,-72,1,i*PI*.4,()=>{
            shape('M0 3 C-122 -114 -28 -161 0 -139 C49 -173 94 -106 0 3Z',vertical(-143,146,'#ffafbd','#fffdf9','#f77d8a'),'#ffdddd',3);
            for(let a=-1;a<2;a++){
              line([0,0,12*a,-78],'#ffcb57',4);
              oval(12*a,-78,7,10,'#f69a06');
            }
          });
          c.restore();
        }
        const d='M0 -102 C-155 -177 -187 -7 -108 105 Q-65 167 0 133 Q74 167 114 89 C182 -58 117 -157 0 -102Z';
        local(0,0,.54+.46*k,0,()=>{
          shape(d,glow(-20,-28,207,'#fffef4','#fff6cf','#f3ce80'),k>.52?'#b81625':'#74ad30',14);
          shape('M0 -99 Q-10 -45 -49 -14 Q-75 20 -12 93 L0 131 L11 94 Q66 33 50 -6 Q11 -49 0 -99',null,'#d7af648a',4);
          for(let i of [-1,1]){
            local(25*i,4,.32+.68*p,i*-.39,()=>{
              shape('M0 -24 Q-29 18 -1 23 Q28 17 0 -24',B||k>.52?seedColor:'#a9a228','#87521d',2);
              oval(-5,4,2,8,'#fff8c89e');
            });
          }
        });
      });
      tag(k>.55?'Apple':'Flower',w*.19,68,x-77,151);
      tag(B||p>.6?'Seeds':'Ovules',w*.82,321,x+12+15*k,224,'#ffec9e');
      if(B){c.save();c.globalAlpha=sin(PI*phase(.18,.8));oval(x,226,57,50,null,'#ec8726',5);c.restore();}
    }
    function scatter(){
      garden();
      const x=w*.25,y=171,dx=B?w*.56:97;
      const p=phase(.03,.72),X=x+16+p*dx,Y=y-60+226*p-sin(PI*p)*(B?85:32);
      shape(`M${x} 420 Q${x+48} 299 ${x} ${y}`,null,'#315f0a',16);
      shape(`M${x-3} 420 Q${x+43} 299 ${x-3} ${y}`,null,'#b7d343',6);
      function seed(){
        line([0,-3,0,-51],'#fff7c8',2);
        oval(0,0,4,14,'#8a4c22','#ffe3a2',1);
        for(let i=-12;i<=12;i++){
          const a=i*.115;
          line([0,-51,37*sin(a),-51-31*cos(a)],'#fffffff2',1.7);
        }
      }
      oval(x,y,24,24,'#aa7b32');
      for(let i=0;i<53;i++)local(x+22*sin(i*2.4),y-22*cos(i*2.4),.41+noise(i)*.55,i*2.4,seed);
      if(B)for(let i=0;i<3;i++){
        const a=w*.55+((t*2+i/7)%1)*w*.2;
        arrow(a,175+i*24,a+w*.12,175+i*24,'#d8fff9a8',3);
      }
      local(X,Y,1,.55*sin(14*t),seed);
      tag(B?'Breeze':'Still air',w*.72,50);
      if(p>.83)tag(B?'Farther away':'Nearby',w*.57,253,X,Y);
    }
    function food(){
      garden();
      const a=w*.16,b=w*.5,d=w*.835,s=small ? 0.76:1;
      if(!B&&name==='Follow the food'){
        halo(a,24,145,'#fffba9');
        oval(a,24,29,29,'#ffffd5');
        const y=65+38*phase(0,.26);
        for(const i of [-1,0,1])arrow(a+20*i,y,a+34*i,y+36,'#fff89c',4);
      }
      for(let i=0;i<30;i++){
        const x=a+(noise(i)-.5)*132*s,h=(70+noise(i+5)*145)*s;
        shape(`M${x} 290 q-15 -58 ${(noise(i+6)-.5)*110} -${h} q-8 ${h*.55} 17 ${h}Z`,vertical(290-h,h,'#bde94c','#17642d'),'#75a533',1);
      }
      local(b,218+sin(t*22)*4,s,-.18,()=>{
        for(const i of [-1,1]){
          line([-4,8,-21-i*6,-38,-64-i*7,28,-72,35],'#476319',7);
          line([34+i*14,0,47+i*17,32,62+i*17,32],'#39551e',4);
        }
        oval(-5,0,78,19,vertical(-23,49,'#eeff5d','#96bf31','#346220'));
        oval(55,-16,23,24,glow(48,-27,42,'#dcfa69','#65991d','#315812'));
        line([64,-35,83,-72,95,-74],'#533e16',2);
        line([55,-35,56,-69,61,-80],'#533e16',2);
        shape('M42 -17 Q-23 -39 -89 3 Q-21 18 42 -17',vertical(-21,32,'#c6e767','#699524'),'#40561b',2);
        line([30,-15,-60,2],'#cce465',2);
      });
      local(d,204,s,.04*sin(t*27),()=>{
        for(const i of [-1,1])line([16*i,42,18*i,74,18*i-22,74],'#e1912b',6);
        shape('M28 8 L115 48 L97 64 L13 44Z','#173f75');
        oval(0,0,70,60,vertical(-75,130,'#1e4a80','#ee7620','#ffecb6'));
        oval(-42,-49,42,39,glow(-61,-73,62,'#76abc1','#255078','#152944'));
        shape('M-78 -55 L-112 -38 L-76 -33Z','#ffbd39');
        shape('M-12 -31 Q46 -42 91 22 Q-11 45 -12 -31',vertical(-33,67,'#7bb8cc','#275378','#112b4e'));
        shape('M4 -14 Q28 10 74 15 M3 0 Q25 22 63 23',null,'#76a5c7',3);
      });
      const p=phase(.19,.64);
      for(const [x,X,active] of [[a,b,!B],[b,d,B]]){
        const l=x+98*s,r=X-115*s;
        arrow(l,213,r,213,active?'#ffe66b':'#ffffff9c',6);
        if(active)halo(mix(l,r,p),213,32,'#fffb89');
      }
      tag('Grass',a,344);tag('Grasshopper',b,344);tag('Bird',d,344);
      tag('Energy',B?w*.67:w*.33,53,null,null,'#ffdf67');
    }
    function survey(){
      garden(true);
      if(B)box(0,0,w,400,0,'#0e214a69');
      const n=B?2:5,q=min(n-.0001,t*n/.66),i=Math.floor(q),k=q-i;
      const x=w/2+(i%2?250:-250)*cos((1-k)*PI);
      const bed=400-400*186/min(506,1536*400/w);
      bee(x,bed-32-47*sin(k*PI),.62,sin(PI*k),.6);
      const count=min(n,i+(k>.81?1:0));
      tag((B?'Shade':'Sunshine')+'  ·  '+count+(count===1?' visit':' visits'),w/2,45);
      for(let j=0;j<5;j++){
        const X=w/2+71*(j-2),hit=j<i||j===i&&k>.81;
        oval(X,349,27,27,hit?'#ffe270':'#11264ec9','#fff',3);
        if(hit)text(j+1,X,350,29,'#172542');
      }
    }
    function puddle(){
      garden();
      box(0,0,w,400,0,B?'#ffeb982b':'#17295f85');
      box(0,223,w,177,0,vertical(223,177,'#b7af93','#7a7880','#434457'));
      for(let i=0;i<420;i++)oval(noise(i)*w,225+noise(i+5)*175,1+noise(i+15)*7,1.6,'#302a372f');
      const r=B?1-.94*phase(.03,.89):.17+.83*phase(.03,.72);
      local(w/2,302,r,0,()=>{
        c.scale(w/1100,1);
        const d='M-340 -17 Q-368 -62 -113 -57 C-35 -84 101 -66 178 -43 C415 -43 452 21 299 28 Q102 79 -61 50 C-200 78 -479 35 -340 -17Z';
        shape(d,vertical(-75,154,'#3973a1','#b9efff','#65b0c8','#34668a'),'#c3faff',4);
        c.save();c.clip(new Path2D(d));
        for(let i=0;i<23;i++){
          const k=(t*5+noise(i))%1;
          oval(noise(i+2)*690-345,noise(i+52)*120-60,k*48,k*12,null,'rgba(255,255,255,'+(1-k)+')',3);
        }
        c.restore();
      });
      if(B){
        halo(w*.2,66,158,'#fff59e');oval(w*.2,66,42,42,'#fffbd2');
        for(let i=0;i<3;i++){
          const X=w*.5+75*(i-1),Y=275-((t*2+i*.21)%1)*108;
          if(t<.81)arrow(X,Y,X,Y-47,'#fff',4);
        }
      }else for(let i=0;i<125;i++){
        const x=noise(i)*w,y=((t*5+noise(i+40))%1)*330;
        line([x,y-22,x-6,y],'#ccf4ffb3',2);
      }
      tag(B?'Evaporation':'Rain',w*.56,57);
    }
    function bend(){
      bench(true);
      const p=phase(.05,.56),x=w*.5,r=(w*.27)*(1-(B?0:p*.22)),h=B?0:p*135;
      const y=186+h*.53;
      shadow(x,321,r*1.4,27);
      if(B)wood(x-r,y-30,r*2,60);
      else{
        const d=`M${x-r} ${y} Q${x} ${y-h*2} ${x+r} ${y}`;
        shape(d,null,'#ad3027',36);
        shape(d,null,vertical(y-h-16,h+34,'#ffc667','#ff6341','#c6332b'),30);
        c.save();c.translate(0,-10);shape(d,null,'#ffebbe88',5);c.restore();
      }
      for(const i of [-1,1]){
        const X=x+i*(r+34-18*p);
        arrow(X+i*61,y,X,y,'#ffdd57',7);
      }
      tag(B?'Wood':'Rubber',x,46);
      if(p>.6)tag(B?'Stiff':'Flexible',x,345);
    }
    function bell(){
      bench(true);
      const a=name==='Vibrations'?B?phase(.05,.33):1-phase(.09,.51):B?phase(.02,.26):0;
      const x=w/2,h=sin(71*t)*.135*a;
      for(const sign of [1,-1]){
        for(let j=0;j<4;j++){
          const k=(t*3+j/4)%1;
          c.beginPath();c.ellipse(x+sign*80,189,k*w*.39+48,82+155*k,sign>0?0:PI,-.68,.68);
          paint(null,'rgba(137,246,255,'+a*(1-k)+')',6);
        }
      }
      line([x,0,x,76],'#d4a86b',9);
      local(x,74,1,h,()=>{
        oval(0,0,19,24,null,'#f3c14e',11);
        const metal=horizontal(-113,226,'#804014','#ffbb25','#fff6b4','#ef9c04','#a05211','#ffdc6a');
        shape('M-115 197 Q-76 184 -75 92 C-75 -4 75 -4 75 92 Q77 183 115 197Z',metal,'#804117',3);
        oval(0,197,117,25,vertical(175,45,'#441e14','#9c4212','#582211'),'#ffcb59',9);
        shape('M-79 160 Q0 145 79 160 M-75 148 Q0 135 75 148',null,'#8b461e',5);
        box(-39,15,78,16,8,metal);
        local(0,173,1,-h*2.4,()=>{
          line([0,8,0,47],'#6c351a',13);
          oval(0,46,23,24,glow(-7,35,36,'#fffac9','#f8b228','#612516'));
        });
      });
      tag(a>.1?'Vibrating':t<.38?'Still':'Quiet',x,355);
      if(!B&&name!=='Vibrations'&&t<.5){
        c.save();
        c.globalAlpha=1-phase(.29,.5);
        const r=33+phase(0,.35)*21;
        oval(x,291,r,r,null,'#ffe674',4);
        c.restore();
      }
    }
    function magnet(){
      bench();
      const k=phase(.01,.34),x=w*(.255+.095*k),X=mix(w*.74,x+(small?93:112),B?0:phase(.28,.54));
      shadow(x-38,332,163);shadow(X,333,133);
      local(x,188,small ? 0.84:1,0,()=>{
        const red=vertical(-96,192,'#ff8980','#d32b43','#791436');
        shape('M8 -94 H-91 A94 94 0 0 0 -91 94 H8 V40 H-91 A40 40 0 0 1 -91 -40 H8Z',red,'#9f1d2c',4);
        shape('M0 -87 H-85 Q-148 -90 -169 -28',null,'#fff3bb97',5);
        for(let i of [-1,1])box(6,67*i-28,45,56,4,vertical(67*i-28,56,'#526785','#fbffff','#7081a3','#37465e'),'#536485',2);
        if(!B)for(let i=0;i<3;i++){
          c.beginPath();c.ellipse(55,0,53+i*31,67,0,-1.56,1.56);
          paint(null,'#fffbb294',2);
        }
      });
      if(B)wood(X-67,121,134,134);
      else local(X,small?140:129,small ? 0.82:1,.08-.23*phase(.28,.54),()=>{
        const clip='M52 25 H-30 A28 28 0 0 1 -30 -31 H42 A19 19 0 0 1 42 7 H-27 A10 10 0 0 1 -27 -13 H26';
        shape(clip,null,'#1d365a',11);shape(clip,null,vertical(-33,62,'#fff','#9eaec3','#fff','#7794a9'),7);
      });
      tag('Magnet',w*.23,51);tag(B?'Wood':'Iron clip',w*.77,51);
      if(!B&&t<.32)arrow(w*.64,263,w*.5,263);
      if(t>.5)tag(B?'Stays still':'Attracted',w*.5,346);
    }
    function roll(){
      bench(true);
      if(B)wood(0,282,w,118);
      else{
        box(0,282,w,118,0,vertical(282,118,'#f89b6e','#95545d'));
        for(let i=0;i<620;i++){
          const x=noise(i)*w,y=286+noise(i+17)*124;
          line([x,y,x+6,y-14],i%2?'#ffe6ac94':'#6f364e80',4);
        }
      }
      // Same initial velocity on either surface, constant deceleration until rest.
      const end=B ? 0.86:.4,p=clamp(t/end),dist=.75*w*end*(2*p-p*p);
      const x=w*.176+dist,s=min(1,w/897);
      shadow(x,284,178*s,22);
      local(x,228,s,0,()=>{
        const red=vertical(-50,81,'#ff9875','#f13734','#991e37');
        if(name!=='Rolling on surfaces'){
          shape('M-96 -28 L-62 -80 Q-55 -89 -37 -89 H31 Q48 -90 81 -29Z',red);
          shape('M-77 -36 L-51 -77 H-15 V-36Z M-5 -36 V-77 H27 Q43 -73 62 -36Z',vertical(-80,50,'#9cedff','#325795'));
        }else{
          wood(-93,-94,84,58);wood(-5,-94,90,58);
        }
        box(-126,-38,252,64,20,red,'#781e32',3);
        box(-111,-23,218,7,3,'#ffb27c');
        box(97,-23,28,17,8,'#fffdc8');
        for(let i of [-1,1])local(76*i,20,1,dist/(34*s),()=>{
          oval(0,0,34,34,'#10172d','#313952',5);
          oval(0,0,22,22,'#657b95','#cad2da',3);
          for(let j=0;j<5;j++)line([0,0,18*cos(j*PI*.4),18*sin(j*PI*.4)],'#e1edf3',5);
          oval(0,0,7,7,'#435475');
        });
      });
      if(dist>35)arrow(w*.176,320,x,320,'#fff',5);
      tag(B?'Smooth wood':'Thick carpet',w/2,48);
      if(p===1)tag('Stopped',x,359);
    }
    const render=({
      pollen:flowers,fruit,scatter,chain:food,'chart 5 2':survey,
      melt:freeze,flow:pour,rain:puddle,mix:pour,bend,
      light:optics,beam:optics,sound:bell,magnet,surface:roll
    })[key];
    function draw(progress){
      if(dead||!w)return;
      t=progress;
      c.setTransform(canvas.width/w,0,0,canvas.height/400,0,0);
      c.lineCap=c.lineJoin='round';
      render();
    }
    function resize(){
      const {width,height}=canvas.getBoundingClientRect();
      if(!width||!height)return;
      w=max(640,width*400/height);small=w<940;
      const ratio=min(2,window.devicePixelRatio||1,1800/width);
      canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
      draw(t);
    }
    const observer=new ResizeObserver(resize);
    observer.observe(canvas);
    if(['pollen','fruit','scatter','chain','chart 5 2','rain'].includes(key)){
      if(!meadow){meadow=new Image();meadow.src='assets/science-meadow.webp';}
      meadow.decode().then(()=>draw(t)).catch(()=>{});
    }
    resize();
    return {draw,dispose(){dead=true;observer.disconnect();}};
  }
  window.ScienceStudio={has,mount,title:pair=>has(pair)?titles[pair[0]]:null};
})();
