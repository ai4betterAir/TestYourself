// A small orthographic planet renderer. Surface longitude turns independently
// of the light direction, so the terminator stays facing the Sun.
(() => {
  'use strict';
  const {PI, sin, cos, sqrt, abs, min, max, round, floor, pow}=Math, TAU=2*PI;
  const clamp=t=>min(1,max(0,t)), ease=t=>clamp(t)**2*(3-2*clamp(t));
  const mix=(a,b,t)=>a+(b-a)*t;
  const off=(w,h=w)=>{
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    return canvas.getContext('2d');
  };
  const disk=(c,x,y,r,f)=>{
    c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill();
  };
  function glow(c,x,y,r,...stops){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    for(const [at,col] of stops)g.addColorStop(at,col);
    disk(c,x,y,r,g);
  }
  function stroke(c,pts,col,w=2){
    c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));
    c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  function label(c,x,y,str,size=28,col='#fff',align='center'){
    c.save();c.fillStyle=col;c.font='900 '+size+'px Nunito, sans-serif';
    c.textAlign=align;c.textBaseline='middle';c.shadowColor='#061437';c.shadowBlur=7;
    c.fillText(str,x,y);c.restore();
  }
  function pointer(c,x,y,u,v,str){
    const dir=x<u?1:-1;
    stroke(c,[[x,y+20],[x+dir*33,y+20],[u,v]],'#fff',2.4);
    disk(c,u,v,4,'white');label(c,x,y,str,30);
  }
  let seed=718;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const grid=Float32Array.from({length:65536},rand);
  function noise(x,y){
    const u=floor(x),v=floor(y),a=ease(x-u),b=ease(y-v);
    const get=(i,j)=>grid[((j&255)<<8)+(i&255)];
    return mix(mix(get(u,v),get(u+1,v),a),mix(get(u,v+1),get(u+1,v+1),a),b);
  }
  function mist(x,y){
    let f=0;
    for(let k=1;k<=64;k*=2)f+=noise(x*k,y*k)*.49/pow(k,.91);
    return f;
  }
  let sky,solar;
  function backdrop(){
    if(sky)return sky;
    const c=off(1500,600),fog=off(750,300),frame=fog.createImageData(750,300);
    const d=frame.data;
    for(let i=0;i<750*300;i++){
      const x=(i%750)/75,y=floor(i/750)/75;
      const warp=mist(x*.77,y*.8),n=mist(x+warp*1.45,y+warp*1.9);
      const band=pow(max(0,1-abs(y+1.9*x/10-3+warp*1.9-.95)*.54),2);
      const b=band*pow(n,3)*370,red=clamp(x/10);
      d.set([5+13*n+b*red,12+13*n+b*.42,39+54*n*n+b*1.72,255],4*i);
    }
    fog.putImageData(frame,0,0);c.drawImage(fog.canvas,0,0,1500,600);
    for(let i=0;i<3300;i++){
      const x=rand()*1500,y=rand()*600,r=.32+rand()**7*1.6;
      if(r>1.45)glow(c,x,y,r*5,[0,'#94d9ffb0'],[1,'#447bff00']);
      c.globalAlpha=.34+rand()*.66;disk(c,x,y,r*.83,i%6?'#fff':'#9edefe');
    }
    c.globalAlpha=1;
    return sky=c.canvas;
  }
  function sunImage(){
    if(solar)return solar;
    const c=off(900),frame=c.createImageData(900,900);
    for(let i=0;i<810000;i++){
      const x=(i%900-450)/285,y=(floor(i/900)-450)/285,r=sqrt(x*x+y*y);
      const a=Math.atan2(y,x),n=mist(x*7+17,y*7+4);
      const f=mist(x*19+n*4,y*19+n*4);
      if(r<1){
        const heat=clamp(f*1.28+n*.62-.27+pow(r,10)*.21);
        frame.data.set([255,42+heat*189,9+heat**4*113,255],i*4);
      }else{
        const ray=noise(a*43+40,4+r)*.6+noise(a*150,r)*.4;
        const bloom=Math.exp(-(r-1)*(11-8*ray))*(1.56-r)*2;
        frame.data.set([255,115+98*bloom,35,255*bloom*(n+.2+ray*.6)],i*4);
      }
    }
    c.putImageData(frame,0,0);
    c.globalCompositeOperation='lighter';
    for(let i=0;i<98;i++){
      const a=rand()*TAU,span=rand()*.17+.04,k=285+rand()**3*85;
      c.beginPath();c.moveTo(450+283*cos(a),450+283*sin(a));
      c.bezierCurveTo(450+k*cos(a),450+k*sin(a),450+k*cos(a+span),450+k*sin(a+span),450+280*cos(a+span),450+280*sin(a+span));
      c.strokeStyle='#f45b1a9a';c.lineWidth=rand()*2.8;c.shadowBlur=7;c.shadowColor='#ffb236';c.stroke();
    }
    return solar=c.canvas;
  }
  function sun(c,x,y,r,t){
    glow(c,x,y,r*2.8,[0,'#ffdf79af'],[.41,'#ff9a3b59'],[1,'#ff5f0000']);
    c.save();c.translate(x,y);c.rotate(t*.17);
    const s=r*450/285;
    c.drawImage(sunImage(),-s,-s,s*2,s*2);c.restore();
  }

  const maps={},pending={};
  function load(key,file){
    return pending[key]??=new Promise(resolve=>{
      const im=new Image();
      im.onload=()=>{
        const c=off(2048,1024);
        c.drawImage(im,0,0,2048,1024);
        maps[key]=c.getImageData(0,0,2048,1024).data;
        resolve();
      };
      im.onerror=resolve;im.src='assets/space/'+file;
    });
  }
  const meshes=new Map();
  function mesh(size){
    if(meshes.has(size))return meshes.get(size);
    if(meshes.size>=6)meshes.delete(meshes.keys().next().value);
    const ctx=off(size),frame=ctx.createImageData(size,size);
    const points=new Float32Array(size*size*6);let count=0;
    for(let i=0;i<size*size;i++){
      const x=2*(i%size+.5)/size-1,y=2*(floor(i/size)+.5)/size-1;
      if(x*x+y*y>=1)continue;
      const z=sqrt(1-x*x-y*y);
      points[count++]=i*4;points[count++]=x;points[count++]=z;
      points[count++]=Math.atan2(x,z)/TAU*2048;
      points[count++]=floor(512+Math.asin(y)*1024/PI)*2048;points[count++]=pow(1-z,3);
    }
    const item={ctx,frame,points:points.subarray(0,count)};
    meshes.set(size,item);return item;
  }
  function sphere(c,x,y,r,longitude,light=0,moon=false,axis=0){
    const res=r<36?72:r<95?196:r<150?320:480;
    const {ctx,frame,points:p}=mesh(res),d=frame.data;
    const offset=round(1024+longitude*2048/360);
    const base=moon?maps.moon:maps.day;
    const {night,clouds}=maps, lx=-cos(light),lz=sin(light);
    const ax=cos(axis),ay=sin(axis);
    for(let j=0;j<p.length;j+=6){
      const i=p[j],u=p[j+1],z=p[j+2],edge=p[j+5];
      const k=4*(p[j+4]+((round(p[j+3])+offset)&2047));
      const localX=axis?u*ax-(floor(i/4/res)*2/res-1)*ay:u;
      const lightDot=localX*lx+z*lz;
      if(moon){
        const value=(base?base[k]:155)*(.16+1.83*sqrt(max(0,lightDot)));
        d[i]=value*1.04;d[i+1]=value*1.02;d[i+2]=value+13;
      }else{
        const day=clamp(lightDot*6+.54),bright=day*(.65+.57*sqrt(max(0,lightDot)));
        const city=night?(1-day)*night[k]*1.7:0;
        const cloud=clouds?clouds[k]*clouds[k+3]/255*.89:0;
        d[i]=4+city+(base?base[k]+cloud:15)*bright+edge*54;
        d[i+1]=14+city*.78+(base?base[k+1]+cloud:108)*bright+edge*141;
        d[i+2]=44+city*.35+(base?base[k+2]+cloud:160)*bright+edge*220;
      }
      d[i+3]=255;
    }
    ctx.putImageData(frame,0,0);
    c.save();c.translate(x,y);c.rotate(axis);
    c.shadowColor=moon?'#cacbf4':'#308eff';c.shadowBlur=r*.17;
    disk(c,0,0,r,'#132853');c.shadowBlur=0;
    c.drawImage(ctx.canvas,-r,-r,2*r,2*r);
    c.beginPath();c.arc(0,0,r,0,TAU);
    c.strokeStyle=moon?'#c6d9ff73':'#83ebffb0';c.lineWidth=max(1,r*.01);c.stroke();
    c.restore();
  }
  function pin(c,x,y,t){
    c.save();c.translate(x,y);
    c.shadowBlur=14;c.shadowColor='#ffbc29';
    disk(c,0,0,5+sin(15*t)*1.5,'gold');
    c.beginPath();c.moveTo(0,-2);c.bezierCurveTo(-5,-10,-15,-17,-15,-26);
    c.arc(0,-26,15,PI,TAU);c.bezierCurveTo(15,-17,5,-10,0,-2);
    c.fillStyle='#ffbd12';c.fill();c.strokeStyle='white';c.lineWidth=2.5;c.stroke();
    c.shadowBlur=0;disk(c,0,-26,6,'#10244f');c.restore();
  }
  function rotation(c,x,y,r,t){
    const end=.71+.09*sin(t*TAU);
    c.save();c.strokeStyle='#42faff';c.shadowBlur=10;c.shadowColor='#2aeaff';c.lineWidth=4;
    c.beginPath();c.ellipse(x,y+r*.14,r*1.1,r*.15,0,end,PI+.42);c.stroke();
    const u=x+cos(end)*r*1.1,v=y+r*.14+sin(end)*r*.15;
    stroke(c,[[u-13,v-10],[u,v],[u-10,v+13]],'#50faff',5);c.restore();
  }
  function globe(c,w,t,key,b){
    const axis=key==='tilt', sunrise=key==='globe'&&!b;
    const right=axis?b:sunrise,x=w*(right?.475:.525),r=min(w*.235,181);
    const angle=axis?.409:0;
    sun(c,right?w+128:-128,200,218,t);
    if(axis){
      const dir=right?-1:1;
      for(let i=-2;i<=2;i++){
        const start=right?w-105:105,end=x-dir*(r+18),y=200+i*53;
        stroke(c,[[start,y],[end,y]],'#ffdb76',3);
        stroke(c,[[end-dir*10,y-7],[end,y],[end-dir*10,y+7]],'#ffdb76',3);
      }
      label(c,x+dir*(r+72),97,'North',23);
      label(c,x+dir*(r+72),309,'South',23);
    }
    const a=key==='orbit'?(t-.5)*TAU:(t-.45)*1.56;
    const lon=axis?175-94*t:144-a*180/PI;
    sphere(c,x,200,r,lon,right?PI:0,false,angle);
    if(axis){
      const dx=sin(angle)*(r+22),dy=cos(angle)*(r+22);
      c.setLineDash([8,6]);stroke(c,[[x-dx,200+dy],[x+dx,200-dy]],'#fff',3);c.setLineDash([]);
      // Track a point on the Australian mainland as the globe turns.
      const delta=(134-lon)*PI/180,dxAus=r*cos(.435)*sin(delta),dyAus=r*sin(.435);
      disk(c,x+dxAus*cos(angle)-dyAus*sin(angle),200+dyAus*cos(angle)+dxAus*sin(angle),8,'#ffd343');
      label(c,x+sin(angle)*r+41,38,'23.5°',22,'#ffdc69');
    }else{
      const dist=min(.352*w,r+100);
      pointer(c,x-dist,92,x-r*.79,150,right?'Night':'Day');
      pointer(c,x+dist,106,x+r*.81,166,right?'Day':'Night');
    }
    if(!axis){
      if(cos(a)>0)pin(c,x+r*sin(a)*.992,200+r*.108,t);
      rotation(c,x,200,r,t);
    }
  }
  function moonPhase(c,w,t,b,title){
    const changing=['A repeating sequence','A month of changes'].includes(title);
    // Southern Hemisphere view, with the waxing crescent lit from the left.
    const phase=changing?(b?.5+t*.28:.06+t*.26):(b?.32+.18*ease(t*1.65):.015+.097*ease(t*1.6));
    const r=min(138,w*.193),x=w/2;
    sphere(c,x,160,r,0,TAU*phase-PI/2,true);
    const names=changing?['Waxing','Waning']:['Crescent','Full Moon'];
    const caption=changing?names[+b]:b&&phase<.49?'Growing Moon':names[+b];
    label(c,x,332,caption,30);
    stroke(c,[[w*.15,370],[w*.85,370]],'#8192b9',3);
    for(let i=0;i<9;i++)disk(c,w*(.15+i*.0875),370,4,'#fff');
    disk(c,w*(.15+.7*phase),370,10,'#ffca27');
    if(w>840&&phase<.35){
      label(c,w*.19,146,'Light from',24,'#ffdb89');
      label(c,w*.19,176,'the Sun',24,'#ffdb89');
      stroke(c,[[w*.19+61,164],[x-r*.78,197]],'#ffdb89',2);
      disk(c,x-r*.78,197,4,'#ffdb89');
    }
  }
  function orbit(c,w,t,style){
    const moon=style==='satellite',race=style.startsWith('race');
    const x=w*.5,dx=w*.35,dy=134;
    const track=(k,a,r,speed,name,type)=>{
      const u=x+dx*k*cos(a),v=200-dy*k*sin(a);
      c.beginPath();c.ellipse(x,200,dx*k,dy*k,0,0,TAU);
      c.strokeStyle='#cbe9ff85';c.lineWidth=2;c.stroke();
      c.beginPath();c.ellipse(x,200,dx*k,dy*k,0,-a,-a+min(t*speed*TAU,1.4));
      c.strokeStyle='#5eebfc';c.lineWidth=4;c.stroke();
      sphere(c,u,v,r,-a*25,moon?0:Math.atan2(sin(a)*.85,cos(a)),type!=='earth');
      label(c,u,v+(race&&type==='rock'?(v<200?-r-18:r+18):v>250?-r-18:r+20),name,22);
    };
    if(moon)sphere(c,x,200,64,142-t*230,0);
    else sun(c,x,200,race?41:73,t);
    if(race){
      const time=style==='raceEarth'?365:88;
      track(.49,t*TAU*time/88,15,time/88,'Mercury','rock');
      track(1,t*TAU*time/365,27,time/365,'Earth','earth');
      label(c,98,36,round(t*time)+' days',26,'#ffe177');
    }else track(1,t*TAU,moon?25:38,1,moon?'Moon':'Earth',moon?'moon':'earth');
    label(c,x,200,moon?'Earth':'Sun',23);
  }
  function planets(c,w,t,b,title){
    const names=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'];
    const colors=['#968d82','#ecb76c','#4984be','#b84a32','#c9966f','#dec587','#6ad3e6','#3770cc'];
    const rocky=title.startsWith('Rocky');
    for(let i=0;i<4;i++){
      const j=i+4*b,r=min(74,w*.094)*[.5,.91,.97,.63,1,.76,.57,.56][j];
      const x=w*(i+.5)/4,y=173+12*cos(i*2+t*PI);
      if(i===min(3,floor((t*3-1)*4)))glow(c,x,y,r+39,[0,'#2ab5ffb0'],[1,'#4095ff00']);
      if(j===2)sphere(c,x,y,r,147-t*135,1.2);
      else{
        c.save();
        if(j===5){c.beginPath();c.ellipse(x,y,1.55*r,.42*r,-.37,0,TAU);c.lineWidth=12;c.strokeStyle='#ffdf9c';c.stroke();}
        disk(c,x,y,r,colors[j]);c.clip();
        for(let k=0;k<45;k++){
          c.fillStyle=k%2?'#fff2cd38':'#3d17202d';
          if(j>3)c.fillRect(x-r,y-r+2*r*k/45,2*r,2+cos(k*17)*2);
          else disk(c,x+r*((k*1.448+t*.4)%2-1),y+r*((k*1.189)%2-1),r*.12*(1+.6*sin(k*11)),c.fillStyle);
        }
        if(j===4){c.fillStyle='#b96745';c.beginPath();c.ellipse(x+sin(t*4)*24,y+17,16,8,0,0,TAU);c.fill();}
        glow(c,x-.42*r,y-.45*r,r*1.64,[0,'#fff8bc55'],[.54,'#170f1600'],[1,'#020612fa']);
        c.restore();
        if(j===5){c.beginPath();c.ellipse(x,y,1.55*r,.42*r,-.37,0,PI);c.lineWidth=12;c.strokeStyle='#edd09a';c.stroke();}
      }
      label(c,x,286,names[j],min(31,w*.039));
      label(c,x,339,rocky?(j<4?'Rocky':j<6?'Gas giant':'Ice giant'):'#'+(j+1),min(25,w*.032),'#93faff');
    }
    label(c,w/2,45,b?'Outer planets':'Inner planets',27,'#ffdf81');
  }
  function eclipse(c,w,t,key,b){
    const solar=key==='coverage'||key==='crossing'||(key==='alignment'&&!b);
    const x=w*.48,u=w*.81;
    const miss=!b&&(key==='crossing'||key==='distinguish');
    const y=200-(miss?108:key==='lunar'&&!b?38:0)-(miss?58:73)*(1-ease(t*1.72));
    const earthX=solar?u:x,moonX=solar?x:u;
    const r=solar?22:51;
    const shadow=(width,end,f)=>{
      const h=solar?y:200,delta=solar?(y-200)*(u-x)/(x-w*.09):0;
      c.beginPath();c.moveTo(x,h-width);c.lineTo(u+65,h+delta-end);c.lineTo(u+65,h+delta+end);
      c.lineTo(x,h+width);c.closePath();c.fillStyle=f;c.fill();
    };
    sun(c,w*.09,200,75,t);
    for(let n=-1;n<=1;n++)stroke(c,[[w*.09+65,200+n*28],[x-12,200+n*28]],'#ffc65287',2);
    shadow(r,solar?86:120,'#00020c65');shadow(r,solar?7:33,'#010112dc');
    sphere(c,earthX,200,solar?66:54,130-t*48,0);
    sphere(c,moonX,y,22,0,0,true);
    if(solar){
      const aim=200+(y-200)*(u-65-w*.09)/(x-w*.09);
      c.save();disk(c,u,200,66,'#ffffff01');c.clip();
      glow(c,u-60,aim,55,[0,'#000010ff'],[.22,'#030217ee'],[1,'#00103000']);c.restore();
      if(key==='coverage')pin(c,u-(b?49:61),200+(b?36:0),t);
    }else{
      c.save();disk(c,u,y,22,'#ffffff01');c.clip();
      c.fillStyle='#8f321fed';c.fillRect(u-30,164,60,72);c.restore();
    }
    label(c,w*.11,308,'Sun',25);label(c,earthX,308,'Earth',25);
    label(c,moonX,solar?y+49:308,'Moon',25);
    if(key==='coverage'){
      // A schematic view from the observer, not a viewing instruction.
      const a=w*.66;disk(c,a,70,40,'#ffdd75');
      disk(c,a+(b?25:0)+50*(1-ease(t*1.72)),70,40,'#070e25');
    }
    label(c,w*.5,366,t<.46?'Follow the shadow':miss?'No eclipse':
      key==='coverage'?(b?'Partial solar eclipse':'Total solar eclipse'):
      solar?'Solar eclipse':key==='lunar'&&!b?'Partial lunar eclipse':'Total lunar eclipse',26,'#ffdf81');
  }
  function landscape(c,w,t,key,b,title,terrain){
    const shadow=key==='shadow',length=key==='length',tree=!['Noon and evening','Sunlight angle','Read the shadow'].includes(title);
    const across=key==='sky',night=key==='day'||key==='stars';
    const setting=night&&b;
    const stage=ease(t*1.65),sunHeight=night?mix(-.36,1,setting?1-stage:stage):1;
    const light=clamp((sunHeight+.28)*1.25);
    const side=shadow&&b?1:-1,low=length&&!b;
    const sx=night?w*(setting?.56+stage*.28:.16+stage*.26):w*.5+side*w*(length?(b?.36-.25*stage:.1+.3*stage):.16+.2*stage);
    const sy=night?251-sunHeight*179:length?(low?54+136*stage:182-132*stage):91;
    const g=c.createLinearGradient(0,0,0,270);
    g.addColorStop(0,'#127bd8');g.addColorStop(.66,'#95d8ff');g.addColorStop(1,night&&sunHeight<.65?'#ffae67':'#f8f8d9');
    c.globalAlpha=light;c.fillStyle=g;c.fillRect(0,0,w,400);
    glow(c,sx,sy,107,[0,'#fffed7'],[1,'#ffc02200']);disk(c,sx,sy,31,'#fff9b1');c.globalAlpha=1;
    const target=c;
    c=terrain;c.globalCompositeOperation="source-over";c.clearRect(0,0,w,400);
    const hill=(h,k,f)=>{
      c.beginPath();c.moveTo(0,400);
      for(let x=0;x<=w+10;x+=6)c.lineTo(x,h+sin(x*.007+k)*16+sin(x*.022+k)*6+sin(x*.047+k)*2);
      c.lineTo(w,400);c.fillStyle=f;c.fill();
    };
    hill(246,4,'#589bac');hill(265,1,'#287b77');hill(282,5,'#95c673');hill(304,1,'#79b25c');
    const oak=(x,y,s)=>{
      c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#73442c';c.fillRect(-8,-104,16,104);
      stroke(c,[[0,-38],[-30,-87],[3,-65],[36,-94]],'#704730',6);
      for(let n=0;n<19;n++){
        const a=n*2.37,k=sqrt(n/18);
        const u=cos(a)*44*k,v=-104+sin(a)*36*k;
        disk(c,u,v,26,'#156645');disk(c,u-4,v-7,23,n%3?'#358445':'#6ca63d');
        disk(c,u-10,v-14,10,'#90ba4944');
      }
      c.restore();
    };
    for(let i=0;i<12;i++)oak((i%2?w*.82:0)+w*.03*(i%6)+17,292+13*cos(i),.36+.15*sin(i));
    if(shadow||length){
      const x=w/2,h=tree?154:129,end=x+(x-sx)*h/max(75,340-sy);
      c.save();c.translate(x,340);c.scale((end-x)/h,1);c.fillStyle='#11351fa6';
      c.fillRect(0,-6,h,12);if(tree){c.beginPath();c.ellipse(112,0,50,16,0,0,TAU);c.fill();}c.restore();
      c.setLineDash([9,7]);stroke(c,[[sx,sy],[x,340-h],[end,340]],'#fffbbb',3);c.setLineDash([]);
      if(tree)oak(x,340,.98);else{c.fillStyle='#9e5b36';c.fillRect(x-8,211,16,129);}
      label(c,(x+end)/2,375,'Shadow',23);
    }else oak(w*.64,357,1.12);
    if(night){
      c.globalCompositeOperation='source-atop';
      c.fillStyle='rgba(8,18,54,'+(1-light)*.84+')';c.fillRect(0,0,w,400);
    }
    c=target;c.drawImage(terrain.canvas,0,0,w,400);
    if(across){
      const amt=b?1-stage:stage;
      c.fillStyle='rgba(14,34,60,'+amt*.44+')';c.fillRect(0,0,w,400);
      for(let i=0;i<12;i++)disk(c,sx+(1-amt)*w*.56+sin(i*9)*71,sy+13*cos(i),43+sin(i*1.7)*15,i%3?'#bfcfdd':'#98aeba');
    }
    if(night){

      label(c,w/2,44,light>.66?(key==='stars'?'Bright sky':'Day'):light<.25?(key==='stars'?'Dark sky':'Night'):setting?'Dusk':'Dawn',29);
    }
  }
  function record(c,w,t,values,title,b){
    const shadows=title==='Shadow data';
    const peaks=shadows?8:16,bars=values.length;
    label(c,w/2,43,shadows?'Shadow length':title==='Opposite seasons'?(b?'North · hours of daylight':'South · hours of daylight'):'Hours of daylight',29);
    for(let i=0;i<bars;i++){
      const n=Number(values[i]),x=w*(i+1)/(bars+1),v=ease(t*3.6-i*.8),h=202*n/peaks*v,d=w*.11;
      c.fillStyle='#2f436d';c.fillRect(x-d/2,111,d,202);
      c.fillStyle=bars===2&&b!==i?'#7ca7c4':shadows?'#67e6dc':'#ffd253';c.fillRect(x-d/2,313-h,d,h);
      label(c,x,286-h,String(round(n*v)),30);
      label(c,x,352,bars===2?['Summer','Winter'][i]:'Reading '+(i+1),24);
    }
  }
  const types=new Set('day stars globe length shadow moon orbit tilt sky planets race satellite alignment crossing coverage lunar distinguish'.split(' '));
  const has=([spec,title])=>types.has(spec)||['Hours of light','Shadow data','Daylight records','A daylight diary','Opposite seasons'].includes(title);
  function mount(canvas,pair,b){
    const [spec,title]=pair,[key,...sets]=spec.split(' ');
    const c=canvas.getContext('2d',{alpha:false});
    let w,t=0,dead=false,terrain;
    function draw(value){
      t=value;
      if(dead||!w)return;
      const scale=canvas.width/w;
      c.setTransform(scale,0,0,canvas.height/400,0,0);
      c.lineCap='round';c.lineJoin='round';
      c.drawImage(backdrop(),0,0,w,400);
      const celestial=['orbit','satellite','race','planets','alignment','crossing','coverage','lunar','distinguish','tilt'].includes(key);
      if(['day','stars','shadow','length','sky'].includes(key))landscape(c,w,t,key,b,title,terrain??=off(Math.ceil(w),400));
      else if(key==='moon')moonPhase(c,w,t,b,title);
      else if(key==='planets')planets(c,w,t,b,title);
      else if(key==='orbit'&&b||key==='satellite'||key==='race')
        orbit(c,w,t,key==='race'?(b?'raceEarth':'raceMercury'):key==='satellite'&&!b?'satellite':'orbit');
      else if(['globe','tilt','orbit'].includes(key))globe(c,w,t,key,b);
      else if(key==='series'||key==='chart')record(c,w,t,key==='series'?sets[b].split(','):sets,title,b);
      else eclipse(c,w,t,key,b);
      if(celestial)label(c,w-15,383,'Not to scale',w<800?19:16,'#cedefa','right');
    }
    function resize(){
      const r=canvas.getBoundingClientRect();
      if(r.width<1||r.height<1)return;
      const scale=min(2,window.devicePixelRatio||1,1650/r.width);
      w=max(600,400*r.width/r.height);terrain=null;
      canvas.width=round(r.width*scale);canvas.height=round(r.height*scale);draw(t);
    }
    const watcher=new ResizeObserver(resize);watcher.observe(canvas);resize();
    const jobs=[];
    if(['orbit','satellite','race','globe','tilt','planets','alignment','crossing','coverage','lunar','distinguish'].includes(key)){
      jobs.push(load('day','day.jpg'),load('night','night.png'),load('clouds','clouds.png'));
    }
    if(['moon','satellite','race','alignment','crossing','coverage','lunar','distinguish'].includes(key))jobs.push(load('moon','moon.jpg'));
    Promise.all(jobs).then(()=>draw(t));
    return {draw,dispose(){dead=true;watcher.disconnect();}};
  }
  window.SpaceScenes={has,mount};
})();
