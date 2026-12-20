'use strict';

(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  let english = false;
  const t = (ko, en) => english ? en : ko;
  const icon = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  const forest = new Forest();
  const draw = visuals(forest);
  const directory = setupDirectory(t);
  const channels = new Map();
  let active = null;

  function closeSpot(focus = false) {
    if (!active) return;
    active.button.setAttribute('aria-expanded','false');
    active.panel.hidden = true;
    if (focus) active.button.focus({preventScroll:true});
    active = null;
  }

  function positionSpot() {
    if (!active) return;
    const {panel, button} = active;
    const box = button.getBoundingClientRect();
    const bounds = $('#valley').getBoundingClientRect();
    const edge = bounds.left + 10;
    const x = Math.min(bounds.right - 10 - panel.offsetWidth,
      Math.max(edge, box.x + box.width/2 - panel.offsetWidth/2));
    panel.style.left = (x - box.x) + 'px';
    panel.classList.toggle('above', box.bottom + panel.offsetHeight + 20 > bounds.bottom ||
      box.y > bounds.top + bounds.height * .62);
  }

  function sync(id) {
    const c = channels.get(id);
    const v = forest.levels[id];
    const name = t(c.ko,c.en);
    for (const range of [c.range, c.fader]) {
      range.value = v;
      range.setAttribute('aria-label', name + t(' 음량', ' volume'));
      range.setAttribute('aria-valuetext', v + '%');
    }
    for (const output of [c.panel.querySelector('output'), c.strip.querySelector('output')]) {
      output.value = v;
      output.textContent = v;
    }
    c.panel.querySelector('span').textContent = c.button.querySelector('span').textContent = name;
    c.button.style.setProperty('--amount',v);
    c.button.setAttribute('aria-label', name + ' ' + v + '%');
    c.mute.querySelector('span').textContent = name;
    c.mute.setAttribute('aria-pressed', String(v === 0));
    c.mute.setAttribute('aria-label', name + t(' 음소거', ' mute'));
    c.mute.title = v ? t('음소거','Mute') : t('이전 음량으로 복구','Restore level');
    c.strip.classList.toggle('muted',v === 0);
    c.strip.style.setProperty('--level',v + '%');
  }

  function setLevel(id, v) {
    forest.set(id,v);
    if (v > 0) channels.get(id).last = Number(v);
    sync(id);
    draw();
  }

  for (const [id,ko,en] of [['rain','비','Rain'],['wind','바람','Wind'],['birds','새','Birds'],['water','물','Water']]) {
    const place = document.createElement('div');
    place.className = 'place';
    place.dataset.id = id;
    place.innerHTML = '<button class="spot" aria-expanded="false" aria-controls="vol-'+id+'">' +
      icon(id) + '<svg class="meter" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" pathLength="100"/></svg><span></span></button>' +
      '<div class="popover" id="vol-'+id+'" hidden><label for="range-'+id+'"><span></span><output></output></label>' +
      '<input id="range-'+id+'" type="range" min="0" max="100"></div>';
    $('#places').append(place);

    const strip = document.createElement('div');
    strip.className = 'channel';
    strip.dataset.id = id;
    strip.innerHTML = '<output></output><div class="rail"><input type="range" min="0" max="100" aria-orientation="vertical"></div>' +
      '<button class="mute">' + icon(id) + '<span></span></button>';
    $('#channels').append(strip);
    const button = place.querySelector('button');
    const panel = place.querySelector('.popover');
    const range = place.querySelector('input');
    const fader = strip.querySelector('input');
    const mute = strip.querySelector('button');
    const c = {ko,en,button,panel,range,strip,fader,mute,last:forest.levels[id]};
    channels.set(id,c);
    button.addEventListener('click', e => {
      const wasOpen = active === c;
      closeSpot();
      if (wasOpen) return;
      active = c;
      panel.hidden = false;
      button.setAttribute('aria-expanded','true');
      positionSpot();
      if (!e.detail) range.focus({preventScroll:true});
    });
    for (const input of [range,fader]) {
      input.addEventListener('input', () => setLevel(id,input.valueAsNumber));
    }
    mute.addEventListener('click', () => setLevel(id, forest.levels[id] ? 0 : c.last));
  }

  new ResizeObserver(positionSpot).observe($('#valley'));
  for (const event of ['pointerdown','focusin']) {
    document.addEventListener(event, e => {
      if (active && !active.button.parentElement.contains(e.target)) closeSpot();
    });
  }
  $('#reset').addEventListener('click', () => {
    for (const [id,v] of Object.entries(Forest.defaults)) setLevel(id,v);
  });

  function transport() {
    for (const b of all('.transport')) {
      b.querySelector('use').setAttribute('href', forest.playing ? '#pause' : '#play');
      b.querySelector('span').textContent = forest.playing ? t('일시정지','Pause') :
        (b.classList.contains('listen') ? t('소리 듣기','Listen') : t('재생','Play'));
    }
    $('#status').textContent = forest.playing ? 'PLAYING' : forest.ctx ? 'PAUSED' : 'STANDBY';
    $('#mixer').classList.toggle('playing',forest.playing);
  }

  let switching = false;
  for (const b of all('.transport')) b.addEventListener('click',async () => {
    if (switching) return;
    switching = true;
    $('#warning').hidden = true;
    try {
      await forest.toggle();
      transport();
      draw();
    } catch {
      $('#warning').textContent = t('오디오를 시작할 수 없어요. 브라우저의 소리 설정을 확인해 주세요.',
        'Check your browser’s audio settings, then try again.');
      $('#warning').hidden = false;
    } finally {
      switching = false;
    }
  });

  function immerse(on) {
    closeSpot();
    document.body.classList.toggle('immersed',on);
    $('#exit').hidden = !on;
    $(on ? '#exit' : '#focus').focus({preventScroll:true});
    draw();
  }
  $('#focus').addEventListener('click', () => immerse(true));
  $('#exit').addEventListener('click', () => immerse(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || $('dialog[open]')) return;
    if (!$('#exit').hidden) immerse(false);
    else closeSpot(true);
  });

  function view() {
    closeSpot();
    if (!$('#exit').hidden) immerse(false);
    const mixer = location.hash === '#mixer';
    $('#mixer').hidden = !mixer;
    $('#valley').hidden = mixer;
    for (const b of all('#switch button')) {
      b.setAttribute('aria-pressed',String(!$('#' + b.getAttribute('aria-controls')).hidden));
    }
    draw();
  }
  for (const b of all('#switch button')) b.addEventListener('click', () => {
    const hash = '#' + b.getAttribute('aria-controls');
    if (location.hash !== hash) location.hash = hash;
  });
  window.addEventListener('hashchange',view);

  for (const d of all('dialog')) {
    const close = document.createElement('button');
    close.className = 'dismiss';
    close.setAttribute('aria-label','닫기');
    close.dataset.label = 'Close';
    close.innerHTML = icon('close');
    close.onclick = () => d.close();
    d.prepend(close);
    d.addEventListener('click', e => {
      const r = d.getBoundingClientRect();
      if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
    });
  }
  for (const trigger of all('[data-modal]')) trigger.addEventListener('click', () => {
    $('dialog[open]')?.close();
    const d = $('#' + trigger.dataset.modal);
    d.showModal();
    d.scrollTop = 0;
    if (d.id === 'directory' && !matchMedia('(pointer:coarse)').matches) $('#query').focus();
  });

  const strings = [];
  for (const [attribute,property] of [['en','textContent'],['label','ariaLabel'],['placeholder','placeholder']]) {
    for (const el of all('[data-'+attribute+']')) strings.push([el,property,el[property],el.dataset[attribute]]);
  }
  function translate() {
    document.documentElement.lang = t('ko','en');
    document.title = 'Gestalt Design Skill · ' + t('여우비','Sunshower');
    for (const [el,property,ko,en] of strings) el[property] = t(ko,en);
    $('#language').textContent = t('EN','한국어');
    $('#language').lang = t('en','ko');
    for (const id of channels.keys()) sync(id);
    transport();
    directory.refresh();
  }
  $('#language').onclick = () => { english = !english; translate(); };

  for (const b of all('[data-copy]')) {
    let timer;
    b.addEventListener('click', async () => {
      const code = b.dataset.copy === 'code';
      const text = code ? $('.command code').textContent : directory.request();
      const dialog = b.closest('dialog');
      dialog.querySelector('.manual')?.remove();
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(text);
        b.textContent = t('복사됨','Copied');
        timer = setTimeout(() => b.textContent = code ? t('복사','Copy') : t('요청 복사','Copy request'),1400);
      } catch {
        const label = document.createElement('label');
        label.className = 'manual';
        label.textContent = t('아래 내용을 직접 복사해 주세요.','Select and copy the text below.');
        const field = document.createElement('textarea');
        field.value = text;
        field.readOnly = true;
        label.append(field);
        dialog.append(label);
        field.focus();
        field.select();
      }
    });
  }
  translate();
  view();
})();
