// Place 0 is the ones column. Keep arithmetic independent of screen coordinates.
(() => {
  const format=n=>n.toLocaleString('en-AU');
  const places=['Ones','Tens','Hundreds','Thousands','10k','100k','1M'];
  const compact=['1','10','100','1k','10k','100k','1M'];
  const carry='<em>1</em>';
  const split=n=>n>=10?carry+n%10:String(n);
  const digits=n=>Array.from(String(n),Number).reverse();

  // A fixed example has its own final sentence. Test results use the same voice
  // to read three-digit groups, so new questions work without a speech service.
  function numberKeys(n){
    const group=v=>[v-v%100,v%100].filter(Boolean).map(String);
    if(!n)return ['0'];
    return [
      ...(n>=1000000?['1000000']:[]),
      ...(Math.floor(n/1000)%1000?[...group(Math.floor(n/1000)%1000),'1000']:[]),
      ...group(n%1000)
    ];
  }

  function create({column:{a,b,add},key}){
    const answer=add?a+b:a-b;
    const top=digits(a),bottom=digits(b),result=digits(answer);
    const widthInDigits=Math.max(top.length,bottom.length);
    const size=Math.max(widthInDigits,result.length);
    const equation=format(a)+(add?' + ':' − ')+format(b)+' = ';
    const lines=[[],[],[]],speech=[[],[],[]];
    const columns=Array.from({length:size},(_,i)=>({
      x:top[i]??0,y:bottom[i]??0,stage:Math.min(i+1,3)
    }));
    const exchanges=[];
    // Each recording carries a snapshot of what the child should see when it starts.
    let written=0,worked=0,stage=1,focus=0;
    function say(audioKey,extra={}){
      speech[stage-1].push({audioKey,stage,focus,written,worked,moved:exchanges.length,
        line:lines[stage-1].length-1,...extra});
    }
    const line=value=>lines[stage-1].push(value);
    const exchangeLine=value=>{
      if(!lines[stage-1].includes(value))line(value);
    };
    const write=(i,c)=>{
      c.stage=stage;
      written=i+1;
      if(i<result.length)say('write'+i+'.'+c.total%10);
    };

    if(add){
      let incoming=0;
      for(const [i,c] of columns.entries()){
        focus=i;
        stage=i===0?1:i===size-1?3:2;
        const base=c.x+c.y;
        c.workStage=stage;
        c.base=base;
        c.total=base+incoming;
        if(i>=widthInDigits){
          say('new');
          write(i,c);
          continue;
        }
        say('place'+i);
        line(c.x+' + '+c.y+' = '+(incoming?base:split(base)));
        worked=i+1;
        say(c.x+'+'+c.y,{baseOnly:!!incoming});
        if(incoming){
          say('include'+i,{include:true});
          line(base+' + '+carry+' = '+split(c.total));
          say(base+'+1',{include:true});
        }
        incoming=Number(c.total>=10);
        if(incoming){
          if(size===2){
            stage=2;
            line(split(c.total)+' = 10 + '+c.total%10);
          }
          say('split'+i+'.'+c.total%10);
        }
        write(i,c);
        if(incoming){
          exchanges.push({from:i,to:i+1,stage});
          say('carry'+i,{transfer:true});
        }
      }
    }else{
      const values=columns.map(c=>c.x);
      const acrossZero=values[0]<columns[0].y && values[1]===0;
      for(const [i,c] of columns.entries()){
        focus=i;
        stage=i===0?1:i===size-1||acrossZero?3:2;
        say('place'+i);
        if(values[i]<c.y){
          if(size===2)line(values[i]+' < '+c.y);
          say(values[i]+'<'+c.y);
          let left=i+1;
          while(values[left]===0){
            say('zero',{focus:left});
            left++;
          }
          // Pass one group across each boundary. A zero can receive ten and give one.
          for(let j=left;j>i;j--){
            if(size===2 || (acrossZero && !i && j<left))stage=2;
            const donor=values[j],receiver=values[j-1];
            values[j]--;
            values[j-1]+=10;
            exchanges.push({from:j,to:j-1,stage});
            say('trade'+(j-1),{focus:j,transfer:true});
            exchangeLine(donor+' − 1 = '+values[j]);
            say(donor+'-1',{focus:j});
            exchangeLine(receiver+' + 10 = '+values[j-1]);
            say(receiver+'+10',{focus:j-1});
          }
          if(!i && (acrossZero||size===2))stage=3;
          say('back');
        }
        c.total=values[i]-c.y;
        worked=i+1;
        line(values[i]+' − '+c.y+' = '+c.total);
        say(values[i]+'-'+c.y);
        write(i,c);
      }
    }
    stage=3;
    line(equation+format(answer));
    const finalKey='answer'+answer;
    const ids=window.CarryVoice?.ids||{};
    const ending=ids[finalKey]!==undefined?[finalKey]:['read',...numberKeys(answer)];
    for(const k of ending)say(k,{complete:true,focus:-1});
    const promptKey='ask'+a+(add?'+':'-')+b;
    const steps=lines.map(group=>group.map(v=>'<span>'+v+'</span>').join(''));
    function render(stage,cue){
      const live=cue?exchanges.slice(0,cue.moved):exchanges.filter(e=>e.stage<=stage);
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
      const description=equation+((cue?cue.complete:stage===3)?format(answer):'?');
      let body=txt(20,first+68,add?'+':'−',42)+txt(20,baseline,'=',40,teal);
      const arrows=[];
      for(const [i,c] of columns.entries()){
        if(i>=count)break;
        const cx=x(i),color=['#ffefc6','#d5f5e9','#deefff','#eee6fc'][i%4];
        const shown=cue?i<cue.written:stage>=c.stage;
        const calculating=cue?i<cue.worked:stage>=c.workStage;
        const current=cue?.focus===i;
        const sent=live.some(e=>e.from===i);
        const received=live.some(e=>e.to===i);
        body+=cell(cx,20,39,color)+txt(cx,20,count<=3?places[i]:compact[i],count<=3?23:26);
        body+=cell(cx,first,64,color)+cell(cx,first+68,64,color)+cell(cx,baseline,65,color);
        body+=txt(cx,first,top[i]??'')+txt(cx,first+68,bottom[i]??'');
        if(current){
          body+='<rect x="'+(cx-w/2+2)+'" y="2" width="'+(w-4)+'" height="'+(baseline+29)+'" rx="10" fill="none" stroke="#087568" stroke-width="3"/>';
        }
        if(shown){
          const digit=txt(cx,baseline,result[i]??'',49,teal);
          body+=!cue&&received&&stage===c.stage?'<g class="ca-answer">'+digit+'</g>':digit;
        }
        if(add){
          if(sent || (calculating&&c.total>=10&&!(current&&(cue.baseOnly||cue.include)))){
            body+=ring(cx-14,false)+txt(cx+15,band,c.total%10,37);
          }else if(received){
            const plus=calculating&&i<widthInDigits;
            if(plus)body+=txt(cx-21,band,c.base+(current&&cue.baseOnly?'':' +'),30);
            const target=cx+(plus?25:0);
            const token=ring(target,true);
            const move=size<=4 && (cue?cue.transfer&&live.at(-1).to===i:
              shown?stage===c.stage:live.some(e=>e.to===i&&e.stage===stage));
            body+=move?'<g class="ca-carry" style="--travel:'+(x(i-1)-14-target)+'px">'+token+'</g>':token;
          }else if(calculating)body+=txt(cx,band,c.x+' + '+c.y,30);
        }else if(sent||received){
          body+='<path d="M'+(cx-21)+' '+(first+18)+'l42 -36" stroke="'+berry+'" stroke-width="4" stroke-linecap="round"/>';
          body+=txt(cx,band,renamed[i],40,berry);
        }
      }
      body+='<path d="M3 '+rule+'H'+(width-2)+'" stroke="'+ink+'" stroke-width="4"/>';
      for(const [k,e] of live.entries()){
        const dest=columns[e.to];
        const computed=cue?e.to<cue.worked:dest.stage<=stage;
        const plus=computed&&e.to<widthInDigits&&(dest.total<10||cue?.focus===e.to&&(cue.baseOnly||cue.include));
        const start=x(e.from)+(add?-39:30);
        const end=x(e.to)+(add?(plus?51:dest.total>=10&&computed?34:26):-32);
        const dir=add?-1:1;
        const delay=!cue&&e.stage===stage&&size>4?k*.18:0;
        const animate=cue?cue.transfer&&k===live.length-1:stage===e.stage||add&&stage===dest.stage;
        arrows.push('<g class="ca-transfer'+(animate?' ca-new':'')+'" style="--wait:'+delay+'s">'+
          '<path pathLength="1" d="M'+start+' '+band+' Q'+(start+end)/2+' '+(band-16)+' '+end+' '+band+'" fill="none" stroke="'+berry+'" stroke-width="4" stroke-linecap="round"/>'+
          '<path d="M'+(end-dir*10)+' '+(band-12)+' l'+(dir*14)+' 13 l'+(-dir*19)+' 3Z" fill="'+berry+'"/></g>');
      }
      const context=key==='zLibrary'?'<div class="ca-story">Library · '+a+' books · '+b+' on loan</div>':'';
      return context+'<div class="ca-equation">'+description+'</div>'+
        '<svg class="ca-table" viewBox="0 0 '+width+' '+(baseline+35)+'" role="img" aria-label="'+description+
        '. '+live.map(e=>places[e.from]+' to '+places[e.to]).join('. ')+'">'+body+arrows.join('')+'</svg>';
    }
    return {render,steps,columns,exchanges,speech,promptKey};
  }
  window.ColumnArithmetic={create};
})();
