function caravanOfThePaperMoon(changed) {
  const {p,l,r,e,c,g,at,rep,fade,u,grad,label,clip,rosette,leaf,stars,sparkle,ink,cream,gold}=Ink;
  const paints=grad('sky','0c173c 3b286c 9b4685 ff9267 ffcd73')+grad('moon','ffffd8 ffe289 f6a456','d')+
    grad('dune','ffcc67 ed7839 9c324c')+grad('rose','f4654b 9b2449 471538')+
    grad('lake','142851 1ba5a3 4edac0 15677c')+grad('date','da773d 9c3a27 521b35','d');
  const blue='#191639',jade='#147478',red='#ba2548',mint='#69f0cf';
  function heavens() {
    const disk=c(319,112,96,u('moon'));
    return r(0,0,560,262,u('sky'))+stars(146,561,221)+
      c(319,112,135,u('light'))+disk+clip('paper',disk,
      p('M224 88L305 20L276 86L378 10L353 60L404 79L368 88L400 176L304 162L283 215L253 137Z','#fff7bd')+
      fade(.55,l('M215 94L359 63L316 211L276 86L391 7M213 182L360 63L404 145','#eda761',1.3))+
      (changed(0)?p('M351 64L380 104L337 103Z','#de854d'):p('M351 64L380 86L358 106L333 87Z','#fffbe0')))+
      c(319,112,103,'none',1.3,gold)+
      at(100,60,l('M-56 12L-26 -16L-6 8L20 -4L48 22L72 -8','#d3affc',1.3)+
      [[-56,12],[-26,-16],[-6,8],[20,-4],[48,22],[72,-8]].map(([x,y],i)=>sparkle(x,y,i===2?13:8)).join('')+
      (changed(1)?'':l('M-6 8L6 -30L20 -4','#d3affc',1.3)+sparkle(6,-30,11)))+
      (changed(2)?'':l('M448 89Q482 62 539 44',cream,2.6)+l('M459 90L505 58','#ffb075',1.5)+sparkle(448,89,12))+
      rep(7,i=>p(`M${i*81-60} ${133+i*31%63}q43 -14 105 0q-50 6 -105 0`,'#ffad86'));
  }
  function horizon() {
    function dome(x,y,size,cap) {
      return at(x,y,r(-21,0,42,61,'#713058',2)+
        p('M-26 1Q-24 -15 -7 -20L0 -30L7 -20Q24 -15 26 1Z',cap,2)+
        l('M0 -25V-40',blue,2)+c(0,-39,3,gold)+
        rep(3,i=>r(-17+i*13,9,8,17,gold,2,5))+
        l('M-24 2H24',gold,3),size);
    }
    return p('M-50 243Q39 156 162 211T419 197T605 206V286H-10Z',u('rose'))+
      p('M-21 232Q102 224 197 251Q303 146 490 222L587 256V307H-20Z',u('dune'))+
      p('M205 247Q275 192 368 202L267 259Z','#c15744')+
      dome(118,208,.68,blue)+dome(152,218,.84,blue)+dome(233,216,.71,blue)+dome(194,197,1,changed(4)?changed('alt')?red:mint:blue)+
      l('M184 231Q194 205 204 231',gold,4)+
      p('M-19 234Q94 185 220 247Q308 264 418 218L563 182V335H-10Z',u('dune'))+
      p('M-20 243Q54 197 197 247Q100 229 76 313H-20ZM255 255Q351 245 437 209Q380 243 386 299Z','#b73844');
  }
  function palm(x,y,s,fruit=false) {
    const frond=p('M0 1C-9 -38 40 -67 90 -32Q57 -41 54 -29L51 -38L48 -28L32 -28L28 -17L24 -24L17 -13L12 -17Z',u('jade'),2.2)+
      l('M3 -6Q20 -46 59 -40',mint,1.6);
    return at(x,y,p('M-17 0Q36 -89 -5 -192L8 -189Q53 -91 12 0Z',u('wood'),3)+
      rep(10,i=>l('M'+(-4+Math.sin(i/3)*18)+' '+(-9-i*17)+'l13 -6',ink,2))+
      rep(2,i=>g('translate(2 -180) scale('+(i?1:-1)+' 1)',rep(4,j=>g('rotate('+(-37+j*36)+')',frond))))+
      (fruit?rep(3,i=>c(-10+i*14,-166-i%2*12,10,u('amber'),2)):''),s);
  }
  function oasis() {
    return e(278,298,256,50,u('lake'),3)+e(279,279,72,22,'#e8c361')+
      rep(59,i=>r(84+(i*101.7)%386,261+i*i%77,8+i%6*7,2+i%2,i%3===0?mint:'#24868d',0,2))+
      (changed(5)?'':rep(5,i=>r(148+i%2*11,268+i*6,60-i*7,3,cream,0,2)))+
      p('M-18 251Q73 269 147 306T403 306L580 257V474H-30Z',u('dune'),2)+
      p('M-15 252Q71 264 179 323Q65 275 -14 312ZM0 404Q144 381 293 411T583 344V465H0Z',u('rose'))+
      rep(38,i=>e(i*79%560,i*53%89+347,2+i%5,1.3,gold));
  }
  function tent(x,y,size,main) {
    const cloth=u('rose');
    return at(x,y,e(0,-2,127,13,'#632040')+l('M0 -83V-151',blue,4)+c(0,-152,5,u('metal'),1.5)+
      p(main&&changed(6)?'M0 -147L-49 -134L0 -121Z':'M0 -147L49 -134L0 -121Z',mint,2)+
      p('M0 -113L-97 -77L-107 -4H109L94 -75Z',cloth,3)+
      rep(2,i=>g('scale('+(i?1:-1)+' 1)',p('M58 -82L73 -5H54L41 -86Z',gold,1.6)+
      p('M12 -89L36 -7H24L0 -79Z',cream,1.5)+l('M98 -71L117 3',blue,3)+r(113,-4,9,14,blue)))+
      p('M-105 -74Q-36 -84 0 -120Q36 -84 105 -74L101 -57Q0 -76 -101 -57Z',cloth,3)+
      l('M-99 -70Q0 -87 99 -70',gold,4)+p('M-31 -5Q-8 -14 0 -64Q9 -14 31 -5Z',blue,2)+
      rep(8,i=>rosette(-87+i*25,-65-Math.sin(i*.44)*6,6,cream,red,5))+
      label(0,-84,main&&changed(7)?'XI':'IX',18,cream)+
      r(-6,-38,12,24,gold,2,6)+c(0,-24,38,u('light')),size);
  }
  function camel(x,y,size,flip,first) {
    const trim=first&&changed(9)?mint:red;
    const feet=rep(4,i=>at([-35,-20,22,34][i],-44,
      p('M-5 -10L-7 18L-11 43L4 44L-3 38L6 4L6 -13Z',u('date'),2.5),1,i%2?11:-19));
    return g(`translate(${x} ${y}) scale(${flip?-size:size} ${size})`,
      e(0,2,68,6,'#682038')+feet+
      p('M-46 -43Q-57 -76 -29 -78C-11 -86 -11 -109 9 -89Q36 -56 41 -82L50 -114L48 -127L60 -119L77 -118Q96 -104 71 -102L64 -103C59 -80 67 -52 35 -40Q-12 -27 -46 -43Z',u('date'),3)+
      l('M-41 -74Q-58 -77 -59 -48L-65 -38',blue,4)+
      c(63,-113,2.5,ink)+l('M71 -118L70 -103Q72 -58 48 -62L29 -65',gold,2)+
      p('M-32 -79Q-8 -75 25 -80L25 -45Q-6 -38 -32 -44Z',trim,2.5)+
      l('M-30 -72Q-2 -67 22 -73M-31 -51Q0 -48 24 -53',gold,3)+
      rosette(-3,-61,11,cream,blue,6)+rep(5,i=>c(i*13-30,-41,3.5,gold,1.5)));
  }
  return paints+heavens()+horizon()+palm(282,254,.39)+(changed(8)?'':palm(341,250,.32))+oasis()+
    e(47,326,35,6,'#ad4542')+palm(46,326,.81,!changed(3))+rep(5,i=>leaf(44+i*2,327,i*43-80,24,u('jade'),gold))+tent(524,320,.73,false)+tent(429,364,1,true)+
    palm(551,315,.72)+camel(329,378,.56,false,false)+camel(225,403,.78,changed(10),false)+
    camel(101,433,1.1,false,true)+
    rep(14,i=>leaf(i<6?4+i*7:312+i*16,464,-62+i*47%112,34+i*43%42,u('jade'),mint))+
    at(496,442,p('M-20 -68H20Q13 -51 24 -40Q45 -26 19 0H-19Q-45 -26 -24 -40Q-13 -51 -20 -68Z',u('jade'),3)+
    e(0,-68,26,6,u('metal'),2)+l('M-25 -37H25M-22 -10H22',gold,3)+rosette(0,-23,12,gold,red,6),changed(11)?.58:1);
}
