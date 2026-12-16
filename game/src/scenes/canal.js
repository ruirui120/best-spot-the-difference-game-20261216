function canalAtBlueHour(changed) {
  const {p,l,r,e,c,g,at,rep,fade,label,u,grad,clip,sparkle,rosette,leaf,stars,ink,cream,gold}=Ink;
  const deep='#141838',navy='#1b305f',lime='#71f5d1',pink='#f46861';
  const paints=grad('sky','171552 3649ad 928bd7 ffb4a4 ffcb87')+
    grad('canal','1b2869 2082b1 235898 14183f')+grad('stone','ffd38a e67c50 923d4d 412754')+
    grad('glow','fffdd1 ffdf57 fe8226')+grad('wing','fffef4 bde9ff 638edf')+grad('sail','32b1ab 16607e 0f214c');
  function skyline() {
    const moon=changed(0)?16:32;
    return r(0,0,560,214,u('sky'))+stars(75,560,130)+fade(.42,c(289,64,70,u('light')))+
      c(289,64,moon+5,'none',1.5,cream)+c(289,64,moon,'#fff5bc')+
      (changed(1)?l('M180 57L223 32','#b1daff')+sparkle(180,57,12):'')+
      rep(10,i=>at(125+79*i%316,98+i*17%62,
        fade(.45,p('M-47 4Q-34 -4 -24 0Q-9 -16 2 -5Q20 -10 30 2L53 5Z','#ffcaac'))))+
      rep(14,i=>at(100+i*25,121+i*43%42,p('M0 0L14 -19L26 0V62H0Z','#6c559b')+
        rep(3,j=>r(4+j*8,5,4,9,'#ffd399'))))+
      at(232,133,r(-14,0,28,56,'#684681',2)+p('M-20 0L0 -54L20 0Z',navy,2)+
        c(0,-54,3,gold)+r(-7,6,14,20,gold,2,7)+l('M0 8v17'))+
      at(369,98,r(-20,0,40,98,u('stone'),2)+p('M-26 0Q-24 -19 0 -29Q24 -19 26 0Z',u('sail'),2)+
        l('M0 -28V-58',deep,3)+p(changed(9)?'M0 -55L-27 -50V-37L0 -42Z':'M0 -55L26 -50V-37L0 -42Z',pink,2)+
        c(0,-58,3,gold)+r(-27,-5,54,9,gold,2)+rep(3,i=>r(-15+i*11,10,8,22,u('glow'),2,5)));
  }
  function house(x,y,w,paint,roof,windows,rows,missing) {
    let spacing=(w-10)/windows;
    return at(x,y,r(0,0,w,260-y,paint,3)+r(w-7,0,6,260-y,'#47285f')+
      p('M-7 2L7 -28H'+(w-6)+'L'+(w+6)+' 2Z',roof,3)+
      rep(4,i=>l('M'+(5-i*3)+' '+(i*7-22)+'h'+(w-10+i*6),'#ffffff52',1.4))+
      r(-5,2,w+10,7,'#efa057',2)+rep(rows,j=>rep(windows,i=>{
        if(missing&&i===1&&!j) return '';
        return at(5+(i+.5)*spacing,19+j*47,r(-10,-2,20,33,navy,1.5,8)+
          r(-7,1,14,27,(i+j)%4===3?'#42468c':u('glow'),0,7)+l('M0 2V29M-7 14H7',deep,2)+
          r(-12,29,24,5,'#ffc887',1.5,1));
      })));
  }
  function banks() {
    return house(172,134,49,'#f7bc6f',navy,1,2)+house(338,154,64,'#a35470',deep,2,2)+
      house(101,102,84,'#c16369',navy,3,3,changed(8))+house(397,82,78,'#c45b65',navy,2,4)+
      house(26,71,83,'#de884a','#953455',3,4)+house(461,38,90,'#ffac60','#673372',3,4)+
      house(-51,36,94,'#713056',navy,2,4)+house(532,80,73,navy,'#0e1c43',2,3)+
      p('M449 135L560 128V187L450 185Z',navy,3)+
      r(456,142,94,36,'#8e3042',2,5,gold)+label(503,167,changed(7)?'LUMA':'LIDO',21,cream)+
      rep(5,i=>at(461+22*i,182,p('M0 0H22L30 22Q17 33 8 22Z',i%2?'#ffdd91':pink,2)))+
      rep(7,i=>at(18+i*12,215,leaf(0,0,-55+i*24,26,'#288179')+rosette(0,i%2*5,9,pink,gold,5)));
  }
  function canal() {
    return r(0,238,560,222,u('canal'))+
      rep(16,i=>fade(.27,p(`M${i*37} 235l${i*3-21} 193h${23+i}l${20-i*3} -193Z`,i%3?'#11143f':'#7fd9f4')))+
      rep(160,i=>{
        const x=(i*137.3)%577, y=243+(i*i*7.4+i*2)%213;
        return fade(.22+i%5*.11,r(x,y,4+(i*7.5)%33,1+i%3,[lime,'#97a3f3',navy,'#468aca',deep][i%5],0,2));
      })+rep(6,i=>at([46,123,189,285,403,508][i],239,
        rep(23,j=>fade(.92-j*.028,e(Math.sin(j*j+i)*j*.98,j*7,5+(j*41)%15,1.8,(i===3?cream:j%3?gold:pink))))))+
      fade(.65,p('M7 260L104 235L184 229Q272 304 382 227L540 240L560 283L407 285Q284 360 173 296Z',navy));
  }
  function lantern(x,y,scale,hue=u('glow')) {
    return at(x,y,c(0,0,60,u('light'))+p('M-18 -20H18L12 19H-12Z',hue,2.8)+
      l('M-9 -18L-6 19M9 -18L6 19',navy,2)+p('M-23 -19L0 -38L23 -19ZM-17 19H17L0 31Z',navy,2)+
      c(0,-38,4,gold,2)+c(0,31,3,gold,1.5)+l('M-13 -24L0 -35',gold,1.6)+sparkle(0,2,9),scale);
  }
  function bridge() {
    const arc='M62 258Q110 210 211 187Q278 167 363 188Q441 204 516 252L518 277H404C378 185 200 185 164 277H59Z';
    return p(arc,u('stone'),4)+l('M164 277C200 185 378 185 404 277',deep,12)+
      l('M152 275C189 170 387 170 416 275','#ffb86a',5)+
      clip('bricks',p(arc,ink),rep(15,i=>g('rotate('+(-63+i*9)+' 284 326)',l('M284 239L284 185','#6d3855',2))))+
      p('M64 235Q289 85 518 235L517 255Q292 104 64 255Z','#30203d',3)+
      l('M65 230Q289 81 518 230',gold,4)+l('M65 250Q289 101 518 250','#ff9265',3)+
      rep(25,i=>c(78+i*17.5,169+68*((i-12)/12)**2,4,'#fa9962',1))+
      p('M261 178H308L297 212H272Z','#ffbf71',2)+
      (changed(6)?p('M284 178L296 194L284 207L272 194Z','#3f416b',2):rosette(284,194,15,'#922d4a',gold,6))+
      rep(4,i=>{let x=[123,211,343,411][i],y=[192,161,160,179][i];
        return r(x-6,y-23,12,31,navy,2)+lantern(x,y-26,.55)})+
      p('M0 219Q100 231 149 243L149 273L0 296ZM560 210L425 248V281L560 308Z',navy,3)+
      l('M0 224L146 248M430 250L560 215',gold,4)+
      (changed(10)?'':r(477,224,11,56,u('wood'),2,2)+lantern(482,214,.76))+
      l('M0 73H61Q86 57 47 48L7 61M56 73V91',deep,6)+
      lantern(56,124,1,changed(2)?'#5ef0db':u('glow'));
  }
  function swan(x,y,scale,flip) {
    return g(`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`,
      e(0,3,60,6,'#141d45')+l('M-58 7H24M0 13H43','#99ddeb',2)+
      p('M-40 -3C-61 -22 -20 -53 -44 -54C-65 -48 -61 -70 -44 -69C-5 -69 -36 -31 -28 -26Q2 -39 51 -36C46 -13 28 8 -13 1Z',u('wing'),2.4)+
      p('M-26 -20Q-7 -42 40 -44Q29 -12 -19 -9',cream,2)+
      l('M-10 -22Q12 -20 29 -35M-8 -15Q17 -16 34 -28','#86a2c9',2)+
      p('M-59 -61L-73 -51L-56 -54Z','#ff9038',2)+c(-49,-62,2.7,ink));
  }
  function boats() {
    const canopy=changed(3)?changed('alt')?'#3656ae':'#197282':'#ba293b';
    const rowboat=at(435,292,
      p('M-50 -16Q15 -5 60 -20L43 8H-31Z',u('wood'),3)+
      l('M-44 -12Q5 0 51 -15',gold,2)+l('M18 -19L80 12','#ed9543',4));
    const ferry=at(113,348,
      p('M-122 -37Q-69 11 101 -29L151 -61Q130 2 50 32L-87 50Z',deep,3)+
      l('M-120 -26Q-62 28 100 -19L146 -47',gold,4)+
      l('M-120 -14Q-62 44 107 -9','#d14747',6)+
      p('M-93 -21V-70H35L64 -19Q-6 -3 -93 -21',u('sail'),3)+
      rep(4,i=>r(-83+i*28,-57,22,35,u('glow'),3,4)+l('M'+(-72+i*28)+' -56v35'))+
      p('M-106 -62L-73 -90H35L64 -61Z',canopy,3)+
      rep(8,i=>at(-106+i*21,-62,p('M0 0H21V9Q11 23 0 9Z',i%2?cream:canopy,2)+
        (i%2?p('M0 0L'+(29-i*7)+' -27h14L21 0Z',cream,1.5):'')))+
      l('M145 -43Q159 -67 154 -88',deep,6)+lantern(154,-90,.52)+
      at(changed(11)?-13:-47,12,c(0,0,14,'none',9,cream)+l('M0 -18v9M0 9v9M-18 0h9M9 0h9','#e33642',6)));
    return rowboat+ferry+swan(386,384,.98,changed(4))+swan(476,416,.72,true)+
      (changed(5)?swan(280,417,.49,true):'')+rep(15,i=>leaf(i*11,466,-74+i*43%140,22+i*39%57,u('jade'),lime))+
      rep(11,i=>rosette(i*15,446-i*49%31,10+i%4,i%2?'#db345d':'#fc8a65',gold,5));
  }
  return paints+skyline()+banks()+canal()+bridge()+boats();
}
