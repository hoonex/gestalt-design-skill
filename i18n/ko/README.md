# 게슈탈트 (Gestalt)

[6대 레이아웃 시뮬레이터 & 프롬프트 생성기 열기](https://hoonex.github.io/gestalt-design-skill/) · [English](../../README.md) · [스킬 본문 (SKILL.md)](../../skills/gestalt-design/SKILL.md) · [전체 토큰 표 (systems.md)](../../skills/gestalt-design/references/systems.md)

AI에게 **"좀 더 고급스럽게 해줘"** 같은 막연한 지시 대신, **대기업 공식 레이아웃·간격 바이블 6종**의 실제 규칙과 수치를 그대로 주입하는 디자인 스킬입니다.

외부 링크만 던져놓지 않고, AI가 `$gestalt-design` 스킬을 읽는 순간 **6대 공식 시스템의 기준 단위·그리드·브레이크포인트·간격 토큰·게슈탈트 공간 법칙**을 즉시 이해하고 매 요청마다 적용하도록 핵심 스펙과 공식 문서 링크를 함께 내장했습니다.

## 내장된 6대 공식 레이아웃 시스템

| # | 시스템 | 기준 단위 / 그리드 | 가장 잘 맞는 화면 | 공식 원문 |
| --- | --- | --- | --- | --- |
| 01 | **Apple HIG** | `8pt` · Size Classes (Compact / Regular) | 소비자 앱, 콘텐츠·미디어, 브랜드 사이트 | [developer.apple.com](https://developer.apple.com/design/human-interface-guidelines/layout) |
| 02 | **Google Material Design 3** | `4/8dp` · 5단계 브레이크포인트 · 1–3 페인 | 모바일+태블릿+웹 반응형 앱, 목록-상세·보조 패널 | [m3.material.io](https://m3.material.io/foundations/layout) |
| 03 | **Microsoft Fluent 2** | `4px` 글로벌 램프 (`0–56px`) · 12컬럼 | 생산성 웹앱, 오피스·메신저·문서 워크스페이스 | [fluent2.microsoft.design](https://fluent2.microsoft.design/layout) |
| 04 | **IBM Carbon** | `2px`–`160px` 스케일 · `8px` 미니유닛 · 16컬럼 2x 그리드 | 엔터프라이즈 SaaS, 클라우드 콘솔, 고밀도 데이터 툴 | [carbondesignsystem.com](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) |
| 05 | **Atlassian Design System** | `8px` (`space.100`) 토큰 · 3단계 밴드 · 부모 프리미티브 | 대형 협업 제품, 멀티 페이지 토큰 거버넌스 | [atlassian.design](https://atlassian.design/foundations/spacing) |
| 06 | **Ant Design** | `8px` 스케일 · 24컬럼 래스터 · 고정 거터 (`16+8n`) | 관리자 페이지(Admin), ERP/CRM, 복합 폼·대시보드 | [ant.design](https://ant.design/docs/spec/layout) |

## 스킬 설치 및 사용법

Node.js 20 이상 환경에서 한 줄로 설치합니다.

```sh
npx skills add hoonex/gestalt-design-skill --skill gestalt-design
```

설치 후 `$gestalt-design`으로 화면 작업을 요청하세요.

```text
$gestalt-design
주문 목록 테이블, 상단 KPI 4개, 우측 상세 드로어가 있는 관리자 페이지를 만들어줘.
```

스킬은 코드를 쓰기 전에 먼저 다음 4가지를 고정합니다.
1. 화면 성격에 맞는 **기준 레이아웃 시스템** 선택 (6대 시스템 중 1개)
2. **기준 단위와 3단계 간격 밴드** (`Micro 0–8px`, `Component 12–24px`, `Layout 32–80px+`)
3. **그리드·고정 거터·브레이크포인트 구조 전환** (`360px` 모바일 → `1440px+` 데스크톱)
4. **게슈탈트 공간 법칙** (테두리보다 근접성, 여백 차이로 만드는 위계, 부모 `gap` 소유, 매직 넘버 금지)

## 인터랙티브 웹사이트

[hoonex.github.io/gestalt-design-skill](https://hoonex.github.io/gestalt-design-skill/) (또는 로컬 `docs/index.html`)에서 바로 활용할 수 있습니다.
- **6대 시스템 시뮬레이터**: 각 시스템의 실제 브레이크포인트별 컬럼·거터·마진과 와이어프레임 구조 변화를 실시간으로 확인
- **공식 간격 스케일 & 토큰 복사**: `$spacing-01~13`, `size40~560`, `space.0~1000` 등 실제 토큰을 클릭 한 번으로 복사
- **AI 슬롭 vs 게슈탈트 비교**: 테두리 남발·평면적 여백·단순 늘리기와 게슈탈트 적용 결과를 실시간 토글로 비교
- **AI 레이아웃 지시서 생성기**: 스킬을 설치하지 않은 채팅창에도 바로 붙여넣을 수 있는 마크다운 스펙 생성 및 `.md` 저장

## 로컬 검증 및 테스트

```sh
npm ci
npm test
npm run render
npm run check -- docs/index.html --out gestalt-results/check
```

내장된 Playwright 검증기(`skills/gestalt-design/scripts/check.mjs`)는 데스크톱(`1440×900`)과 모바일(`390×844`)에서 가로 오버플로, 리소스 실패, 요소 겹침(`separate`), 클릭 가능성(`usable`), 게슈탈트 근접성(`closer`)을 실제 브라우저로 검증합니다.

## 라이선스 및 출처

저장소 코드는 [MIT 라이선스](../../LICENSE)입니다. 자체 호스팅 서체로 Inter Tight와 Pretendard를 포함합니다([서체 라이선스](../../docs/fonts/)). 연결된 6대 디자인 시스템 문서와 상표권은 각각 Apple, Google, Microsoft, IBM, Atlassian, Ant Group에 귀속됩니다.
