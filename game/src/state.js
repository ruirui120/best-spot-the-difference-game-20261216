const Museum = (() => {
  const levels=['Gentle','Classic','Sharp-eyed'];
  const query=new URLSearchParams(location.search);
  const shot=['play','lens','gallery','verdict'].includes(query.get('shot'))?query.get('shot'):'';
  const storageKey='museum-of-almosts/shift-v1';
  const newSeed=()=>String(1000+Math.floor(Math.random()*9000));
  const seed=({play:'1238',gallery:'1238',lens:'2007',verdict:'1108'})[shot]||
    (query.get('seed')||'').replace(/[^a-z0-9_-]/gi,'').slice(0,16)||newSeed();
  function load() {
    if (shot) return {};
    try {return JSON.parse(localStorage.getItem(storageKey))||{};} catch {return {};}
  }
  const saved=load();
  const albums=levels.map((_,i)=>exhibits.map((_,j)=>{
    const item=saved.albums?.[i]?.[j];
    return item && [1,2,3].includes(item.stars) && Number.isFinite(item.time) && Number.isFinite(item.score) ? item : null;
  }));
  const state={screen:'title',mode:'shift',seed,level:[0,1,2].includes(saved.level)?saved.level:1,albums,
    selected:0,round:null,muted:saved.muted===true,help:false,paused:false,shot,still:!!shot};
  function save() {
    if (shot) return;
    try {localStorage.setItem(storageKey,JSON.stringify({albums,level:state.level,muted:state.muted}));} catch {}
  }
  const records=()=>albums[state.level];
  const nextOpen=()=>{const i=records().findIndex(r=>!r);return i<0?0:i;};
  const unlocked=i=>i===0||!!records()[i-1];
  function gallery() {
    Object.assign(state,{screen:'gallery',selected:nextOpen(),round:null,mode:'shift',help:false,paused:false});
  }
  function chooseLevel(level) {
    state.level=(level+3)%3;
    state.selected=nextOpen();
    save();
  }
  function start(index,mode='shift',key=seed) {
    if(mode==='shift'&&!unlocked(index)) return false;
    const level=state.level;
    const active=chooseForgeries(key,index,level);
    const par=exhibits[index].par+[60,0,-20][level];
    const round={index,key,active,par,found:[],mistakes:0,hints:0,streak:0,combo:0,score:0,
      elapsed:0,started:performance.now(),blockUntil:0,hint:null,pointer:{x:280,y:230,side:0,keyboard:false},zoom:false,shift:false};
    Object.assign(state,{screen:'play',selected:index,mode,round,paused:false,help:false});
    return true;
  }
  function daily() {
    const key=new Date().toISOString().slice(0,10).replaceAll('-','');
    start(Math.floor(seededRandom(key)()*6),'daily',key);
  }
  const random=()=>start(Math.floor(Math.random()*6),'random',newSeed());
  const playing=()=>state.screen==='play'&&!state.paused&&!state.help;
  function elapsed() {
    const r=state.round;
    if(!r) return 0;
    return (r.elapsed+(playing()&&!state.still?performance.now()-r.started:0))/1000;
  }
  function resumeShot() {
    if(!state.still) return;
    state.still=false;
    if(state.round) state.round.started=performance.now();
  }
  function overlay(name) {
    const r=state.round;
    if(r) {
      r.elapsed=elapsed()*1000;
      r.started=performance.now();
      r.shift=false;
    }
    state[name]=!state[name];
  }
  function verdict(r) {
    const time=Math.floor(elapsed());
    const bonus=Math.max(0,r.par-time)*2;
    const stars=!r.hints&&r.mistakes<=1&&time<=r.par?3:r.hints<=2&&r.mistakes<=4&&time<=r.par*2?2:1;
    const score=r.score+bonus;
    Object.assign(r,{elapsed:time*1000,time,stars,bonus,total:score,hint:null});
    state.screen='verdict';
    if(state.mode==='shift') {
      const best=records()[r.index];
      records()[r.index]={stars:Math.max(stars,best?.stars||0),time:Math.min(time,best?.time??Infinity),score:Math.max(score,best?.score||0)};
      save();
    }
  }
  function inspect(x,y) {
    const r=state.round;
    if(!playing()||performance.now()<r.blockUntil) return;
    const item=identifyDifference(r.active,x,y);
    if(!item) {
      r.score-=25; r.mistakes++; r.streak=0; r.blockUntil=performance.now()+480;
      return {miss:true};
    }
    if(r.found.includes(item.id)) return {repeat:true};
    r.found.push(item.id);
    if(r.hint?.id===item.id) r.hint=null;
    const bonus=Math.min(50,10*r.streak++);
    r.combo+=bonus;
    r.score+=100+bonus;
    if(r.found.length===r.active.length) verdict(r);
    return {item,bonus};
  }
  function hint() {
    const r=state.round;
    if(!playing()||r.hints>=3||r.hint) return;
    const left=r.active.filter(d=>!r.found.includes(d.id));
    const random=seededRandom(r.key+'-uv-'+r.hints);
    r.hint=left[Math.floor(random()*left.length)];
    r.score-=75; r.streak=0; r.hints++;
    return r.hint;
  }
  function next() {
    const r=state.round;
    if(state.mode!=='shift') return gallery();
    if(r.index<5) start(r.index+1);
    else state.screen='complete';
  }
  function restart() {
    const r=state.round;
    if(state.screen==='complete') {
      start(0);
    } else if(r) start(r.index,state.mode,r.key);
  }
  // Reconstruct visits using the same inspection, scoring and unlock paths.
  function stageShot() {
    if(!shot) return;
    function solve(index,seconds,ids) {
      start(index);
      state.round.elapsed=seconds*1000;
      for(const id of ids||state.round.active.map(d=>d.id)) {
        const {x,y}=exhibits[index].changes[id];
        inspect(x,y);
      }
    }
    if(shot==='play') return solve(0,68,[0,5,4]);
    solve(0,109);
    if(shot==='verdict') return solve(1,101,[0,2,6,4,3,7,11]);
    solve(1,168);
    if(shot==='gallery') return gallery();
    solve(2,82,[0,7]);
    const r=state.round;
    r.zoom=true;
    r.pointer={x:250,y:301,side:1,keyboard:true};
    hint();
  }
  stageShot();
  return {state,levels,save,records,chooseLevel,unlocked,gallery,start,daily,random,playing,elapsed,
    resumeShot,overlay,inspect,hint,next,restart};
})();
