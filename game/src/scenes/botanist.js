function botanistsTable(changed) {
  const {p,l,r,e,c,g,at,rep,fade,label,u,grad,tile,rosette,leaf,ink,cream,gold}=Ink;
  const blue='#20396e',aqua='#31c8ad',red='#d43147',peach='#ffba85',moss='#22635b';
  const paint=grad('wall','104850 158a7a 8ab463','d')+grad('halo','ffd27e ffa467 e46755')+
    grad('petal','ffb774 ff4a3d e0284c 890d43','d')+grad('white','fffedd ffeaa2 f8965c','d')+
    grad('leaf','bfd658 689543 177453 134254','h')+
    grad('vase','5986ae d5eee0 fffbdd ffecc7 82adbf 39629b','h')+
    grad('berry','ffd461 ff5362 bd183f 661545','r')+
    tile('print',66,76,p('M33 0Q35 33 66 38Q35 43 33 76Q31 43 0 38Q31 33 33 0Z','#97efa9')+rosette(33,38,14,moss,gold,6))+
    tile('linen',75,36,r(0,0,75,36,'#ffe896')+r(0,0,37.5,18,'#e4794e')+r(37.5,18,37.5,18,'#e4794e')+l('M0 32H75M70 0V36','#ffba65',4));
  function tulip(x,y,scale,turn,color) {
    return at(x,y,p('M0 35Q-32 27 -21 -30L-7 -19L0 -36L12 -21L21 -31Q38 17 0 35Z',color,2.5)+
      p('M-3 35Q-31 21 -33 -25Q2 -17 -3 35Z',color,2.4)+
      p('M-9 32Q-14 -4 31 -27Q34 20 6 35Z',color,2.4)+
      l('M-3 22Q0 5 19 -12M-14 12L-23 -11M-7 -15L-4 -6','#ffffb3',2.6)+
      p('M-10 30L0 37L15 28L6 39H-8Z',moss,1.2),scale,turn);
  }
  function bouquet() {
    const tulips=[
      [123,119,.94,changed(1)?24:-29,u('white')],[188,87,1,-8,u('petal')],
      [257,48,.96,16,changed(0)?u('white'):u('petal')],
      [291,128,1.1,21,u('white')],[377,123,.9,43,u('petal')],[211,151,1.14,-24,u('petal')]];
    return rep(13,i=>leaf(238+i%4*11,233,(i-6)*14,133+i*31%89,u('leaf'),'#dfed70'))+
      rep(3,i=>at(245,217,l('M0 0Q36 -111 10 -184',moss,4)+
        rep(6,j=>at(21-j*1.5,-104-j*14,c(j%2?0:11,0,5,red,1.4)+c(j%2?-2:9,-2,1.5,cream))),1,[-54,-24,43][i]))+
      tulips.map(([x,y])=>l(`M247 234Q${x} 172 ${x} ${y}`,'#21503d',7)+l(`M247 234Q${x} 172 ${x} ${y}`,'#aaca47',3)).join('')+
      rep(7,i=>leaf(253,236,-76+i*26,116+i*17%81,u('jade'),'#e8e88a'))+
      tulips.map(t=>tulip(...t)).join('')+
      rep(4,i=>leaf(233+i*10,224,[-92,-69,63,99][i],100,u('leaf'),'#d7ef9a'))+
      rep(12,i=>at(122+i*23,193+i*21%39,rosette(0,0,10+i%4,i%3?cream:peach,'#753444',8)+c(0,0,3,'#e39326')))+
      (changed(2)?at(343,64,e(-4,-9,6,9,cream,2)+e(5,-9,5,9,cream,2)+e(0,0,14,9,gold,2)+l('M-5 -7v14M3 -7V7',ink,5)+c(12,0,6,ink),1,25):'');
  }
  function urn() {
    const shape='M-48 -71Q-35 -49 -62 -21Q-84 15 -49 59L-43 65Q-61 80 2 80T43 65L49 59Q84 15 62 -21Q35 -49 48 -71Z';
    const motif=changed(6)?rosette(0,0,27,blue,gold,changed('alt')?8:5):p('M0 24C-45 0 -16 -25 0 -12C16 -25 45 0 0 24Z',red,2)+
      l('M0 -12Q-5 -26 12 -25',moss,3);
    return at(250,297,e(2,75,83,12,'#8a3a40')+
      rep(2,i=>g('scale('+(i?1:-1)+' 1)',l('M44 -49C109 -70 88 -13 60 7',ink,17)+
      l('M44 -49C109 -70 88 -13 60 7',blue,12)+l('M45 -50C109 -71 86 -14 60 6',aqua,3)))+
      p(shape,u('vase'),3)+r(-55,-80,110,14,blue,3,7)+l('M-47 -76H47',gold,2)+
      l('M-45 -48Q0 -33 45 -48M-50 54Q0 68 50 54M-43 67Q0 78 43 67',blue,6)+
      c(0,4,37,blue,2)+c(0,4,31,cream,2,gold)+at(0,4,motif)+
      rep(2,i=>g('scale('+(i?1:-1)+' 1)',l('M37 38Q60 15 51 -12',blue,3)+
        rep(5,j=>rosette(45+j%2*11,-25+j*16,9,blue,aqua,5))))+
      l('M-58 -9Q-65 1 -58 21','white',4));
  }
  function monarch() {
    return at(468,114,rep(2,i=>g('scale('+(i?-1:1)+' 1)',
      p('M0 0C13 -50 59 -65 53 -34Q47 -8 34 1Q48 14 30 33Q19 42 4 19Z',ink,2)+
      p('M6 -6Q22 -45 48 -48Q46 -21 31 -12ZM6 3Q40 -13 34 13Q21 44 6 11Z',u('amber'),2)+
      l('M9 1L32 15M9 1L17 24M10 -8L45 -37M29 -24L42 -22',ink,2.5)+
      rep(5,j=>c(31+j*4,-40+j*7,2.2,cream))+
      c(23,14,changed(3)?3:8,blue,2)+c(22,14,changed(3)?2:5,aqua)+
      l('M0 -5Q-1 -23 9 -24')))+e(0,4,5,23,ink)+c(0,-13,5,ink),1,18);
  }
  function snail(x,y,size,flip) {
    return g(`translate(${x} ${y}) scale(${size*(flip?-1:1)} ${size})`,
      e(0,0,43,5,'#663238')+p('M-38 0Q-18 -11 9 -10Q16 -34 30 -34Q43 -33 36 -23Q29 -16 33 -2Z',u('china'),2)+
      l('M24 -32L21 -46M32 -31L40 -45')+c(21,-46,3,ink)+c(40,-45,3,ink)+
      c(-8,-25,24,u('amber'),2.5)+l('M-23 -8C-7 2 16 -20 2 -36C-12 -52 -34 -28 -18 -19Q-6 -11 -5 -26Q-7 -32 -12 -26','#833238',4)+c(30,-29,2,ink));
  }
  function oranges() {
    return at(101,312,e(-1,40,103,12,'#914044')+
      p('M-102 2H99Q79 43 10 48Q-87 44 -102 2Z',u('vase'),3)+
      l('M-89 16Q-13 42 88 16',blue,5)+
      rep(3,i=>leaf(-8,-25,-40-i*26,70,u('jade'),gold))+
      c(27,-45,42,u('amber'),3)+leaf(25,-81,84,43,moss,gold)+
      c(-45,-40,36,u('amber'),3)+rosette(-53,-66,8,moss,ink,5)+c(50,-3,35,u('amber'),3)+
      c(-7,-11,44,u('amber'),3)+c(-7,-11,38,cream,2,'#ce492c')+
      at(-7,-11,rep(9,i=>g('rotate('+40*i+')',p('M0 -4L-10 -32Q0 -37 10 -32Z',changed(7)?'#ef4b4e':'#ff9c23',1,cream)+
      l('M1 -12L3 -26','#ffe799',1.6))))+
      l('M-84 22Q0 54 84 22',blue,5)+rep(8,i=>rosette(-67+i*19,35-Math.abs(i-4)*1.4,6,blue,gold,6)));
  }
  function tea() {
    return at(432,340,e(4,38,97,22,'#913238')+e(0,33,88,20,u('vase'),3)+e(0,33,78,14,'none',3,blue)+
      l('M46 15C96 22 86 -43 53 -20',ink,16)+l('M46 15C96 22 86 -43 53 -20',cream,11)+
      p('M-59 -21Q-56 40 0 40Q56 40 59 -21Z',u('vase'),3)+
      l('M-52 1Q0 17 52 1M-42 18Q0 32 42 18',blue,3)+e(0,-21,59,14,cream,3)+e(0,-18,53,9,'#a13722',2)+
      e(-27,-19,18,4,'#ff9a4a')+l('M16 -20L30 -10V15',ink,2)+
      at(30,25,r(-18,-13,36,26,'#facc6c',2,3)+label(0,7,changed(8)?'VI':'IX',19,ink),1,-8));
  }
  function goggles() {
    return at(161,406,l('M-79 -8L2 -39Q14 -42 19 -36M78 -8L-2 -39Q-14 -42 -19 -36',ink,4)+
      l('M-14 0Q0 -15 14 0',ink,6)+l('M-14 0Q0 -15 14 0',gold,3)+
      rep(2,i=>at(i?46:-46,0,e(0,0,34,24,'#273145ba',6)+e(0,0,34,24,'none',2,gold)+
        (i&&changed(9)?'':l('M-20 7L-6 -14M-9 11L7 -13','#fff8de',4)))),1,-8);
  }
  return paint+r(0,0,560,460,u('wall'))+fade(.28,r(0,0,560,280,u('print')))+
    r(68,-62,424,511,u('halo'),4,214,cream)+r(76,-52,408,493,'none',2,204,cream)+
    rep(9,i=>leaf(7,i*28,45+i*13,45+i%3*17,u('leaf'),gold))+
    rep(8,i=>leaf(558,i*29,-80-i*6,50+i%4*13,u('jade'),'#deed75'))+
    (!changed(10)?rosette(53,181,21,cream,'#e1812b',7):'')+
    r(0,273,560,188,u('linen'),3)+p('M234 274H460L552 460H257Z','#c63c49',2)+l('M445 274L536 460M250 274L272 460',gold,4)+
    bouquet()+monarch()+rep(3,i=>at(362+i*26,209-i%2*22,
      l('M0 0Q-8 39 '+(-82-i*26)+' 62',moss,4)+
      (changed(4)&&i===2?'':rosette(0,0,17,cream,'#9a301e',10)+c(0,0,6,gold,1))))+
    snail(501,273,.91,changed(5))+urn()+oranges()+tea()+goggles()+snail(46,423,.88,false)+
    l('M309 417Q327 374 361 380'+(changed(11)?'':'Q335 384 353 412'),moss,3)+leaf(354,379,76,40,u('jade'))+
    c(308,421,19,u('berry'),2)+(changed(11)?'':c(350,416,21,u('berry'),2))+
    rep(3,i=>rosette(426+i*45,416+i%2*19,19-i*2,cream,'#e3812d',8));
}
