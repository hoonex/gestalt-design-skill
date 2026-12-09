# 레퍼런스 디렉터리

2026년 12월 9일에 하나씩 접속해 확인한 50곳, 그리고 그것들이 보이는 모습을 그대로 출시하지 않으면서 쓰는 방법. 항목마다 무료 범위를 적어 두어, 계획이 유료 단계 위에 실수로 서지 않게 한다.

**한 문단으로 쓰는 법.** 아래 표에서 상황을 찾고, 후보 두세 개만 연다. 열 개는 열지 않는다. 가져올 것은 구조와 리듬과 상태 설계다. 색·반경·서체는 가져오지 않는다. 이 제품의 토큰에서 나온다. 마무리 검수가 예시의 팔레트 복제를 금지하는 것과 같은 이유다. 한 사이트에서 두 개 이상 연달아 가져오지 않는다. 그러면 그 사이트의 톤이 결과물에 남는다.

오케스트레이터(`references/orchestrator.md`)의 레퍼런스 스카우트 단계가 이 파일을 쓴다. 시각 질문을 먼저 쓰고, 이 표에서 맞는 줄을 찾고, 레퍼런스 3~5개를 실제로 열어 수치를 뽑아 기록한다.

## 1. 30초 선택표

| 만들려는 것 | 1순위 | 2순위 | 같이 볼 것 | 피할 것 |
| --- | --- | --- | --- | --- |
| SaaS 대시보드·관리자 화면 | refero.design (실제 제품 화면) | tremor.so (차트·KPI) | designsystems.surf, checklist.design | 브루탈·아트 갤러리 |
| 데이터 밀도 높은 표·필터 | tremor.so | hyperui.dev (통계·탭·사이드메뉴) | d3-graph-gallery.com | 랜딩 히어로 모음 |
| 마케팅 랜딩(히어로·가격·후기) | 21st.dev (프롬프트 복사) | hyperui.dev | siteinspire.com, aceternity.com, transitions.dev | 한 사이트에서 3개 이상 연속 복사 |
| AI 챗·에이전트 제품 | prompt-kit.com | kokonutui.com | useanimations.com, easings.net | 일반 랜딩 컴포넌트 |
| 모션·마이크로인터랙션 | transitions.dev | motion-primitives.com | hover.dev, easings.net | 한 화면에 3개 이상 |
| 타이포 중심 에디토리얼·매거진 | fontsinuse.com | typewolf.com | fontpair.co, practicaltypography.com | 대시보드용 산세리프 기본값 |
| 한국어 서비스 | 눈누 (폰트) | 지디웹 (국내 실사례) | story.pxd.co.kr | 영문 전용 서체 조합 |
| 일본식 정보 밀도·모바일 웹 | webdesignclip.com | muuuuu.org | sankoudesign.com | 국내 정서와 안 맞는 과밀 레이아웃 |
| CSS만으로 배경·패턴·셰이더 | fffuel.co | haikei.app | gradient.style, shaderpark.com | CSS로 되는 것을 이미지로 대체 |
| 레트로·Y2K·실물 감성 | webdesignmuseum.org | versionmuseum.com | are.na | 전환·접근성이 중요한 화면 |

## 2. 지도

| # | 갈래 | 답하는 질문 | 수 |
| --- | --- | --- | --- |
| ① | AI 프롬프트·컴포넌트 복붙 팩 | 이 구역·부품 코드를 지금 얻을 수 있나 | 10 |
| ② | 마이크로인터랙션·모션 | 움직임을 값싸게 잘 넣는 법 | 7 |
| ③ | 타이포그래피·에디토리얼 | 서체와 조판을 어디서 고르나 | 6 |
| ④ | 실무 SaaS·대시보드·데이터 밀도 | 실제 제품은 이 화면을 어떻게 풀었나 | 6 |
| ⑤ | 실험적·브루탈·큐레이션 갤러리 | 방향과 분위기를 어디서 훑나 | 7 |
| ⑥ | CSS 순수 기법·셰이더·제너레이터 | 이미지 없이 어떻게 만드나 | 6 |
| ⑦ | 한국어·일본/아시아 실무 | 이 언어와 시장에서 실제로 통하는 것 | 6 |
| ⑧ | 레트로·실물 아카이브 | 옛 UI와 인쇄물 질감은 어디서 | 2 |
|  | **합계** |  | **50** |

## 3. 50곳

이름·도메인·무료 범위는 사이트 표기를 따랐다. `복붙`은 페이지에서 나갈 수 있는 것을 뜻한다. `프롬프트`는 AI 전달용 버튼, `코드`는 소스·CLI·스니펫, `파일`은 폰트·Lottie 파일, `참고`는 화면과 구조를 보는 것만. 무료 범위는 2026년 12월 9일에 읽은 값이고 예고 없이 바뀐다.

