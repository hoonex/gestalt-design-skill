# 레퍼런스 디렉터리

2026년 12월 9~10일에 하나씩 접속해 확인한 60곳, 그리고 그것들이 보이는 모습을 그대로 출시하지 않으면서 쓰는 방법. 항목마다 무료 범위를 적어 두어, 계획이 유료 단계 위에 실수로 서지 않게 한다.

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
| WebGL 그라디언트·인터랙티브 배경 | shadergradient.co | unicorn.studio | gradient.style, shaderpark.com | 한 화면에 효과 다섯 겹 |
| 아이콘·픽토그램 | iconoir.com (MIT 아이콘 1,671개) | useanimations.com (상태 아이콘) | — | 한 화면에 아이콘 계열 세 가지 |
| 내 팔레트와 대비 | realtimecolors.com (실제 화면에 얹어 AA·AAA 확인) | coss.com/ui (중립 토큰) | checklist.design | 팔레트를 검사하지 않고 그대로 복사 |
| 타입 스케일·크기 비율 | typescale.com | practicaltypography.com | fontpair.co | 제목 크기를 눈대중으로 정하기 |
| 덱·보고서·데이터 슬라이드 | slidshift.com (실제 기업 덱 157개) | fontsinuse.com | typewolf.com, d3-graph-gallery.com | 슬라이드 레이아웃을 통째로 재사용 |
| 다크 테마 | darkmodedesign.com | siteinspire.com | footer.design, navbar.gallery | 라이트 없이 다크만 내보내기 |
| 레트로·Y2K·실물 감성 | webdesignmuseum.org | versionmuseum.com | are.na | 전환·접근성이 중요한 화면 |

## 2. 지도

| # | 갈래 | 답하는 질문 | 수 |
| --- | --- | --- | --- |
| ① | AI 프롬프트·컴포넌트 복붙 팩 | 이 구역·부품 코드를 지금 얻을 수 있나 | 11 |
| ② | 마이크로인터랙션·모션 | 움직임을 값싸게 잘 넣는 법 | 8 |
| ③ | 타이포그래피·에디토리얼 | 서체와 조판을 어디서 고르나 | 8 |
| ④ | 실무 SaaS·대시보드·데이터 밀도 | 실제 제품은 이 화면을 어떻게 풀었나 | 6 |
| ⑤ | 실험적·브루탈·큐레이션 갤러리 | 방향과 분위기를 어디서 훑나 | 9 |
| ⑥ | CSS 순수 기법·셰이더·제너레이터 | 이미지 없이 어떻게 만드나 | 8 |
| ⑦ | 한국어·일본/아시아 실무 | 이 언어와 시장에서 실제로 통하는 것 | 6 |
| ⑧ | 레트로·실물 아카이브 | 옛 UI와 인쇄물 질감은 어디서 | 2 |
| ⑨ | 아이콘·색·값 도구 | 픽토그램은 어디서 얻고 내 값은 맞나 | 2 |
|  | **합계** |  | **60** |

## 3. 60곳

