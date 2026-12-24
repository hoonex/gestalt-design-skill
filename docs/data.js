'use strict';

window.GESTALT_DATA = {
  installCmd: 'npx skills add hoonex/gestalt-design-skill --skill gestalt-design',
  repoUrl: 'https://github.com/hoonex/gestalt-design-skill',
  systems: [
    {
      id: 'apple',
      index: '01',
      name: 'Apple HIG',
      fullName: 'Apple Human Interface Guidelines',
      vendor: 'Apple',
      baseUnit: '8pt / Safe Area',
      gridLabel: 'Size Classes (Compact / Regular)',
      taglineKo: '시각적 계층, 정렬과 들여쓰기, 점진적 공개의 교과서',
      taglineEn: 'Visual hierarchy, alignment & indentation, progressive disclosure',
      bestForKo: '소비자 앱 · 콘텐츠/미디어 · 브랜드 사이트 · 네이티브급 완성도',
      bestForEn: 'Consumer apps · Editorial & media · Brand sites · Native-grade craft',
      summaryKo: '디바이스 모델이 아니라 사용 가능한 공간(Compact/Regular)으로 레이아웃을 결정합니다. 읽기 순서(상단·시작점)에 가장 중요한 요소를 배치하고, 정렬로 동급 관계를, 들여쓰기로 하위 종속을 드러냅니다.',
      summaryEn: 'Determine layouts by available space (Compact vs. Regular size classes), not device model. Place primary content at the top-leading edge, use alignment for peer items, and indentation for hierarchy.',
      links: [
        { labelKo: '공식 Layout 문서', labelEn: 'Official Layout Docs', url: 'https://developer.apple.com/design/human-interface-guidelines/layout' },
        { labelKo: 'AI용 공식 Markdown', labelEn: 'Official Markdown (.md)', url: 'https://developer.apple.com/design/human-interface-guidelines/layout.md' }
      ],
      breakpoints: [
        {
          id: 'compact',
          label: 'Compact W',
          width: '< 672pt',
          cols: 4,
          gutter: '16pt',
          margin: '16pt',
          structureKo: '단일 컬럼 · 하단 탭 바 · 안전 영역(Safe Area) 준수 · 점진적 공개',
          structureEn: 'Single column · Bottom tab bar · Safe area insets · Progressive disclosure',
          mode: 'apple-compact'
        },
        {
          id: 'regular-split',
          label: 'Regular W (Split)',
          width: '768–1024pt',
          cols: 8,
          gutter: '20pt',
          margin: '24pt',
          structureKo: '탭 바 → 좌측 사이드바 전환 · 콘텐츠 위로 떠 있는 컨트롤 크롬',
          structureEn: 'Tab bar → Leading sidebar · Floating controls elevated over content',
          mode: 'apple-split'
        },
        {
          id: 'regular-wide',
          label: 'Regular W (Desktop)',
          width: '1280pt+',
          cols: 12,
          gutter: '24pt',
          margin: '32pt',
          structureKo: '사이드바 + 메인 콘텐츠 + 선택적 인스펙터 · 하단 엣지 핵심 컨트롤 회피',
          structureEn: 'Sidebar + primary canvas + optional inspector · Keep critical actions off bottom window edge',
          mode: 'apple-desktop'
        }
      ],
      scale: [
        { token: 'tight-indent', px: 4, rem: '4pt', band: 'micro', noteKo: '인라인 아이콘 · 미세 보정', noteEn: 'Inline icon · optical tweak' },
        { token: 'item-gap', px: 8, rem: '8pt', band: 'micro', noteKo: '관련 라벨·보조 텍스트 간격', noteEn: 'Related label & subtext gap' },
        { token: 'row-inset', px: 16, rem: '16pt', band: 'component', noteKo: '기본 표준 마진 · 리스트 인셋', noteEn: 'Standard margin · list inset' },
        { token: 'group-indent', px: 20, rem: '20pt', band: 'component', noteKo: '계층 들여쓰기 · 섹션 여백', noteEn: 'Subordinate indent · group pad' },
        { token: 'section-gap', px: 32, rem: '32pt', band: 'layout', noteKo: '독립 기능 구역 분리', noteEn: 'Distinct functional region break' },
        { token: 'hero-frame', px: 48, rem: '48pt', band: 'layout', noteKo: '상단 핵심 포컬 프레임', noteEn: 'Primary top-leading focus frame' },
        { token: 'safe-tv', px: 60, rem: '60–80pt', band: 'layout', noteKo: '대화면 안전 영역 여백', noteEn: 'Large-screen safe-area margin' }
      ],
      dosKo: [
        '가장 중요한 정보와 핵심 액션을 상단 시작점(Top-Leading)에 배치한다.',
        '동급 항목은 같은 축에 정렬하고, 하위 항목은 의도적으로 들여써 계층을 드러낸다.',
        '부가 옵션은 메뉴·아코디언·중첩 뷰로 점진적 공개(Progressive Disclosure)한다.',
        '텍스트 크기가 커져도(Dynamic Type) 가로 행이 세로로 쌓이며 잘리지 않게 설계한다.'
      ],
      dosEn: [
        'Place the most important content and primary action near the top-leading edge.',
        'Align peer items cleanly and indent subordinate items to make hierarchy obvious.',
        'Use progressive disclosure (menus, disclosures, nested views) to keep initial surfaces calm.',
        'Allow horizontal rows to stack vertically and grow in height when text scales up.'
      ],
      dontsKo: [
        '화면 크기 변화에 따라 앱의 핵심 기능을 삭제하거나 숨기지 않는다.',
        '데스크톱 창 하단 모서리에 핵심 컨트롤을 고정하지 않는다(화면 아래로 밀릴 수 있음).',
        '모든 선택지를 첫 화면에 한꺼번에 쏟아내 인지 과부하를 만들지 않는다.'
      ],
      dontsEn: [
        'Do not drop functionality when size classes shrink — only adjust what is visible at once.',
        'Avoid pinning critical controls to the bottom edge of resizable desktop windows.',
        'Never dump every option and control onto the initial surface at once.'
      ],
      promptRules: [
        'Base architecture on Apple HIG Layout: top-leading reading order, strict edge alignment for peer items, purposeful indentation for subordinate elements.',
        'Adapt by available space (Compact vs. Regular size classes), switching compact bottom navigation to a leading sidebar on wide viewports without dropping capability.',
        'Apply progressive disclosure for secondary options; visually differentiate controls from content; respect safe areas and allow text scaling without clipping.'
      ]
    },
    {
      id: 'm3',
      index: '02',
      name: 'Material 3',
      fullName: 'Google Material Design 3',
      vendor: 'Google',
      baseUnit: '4 / 8dp',
      gridLabel: '5 Breakpoints · 1–3 Panes',
      taglineKo: '전 플랫폼 반응형 브레이크포인트와 3대 표준 멀티페인 레이아웃',
      taglineEn: 'Cross-platform adaptive breakpoints & 3 canonical multi-pane layouts',
      bestForKo: '모바일+태블릿+웹 반응형 앱 · 메일/채팅/노트 · 피드 & 목록-상세',
      bestForEn: 'Cross-platform responsive apps · Inbox/Notes · Feed & List-Detail UIs',
      summaryKo: '5단계 브레이크포인트(Compact → Extra-large)마다 단순히 가로폭만 늘리지 않고 Reveal · Divide · Resize · Reposition · Swap 5가지 전략으로 1~3개의 독립 페인을 재배치합니다.',
      summaryEn: 'Across 5 breakpoints (Compact to Extra-large), adapt layouts via Reveal, Divide, Resize, Reposition, and Swap — scaling from 1 pane to 2–3 panes rather than merely stretching content.',
      links: [
        { labelKo: '공식 Layout 개요', labelEn: 'Layout Overview', url: 'https://m3.material.io/foundations/layout' },
        { labelKo: 'Breakpoints', labelEn: 'Breakpoints', url: 'https://m3.material.io/foundations/layout/breakpoints' },
        { labelKo: 'Canonical Layouts', labelEn: 'Canonical Layouts', url: 'https://m3.material.io/foundations/layout/canonical-examples' }
      ],
      breakpoints: [
        {
          id: 'compact',
          label: 'Compact',
          width: '< 600dp',
          cols: 4,
          gutter: '16dp',
          margin: '16dp',
          structureKo: '1 Pane · 하단 내비게이션 바 · 바텀 시트 액션 · 단일 집중 흐름',
          structureEn: '1 Pane · Bottom navigation bar · Bottom sheet actions · Single-focus flow',
          mode: 'm3-compact'
        },
        {
          id: 'medium',
          label: 'Medium',
          width: '600–839dp',
          cols: 8,
          gutter: '24dp',
          margin: '24dp',
          structureKo: '1 Pane(권장) 또는 저밀도 2 Pane · 좌측 내비 레일 · 메뉴 전환',
          structureEn: '1 Pane (rec) or 2 low-density panes · Navigation rail · Menu actions',
          mode: 'm3-medium'
        },
        {
          id: 'expanded',
          label: 'Expanded',
          width: '840–1199dp',
          cols: 12,
          gutter: '24dp',
          margin: '24dp',
          structureKo: '2 Pane 권장 (List-Detail 또는 2/3 메인 + 1/3 Supporting Pane)',
          structureEn: '2 Panes recommended (List-Detail or 2/3 Primary + 1/3 Supporting Pane)',
          mode: 'm3-expanded'
        },
        {
          id: 'large',
          label: 'Large',
          width: '1200–1599dp',
          cols: 12,
          gutter: '24dp',
          margin: '24dp',
          structureKo: '확장된 상시 내비 레일 + 2 Pane 여유 배치',
          structureEn: 'Expanded persistent navigation rail + 2 generous panes',
          mode: 'm3-large'
        },
        {
          id: 'xl',
          label: 'Extra-large',
          width: '1600dp+',
          cols: 12,
          gutter: '24dp',
          margin: '24dp',
          structureKo: '1–3 Pane 권장 (목록 + 본문 + 보조 컨텍스트 패널 동시 표시)',
          structureEn: '1–3 Panes recommended (List + Primary detail + Supporting context pane)',
          mode: 'm3-xl'
        }
      ],
      scale: [
        { token: 'density-step', px: 4, rem: '4dp', band: 'micro', noteKo: '밀도 단계(-1~-3) 패딩 증감 단위', noteEn: 'Component density step (-4dp)' },
        { token: 'space-100', px: 8, rem: '8dp', band: 'micro', noteKo: '기본 단위 · 암묵적 근접 그룹핑', noteEn: 'Base unit · implicit proximity' },
        { token: 'pane-gap', px: 16, rem: '16dp', band: 'component', noteKo: 'Compact 마진 · 카드 내부 패딩', noteEn: 'Compact margin · card padding' },
        { token: 'spacer-24', px: 24, rem: '24dp', band: 'component', noteKo: 'Medium+ 페인 간 스페이서·마진', noteEn: 'Medium+ pane spacer & margin' },
        { token: 'section-32', px: 32, rem: '32dp', band: 'layout', noteKo: '섹션 간 시각적 리듬 분리', noteEn: 'Section rhythm separation' },
        { token: 'target-min', px: 48, rem: '48dp', band: 'layout', noteKo: '기본 최소 터치·클릭 타깃 크기', noteEn: 'Minimum default touch target' }
      ],
      dosKo: [
        'Feed · List-Detail · Supporting Pane(2/3+1/3) 3대 표준 레이아웃에서 출발한다.',
        '선·그림자(명시적 그룹핑)보다 근접성과 여백(암묵적 그룹핑)을 우선 적용한다.',
        '목록 썸네일·아바타·아이콘은 동일 크기와 정렬 축을 유지한다(유사성 법칙).',
        '기본 인터랙션 타깃은 최소 48×48px을 확보하고, 밀도를 높여도 글자 크기는 줄이지 않는다.'
      ],
      dosEn: [
        'Start from one of the 3 canonical layouts: Feed, List-detail, or Supporting pane (2/3 + 1/3).',
        'Favor implicit grouping (proximity + open space) before explicit borders or shadows.',
        'Keep sibling thumbnails, avatars, and icons identically sized and aligned (Similarity).',
        'Guarantee ≥ 48×48px default targets; increase density via -4dp padding steps without shrinking text.'
      ],
      dontsKo: [
        '화면이 넓어졌을 때 모바일 1단 레이아웃만 길게 늘리지 않는다.',
        'Medium(600–839dp) 화면에 고밀도 2페인을 억지로 우겨 넣지 않는다.',
        '메뉴 선택처럼 집중이 필요한 UI에 고밀도 축소를 적용하지 않는다.'
      ],
      dontsEn: [
        'Never simply stretch a single mobile pane across wide desktop screens.',
        'Do not cram two high-density panes into a Medium (600–839dp) viewport.',
        'Do not force negative density scaling on focused selection menus or targets < 48px.'
      ],
      promptRules: [
        'Use Google Material Design 3 adaptive breakpoints: Compact (<600px, 1 pane + bottom nav), Medium (600–839px, nav rail), Expanded (840–1199px, 2 panes), Large (1200–1599px), Extra-large (1600px+, up to 3 panes).',
        'Choose a canonical layout (Feed, List-detail, or Supporting pane ~2/3 + 1/3) and adapt via Reveal/Divide/Reposition across breakpoints.',
        'Prefer implicit grouping (proximity & whitespace) over explicit borders; keep default interactive targets ≥ 48×48px and never shrink typography when tightening density.'
      ]
    },
    {
      id: 'fluent',
      index: '03',
      name: 'Fluent 2',
      fullName: 'Microsoft Fluent 2 Design System',
      vendor: 'Microsoft',
      baseUnit: '4px Global Ramp',
      gridLabel: '12 Columns (Fixed / Stretch / Hybrid)',
      taglineKo: '4px 기준 글로벌 간격 램프와 빈 공간으로 만드는 시선 위계',
      taglineEn: '4px global spacing ramp & creating visual hierarchy with empty space',
      bestForKo: '생산성 웹앱 · 오피스/문서/메신저 워크스페이스 · 크로스플랫폼 SaaS',
      bestForEn: 'Productivity apps · Docs/Chat workspaces · Cross-platform SaaS',
      summaryKo: '4px 배수 글로벌 스페이싱 램프(sizeNone~size560)로 모든 요소의 경계 상자 간격을 통제합니다. 선이나 박스 대신 빈 공간의 크기로 중요도와 그룹 관계를 직관적으로 전달합니다.',
      summaryEn: 'A strict 4px global ramp (sizeNone to size560) measured from bounding boxes. Empty space — not divider lines — defines grouping and elevates focal hierarchy.',
      links: [
        { labelKo: '공식 Layout 문서', labelEn: 'Official Layout Docs', url: 'https://fluent2.microsoft.design/layout' }
      ],
      breakpoints: [
        {
          id: 'mobile',
          label: 'Narrow (320–599px)',
          width: '320px+ / 400% zoom',
          cols: 4,
          gutter: '12px',
          margin: '16px',
          structureKo: '4컬럼 단일 스택 · 44×44px(Web/iOS) / 48×48px(Android) 터치 타깃 · 320px 가로 오버플로 0',
          structureEn: '4-col stack · 44×44px (Web/iOS) / 48×48px (Android) targets · 0 overflow at 320px',
          mode: 'fluent-mobile'
        },
        {
          id: 'tablet',
          label: 'Medium (600–1023px)',
          width: '600–1023px',
          cols: 8,
          gutter: '16px',
          margin: '24px',
          structureKo: '8컬럼 하이브리드 · 패턴 간격 16–24px · 좌측 축소 내비 + 주 작업 영역',
          structureEn: '8-col hybrid · 16–24px pattern rhythm · Compact nav + main region',
          mode: 'fluent-tablet'
        },
        {
          id: 'desktop',
          label: 'Wide (1024px+)',
          width: '1024–1440px+',
          cols: 12,
          gutter: '20–24px',
          margin: '32px',
          structureKo: '12컬럼 합성 그리드 · 가장 중요한 콘텐츠가 가장 큰 Region 차지',
          structureEn: '12-col composite grid · Primary content claims the largest grid region',
          mode: 'fluent-desktop'
        }
      ],
      scale: [
        { token: 'size20', px: 2, rem: '0.125rem', band: 'micro', noteKo: '아이콘 광학 보정 전용 (4px 정렬)', noteEn: 'Icon optical padding only' },
        { token: 'size40', px: 4, rem: '0.25rem', band: 'micro', noteKo: '기본 단위(Base) · 초밀착 요소', noteEn: 'Base unit · tight micro gap' },
        { token: 'size60', px: 6, rem: '0.375rem', band: 'micro', noteKo: '아이콘 광학 보정 전용', noteEn: 'Icon optical alignment only' },
        { token: 'size80', px: 8, rem: '0.5rem', band: 'micro', noteKo: '컨트롤 내부 · 아이콘-라벨', noteEn: 'Inside controls · icon-label' },
        { token: 'size100', px: 10, rem: '0.625rem', band: 'micro', noteKo: '아이콘 광학 보정 전용', noteEn: 'Icon optical alignment only' },
        { token: 'size120', px: 12, rem: '0.75rem', band: 'component', noteKo: '컴팩트 패턴·리스트 행 간격', noteEn: 'Compact pattern & list gap' },
        { token: 'size160', px: 16, rem: '1rem', band: 'component', noteKo: '표준 컴포넌트 패딩 · 카드 내부', noteEn: 'Standard component padding' },
        { token: 'size200', px: 20, rem: '1.25rem', band: 'component', noteKo: '중간 그룹 간격', noteEn: 'Medium group spacing' },
        { token: 'size240', px: 24, rem: '1.5rem', band: 'component', noteKo: '반복 패턴 · 카드 간 거터', noteEn: 'Pattern & card separation' },
        { token: 'size320', px: 32, rem: '2rem', band: 'layout', noteKo: '레이아웃 구역 분리', noteEn: 'Layout section separation' },
        { token: 'size400', px: 40, rem: '2.5rem', band: 'layout', noteKo: '주요 블록 간 시선 휴식', noteEn: 'Major block visual breathing' },
        { token: 'size480', px: 48, rem: '3rem', band: 'layout', noteKo: '높은 중요도 요소 포컬 프레이밍', noteEn: 'High-priority focal framing' },
        { token: 'size560', px: 56, rem: '3.5rem', band: 'layout', noteKo: '최대 글로벌 램프 스텝', noteEn: 'Maximum global ramp step' }
      ],
      dosKo: [
        '컴포넌트 → 패턴 → 레이아웃 → 반응형 4단계로 간격의 역할을 구분한다.',
        '구분선(divider)을 긋기 전에 간격 차이만으로 논리적 섹션을 분리한다.',
        '중요도가 높은 UI 요소 주변에 더 넓은 여백을 주어 시선을 집중시킨다.',
        '텍스트 좌측 정렬과 아이콘 중앙 정렬처럼 시각적 리듬을 위해 스페이서를 유연하게 조율한다.'
      ],
      dosEn: [
        'Separate spacing roles across 4 tiers: Component → Pattern → Layout → Responsive.',
        'Use spacing differences to denote sections without adding unnecessary divider lines.',
        'Surround high-priority elements with more whitespace so they command focus.',
        'Apply optical judgment (left-align text, center-align icons) rather than blindly forcing identical spacers.'
      ],
      dontsKo: [
        '아이콘 보정용(2/6/10px) 값을 일반 레이아웃 간격에 남발하지 않는다.',
        '중요한 개별 액션을 빽빽하게 붙여 그룹 속에 묻히게 만들지 않는다.',
        '400% 확대나 320px 화면에서 가로 스크롤이 터지게 방치하지 않는다.'
      ],
      dontsEn: [
        'Do not use icon-alignment offsets (2, 6, 10px) for arbitrary macro layout gaps.',
        'Do not pack focal controls tightly together where users overlook individual actions.',
        'Never break layout reflow at 320px width or 400% browser zoom.'
      ],
      promptRules: [
        'Use Microsoft Fluent 2 4px global spacing ramp (0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52, 56px; reserve 2/6/10px strictly for icon alignment).',
        'Build a 12-column grid with base-unit gutters and allocate the largest regions to the most important content; use empty space instead of divider lines to express hierarchy.',
        'Ensure ≥ 44×44px interactive targets on Web/iOS (48×48px Android) and zero horizontal overflow down to 320px / 400% zoom.'
      ]
    },
    {
      id: 'carbon',
      index: '04',
      name: 'IBM Carbon',
      fullName: 'IBM Carbon Design System',
      vendor: 'IBM',
      baseUnit: '2px Scale · 8px Mini Unit',
      gridLabel: '2x Grid (4 → 8 → 16 Columns)',
      taglineKo: '2px부터 160px까지 정밀한 엔터프라이즈 간격과 16컬럼 2x 그리드',
      taglineEn: '2px–160px enterprise precision scale & 16-column 2x Grid',
      bestForKo: '엔터프라이즈 SaaS · 클라우드 콘솔 · 데이터 분석 · 고밀도 개발자 도구',
      bestForEn: 'Enterprise SaaS · Cloud consoles · Analytics · Dense developer tools',
      summaryKo: '8px 미니 유닛을 2로 나누고 곱하는 2x Grid(4→8→16컬럼)와 2px부터 시작하는 13단계 토큰($spacing-01~13)으로 방대한 데이터 화면에 칼 같은 질서를 부여합니다.',
      summaryEn: 'Built on an 8px mini-unit doubled or halved across a 16-column 2x Grid, paired with a 13-step spacing scale ($spacing-01 at 2px through $spacing-13 at 160px) for razor-sharp enterprise UIs.',
      links: [
        { labelKo: '공식 Spacing 문서', labelEn: 'Spacing Overview', url: 'https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview' },
        { labelKo: '공식 2x Grid 문서', labelEn: '2x Grid Overview', url: 'https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview' }
      ],
      breakpoints: [
        {
          id: 'sm',
          label: 'Small (sm)',
          width: '320px / 20rem',
          cols: 4,
          gutter: '32px / 0',
          margin: '0px',
          structureKo: '4컬럼 (25% / 80px) · 박스 패딩 16px · 타이포그래피는 패딩 안쪽 경계에 밀착',
          structureEn: '4 cols (25% / 80px) · 16px box padding · Type placed flush against padding',
          mode: 'carbon-sm'
        },
        {
          id: 'md',
          label: 'Medium (md)',
          width: '672px / 42rem',
          cols: 8,
          gutter: '32px',
          margin: '16px',
          structureKo: '8컬럼 (12.5% / 80px) · 16px 외곽 마진 · 2분할 엔터프라이즈 패널',
          structureEn: '8 cols (12.5% / 80px) · 16px margin · Split enterprise panels',
          mode: 'carbon-md'
        },
        {
          id: 'lg',
          label: 'Large (lg)',
          width: '1056px / 66rem',
          cols: 16,
          gutter: '32px',
          margin: '16px',
          structureKo: '16컬럼 (6.25% / 64px) · 사이드 내비 + 비대칭 16분할 콘솔 레이아웃',
          structureEn: '16 cols (6.25% / 64px) · Side rail + asymmetric 16-col console grid',
          mode: 'carbon-lg'
        },
        {
          id: 'xlg',
          label: 'X-Large (xlg)',
          width: '1312px / 82rem',
          cols: 16,
          gutter: '32px',
          margin: '16px',
          structureKo: '16컬럼 (80px 기준) · 밀도 높은 데이터 구역 + 페이지 여백 균형',
          structureEn: '16 cols (80px ref) · Dense data panels balanced with macro whitespace',
          mode: 'carbon-xlg'
        },
        {
          id: 'max',
          label: 'Max',
          width: '1584px / 99rem',
          cols: 16,
          gutter: '32px',
          margin: '24px',
          structureKo: '16컬럼 (96px 기준) · 24px 외곽 마진 · 최대 작업폭 고정',
          structureEn: '16 cols (96px ref) · 24px outer margin · Maximum desktop frame',
          mode: 'carbon-max'
        }
      ],
      scale: [
        { token: '$spacing-01', px: 2, rem: '0.125rem', band: 'micro', noteKo: '초정밀 엔터프라이즈 미세 간격', noteEn: 'Micro enterprise detail gap' },
        { token: '$spacing-02', px: 4, rem: '0.25rem', band: 'micro', noteKo: '0.5 미니유닛 · 배지·태그 내부', noteEn: '0.5 mini-unit · tags & badges' },
        { token: '$spacing-03', px: 8, rem: '0.5rem', band: 'micro', noteKo: '1 미니유닛 · 라벨-컨트롤 결합', noteEn: '1 mini-unit · label-control' },
        { token: '$spacing-04', px: 12, rem: '0.75rem', band: 'component', noteKo: '1.5 미니유닛 · 컴팩트 리스트', noteEn: '1.5 mini-units · compact list' },
        { token: '$spacing-05', px: 16, rem: '1rem', band: 'component', noteKo: '2 미니유닛 · 표준 박스 패딩', noteEn: '2 mini-units · standard box pad' },
        { token: '$spacing-06', px: 24, rem: '1.5rem', band: 'component', noteKo: '3 미니유닛 · Max 마진·패널 간격', noteEn: '3 mini-units · panel rhythm' },
        { token: '$spacing-07', px: 32, rem: '2rem', band: 'layout', noteKo: '4 미니유닛 · 표준 2x 그리드 거터', noteEn: '4 mini-units · standard gutter' },
        { token: '$spacing-08', px: 40, rem: '2.5rem', band: 'layout', noteKo: '5 미니유닛 · 하위 섹션 분리', noteEn: '5 mini-units · sub-section break' },
        { token: '$spacing-09', px: 48, rem: '3rem', band: 'layout', noteKo: '6 미니유닛 · 상위 헤더 여백', noteEn: '6 mini-units · top header space' },
        { token: '$spacing-10', px: 64, rem: '4rem', band: 'layout', noteKo: '8 미니유닛 · 대형 섹션 구분', noteEn: '8 mini-units · major section gap' },
        { token: '$spacing-11', px: 80, rem: '5rem', band: 'layout', noteKo: '10 미니유닛 · 페이지 리듬', noteEn: '10 mini-units · page rhythm' },
        { token: '$spacing-12', px: 96, rem: '6rem', band: 'layout', noteKo: '12 미니유닛 · 대형 헤더/히어로', noteEn: '12 mini-units · display framing' },
        { token: '$spacing-13', px: 160, rem: '10rem', band: 'layout', noteKo: '20 미니유닛 · 최상위 구조 여백', noteEn: '20 mini-units · macro canvas gap' }
      ],
      dosKo: [
        '텍스트는 항상 16px 박스 패딩의 안쪽 경계에 정확히 맞춰 배치한다(패딩 위에 걸치지 않음).',
        '항목당 더 많은 내용을 보려면 Fluid 컬럼을, 더 많은 항목 수를 보려면 Fixed 타일 래핑을 쓴다.',
        '독립 블록 사이는 32px 거터를 두고, 밀접한 데이터 셀만 거터리스(Gutterless)로 붙인다.',
        '자식 요소에 마진을 흩뿌리지 말고 부모 Stack(gap) 컴포넌트에 간격 책임을 위임한다.'
      ],
      dosEn: [
        'Always align typography flush against the inner edge of the 16px box padding — never inside padding.',
        'Use fluid columns to show more content per item, or tiled fixed boxes to show more items at once.',
        'Use 32px gutters for distinct blocks and gutterless seams only for tightly related data cells.',
        'Delegate sibling spacing to a parent Stack (gap) instead of scattering child margins.'
      ],
      dontsKo: [
        '스케일 밖의 임의 픽셀(예: 13px, 19px, 27px)을 예외 없이 남발하지 않는다.',
        '엔터프라이즈 툴이라고 페이지 전체를 여백 없이 빽빽하게 채우지 않는다(구역만 고밀도 허용).'
      ],
      dontsEn: [
        'Avoid off-scale spacing increments outside the 2/4/8px Carbon progression.',
        'Do not crowd the entire page — sections may be dense, but the page still needs eye-rest whitespace.'
      ],
      promptRules: [
        'Use IBM Carbon spacing tokens ($spacing-01 2px through $spacing-13 160px) and the 8px mini-unit 2x Grid.',
        'Apply Carbon breakpoints: sm 320px (4 cols), md 672px (8 cols), lg 1056px / xlg 1312px / max 1584px (16 cols), with 16px box padding (type strictly flush to padding edge) and 32px gutters (gutterless only for tightly bound data tiles).',
        'Delegate spacing to parent Stack/Grid gap; allow dense data sections while keeping overall page breathing room.'
      ]
    },
    {
      id: 'atlassian',
      index: '05',
      name: 'Atlassian',
      fullName: 'Atlassian Design System',
      vendor: 'Atlassian',
      baseUnit: '8px (space.100)',
      gridLabel: '12 Columns + Stack / Inline / Box / Bleed',
      taglineKo: '대형 프로젝트를 하나로 묶는 8px 퍼센트 토큰과 3단계 사용 밴드',
      taglineEn: 'Unified 8px percentage space tokens & 3-band parent-owned layout primitives',
      bestForKo: 'Jira/Confluence급 대형 협업 툴 · 멀티 페이지 제품 · 장기 유지보수 디자인 시스템',
      bestForEn: 'Large multi-page apps · Collaborative workspaces · Strict token governance',
      summaryKo: '8px을 space.100(100%)으로 삼아 0px부터 80px까지 퍼센트 토큰(space.0~1000)으로 통일합니다. Small(0–8px) · Medium(12–24px) · Large(32–80px) 3밴드 규칙과 부모 주도 레이아웃 프리미티브가 핵심입니다.',
      summaryEn: '8px is space.100 (100%). Every gap uses a percentage token (space.0–1000) governed by three strict usage bands (Small 0–8px, Medium 12–24px, Large 32–80px) and parent-owned layout primitives.',
      links: [
        { labelKo: '공식 Spacing 문서', labelEn: 'Official Spacing Docs', url: 'https://atlassian.design/foundations/spacing' },
        { labelKo: '공식 Grid 문서', labelEn: 'Official Grid Docs', url: 'https://atlassian.design/foundations/grid' }
      ],
      breakpoints: [
        {
          id: 'compact',
          label: 'Small (< 768px)',
          width: '< 768px',
          cols: 4,
          gutter: 'space.200 (16px)',
          margin: 'space.200 (16px)',
          structureKo: 'Stack 세로 흐름 · Small(0–8px) 컴포넌트 내부 · Medium(16px) 카드 간격',
          structureEn: 'Vertical Stack flow · Small (0–8px) inner gaps · Medium (16px) card gaps',
          mode: 'atlassian-sm'
        },
        {
          id: 'medium',
          label: 'Medium (768–1023px)',
          width: '768–1023px',
          cols: 8,
          gutter: 'space.300 (24px)',
          margin: 'space.300 (24px)',
          structureKo: 'Inline + Stack 조합 · 사이드 드로어 + 8컬럼 보드/리스트',
          structureEn: 'Inline + Stack primitives · Collapsible drawer + 8-col board/list',
          mode: 'atlassian-md'
        },
        {
          id: 'large',
          label: 'Large (1024px+)',
          width: '1024px+',
          cols: 12,
          gutter: 'space.300 (24px)',
          margin: 'space.400 (32px)',
          structureKo: '12컬럼 그리드 · Large(32–80px) 섹션 분리 · Bleed 프리미티브로 정밀 돌출',
          structureEn: '12-col grid · Large (32–80px) page bands · Bleed primitive for controlled breakouts',
          mode: 'atlassian-lg'
        }
      ],
      scale: [
        { token: 'space.025', px: 2, rem: '0.125rem', band: 'micro', noteKo: 'Small (0–8px) · 초소형 미세 간격', noteEn: 'Small (0–8px) · hairline micro' },
        { token: 'space.050', px: 4, rem: '0.25rem', band: 'micro', noteKo: 'Small · 배지 패딩 · 아이콘-텍스트', noteEn: 'Small · badge pad · icon-text' },
        { token: 'space.075', px: 6, rem: '0.375rem', band: 'micro', noteKo: 'Small · 콤팩트 셀·입력 보정', noteEn: 'Small · compact cell padding' },
        { token: 'space.100', px: 8, rem: '0.5rem', band: 'micro', noteKo: 'Base 1× · 버튼 그룹 · 트리거-메뉴', noteEn: 'Base 1× · button group · menu gap' },
        { token: 'space.150', px: 12, rem: '0.75rem', band: 'component', noteKo: 'Medium (12–24px) · 아바타-콘텐츠', noteEn: 'Medium (12–24px) · avatar-text' },
        { token: 'space.200', px: 16, rem: '1rem', band: 'component', noteKo: 'Medium 2× · 큰 컴포넌트 패딩', noteEn: 'Medium 2× · standard container pad' },
        { token: 'space.250', px: 20, rem: '1.25rem', band: 'component', noteKo: 'Medium 2.5× · 여유 있는 리스트', noteEn: 'Medium 2.5× · roomy list gap' },
        { token: 'space.300', px: 24, rem: '1.5rem', band: 'component', noteKo: 'Medium 3× · 카드·컬럼 거터', noteEn: 'Medium 3× · card & grid gutter' },
        { token: 'space.400', px: 32, rem: '2rem', band: 'layout', noteKo: 'Large (32–80px) · 페이지 구역 분리', noteEn: 'Large (32–80px) · section break' },
        { token: 'space.500', px: 40, rem: '2.5rem', band: 'layout', noteKo: 'Large 5× · 상단 헤더 여유', noteEn: 'Large 5× · header breathing' },
        { token: 'space.600', px: 48, rem: '3rem', band: 'layout', noteKo: 'Large 6× · 주요 밴드 구분', noteEn: 'Large 6× · major page band' },
        { token: 'space.800', px: 64, rem: '4rem', band: 'layout', noteKo: 'Large 8× · 챕터 레벨 분리', noteEn: 'Large 8× · chapter separation' },
        { token: 'space.1000', px: 80, rem: '5rem', band: 'layout', noteKo: 'Large 10× · 최상위 페이지 여백', noteEn: 'Large 10× · max section gap' }
      ],
      dosKo: [
        'Small(0–8px: 아이콘·인풋·카드 제목-설명) / Medium(12–24px: 카드·목록) / Large(32–80px: 페이지 섹션) 3밴드를 철저히 구분한다.',
        '자식 컴포넌트에 외곽 margin을 주지 말고 부모 Stack/Inline/Grid의 gap으로 간격을 통제한다.',
        '유사한 항목은 동일한 간격으로(유사성), 같은 흐름의 액션은 가깝게(근접성) 묶는다.',
        '컨테이너 패딩을 뚫어야 할 때는 raw 음수 margin 전에 Bleed 패턴을 먼저 검토한다.'
      ],
      dosEn: [
        'Enforce the 3 bands strictly: Small (0–8px) micro UI, Medium (12–24px) components/cards, Large (32–80px) page layout.',
        'Own spacing in parent primitives (Stack, Inline, Grid, Flex gap) so child components stay reusable and margin-free.',
        'Apply the 4 Gestalt laws: Similarity (equal peer spacing), Proximity, Order/Hierarchy, and Visual Rhythm.',
        'Prefer a Bleed primitive before writing ad-hoc negative margins.'
      ],
      dontsKo: [
        '모든 요소에 똑같은 시각적 무게와 여백을 주어 위계를 무너뜨리지 않는다.',
        '같은 성질의 리스트/테이블 항목마다 제각각 다른 간격을 주지 않는다.'
      ],
      dontsEn: [
        'Never give every block the same visual weight and surrounding whitespace.',
        'Do not space similar peer items inconsistently inside lists or tables.'
      ],
      promptRules: [
        'Use Atlassian 8px percentage space tokens (space.0 0px, 025 2px, 050 4px, 075 6px, 100 8px, 150 12px, 200 16px, 250 20px, 300 24px, 400 32px, 500 40px, 600 48px, 800 64px, 1000 80px).',
        'Strictly separate Small (0–8px micro UI), Medium (12–24px components/cards), and Large (32–80px page sections) bands.',
        'Let parent Stack/Inline/Grid containers own spacing via gap (margin-free children) and enforce Similarity, Proximity, Order/Hierarchy, and Rhythm.'
      ]
    },
    {
      id: 'ant',
      index: '06',
      name: 'Ant Design',
      fullName: 'Ant Design Layout & 24-Grid',
      vendor: 'Ant Group',
      baseUnit: '8px (Even Discipline)',
      gridLabel: '24-Column Raster · Fixed Gutter',
      taglineKo: '정석 24그리드 반응형 레이아웃, 관리자·대시보드 페이지의 표준',
      taglineEn: 'Classic 24-column responsive raster grid built for admin & dashboard UIs',
      bestForKo: '관리자 페이지(Admin) · ERP/CRM · 복합 폼 · 다단 지표 대시보드',
      bestForEn: 'Admin panels · ERP/CRM consoles · Complex forms · KPI dashboards',
      summaryKo: '1440px 기준 캔버스와 8px 배수 질서 위에 작업 영역을 24칸으로 쪼개는 래스터 그리드입니다. 화면이 변해도 거터(16+8n px)는 고정하고 컬럼만 유동적으로 늘어나며, 한 행에 1~4개 박스를 권장합니다.',
      summaryEn: 'A 24-column responsive raster on an 8px scale and 1440px reference board. Columns scale fluidly while gutters stay fixed at (16 + 8n)px, capping rows at 1–4 boxes for clean density.',
      links: [
        { labelKo: '공식 Layout 스펙', labelEn: 'Layout Spec', url: 'https://ant.design/docs/spec/layout' },
        { labelKo: '공식 24-Grid API', labelEn: '24-Grid Docs', url: 'https://ant.design/components/grid' },
        { labelKo: 'AI용 공식 Markdown', labelEn: 'Official Markdown (.md)', url: 'https://ant.design/docs/spec/layout.md' }
      ],
      breakpoints: [
        {
          id: 'xs',
          label: 'xs (< 576px)',
          width: '< 576px',
          cols: 24,
          gutter: '8px',
          margin: '16px',
          structureKo: 'span={24} (행당 1박스) · 사이더 드로어 접힘 · 단일 컬럼 폼',
          structureEn: 'span={24} (1 box/row) · Collapsed drawer sider · Single-col forms',
          mode: 'ant-xs'
        },
        {
          id: 'sm',
          label: 'sm (≥ 576px)',
          width: '≥ 576px',
          cols: 24,
          gutter: '16px',
          margin: '16px',
          structureKo: 'span={12} (행당 2박스) · 16px 고정 거터 시작',
          structureEn: 'span={12} (2 boxes/row) · Fixed 16px gutter baseline',
          mode: 'ant-sm'
        },
        {
          id: 'md',
          label: 'md (≥ 768px)',
          width: '≥ 768px',
          cols: 24,
          gutter: '16px',
          margin: '24px',
          structureKo: 'span={8} (행당 3박스) · 접이식 좌측 사이더(80px/200px)',
          structureEn: 'span={8} (3 boxes/row) · Collapsible left sider (80px/200px)',
          mode: 'ant-md'
        },
        {
          id: 'lg',
          label: 'lg (≥ 992px)',
          width: '≥ 992px',
          cols: 24,
          gutter: '24px',
          margin: '24px',
          structureKo: 'Left-Right 정석: 고정 좌측 사이더(200+8n px) + 우측 24그리드 유동 워크스페이스',
          structureEn: 'Classic Left-Right: Fixed sider (200+8n px) + fluid 24-col workspace',
          mode: 'ant-lg'
        },
        {
          id: 'xl',
          label: 'xl / xxl (1200–1600+)',
          width: '≥ 1200 / 1600px',
          cols: 24,
          gutter: '24px',
          margin: '24px',
          structureKo: 'span={6} (행당 최대 4박스) · Top-Bottom 시 64px 헤더 + 1168px 중심(1440 기준)',
          structureEn: 'span={6} (max 4 boxes/row) · Top-Bottom: 64px header + 1168px center (1440 board)',
          mode: 'ant-xl'
        }
      ],
      scale: [
        { token: 'grid-unit', px: 8, rem: '0.5rem', band: 'micro', noteKo: '기본 8px 단위 · xs 거터 · 소간격', noteEn: '8px base unit · xs gutter · small' },
        { token: 'gutter-16', px: 16, rem: '1rem', band: 'component', noteKo: '표준 거터 (16+8×0) · 카드 패딩', noteEn: 'Standard gutter (16+8×0) · card pad' },
        { token: 'gutter-24', px: 24, rem: '1.5rem', band: 'component', noteKo: '넓은 거터 (16+8×1) · 대시보드 행간', noteEn: 'Wide gutter (16+8×1) · dashboard gap' },
        { token: 'gutter-32', px: 32, rem: '2rem', band: 'layout', noteKo: '대형 거터 (16+8×2) · 블록 구분', noteEn: 'Large gutter (16+8×2) · block split' },
        { token: 'header-h', px: 64, rem: '4rem', band: 'layout', noteKo: 'Layout.Header 표준 고정 높이', noteEn: 'Standard Layout.Header height' },
        { token: 'sider-w', px: 200, rem: '200+8n', band: 'layout', noteKo: '좌측 사이드바 공식 (200/240/256px)', noteEn: 'Fixed sider formula (200/240/256px)' }
      ],
      dosKo: [
        '24그리드에서 한 행(Row)에는 가로 박스를 최소 1개, 최대 4개까지만 배치한다.',
        '뷰포트가 변할 때 컬럼 폭은 유동적으로 스케일하되 거터(16+8n px)는 고정 유지한다.',
        'Left-Right(좌측 사이더 200+8n 고정 + 우측 유동) 또는 Top-Bottom(64px 헤더 + 최소 좌우 여백)을 명확히 고른다.',
        '모든 수치에 짝수(8의 배수)를 우선 사용하고, 고정 영역과 동적 스케일 영역을 먼저 정의한다.'
      ],
      dosEn: [
        'Place 1 to 4 boxes horizontally per 24-column row at most; let overflowing spans wrap cleanly.',
        'Scale column widths fluidly while keeping gutters fixed at (16 + 8n)px (e.g., 16, 24, 32px).',
        'Pick Left-Right (fixed collapsible sider 200+8n px + fluid workspace) or Top-Bottom (64px header + min side margins).',
        'Prefer even 8px-multiple dimensions and explicitly declare fixed vs. dynamic regions.'
      ],
      dontsKo: [
        '24칸이라고 한 줄에 6~8개씩 좁은 카드를 빽빽하게 쪼개 넣지 않는다.',
        '거터와 컬럼을 둘 다 퍼센트로 풀어버려 화면마다 카드 사이 간격이 흔들리게 만들지 않는다.'
      ],
      dontsEn: [
        'Do not cram 6–8 narrow cards into a single row just because 24 columns exist.',
        'Do not let gutters stretch proportionally with viewport width — keep gutters fixed.'
      ],
      promptRules: [
        'Use Ant Design 24-column responsive raster grid (xs <576, sm ≥576, md ≥768, lg ≥992, xl ≥1200, xxl ≥1600, xxxl ≥1920) with max 1–4 horizontal boxes per row.',
        'Keep gutters fixed at (16 + 8n)px (e.g., 16px/24px) while columns scale fluidly; prefer even 8px-multiple dimensions throughout.',
        'Use Left-Right admin adaptation (fixed collapsible sider 200+8n px + fluid right workspace) or Top-Bottom (64px fixed header + 1168px center inside 1440px board).'
      ]
    }
  ],

  presets: [
    { id: 'admin', system: 'ant', density: 'compact', labelKo: '관리자 · 대시보드', labelEn: 'Admin Dashboard', sampleKo: '주문 목록 테이블, 상단 KPI 4개, 우측 상세 드로어가 있는 관리자 페이지', sampleEn: 'Admin dashboard with 4 KPI metrics, filterable orders table, and right detail drawer' },
    { id: 'responsive', system: 'm3', density: 'standard', labelKo: '모바일+웹 앱', labelEn: 'Cross-Platform App', sampleKo: '모바일에서는 단일 화면, 데스크톱에서는 목록+상세 2페인으로 열리는 인박스/노트 앱', sampleEn: 'Inbox & notes app collapsing to 1 pane on mobile and expanding to 2-pane list-detail on desktop' },
    { id: 'enterprise', system: 'carbon', density: 'compact', labelKo: '엔터프라이즈 툴', labelEn: 'Enterprise Console', sampleKo: '클라우드 리소스 모니터링, 로그 테이블, 실시간 필터가 결합된 콘솔', sampleEn: 'Cloud monitoring console with dense metrics, log table, and structured filters' },
    { id: 'workspace', system: 'fluent', density: 'standard', labelKo: '생산성 워크스페이스', labelEn: 'Productivity App', sampleKo: '팀 메시지, 문서 편집기, 컨텍스트 사이드 패널이 조화를 이루는 웹 워크스페이스', sampleEn: 'Collaborative workspace balancing navigation, document editor, and context panel' },
    { id: 'multi', system: 'atlassian', density: 'standard', labelKo: '대형 협업 프로젝트', labelEn: 'Large Product Suite', sampleKo: '이슈 보드, 스프린트 백로그, 프로젝트 설정을 일관된 토큰으로 통합한 화면', sampleEn: 'Multi-view project tool unifying issue board, backlog, and settings with strict space tokens' },
    { id: 'consumer', system: 'apple', density: 'comfortable', labelKo: '브랜드 · 콘텐츠', labelEn: 'Consumer / Editorial', sampleKo: '첫 화면에서 핵심 가치와 행동이 즉시 읽히는 제품 소개 및 미디어 라이브러리', sampleEn: 'Content-first consumer app & product showcase with clear top-leading visual hierarchy' }
  ],

  laws: [
    {
      id: 'proximity',
      number: '01',
      systems: 'Fluent 2 · Material 3 · Atlassian',
      titleKo: '테두리보다 근접성(Proximity)',
      titleEn: 'Proximity Before Borders',
      descKo: '모든 항목을 카드와 선으로 감싸면 시선이 조각납니다. 그룹 내부는 좁게(4–8px), 그룹 사이는 넓게(24–32px) 벌려 선 없이도 의미 단위를 만드세요.',
      descEn: 'Wrapping every item in boxes fragments scanning. Use tight inner spacing (4–8px) and wide outer spacing (24–32px) so whitespace defines groups before borders do.'
    },
    {
      id: 'whitespace',
      number: '02',
      systems: 'Apple HIG · IBM Carbon · Fluent 2',
      titleKo: '여백의 차이가 곧 시각적 위계',
      titleEn: 'Whitespace Creates Hierarchy',
      descKo: '모든 곳에 똑같은 16px을 넣으면 무엇이 중요한지 사라집니다. 핵심 제목과 주요 액션 주변에 더 큰 여백을 배정해 시선이 자동으로 꽂히게 하세요.',
      descEn: 'Uniform 16px padding everywhere flattens priority. Give primary headlines and key actions noticeably wider surrounding breathing room so the eye lands immediately.'
    },
    {
      id: 'adaptation',
      number: '03',
      systems: 'Material 3 · Ant Design · Apple HIG',
      titleKo: '넓어지면 늘리지 말고 구조를 바꾼다',
      titleEn: 'Adapt Structure, Don’t Just Stretch',
      descKo: '1440px 데스크톱에 360px 1단 레이아웃을 길게 늘이는 것은 최악의 AI 슬롭입니다. 브레이크포인트마다 페인 분할(List-Detail)이나 고정 사이더+유동 워크스페이스로 전환하세요.',
      descEn: 'Stretching a single mobile column across a 1440px monitor is peak AI slop. Across breakpoints, reveal panes (List-detail) or shift to fixed sidebar + fluid workspace.'
    },
    {
      id: 'scale',
      number: '04',
      systems: 'IBM Carbon · Atlassian · Ant Design',
      titleKo: '매직 넘버 금지 · 부모가 gap을 소유한다',
      titleEn: 'Zero Magic Numbers · Parent Owns Gap',
      descKo: '13px, 19px, 27px 같은 임의 픽셀과 자식별 마진이 쌓이면 화면이 미묘하게 틀어집니다. 4/8px 스케일과 부모 Stack/Grid gap만으로 모든 정렬 축을 잠그세요.',
      descEn: 'Arbitrary 13px/19px/27px gaps and scattered child margins silently ruin alignment. Lock every space to the 4/8px scale and delegate sibling rhythm to parent Stack/Grid gap.'
    }
  ]
};