| # | 이름 | 도메인 | 복붙 | 무료 범위 |
| --- | --- | --- | --- | --- |
| 1 | 21st.dev | 21st.dev | 프롬프트·코드 | 하루 2회 복사 |
| 2 | Magic UI | magicui.design | 코드 | 전부 무료 |
| 3 | React Bits | reactbits.dev | 코드 | 무료 + Pro |
| 4 | Animata | animata.design | 코드 | MIT, 전부 무료 |
| 5 | Cult UI | cult-ui.com | 코드 | 컴포넌트 MIT, AI 블록 유료 |
| 6 | Aceternity UI | ui.aceternity.com | 코드 | 컴포넌트 무료, 블록·템플릿 유료 |
| 7 | Kokonut UI | kokonutui.com | 코드 | 오픈소스 + Pro $119 |
| 8 | coss ui (Origin UI) | coss.com/ui | 코드 | 무료 |
| 9 | HyperUI | hyperui.dev | 코드 | 전부 무료, llms.txt |
| 10 | prompt-kit | prompt-kit.com | 코드 | MIT, 전부 무료 |
| 11 | Transitions.dev | transitions.dev | 코드 | 48+ 중 일부 Pro |
| 12 | Hover.dev | hover.dev | 코드 | 대부분 무료 |
| 13 | Motion Primitives | motion-primitives.com | 코드 | 오픈소스 |
| 14 | useAnimations | useanimations.com | 코드 | MIT 300개 |
| 15 | AniUI | aniui.dev | 코드 | MIT, React Native |
| 16 | Easings.net | easings.net | 코드 | 무료 |
| 17 | LottieFiles Free | lottiefiles.com/free-animations | 파일 | 파일별 라이선스 |
| 18 | Fonts In Use | fontsinuse.com | 참고 | 무료 열람 |
| 19 | Typewolf | typewolf.com | 참고 | 무료 열람 |
| 20 | Fontpair | fontpair.co | 코드 | 3,000+ 무료 |
| 21 | Practical Typography | practicaltypography.com | 참고 | 무료 웹북 |
| 22 | Fontshare | fontshare.com | 코드 | 상업용 무료 |
| 23 | UNCUT.wtf | uncut.wtf | 파일 | 163종 무료 |
| 24 | Tremor | tremor.so | 코드 | 코어·블록·템플릿 무료 |
| 25 | D3 Graph Gallery | d3-graph-gallery.com | 코드 | 무료 |
| 26 | Refero | refero.design | 참고 | 3% 무료, Pro $10/월 |
| 27 | Checklist Design | checklist.design | 참고 | 무료 |
| 28 | UI-Patterns | ui-patterns.com | 참고 | 무료 |
| 29 | Design Systems Surf | designsystems.surf | 참고 | 무료 열람 + Pro |
| 30 | Brutalist Websites | brutalistwebsites.com | 참고 | 무료 |
| 31 | Httpster | httpster.net | 참고 | 무료 |
| 32 | Minimal Gallery | minimal.gallery | 참고 | 무료 |
| 33 | Siteinspire | siteinspire.com | 참고 | 무료 |
| 34 | Navbar Gallery | navbar.gallery | 참고 | 무료 |
| 35 | Footer | footer.design | 참고 | 무료 |
| 36 | Are.na | are.na | 참고 | 무료 계정 |
| 37 | CSS-Tricks | css-tricks.com | 코드 | 무료 |
| 38 | Shadertoy | shadertoy.com | 코드 | 무료, 작품별 라이선스 |
| 39 | Shader Park | shaderpark.com | 코드 | MIT |
| 40 | fffuel | fffuel.co | 코드 | 무료 |
| 41 | Haikei | haikei.app | 코드 | 무료·가입 없음 |
| 42 | gradient.style | gradient.style | 코드 | 무료 |
| 43 | 눈누 | noonnu.cc | 코드 | 폰트별 상업용 무료 |
| 44 | 지디웹 | gdweb.co.kr | 참고 | 무료 |
| 45 | Web Design Clip | webdesignclip.com | 참고 | 무료 |
| 46 | MUUUUU.ORG | muuuuu.org | 참고 | 무료 |
| 47 | SANKOU! | sankoudesign.com | 참고 | 무료 |
| 48 | pxd story | story.pxd.co.kr | 참고 | 무료 |
| 49 | Web Design Museum | webdesignmuseum.org | 참고 | 무료 |
| 50 | Version Museum | versionmuseum.com | 참고 | 무료 |

## 4. 조합 레시피

**A. B2B SaaS 대시보드.** refero.design으로 같은 문제를 푼 실제 화면 3개 확인 → designsystems.surf로 토큰·컴포넌트 구조 비교 → tremor.so로 차트·KPI 골격 → d3-graph-gallery.com으로 차트 유형 검증 → checklist.design으로 상태·빈 화면·오류 점검.