이름·도메인·무료 범위는 사이트 표기를 따랐다. `복붙`은 페이지에서 나갈 수 있는 것을 뜻한다. `프롬프트`는 AI 전달용 버튼, `코드`는 소스·CLI·스니펫, `파일`은 폰트·아이콘·Lottie 파일, `참고`는 화면과 구조를 보는 것만. 무료 범위는 2026년 12월 9~10일에 읽은 값이고 예고 없이 바뀐다.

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
| 11 | Uiverse | uiverse.io | 코드 | MIT 라이브러리·상업 무료, 커뮤니티 요소라 품질 편차 |
| 12 | Transitions.dev | transitions.dev | 코드 | 48+ 중 일부 Pro |
| 13 | Hover.dev | hover.dev | 코드 | 대부분 무료 |
| 14 | Motion Primitives | motion-primitives.com | 코드 | 오픈소스 |
| 15 | useAnimations | useanimations.com | 코드 | MIT 300개 |
| 16 | AniUI | aniui.dev | 코드 | MIT, React Native |
| 17 | Easings.net | easings.net | 코드 | 무료 |
| 18 | LottieFiles Free | lottiefiles.com/free-animations | 파일 | 파일별 라이선스 |
| 19 | Rive | rive.app | 참고 | 무료 계정·런타임 오픈소스(런타임 비용 없음), 파일별 라이선스 |
| 20 | Fonts In Use | fontsinuse.com | 참고 | 무료 열람 |
| 21 | Typewolf | typewolf.com | 참고 | 무료 열람 |
| 22 | Fontpair | fontpair.co | 코드 | 3,000+ 무료 |
| 23 | Practical Typography | practicaltypography.com | 참고 | 무료 웹북 |
| 24 | Fontshare | fontshare.com | 코드 | 상업용 무료 |
| 25 | UNCUT.wtf | uncut.wtf | 파일 | 163종 무료 |
| 26 | Slidshift 덱 갤러리 | slidshift.com | 참고 | 실제 기업 덱 157개, 무료 열람 |
| 27 | Typescale | typescale.com | 참고 | 미리보기·비율 9종 무료, CSS 내보내기는 Pro $3/월 |
| 28 | Tremor | tremor.so | 코드 | 코어·블록·템플릿 무료 |
| 29 | D3 Graph Gallery | d3-graph-gallery.com | 코드 | 무료 |
| 30 | Refero | refero.design | 참고 | 3% 무료, Pro $10/월 |
| 31 | Checklist Design | checklist.design | 참고 | 무료 |
| 32 | UI-Patterns | ui-patterns.com | 참고 | 무료 |
| 33 | Design Systems Surf | designsystems.surf | 참고 | 무료 열람 + Pro |
| 34 | Brutalist Websites | brutalistwebsites.com | 참고 | 무료 |
| 35 | Httpster | httpster.net | 참고 | 무료 |
| 36 | Minimal Gallery | minimal.gallery | 참고 | 무료 |
| 37 | Siteinspire | siteinspire.com | 참고 | 무료 |
| 38 | Navbar Gallery | navbar.gallery | 참고 | 무료 |
| 39 | Footer | footer.design | 참고 | 무료 |
| 40 | Are.na | are.na | 참고 | 무료 계정 |
| 41 | Dark Mode Design | darkmodedesign.com | 참고 | 무료 |
| 42 | Cosmos | cosmos.so | 참고 | 무료 열람, 저장은 계정 |
| 43 | CSS-Tricks | css-tricks.com | 코드 | 무료 |
| 44 | Shadertoy | shadertoy.com | 코드 | 무료, 작품별 라이선스 |
| 45 | Shader Park | shaderpark.com | 코드 | MIT |
| 46 | fffuel | fffuel.co | 코드 | 무료 |
| 47 | Haikei | haikei.app | 코드 | 무료·가입 없음 |
| 48 | gradient.style | gradient.style | 코드 | 무료 |
| 49 | Shader Gradient | shadergradient.co | 코드 | 계정 없는 무료 편집기, React 패키지 MIT, Figma·Framer 플러그인 |
| 50 | Unicorn Studio | unicorn.studio | 코드 | 장면 8개·720p·배지 표시 무료, 상업 사용은 $14/월 |
| 51 | 눈누 | noonnu.cc | 코드 | 폰트별 상업용 무료 |
| 52 | 지디웹 | gdweb.co.kr | 참고 | 무료 |
| 53 | Web Design Clip | webdesignclip.com | 참고 | 무료 |
| 54 | MUUUUU.ORG | muuuuu.org | 참고 | 무료 |
| 55 | SANKOU! | sankoudesign.com | 참고 | 무료 |
| 56 | pxd story | story.pxd.co.kr | 참고 | 무료 |
| 57 | Web Design Museum | webdesignmuseum.org | 참고 | 무료 |
| 58 | Version Museum | versionmuseum.com | 참고 | 무료 |
| 59 | Iconoir | iconoir.com | 파일 | MIT, 아이콘 1,671개 전부 무료 |
| 60 | Realtime Colors | realtimecolors.com | 코드 | 무료, CSS·SCSS·zip 내보내기 |

## 4. 조합 레시피

**A. B2B SaaS 대시보드.** refero.design으로 같은 문제를 푼 실제 화면 3개 확인 → designsystems.surf로 토큰·컴포넌트 구조 비교 → tremor.so로 차트·KPI 골격 → d3-graph-gallery.com으로 차트 유형 검증 → checklist.design으로 상태·빈 화면·오류 점검.

