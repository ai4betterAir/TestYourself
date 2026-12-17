// Draw from the question data so the picture and the worked solution agree.
(() => {
  const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const svg=(w,h,label,content)=>`<svg class="mm-drawing" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${content}</svg>`;
  const hand=(degrees,length,width,colour)=>`<path d="M100 100v-${length}" transform="rotate(${degrees} 100 100)" stroke="${colour}" stroke-width="${width}" stroke-linecap="round"/>`;
  function clock(h,m){
    const marks=series(12,i=>{
      const a=Math.PI*i/6;
      return `<text x="${100+76*Math.sin(a)}" y="${106-76*Math.cos(a)}">${i||12}</text>`;
    });
    return svg(200,200,'Short hand at hour '+h+', long hand pointing to '+(m/5||12),
      '<circle cx="100" cy="100" r="95" stroke="#007465" stroke-width="7" fill="#fff"/>'+marks+
      hand(30*h+m/2,45,11,'#092354')+hand(6*m,62,6,'#c14c00')+'<circle cx="100" cy="100" r="7"/>');
  }
  function polygon(n){
    const vertices=Array.from({length:n},(_,i)=>{
      const angle=2*Math.PI*i/n+(n===4?Math.PI/4:0);
      return [100+89*Math.sin(angle),100-89*Math.cos(angle)];
    });
    const [x,y]=vertices[0];
    return svg(200,200,'Shape with '+n+' straight edges',`<polygon points="${vertices.join(' ')}" stroke="#007463" stroke-width="6" fill="#9beacf"/><circle cx="${x}" cy="${y}" r="10" fill="#ffb400" stroke="#754600" stroke-width="2"/>`);
  }
  function ruler(a,b){
    return svg(444,114,'Ribbon from '+a+' to '+b+' centimetres',
      `<rect x="${22+40*a}" y="5" width="${40*(b-a)}" height="34" rx="3" fill="#008978"/>
      <rect x="3" y="42" width="438" height="68" rx="9" fill="#ffda65"/>`+
      series(11,i=>`<path d="M${22+40*i} 42v26" stroke="#122853" stroke-width="3"/><text x="${22+40*i}" y="95" font-size="23">${i}</text>`));
  }
  const tiles=(values,labels=[],highlight=-1)=>'<div class="mm-cards">'+values.map((v,i)=>
    `<div><b class="${i===highlight?'gold':'mint'}">${v}</b>${labels[i]||''}</div>`).join('')+'</div>';
  const dots=n=>'<i></i>'.repeat(n);
  window.orchardFigure=([kind,...args],worked)=>{
    const [a,b]=args;
    switch(kind){
      case 'places':return tiles(args,['Hundreds','Tens','Ones']);
      case 'digit':return tiles([...String(a)],[],b);
      case 'tiles':return tiles(args,[],args.indexOf('?'));
      case 'mat':
      case 'array':return `<div class="mm-array ${kind}" style="--columns:${b};--rows:${a}" role="img" aria-label="${a} rows of ${b} ${kind==='mat'?'tiles':'dots'}">${dots(a*b)}</div>`;
      case 'strip':return `<div class="mm-strip" role="img" aria-label="${b} shaded parts out of ${a}">${series(a,i=>'<i class="'+(i<b?'shaded':'')+'"></i>')}</div>`;
      case 'ruler':return ruler(a,b);
      case 'kg':
      case 'litres':return '<div class="mm-cards '+kind+'">'+a.map((value,i)=>
        `<div><b style="--amount:${value}">${value}${kind==='kg'?' kg':' L'}</b>${b[i]}</div>`).join('')+'</div>';
      case 'clock':return clock(a,b);
      case 'coins':return '<div class="mm-coins"><b>'+a+'c</b><b>'+b+'c</b></div>';
      case 'bill':return tiles([a+'c',b+'c'],['Paid','Price'],1);
      case 'shape':return polygon(a);
      case 'arrow':{
        const arrow=i=>`<b style="transform:rotate(${90*i}deg)" aria-label="${['Up','Right','Down','Left'][i%4]}">↑</b>`;
        return '<div class="mm-arrows">'+arrow(a)+(worked?'<span>then</span>'+arrow(a+b):'')+'</div>';
      }
      case 'chart':return '<div class="mm-chart">'+a.map((v,i)=>
        `<span>${b[i]}</span><div role="img" aria-label="${v} votes">${dots(v)}</div>`).join('')+'</div>';
    }
  };
})();