**B. 마케팅 랜딩, 흔한 AI 랜딩에서 벗어나기.** siteinspire.com(특이한 레이아웃)과 httpster.net에서 방향 3개만 뽑기 → 21st.dev에서 구역 골격을 **프롬프트로 가져와 내 토큰으로 다시 쓰기** → transitions.dev에서 모션 2개 이하 → hyperui.dev로 다크모드·RTL·포커스 기준 확인. Aceternity는 눈에 띄어야 할 요소 하나에만.

**C. AI 챗·에이전트 제품.** prompt-kit.com(입력·메시지·추론·툴 콜) → kokonutui.com(AI 컴포저, 주문·영수증 카드) → useanimations.com(상태 아이콘) → easings.net(스트리밍·전환 곡선). 색은 coss.com/ui의 중립 톤을 참고하되 토큰은 직접 쓴다.

**D. 타이포 중심 에디토리얼·보고서.** fontsinuse.com으로 실물 조판 → typewolf.com으로 실사이트 조합 → fontpair.co에서 후보 3개 → practicaltypography.com 규칙으로 줄 길이·자간 교정 → uncut.wtf나 fontshare.com으로 서체 확보(한글은 눈누).

**E. 한국어 공공·커머스 화면.** 지디웹으로 국내 관행 → 눈누로 한글 서체 → story.pxd.co.kr로 국내 UX 근거 → webdesignclip.com으로 모바일 밀도 사례. 일본 갤러리는 밀도 참고로만.

## 5. 복붙해도 AI 티가 나지 않게 쓰는 규칙

1. **레퍼런스는 재료지 완성품이 아니다.** 한 사이트에서 두 개 이상 연달아 가져오면 그 톤이 결과물에 남는다. 갈래마다 다른 사이트에서 하나씩 섞는다.
2. **"Copy prompt"를 그대로 실행하지 않는다.** 목적과 제약(데이터 밀도, 언어, 접근성, 모션 금지)을 붙여 다시 쓰게 한다. 그냥 실행하면 그 사이트의 평균값이 나온다.
3. **색은 절대 가져오지 않는다.** 갤러리와 컴포넌트에서 오는 것은 구조·리듬·상태 설계다. 색·반경·그림자는 내 토큰에서 나온다.
4. **모션은 화면당 하나나 둘, `prefers-reduced-motion`은 필수.** transitions.dev·animata·useAnimations 모두 폴백을 제공하니 빼지 않는다.
5. **접근성 기준선을 먼저 정한다.** hyperui(axe), coss ui(Base UI), checklist.design을 바닥으로 두고 그 위에 시각 레퍼런스를 얹는다.
6. **유료 경계를 먼저 확인한다.** 21st(하루 2회), refero(3%, 하루 3회), aceternity 템플릿, cult-ui AI 블록, transitions Pro, reactbits Pro, kokonut Pro, designsystems Pro. 무료 범위 안에서 설계를 끝낸다. Tremor는 코어·블록·템플릿이 무료로 확인됐다.
7. **라이선스를 세 단계로 나눈다.** ① MIT·오픈소스 명시(animata, cult-ui 컴포넌트, useAnimations, aniUI, shaderpark, prompt-kit, Tremor 코어) ② 상업용 무료 표기(fontshare, uncut, haikei, 눈누 폰트별) ③ 작품별 라이선스(LottieFiles, Shadertoy, Rive). ③은 출처와 조건을 읽지 않고 내보내지 않는다.
8. **에이전트에게 줄 때는 URL과 원하는 것과 금지 사항을 함께 준다.** "hyperui.dev 스타일로 통계 카드 세 개. 단 그 사이트의 색과 폰트는 쓰지 말고 우리 토큰만."

## 6. 유지보수

2026년 12월 9일에 페이지를 열고 상태 코드로 확인했다. 50곳 중 47곳이 200이었고, 나머지 셋은 스크립트 요청만 막는 사이트였다(shadertoy.com, siteinspire.com, uncut.wtf — 브라우저에서는 정상). 사이트가 적은 수치는 사이트의 값이지 여기서 센 값이 아니다.

사이트는 닫히고 유료로 바뀌곤 한다. 분기마다 같은 방식으로 다시 확인하고, 유료가 된 항목은 제외 목록으로 옮기며, 열지 않은 URL은 넣지 않는다. 의도적으로 뺀 것: 작성자별 라이선스를 읽어야 하는 커뮤니티 컴포넌트 모음, 서로 겹치는 수상 갤러리, 연습 게임, UI 레퍼런스가 아닌 이미지 소스, 그리고 모두가 이미 아는 일곱 곳(awwwards, dribbble, behance, stripe, linear, godly, land-book). 그런 목록은 지킬 이유가 없다.