**B. 마케팅 랜딩, 흔한 AI 랜딩에서 벗어나기.** siteinspire.com(특이한 레이아웃)과 httpster.net에서 방향 3개만 뽑기 → 21st.dev에서 구역 골격을 **프롬프트로 가져와 내 토큰으로 다시 쓰기** → transitions.dev에서 모션 2개 이하 → hyperui.dev로 다크모드·RTL·포커스 기준 확인. Aceternity는 눈에 띄어야 할 요소 하나에만.

**C. AI 챗·에이전트 제품.** prompt-kit.com(입력·메시지·추론·툴 콜) → kokonutui.com(AI 컴포저, 주문·영수증 카드) → useanimations.com(상태 아이콘) → easings.net(스트리밍·전환 곡선). 색은 coss.com/ui의 중립 톤을 참고하되 토큰은 직접 쓴다.

**D. 타이포 중심 에디토리얼·보고서.** fontsinuse.com으로 실물 조판 → typewolf.com으로 실사이트 조합 → fontpair.co에서 후보 3개 → practicaltypography.com 규칙으로 줄 길이·자간 교정 → uncut.wtf나 fontshare.com으로 서체 확보(한글은 눈누). 첫 제목을 쓰기 전에 typescale.com에서 크기 사이의 비율을 정한다.

**E. 한국어 공공·커머스 화면.** 지디웹으로 국내 관행 → 눈누로 한글 서체 → story.pxd.co.kr로 국내 UX 근거 → webdesignclip.com으로 모바일 밀도 사례. 일본 갤러리는 밀도 참고로만.

**F. 덱·보고서·데이터 슬라이드.** slidshift.com으로 같은 종류의 숫자를 발표한 실제 기업 덱 3개 → fontsinuse.com으로 조판 → typescale.com으로 크기 비율, d3-graph-gallery.com으로 도표 자체. 슬라이드의 순서와 논지는 가져오되 레이아웃은 통째로 가져오지 않는다.

**G. 아이콘과 컨트롤.** iconoir.com으로 픽토그램을 SVG·React로 → useanimations.com으로 상태가 바뀔 때의 움직임 → coss.com/ui로 버튼·포커스 기준. 계열 하나, 선 굵기 하나, 광학 크기 하나. 두 번째 계열은 자리를 얻어야 한다.

## 5. 복붙해도 AI 티가 나지 않게 쓰는 규칙

1. **레퍼런스는 재료지 완성품이 아니다.** 한 사이트에서 두 개 이상 연달아 가져오면 그 톤이 결과물에 남는다. 갈래마다 다른 사이트에서 하나씩 섞는다. Uiverse처럼 커뮤니티 요소가 수천 개인 곳은 보조다. 컨트롤 하나만, 화면 통째로는 안 된다. 포커스와 키보드 상태를 확인한다.
2. **"Copy prompt"를 그대로 실행하지 않는다.** 목적과 제약(데이터 밀도, 언어, 접근성, 모션 금지)을 붙여 다시 쓰게 한다. 그냥 실행하면 그 사이트의 평균값이 나온다.
3. **색은 절대 가져오지 않는다.** 갤러리와 컴포넌트에서 오는 것은 구조·리듬·상태 설계다. 색·반경·그림자는 내 토큰에서 나온다. 마무리 검수가 예시 팔레트 복제를 금지하는 것과 같은 이유다. 이미 가진 팔레트를 시험하려면 realtimecolors.com에 얹어 대비비를 읽는다. 남의 팔레트를 빌려오는 것과는 다르다.
4. **모션은 화면당 하나나 둘, `prefers-reduced-motion`은 필수.** transitions.dev·animata·useAnimations 모두 폴백을 제공하니 빼지 않는다.
5. **접근성 기준선을 먼저 정한다.** hyperui(axe), coss ui(Base UI), checklist.design을 바닥으로 두고 그 위에 시각 레퍼런스를 얹는다.
6. **유료 경계를 먼저 확인한다.** 21st(하루 2회), refero(3%, 하루 3회), aceternity 템플릿, cult-ui AI 블록, transitions Pro, reactbits Pro, kokonut Pro, designsystems Pro, unicorn.studio(공개 장면 8개까지, 상업 사용은 Legend $14/월), typescale Pro(연 $36, CSS 내보내기가 그 뒤에 있다). 무료 범위 안에서 설계를 끝낸다. Tremor는 코어·블록·템플릿이 무료로 확인됐다.
7. **라이선스를 세 단계로 나눈다.** ① MIT·오픈소스 명시(animata, cult-ui 컴포넌트, useAnimations, aniUI, shaderpark, prompt-kit, Uiverse 라이브러리, Iconoir, Shader Gradient React 패키지, Tremor 코어) ② 상업용 무료 표기(fontshare, uncut, haikei, 눈누 폰트별) ③ 작품별 라이선스(LottieFiles, Shadertoy, Rive). ③은 출처와 조건을 읽지 않고 내보내지 않는다.
8. **에이전트에게 줄 때는 URL과 원하는 것과 금지 사항을 함께 준다.** "hyperui.dev 스타일로 통계 카드 세 개. 단 그 사이트의 색과 폰트는 쓰지 말고 우리 토큰만."

