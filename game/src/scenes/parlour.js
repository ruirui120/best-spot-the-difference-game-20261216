function clockmakersParlour(changed) {
  const {p,l,r,e,c,g,at,rep,fade,label,u,grad,tile,clip,sparkle,rosette,leaf,stars,ink,cream,gold}=Ink;
  const brass=u('metal'), oak=u('wood'), red='#ad3137', dark='#412034';
  const paints=grad('wall','103140 217471 429380 124454','d')+
    grad('night','152561 3457a0 599fd0 ffbb82')+grad('plank','8d3428 e38d43 923929')+
    grad('cloth','641530 d63a39 f76c38 9f2036 4e1735','h')+
    grad('fur','ffdb77 ffa12f e05a1c 983124','r')+
    grad('shade','146665 46bf89 aced89 39a57b 08565c','h')+
    tile('damask',44,52,l('M22 0L44 26L22 52L0 26Z','#ffda83',1)+
      p('M22 40C23 23 7 30 14 20L20 27L18 17L22 10L26 17L24 27L30 20C37 30 21 23 22 40','#ffdf83')+c(22,46,2,cream));
  function windowAndDrapes() {
    const arch='M191 220V112A106 106 0 0 1 403 112V220Z';
    const town=rep(10,i=>{
      const height=133+i*23%38;
      return at(185+i*24,height,p('M-2 0L14 -21L28 0V110H-2Z',i%2?'#31396c':'#242751',1.8)+
        r(17,-22,5,14,'#272354')+l('M-3 0L14 -21L29 0','#80cbdc')+
        rep(6,j=>r(4+j%2*11,6+Math.floor(j/2)*15,5,8,(i+j)%3?'#ffce67':'#6976ae',0,1)));
    });
    let view=p(arch,u('night'))+stars(48,184,110,202,12)+
      c(338,66,52,u('light'))+
      (changed(2)?c(338,65,23,'#fffbd0'):p('M345 42A24 24 0 1 0 359 78A23 23 0 0 1 345 42','#fff6a8'))+
      (changed(11)?'':l('M240 86L279 61','#97e3ff',2)+sparkle(243,85,12))+
      p('M189 150Q216 128 254 151Q316 102 371 130L412 104V220H189','#43629b')+town+
      p('M248 208V151H258L273 104L288 151H298V208','#292652',2)+l('M273 120V95',gold,1)+
      rep(3,i=>r(262+i*9,153,5,16,'#ffba54',0,3))+c(273,99,3,cream)+
      l('M297 2V230M182 108H409',dark,9)+
      l('M294 4V230M182 105H409','#ce7435',2);
    function curtain(mirror) {
      return g(mirror?'translate(594 0) scale(-1 1)':'',
        p('M148 -5H275C265 54 205 70 200 120Q228 166 206 238L145 242Z',u('cloth'),3)+
        l('M196 116Q202 65 238 -1M188 110Q191 42 208 -4M189 134Q206 177 194 221','#681933',4)+
        l('M202 111Q211 67 243 38T269 -1M202 133Q218 161 207 221',gold,3)+
        p('M172 110L206 116L205 129L170 126Z',brass,2)+l('M203 120q11 9 17 0v22',gold,3)+
        c(220,141,4,brass,1)+p('M212 158L220 143L228 158Z',brass,1));
    }
    return p(arch,'#472130',30)+l(arch,'#e1923c',17)+l(arch,dark,9)+clip('window',p(arch,ink),view)+
      r(165,208,262,17,oak,3,5)+r(170,209,253,5,gold)+curtain(false)+curtain(true);
  }
  function shelves() {
    const book=(x,h,w,f,lean)=>at(x,87,
      r(0,-h,w,h,f,2,2)+r(3,4-h,w-6,4,gold)+r(3,-11,w-6,3,gold)+
      l('M4 -15H'+(w-4),cream,1)+rosette(w/2,-h/2,5,cream,gold,4),1,lean);
    return r(413,-4,165,250,oak,4)+r(427,6,152,218,dark,3)+
      book(431,62,19,'#ee8841',0)+book(449,72,24,'#a62e46',0)+
      (changed(3)?'':book(474,60,22,'#39aaa0',0))+
      book(498,67,17,'#e9b042',0)+book(517,70,20,'#386092',12)+book(540,69,19,red,12)+
      r(408,85,165,14,oak,3,2)+r(411,87,149,3,gold)+
      rep(7,i=>r(430+i*19,112+i%3*8,18,105,[red,'#336474','#c68636'][i%3],2,3))+
      rep(9,i=>leaf(557,18+i*24,i%2?-115:-55,30+i%3*7,u('jade'),'#e0df6f'))+
      rep(6,i=>leaf(541-i*17,2,-145+i%3*15,31,u('jade'),'#dded79'));
  }
  function clock() {
    const dial=c(0,0,65,dark,3)+c(0,0,61,brass,2)+c(0,0,54,u('china'),3)+
      c(0,0,49,'#fff1bb',1.4)+c(0,0,31,'none',1,'#cb8a51')+
      rep(60,i=>g('rotate('+i*6+')',l('M0 -48v'+(i%5?2:5),dark,i%5?1.2:2.6)))+
      rep(12,i=>label(37*Math.sin(i*Math.PI/6),-37*Math.cos(i*Math.PI/6)+5,i||12,13,dark))+
      rosette(0,0,22,'#eec174',cream,12)+
      (changed(0)?l('M0 -34V5',ink,5)+p('M-6 -21L0 -36L6 -21Z',dark):
        l('M-21 -12L0 0L20 -25',ink,5)+p('M15 -25L22 -29L21 -20Z',ink))+
      c(0,0,5,brass,2)+l('M-32 -41Q-9 -59 17 -50',cream,2);
    let body=p('M-65 365V325L-56 312V183L-72 166V63Q-54 61 -44 37Q0 -3 44 37Q53 61 72 63V166L56 183V312L65 325V365Z',oak,4)+
      p('M-59 363L-54 379H-35L-31 360M59 363L54 379H35L31 360',brass,3)+
      p('M-37 304V199A37 37 0 0 1 37 199V304Z','#222038',4)+
      l('M-33 299V198A33 33 0 0 1 33 198V299Z',gold,2)+
      rep(2,i=>at(i?45:-45,180,r(-7,0,14,130,brass,2,6)+r(-4,7,8,116,oak,1,4)+
        l('M-2 15v97',gold,1)+r(-10,117,20,8,brass,2,2)))+
      rep(2,i=>l('M'+(i?23:-23)+' 180v44',gold,2)+r(i?17:-29,202,12,33,brass,1,5))+
      r(-4,174,8,84,brass,2)+c(0,262,26,brass,2)+c(0,262,20,'#663134',2)+
      (changed(1)?p('M5 246A16 16 0 1 0 16 266A16 16 0 0 1 5 246',cream):
        rosette(0,262,19,gold,'#e05c24',12)+c(0,262,9,u('amber'),1))+
      r(-64,304,128,11,brass,2,3)+r(-60,317,120,37,'#7e2c26',2,3)+
      r(-66,351,132,12,brass,2,3)+r(-69,163,138,13,brass,2,3)+
      rep(2,i=>g('scale('+(i?1:-1)+' 1)',l('M9 336Q34 308 50 330Q54 348 37 342Q27 337 40 330',gold,3)+
      l('M6 342Q14 329 27 341',gold,2)+p('M52 64L59 32L67 64',brass,2)+c(59,31,6,brass,2)))+
      rosette(0,335,15,gold,red)+
      l('M-72 60C-44 60 -37 24 0 24S46 60 72 60',ink,12)+l('M-72 60C-44 60 -37 24 0 24S46 60 72 60',brass,7)+
      p('M0 4L12 20L0 36L-12 20Z',brass,2)+
      at(0,104,dial)+sparkle(-41,60,8);
    return at(96,0,body);
  }
  function carpet() {
    const floor=r(0,321,560,140,u('plank'))+rep(10,i=>l('M'+i*61+' 324l'+(i-4)*33+' 140','#7c3627',2))+
      rep(4,i=>l('M0 '+(340+i*i*11)+'h560','#733024',2))+rep(60,i=>r((119*i)%560,342+i*i%121,11+i%5*8,1,'#f5b553'))+
      e(117,362,105,20,'#54202a');
    let rug=e(0,0,248,60,ink,3)+e(0,0,242,57,'#aa2434',3,gold)+e(0,0,211,42,'#122f48',2,gold)+
      e(0,0,190,35,'#ec6843',3,gold)+e(0,0,157,28,'#a42639',2)+
      rep(48,i=>{const a=i*Math.PI/24; return at(Math.sin(a)*226,Math.cos(a)*49,
        p('M-10 0L0 -6L10 0L0 6Z',i%2?gold:'#85d8bb',1)+c(0,0,2,red),1,-Math.atan2(49*Math.sin(a),226*Math.cos(a))*180/Math.PI);})+
      rep(10,i=>rosette((i-5)*33,27-Math.abs(5-i)*2,5,cream,red,6));
    return floor+at(277,398,rug);
  }
  function teaService() {
    const shade=changed(8)?changed('alt')?u('night'):u('cloth'):u('shade');
    const lamp=at(458,154,
      c(0,13,121,u('light'))+e(0,109,40,10,brass,3)+
      p('M-25 105Q-10 92 -10 76C-34 57 0 49 -6 16H6C0 49 34 57 10 76Q10 92 25 105Z',brass,3)+
      c(0,-39,8,brass,2)+l('M45 8v43',dark,2)+c(45,51,5,brass,2)+
      p('M-57 19Q-46 -21 -27 -36Q0 -44 27 -36Q46 -21 57 19Q46 29 34 20Q24 31 12 21Q0 32 -12 21Q-24 31 -34 20Q-46 29 -57 19Z',shade,3)+
      l('M-34 18Q-31 -12 -17 -35M-12 22L-6 -37M34 18Q31 -12 17 -35M12 22L6 -37','#374033',1.7)+
      l('M-51 9Q0 3 51 9M-28 -34Q0 -41 28 -34',gold,3)+
      rep(5,i=>c((i-2)*22.5,24,3,brass,1)));
    const pot=at(433,254,
      e(0,33,63,7,'#813635')+
      l('M30 20C69 18 65 -41 32 -19',ink,14)+l('M30 20C69 18 65 -41 32 -19',brass,8)+
      p('M-27 16C-62 15 -53 -16 -75 -19L-58 -24C-48 -21 -45 -3 -25 -5Z',u('china'),3)+
      l('M-73 -20L-58 -24',gold,3)+
      p('M-24 -26C-49 -18 -53 21 -18 31H18C53 21 49 -18 24 -26Z',u('china'),3)+
      l('M-35 -14Q0 -6 35 -14M-25 24Q0 28 25 24','#b54828',3)+
      r(-23,28,46,6,brass,2,3)+
      p('M-29 -24Q0 -48 29 -24Q0 -18 -29 -24Z',brass,2)+c(0,-39,6,red,2)+
      (changed(4)?p('M0 -8L13 5L0 18L-13 5Z','#126583',1.5):rosette(0,6,15,red,gold,7))+
      l('M18 10q13 1 12 -12M-18 10q-13 1 -12 -12','#327463',2)+
      l('M-28 -6q-6 5 -3 12','white',4));
    const cup=at(347,276,e(1,14,34,6,u('china'),2)+c(20,-1,9,'none',5,cream)+
      p('M-21 -10Q-20 14 0 14T21 -10Z',u('china'),2)+e(0,-10,21,5,'#722329',2)+
      l('M-18 -4Q0 3 17 -4',red,3)+fade(.75,l('M-6 -20C-20 -37 12 -36 -4 -52M5 -22C0 -29 13 -34 9 -42',cream,2)));
    return rep(2,i=>at(i?534:348,310,p('M-20 0Q-7 39 -18 76Q-19 86 -3 88L9 87Q18 85 12 74Q0 53 19 0Z',oak,3)+r(-16,14,32,8,brass,2,3)))+
      r(319,277,282,42,oak,3,11)+r(323,298,260,8,brass,2,3)+e(467,280,163,23,'#ce6737',3)+
      p('M323 277L493 264V327Q473 314 456 332T422 331T388 329T356 325T323 323Z','#ffda92',2)+
      l('M326 303Q403 314 491 306M326 309Q403 320 491 312','#ab3f38',2)+
      rep(7,i=>rosette(340+i*23,321,6,red,cream,6))+lamp+
      rep(4,i=>at(519,272-i*15,r(-21,-10,69,16,['#1e666b',red,'#4f3152','#307e73'][i],2,4)+r(-15,-7,48,8,'#ffcd82',1),1,i%2?3:-3))+pot+cup;
  }
  function potPlant() {
    return at(207,225,
      rep(9,i=>leaf(i%3*7-6,-4,(i-4)*26,47+i*37%26,i%2?'#499c53':u('jade'),'#cfe476'))+
      l('M5 0Q-11 -28 7 -65','#244230',3)+(!changed(7)?rosette(7,-62,19,'#ffb02c','#8c3417',11)+c(7,-62,6,'#77322a',1):'')+
      p('M-32 0H32L21 46Q0 52 -21 46Z',u('cloth'),3)+
      r(-34,-8,68,15,'#e9803d',3,4)+l('M-27 18H27M-24 37H24',gold,3));
  }
  function tabby() {
    const fur=u('fur'), stripe='#9e341b';
    const tail='M-25 95C-77 124 -142 101 -112 66Q-96 49 -85 66';
    const body=l(tail,ink,32)+l(tail,'#ec7824',25)+
      (changed(6)?'':l('M-107 74L-122 62M-105 88L-124 98M-89 94L-97 115M-68 96L-71 119',stripe,8))+
      p('M-44 28Q-81 42 -80 79Q-81 117 -48 120L38 120Q86 105 64 64Q54 34 35 22Z',fur,3)+
      p('M-34 39Q-36 67 -21 77L-25 106L24 107L31 61L41 45Z',cream)+
      p('M-75 57L-48 63L-78 67M-79 76L-54 82L-79 86M60 55L43 64L65 62M67 70L45 78L69 80',stripe)+
      l('M-41 66Q-34 74 -32 102M0 83V112M38 65Q31 82 33 103',ink,2.5)+
      rep(2,i=>at(i?18:-18,111,p('M-18 8Q-22 -12 -3 -12Q17 -14 17 6Q17 12 -1 11Q-15 12 -18 8Z',cream,2.5)+
        l('M-3 10v-6M6 10v-6','#b15b3c',2)))+
      p('M-39 26Q1 43 41 25L37 48Q-1 60 -37 48Z','#13968d',3)+
      (changed(5)?'':c(0,55,12,brass,2.5)+l('M-9 55H9M0 58v9',ink,1.8)+c(0,59,2.5,ink));
    function eye(side) {
      return g('scale('+side+' 1)',p('M23 -35L46 -55L46 -19Z','#eb735e',2)+
        p('M52 -4L31 -3L54 5M54 9L36 10L49 16',stripe)+
        p('M10 -2Q16 -18 37 -6Q32 13 17 8Q10 6 10 -2Z','#99d68b',2.5)+
        e(22,-1,6,10,ink)+c(19,-6,3,'white')+
        l('M27 18L70 12M29 23L68 26M25 26L56 35',ink,1.7)+
        c(26,16,1.4,ink)+c(22,21,1.2,ink));
    }
    const head=p('M-50 -18Q-56 -46 -48 -67L-18 -40Q-2 -45 18 -40L49 -67Q56 -38 50 -16C70 26 32 44 0 43C-39 42 -67 26 -50 -18Z',fur,3.5)+
      p('M-21 -38L-13 -15L-11 -40M-6 -41L0 -13L7 -41M12 -40L14 -17L22 -38',stripe)+
      p('M0 -9C-7 15 -21 8 -34 13C-50 28 -21 42 0 41Q41 37 35 17C29 7 9 17 0 -9',cream)+
      eye(1)+eye(-1)+p('M-7 12Q-1 8 7 12L0 18Z','#c75250',2)+
      l('M0 17Q-2 27 -13 23M0 17Q4 27 13 23',ink,2.2);
    return e(246,395,117,16,'#532033')+at(252,285,body+at(0,0,head,1,-5));
  }
  function oddsAndEnds() {
    const yarn=c(0,0,26,'#159a9e',3)+rep(5,i=>l('M'+(-22+i*6)+' -12q14 4 19 28','#77e0c4',2))+
      l('M-25 0Q-10 -20 11 -21M-26 7Q-9 -15 15 -17M-20 16Q0 -10 23 -10M-16 20Q5 -5 24 -5','#103655',3);
    const stack=rep(3,i=>at(452+i%2*10,423-i*27,
      r(-77,-16,154,29,['#124962','#93304c','#237166'][i],3,6)+
      rep(2,j=>at(j?61:-61,0,r(-6,-14,10,25,brass,1)+l('M-1 -12v21',dark,1)))+
      (i===1?label(0,6,changed(9)?'NIGHT':'TIME',19,cream):l('M-46 -3H46',gold,2)+rosette(0,-3,10,gold,red)),1,i===2?5:i===0?-3:0));
    return stack+at(366,405,c(0,-26,8,'none',4,gold)+c(0,0,24,brass,2)+c(0,0,19,cream,1)+
      rep(12,i=>g('rotate('+i*30+')',l('M0 -15v3',ink,1.6)))+l('M-7 -1L0 0L6 -11',ink,2.5),1,-30)+
      l('M65 419C72 456 167 442 139 426S82 455 207 443',ink,5)+
      l('M65 419C72 456 167 442 139 426S82 455 207 443','#58c3ad',2.4)+at(66,412,yarn,changed(10)?.55:1,20);
  }
  return paints+r(0,0,560,460,u('wall'))+fade(.32,r(0,0,560,340,u('damask')))+
    r(0,282,560,53,oak,3)+r(0,281,560,5,gold)+windowAndDrapes()+shelves()+carpet()+clock()+
    potPlant()+teaService()+tabby()+oddsAndEnds();
}
