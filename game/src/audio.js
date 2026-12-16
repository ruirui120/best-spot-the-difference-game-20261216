// Small bell harmonics, a muted low note and a filtered burst of paper noise.
const Sound = (() => {
  let ctx;
  function unlock() {
    if(Museum.state.muted) return;
    try {
      ctx??=new AudioContext();
      if(ctx.state==='suspended') ctx.resume().catch(()=>{});
    } catch {}
  }
  function play(cue,streak=0) {
    if(!ctx||Museum.state.muted) return;
    const now=ctx.currentTime;
    function tone(freq,delay,length,vol,type='sine') {
      const t=now+delay;
      const note=ctx.createOscillator(), env=ctx.createGain();
      note.type=type; note.frequency.value=freq;
      env.gain.setValueAtTime(0,t);
      env.gain.linearRampToValueAtTime(vol,t+.009);
      env.gain.exponentialRampToValueAtTime(.0001,t+length);
      note.connect(env).connect(ctx.destination);
      note.start(t); note.stop(t+length+.02);
    }
    if(cue==='paper') {
      const wave=ctx.createBuffer(1,Math.floor(.16*ctx.sampleRate),ctx.sampleRate);
      const data=wave.getChannelData(0);
      for(let i=0;i<data.length;i++) data[i]=(Math.random()-.5)*Math.sin(i/data.length*Math.PI)**2*.12;
      const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter();
      src.buffer=wave; filter.type='bandpass'; filter.frequency.value=1700;
      src.connect(filter).connect(ctx.destination); src.start();
      tone(397,0,.17,.04,'triangle');
    } else if(cue==='miss') {
      tone(156,0,.2,.12,'triangle'); tone(98,.06,.23,.09,'triangle');
    } else if(cue==='uv') {
      [440,659,880,1108].forEach((f,i)=>tone(f,i*.06,.44,.047));
    } else {
      const notes=cue==='win'?[392,494,587,784,988,1175]:[523,784+streak*33];
      notes.forEach((f,i)=>{tone(f,i*.089,.62,.082); tone(f*2.01,i*.089,.28,.024);});
    }
  }
  return {unlock,play};
})();
