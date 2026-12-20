const find = s => document.querySelector(s);
const locale = document.documentElement;
const sheet = find('#sheet');
const content = find('#content');
const street = find('#street');
const stage = find('#stage');
const repository = 'https://github.com/hoonex/gestalt-design-skill';
const t = (ko,en) => locale.lang === 'ko' ? ko : en;
const cases = {
  street: [
    ['https://webdesignclip.com/f-kenchou-st/', '県庁通り商店街',
      '사진 테두리에 글과 메뉴를 둔 상점가 사이트입니다. 여기선 그 자리에 세 가게의 용도를 적고, 휴대폰에서는 간판마다 사진을 나눴습니다.',
      'This shopping street frames a central photograph with navigation and text. Here the captions sit below the street and each shop gets its own crop on phones.'],
    ['https://ui-patterns.com/patterns/Hotspot#screenshot-19269', 'Figma · Hotspot',
      '공유 메뉴에서 한 항목만 짚어 주는 방식입니다. 이 거리에서는 말풍선을 빼고 선택한 간판에만 불이 들어옵니다.',
      'Figma calls attention to one sharing option. Here the sign itself lights up on hover or focus, leaving the scene clear.']
  ],
  key: [
    ['https://ui-patterns.com/patterns/LivePreview#screenshot-19227', 'Slack · Live preview',
      '입력한 팀 이름이 옆 화면에 나타납니다. 여기선 문양과 글자가 열쇠표 안에 맞는지 입력하면서 확인합니다.',
      'Slack repeats a team name in the workspace preview. Here the lettering fits the tag as you type.'],
    ['https://webdesignclip.com/maisontakuya/', 'Maison Takuya',
      '가죽의 질감을 크게 보여주고 설명은 사진 밖에 뒀습니다. 열쇠표 위에도 실제로 새길 내용만 남겼습니다.',
      'The large leather detail keeps the description off the product. Only the engraving sits on the key tag.']
  ],
  match: [
    ['https://webdesignclip.com/dodasports-shigotozukan-2026/', 'doda · Pacific League',
      '폭이 좁고 큰 제목을 경기장 그림과 분리했습니다. 이 점수판은 가운데를 숫자에 내주고 선수를 양 끝으로 옮겼습니다.',
      'A tall condensed headline sits clear of the stadium illustration. The scoreboard gives that space to the digits, with players at the edges.'],
    ['https://ui-patterns.com/patterns/undo#screenshot-17078', 'Pinterest · Undo',
      '새 피드를 먼저 보여 주고 이전 상태로 돌아갈 수 있게 합니다. 탁구장에서는 득점을 먼저 기록하고, 한 번에 한 점씩 서브권까지 복구합니다.',
      'Pinterest lets people reverse a feed change after seeing it. Here undo restores the last point and the server, even at game point.']
  ],
  hem: [
    ['https://sp.webdesignclip.com/nkj202408_men/', 'niko and … Jeans',
      '데님 사진 가장자리의 점선으로 글자와 사진을 나눕니다. 수선 화면에서는 그 선을 원래 기장의 기준으로 삼았습니다.',
      'A dashed rule separates the type from the denim. Here it marks the original hem for comparison.'],
    ['https://coss.com/ui/docs/components/slider', 'coss ui · Slider',
      '조절하는 값과 이름을 한 줄에 보여줍니다. 바지 밑단을 위로 당기면 줄일 길이와 완성 길이가 함께 바뀝니다.',
      'The slider keeps the label and value together. Lift the actual hem here and both measurements update.']
  ]
};
const sourceNotes = id => cases[id].map(([href,label,ko,en]) =>
  '<p class="case"><a href="'+href+'" target="_blank" rel="noopener noreferrer">'+label+'</a>'+t(ko,en)+'</p>').join('');
