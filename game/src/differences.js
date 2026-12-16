// Positions and ring radii use the artwork's coordinates. A wider hit ellipse
// covers both impressions of a moved item, even on the side where it is absent.
const exhibits = [
  ["The Clockmaker’s Parlour",clockmakersParlour,165,[
    [96,104,48,"Clock hands moved to midnight","move",48,48],
    [96,262,26,"A moon on the pendulum","pattern"],
    [338,66,30,"Moon turned full","shape"],
    [485,57,29,"Turquoise book missing","count",19,35],
    [433,259,30,"Teapot bloom replaced","pattern"],
    [252,340,29,"Cat’s bell missing","missing"],
    [154,373,31,"Tail lost its stripes","pattern",43,39],
    [214,163,27,"Sunflower removed","missing"],
    [458,150,41,"Lampshade recoloured","colour",65,41],
    [462,395,30,"Book title changed","text",43,17],
    [66,412,32,"Ball of yarn shrank","size"],
    [254,76,26,"Shooting star vanished","missing",33,26]
  ]],
  ["Canal at Blue Hour",canalAtBlueHour,155,[
    [289,64,38,"Moon shrank","size"],
    [193,50,28,"New shooting star","added",39,27],
    [56,124,33,"Lantern turned turquoise","colour"],
    [89,283,38,"Boat canopy recoloured","colour",84,28],
    [384,354,44,"Swan turned around","flip",86,53],
    [280,401,31,"A cygnet appeared","added",38,27],
    [284,194,25,"Keystone bloom replaced","pattern"],
    [502,160,31,"Inn sign reads LUMA","text",46,23],
    [143,137,24,"Window bricked up","count",19,25],
    [369,52,28,"Flag changed direction","flip",34,19],
    [482,222,27,"Quay lamp removed","missing",39,54],
    [83,360,34,"Lifebuoy slid across","move",39,24]
  ]],
  ["The Botanist’s Table",botanistsTable,150,[
    [257,48,33,"Tulip turned ivory","colour"],
    [123,119,36,"Tulip turned inward","flip",42,42],
    [343,64,26,"Bee above the bouquet","added"],
    [465,124,37,"Butterfly spots shrank","size",40,25],
    [414,209,24,"Daisy missing","count"],
    [501,251,35,"Snail reversed","flip",44,33],
    [250,301,36,"Heart replaced by bloom","pattern"],
    [94,301,39,"Orange became a grapefruit","colour"],
    [462,365,25,"Tea label changed","text"],
    [207,400,30,"Lens lost its reflection","missing"],
    [53,181,28,"White bloom missing","missing"],
    [350,416,27,"Cherry missing","missing",27,35]
  ]],
  ["Shrine Above the Clouds",shrineAboveClouds,145,[
    [107,81,44,"Sun shrank","size",53,51],
    [222,32,25,"Crane missing","count",32,23],
    [369,41,31,"Banner folded down","move"],
    [83,239,32,"Two pine cones missing","count",40,30],
    [102,346,29,"Stone lantern went dark","colour"],
    [343,284,26,"Temple plaque reversed","text"],
    [343,148,25,"Roof flower replaced","pattern"],
    [507,187,41,"Blossoms turned gold","colour",76,83],
    [233,422,26,"Water lily removed","missing"],
    [331,404,28,"Stone turned red","colour",43,16],
    [210,315,30,"Rock in the falls","added",36,34],
    [445,335,34,"Crane turned around","flip",45,26]
  ]],
  ["The Velvet Note Jazz Club",velvetNote,140,[
    [477,77,32,"Neon name changed","text",40,28],
    [157,68,30,"Hat ribbon turned cyan","colour",40,20],
    [258,162,32,"Saxophone bell recoloured","colour"],
    [160,138,24,"Bow tie turned cyan","colour"],
    [70,201,36,"Microphone missing","missing",30,48],
    [359,239,23,"Piano key missing","count"],
    [83,346,24,"Olive removed","missing"],
    [506,227,24,"Piano star missing","count"],
    [111,31,26,"Spotlight changed colour","colour",37,48],
    [70,88,26,"Note disappeared","missing"],
    [486,346,38,"Table light shrank","size",47,64],
    [274,415,36,"Record missing","missing",55,24]
  ]],
  ["Caravan of the Paper Moon",caravanOfThePaperMoon,135,[
    [355,87,29,"Fold in the moon","pattern"],
    [106,40,25,"Constellation lost a star","count",30,31],
    [484,69,36,"Comet disappeared","missing",69,40],
    [51,187,24,"Dates missing","missing"],
    [194,183,27,"Palace dome recoloured","colour"],
    [180,281,28,"Reflection vanished","missing",37,22],
    [429,230,37,"Tent flag reversed","flip",49,21],
    [429,278,23,"Tent number reversed","text"],
    [341,201,30,"Palm missing","count",36,45],
    [98,366,33,"Saddle blanket recoloured","colour",37,27],
    [229,356,40,"Camel turned around","flip",89,76],
    [496,409,34,"Jade vase shrank","size",39,46]
  ]]
].map(([name,paint,par,items])=>({
  name,paint,par,changes:items.map(([x,y,r,name,type,rx=r,ry=r],id)=>({id,x,y,r,name,type,rx,ry}))
}));

function seededRandom(seed) {
  let n=2166136261;
  for (const ch of String(seed)) n=Math.imul(n^ch.charCodeAt(0),16777619);
  return () => {
    n=(n+0x6d2b79f5)|0;
    let v=Math.imul(n^(n>>>15),1|n);
    v^=v+Math.imul(v^(v>>>7),61|v);
    return ((v^(v>>>14))>>>0)/4294967296;
  };
}

function chooseForgeries(seed,index,level) {
  const random=seededRandom(seed+'/'+index+'/'+level);
  const pool=exhibits[index].changes.map(item=>({
    item, weight:random()+(level-1)*(32-item.r)/27,
    corner:Number(item.x>=280)+2*Number(item.y>=230)
  })).sort((a,b)=>b.weight-a.weight);
  // Guarantee a find in each quarter, then fill from the remaining shuffled deck.
  const picks=new Set([0,1,2,3].map(q=>pool.find(v=>v.corner===q).item));
  for (const entry of pool) {
    if (picks.size===5+2*level) break;
    picks.add(entry.item);
  }
  return [...picks];
}

function identifyDifference(active,x,y) {
  let result=null, closest=1;
  for (const item of active) {
    const d=((x-item.x)/(item.rx+3))**2+((y-item.y)/(item.ry+3))**2;
    if (d<=closest) { result=item; closest=d; }
  }
  return result;
}
