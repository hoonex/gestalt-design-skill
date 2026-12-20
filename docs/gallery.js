const find = s => document.querySelector(s);
const locale = document.documentElement;
let frame = find('#project');
const sheet = find('#sheet');
const content = find('#content');
const choices = [...document.querySelectorAll('[data-id]')];
let selected = 'orbit';
const repository = 'https://github.com/hoonex/gestalt-design-skill';
const t = (ko,en) => locale.lang === 'ko' ? ko : en;
const briefs = {
  orbit: [
    ['키네틱 아트 전시 포스터를 만들어 줘. 손으로 작품을 돌릴 수 있고, 움직임을 멈춰도 날짜와 장소는 읽혀야 해.',
     'Make a kinetic exhibition poster. Let me turn the work by hand. Keep the dates and venue readable when it stops.'],
    ['동작 줄이기를 켜면 정지한 상태로 시작합니다.', 'Reduced motion starts still.'],
    ['기울기를 직접 바꿀 수 있습니다.', 'The tilt is adjustable by hand.'],
    ['관람 안내를 닫으면 버튼으로 초점이 돌아갑니다.', 'Closing visitor information restores focus.']
  ],
  pulse: [
    ['드럼을 처음 만지는 사람도 한 마디를 찍어 볼 수 있게 해 줘. 소리는 직접 재생을 눌렀을 때만 나야 해.',
     'Let a first-time musician sketch a beat. Wait until they press play before making any sound.'],
    ['악기별로 원하는 박자를 켜고 끌 수 있습니다.', 'Each instrument has independent steps.'],
    ['템포를 바꿔도 패턴이 유지됩니다.', 'Changing the tempo keeps the pattern.'],
    ['비운 패턴을 한 번에 복구합니다.', 'Clearing the pattern is reversible.']
  ],
  pickup: [
    ['꽃집에 같은 이름의 손님이 두 명 왔어. 주문번호로 구분해서 꽃을 건네고, 잘못 누르면 되돌릴 수 있게 해 줘.',
     'Two customers at a florist have the same name. Use order numbers to distinguish pickups. Let the clerk undo a mistake.'],
    ['동명이인의 번호와 상품을 함께 보여 줍니다.', 'Names, order numbers and items stay together.'],
    ['선택한 주문만 수령 처리됩니다.', 'Only the selected order is marked collected.'],
    ['되돌려도 검색어가 유지됩니다.', 'Undo keeps the search query.']
  ]
};
const decisions = {
  orbit: ['전시명과 일시를 고정하고, 손으로 돌리는 선 조각에만 움직임을 줬습니다.',
    'The title and dates stay in place. Only the wire sculpture moves as you turn it.'],
  pulse: ['같은 세로줄은 같은 순간에 소리가 납니다. 가로로는 한 악기의 리듬을 따라갈 수 있습니다.',
    'Each column sounds together. Follow a row to hear a single instrument’s rhythm.'],
  pickup: ['목록과 수령표에 같은 번호를 크게 적었습니다. 꽃다발 그림도 주문에 따라 바뀝니다.',
    'The list and the pickup slip repeat the number in large type. The illustration changes with the order.']
};
function exampleURL() {
  return 'work/'+selected+'.html'+t('','?lang=en');
}
function notifyFrame() {
  frame.contentWindow?.postMessage({gestaltLanguage:locale.lang},'*');
}
function localize() {
  for(const el of document.querySelectorAll('[data-ko]')) el.textContent = el.dataset[locale.lang];
  find('#lang').textContent = t('EN','한국어');
  find('#lang').lang = t('en','ko');
  find('#close').setAttribute('aria-label',t('닫기','Close'));
  find('.choices').setAttribute('aria-label', t('예제 선택','Choose an example'));
  document.title = t('Gestalt — 인터페이스 디자인 스킬','Gestalt — Interface design skill');
  frame.title = choices.find(b=>b.dataset.id===selected).textContent;
  find('#open').href = exampleURL();
  notifyFrame();
}
find('#lang').onclick = () => {locale.lang=t('en','ko');localize()};
function choose(id) {
  if (!choices.some(button=>button.dataset.id===id)) id='orbit';
  if (id===selected) return;
  selected=id;
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===selected)));
  // Unload the old audio context and avoid adding iframe-only history entries.
  const next=frame.cloneNode(false);
  next.src=exampleURL();
  next.onload=notifyFrame;
  frame.replaceWith(next);
  frame=next;
  localize();
}
choices.forEach(button=>button.onclick=()=>{
  choose(button.dataset.id);
  history.replaceState(null,'','#'+selected);
});
window.addEventListener('hashchange',()=>choose(location.hash.slice(1)));
function show(markup) {
  content.innerHTML=markup;
  sheet.showModal();
  sheet.scrollTop=0;
}
find('#brief').onclick=()=>{
  const [prompt,...checks]=briefs[selected];
  show('<h2 id="title">'+frame.title+'</h2><p class="quote">“'+t(...prompt)+'”</p><h3>'+t('이 화면에서 내린 결정','Design choice')+
    '</h3><p>'+t(...decisions[selected])+'</p><h3>'+t('브라우저에서 확인할 것','What to test')+'</h3><ul>'+
    checks.map(pair=>'<li>'+t(...pair)+'</li>').join('')+'</ul><a href="work/'+selected+'.json">'+t('검사 조건 보기','View test spec')+
    '</a><a href="'+repository+'/blob/main/docs/work/'+selected+'.js">'+t('예제 코드','Source')+'</a><p class="note">'+
    t('예제 속 장소와 주문은 시연용입니다.','The venue and orders in these examples are fictional.')+'</p>');
};
find('#install').onclick=()=>{
  show('<h2 id="title">'+t('Gestalt 설치','Install Gestalt')+'</h2><p>'+
    t('새 디자인은 화면의 목적에 맞춰 구상하고, 지켜야 할 조건은 브라우저로 확인합니다. 스킬과 검사기를 따로 쓸 수도 있습니다.',
      'Give the agent room to explore a design and verify your requirements in a browser. The skill and checker also work independently.')+
    '</p><select aria-label="'+t('설치 환경','Install for')+'"><option>Codex · PowerShell</option><option>Codex · macOS / Linux</option><option>Claude Code · macOS / Linux</option></select>'+
    '<pre tabindex="0" id="command"></pre><button class="ink" id="copy">'+t('명령어 복사','Copy commands')+'</button>'+
    '<p class="note" id="guide"></p><p class="note">'+t('Git이 필요합니다. 기존 설치를 업데이트하려면 로컬 변경 사항을 먼저 확인하세요.',
      'Requires Git. Review your local changes before updating an existing installation.')+
    '</p><a href="'+repository+t('/blob/main/i18n/ko/README.md','#install')+'">'+t('한국어 사용법','Guide')+'</a><a href="'+repository+'/tree/main/skills/gestalt-design">'+t('스킬 폴더','Skill folder')+'</a>');
  const select=find('#sheet select'), copy=find('#copy'), code=find('#command');
  const clone='git clone --depth 1 '+repository+'.git';
  select.onchange=()=>{
    const claude=select.selectedIndex===2;
    const folder=claude?'$HOME/.claude/skills':'${CODEX_HOME:-$HOME/.codex}/skills';
    code.textContent = select.selectedIndex===0 ? [
      '& {',
      '  $ErrorActionPreference = "Stop"',
      '  $dir = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { "$HOME/.codex" }',
      '  if (Test-Path -LiteralPath "$dir/skills/gestalt-design") { throw "Already installed" }',
      '  '+clone,
      '  if ($LASTEXITCODE) { throw "Clone failed" }',
      '  New-Item -ItemType Directory -Force "$dir/skills" | Out-Null',
      '  Copy-Item -Recurse gestalt-design-skill/skills/gestalt-design "$dir/skills/"',
      '}'
    ].join('\n') : [
      '(',
      '  set -e',
      '  dir="'+folder+'"',
      '  if test -e "$dir/gestalt-design" || test -L "$dir/gestalt-design"; then echo "Already installed" >&2; exit 1; fi',
      '  '+clone,
      '  mkdir -p "$dir"',
      '  cp -R gestalt-design-skill/skills/gestalt-design "$dir/"',
      ')'
    ].join('\n');
    find('#guide').textContent=t('빈 폴더에서 처음 설치할 때 사용하세요. 설치 후 새 세션에서 ','Run in a clean directory for the first install. In a new session, use ')+
      (claude?'/gestalt-design':'$gestalt-design')+t('을 불러 보세요.','.');
    copy.textContent=t('명령어 복사','Copy commands');
  };
  select.onchange();
  copy.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent=t('복사했어요','Copied');
    } catch {
      const range=document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      copy.textContent=t('선택된 명령어를 복사하세요','Copy the selected commands');
    }
  };
};
sheet.onclick=e=>{
  const r=sheet.getBoundingClientRect();
  if(e.target===sheet && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) sheet.close();
};
frame.onload = notifyFrame;
choose(location.hash.slice(1));
localize();
