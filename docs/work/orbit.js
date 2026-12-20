// A trefoil drawn from projected circular cross sections. The cross section
// normal is tangent to the curve, so silhouettes remain round at the turns.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const angle = document.querySelector('#angle');
const toggle = document.querySelector('#toggle');
const modal = document.querySelector('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let moving = !reduced.matches;
let time = 0, frame = 0, previous = 0, drag, w, h;

function draw() {
  const portrait = w <= 650 || w <= h;
  const tilt = (Number(angle.value) - 145) * Math.PI / 180 + .25 * Math.sin(time);
  const roll = -.32 + time * .32;
  const cos = Math.cos, sin = Math.sin;
  const { PI } = Math;
  const radius = .72;
  function curve(t) {
    const a = sin(t) + 2 * sin(2*t), b = cos(t) - 2 * cos(2*t), c = -1.24 * sin(3*t);
    const x = a * cos(tilt) - c * sin(tilt), z = a * sin(tilt) + c * cos(tilt);
    return [x * cos(roll) - b * sin(roll), b * cos(roll) + x * sin(roll), z];
  }
  // Keep every tilt in the available space, even when the title reflows.
  const intro = document.querySelector('section').getBoundingClientRect();
  const visit = document.querySelector('#visit').getBoundingClientRect();
  const start = portrait ? visit.bottom + 6 : 0;
  const end = portrait ? intro.top - 8 : h;
  const cx = w * (portrait ? .5 : .685), cy = (start+end)/2;
  const size = Math.max(1, portrait ? Math.min(.13*w,(end-start)/7.45)
    : Math.min(.077*w,.127*h,(cx-intro.right-12)/3.72));
  const rings = [];
  const count = portrait ? 155 : 229;
  for (let i=0; i<count; i++) {
    const t = 2 * PI * i / count;
    const [x,y,z] = curve(t);
    const [dx,dy,dz] = curve(t+.001).map((v,j)=>v-[x,y,z][j]);
    rings.push({x,y,z, rotation:Math.atan2(dy,dx)+PI/2, ratio:Math.abs(dz)/Math.hypot(dx,dy,dz)});
  }
  ctx.clearRect(0,0,w,h);
  ctx.lineWidth = Math.max(.95, size * .017);
  ctx.fillStyle = 'rgba(20,59,223,.16)';
  for (const ring of rings.sort((a,b)=>a.z-b.z)) {
    const {x,y,z,rotation,ratio} = ring;
    ctx.strokeStyle = 'rgba(255,255,255,' + Math.min(1,.78+z*.16) + ')';
    ctx.beginPath();
    ctx.ellipse(cx+size*x,cy+size*y,size*radius,size*radius*ratio,rotation,0,PI*2);
    ctx.fill();
    ctx.stroke();
  }
}

new ResizeObserver(() => {
  w = canvas.clientWidth; h = canvas.clientHeight;
  const ratio = Math.min(devicePixelRatio,2);
  canvas.width = Math.round(w*ratio); canvas.height = Math.round(h*ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);
  draw();
}).observe(canvas);
document.fonts.ready.then(()=>{ if(w)draw() });

function tick(now) {
  if (now - previous >= 32) {
    time += Math.min(now-previous,60) * .00044;
    previous = now;
    draw();
  }
  frame = requestAnimationFrame(tick);
}
function play(on) {
  cancelAnimationFrame(frame);
  moving = on;
  toggle.setAttribute('aria-label', on ? t('움직임 멈추기','Pause animation') : t('움직임 재생','Play animation'));
  toggle.setAttribute('aria-pressed', String(on));
  document.querySelector('#icon').setAttribute('d',on ? 'M1 0h4v16H1zm8 0h4v16H9z' : 'M1 0v16l13-8Z');
  if (on && !document.hidden && !modal.open) frame = requestAnimationFrame(tick);
}
toggle.onclick = () => play(!moving);
angle.oninput = () => {play(false); draw()};
canvas.onpointerdown = e => {
  canvas.setPointerCapture(e.pointerId);
  drag = {start:e.clientX,value:Number(angle.value)};
};
canvas.onpointermove = e => {
  if (!drag || !canvas.hasPointerCapture(e.pointerId)) return;
  angle.value = (drag.value + 360*(1+(e.clientX-drag.start)/w))%360;
  play(false); draw();
};
canvas.onlostpointercapture = () => {drag=null};
document.querySelector('#visit').onclick = () => {modal.showModal(); play(moving)};
modal.onclose = () => play(moving);
document.addEventListener('visibilitychange',()=>play(moving));
reduced.addEventListener('change',e=>{ if (e.matches) play(false) });
localize(() => {
  document.title = t('Orbit · 궤도 — 가상 전시 포스터','Orbit · Kinetic art exhibition');
  angle.setAttribute('aria-label', t('궤도의 기울기','Tilt the sculpture'));
  modal.querySelector('button').setAttribute('aria-label', t('닫기','Close'));
  play(moving);
  if (w) draw();
});
