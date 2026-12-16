const museumRoot=document.getElementById('museum');
const screenRoot=document.getElementById('screen');
const model=Museum.state;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));

function drawOverlay() {
  const {button,icon}=Decor;
  const breakNotice=`<section class="panel break">
    ${Decor.seal()}<h1>Covered for inspection break</h1>
    <p>The clock is stopped. Your evidence is safe.</p>
    <div class="actions">${button('gallery','Gallery','Gallery (Esc)','pill')}${button('pause',icon('play')+' Resume','Resume (P)','primary')}</div></section>`;
  document.getElementById('overlay').innerHTML=model.help?Gallery.guide():model.paused?breakNotice:'';
  screenRoot.inert=model.paused||model.help;
  museumRoot.classList.toggle('covered',screenRoot.inert);
}
function drawScreen() {
  const view={title:Gallery.title,gallery:Gallery.gallery,play:Inspection.play,
    verdict:Inspection.verdict,complete:Gallery.complete};
  museumRoot.dataset.screen=model.screen;
  museumRoot.classList.toggle('still',model.still);
  screenRoot.innerHTML=view[model.screen]();
  document.getElementById('toast').classList.remove('show');
  drawOverlay();
  if(model.screen==='play') {
    Inspection.paintPointer();
    Inspection.lightUp();
  }
  Inspection.clock();
  if(!model.still&&!matchMedia('(prefers-reduced-motion: reduce)').matches) screenRoot.animate([{opacity:.68},{opacity:1}],{duration:190,easing:'ease-out'});
}
function wake() {
  Sound.unlock();
  if(!model.still) return;
  Museum.resumeShot();
  museumRoot.classList.remove('still');
  Inspection.scheduleDim();
}
function action(name) {
  const s=model,r=s.round;
  if(name==='mute') {
    s.muted=!s.muted;
    Museum.save();
    if(!s.muted) {Sound.unlock();Sound.play('paper');}
    document.querySelectorAll('[data-action="mute"]').forEach(btn=>{
      btn.innerHTML=Decor.icon(s.muted?'mute':'sound');
      btn.title=s.muted?'Sound on (M)':'Mute (M)';
      btn.setAttribute('aria-label',btn.title);
    });
    Gallery.toast(s.muted?'Sound off':'Sound on');return;
  }
  if(name==='help'||name==='pause'&&s.screen==='play') {
    if(s.help&&name!=='help') return;
    Sound.play('paper');
    Museum.overlay(name==='help'?'help':'paused');
    drawOverlay();return;
  }
  if(s.help) return;
  if(name==='hint') {Inspection.hint();return;}
  if(name==='zoom'&&Museum.playing()) {r.zoom=!r.zoom;Inspection.paintPointer();return;}
  Sound.play('paper');
  if(name.startsWith('level-')) Museum.chooseLevel(Number(name.slice(-1)));
  else if(name.startsWith('visit-')) {
    const i=Number(name.slice(-1));
    if(!Museum.start(i)) {
      Gallery.toast('Clear '+exhibits[i-1].name+' first.');
      return;
    }
  } else if(name==='gallery') Museum.gallery();
  else if(name==='title') s.screen='title';
  else if(name==='daily') Museum.daily();
  else if(name==='random') Museum.random();
  else if(name==='next'&&s.screen==='verdict') Museum.next();
  else if(name==='restart') Museum.restart();
  else return;
  drawScreen();
}

