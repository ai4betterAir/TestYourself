// Navigation shared by the K–6 topic renderers. Keep the original controls
// and handlers so practice answers, tests and narration stay with their lesson.
(() => {
  const params = new URLSearchParams(location.search);
  const year = params.get('year'), subject = params.get('subject');
  const index = Number(params.get('lesson'));
  const make = (tag, cls, name) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (name) el.setAttribute('aria-label', name);
    return el;
  };

  function mount(activity, controls, items, song) {
    if (!activity || !items.length || !controls.length) return;
    const bar = make('div','as-lesson-tools');
    const modes = make('div','as-view-switch','Lesson activities');
    modes.setAttribute('role','group');
    modes.append(...controls);
    const list = make('div','as-topics','Choose a lesson');
    list.setAttribute('role','navigation');
    const strip = make('div','as-topic-strip');
    for (const item of items) {
      const link = document.createElement('a');
      link.href = item.href;
      link.textContent = item.title;
      if (item.active) link.setAttribute('aria-current','page');
      strip.append(link);
    }
    function arrow(dir) {
      const b = make('button','as-slide',dir < 0 ? 'Previous topics' : 'More topics');
      b.type='button';
      b.textContent = dir < 0 ? '‹' : '›';
      b.onclick = () => strip.scrollBy({left:dir*Math.max(100,strip.clientWidth-45)});
      return b;
    }
    const left = arrow(-1), right = arrow(1);
    list.append(left,strip,right);
    bar.append(modes,list);
    activity.before(bar);
    const current = strip.querySelector('[aria-current]');
    function edges() {
      left.disabled = strip.scrollLeft < 1;
      right.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
    }
    function fit() {
      left.hidden = right.hidden = true;
      left.hidden = right.hidden = strip.scrollWidth <= strip.clientWidth + 1;
      if (current) strip.scrollLeft = current.offsetLeft + (current.offsetWidth-strip.clientWidth)/2;
      edges();
    }
    strip.addEventListener('scroll',edges);
    new ResizeObserver(fit).observe(bar);
    document.fonts.ready.then(fit);
    fit();

    const learn = controls.find(c=>c.dataset.mode==='learn') || controls[0];
    if (learn.dataset.mode) {
      const lock = () => { list.inert = learn.disabled; list.hidden = learn.disabled; };
      new MutationObserver(lock).observe(learn,{attributes:true,attributeFilter:['disabled']});
      lock();
    }
    if (!song) return;
    const sing = make('button','as-sing');
    sing.type='button';
    sing.textContent='♫ Sing & Learn';
    sing.setAttribute('aria-pressed','false');
    modes.append(sing);
    const panel = make('section','as-song-panel');
    panel.hidden=true;
    activity.after(panel);
    let frame;
    const close = () => {
      if (panel.hidden) return;
      frame?.contentDocument?.querySelector('audio')?.pause();
      panel.hidden=true;
      activity.hidden=false;
      sing.setAttribute('aria-pressed','false');
      modes.classList.remove('as-singing');
    };
    function open() {
      if (sing.disabled) return;
      song.stop();
      if (song.lyrics) {
        if (!panel.hasChildNodes()) {
          const title=document.createElement('h2');
          title.textContent=song.title;
          const hint=document.createElement('p');
          hint.textContent='Sing together using the words below.';
          const words=document.createElement('div');
          words.innerHTML=song.lyrics;
          panel.append(title,hint,words);
        }
      } else {
        const track=song.track();
        if (!frame || frame.dataset.track !== String(track)) {
          frame=make('iframe','as-player');
          frame.title='Sing & Learn';
          frame.dataset.track=track;
          frame.src='counting-songs.html?embed=1&guided=1&topic='+index+'&song='+track;
          panel.replaceChildren(frame);
        }
      }
      panel.hidden=false;
      activity.hidden=true;
      sing.setAttribute('aria-pressed','true');
      modes.classList.add('as-singing');
    }
    sing.onclick=open;
    if (learn.dataset.mode) {
      const sync=()=>{sing.disabled=learn.disabled; if(learn.disabled)close();};
      new MutationObserver(sync).observe(learn,{attributes:true,attributeFilter:['disabled']});
      sync();
    }
    activity.parentElement.addEventListener('click',e=>{
      const target=e.target.closest('[data-mode],.as-view-switch a');
      if (!target || panel.hidden) return;
      close();
      if (target.matches('[aria-pressed=true],[aria-current=page]')) {
        e.preventDefault();
        e.stopPropagation();
      }
    },true);
    return {open,close,bar};
  }

  window.lessonTools = {
    mount,
    install(lesson) {
      if (!lesson || document.querySelector('.as-lesson-tools')) return;
      const root=document.querySelector('#lesson');
      const activity=root.querySelector('#activity');
      if (!activity) return;
      let items=lesson.links;
      const base=subject==='maths' && window.mathsPath?.(year);
      const math=base && year==='2' && window.year2Extra ? base.concat(window.year2Extra) : base;
      if (math) {
        const selected=math.find(u=>u.i===index && u.op===(params.get('op')||'')) || math.find(u=>u.i===index);
        items=math.map(u=>({title:u.topic[0],href:u.href,active:u===selected}));
      }
      const reader=root.querySelector('.guide-pages');
      if (reader) {
        mount(activity,[...reader.children],items);
        root.querySelector('.as-view-switch').classList.add('guide-pages');
        reader.remove();
        return;
      }
      const modes=root.querySelector('.yp-modes');
      if (modes) {
        const controls=[...modes.querySelectorAll('[data-mode]')];
        const song=year==='K' && math ? {
          stop:()=>window.dispatchEvent(new Event('km-song-open')),
          track:()=>{
            const href=root.querySelector('.sg-extra')?.href;
            const picture=href && Number(new URL(href).searchParams.get('lesson'));
            if (picture) return window.KMaths.songFor(picture);
            return index===0 ? 1 : [1,4,6,10,12,13][index];
          }
        }:null;
        mount(activity,controls,items,song);
        if (!modes.childElementCount) modes.remove();
        const extra=root.querySelector('.sg-extra');
        const links=root.querySelector('.yp-links');
        if(extra && links)links.prepend(extra);
        return;
      }
      if (activity.classList.contains('ke-panel')) return;
      const learn=make('a','');
      learn.textContent='Learn';
      learn.href='#activity';
      learn.setAttribute('aria-current','page');
      mount(activity,[learn],items);
    }
  };
})();
