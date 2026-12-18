// The same three entries drive the captions, playback position and narration.
// Seeking stops the outstanding audio queue before starting at a new offset.
(() => {
  const prompts={
    day:'What changes from day to night?', stars:'Where do the stars go in the day?',
    shadow:'Which way will the shadow point?', length:'Why does a shadow change length?',
    globe:'Why do we have day and night?', tilt:'Why do seasons change?',
    sky:'What happens when clouds cover the Sun?', orbit:'How does Earth move?',
    moon:'Why does the Moon look different?', satellite:'What orbits what?',
    race:'Whose year is shorter?',alignment:'What causes an eclipse?',
    crossing:'Why isn’t there an eclipse every month?', coverage:'What changes with your location?',
    lunar:'How much of the Moon is in shadow?',distinguish:'Is it a phase or an eclipse?'
  };
  function title(pair){
    return window.ScienceStudio?.title(pair)||prompts[pair[0]]||pair[1];
  }
  function create(scene,pair,side,entries,callbacks){
    const node=document.createElement('div');
    node.className='space-screen';
    node.innerHTML=`<canvas role="img"></canvas>
      <div class="space-transport">
        <button type="button" class="space-toggle"></button>
        <button type="button" aria-label="Replay from the beginning" class="space-rewind">
          <svg viewBox="0 0 24 24"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/></svg>
        </button>
        <input type="range" min="0" max="1000" step="1" value="0" aria-label="Animation timeline">
        <select aria-label="Playback speed"><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option></select>
      </div>`;
    scene.replaceChildren(node);
    const get=s=>node.querySelector(s);
    const canvas=get('canvas'),slider=get('input'),toggle=get('.space-toggle'),speed=get('select');
    canvas.setAttribute('aria-label',entries.map(e=>e.node.innerText.replace(/^\d+\s*/,'')).join(' '));
    const sceneView=mount(canvas,pair,side);
    const lengths=entries.map(e=>window.ScienceLessons.tracks[e.id][2]);
    const marks=[0,lengths[0],lengths[0]+lengths[1],lengths.reduce((x,y)=>x+y)];
    const total=marks[3];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let position=0,frame=0,running=false,voiced=false,offset=0,anchor=0;
    let sound=null,active=-1,disposed=false,resumeAfterDrag=false;
    const locate=ms=>ms<marks[1]?0:ms<marks[2]?1:2;
    function paint(ms){
      if(disposed)return;
      position=Math.max(0,Math.min(ms,total));
      const index=locate(position);
      if(active!==index){
        active=index;
        entries.forEach(({node},n)=>{
          node.classList.toggle('space-current',n===index);
          if(n===index)node.setAttribute('aria-current','step');
          else node.removeAttribute('aria-current');
        });
      }
      const phase=(position-marks[index])/lengths[index];
      const ratio=position/total;
      slider.value=Math.round(ratio*1000);
      slider.style.setProperty('--played',(ratio*100)+'%');
      slider.setAttribute('aria-valuetext','Step '+(index+1)+' of 3, '+Math.round(100*ratio)+' percent');
      sceneView.draw((index+phase)/3);
    }
    function state(on){
      running=on;
      const label=on?'Pause':'Play';
      toggle.setAttribute('aria-label',label);
      toggle.innerHTML='<svg viewBox="0 0 24 24">'+(on?
        '<path fill="currentColor" stroke="none" d="M5 4h5v16H5zm9 0h5v16h-5z"/>':
        '<path fill="currentColor" stroke="none" d="M6 3l15 9-15 9z"/>')+'</svg>';
    }
    function freeze(){
      cancelAnimationFrame(frame);
      sound=null;
      state(false);
    }
    function tick(now){
      if(!running||disposed)return;
      const pos=sound?sound.base+Math.max(0,(sound.clock.currentTime-sound.start)*1000)*sound.rate:
        offset+(now-anchor)*Number(speed.value);
      paint(Math.min(pos,sound?sound.end:total));
      if(position>=total||sound&&position>=sound.end)freeze();
      else frame=requestAnimationFrame(tick);
    }
    function playVisual(){
      freeze();anchor=performance.now();offset=position;
      state(true);frame=requestAnimationFrame(tick);
    }
    function pause(){
      callbacks.stop();
      freeze();
    }
    function resume(){
      if(position>=total-1)paint(0);
      if(voiced){
        const n=locate(position);
        callbacks.speak(entries.slice(n),position-marks[n]);
      }else playVisual();
    }
    entries.forEach((entry,i)=>{
      entry.at=i;
      entry.node.onclick=()=>{
        pause();voiced=true;paint(marks[i]);callbacks.speak([entry],0);
      };
    });
    toggle.onclick=()=>running?pause():resume();
    get('.space-rewind').onclick=()=>{pause();paint(0);resume();};
    slider.oninput=()=>{
      if(running)resumeAfterDrag=true;
      pause();paint(Number(slider.value)*total/1000);
    };
    slider.onchange=()=>{if(resumeAfterDrag)resume();resumeAfterDrag=false;};
    speed.onchange=()=>{if(running){pause();resume();}};
    state(false);
    paint(reduced?total:0);
    if(!reduced&&!callbacks.wait)playVisual();
    return {
      prepare(){freeze();voiced=true;state(true);},
      start(i,clock,start,from){
        cancelAnimationFrame(frame);
        const base=marks[i]+from,rate=Number(speed.value);
        sound={base,start,clock,rate,end:marks[i+1]};
        paint(base);state(true);frame=requestAnimationFrame(tick);
        return rate;
      },
      finish(i){freeze();paint(marks[i+1]);},
      freeze,
      mute(){voiced=false;},
      dispose(){disposed=true;freeze();sceneView.dispose();}
    };
  }
  function renderer(pair){
    return [window.ScienceStudio,window.SpaceScenes].find(view=>view?.has(pair));
  }
  function mount(canvas,pair,side){return renderer(pair).mount(canvas,pair,side);}
  window.SpacePlayer={title,create,mount,supports:pair=>!!renderer(pair)};
})();