const directory = repository+'/blob/main/skills/gestalt-design/references/reference-directory.md';
const projects = {
  key: {
    title:['대광열쇠','Daegwang Keys'],
    brief:['열쇠표에 뭘 새길지 손님이 직접 적고, 시안도 가져갈 수 있게 해 주세요.',
      'Let customers try out the lettering on a key tag and take the design home.'],
    decision:['맨 위의 문양과 두 줄의 글자를 나눴습니다. 이름이 길어지면 글자가 작아지고, 저장할 때는 사진을 뺀 각인 도안만 남습니다.',
      'The symbol, name and number each have their own space. Long names shrink to fit. The PNG contains the tag design without the photo.'],
    checks:['시안을 바꿔도 입력한 글자가 남고, 저장한 파일에 마지막 편집이 반영됩니다.',
      'Changing the ornament preserves both lines. The saved image includes the latest edit.']
  },
  match: {
    title:['청운탁구장','Cheongun Table Tennis'],
    brief:['탁구 치다가 점수 적으러 갈 때, 작은 버튼까지 겨냥하지 않아도 되면 좋겠어요.',
      'When I reach over to record a point between rallies, I don’t want to aim for a tiny button.'],
    decision:['자기 쪽 화면을 누르면 한 점이 올라갑니다. 이름 옆 공으로 서브 순서를 확인할 수 있습니다.',
      'Tap the player’s side to score. A ball next to the name marks the server.'],
    checks:['듀스에서 한 점씩 서브를 넘기고, 잘못 더한 마지막 점을 취소할 수 있습니다.',
      'At deuce the serve changes every point. Undo also reverses a winning point.']
  },
  hem: {
    title:['미진옷수선','Mijin Alterations'],
    brief:['청바지를 몇 센티 줄일지 정하기가 어려워요. 집에서 길이를 재고 수선집에 보여주고 싶어요.',
      'Help me decide how much to shorten my jeans and tell the tailor what I measured.'],
    decision:['원래 위치를 점선으로 남겨 두었습니다. 실제 밑단을 잡아 올리듯 선을 옮길 수 있습니다.',
      'A dashed line marks the old hem. Lift the new one to compare both positions.'],
    checks:['기장을 바꾸면 줄인 길이와 완성 길이가 함께 바뀌고 복사할 메모에도 반영됩니다.',
      'The preview, finished length and note for the tailor all change together.']
  }
};
// Keep earlier direct links usable without mixing those demos into the street.
const previous = { orbit:'Orbit', pulse:'Pulse 8', pickup:'Moran' };
let selected = '';
let frame;
function exampleURL(id=selected) {
  return 'work/'+id+'.html'+t('','?lang=en');
}
function notifyFrame() {
  frame?.contentWindow?.postMessage({gestaltLanguage:locale.lang},'*');
}
function localize() {
  for (const el of document.querySelectorAll('[data-ko]')) el.textContent = el.dataset[locale.lang];
  find('#lang').textContent = t('EN','한국어');
  find('#lang').lang = t('en','ko');
  find('#close').setAttribute('aria-label',t('닫기','Close'));
  street.setAttribute('aria-label',t('가게 선택','Choose a shop'));
  for (const link of street.querySelectorAll('a')) {
    const id = link.dataset.id;
    link.setAttribute('aria-label',t(...projects[id].title)+' · '+link.textContent.trim());
    link.href = exampleURL(id);
  }
  document.title=t('Gestalt — 코딩 에이전트를 위한 디자인 스킬','Gestalt — A design skill for coding agents');
  if (!selected) return;
  frame.title = projects[selected] ? t(...projects[selected].title) : previous[selected];
  document.title = frame.title+' · Gestalt';
  find('#open').href=exampleURL();
  notifyFrame();
}
function choose(id, focus=true) {
  if (!Object.hasOwn(projects,id) && !Object.hasOwn(previous,id)) id='';
  const last=selected;
  selected=id;
  if (sheet.open) sheet.close();
  document.body.classList.toggle('inside',!!id);
  street.hidden = !!id;
  stage.hidden = !id;
  find('#back').hidden = find('#open').hidden = !id;
  find('#brief').hidden = !Object.hasOwn(projects,id);
  stage.replaceChildren();
  frame = null;
  if (id) {
    frame=document.createElement('iframe');
    frame.id='project';
    frame.onload=notifyFrame;
    frame.src=exampleURL();
    stage.append(frame);
  }
  localize();
  if (id) {
    if (focus) find('#back').focus({preventScroll:true});
    window.scrollTo(0,0);
  } else if (last) {
    const shop=find('[data-id="'+last+'"]');
    shop?.focus({preventScroll:true});
    window.scrollTo(0,history.state?.top ?? 0);
  }
}
find('#lang').onclick = () => { locale.lang=t('en','ko'); localize() };
street.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.replaceState({top:scrollY},'');
  history.pushState({fromStreet:true},'','#'+link.dataset.id);
  choose(link.dataset.id);
});
function leave() {
  if (history.state?.fromStreet) history.back();
  else {
    history.replaceState(null,'',location.href.split('#')[0]);
    choose('');
  }
}
find('#back').onclick=leave;
window.addEventListener('hashchange',()=>choose(location.hash.slice(1)));
window.addEventListener('message', e=>{
  if (frame && e.source===frame.contentWindow && e.data?.gestaltBack && !sheet.open) leave();
});
window.addEventListener('keydown',e=>{
  if (e.key==='Escape' && selected && !sheet.open) leave();
});
function show(markup) {
  content.innerHTML=markup;
  sheet.showModal();
  sheet.scrollTop=0;
}
find('#references').onclick=()=>show(
  '<h2 id="title">'+t('UI 레퍼런스','UI references')+'</h2><p>'+
  t('새 화면을 만들 때 게슈탈트는 의뢰에 맞는 UI 사례를 찾아봅니다. 이 거리에서는 사진 속 가게가 메뉴라는 걸 어떻게 보여 줄지가 고민이었습니다.',
    'Gestalt looks for interfaces relevant to the brief. For this street the question was how to show that the shops themselves are the menu.')+
  '</p>'+sourceNotes('street')+'<p class="note">'+
  t('가게 안의 설계 노트에서는 각 도구에 참고한 화면을 볼 수 있어요.','Each shop’s design notes link to the screens that informed its controls.')+
  '</p><a href="'+directory+'">'+t('레퍼런스 60곳 보기','Browse all 60 sources')+'</a>');
