const Decor=(()=>{
  const paths={
    hall:'<path d="M2 8L12 2L22 8ZM3 20H21M2 23H22M5 11V17M10 11V17M14 11V17M19 11V17"/>',
    sound:'<path d="M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20"/>',
    mute:'<path d="M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9"/>',
    pause:'<path d="M8 6V18M16 6V18" stroke-width="4"/>',
    play:'<path d="M6 4L20 12L6 20Z" fill="currentColor"/>',
    help:'<path d="M7 8C7 1 18 2 17 8C17 12 12 11 12 15"/><circle fill="currentColor" cx="12" cy="19.5" r=".8"/>',
    time:'<circle cx="12" cy="14" r="8.5"/><path d="M9 2H15M12 2V5M12 9V14L16 16M18 7L20 5"/>',
    streak:'<path fill="currentColor" d="M11 2C14 9 1 11 6 19Q12 25 18 19C23 14 18 8 17 7Q17 10 14 11Q16 6 11 2Z"/><path d="M12 14Q5 21 13 21Q17 19 12 14" fill="#b92b25" stroke="none"/>',
    mistake:'<circle cx="12" cy="12" r="9.3"/><path d="M8.5 8.5L15.5 15.5M8.5 15.5L15.5 8.5"/>',
    star:'<path d="M12 1L15.3 8L23 9L17.4 14.5L18.7 22L12 18.5L5.3 22L6.6 14.5L1 9L8.7 8Z" stroke-width="1.4" fill="currentColor"/>',
    lock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7C7 1 17 1 17 7V10M12 15V17"/>',
    check:'<path d="M3 13L9 19L21 5" stroke-width="3"/>',
    lens:'<circle cx="10" cy="10" r="7.5"/><path d="M6 10Q6 6 10 6M15.5 15.5L22 22" stroke-width="2.6"/>',
    uv:'<path d="M3 18L11 10L12 6L16 2L22 8L18 12L14 13L6 21ZM11 10L14 13M13 6L18 11M4 4V9M1.5 6.5H6.5M18 17V22M15.5 19.5H20.5"/>',
    evidence:'<path d="M6 3H19Q21 3 21 6V20H6Q3 20 3 17V6Q3 3 6 3ZM8 3V20M12 8H17M12 12H16M4 17H8"/>',
    next:'<path d="M2 12H21M14 5L21 12L14 19"/>',
    daily:'<path d="M16 2Q9 15 22 17C14 28 0 20 3 10Q5 2 16 2ZM18 6V12M15 9H21"/>',
    random:'<path d="M3 6H6C12 6 12 18 18 18H21M17 14L21 18L17 22M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M17 2L21 6L17 10"/>',
    close:'<path d="M5 5L19 19M5 19L19 5"/>',
    back:'<path d="M22 12H3M10 5L3 12L10 19"/>',
    again:'<path d="M4 11A8 8 0 1 1 6 18M3 4V11H10"/>'
  };
  const icon=(name,size=22)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${paths[name]}</svg>`;
  const stars=(count,size=20)=>'<span class="stars">'+Ink.rep(3,i=>`<span class="${i<count?'lit':''}">${icon('star',size)}</span>`)+'</span>';
  const button=(action,body,title,style='round')=>`<button data-action="${action}" title="${title}" aria-label="${title}" class="${style}">${body}</button>`;
  const key=s=>`<kbd>${s}</kbd>`;
  const time=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
  const num=i=>String(i+1).padStart(2,'0');
  const utilities=play=>`<div class="utilities">${button('mute',icon(Museum.state.muted?'mute':'sound'),Museum.state.muted?'Sound on (M)':'Mute (M)')}${button('help',icon('help'),'Inspector’s guide (?)')}${play?button('pause',icon('pause'),'Pause (P)'):''}</div>`;
  const flourish='<i class="flourish"></i>';
  const corner=`<svg viewBox="0 0 60 60" aria-hidden="true">
  <path fill="#8b4e1d" stroke="#ffe99a" stroke-width="1.6" d="M1 54V1H54L43 9L28 11L20 20L11 28L9 43Z"/>
  <path fill="#ffdd7c" d="M4 5L17 12L13 13L12 18ZM12 4L24 9L35 4ZM4 12L9 24L4 35Z"/>
  <path stroke="#ffe79b" stroke-width="2" fill="#b16b25" d="M13 25Q20 13 27 15Q31 19 23 20Q20 27 17 28Z"/>
  <circle cx="7" cy="7" r="3" fill="#fff4b3"/></svg>`;
  function framed(body,kind='') {
    return `<div class="frame ${kind}"><div class="fillet">${body}</div><div class="corners">${corner.repeat(4)}</div></div>`;
  }
  function wall() {
    const {p,l,c,at}=Ink;
    const emblem=at(0,0,l('M-33 25Q0 32 0 67Q0 32 33 25M-33 21Q0 19 0 -2Q0 19 33 21','#92c991',1.4)+
      p('M0 49Q-8 31 -18 26Q-5 26 0 14Q5 26 18 26Q8 31 0 49','#72aa77')+
      p('M0 39L-3 26L0 22L3 26Z','#08362c')+c(0,7,2,'#ebcf85'));
    document.getElementById('wall').innerHTML=`<svg width="1280" height="720"><defs>
      <pattern id="brocade" width="66" height="100" patternUnits="userSpaceOnUse">${at(33,0,emblem)+at(0,50,emblem)+at(66,50,emblem)}</pattern>
      <filter id="grain"><feTurbulence baseFrequency=".74" numOctaves="3" stitchTiles="stitch" seed="37"/></filter>
      <pattern id="canvas" width="157" height="153" patternUnits="userSpaceOnUse"><rect width="157" height="153" filter="url(#grain)" opacity=".3"/></pattern></defs>
      <rect width="1280" height="720" fill="url(#brocade)" opacity=".13"/></svg>
      <div class="floor"></div>`;
    document.getElementById('wall').insertAdjacentHTML('beforeend','<svg id="grain-layer" width="1280" height="720" aria-hidden="true"><rect width="1280" height="720" fill="url(#canvas)"/></svg>');
  }
  function seal() {
    const {rep,p,l,c,g,sparkle}=Ink;
    return '<svg width="255" height="102" viewBox="-128 -51 256 102">'+
      rep(2,i=>g('scale('+(i?-1:1)+' 1)',l('M37 0H120M38 -6H96M38 6H96','#bb8543',2)+sparkle(119,0,9)))+
      rep(24,i=>g('rotate('+i*15+')',l('M0 -35V'+(i%2?-41:-48),'#e9ad53',2)))+
      c(0,0,31,'#17514c',3,'#e9ad53')+p('M-25 0Q0 -28 25 0Q0 28 -25 0','#ffe9a1')+
      c(0,0,13,'#238778',1)+c(0,0,9,'#061d24')+sparkle(4,-4,8)+'</svg>';
  }
  return {icon,stars,button,key,time,num,utilities,flourish,framed,wall,seal};
})();
