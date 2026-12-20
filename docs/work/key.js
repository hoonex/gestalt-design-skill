const find = selector => document.querySelector(selector);
const shop = find('#shop'), room = find('#number'), print = find('#print');
const statusLine = find('#status');
const marks = [...document.querySelectorAll('#marks button')];
const inks = [...document.querySelectorAll('#inks button')];
const names = [['일출','Sunrise'],['소나무','Pines'],['꽃','Flower']];
let mark = 0, ink = 0;

function draw() {
  const ctx = print.getContext('2d');
  const color = inks[ink].style.getPropertyValue('--ink');
  ctx.clearRect(0,0,print.width,print.height);
  ctx.fillStyle = ctx.strokeStyle = color;
  ctx.save();
  ctx.translate(481,425);
  ctx.scale(1.46,1.46);
  for (const path of marks[mark].querySelectorAll('path')) {
    const shape = new Path2D(path.getAttribute('d'));
    if (path.hasAttribute('stroke')) {
      ctx.lineWidth = Number(path.getAttribute('stroke-width'));
      ctx.stroke(shape);
    } else ctx.fill(shape,path.getAttribute('fill-rule') || 'nonzero');
  }
  ctx.restore();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  function line(text, y, size, width, font) {
    ctx.font = size+'px '+font;
    const fit = Math.min(1,width/Math.max(1,ctx.measureText(text).width));
    ctx.font = Math.floor(size*fit)+'px '+font;
    ctx.fillText(text,569,y,width);
  }
  line(shop.value.trim(),647,93,399,'Shop,Korean,sans-serif');
  ctx.fillRect(392,727,354,4);
  line(room.value.trim(),875,203,360,'Serial,Shop,sans-serif');
  print.setAttribute('aria-label',[t('각인 시안','Proof'),shop.value,room.value,t(...names[mark]),inks[ink].innerText].join(' '));
}
function render() {
  document.title = t('대광열쇠 · 열쇠표 각인','Daegwang · Key tag engraving');
  statusLine.textContent = '';
  marks.forEach((button,i) => {
    button.setAttribute('aria-label',t(...names[i]));
    button.setAttribute('aria-pressed',i===mark);
  });
  inks.forEach((button,i) => button.setAttribute('aria-pressed',i===ink));
  draw();
}
for (const input of [shop,room]) input.oninput=render;
marks.forEach((button,i)=>button.onclick=()=>{ mark=i; render(); });
inks.forEach((button,i)=>button.onclick=()=>{ ink=i; render(); });
find('#reset').onclick=()=>{
  shop.value=shop.defaultValue;
  room.value=room.defaultValue;
  mark=ink=0;
  render();
};
const ready=Promise.all([document.fonts.load('90px Shop'),document.fonts.load('200px Serial')]);
localize(render);
ready.then(draw).catch(()=>{ statusLine.textContent=t('기본 글꼴로 표시 중입니다.','Using fallback type.'); });

find('#save').onclick=async()=>{
  await ready.catch(()=>{});
  draw();
  const out = document.createElement('canvas');
  out.width=print.width;
  out.height=print.height;
  const ctx=out.getContext('2d');
  // A local file cannot reliably export another file's pixels. Use a clean
  // production proof with the same cut line and the exact preview ink layer.
  ctx.fillStyle='#810800';
  ctx.fill(new Path2D('M458 265 Q489 176 570 176 Q651 176 682 265 L838 667 Q858 729 838 790 L681 1240 Q647 1334 570 1334 Q489 1334 458 1240 L302 790 Q281 730 302 667 Z M534 290a36 36 0 1 0 72 0a36 36 0 1 0-72 0'),'evenodd');
  ctx.drawImage(print,0,0);
  const link=document.createElement('a');
  link.download='daegwang-'+(room.value.replace(/[^\p{L}\p{N}-]/gu,'')||'tag')+'.png';
  link.href=out.toDataURL('image/png');
  link.click();
  statusLine.textContent=t('배경 사진을 뺀 PNG 도안입니다.','PNG proof without the background photo.');
};
