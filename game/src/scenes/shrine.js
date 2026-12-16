function shrineAboveClouds(changed) {
  const {p,l,r,e,c,g,at,rep,fade,label,u,grad,rosette,leaf,ink,cream,gold}=Ink;
  const sky=grad('sky','fa8168 ffb872 fde4af 8fd8c1')+grad('sun','fff8c4 ffd071')+
    grad('stone','add6ae 668577 244558','d')+grad('roof','288885 164360 202045')+
    grad('mist','abedda 4ab6b3 347887 19385b')+grad('falls','ccfaf1 5ac5cd a2edec')+
    grad('lacquer','ef653e be2631 6b1c37');
  const teal='#144553',pine='#145652',coral='#d94132',rose='#ff99a3',ice='#d3ffec';
  function crane(x,y,scale,flip=false) {
    return g(`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`,
      l('M17 1L62 3M21 4L53 8',ink,2)+
      p('M-7 0L17 -28L44 -44Q42 -23 7 5Z',cream,2)+
      p('M-43 -5Q-39 -14 -28 -10Q-17 -1 -5 -6Q20 -15 35 2Q17 10 -4 5L-31 -4Z','white',2)+
      p('M-5 -3Q-10 -34 -44 -42L-32 -30L-44 -35L-25 -19L-34 -22L3 0',cream,2)+
      p('M-44 -42L-32 -30L-44 -35L-25 -19L-34 -22L-6 -7L-27 -34ZM23 -28L44 -44L30 -16L30 -27',ink)+
      p('M-41 -7L-65 -2L-41 -3',gold,1.2)+c(-35,-10,4,coral)+c(-38,-6,1.8,ink));
  }
  function peaks() {
    const mountain=p('M-12 122L52 172L107 140L152 177L243 87L319 195L380 135L416 184L525 73L585 142V305H-6Z','#906385')+
      p('M144 190L243 87L195 166L231 142L168 222M399 211L525 73L492 147L532 121L475 213','#575c80')+
      p('M204 131L243 87L279 138L249 122L244 132L239 114L220 143L223 126M482 119L525 73L563 118L520 101L515 120L506 108','#fff0d1')+
      p('M-10 212Q83 129 167 226L230 156L300 216L459 143L489 166L545 136L568 185V297H-10Z','#457882');
    const clouds=rep(10,i=>at(i*163%605,145+i*59%104,
      p('M-99 10Q-92 -4 -49 3Q-30 -23 -12 -12C4 -44 56 -29 52 -6Q87 -9 101 10Z',i%2?'#ffeab5':'#fff7d6')+
      l('M-33 11Q-11 11 -13 -1C-15 -16 -39 -5 -26 1M18 10H124M-116 17H34','#e6a378',2),.64+i%3*.23));
    return r(0,0,560,460,u('sky'))+c(107,81,changed(0)?27:53,u('sun'))+
      c(107,81,61,'none',1,cream)+rep(9,i=>r(i*231%512,23+i*53%128,27+i%3*16,2,'#ffedb7',0,2))+
      mountain+clouds+crane(196,63,.64,true)+(changed(1)?'':crane(226,37,.42,true));
  }
  function pagoda() {
    const floor=(y,scale,index)=>at(343,y,
      r(-74,0,148,72,u('lacquer'),3)+
      rep(5,i=>at((i-2)*31,6,r(-10,1,20,56,u('amber'),2,2)+
        l('M0 0V55M-10 13H10M-10 32H10M-10 44H10',ink,2)+r(-16,3,5,54,coral,1.3)))+
      r(-91,59,182,10,coral,2)+r(-92,38,184,5,gold,2)+rep(15,i=>r(-86+i*12,39,4,21,coral,1.5))+
      p('M-116 -22Q-83 5 -13 -43H13Q83 5 116 -22Q102 1 81 7H-81Q-102 1 -116 -22Z',u('roof'),3)+
      rep(13,i=>l('M'+(i-6)*14+' 0l'+(6-i)*7+' '+(-33+Math.abs(6-i)*4),'#60ada2',1.7))+
      l('M-112 -17Q-81 14 -7 -36H7Q81 14 112 -17',gold,3)+
      p('M-55 -2L0 -36L55 -2Z',coral,2)+p('M-31 -5L0 -24L31 -5Z',teal,2)+
      (index===1&&changed(6)?p('M-12 -12L0 -22L12 -12L0 -4Z',cream):rosette(0,-12,10,gold,coral,6))+
      rep(2,j=>at(j?103:-103,3,l('M0 -8V10',ink,2)+e(0,15,8,12,coral,2)+r(-6,12,12,5,gold)+l('M0 27v8',gold,2))),scale);
    return l('M343 23V71',ink,4)+c(343,16,7,u('metal'),2)+
      rep(4,i=>e(343,27+i*9,7+i*2,4,u('metal'),2))+
      p(changed(2)?'M345 24L368 39L394 25V47L367 62L345 50Z':'M345 24Q362 14 392 38V61Q365 40 345 50Z',coral,2)+
      floor(96,.7,0)+floor(158,.84,1)+floor(229,1.04,2)+
      r(315,256,56,60,teal,3,4)+r(323,264,40,42,'#832238',2,3,gold)+label(343,294,changed(5)?'VI':'IV',22,cream)+
      r(240,312,206,12,u('stone'),3)+r(225,324,237,14,u('stone'),3);
  }
  function needles(x,y,size) {
    return at(x,y,p('M-66 7Q-67 -6 -43 -10Q-49 -21 -24 -20Q-4 -43 12 -25Q43 -27 40 -12Q68 -10 62 5Q31 19 -2 7Q-40 18 -66 7Z',pine,2)+
      rep(7,i=>at(i*16-52,-5-Math.sin(i*.53)*15,
        p('M-14 6L-19 -3L-7 0L-9 -8L-2 -5L1 -14L6 -4L16 -7L12 2L19 7Z',i%2?'#559857':'#479357')+
        l('M-10 1L0 5L8 0M-1 3L-1 -5','#a9ce68',1.6))),size);
  }
  function cedar() {
    return p('M-17 376Q49 329 21 265Q25 210 92 211Q96 178 70 167L-9 153L-2 135Q129 131 108 206Q150 209 176 180L177 199Q139 229 88 231Q34 230 59 288Q86 349 25 394Z','#64363d',3)+
      l('M13 358Q54 322 35 278Q21 224 94 222M100 202Q112 158 42 150','#b07354',5)+
      l('M23 366Q62 328 42 277Q29 233 83 224M45 266L-5 214M97 220L132 189',ink,4)+
      needles(57,147,1.25)+needles(166,193,.83)+needles(16,212,1)+needles(139,157,.72)+
      rep(changed(3)?1:3,i=>at(61+i*22,237+i%2*14,e(0,0,9,14,'#d38439',2)+
        l('M-6 -6L0 0L6 -6M-6 1L0 7L6 1','#712e31',2),1,i*21-13));
  }
  function falls() {
    return r(0,252,560,210,u('mist'))+
      p('M0 247L116 230L223 241L256 288L319 268L460 253L582 221V394L403 371L328 357L246 378L164 357L0 383Z',u('roof'),3)+
      rep(19,i=>p(`M${i*32} 352l-21 -55l12 -52l14 74l12 -17l4 37Z`,'#36716e'))+
      p('M152 236Q200 246 233 239Q244 303 257 367Q211 381 142 367Q175 293 152 236Z',u('falls'),2)+
      rep(10,i=>l(`M${158+i*8} 246q8 65 ${i*5-19} ${50+i*37%75}`,ice,1+i%4))+
      (changed(10)?p('M178 331L202 295L219 285L237 322L221 343Z',u('stone'),2):'')+
      rep(15,i=>e(130+i*11,358+i*41%23,22,10+i%4*2,i%3?ice:'white'))+
      rep(44,i=>r(i*137%560,381+i*i%80,14+i%7*4,2,i%3?ice:teal,0,1))+
      p('M251 340L439 337L475 376L254 369Z','#608374',3)+
      rep(5,i=>e(331+i%2*42,364+i*20,34+i*3,8+i%3*2,i===2&&changed(9)?'#ed7956':u('stone'),2));
  }
  function lantern(x,y,s,lit) {
    return at(x,y,p('M-19 9L-8 31L-21 66H21L8 31L19 9Z',u('stone'),2)+
      r(-28,60,56,12,u('stone'),2,4)+r(-30,9,60,10,u('stone'),2,4)+r(-20,-23,40,33,lit?u('amber'):teal,4)+
      l('M-6 -20V10M7 -20V10M-19 -5H19',ink,2.4)+
      p('M-42 -21Q-15 -27 -7 -42H7Q15 -27 42 -21Z',u('stone'),3)+
      c(0,-47,8,u('stone'),2)+l('M-23 -27L-8 -40',cream,2)+fade(.38,c(0,-3,lit?47:0,u('light'))),s);
  }
  function blossoms() {
    return l('M560 101Q541 225 461 244M535 196L510 126','#502038',8)+
      rep(22,i=>rosette(460+i*67%110,135+i*37%108,9+i%4,changed(7)?changed('alt')?'#ffe87a':'#ffba35':i%2?rose:'#ffe1ca','#a93345',5))+
      rep(23,i=>at(i<12?i*14:366+(i-12)*20,455-i*23%38,leaf(0,1,-48+i%6*23,37,u('jade'))+
        rosette(0,0,13+i%5,i%2?rose:'#ffe2c3','#c33444',5)))+
      e(233,433,30,9,pine,2)+(changed(8)?'':rosette(233,422,19,rose,cream,7));
  }
  return sky+peaks()+falls()+cedar()+pagoda()+blossoms()+
    p('M-5 400L44 376L121 391L187 462H-7M397 460L484 407L533 402L567 376V477',u('stone'),3)+
    lantern(102,353,1,!changed(4))+p('M464 391L498 346L524 340L560 347V394Z',u('stone'),2)+lantern(526,300,.79,true)+
    crane(446,344,.71,changed(11))+rep(12,i=>at(i*49,452-i%3*9,leaf(6,30,-25,43,pine)+rosette(0,0,14,rose,cream,5)));
}
