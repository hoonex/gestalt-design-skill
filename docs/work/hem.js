const find = selector => document.querySelector(selector);
const lift = find('#lift'), lengthField = find('#length'), scale = find('#scale');
const note = find('#note'), message = find('#message');
const max = Number(lift.max);
for (let i=0; i<=max; i++) {
  const tick=document.createElement('span');
  tick.style.setProperty('--y',i*100/max+'%');
  tick.textContent=i;
  scale.append(tick);
}
function render() {
  document.title=t('미진옷수선','Mijin Alterations');
  const cm=lift.valueAsNumber;
  const valid=lengthField.validity.valid;
  const finished=valid ? (lengthField.valueAsNumber-cm).toFixed(1) : '—';
  find('figure').style.setProperty('--raise',cm*48/max+'%');
  lift.setAttribute('aria-label',t('줄일 길이','Shorten by'));
  lift.setAttribute('aria-valuetext',cm+' cm');
  find('#less').setAttribute('aria-label',t('0.5cm 덜 줄이기','Shorten by 0.5 cm less'));
  find('#more').setAttribute('aria-label',t('0.5cm 더 줄이기','Shorten by 0.5 cm more'));
  find('#less').disabled=cm===0;
  find('#more').disabled=cm===max;
  find('#by').textContent=cm.toFixed(1)+' cm';
  find('#delta').textContent=(cm>0?'−':'')+cm+' cm';
  find('#result').textContent=finished+' cm';
  find('#error').hidden=valid;
  lengthField.setAttribute('aria-invalid',!valid);
  find('#copy').disabled=!valid;
  note.value=valid?t(
    '청바지 총장 '+lengthField.value+'cm에서 '+cm+'cm 줄여서 '+finished+'cm로 맞춰 주세요.',
    'Jeans length: '+lengthField.value+' cm. Shorten by '+cm+' cm to '+finished+' cm.'
  ):'';
  note.setAttribute('aria-label',t('수선 메모','Note for tailor'));
  message.textContent='';
  note.hidden=true;
}
lift.oninput=lengthField.oninput=render;
find('#more').onclick=()=>{ lift.stepUp(); render(); };
find('#less').onclick=()=>{ lift.stepDown(); render(); };

// Keep the pointer on the seam across screen sizes, independent of native thumb size.
function measure(event) {
  const {bottom,height}=scale.getBoundingClientRect();
  lift.value=String(Math.round((bottom-event.clientY)/height*max*2)/2);
  render();
}
lift.onpointerdown=event=>{
  if (!event.isPrimary || event.button!==0) return;
  event.preventDefault();
  lift.focus({preventScroll:true});
  lift.setPointerCapture(event.pointerId);
  measure(event);
};
lift.onpointermove=event=>{
  if (event.isPrimary && lift.hasPointerCapture(event.pointerId)) measure(event);
};
find('#copy').onclick=async()=>{
  const value=note.value;
  try {
    await navigator.clipboard.writeText(value);
    if (value===note.value) message.textContent=t('수선 메모를 복사했어요.','Note copied.');
  } catch {
    if (value!==note.value) return;
    note.hidden=false;
    note.focus();
    note.select();
    message.textContent=t('선택한 메모를 복사하세요.','Copy the selected note.');
  }
};
localize(render);