function pointOnCanvas(event) {
  const el=event.target.closest('.canvas');
  if(!el||!Museum.playing()) return;
  const rect=el.getBoundingClientRect();
  const pointer={side:Number(el.dataset.side),keyboard:false,
    x:clamp((event.clientX-rect.left)*560/rect.width,0,560),
    y:clamp((event.clientY-rect.top)*460/rect.height,0,460)};
  model.round.pointer=pointer;
  Inspection.paintPointer();
  return pointer;
}
document.addEventListener('pointerdown',wake);
document.addEventListener('pointermove',event=>{if(!model.still) pointOnCanvas(event);});
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(button) {button.blur();action(button.dataset.action);return;}
  const point=pointOnCanvas(event);
  if(point) Inspection.mark(point.side,point.x,point.y);
});
const directions={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1],w:[0,-1],a:[-1,0],s:[0,1],d:[1,0]};
const held=new Set();
function movePointer(dx,dy,step) {
  const cursor=model.round.pointer;
  cursor.keyboard=true;
  cursor.x=clamp(cursor.x+dx*step,1,559);
  cursor.y=clamp(cursor.y+dy*step,1,459);
  Inspection.paintPointer();
}
let previous=0;
function repeatMovement(now) {
  if(!held.size||!Museum.playing()) {held.clear();return;}
  let dx=0,dy=0;
  held.forEach(code=>{dx+=directions[code][0];dy+=directions[code][1];});
  const dt=Math.min(38,now-previous);
  if(dt>0) {
    previous=now;
    movePointer(Math.sign(dx),Math.sign(dy),dt*(model.round.shift?.115:.24));
  }
  requestAnimationFrame(repeatMovement);
}
document.addEventListener('keydown',event=>{
  if(event.metaKey||event.ctrlKey||event.altKey) return;
  const code=event.key.toLowerCase(), confirm=code==='enter'||code===' ';
  if(event.repeat) {
    event.preventDefault();
    return;
  }
  if(code==='tab'&&(model.screen!=='play'||model.paused||model.help)) return;
  if(confirm&&document.activeElement instanceof HTMLButtonElement) return;
  wake();
  event.preventDefault();
  const s=model,r=s.round;
  if(code==='m') return action('mute');
  if(code==='?'||code==='/'||code==='f1') return action('help');
  if(s.help) {if(code==='escape'||confirm) action('help');return;}
  if(code==='escape') return action(s.screen==='gallery'?'title':'gallery');
  if(s.paused) {if(code==='p'||confirm) action('pause');return;}
  if(code==='r'&&r) return action('restart');
  if(s.screen==='title'||s.screen==='gallery') {
    if(confirm) return action(s.screen==='title'?'gallery':'visit-'+s.selected);
    if(code==='d'||code==='x') return action(code==='d'?'daily':'random');
    if(/^[123]$/.test(code)) return action('level-'+(Number(code)-1));
    if(code.startsWith('arrow')) {
      const [dx,dy]=directions[code];
      if(s.screen==='title') return action('level-'+((s.level+dx+dy+3)%3));
      const i=s.selected;
      Gallery.select(3*((Math.floor(i/3)+dy+2)%2)+(i%3+dx+3)%3);
    }
  } else if(s.screen==='play') {
    if(['p','z','h'].includes(code)) return action({p:'pause',z:'zoom',h:'hint'}[code]);
    const point=r.pointer;
    if(code==='shift') {r.shift=true;Inspection.paintPointer();}
    if(code==='tab') {point.keyboard=true;point.side=1-point.side;Inspection.paintPointer();}
    if(confirm) {point.keyboard=true;Inspection.paintPointer();Inspection.mark(point.side,point.x,point.y);}
    if(directions[code]) {
      movePointer(...directions[code],r.shift?3:9);
      if(!held.size) {
        previous=performance.now()+85;
        requestAnimationFrame(repeatMovement);
      }
      held.add(code);
    }
  } else if(confirm) action(s.screen==='verdict'?'next':'restart');
});
document.addEventListener('keyup',event=>{
  const code=event.key.toLowerCase();
  held.delete(code);
  if(code==='shift'&&model.round) {model.round.shift=false;Inspection.paintPointer();}
});
window.addEventListener('blur',()=>{
  held.clear();
  if(model.round) {model.round.shift=false;Inspection.paintPointer();}
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&Museum.playing()&&!model.still) action('pause');
});
function fitGallery() {
  museumRoot.style.transform='translate(-50%, -50%) scale('+Math.min(innerWidth/1280,innerHeight/720)+')';
}
window.addEventListener('resize',fitGallery);
fitGallery();
Decor.wall();
drawScreen();
setInterval(Inspection.clock,200);

// Coordinate snapshots for repeatable keyboard and pointer playtests.
window.__secondGlance={
  get state(){return structuredClone({...model,seconds:Museum.elapsed()});},
  get differences(){return structuredClone(model.round?.active||[]);},
  get exhibits(){return exhibits.map(({name,changes})=>({name,changes:structuredClone(changes)}));}
};
