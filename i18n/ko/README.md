# Gestalt Design Skill (v2 · 한국어)

**AI 코딩 에이전트가 "AI 티 나는 템플릿"도, "깔끔하지만 뻔한 와이어프레임"도 아닌, 시니어 독립 디자인 스튜디오 수준의 결과물을 만들도록 이끄는 오픈소스 디자인 스킬입니다.**

100% 오픈소스 · 초압축 마크다운(`~8.9 KB`, v1 55 KB 대비 1/6) · Playwright 자동 렌더링 + 2026 AI-Tell 린터 내장 · MIT 라이선스.

[English](../../README.md) · **한국어** · [SKILL.md (영문)](../../skills/gestalt-design/SKILL.md) · [SKILL.ko.md (한국어)](../../skills/gestalt-design/SKILL.ko.md)

---

![MARFA FIELD 통제 A/B 비교: 미적용(블라인드 4.4/10, AI-Tell 12점) vs gestalt-design v2 적용(블라인드 8.1/10, AI-Tell 0점), 유료 이미지 API 없이 100% 오픈소스 코드](../../assets/v2-marfa-comparison.png)

## 왜 v2로 완전히 새로 썼는가

Contra Labs의 **Frontier Design Benchmark**(2026.11)에서 Variant의 **Gestalt** 모델은 35개 실무·사용성 체크리스트 점수(83점)가 Claude(84점)와 거의 같았음에도, 디자이너 블라인드 투표에서 **89% 승률(1,928 Elo)**로 압도했습니다.

기존 v1(`skills/gestalt-ui-review/`, 55 KB + 레퍼런스 90 KB)에는 세 가지 구조적 한계가 있었습니다:
1. **컨텍스트 비대화 (~35,000 토큰)**: 심리학 논문 인용과 6개 관료 문서 작성에 토큰을 소진해 정작 디자인 탄력이 죽음.
2. **"그냥 깔끔함(Merely Clean)" / 안티-슬롭 교복 함정**: 보라색 그라데이션을 금지했더니 대신 크림 종이 + 헤어라인이라는 신종 AI 교복으로 수렴.
3. **창의적 아트 디렉션 엔진 부재**: AI 티만 지워서는 스크롤을 멈추게 하는 스튜디오급 임팩트가 나오지 않음.

**v2 (`skills/gestalt-design/SKILL.md` / `SKILL.ko.md`)**는 핵심을 **~8.9 KB**로 압축하고, 6단계 실행 파이프라인 + Playwright 시각 자가수정 루프로 재설계했습니다:

1. **브리프 해체 & 군더더기 삭제** — 가짜 통계, 3단 기능 카드, 로고 월, 억지 FAQ 삭제 후 실제 카피 먼저 작성.
2. **빅 비주얼 아이디어 도출** — 웹 밖의 매체(전시 포스터, 건축 모노그래프, 바이닐 슬리브, 기기 페이스플레이트)에서 조형 문법 차용.
3. **완전히 다른 3가지 미학 세계 탐색** — 색만 바꾸는 변주 금지; 명암 극성·히어로 매체·스케일·리듬·시그니처 인터랙션 4개 축 이상 차별화.
4. **적대적 비판 & Awwwards 북마크 테스트** — "깔끔하지만 기억에 안 남는 안"을 명시적으로 탈락시키고 1~2개 시그니처 무브에 힘 집중.
5. **시각 주인공 & 100% 오픈소스 크래프트 구현** — 과감한 타이포 스케일(`5×~10×`), 고밀도 Canvas 2D / 정밀 SVG / Web Audio 등 살아있는 중심 오브제, 카드 없는 편집 원장.
6. **렌더링 → 린트 → 픽셀 직접 검수 → 샤넬 패스** — `scripts/render.mjs`로 데스크톱(`1440×900`)·모바일(`390×844`) 캡처, `scripts/slop-lint.mjs`로 14종 AI 티·대비·터치 타깃·오버플로 검출, 최소 2회 시각 수정.

---

## 설치 (15초)

```bash
git clone --depth 1 https://github.com/hoonex/gestalt-design-skill /tmp/gds
mkdir -p .claude/skills
cp -r /tmp/gds/skills/gestalt-design .claude/skills/
```

시각 렌더링 & AI-Tell 린터 실행(Node.js 18+ 및 Chrome/Edge 필요):

```bash
npm install
node scripts/render.mjs path/to/index.html shots/pass1
node scripts/slop-lint.mjs path/to/index.html
```

---

## 통제 벤치마크 결과 (동일 모델 · 격리 에이전트 · 익명 블라인드 심사)

### 1. 영문 하이컨셉 — *MARFA FIELD* (사막 공간음향·건축 페스티벌)
원본 파일: [`benchmark/marfa-field/`](../../benchmark/marfa-field/)

| 지표 | 미적용 (Baseline) | **v2 스킬 적용 (`gestalt-design`)** |
| :--- | ---: | ---: |
| **블라인드 크리에이티브 디렉터 평점** | 4.4 / 10 | **8.1 / 10 (+84%)** |
| 창의적 대담함 / 북마크 가치 | 3.5 / 10 | **8.0 / 10** |
| 탈(脫)템플릿 독창성 | 3.0 / 10 | **8.5 / 10** |
| `slop-lint` AI-Tell 점수 | 12점 (8종 · 모노 라벨 204개) | **0점 (0종)** |
| 대비 불량 / 24px 미만 타깃 / 레이아웃 전환 | 20건 / 6건 / 11건 | **0건 / 0건 / 0건** |

### 2. 한국어 실무형 3-Arm — *을지로 목요인쇄소* (리소그래프 공방 + 실시간 오버프린트 견적기)
원본 파일: [`benchmark/mokyo-press/`](../../benchmark/mokyo-press/)

| 지표 | 미적용 (Baseline) | 구버전 v1 (55 KB) | **새 스킬 v2 (8.9 KB)** |
| :--- | ---: | ---: | ---: |
| **블라인드 시니어 디자이너 총점 (60점)** | 30 / 60 | 48 / 60 | **52 / 60 (1위)** |
| 첫 화면 폴드 완결성 (PC+MO) | 5 / 10 | 6 / 10 (절단) | **9 / 10 (원-스크린 완결)** |
| `slop-lint` AI-Tell 점수 | 9점 (6종) | 1점 (모노 31개) | **0점 (0종)** |
| 대비 불량 / 24px 미만 타깃 | 22건 / 2건 | 0건 / 0건 | **0건 / 0건** |
| 생성 문서 수 / 소요 시간 | 1개 (~2m 40s) | 7개 (~7m 30s) | **2개 (~4m 40s)** |

## 솔직한 한계와 확장

순수 코드 + v2 스킬 + Playwright 시각 루프만으로 최상위 부티크 스튜디오 / Gestalt AI의 **약 75~80% 수준**에 도달합니다. 남은 20%는 실제 35mm 사진·재질 텍스처 같은 물리적 물성이며, 오픈소스 로컬 이미지 생성 모델(FLUX / SDXL 등)이나 실제 브랜드 사진을 `design/BRIEF.md` 팔레트에 맞춰 병치하면 이 격차까지 대부분 메울 수 있습니다.
