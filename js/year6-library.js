// Append so earlier completion records and saved writing retain their indexes.
(() => {
  const {Year6Texts:texts, Year6Writing:writing, Year6Language:units} = window;
  for (const text of DATA.reading[6]) text.group='Short warm-ups';
  DATA.reading[6].push(...texts, ...window.Year6Challenges);
  DATA.writing[6].push(...writing);
  for (const {grammar, spelling} of units) {
    grammar.group='Language workshops';
    spelling.group='Spelling in context';
    DATA.grammar[6].push(grammar);
    DATA.spelling[6].push(spelling);
  }
  for (const skill of ['grammar', 'spelling']) {
    DATA[skill][6].push(...window.Year6Extension[skill]);
  }
  // Return the pupil to the source without leaving a draft.
  window.showWritingSource = item => {
    const host=document.getElementById('writingSources');
    host.replaceChildren();
    if (item.source == null) return;
    const indices=[item.source];
    if (item.title==='Who leads when plans fail?') indices.push(0);
    if (item.title==='The story behind a number') indices.push(2);
    for(const index of indices) {
      const text=texts[index];
      const d=document.createElement('details');
      const heading=document.createElement('summary');
      heading.textContent='Read the source · '+text.t;
      const passage=document.createElement('p');
      passage.textContent=text.p;
      d.append(heading,passage);
      window.renderYear6Text(passage,text.p);
      host.append(d);
    }
  };
})();

// Keep data and row labels together on narrow screens and in the timed test.
window.renderYear6Text = (host, text) => {
  if(host.tagName==='P') {
    const replacement=document.createElement('div');
    host.replaceWith(replacement);
    host=replacement;
  }
  host.classList.add('y6-passage');
  host.replaceChildren();
  const table=(label,rows)=>{
    const el=document.createElement('table');
    el.className='y6-table';
    el.setAttribute('aria-label',label);
    rows.forEach((row,r)=>{
      const tr=el.insertRow();
      row.forEach((value,c)=>{
        const cell=document.createElement(!r||!c?'th':'td');
        if(!r||!c)cell.scope=r?'row':'col';
        cell.textContent=value;
        tr.append(cell);
      });
    });
    host.append(el);
  };
  for(const block of text.split('\n\n')){
    if(block.startsWith('Lunch entries')){
      table('Library entries at lunch', [
        ['Week','Mon','Tue','Wed','Thu','Fri'],['Before',18,20,22,19,21],['After',24,29,28,27,42]
      ]);
    }else if(block.startsWith('North bank')){
      table('Listening points, west to east',[
        ['Bank','West','Centre','East'],['North','A  —','B  0','C  —'],['River','','Footbridge',''],['South','D  7','E  3','F  2']
      ]);
    }else{
      const section=document.createElement('p');
      section.textContent=block;
      host.append(section);
    }
  }
};
