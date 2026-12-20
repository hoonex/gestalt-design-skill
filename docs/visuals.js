'use strict';

// Use the same levels for the landscape and the sound graph. Draw the visible
// view only. A stationary display still responds to edits and changes of size.
function visuals(forest) {
  const rain = document.querySelector('#weather');
  const scope = document.querySelector('#scope');
  const time = document.querySelector('.lcd time');
  const valley = document.querySelector('#valley');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const drops = Array.from({length:185}, () => ({
    x: Math.random(), y: Math.random(), speed: .65 + Math.random()*.7, size: 8 + Math.random()*27
  }));
  let frame, last = 0;

  function canvas(el) {
    const ratio = Math.min(devicePixelRatio || 1,2);
    const w = el.clientWidth, h = el.clientHeight;
    if (el.width !== Math.round(w*ratio)) el.width = Math.round(w*ratio);
    if (el.height !== Math.round(h*ratio)) el.height = Math.round(h*ratio);
    const ctx = el.getContext('2d');
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);
    return {ctx,w,h};
  }
  function weather(dt) {
    const {ctx,w,h} = canvas(rain);
    if (!w || !h) return;
    const slant = .06 + forest.levels.wind / 123;
    const count = Math.round(drops.length * forest.levels.rain / 100 * Math.min(1,w/880));
    ctx.strokeStyle = '#dbf7f67d';
    ctx.beginPath();
    for (const d of drops.slice(0,count)) {
      const dy = dt * d.speed * .46;
      d.y += dy/h;
      d.x -= dy*slant/w;
      if (d.y > 1 || d.x < -.02) {
        d.x = Math.random() * 1.25;
        d.y = -.07;
      }
      ctx.moveTo(d.x*w,d.y*h);
      ctx.lineTo(d.x*w - d.size*slant,d.y*h+d.size);
    }
    ctx.stroke();
  }
  function clock() {
    const s = Math.floor(forest.ctx?.currentTime || 0);
    const label = [Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':');
    if (time.textContent !== label) time.textContent = label;
  }
  function signal() {
    clock();
    const {ctx,w,h} = canvas(scope);
    ctx.strokeStyle = '#c4f8ad';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0,h/2);
    if (forest.playing && forest.scope) {
      forest.scope.getByteTimeDomainData(forest.samples);
      const samples = forest.samples;
      for (let i=0; i<samples.length; i+=3) {
        ctx.lineTo(i/samples.length*w, h/2 + (samples[i]-128)*h/42);
      }
    } else ctx.lineTo(w,h/2);
    ctx.stroke();
  }
  function tick(now) {
    frame = 0;
    if (document.hidden) return;
    const dt = Math.min(now-last,48);
    if (valley.hidden) signal();
    else weather(reduced.matches ? 0 : dt);
    last = now;
    if (!reduced.matches && (valley.hidden ? forest.playing : forest.levels.rain > 0)) request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  setInterval(() => { if (!document.hidden && valley.hidden && forest.playing && reduced.matches) clock(); },500);
  new ResizeObserver(request).observe(document.querySelector('main'));
  document.addEventListener('visibilitychange',request);
  reduced.addEventListener('change',request);
  return request;
}
