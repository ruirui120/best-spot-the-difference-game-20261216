const Inspection=(()=>{
  const {icon,button,key,time,num,utilities,stars,framed}=Decor;
  const {state:s}=Museum;
  const byId=id=>document.getElementById(id);
  const sides=['Genuine','Suspect copy'];
  const px=v=>v+'px';
  const position=(x,y)=>`left:${x}px;top:${y}px`;
  const points=n=>n.toLocaleString('en-US');
  function remaining(r) {
    const n=r.active.length-r.found.length;
    return `<div class="remaining"><b>${n}</b> ${n===1?'forgery remains':'forgeries remain'}</div>
      <div class="pips">${Ink.rep(r.active.length,i=>'<i class="'+(i<r.found.length?'filled':'')+'"></i>')}</div>`;
  }
  function clock() {
    const r=s.round;
    const el=byId('elapsed');
    if(!el||!r) return;
    const seconds=Math.floor(Museum.elapsed());
    if(el.textContent!==time(seconds)) el.textContent=time(seconds);
    const meter=byId('meter');
    meter.style.width=Math.max(0,100*(1-seconds/r.par))+'%';
    meter.parentElement.parentElement.classList.toggle('urgent',r.par-seconds<=20);
  }
  function figures(r) {
    return `<div class="points"><div class="tag">Score</div><strong>${points(r.score)}</strong></div>
      <div class="stats"><span title="Mistakes">${icon('mistake',20)}${r.mistakes}</span><span title="Streak">${icon('streak',20)}×${r.streak}</span></div>`;
  }
  function header(r,done) {
    const name=exhibits[r.index].name;
    const chapter=s.mode==='shift'?'Exhibit '+num(r.index)+' / 06':s.mode==='daily'?'Daily exhibit':'Random exhibit';
    return `<header class="hud">
      ${button('gallery',icon('hall',27),'Gallery Hall (Esc)','round hall-button')}
      <div class="heading"><div class="tag">${chapter} <span>◆</span> ${Museum.levels[s.level]}</div>
      <h1 class="${name.length>23?'long':''}">${name}</h1></div>
      <div id="counter" aria-live="polite">${remaining(r)}</div>
      <div class="time"><div>${icon('time',22)} <strong id="elapsed"></strong></div><div class="par">Par ${time(r.par)} <i><b id="meter"></b></i></div></div>
      <div id="figures">${figures(r)}</div>${utilities(!done)}
    </header>`;
  }
  function marker(item,i) {
    return `<div class="marker ${item.y-item.r<14?'low':''}" style="${position(item.x,item.y)};--radius:${item.r}px"><span>${i+1}</span></div>`;
  }
  function art(r,side,prefix) {
    const changes=side?new Set(r.active.map(v=>v.id)):new Set();
    if(side&&seededRandom('palette/'+r.key)()>.5) changes.add('alt');
    return Ink.picture(exhibits[r.index].paint,changes,prefix);
  }
  function pair(r) {
    return `<div class="pair">${sides.map((name,side)=>{
      const marks=r.found.map((id,i)=>marker(exhibits[r.index].changes[id],i)).join('');
      const painting=`<div class="canvas" data-side="${side}" role="img" aria-label="${name}, ${exhibits[r.index].name}">
        ${art(r,side,'art'+side)}
        <div class="annotations"><div class="marks">${marks}</div><div class="illumination"></div></div>
      </div>`;
      return `<section class="easel">${framed(painting)}
        <div class="plaque"><i></i>${name}<i></i></div></section>`;
    }).join('')}</div>`;
  }
  function evidence(r) {
    return r.found.length? r.found.slice(-3).map((id,i,items)=>
      `<span class="chip"><b>${r.found.length-items.length+i+1}</b>${exhibits[r.index].changes[id].name}</span>`).join(''):
      '<span class="invite">Click a difference in either painting to mark it on both.</span>';
  }
  function tools(r) {
    return `<div class="tools">
      <button data-action="hint" class="pill uv" ${r.hints>=3||r.hint?'disabled':''} title="Reveal a clue for 75 points">${icon('uv',23)}UV lamp <b>${3-r.hints}</b>${key('H')}</button>
      <button data-action="zoom" class="pill zoom" title="Magnify the opposite canvas">${icon('lens',21)}Lens ${key('Z')}</button></div>`;
  }
  function footer(r,done) {
    return `<footer class="controls"><div class="keys">${done?key('Enter')+' Continue '+key('R')+' Retry':
      key('↑ ← ↓ →')+' Move '+key('Tab')+' Switch '+key('Space')+' Mark '+key('Shift')+' Hold lens '+key('P')+' Pause'}
      ${key('M')} Sound ${key('?')} Guide ${key('Esc')} Gallery</div><span class="seed">Seed <b>${r.key}</b></span></footer>`;
  }
  function play() {
    const r=s.round;
    return header(r,false)+pair(r)+
      `<section class="bench">
        <div class="log-label">${icon('evidence',20)} Evidence</div>
        <div id="evidence" aria-live="polite">${evidence(r)}</div>
        <div id="tools">${tools(r)}</div>
      </section>`+footer(r,false);
  }
  function verdict() {
    const r=s.round;
    return header(r,true)+pair(r)+
      `<section class="tally">
        <div>${stars(r.stars,37)}<h2>Copy exposed</h2></div>
        <div class="account">
          <span>Finds <b>+${r.found.length*100}</b></span><span>Combo <b>+${r.combo}</b></span>
          <span>Time bonus <b>+${r.bonus}</b></span><span>${r.mistakes} mistakes <b>${-25*r.mistakes}</b></span>
          <span>${r.hints} hints <b>${-75*r.hints}</b></span><span>Time <b>${time(r.time)}</b></span>
        </div><div class="total"><div class="tag">Final score</div>${points(r.total)}</div>
      </section>
      <aside class="docket">
        <div class="tag">Verdict &nbsp; / &nbsp; No. ${num(r.index)}</div><h2>Forgeries found</h2>
        <ol class="count-${r.found.length}">${r.found.map((id,i)=>'<li><b>'+(i+1)+'</b>'+exhibits[r.index].changes[id].name+'</li>').join('')}</ol>
        <div class="stamp">AUTHENTICITY<small>Original verified</small></div>
        <div class="actions">${button('restart',icon('again'),'Retry (R)')}${button('next',(s.mode!=='shift'?'Gallery':r.index===5?'Finish shift':'Next exhibit')+icon('next'),'Continue (Enter)','primary')}</div>
      </aside>`+footer(r,true);
  }
  function paintPointer() {
    if(s.screen!=='play') return;
    const r=s.round,{x,y,keyboard,side}=r.pointer;
    const canvas=document.querySelector('[data-side="'+side+'"]');
    if(!canvas) return;
    const zoom=r.zoom||r.shift;
    const target=canvas.querySelector('.annotations');
    document.querySelectorAll('.plaque').forEach((plaque,i)=>plaque.classList.toggle('aiming',keyboard&&side===i));
    document.querySelector('.zoom').classList.toggle('on',zoom);
    let cursor=byId('cursor');
    if(!keyboard&&!zoom) { cursor?.remove(); return; }
    if(!cursor||cursor.parentNode!==target||!!cursor.querySelector('svg')!==zoom) {
      cursor?.remove();
      cursor=document.createElement('div');
      cursor.id='cursor';
      if(zoom) cursor.innerHTML='<div class="handle"></div><div class="lens">'+art(r,1-side,'lens')+'</div><span class="lens-source">2× · '+sides[1-side]+'</span>';
      cursor.insertAdjacentHTML('beforeend','<div class="cross"></div>');
      target.appendChild(cursor);
    }
    cursor.style.left=px(x);
    cursor.style.top=px(y);
    cursor.classList.toggle('edge',x<115);
    cursor.classList.toggle('near-top',y<104);
    if(zoom) cursor.querySelector('svg').setAttribute('viewBox',[x-39,y-39,78,78].join(' '));
  }
  function refresh() {
    const r=s.round;
    byId('counter').innerHTML=remaining(r);
    byId('figures').innerHTML=figures(r);
    byId('evidence').innerHTML=evidence(r);
    byId('tools').innerHTML=tools(r);
    if(!r.hint) document.querySelectorAll('.illumination').forEach(el=>el.replaceChildren());
    paintPointer();
  }
  let hintTimeout;
  function lightUp() {
    const r=s.round,d=r.hint;
    if(!d) return;
    document.querySelectorAll('.illumination').forEach(el=>{
      el.innerHTML=`<div class="quadrant" style="${position(d.x<280?0:280,d.y<230?0:230)}"></div>
        <div class="ultraviolet" style="${position(d.x,d.y)};--radius:${d.r+7}px"></div>`;
    });
    scheduleDim();
  }
  function scheduleDim() {
    const r=s.round;
    if(!r?.hint||s.still) return;
    clearTimeout(hintTimeout);
    hintTimeout=setTimeout(function dim() {
      if(s.round!==r||!r.hint) return;
      if(!Museum.playing()) {hintTimeout=setTimeout(dim,500);return;}
      r.hint=null;refresh();
    },5400);
  }
  function effect(side,x,y,cls,text) {
    const el=document.createElement('div');
    el.style.cssText=position(x,y);
    el.className=cls;
    el.textContent=text;
    document.querySelector('[data-side="'+side+'"] .annotations').appendChild(el);
    setTimeout(()=>el.remove(),1150);
  }
  function mark(side,x,y) {
    const r=s.round;
    const event=Museum.inspect(x,y);
    if(!event||event.repeat) return;
    if(event.miss) {
      Sound.play('miss');
      const frame=document.querySelectorAll('.frame')[side];
      frame.classList.add('shake');
      setTimeout(()=>frame.classList.remove('shake'),400);
      effect(side,x,y,'incorrect','×');
      effect(side,x,Math.max(y,80),'float bad','−25');
    } else {
      const d=event.item;
      Sound.play(s.screen==='verdict'?'win':'find',r.streak);
      document.querySelectorAll('.marks').forEach((set,i)=>{
        set.insertAdjacentHTML('beforeend',marker(d,r.found.length-1));
        effect(i,d.x,d.y,'ripple','');
      });
      effect(side,d.x,Math.max(d.y-20,85),'float','+100'+(event.bonus?'  +'+event.bonus:''));
    }
    refresh();
    if(s.screen==='verdict') {
      const cursor=byId('cursor');
      cursor?.remove();
      setTimeout(()=>{if(s.screen==='verdict'&&s.round===r) drawScreen();},650);
    }
  }
  function hint() {
    if(!Museum.hint()) return;
    Sound.play('uv');
    refresh();
    lightUp();
    effect(1,428,452,'float violet','−75');
  }
  return {play,verdict,paintPointer,mark,hint,clock,lightUp,scheduleDim};
})();
