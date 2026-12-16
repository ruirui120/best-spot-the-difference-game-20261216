const Gallery=(()=>{
  const {icon,button,key,stars,time,num,framed,seal,utilities,flourish}=Decor;
  const {state:s}=Museum;
  function difficulties() {
    return '<div class="difficulties" aria-label="Difficulty">'+Museum.levels.map((name,i)=>
      `<button class="${s.level===i?'chosen':''}" data-action="level-${i}" aria-pressed="${s.level===i}">${name}</button>`).join('')+'</div>';
  }
  const seed=()=>`<span class="seed">Seed <b>${s.seed}</b></span>`;
  const picture=i=>Ink.picture(exhibits[i].paint,new Set(),'wall'+i);
  const shortcuts=()=>`<div class="excursions">
    ${button('daily',icon('daily')+' Daily exhibit '+key('D'),'Daily exhibit (D)','pill')}
    ${button('random',icon('random')+' Random '+key('X'),'Random exhibit (X)','pill')}</div>`;
  function title() {
    return `<div class="title-art">${[0,1,2,5].map(i=>framed(picture(i),'side-art')).join('')}</div>
      <section id="title" class="panel">
        ${seal()}<h1>Second Glance</h1>
        <div class="subtitle">${flourish}The Museum of Almosts${flourish}</div>
        <p>Six paintings. One night shift.<br>A forger has been swapping our exhibits.<br>Compare each pair and mark every change.</p>
        ${difficulties()}<div class="tag">${5+s.level*2} forgeries per exhibit <span>◆</span> ${seed()}</div>
        ${button('gallery','Enter gallery '+icon('next',25),'Enter gallery (Enter)','primary')}
        <div class="subtle">Click or press Enter</div>
      </section>
      <footer>${shortcuts()}${utilities(false)}</footer>`;
  }
  function gallery() {
    const records=Museum.records();
    const count=records.filter(Boolean).length;
    return `<header class="hallbar">
      ${button('title',icon('back'),'Title screen (Esc)')}
      <div><div class="tag">Second Glance <span>◆</span> Night shift</div><h1>Gallery Hall</h1></div>
      <div class="hall-meter"><b>${count} / 6</b> cleared <i>${stars(3,17)}</i><b>${records.reduce((n,v)=>n+(v?.stars||0),0)} / 18</b></div>
      ${difficulties()}${utilities(false)}</header>
      <section class="hall-grid">
        ${exhibits.map((item,i)=>{
          const record=records[i],open=Museum.unlocked(i);
          const badge=record?icon('check',17)+' Cleared':open?icon('lens',17)+' Inspect':icon('lock',16)+' Locked';
          return `<button class="case ${open?'open':'locked'} ${s.selected===i?'selected':''}" data-action="visit-${i}" aria-disabled="${!open}">
            ${framed(picture(i),'thumbnail')}
            <span class="ribbon ${record?'cleared':open?'current':''}">${badge}</span>
            <span class="case-caption"><b>${num(i)}</b>${item.name}</span>
            <span class="results">${stars(record?.stars||0,17)}<em></em>${icon('time',15)} ${record?time(record.time):'—:—'}</span>
          </button>`;
        }).join('')}
      </section>
      <footer>${shortcuts()}<div class="keys">${key('← ↑ ↓ →')} Choose ${key('Enter')} Inspect ${key('1–3')} Difficulty</div>${seed()}</footer>`;
  }
  function complete() {
    const records=Museum.records(), points=records.reduce((n,v)=>n+v.score,0), total=records.reduce((n,v)=>n+v.stars,0);
    const rank=total>=17?'Keeper of the Originals':total>=14?'Master Inspector':total>=10?'Senior Inspector':'Night Inspector';
    return `<div class="title-art">${[3,4,1,5].map(i=>framed(picture(i),'side-art')).join('')}</div>
      <section class="panel report"><div class="subtitle">${flourish}Shift complete${flourish}</div>
      <h1>${rank}</h1>
      <p>The six originals are safe. The museum opens at dawn.</p>
      <div class="totals">${icon('star',26)} ${total} / 18 <span>◆</span> ${points.toLocaleString('en-US')} points</div>
      ${records.map((v,i)=>`<div class="report-line">${exhibits[i].name}${stars(v.stars,18)}<b>${v.score}</b></div>`).join('')}
      <div class="actions">${button('gallery','Gallery','Gallery (Esc)','pill')}${button('restart','Restart '+icon('again'),'Restart (R)','primary')}</div>
      <small>Best results on ${Museum.levels[s.level]} • Records saved when available</small></section>`;
  }
  function guide() {
    return `<section class="panel guide" role="dialog" aria-label="Inspector’s guide">
      ${button('help',icon('close'),'Close guide')}
      <div class="subtitle">${flourish}Night shift${flourish}</div>
      <h1>Inspector’s guide</h1>
      <p>Find the changes in the suspected copy. Click a difference on either painting to mark it on both. Clear all six exhibits in order to finish a shift.</p>
      <div class="manual">
      <div>${key('Arrows')} ${key('WASD')} Move crosshair</div><div>${key('Tab')} Switch canvas</div>
      <div>${key('Enter')} ${key('Space')} Mark a difference</div><div>${key('H')} UV hint · 3 per painting</div>
      <div>${key('Shift')} Hold lens ${key('Z')} Toggle lens</div><div>${key('P')} Pause ${key('M')} Mute</div>
      <div>${key('Esc')} Gallery ${key('R')} Retry</div><div>${key('?')} Open or close this guide</div></div>
      <p>The lens enlarges the same spot on the opposite canvas. A UV hint narrows from a quarter of the picture to one forgery.</p>
      <p>Each find earns 100. Consecutive finds add 10 more each, up to 50. A miss costs 25 and a hint costs 75. Both end the streak. Each second under par adds 2 points.</p>
      <div class="rating">${stars(3)} Within par, no hints, at most one miss.<br>${stars(2)} Within twice par, at most two hints and four misses.<br>${stars(1)} Complete the inspection at any pace.</div>
      ${button('help','Understood','Close guide','primary')}</section>`;
  }
  let timer;
  function toast(message) {
    const el=document.getElementById('toast');
    clearTimeout(timer);
    el.textContent=message; el.classList.add('show');
    timer=setTimeout(()=>el.classList.remove('show'),1900);
  }
  function select(i) {
    s.selected=i;
    document.querySelectorAll('.case').forEach((el,n)=>el.classList.toggle('selected',i===n));
  }
  return {title,gallery,complete,guide,toast,select};
})();
