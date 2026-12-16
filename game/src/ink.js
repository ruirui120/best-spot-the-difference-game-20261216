// The paintings share a 560 by 460 print bed. Every impression has private
// paint servers so the same plate can be hung twice and enlarged in a lens.
const Ink = (() => {
  const ink = '#271932', cream = '#fff2c6', gold = '#ffc65c';
  const rep = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
  const edge = (w,s) => w ? ` stroke="${s}" stroke-width="${w}"` : '';
  function p(d,f,w=0,s=ink) {
    return `<path d="${d}" fill="${f}"${edge(w,s)}/>`;
  }
  const l = (d,s=ink,w=2) => p(d,'none',w,s);
  const c = (x,y,a,f,w=0,s=ink) => `<circle cx="${x}" cy="${y}" r="${a}" fill="${f}"${edge(w,s)}/>`;
  const e = (x,y,rx,ry,f,w=0,s=ink) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${edge(w,s)}/>`;
  const r = (x,y,b,h,f,w=0,a=0,s=ink) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${a}" fill="${f}"${edge(w,s)}/>`;
  const g = (transform,body) => `<g transform="${transform}">${body}</g>`;
  const at = (x,y,body,scale=1,rot=0) => g(`translate(${x} ${y}) rotate(${rot}) scale(${scale})`,body);
  const fade = (opacity,body) => `<g opacity="${opacity}">${body}</g>`;
  const label = (x,y,t,z,f,font='Georgia,serif') => `<text x="${x}" y="${y}" font-family="${font}" font-size="${z}" fill="${f}" font-weight="bold" text-anchor="middle">${t}</text>`;
  const u = id => `url(#~${id})`;
  function grad(id,palette,mode='v') {
    const tag = mode==='r'?'radialGradient':'linearGradient';
    const attr = {v:'x2="0" y2="1"',h:'',d:'x2="1" y2="1"',r:'cx=".38" cy=".29" r=".76"'}[mode];
    return `<${tag} id="~${id}" ${attr}>`+palette.split(' ').map((s,i,a)=>
      `<stop offset="${i/(a.length-1)}" stop-color="#${s}"/>`).join('')+`</${tag}>`;
  }
  const tile = (id,x,y,body) => `<pattern id="~${id}" width="${x}" height="${y}" patternUnits="userSpaceOnUse">${body}</pattern>`;
  const clip = (id,mask,body) => `<clipPath id="~${id}">${mask}</clipPath><g clip-path="${u(id)}">${body}</g>`;
  function sparkle(x,y,size,f=cream) {
    return at(x,y,p('M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10',f),size/10);
  }
  function rosette(x,y,size,f,core=cream,n=8) {
    return at(x,y,rep(n,i=>g('rotate('+360*i/n+')',e(0,-6,2.4,4,f)))+c(0,0,3,core),size/10);
  }
  function stars(n,w,h,x=0,y=0) {
    return rep(n,i=>{
      const a=x+(i*137.8+39)%w, b=y+(i*i*7.5+i*39+27)%h;
      return i%6 ? c(a,b,.65+(i%4)*.34,cream) : sparkle(a,b,4+i%7);
    });
  }
  function leaf(x,y,angle,size,f,vein=cream) {
    return at(x,y,p('M0 0C-16 -9 -10 -28 1 -41C2 -27 21 -12 0 0Z',f,Math.min(1.6,89/size))+l('M0 -1Q3 -17 0 -29M1 -10L-5 -17M2 -15L7 -21',vein,Math.min(1.3,80/size)),size/41,angle);
  }
  function picture(scene,changes,prefix,view='0 0 560 460') {
    const plate=scene(id=>changes.has(id));
    const paints=grad('metal','8e431b ed9b33 ffe390 fff4b0 d98529 9d4321','d')+
      grad('amber','fff6bc ffc051 d66a18 b03612','r')+
      grad('jade','84d592 3e9e70 12646b 15334e','d')+
      grad('china','ffffe7 ffe6b7 dca573 a85644','r')+
      grad('ruby','ff955b e74142 981f43 591639','r')+
      grad('wood','672539 b65629 e69238 923622 4e1e34','h')+
      '<radialGradient id="~light"><stop stop-color="#fff494"/><stop offset=".45" stop-color="#ffaf37" stop-opacity=".52"/><stop offset="1" stop-color="#ff8e23" stop-opacity="0"/></radialGradient>';
    return `<svg viewBox="${view}" preserveAspectRatio="xMidYMid slice" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${paints}</defs>${plate}</svg>`.replaceAll('~',prefix+'-');
  }
  return {p,l,r,e,c,g,at,rep,fade,label,u,grad,tile,clip,sparkle,rosette,leaf,stars,picture,ink,cream,gold};
})();
