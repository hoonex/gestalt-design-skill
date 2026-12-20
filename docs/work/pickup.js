const orders = [
  { id:421, name:'이수민', time:'11:00', item:'다홍 튤립', kind:'tulip', customer:'Sumin Lee', product:'Red tulips' },
  { id:427, name:'이수민', time:'11:30', item:'노랑 데이지', kind:'daisy', customer:'Sumin Lee', product:'Yellow daisies' },
  { id:430, name:'김예린', time:'12:00', item:'분홍 장미', kind:'rose', customer:'Yerin Kim', product:'Pink roses' },
  { id:432, name:'박준호', time:'13:30', item:'보라 코스모스', kind:'cosmos', customer:'Junho Park', product:'Violet cosmos' },
  { id:436, name:'한유진', time:'14:00', item:'오렌지 거베라', kind:'gerbera', customer:'Yujin Han', product:'Orange gerberas' }
];
const $ = selector => document.querySelector(selector);
const search = $('#search');
const handoff = $('#handoff');
let selected = orders[0];

function populate(order) {
  const button = document.createElement('button');
  button.className = 'order';
  button.id = 'order-'+order.id;
  button.innerHTML = '<strong>#'+order.id+'</strong><span class="who">'+order.name+
    '</span><span class="what">'+order.item+'</span><time></time>'+
    '<svg class="tip" viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>';
  button.onclick = () => {
    selected = order;
    render();
    announce(t('선택','selected'));
  };
  $('#orders').append(button);
  return button;
}
const buttons = new Map(orders.map(order=>[order,populate(order)]));
function announce(verb) {
  $('#message').textContent = selected ? t(selected.id+'번 '+selected.name+' 님, '+selected.item, '#'+selected.id+', '+selected.customer+', '+selected.product)+' '+verb : t('검색 결과 없음','No matches');
}
function render() {
  for (const [order,button] of buttons) {
    button.setAttribute('aria-pressed',String(selected===order));
    button.dataset.done = String(!!order.done);
    button.querySelector('.who').textContent = t(order.name,order.customer);
    button.querySelector('.what').textContent = t(order.item,order.product);
    button.querySelector('time').textContent = order.done ? t('수령 완료','Collected') : order.time;
  }
  const count = orders.filter(order=>order.done).length;
  $('#total').textContent = t('대기 '+(orders.length-count)+'건 · 완료 '+count+'건',
    (orders.length-count)+' waiting · '+count+' collected');
  $('#empty').hidden = !!selected;
  $('#orders').hidden = !selected;
  $('.sheet').hidden = !selected;
  $('#select').hidden = !!selected;
  if (!selected) return;
  const { id, time, name, item, kind, done } = selected;
  $('#state').textContent = done ? t('수령 완료','Collected') : t('수령 대기','Waiting');
  $('#slip').classList.toggle('done',!!done);
  $('#ticket').textContent = '#'+id;
  $('#time').textContent = time;
  $('#item').textContent = t(item+' 꽃다발',selected.product);
  $('#recipient').textContent = t(name+' 님',selected.customer);
  $('#bouquet').innerHTML = flowers(kind);
  const icon = done ? 'M9 4 3 10l6 6M4 10h10a6 6 0 0 1 0 12h-3' : 'm3 12 6 6L21 6';
  handoff.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg>'+
    (done ? t('수령 되돌리기','Undo pickup') : t('수령 완료 처리','Mark as collected'));
  handoff.setAttribute('aria-label',t(id+'번 ','#'+id+' ')+handoff.textContent);
}
function filterOrders() {
  const normalize = text => text.toLowerCase().replace(/[\s#]/g,'');
  const query = normalize(search.value);
  const matches = orders.filter(order => {
    const match = [String(order.id),order.name,order.item,order.customer,order.product].some(field=>normalize(field).includes(query));
    buttons.get(order).hidden = !match;
    return match;
  });
  $('#reset').hidden = !search.value;
  if (!matches.includes(selected)) selected = matches[0];
  render();
  $('#orders').scrollTop = 0;
  if (selected) {
    const list = $('#orders'), button = buttons.get(selected);
    const bottom = button.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom;
    if (bottom > 0) list.scrollTop = bottom;
  }
  $('#message').textContent = t('검색 결과 '+matches.length+'건',matches.length+' matching orders');
}
search.oninput = filterOrders;
$('#reset').onclick = $('#all').onclick = () => {
  search.value = '';
  filterOrders();
  search.focus();
};
handoff.onclick = () => {
  selected.done = !selected.done;
  render();
  announce(selected.done ? t('수령 완료','collected') : t('수령 취소','pickup undone'));
};
localize(() => {
  document.title = t('모란 꽃집 · 오늘의 픽업','Moran Florist · Today’s pickups');
  $('.desk').setAttribute('aria-label',t('주문 찾기','Find an order'));
  $('#orders').setAttribute('aria-label',t('픽업 목록','Pickup list'));
  $('#slip').setAttribute('aria-label',t('선택한 주문','Selected order'));
  search.setAttribute('aria-label',t('주문 검색','Search orders'));
  search.placeholder = t('주문번호, 이름 또는 꽃 이름 검색','Order number, name or flower');
  render();
});
