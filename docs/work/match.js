const find = selector => document.querySelector(selector);
const sides = [find('#blue'),find('#red')];
const dialog = find('dialog');
let points = [0,0];
const historyStack = [];

function render() {
  document.title = t('청운탁구장','Cheongun Table Tennis');
  const [a,b] = points;
  const won = Math.max(a,b)>=11 && Math.abs(a-b)>=2;
  find('.court').classList.toggle('extended',Math.max(a,b)>=100);
  const deuce = Math.min(a,b)>=10;
  const server = (deuce ? a+b : Math.floor((a+b)/2))%2;
  const names = [t('청팀','Blue'),t('홍팀','Red')];
  for (const [i,button] of sides.entries()) {
    button.querySelector('strong').textContent=points[i];
    button.classList.toggle('serving',!won && server===i);
    button.setAttribute('aria-disabled',won);
    button.setAttribute('aria-label',names[i]+' '+points[i]+
      (won ? '' : (server===i?t(' 서브',' serving'):'')+t(' · 한 점 추가',' · add point')));
  }
  const leader = names[a>b ? 0 : 1];
  find('#state').textContent = won ? leader+t(' 승리',' wins') :
    deuce && a===b ? t('듀스','Deuce') :
    Math.max(a,b)>=10 ? leader+t(' 게임 포인트',' game point') :
    t('득점한 쪽을 누르세요','Tap a side to score');
  find('#undo').disabled=!historyStack.length;
}
function score(i) {
  if (sides[i].getAttribute('aria-disabled')==='true') return;
  historyStack.push(i);
  points[i]++;
  render();
}
sides.forEach((button,i)=>button.onclick=()=>score(i));
find('#undo').onclick=()=>{
  if (!historyStack.length) return;
  const i=historyStack.pop();
  points[i]--;
  render();
  if (!historyStack.length) sides[i].focus({preventScroll:true});
};
find('#restart').onclick=()=>{
  if (!historyStack.length) return sides[0].focus();
  dialog.returnValue='';
  dialog.showModal();
};
dialog.onclose=()=>{
  if (dialog.returnValue!=='yes') return;
  points=[0,0];
  historyStack.length=0;
  render();
  sides[0].focus({preventScroll:true});
};
localize(render);
