// Shared Year 2 and Year 4 English player. Keep in-progress responses in this tab, and reveal test feedback only on submission.
window.openEnglishTopic = function(index,year) {
  const bank=year==='2'?window.English2Bank:window.English4Bank, unit=bank[index];
  const path=i=>'early-topic.html?year='+year+'&subject=english&lesson='+i;
  const hub='subject.html?year='+year+'&subject=english';
  const root=document.getElementById('lesson');
  const modes=['learn','practice','test'];
  const requested=new URLSearchParams(location.search).get('mode');
  let mode=modes.includes(requested)?requested:'learn';
  const positions={learn:0,practice:0,test:0};
  const shuffle=a=>{
    const b=a.slice();
    for(let i=b.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [b[i],b[j]]=[b[j],b[i]];
    }
    return b;
  };
  const round=items=>items.map(q=>({q,options:shuffle(q.options),choice:null,first:null}));
  const sessions={learn:round(unit.learn),practice:round(unit.practice),test:round(shuffle(unit.test))};
  const names={learn:'Learn',practice:'Practice',test:'Test'};
  const make=(tag,parent,text,cls)=>{
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    if(cls)node.className=cls;
    if(parent)parent.append(node);
    return node;
  };
  function button(parent,text,click,cls=''){
    const b=make('button',parent,text,cls);
    b.type='button'; b.onclick=click;
    return b;
  }
  const link=(parent,label,href)=>{const a=make('a',parent,label);a.href=href;return a;};
  root.className='e4';
  root.innerHTML='<main><nav class="e4-head" aria-label="Lesson links"><a href="index.html"><img src="assets/acorn-and-shine-logo-display.webp" alt="Acorn &amp; Shine"></a><a href="learning.html?year='+year+'">Year '+year+'</a><a href="'+hub+'">All English topics</a></nav><section id="activity" aria-labelledby="e4-title"></section><nav class="e4-foot" aria-label="More English"></nav></main>';
  const panel=root.querySelector('#activity'),foot=root.querySelector('.e4-foot');
  if(index<6)link(foot,'Listen to the original lesson',path(index)+'&intro=1');
  link(foot,'Reading library',year==='2'?'english-year2-reading.html':'english-practice.html?grade=4&skill=reading');
  link(foot,'Writing studio','english-practice.html?grade='+year+'&skill=writing');
  link(foot,'More exercises','english-practice.html?grade='+year+'&skill='+([2,7,8].includes(index)?'spelling':'grammar'));
  const tabs=modes.map(m=>{
    const b=button(null,names[m],()=>switchTo(m));
    b.dataset.mode=m;
    return b;
  });
  const topics=bank.map((t,i)=>({title:t.title,href:path(i),active:index===i}));
  window.lessonTools.mount(panel,tabs,topics);
  let submitted=false;
  function switchTo(next){
    mode=next;
    const u=new URL(location.href);
    u.searchParams.set('mode',mode);
    history.replaceState(null,'',u);
    draw();
  }
  function jump(i){positions[mode]=i;draw();}
  function startAgain(){
    if(mode==='test')submitted=false;
    sessions[mode]=round(mode==='test'?shuffle(unit.test):unit.practice);
    jump(0);
  }
  const correct=r=>r.choice===r.q.answer;
  function draw(focus=true){
    const items=sessions[mode],i=positions[mode],item=items[i];
    const learn=mode==='learn',test=mode==='test';
    tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
    root.querySelectorAll('.as-topic-strip a').forEach((a,k)=>a.href=path(k)+'&mode='+mode);
    panel.replaceChildren();
    const head=make('div',panel,null,'e4-titlebar');
    const title=make('h1',head,unit.title);title.id='e4-title';title.tabIndex=-1;
    const summary=!item;
    const label=learn?'Example':test&&submitted?'Review':'Question';
    make('b',head,summary?'Results':label+' '+(i+1)+' of '+items.length,'e4-count');
    const progress=make('progress',panel);
    progress.setAttribute('aria-label',label+' progress');
    progress.max=items.length;progress.value=Math.min(i+1,items.length);
    if(focus){
      title.focus({preventScroll:true});
      if(panel.getBoundingClientRect().top<(innerWidth>740?80:0))panel.scrollIntoView({block:'start'});
    }
    if(summary){
      const score=items.filter(r=>r.first===r.q.answer).length;
      make('h2',panel,score+' / '+items.length+(test?' correct':' correct on the first try'),'e4-score');
      make('p',panel,score===items.length?'Excellent work. Try the next topic.':'Choose a question to see the answer and explanation.');
      const review=make('div',panel,null,'e4-grid');
      items.forEach((r,j)=>{
        const hit=r.first===r.q.answer;
        button(review,(j+1)+(hit?' ✓':' ×'),()=>jump(j),hit?'hit':'miss');
      });
      const bottom=make('div',panel,null,'e4-actions');
      button(bottom,'Try again',startAgain);
      if(test)link(bottom,index+1<bank.length?'Next topic →':'All topics',index+1<bank.length?path(index+1):hub);
      else button(bottom,'Take the test →',()=>switchTo('test'),'next');
      return;
    }
    const {q}=item;
    const locked=test?submitted:correct(item);
    const clue=learn||!test||submitted;
    make('div',panel,clue?q.name:'Choose one answer. You can change it before submitting.','e4-skill');
    if(learn)make('p',panel,q.rule,'e4-rule');
    make('div',panel,q.text,'e4-stimulus');
    make('h2',panel,q.ask);
    const response=make('div',null,null,'e4-response');
    response.setAttribute('role','status');
    if(learn){
      make('strong',response,q.answer);
      make('p',response,q.why===q.rule?'Read the example aloud and explain how the rule fits.':q.why);
      response.classList.add('hit');
    }else{
      const opts=make('div',panel,null,'e4-options');
      item.options.forEach((value,k)=>{
        const b=button(opts,'',()=>{
          if(item.first===null)item.first=value;
          item.choice=value;
          draw(false);
          const target=panel.querySelector('.e4-options [aria-pressed=true]');
          if(target.disabled)panel.querySelector('.next')?.focus({preventScroll:true});
          else target.focus({preventScroll:true});
        });
        make('span',b,'ABCD'[k]);make('b',b,value);
        b.disabled=locked;
        b.setAttribute('aria-pressed',String(value===item.choice));
        if(locked&&value===q.answer)b.classList.add('hit');
        if((!test||submitted)&&item.choice===value&&!correct(item))b.classList.add('miss');
      });
      if(item.choice!==null && (!test||submitted)){
        const ok=correct(item);
        response.classList.add(ok?'hit':'miss');
        make('strong',response,ok?'Correct!':test?'Correct answer · '+q.answer:'Try again');
        make('p',response,ok||test?q.why:q.rule);
        if(ok && !test && q.text.includes('___'))make('p',response,q.text.replace('___',q.answer));
        if(!ok&&!test){
          const hint=make('details',response);
          make('summary',hint,'Show answer');
          make('p',hint,q.answer+' — '+q.why);
        }
      }
    }
    panel.append(response);
    const bottom=make('div',panel,null,'e4-actions');
    const back=button(bottom,'← Back',()=>jump(i-1));back.disabled=i===0;
    if(learn){
      const sel=make('select',bottom);
      sel.setAttribute('aria-label','Choose example');
      items.forEach((r,k)=>sel.add(new Option('Example '+(k+1),k,false,k===i)));
      sel.onchange=()=>jump(+sel.value);
    }
    if(i<items.length-1&&((test&&submitted)||(!test&&!learn&&items.every(correct))))button(bottom,'Results',()=>jump(items.length));
    const last=i===items.length-1;
    const next=button(bottom,last?(learn?'Practice →':test&&!submitted?'Submit test':'See score'):'Next →',()=>{
      if(!last)return jump(i+1);
      if(learn)return switchTo('practice');
      if(test&&!submitted){
        const blank=items.findIndex(r=>r.choice===null);
        if(blank!==-1)return jump(blank);
        submitted=true;
        items.forEach(r=>r.first=r.choice);
      }
      jump(items.length);
    },'next');
    next.disabled=!learn&&(test?item.choice===null:!locked);
    if(test){
      const grid=make('div',panel,null,'e4-grid');
      items.forEach((r,j)=>{
        const b=button(grid,String(j+1),()=>jump(j),r.choice===null?'':submitted?(correct(r)?'hit':'miss'):'saved');
        if(i===j)b.setAttribute('aria-current','step');
        b.setAttribute('aria-label','Question '+(j+1)+(r.choice===null?', unanswered':', answered'));
      });
    }
  }
  draw(false);
};
