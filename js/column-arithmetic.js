// Place 0 is the ones column. Keep arithmetic independent of screen coordinates.
(() => {
  const format=n=>n.toLocaleString('en-AU');
  const places=['Ones','Tens','Hundreds','Thousands','10k','100k','1M'];
  const compact=['1','10','100','1k','10k','100k','1M'];
  const carry='<em>1</em>';
  const split=n=>n>=10?carry+n%10:String(n);
  const digits=n=>Array.from(String(n),Number).reverse();

  function create({column:{a,b,add},key,g,narration}){
    const answer=add?a+b:a-b;
    const top=digits(a),bottom=digits(b),result=digits(answer);
    const widthInDigits=Math.max(top.length,bottom.length);
    const size=Math.max(widthInDigits,result.length);
    const equation=format(a)+(add?' + ':' − ')+format(b)+' = ';
    const lines=[[],[],[]];
    const fixed=key!==narration;
    const large=size>4;
    const columns=Array.from({length:size},(_,i)=>({
      x:top[i]??0,y:bottom[i]??0,stage:Math.min(3,i+1)
    }));
    const exchanges=[];
    const line=(step,value)=>lines[step-1].push(value);
    const exchangeStep=(step,value)=>{
      if(!lines[step-1].includes(value))line(step,value);
    };

    if(add){
      let incoming=0;
      for(const [i,c] of columns.entries()){
        const base=c.x+c.y;
        c.base=base;
        c.total=base+incoming;
        // Longer examples use the middle recording for the chain of exchanges.
        if(i>0 && (key==='rAddCol'||key==='vAddCol'))c.stage=i===size-1?3:2;
        if(i>=widthInDigits)c.stage=3;
        if(key==='zAddTrade' && size===2 && i===1)c.stage=3;
        if(key==='zAddTrade' && size===2 && i===0)line(2,split(c.total)+' = 10 + '+c.total%10);
        if(i<widthInDigits){
          if(!large || i<2){
            line(c.stage,c.x+' + '+c.y+' = '+(incoming?base:split(base)));
            if(incoming)line(c.stage,base+' + '+carry+' = '+split(c.total));
          }else{
            line(c.stage,c.x+' + '+c.y+(incoming?' + '+carry:'')+' = '+split(c.total));
          }
        }
        incoming=Number(c.total>=10);
        if(incoming)exchanges.push({from:i,to:i+1,stage:c.stage});
      }
    }else{
      const values=columns.map(c=>c.x);
      const early=key==='zBorrow'&&g===8&&fixed;
      const compare=key==='zLibrary'||(key==='zBorrow'&&!early)||(key==='vSubCol'&&g===3);
      const across=key==='tZero'||key==='zZero'||key==='rSubCol'||key==='vSubCol';
      for(const [i,c] of columns.entries()){
        if(values[i]<c.y){
          let left=i+1;
          while(values[left]===0)left++;
          if(compare&&!i)line(1,c.x+' < '+c.y);
          // One arrow per boundary, even when passing through several zeros.
          for(let j=left;j>i;j--){
            const stage=compare||exchanges.length||i>0?2:1;
            const donor=values[j],receiver=values[j-1];
            values[j]--;
            values[j-1]+=10;
            exchanges.push({from:j,to:j-1,stage});
            const give=donor+' − 1 = '+values[j];
            const take=receiver+' + 10 = '+values[j-1];
            exchangeStep(stage,give);
            exchangeStep(stage,take);
          }
        }
        c.total=values[i]-c.y;
        c.stage=across||compare?3:Math.min(3,i+1);
        if(key==='tSubColumn'&&i===0&&g!==5)c.stage=2;
        if(key==='vSubCol'&&g===3&&!i)c.stage=2;
        if(key==='rSubCol'&&g===4&&!i)c.stage=2;
        if(across && !exchanges.length && i<2)c.stage=i+1;
        if(i<result.length || i<2)line(c.stage,values[i]+' − '+c.y+' = '+c.total);
      }
      // A single exchange may leave the entire second recording for the ones.
      if(!lines[1].length){
        columns[0].stage=2;
        line(2,lines[2].shift());
      }
      if(early)line(3,format(answer)+' + '+format(b)+' = '+format(a));
    }
    line(3,equation+format(answer));
    const steps=lines.map(group=>group.map(v=>'<span>'+v+'</span>').join(''));
    function render(stage){
      const live=exchanges.filter(e=>e.stage<=stage);
      const renamed=columns.map(c=>c.x);
      if(!add)for(const e of live){renamed[e.from]--;renamed[e.to]+=10;}
      const count=stage?size:widthInDigits;
      const w=count<=3?152:count===4?134:110;
      const width=44+count*w;
      const x=i=>width-(i+.5)*w;
      const band=add?219:78;
      const first=add||!stage?76:146;
      const rule=first+105;
      const baseline=stage?293:223;
      const ink='#103454',berry='#a51b52',teal='#006456';
      const txt=(cx,cy,v,fs=48,fill=ink)=>'<text x="'+cx+'" y="'+(cy+fs*.34)+'" font-size="'+fs+'" fill="'+fill+'">'+v+'</text>';
      const ring=(cx,solid)=>'<circle cx="'+cx+'" cy="'+band+'" r="19" fill="'+(solid?berry:'white')+'" stroke="'+berry+'" stroke-width="3"/>'+txt(cx,band,1,31,solid?'white':berry);
      const cell=(cx,cy,h,color)=>'<rect x="'+(cx-w/2+2)+'" y="'+(cy-h/2)+'" width="'+(w-4)+'" height="'+h+'" rx="9" fill="'+color+'"/>';
      const description=equation+(stage===3?format(answer):'?');
      let body=txt(20,first+68,add?'+':'−',42)+txt(20,baseline,'=',40,teal);
      const arrows=[];
      for(const [i,c] of columns.entries()){
        if(i>=count)break;
        const cx=x(i),color=['#ffefc6','#d5f5e9','#deefff','#eee6fc'][i%4];
        const shown=stage>=c.stage;
        const sent=live.some(e=>e.from===i);
        const received=live.some(e=>e.to===i);
        body+=cell(cx,20,39,color)+txt(cx,20,count<=3?places[i]:compact[i],count<=3?23:26);
        body+=cell(cx,first,64,color)+cell(cx,first+68,64,color)+cell(cx,baseline,65,color);
        body+=txt(cx,first,top[i]??'')+txt(cx,first+68,bottom[i]??'');
        if(shown){
          const digit=txt(cx,baseline,result[i]??'',49,teal);
          body+=received&&stage===c.stage?'<g class="ca-answer">'+digit+'</g>':digit;
        }
        if(add){
          if(sent){
            body+=ring(cx-14,false)+txt(cx+15,band,c.total%10,37);
          }else if(received){
            const plus=shown&&i<widthInDigits;
            if(plus)body+=txt(cx-21,band,c.base+' +',30);
            const target=cx+(plus?25:0);
            const token=ring(target,true);
            const move=size<=4 && (shown?stage===c.stage:live.some(e=>e.to===i&&e.stage===stage));
            body+=move?'<g class="ca-carry" style="--travel:'+(x(i-1)-14-target)+'px">'+token+'</g>':token;
          }else if(shown)body+=txt(cx,band,c.x+' + '+c.y,30);
        }else if(sent||received){
          body+='<path d="M'+(cx-21)+' '+(first+18)+'l42 -36" stroke="'+berry+'" stroke-width="4" stroke-linecap="round"/>';
          body+=txt(cx,band,renamed[i],40,berry);
        }
      }
      body+='<path d="M3 '+rule+'H'+(width-2)+'" stroke="'+ink+'" stroke-width="4"/>';
      for(const [k,e] of live.entries()){
        const dest=columns[e.to];
        const plus=dest.stage<=stage&&e.to<widthInDigits&&dest.total<10;
        const start=x(e.from)+(add?-39:30);
        const end=x(e.to)+(add?(plus?51:dest.total>=10&&dest.stage<=stage?34:26):-32);
        const dir=add?-1:1;
        const delay=e.stage===stage&&size>4?k*.18:0;
        arrows.push('<g class="ca-transfer'+(stage===e.stage||add&&stage===dest.stage?' ca-new':'')+'" style="--wait:'+delay+'s">'+
          '<path pathLength="1" d="M'+start+' '+band+' Q'+(start+end)/2+' '+(band-16)+' '+end+' '+band+'" fill="none" stroke="'+berry+'" stroke-width="4" stroke-linecap="round"/>'+
          '<path d="M'+(end-dir*10)+' '+(band-12)+' l'+(dir*14)+' 13 l'+(-dir*19)+' 3Z" fill="'+berry+'"/></g>');
      }
      const context=key==='zLibrary'?'<div class="ca-story">Library · '+a+' books · '+b+' on loan</div>':'';
      return context+'<div class="ca-equation">'+description+'</div>'+
        '<svg class="ca-table" viewBox="0 0 '+width+' '+(baseline+35)+'" role="img" aria-label="'+description+
        '. '+live.map(e=>places[e.from]+' to '+places[e.to]).join('. ')+'">'+body+arrows.join('')+'</svg>';
    }
    return {render,steps,columns,exchanges};
  }
  window.ColumnArithmetic={create};
})();