## 6. 유지보수

2026년 12월 9~10일에 페이지를 열고 상태 코드로 확인했다. 60곳 모두 일반 요청에 200이었고, 예외는 shadertoy.com·siteinspire.com·uncut.wtf 셋뿐이다. 이 셋은 스크립트 요청만 막고 브라우저에서는 정상이다. 12월 10일에 더한 10곳은 브라우저로 열어 가격표·라이선스·내보내기 페이지를 읽었고, 적어 둔 무료 범위는 그날 그 페이지가 말한 값이다. 사이트가 적은 수치는 사이트의 값이지 여기서 센 값이 아니다.

사이트는 닫히고 유료로 바뀌곤 한다. 분기마다 같은 방식으로 다시 확인하고, 유료가 된 항목은 §7의 표로 옮기며, 열지 않은 URL은 넣지 않는다. 60곳에서 의도적으로 뺀 것: 작성자별 라이선스를 읽어야 하는 커뮤니티 컴포넌트 모음, 서로 겹치는 수상 갤러리, 연습 게임, UI 레퍼런스가 아닌 이미지 소스, 대신 영상이나 덱을 렌더해 주는 결과물 도구, 그리고 모두가 이미 아는 일곱 곳(awwwards, dribbble, behance, stripe, linear, godly, land-book). 그런 목록은 지킬 이유가 없다.

## 7. 확인했지만 넣지 않은 곳

아래는 2026년 12월 10일에 직접 열어 보고 마지막 칸의 이유로 뺀 곳이다. 다음 점검이 처음부터 다시 시작하지 않도록 적어 둔다. 이번 검수의 계기가 된 사진 속 19곳은 모두 여기서 설명된다. 10곳은 위 60곳에 들어갔고, 3곳은 이미 있었고, 1곳은 원래 의도적으로 빼는 이름이다.

| 사이트 | 확인한 것 | 60곳에 넣지 않은 이유 |
| --- | --- | --- |
| designbookmark.com | 59개 갈래 2,933개 툴을 모은 무료 디렉터리, 열람에 로그인 불필요 | 링크의 색인이다. 대부분 AI 제품이고 사이사이 스폰서 카드가 있다. "어떤 툴"에는 답하지만 화면을 보여주지 않는다 |
| neaticons.com | 아이콘 8,586개, 무료는 201개이고 정적, 움직이는 버전과 전체는 $49 | 가져올 값이 있는 부분(호버 모션)이 유료다 |
| djectstudio.com | Figma·Framer 킷 $19~$149, 올액세스 $149, 무료 UI 킷 4종 | 상점이고 거의 다 유료다 |
| shotbase.com | macOS 캡처·녹화 앱, 7일 체험 뒤 내보내기는 Pro | 캡처 도구지 레퍼런스가 아니고, Mac 전용이다 |
| shotreel.app | 이미지를 반복 재생 영상으로, 템플릿 20개·720p 무료, 163개·4K는 월 $15 | 결과물을 렌더해 준다. 살펴볼 화면이 없다 |
| fontshare.com | 상업용 무료 서체 | 이미 #24 |
| footer.design | 푸터 갤러리 | 이미 #39 |
| lottiefiles.com | 작품별 Lottie 애니메이션 | 이미 #18 |
| land-book.com | 랜딩 갤러리 | 모두가 아는 일곱 곳 중 하나로 의도적으로 뺀다 |
