'use strict';
// Each activity keeps its state inside one round. The shared controller handles
// voice, replay, rewards and the one-star-per-round rule.
window.AcornArcade=(()=>{
  const games=new Map();
  function register(key,goals,run){
    const skills=goals.split('|');
    if(skills.length!==7 || games.has(key))throw Error('Invalid activity: '+key);
    games.set(key,{key,skills,run});
  }
  function play(activity,y,r,ui){
    const {board,make,button,tone,mix,hint,win,ask}=ui;
    const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
    const at=(...a)=>a[y];
    const photo=(p,name,desc=name)=>{
      const img=make(p,'img','','ax-photo');
      const dir=['fish','apple','ball','box','flower','star'].includes(name)?'k-maths/art':'k-art';
      img.alt=desc;
      img.src='assets/'+dir+'/'+name+'.webp';
      return img;
    };
    const scene=make(board,'div','','ax-scene ax-'+activity.key);
    const bar=(cls='',p=board)=>make(p,'div','','ax-bar '+cls);
    const btn=(p,text,fn,cls='')=>button(p,text,fn,'ax-btn '+cls);
    const caption=(text,p=scene)=>make(p,'div',text,'ax-caption');
    const display=(text,p=scene)=>make(p,'div',text,'ax-read');
    const ping=(i=0)=>tone([410+i*42]);
    const miss=(message,b)=>{
      hint(message);tone([220]);
      if(b){
        b.classList.add('ax-miss');
        setTimeout(()=>b.classList.remove('ax-miss'),500);
      }
    };
    const done=text=>{scene.classList.add('ax-done');win(text);};
    // Use distinct physical pieces, even for repeated letters or values.
    function build({items,pool=items,cls='',why,success,join=' ',format=String,decorate,auto=false}){
      const rack=bar('ax-rack '+cls,scene);
      const tray=bar('ax-tray '+cls);
      const used=[];
      const slots=items.map((item,i)=>{
        const s=btn(rack,'',()=>remove(i),'ax-slot');
        s.setAttribute('aria-label','Empty space '+(i+1));return s;
      });
      const line=bar('ax-tools');
      const undo=btn(line,'Undo',()=>remove(used.length-1));
      const check=btn(line,'Check',verify,'primary');
      function remove(i){
        if(i<0 || i>=used.length)return;
        const [piece]=used.splice(i,1);piece.b.disabled=false;paint();
        piece.b.focus({preventScroll:true});
      }
      function paint(){
        slots.forEach((s,i)=>{
          const part=used[i];
          s.textContent=part?format(part.item):'';
          s.disabled=!part;
          s.setAttribute('aria-label',part?'Remove '+format(part.item):'Empty space '+(i+1));
          s.classList.toggle('ax-current',i===used.length);
          s.classList.remove('ax-error');
          if(part&&decorate)decorate(s,part.item);
        });
        undo.disabled=!used.length;check.disabled=used.length!==items.length;
        hint('');
      }
      function verify(){
        const i=items.findIndex((item,k)=>used[k]?.item!==item);
        if(i<0)return done(success||items.map(format).join(join));
        slots[i].classList.add('ax-error');
        miss(typeof why==='function'?why(i):why,slots[i]);
      }
      const stack=mix(pool);
      if(stack.join('|')===items.join('|'))stack.reverse();
      stack.forEach(item=>{
        const b=btn(tray,format(item),b=>{
          if(used.length===slots.length)return miss('Tap a filled space to put that piece back.');
          used.push({item,b});b.disabled=true;paint();ping(used.length);
          if(auto&&used.length===items.length)verify();
        });
        if(decorate)decorate(b,item);
      });
      paint();
      hint(y<2?'Tap the pieces in order.':'Tap a piece to place it. Tap a filled space to return it.');
    }
    function collect({right,wrong,cls='',why,success,render,host=scene,onPick}){
      const counter=caption('0 / '+right.length,host);
      const tray=bar('ax-collect '+cls,host);
      let picked=0;
      mix([...right,...wrong]).forEach((item,i)=>{
        const b=btn(tray,item,b=>{
          if(!right.includes(item))return miss(typeof why==='function'?why(item):why,b);
          b.disabled=true;b.classList.add('ax-hit');
          counter.textContent=++picked+' / '+right.length;
          ping(picked);hint('');
          onPick?.(item,picked);
          if(picked===right.length)done(success);
        });
        b.style.setProperty('--i',i);render?.(b,item,i);
      });
    }
    function match({pairs,why,success,cls='',draw}){
      const field=bar('ax-match '+cls,scene);
      const sides=[make(field,'div'),make(field,'div')];
      let selected,found=0;
      sides.forEach((s,side)=>{
        mix(pairs).forEach(pair=>{
          const b=btn(s,pair[side],b=>{
            if(!selected||selected.side===side){
              selected?.b.setAttribute('aria-pressed','false');
              selected={pair,side,b};b.setAttribute('aria-pressed','true');
              hint('Find its partner on the other side.');ping();return;
            }
            if(selected.pair!==pair)return miss(why,b);
            for(const part of [b,selected.b]){
              part.disabled=true;part.removeAttribute('aria-pressed');part.classList.add('ax-hit');
              part.style.setProperty('--pair',found);
            }
            selected=null;ping(++found);hint('');
            if(found===pairs.length)done(success);
          });
          draw?.(b,pair[side],side);
        });
      });
      hint('Tap one on each side to make a pair.');
    }
    // A touch-friendly number pad also supports typing and Enter.
    function number(answer,unit,why,success){
      const form=make(board,'form','','ax-bar ax-answer');
      const label=make(form,'label',unit);
      const input=make(form,'input');
      input.id='ax-value';label.htmlFor=input.id;
      input.inputMode='decimal';input.placeholder='?';input.maxLength=10;
      input.autocomplete='off';
      make(form,'button','Check','primary').type='submit';
      form.onsubmit=e=>{
        e.preventDefault();
        if(input.disabled)return;
        const v=input.value.trim();
        if(!/^-?(?:\d+\.?\d*|\.\d+)$/.test(v))return miss('Enter a number.');
        if(Math.abs(Number(v)-answer)>1e-8){input.select();return miss(why);}
        input.disabled=true;done(success);
      };
    }
    activity.run({...ui,y,r,at,scene,seq,photo,bar,btn,display,caption,ping,miss,done,build,collect,match,number});
  }
  return {register,get:key=>games.get(key),play};
})();
