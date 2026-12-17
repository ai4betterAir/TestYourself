// Each pair shares one explanation. Clip indices are also the answer IDs,
// so shuffling a test cannot disconnect a picture, voice line or answer.
(() => {
  const shuffle=xs=>{
    const a=xs.slice();
    for(let i=a.length-1;i;i--){
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  };
  function questions(topic,test=false){
    function item(i,kind){
      const pair=topic[Math.floor(i/2)],a=2+2*(i%2),other=2+2*(1-i%2);
      const setup=pair[a],outcome=pair[a+1],steps=[setup,outcome,pair[6]];
      const match=Math.random()<.5;
      const [cue,answer,wrong]=[
        [[setup,0],outcome,pair[other+1]],
        [[outcome,1],setup,pair[other]],
        [[setup,outcome,11],pair[6],pair[7]],
        [[setup,pair[match?a+1:other+1],3],match?4:5,match?5:4]
      ][kind];
      return {i,kind,steps,cue,answer,choices:shuffle([answer,wrong]),picked:null,hint:false};
    }
    const pairs=topic.map((_,n)=>n*2);
    if(!test)return [
      ...pairs.flatMap(i=>[item(i,0),item(i+1,0)]),
      ...pairs.flatMap(i=>[item(i,1),item(i+1,2)])
    ];
    // Draw one question of each kind per investigation, varying conditions
    // and the truth of the claims. Keep the explanations for review.
    const groups=pairs.map(i=>{
      const sides=shuffle([i,i,i+1,i+1]);
      return sides.map((n,k)=>item(n,k));
    });
    return [0,1,3,2].flatMap(k=>shuffle(groups.map(g=>g[k])));
  }
  window.scienceQuestions=questions;
  if(typeof document==='undefined')return;
  const bank=window.ScienceLessons;
  const index=Number(params.get('lesson')),topic=bank?.years[year]?.[index];
  if(!topic||!window.ScienceScene)return;
  const label=year==='K'?'Kindergarten':'Year '+year;
  const root=document.querySelector('#lesson');
  const links=root.querySelector('.early-next');
  if(year==='3'&&lesson.title==='Scientific investigations')links.children[1].href='science-practice.html?year=3&topic=Investigations';
  // Draw chevrons independently of the device's available glyphs.
  function direction(el,label){
    if(label.startsWith('← '))el.classList.add('lab-back');
    if(label.endsWith(' →'))el.classList.add('lab-forward');
    el.textContent=label.replace(/^← | →$/g,'');
  }
  for(const link of links.children)direction(link,link.textContent);
  const template=document.createElement('main');
  template.className='lab';
  template.innerHTML=`
    <div class="lab-head"><a href="subject.html?year=${year}&subject=science">‹ ${label} Science</a>
      <a href="index.html"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a>
      <a href="sign-in.html">Sign in</a></div>
    <section id="activity" class="lab-frame">
      <div class="lab-top">
        <strong class="lab-tag"></strong>
        <button class="lab-listen" type="button" aria-label="Listen to Masrur">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 4q8 8 0 16"/></svg>
          <span>Listen</span>
        </button>
      </div>
      <div class="lab-progress"><strong tabindex="-1"></strong><progress max="10" value="1"></progress></div>
      <div class="lab-content"></div>
      <div class="lab-note" role="status"></div>
    </section>`;
  template.append(links);
  root.replaceChildren(template);
  document.body.classList.add('science-lab');
  const find=s=>root.querySelector(s);
  const content=find('.lab-content'),listen=find('.lab-listen'),note=find('.lab-note');
  const status=find('.lab-progress strong'),bar=find('progress'),activity=find('#activity');
  const make=(tag,cls,body,parent)=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(body!==null)node.textContent=body;
    if(parent)parent.append(node);
    return node;
  };
  const button=(parent,label,fn,cls='')=>{
    const el=make('button',cls,label,parent);
    if(parent?.classList.contains('lab-controls'))direction(el,label);
    el.type='button';el.onclick=fn;
    return el;
  };
  const line=id=>bank.lines[id];
  find('.lab-tag').textContent=lesson.title;
  let player=null;
  const previews=[];
  const space=pair=>window.SpacePlayer&&window.SpaceScenes?.has(pair);
  let context,source,version=0,auto=false,muted=false,playlist=[];
  const buffers=new Map();
  const clip=id=>{
    const [k,start,len]=bank.tracks[id];
    if(!buffers.has(k)){
      if(buffers.size>=6)buffers.delete(buffers.keys().next().value);
      buffers.set(k,fetch('assets/guide-voice/'+bank.files[k]).then(r=>{
        if(!r.ok)throw Error('Audio unavailable');
        return r.arrayBuffer();
      }).then(bytes=>context.decodeAudioData(bytes)).catch(e=>{buffers.delete(k);throw e;}));
    }
    return buffers.get(k).then(buffer=>({buffer,start,len}));
  };
  function stop(){
    version++;player?.freeze();
    if(source){source.stop();source=null;}
    listen.lastElementChild.textContent='Listen';
    listen.setAttribute('aria-label','Listen to Masrur');
    content.querySelector('.lab-hold')?.classList.remove('lab-hold');
    content.querySelectorAll('.lab-speaking').forEach(el=>el.classList.remove('lab-speaking'));
  }
  async function play(sequence,offset=0){
    stop();
    const token=version;
    if(sequence[0]?.at!=null)player?.prepare();
    note.textContent='';
    listen.lastElementChild.textContent='Stop';
    listen.setAttribute('aria-label','Stop narration');
    try{
      context??=new (window.AudioContext||window.webkitAudioContext)();
      await context.resume();
      for(const [j,entry] of sequence.entries()){
        if(token!==version)return;
        const {id,node,show}=entry;
        if(sequence[j+1])clip(sequence[j+1].id).catch(()=>{});
        const {buffer,start,len}=await clip(id);
        if(token!==version)return;
        show?.(sequence[j+1]?.id);
        node?.classList.add('lab-speaking');
        source=context.createBufferSource();source.buffer=buffer;source.connect(context.destination);
        await new Promise(resolve=>{
          source.onended=resolve;
          const when=context.currentTime+.06,from=j===0?Math.min(offset,len-1):0;
          if(entry.at!=null)source.playbackRate.value=player.start(entry.at,context,when,from);
          source.start(when,(start+from)/1000,(len-from)/1000);
        });
        if(token!==version)return;
        if(entry.at!=null)player?.finish(entry.at);
        node?.classList.remove('lab-speaking');
        source=null;
      }
      if(token===version)stop();
    }catch{
      if(token===version){stop();note.textContent='Audio could not load. Tap Listen to try again.';}
    }
  }
  listen.onclick=()=>{
    if(listen.textContent.trim()==='Stop'){auto=false;muted=true;player?.mute();stop();return;}
    auto=true;muted=false;play(playlist);
  };
  window.addEventListener('pagehide',stop);
  const modeButtons=['learn','practice','test'].map(m=>{
    const btn=button(null,m[0].toUpperCase()+m.slice(1),()=>{mode=m;render();});
    btn.dataset.mode=m;
    return btn;
  });
  const hasSpace=topic.some(space);
  if(hasSpace){
    template.classList.add('space-topic');
    const header=find('.lab-head'),menu=make('select','space-menu',null);
    menu.setAttribute('aria-label','Choose a Science topic');
    menu.add(new Option(label+' Science',''));
    for(const link of lesson.links)menu.add(new Option(link.title,link.href));
    menu.onchange=()=>{if(menu.value)location.href=menu.value;};
    const modes=make('div','space-modes',null);
    modes.append(...modeButtons);
    header.replaceChildren(header.children[1],modes,menu);
    header.classList.add('as-lesson-tools');
  }else window.lessonTools.mount(activity,modeButtons,lesson.links);
  const start=(name,max)=>Math.min(max,Math.max(0,(parseInt(params.get(name),10)||1)-1));
  let example=start('example',9),exercise=start('question',19),at=0;
  let mode=['practice','test'].includes(params.get('mode'))?params.get('mode'):'learn';
  let practice=questions(topic),test=[],taking=false,review=false;
  function stage(message,pos,total){
    status.textContent=message;bar.max=total;bar.value=pos;
    bar.setAttribute('aria-label',message);
  }
  function explain(i,container,steps){
    const pair=topic[Math.floor(i/2)];
    const body=make('div','lab-work',null,container);
    const scene=make('div','lab-art',null,body);
    const graphic=make('div','lab-drawing',null,scene);
    graphic.setAttribute('role','img');
    graphic.setAttribute('aria-label',steps.map(line).join(' '));
    function animate(hold=false){
      graphic.classList.toggle('lab-hold',hold===true);
      graphic.innerHTML=window.ScienceScene(pair[0],i%2,pair[1]);
    }
    if(!space(pair))animate();
    const replay=button(scene,'',animate,'lab-replay');
    replay.innerHTML='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/></svg>';
    replay.setAttribute('aria-label','Replay the animation');
    const captions=make('div','lab-steps',null,body);
    const entries=steps.map((id,n)=>{
      const node=button(captions,'',()=>{muted=false;play([entries[n]]);},'lab-step');
      make('span','lab-index',String(n+1),node);
      make('span','lab-copy',line(id),node);
      node.setAttribute('aria-label','Listen to step '+(n+1)+'. '+line(id));
      return {id,node,show:n===2?null:next=>animate(n===0&&next===steps[1])};
    });
    if(space(pair)){
      body.classList.add('space-work');
      player=window.SpacePlayer.create(scene,pair,i%2,entries,{
        stop,speak:(items,from)=>{muted=false;play(items,from);},wait:auto
      });
    }
    playlist.push(...entries);
  }
  function learn(){
    stage('Example '+(example+1)+' of 10',example+1,10);
    const jump=make('select','lab-jump',null,find('.lab-progress'));
    jump.setAttribute('aria-label','Choose a demonstration');
    const selected=topic[Math.floor(example/2)];
    if(space(selected)){
      template.classList.add('space-lesson');
      for(let j=0;j<10;j++){
        const p=topic[Math.floor(j/2)];
        jump.add(new Option((j+1)+' · '+p[1]+' '+(j%2?'B':'A'),j));
      }
      jump.value=example;
      jump.onchange=()=>{example=Number(jump.value);render();};
      find('.lab-progress').append(jump);
      make('h1','space-title',window.SpacePlayer.title(selected),find('.lab-top'));
    }else{
      topic.forEach(([,title],i)=>jump.add(new Option((i+1)+' · '+title,i)));
      jump.value=Math.floor(example/2);
      jump.onchange=()=>{example=2*Number(jump.value);render();};
      const pair=selected;
      make('h1','',pair[1],content);
      const tabs=make('div','lab-pair',null,content);
      tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Change the example');
      for(const n of [0,1]){
        const pick=button(tabs,(n?'B':'A')+' · '+line(pair[2+n*2]),()=>{
          example=2*Math.floor(example/2)+n;render(false);
          find('.lab-pair [aria-pressed=true]').focus({preventScroll:true});
        });
        pick.setAttribute('aria-pressed',example%2===n);
      }
    }
    const pair=selected,offset=2+2*(example%2);
    explain(example,content,[pair[offset],pair[offset+1],pair[6]]);
    const controls=make('div','lab-controls',null,content);
    if(example)button(controls,'← Back',()=>{example--;render();});
    button(controls,'Your turn',()=>{mode='practice';exercise=example;render();},'lab-gold');
    if(example<9)button(controls,'Next example →',()=>{example++;render();},'lab-next');
    else button(controls,'Practise all →',()=>{mode='practice';exercise=0;render();},'lab-next');
  }
  function testStart(){
    stage('Test',0,20);
    make('h1','',lesson.title,content);
    make('p','lab-intro','Answer 20 questions. You can change your answers before submitting. Review each experiment afterwards.',content);
    button(content,'Start test',()=>{test=questions(topic,true);at=0;taking=true;review=false;render();},'lab-next');
  }
  function complete(){
    stage('Practice complete',20,20);
    make('h1','','You solved all 20 questions!',content);
    make('p','lab-intro',practice.filter(q=>!q.hint).length+' on your own · '+practice.filter(q=>q.hint).length+' with help',content);
    playlist=[{id:7}];
    const controls=make('div','lab-controls',null,content);
    button(controls,'Try again',()=>{practice=questions(topic);exercise=0;render();});
    button(controls,'Take a test →',()=>{mode='test';review=false;render();},'lab-next');
  }
  function challenge(){
    const trial=mode==='test',inReview=trial&&review,n=trial?at:exercise,items=trial?test:practice,q=items[n];
    const solved=q.picked===q.answer,worked=trial?review:q.hint||solved;
    const part=trial?(review?'Review':'Test'):'Practice';
    stage(part+' · '+(n+1)+' of 20',n+1,20);
    make('h1','',topic[Math.floor(q.i/2)][1],content);
    if(inReview)make('strong','lab-score','Score '+items.filter(t=>t.picked===t.answer).length+' / 20',content);
    const prompt=make('div','lab-question',null,content);
    const cues=q.cue.map(id=>({id,node:make('span','',line(id),prompt)}));
    playlist.push(...cues);
    const choices=make('div','lab-choices',null,content);
    const answerNodes=[];
    for(const id of q.choices){
      const chosen=q.picked===id;
      const node=button(choices,line(id),()=>{
        if(taking){
          q.picked=id;
          answerNodes.forEach(b=>b.setAttribute('aria-pressed',b===node));
          const dot=find('.lab-dots').children[n];dot.classList.add('answered');
          dot.setAttribute('aria-label','Question '+(n+1)+', answered');
        }else{
          q.picked=id;
          if(id!==q.answer)q.hint=true;
          render(false,false);
          if(!muted)play(playlist);
          find(solved||q.answer===id?'.lab-next':'.lab-step').focus({preventScroll:true});
        }
      });
      // Put both possible outcomes on equal footing for early readers.
      // The diagram follows the choice ID, even when the buttons swap sides.
      if(!worked&&q.kind===0&&['K','1','2'].includes(year)){
        const pair=topic[Math.floor(q.i/2)];
        const picture=make('span','lab-picture lab-drawing',null);
        picture.setAttribute('aria-hidden','true');
        const side=id===pair[5]?1:0;
        node.prepend(picture);
        if(space(pair)){
          const canvas=make('canvas','',null,picture);
          const preview=window.SpaceScenes.mount(canvas,pair,side);
          previews.push(preview);
          preview.draw(1);
        }else{
          picture.innerHTML=window.ScienceScene(pair[0],side,pair[1])
            .replaceAll('id="','id="choice'+id+'-').replaceAll('url(#','url(#choice'+id+'-');
        }
        node.setAttribute('aria-label',line(id));
        choices.classList.add('lab-pictured');
      }
      answerNodes.push(node);
      node.setAttribute('aria-pressed',chosen);
      if(chosen&&worked)node.classList.add(solved?'lab-yes':'lab-no');
      if(inReview&&id===q.answer)node.classList.add('lab-yes');
      node.disabled=inReview||(!trial&&solved);
      playlist.push({id,node});
    }
    if(worked){
      const msg=inReview?(q.picked===null?'Unanswered. ':solved?'Correct. ':'Try this again. ')+'Answer: '+line(q.answer):
        solved?'Well done!':q.picked===null?'Watch the demonstration, then try again.':'Let’s look again. Try once more.';
      const feedback=make('p','lab-feedback',msg,content);
      feedback.setAttribute('role','status');
      playlist=inReview?[{id:q.answer}]:[{id:solved?7:6,node:feedback}];
      explain(q.i,content,q.steps);
      if(!solved&&!trial)playlist.push({id:8});
    }
    if(trial){
      const dots=make('div','lab-dots',null,content);
      items.forEach((item,j)=>{
        const picked=item.picked!==null;
        const dot=button(dots,String(j+1),()=>{at=j;render();},review?
          item.picked===item.answer?'lab-yes':'lab-no':picked?'answered':'');
        dot.setAttribute('aria-label','Question '+(j+1)+', '+(review?(item.picked===item.answer?'correct':'missed'):picked?'answered':'unanswered'));
        if(n===j)dot.setAttribute('aria-current','step');
      });
    }
    const controls=make('div','lab-controls',null,content);
    if(n>0)button(controls,'← Back',()=>{if(trial)at--;else exercise--;render();});
    if(!trial){
      if(!solved){
        button(controls,q.hint?'Hear the steps':'Show me how',()=>{
          q.hint=true;muted=false;render(false,false);play(playlist);
        },'lab-gold');
        button(controls,'See example',()=>{mode='learn';example=q.i;render();});
      }else button(controls,'Continue →',()=>{
        const pending=items.findIndex((item,j)=>j>n&&item.picked!==item.answer);
        const first=items.findIndex(item=>item.picked!==item.answer);
        exercise=pending>=0?pending:first>=0?first:20;
        render();
      },'lab-next');
    }else{
      if(n<19)button(controls,'Next →',()=>{at++;render();},'lab-next');
      if(review)button(controls,'New test',()=>{review=false;render();});
      else button(controls,'Submit test',()=>{
        const finish=()=>{taking=false;review=true;at=0;render();};
        const left=items.filter(t=>t.picked===null).length;
        if(!left)return finish();
        stop();controls.replaceChildren();
        make('strong','',left+' unanswered. Finish anyway?',controls);
        button(controls,'Keep going',()=>render()).focus();
        button(controls,'Finish now',finish,'lab-gold');
      });
    }
  }
  function render(focus=true,speak=true){
    stop();player?.dispose();player=null;
    for(const preview of previews.splice(0))preview.dispose();
    template.classList.remove('space-lesson');
    find('.space-title')?.remove();
    const menu=find('.space-menu');
    if(menu)menu.disabled=taking;
    playlist=[];content.replaceChildren();note.textContent='';
    find('.lab-jump')?.remove();
    modeButtons.forEach(btn=>{
      btn.setAttribute('aria-pressed',mode===btn.dataset.mode);
      btn.disabled=taking&&btn.dataset.mode!=='test';
    });
    if(mode==='learn')learn();
    else if(mode==='test'&&!taking&&!review)testStart();
    else if(mode==='practice'&&exercise===20)complete();
    else challenge();
    listen.hidden=!playlist.length;
    if(focus){
      status.focus({preventScroll:true});
      if(activity.getBoundingClientRect().top<0)activity.scrollIntoView({block:'start'});
    }
    if(auto&&speak&&playlist.length)play(playlist);
  }
  render(false);
})();
