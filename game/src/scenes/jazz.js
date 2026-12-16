function velvetNote(changed) {
  const {p,l,r,e,c,g,at,rep,fade,label,u,grad,sparkle,stars,ink,cream,gold}=Ink;
  const black='#120f2d',pink='#ff4887',aqua='#52efe3',blue='#3056a4';
  const paints=grad('night','100e32 502166 942881 ff6a63')+grad('boards','fa5c53 982348 44164c 191235')+
    grad('velvet','380f36 a41852 e02b54 8f114b 36113a','h')+grad('spot','fff992 ff567b 65247a')+
    grad('suit','373683 1d1951 100f2a','d')+grad('keys','ffa082 ffe7a7 fffff2');
  function stage() {
    const beam=changed(8)?aqua:'#ffe86a';
    return r(0,0,560,460,u('night'))+stars(65,560,210)+c(209,211,164,'#ee4869')+
      c(209,211,157,'none',3,gold)+c(209,211,146,u('spot'))+
      rep(19,i=>at(i*32,186+i*23%76,r(-18,0,38,164,i%3?'#211948':'#451753',2)+
        rep(8,j=>r(j%3*10-12,8+Math.floor(j/3)*19,6,10,(i+j)%3?'#d84568':gold))))+
      r(0,317,560,143,u('boards'),3)+rep(13,i=>l('M'+i*45+' 318l'+(i-6)*27+' 143','#53205a',2))+
      rep(6,i=>l('M0 '+(320+i*i*5)+'h560','#f45950',1.5))+
      rep(4,i=>at(i<2?i*42:510+(i-2)*42,0,p('M-33 0H44Q37 96 -6 205Q15 284 39 339H-28Z',u('velvet'),3)+
        l('M-20 205H-4',gold,7)))+
      rep(3,i=>at([104,275,459][i],8,
        fade(.31,p('M-17 23L-86 371H95L17 23Z',i===0?'#ffe86a':i===1?'#ffadd7':aqua))+
        r(-22,-29,44,56,i===0&&changed(8)?'#18757e':black,3,9)+e(0,24,21,8,i===0?beam:cream,2)+l('M-16 -6V14',aqua,3),1,[-22,19,21][i]))+
      rep(23,i=>c(i*26,318,4,i%2?gold:cream,1.5));
  }
  function marquee() {
    const end=changed(0)?'A':'O';
    const word=(x,y,z,color)=>label(x-19,y,'VYL',z,color,'Arial')+label(x+53,y,end,z,color,'Arial');
    return at(429,84,
      r(-107,-37,214,74,black,4,34,pink)+r(-101,-31,202,62,'none',2,29,cream)+
      l('M-105 -5h-22M-105 5h-22M105 -5h22M105 5h22',aqua,3)+
      fade(.48,word(2,21,55,pink))+word(0,16,53,'#ff85ba')+
      l('M-51 22H51',aqua,2)+sparkle(-86,0,10)+sparkle(86,0,10),1,-7);
  }
  function grandPiano() {
    return at(426,249,
      rep(3,i=>at([-70,-24,87][i],-2,p('M-8 0H8L4 87H-5Z',black,3)+r(-7,77,14,12,gold,2,2)))+
      p('M-91 -36Q-31 -124 35 -95L97 -58Q51 -58 -91 -36Z',black,3)+
      l('M-91 -36Q-31 -124 35 -95L97 -58',pink,3)+l('M48 -62L71 -37',gold,5)+
      r(-98,-45,206,48,black,3,12)+
      l('M-94 -41H107M-93 0H98',gold,3)+
      rep(changed(7)?2:3,i=>sparkle(32+i*24,-22,12,aqua))+
      r(-116,-24,123,48,'#301a44',3,6)+
      rep(12,i=>r(-111+i*9,-21,9,29,u('keys'),1))+
      rep(11,i=>i%7===2||i%7===6||i===4&&changed(5)?'':r(-105+i*9,-21,6,17,black,1))+
      l('M-112 15H3',pink,3)+r(-146,45,81,20,u('velvet'),3,9)+l('M-134 65v31M-79 65v31',black,7));
  }
  function soloist() {
    const band=changed(1)?aqua:'#eb2551', brass=u('metal');
    const legs=p('M-36 185L-38 236L-81 303L-45 306L1 243L24 304L58 303L39 209L30 181Z',black,3)+
      p('M-78 297L-95 316H-43L-38 303L-60 308ZM22 299L20 315H83Q82 303 57 298Z',black,3)+
      l('M-92 315H-44M22 314H82',pink,3)+l('M19 211L44 288M-1 222L-52 292',blue,4);
    const figure=p('M-17 62L-19 39Q-22 5 10 4Q38 12 29 31L39 44L31 46L27 62L6 66L0 81Z',black,3)+
      p('M-21 58Q-49 59 -59 98L-46 134L-68 211L-18 207L1 185L37 206L40 152L27 103L10 75Z',u('suit'),3)+
      p('M-13 69L13 76L12 139Z',cream,2)+
      p('M-12 81L-23 75L-41 86L-29 101L-39 105L6 165L-14 71M15 80L26 89L24 101L35 105L17 158Z',blue,2)+
      p('M-3 79L-13 73V87L-2 84L10 90L9 76Z',changed(3)?aqua:pink,1.5)+
      l('M-52 92L-57 122L-50 142M-62 203L-36 153M15 13L31 26L34 33',pink,3)+
      rep(3,i=>c(5,153+i*14,3,gold,1))+l('M9 32L28 30L34 32',aqua,3)+
      at(-2,14,p('M-34 5L-26 -30Q-20 -40 5 -32Q21 -40 28 -33L35 5Z',black,3)+
        r(-33,-9,68,15,band,1.5)+e(0,6,61,9,black,2)+l('M-57 5Q-37 -6 44 0',gold,2),1,-11);
    const tube='M41 59C94 49 41 155 61 170C79 192 112 169 100 133';
    const horn=l('M29 56L51 60',black,8)+l(tube,black,23)+l(tube,brass,16)+
      l('M50 53C90 57 35 158 60 177Q85 204 108 161',cream,2.5)+
      rep(6,i=>at(63-i*1.9,87+i*12,l('M-5 0H10',ink,4)+c(8,0,5,gold,1.6)))+
      p('M94 146Q93 126 73 120L121 91Q109 118 109 142Z',brass,3)+
      at(97,105,e(0,0,32,12,changed(2)?changed('alt')?aqua:gold:'#923735',7,ink)+e(0,0,32,12,'none',4,gold),1,-30)+
      sparkle(75,118,10);
    const arm=p('M-41 93Q-60 112 -22 146L42 121L32 98L-11 113L-26 95',u('suit'),3)+
      l('M-42 102Q-33 146 -22 138L36 116',blue,3)+
      p('M30 98L42 93L52 113L41 121Z',cream,2)+
      p('M45 96L51 83L57 78L56 87L70 84Q78 90 69 97L58 110L50 111Z',black,2)+l('M52 91L64 89M58 97L69 92',pink,2);
    return at(161,57,e(0,316,117,16,'#301343')+legs+figure+horn+arm);
  }
  function props() {
    const mic=at(70,201,e(0,145,31,8,black)+r(-4,0,8,144,u('metal'),2)+
      l('M-23 -1V12Q0 51 23 12V-1',gold,5)+(changed(4)?'':r(-16,-28,32,49,u('metal'),3,13)+
      rep(5,i=>r(-12,-20+i*7,24,4,ink,0,2))));
    const table=(x,y)=>at(x,y,r(-7,0,14,57,black)+e(0,48,58,9,black)+
      e(0,0,114,31,black,3)+e(0,-8,114,31,u('velvet'),3)+e(0,-9,108,26,'none',2,pink));
    const glass=at(91,397,e(0,3,20,5,'#442748',2)+l('M0 1V-25',cream,4)+
      p('M-32 -56H32L0 -22Z','#f9e2e6',2)+p('M-22 -48H22L0 -26Z',pink)+
      (changed(6)?'':l('M-17 -70L6 -35',black,2)+c(-8,-51,7,'#9fcc67',2)));
    return mic+table(57,411)+glass+table(484,411)+
      c(486,346,75,u('light'))+at(486,397,e(0,0,23,7,u('metal'),2)+r(-5,-61,10,60,u('metal'),2)+
      p('M-35 -38L-21 -78H21L35 -38Z',u('spot'),3)+l('M-32 -43H32',cream,3),changed(10)?.61:1)+
      (changed(11)?'':at(274,415,e(0,0,53,19,black,2)+rep(4,i=>e(0,0,47-i*6,15-i*2,'none',1,blue))+e(0,0,19,7,pink)+e(0,0,4,2,cream),1,-10));
  }
  function note(x,y,s,turn) {
    return at(x,y,e(0,0,11,8,gold,2)+p('M8 -1V-38L32 -29V-18L14 -26V-1Z',gold,2),s,turn);
  }
  return paints+stage()+marquee()+grandPiano()+soloist()+props()+note(302,132,.78,19)+
    (changed(9)?'':note(62,101,.87,-18))+note(369,71,.54,-27)+rep(8,i=>sparkle(22+i*72,34+i*65%154,7+i%3*3));
}