find('#about').onclick=()=>show(
  '<h2 id="title">'+t('게슈탈트 사용법','Using Gestalt')+'</h2><p>'+
  t('웹사이트나 앱을 만들 때 코딩 에이전트가 쓰는 디자인 스킬입니다. 설치한 뒤 새 대화에서 이렇게 요청해 보세요.',
    'Gestalt helps a coding agent design a website or an app. Install it, then try a request like this in a new session.')+
  '</p><p class="quote sample">'+t('“$gestalt-design으로 동네 탁구장 점수판을 만들어 줘. 탁구대 건너편에서도 점수가 보여야 해.”',
    '“Use $gestalt-design to make a scoreboard for my table tennis club. I need to see the score from across the table.”')+
  '</p><p>'+t('필요한 기능과 꼭 지켜야 할 조건을 알려 주세요. 화면을 만들고 조건을 브라우저로 확인할 수 있습니다.',
    'Describe the job and what must hold true. The agent can build the interface and verify those conditions in a browser.')+
  '</p><p class="note">'+t('간판을 누르면 가게마다 다른 예제가 열립니다. ‘설계 노트’에서 처음 요청과 참고 화면, 검사 항목을 볼 수 있어요.',
    'Open a storefront to use its tool. Choose Design notes to see the brief, references and checks.')+
  '</p><a href="'+repository+t('/blob/main/i18n/ko/README.md','#install')+'">'+t('전체 안내서','Read the guide')+'</a>');
find('#brief').onclick=()=>{
  const info=projects[selected];
  show('<h2 id="title">'+frame.title+'</h2><p class="quote">“'+t(...info.brief)+'”</p><h3>'+t('화면 설계','Design')+
    '</h3><p>'+t(...info.decision)+'</p><h3>'+t('동작 확인','Interaction checks')+'</h3><p>'+t(...info.checks)+
    '</p><h3>'+t('참고한 화면','UI references')+'</h3>'+sourceNotes(selected)+'<a href="work/'+selected+'.json">'+t('검사 파일','Test spec')+'</a><a href="'+repository+'/blob/main/docs/work/'+selected+'.js">'+
    t('예제 코드','Source')+'</a><p class="note">'+t('시연을 위해 만든 가상의 가게입니다.','This is a fictional shop for a design demonstration.')+'</p>');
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
choose(location.hash.slice(1),false);
