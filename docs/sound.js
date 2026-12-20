// Each source has a permanent gain node. Changing the view never touches the graph.
class Forest {
  static defaults = { rain:64, wind:35, birds:58, water:49 };
  constructor() {
    this.levels = { ...Forest.defaults };
    this.playing = false;
    this.amp = {};
  }

  build() {
    const c = this.ctx = new AudioContext();
    this.scope = c.createAnalyser();
    this.scope.fftSize = 1024;
    this.master = c.createGain();
    this.master.gain.value = 0;
    this.master.connect(this.scope).connect(c.destination);
    for (const id of Object.keys(this.levels)) {
      this.amp[id] = c.createGain();
      this.amp[id].connect(this.master);
      this.set(id,this.levels[id]);
    }

    // Independent stereo noise beds. Wind shifts slowly, rain has a closer,
    // brighter patter. Randomized impulses become bubbles below the stream.
    const noise = (id,duration,type,hz,volume) => {
      const buffer = c.createBuffer(2,Math.floor(duration*c.sampleRate),c.sampleRate);
      for(let side=0; side<2; side++){
        const data = buffer.getChannelData(side);
        for(let i=0; i<data.length; i++) data[i] = Math.random()*2-1;
        if(id==='rain') for(let n=0;n<duration*145;n++){
          const t=Math.floor(Math.random()*(data.length-1600));
          const v=Math.random()**3*2.5;
          for (let j=0;j<1600;j++) data[t+j] += (Math.random()-.5)*v*Math.exp(-j/380);
        }
      }
      const loop=c.createBufferSource();
      loop.buffer=buffer;
      loop.loop=true;
      const filter=c.createBiquadFilter();
      filter.type=type;
      filter.frequency.value=hz;
      filter.Q.value=.68;
      const gain=c.createGain();
      gain.gain.value=volume;
      loop.connect(filter).connect(gain).connect(this.amp[id]);
      loop.start();
      return filter;
    };
    noise('rain',5.2,'lowpass',2600,.37);
    noise('rain',3.9,'highpass',5500,.036);
    const wind=noise('wind',7.4,'lowpass',320,1.12);
    for(const [rate,hz] of [[.086,97],[.17,48],[.041,62]]){
      const lfo=c.createOscillator();
      const depth=c.createGain();
      depth.gain.value=hz;
      lfo.frequency.value=rate;
      lfo.connect(depth).connect(wind.frequency);
      lfo.start();
    }
    noise('water',5.7,'bandpass',830,.48);
    this.nextSong = .32;
    this.nextBubble = 0;
    this.samples=new Uint8Array(this.scope.fftSize);
  }

  set(id,value){
    this.levels[id]=Number(value);
    if(this.amp[id]) this.amp[id].gain.setTargetAtTime((value/100)**1.35,this.ctx.currentTime,.025);
  }
  note(id,t,pan,base,peak,end,len,vol) {
    const c=this.ctx;
    const osc=c.createOscillator();
    const gain=c.createGain();
    const pos=c.createStereoPanner();
    pos.pan.value=pan;
    osc.frequency.setValueAtTime(base,t);
    osc.frequency.exponentialRampToValueAtTime(peak,t+len*.55);
    osc.frequency.exponentialRampToValueAtTime(end,t+len);
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(vol,t+len*.16);
    gain.gain.exponentialRampToValueAtTime(.00001,t+len);
    osc.connect(gain).connect(pos).connect(this.amp[id]);
    osc.start(t);
    osc.stop(t+len+.001);
  }
  schedule() {
    const t=this.ctx.currentTime;
    this.nextBubble=Math.max(t,this.nextBubble);
    while(this.nextBubble<t+.6){
      const hz=370+Math.random()**2*1100;
      this.note('water',this.nextBubble,Math.random()*1.6-.8,hz,hz*1.33,hz*1.4,.042+Math.random()*.12,.01+Math.random()*.042);
      this.nextBubble+=.009+Math.random()*.044;
    }
    if(this.nextSong<t+.6){
      const pan=Math.random()*1.5-.75, base=1560+Math.random()*900;
      let when=Math.max(t,this.nextSong);
      const contour=Math.random()<.5?[1.3,.92,1,1.13]:[1,1.24,.94,1.23,.88,1];
      for(const factor of contour){
        const hz=base*factor;
        this.note('birds',when,pan,hz,hz*(.77+Math.random()*.76),hz*.91,.13+Math.random()*.1,.034+Math.random()*.036);
        when+=.12+Math.random()*.12;
      }
      this.nextSong=when+1.8+Math.random()*5;
    }
  }
  async toggle(){
    if(!this.ctx) this.build();
    const c=this.ctx;
    if(this.playing){
      this.master.gain.setTargetAtTime(0,c.currentTime,.015);
      clearInterval(this.loop);
      await new Promise(resolve=>setTimeout(resolve,95));
      await c.suspend();
      this.playing=false;
    }else{
      await c.resume();
      this.master.gain.setTargetAtTime(.8,c.currentTime,.075);
      this.playing=true;
      this.schedule();
      this.loop=setInterval(()=>this.schedule(),240);
    }
  }
}
