const $ = selector => document.querySelector(selector);
const instruments = [
  ['kick', '킥', '#ff794e', 'M13 2a11 11 0 1 0 .01 0 M13 7a6 6 0 1 1-.01 0M5 21l-2 4m18-4 2 4'],
  ['snare', '스네어', '#ffd051', 'M2 8h22v12H2z M2 5h22M2 23h22M3 8l5 12 5-12 5 12 5-12'],
  ['hat', '하이햇', '#80dcb3', 'M2 10 Q13 3 24 10ZM2 14h22M13 3v4m0 7v10m-5 0h10'],
  ['bell', '벨', '#aca1ff', 'M4 20h18l-3-13H7ZM10 7V3h6v4M6 16h14M13 20v4']
];
let pattern = [0b00010001, 0b01000100, 0b10101010, 0b00100001];
const history = [];
const tempo = $('#tempo'), play = $('#play'), clear = $('#clear'), undo = $('#undo');
const pads = [];
for (let i=1; i<=8; i++) {
  const light = document.createElement('span');
  light.textContent = i;
  $('#count').append(light);
}
instruments.forEach(([id, name, color, path], row) => {
  const line = document.createElement('div');
  line.className = 'row';
  line.style.setProperty('--tone', color);
  line.innerHTML = '<span class="track"><svg viewBox="0 0 26 26" aria-hidden="true"><path d="'+path+'"/></svg><span>'+name+'</span></span>';
  for (let col=0; col<8; col++) {
    const pad = document.createElement('button');
    pad.id = id + (col+1);
    pad.setAttribute('aria-label', name+' '+(col+1)+'번');
    pad.onclick = () => edit(pattern.map((bits,i) => i===row ? bits ^ (1<<col) : bits));
    pad.onkeydown = e => {
      const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 8, ArrowUp: -8 };
      if (!moves[e.key]) return;
      e.preventDefault();
      pads[(row*8+col+moves[e.key]+pads.length)%pads.length].focus();
    };
    pad.onfocus = () => pads.forEach(other => { other.tabIndex = other===pad ? 0 : -1 });
    pad.tabIndex = pads.length ? -1 : 0;
    pads.push(pad);
    line.append(pad);
  }
  $('#pattern').append(line);
});

function refresh() {
  pads.forEach((pad,i)=>pad.setAttribute('aria-pressed',String(!!(pattern[i>>3] & (1<<(i%8))))));
  clear.disabled = !pattern.some(Boolean);
  undo.disabled = !history.length;
}
function edit(next) {
  if (history.length >= 100) history.shift();
  history.push(pattern);
  pattern = next;
  refresh();
}
clear.onclick = () => { edit([0,0,0,0]); undo.focus() };
undo.onclick = () => {
  pattern = history.pop();
  refresh();
  if (undo.disabled) (clear.disabled ? pads[0] : clear).focus();
};
tempo.oninput = () => { $('output').value = tempo.value };
refresh();

// Schedule against the audio clock. Only a deliberate press creates audio.
let audio, noise, master, timer, frame, next, column, starting = false, failed = false;
const lights = [...document.querySelectorAll('#count span')];
const pending = [];
function synth(row, at) {
  const gain = audio.createGain();
  gain.connect(master);
  const duration = [.28,.14,.055,.23][row];
  gain.gain.setValueAtTime([.74,.34,.21,.18][row],at);
  gain.gain.exponentialRampToValueAtTime(.0001, at+duration);
  if (row===1 || row===2) {
    const sound = audio.createBufferSource(), filter = audio.createBiquadFilter();
    sound.buffer = noise;
    filter.type = row===1 ? 'bandpass' : 'highpass';
    filter.frequency.value = row===1 ? 2200 : 7800;
    sound.connect(filter).connect(gain);
    sound.start(at);
    sound.stop(at+duration);
  }
  const notes = [[160],[185],[],[699,1047]][row];
  for (const note of notes) {
    const tone = audio.createOscillator();
    tone.frequency.setValueAtTime(note,at);
    if (!row) tone.frequency.exponentialRampToValueAtTime(43,at+.085);
    tone.connect(gain);
    tone.start(at);
    tone.stop(at+duration);
  }
}
function light(col) {
  lights.forEach((lamp,i)=>lamp.classList.toggle('now',i===col));
  pads.forEach((pad,i)=>pad.classList.toggle('now',i%8===col));
}
function paint() {
  while (pending.length && pending[0].at <= audio.currentTime) light(pending.shift().column);
  frame = requestAnimationFrame(paint);
}
function schedule() {
  if (next < audio.currentTime) next = audio.currentTime+.01;
  while (next <= audio.currentTime+.085) {
    pattern.forEach((mask,row)=>{ if (mask & (1<<column)) synth(row,next) });
    pending.push({at:next,column});
    next += 30/Number(tempo.value);
    column = (column+1)%8;
  }
}
function showState(on) {
  play.setAttribute('aria-pressed',String(on));
  $('#play span').textContent = on ? t('정지','Stop') : t('재생','Play');
  $('#play path').setAttribute('d',on ? 'M3 3H17V17H3Z' : 'M4 2 18 10 4 18Z');
}
function stop() {
  clearInterval(timer);
  cancelAnimationFrame(frame);
  master?.disconnect();
  master = null;
  pending.length = 0;
  light(-1);
  showState(false);
}
play.onclick = async () => {
  if (master) return stop();
  if (starting) return;
  starting = true;
  try {
    if (!audio) {
      audio = new AudioContext();
      noise = audio.createBuffer(1,Math.ceil(audio.sampleRate*.2),audio.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
    }
    await audio.resume();
    if (document.hidden) return;
    master = audio.createGain();
    master.gain.value = .38;
    master.connect(audio.destination);
    column = 0;
    next = audio.currentTime + .025;
    showState(true);
    failed = false;
    showHint();
    schedule();
    timer = setInterval(schedule,25);
    paint();
  } catch {
    stop();
    failed = true;
    showHint();
  } finally { starting = false }
};
function showHint() {
  $('#hint').textContent = failed ? t('브라우저의 소리 설정을 확인하세요.', 'Check your browser audio settings.')
    : t('패드를 눌러 나만의 리듬을 만드세요.', 'Tap the pads to make a beat.');
}
localize(() => {
  document.title = t('Pulse 8 · 리듬 머신','Pulse 8 · Drum machine');
  clear.title = t('패턴 비우기','Clear the pattern');
  undo.title = t('마지막 편집 되돌리기','Undo the last edit');
  tempo.setAttribute('aria-label', t('템포 (BPM)','Tempo (BPM)'));
  $('#pattern').setAttribute('aria-label', t('한 마디, 여덟 칸','One bar, eight steps'));
  const names = ['Kick','Snare','Hat','Bell'];
  instruments.forEach(([,name],i) => {
    document.querySelectorAll('.track span')[i].textContent = t(name,names[i]);
    for (let col=0;col<8;col++) pads[8*i+col].setAttribute('aria-label',
      t(name+' '+(col+1)+'번',names[i]+' step '+(col+1)));
  });
  showHint();
  showState(!!master);
});
document.addEventListener('visibilitychange',()=>{ if (document.hidden) stop() });
window.addEventListener('pagehide',()=>{ stop(); audio?.close(); audio = null });
