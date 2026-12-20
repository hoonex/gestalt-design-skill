# 게슈탈트 디자인 스킬

[소개 사이트](https://hoonex.github.io/gestalt-design-skill/) · [영문 안내](../../README.md) · [스킬 본문](../../skills/gestalt-design/SKILL.md)

게슈탈트 디자인 스킬은 하나의 구체적인 요청에 맞는 시각적 판단을 코딩 에이전트가 내리도록 돕습니다. 사용자가 준 화면, 저장해 둔 UI 레퍼런스, 마음에 걸리는 부분을 작업의 근거로 삼습니다. 레퍼런스를 템플릿처럼 복사하지 않습니다.

소개 사이트에는 같은 요청으로 만든 두 가지 작동 화면이 있습니다. “비 오는 숲의 소리를 직접 섞어 듣고 싶어”라는 요청을 풍경 속 소리 조절과 필드 믹서로 풀었습니다. 두 화면은 같은 음량 상태와 합성된 소리를 공유합니다.

**레퍼런스**에서 저장된 UI 목록을 검색하고, 주소마다 참고할 부분을 메모한 뒤 요청문과 함께 복사할 수 있습니다. 사이트는 정적 파일로 작동하며 유료 Gestalt API를 호출하지 않습니다.

## 사용 예시

프로젝트에서 다음처럼 요청할 수 있습니다.

    $gestalt-design
    이 화면에서 환승할 열차가 헷갈려. 기존 노선 색은 유지하고, 두 열차를 구별하는 방법을 찾아줘.

새로운 방향은 문장, 스크린샷, 기존 작업 중 편한 자료로 시작할 수 있습니다. 작은 버그는 현재 디자인 안에서 고칩니다. 스킬이 정해진 페이지 구조를 강요하지 않고 요청에 맞춰 판단합니다.

## 레퍼런스 검색

[UI 레퍼런스 목록](../../skills/gestalt-design/references/reference-directory.md)에는 제품 흐름, 한국·일본 사이트, 조작 요소, 모션, 타이포그래피와 시각 자료가 들어 있습니다.

    npm run refs -- "모바일 예약 시간 선택"
    npm run refs -- --live --images reference-cases "자막 검수 인라인 편집"

live 모드는 공개 목록과 가능한 미리보기를 새 임시 폴더에 저장합니다. 실제 화면을 확인한 뒤 필요한 관계만 작업에 맞게 가져오세요. 오프라인 요청이나 자료 제한이 있으면 로컬 자료만 사용합니다.

## 설치와 검사

Node.js 20 이상이 설치된 프로젝트 폴더에서 실행합니다.

    npx skills add hoonex/gestalt-design-skill --skill gestalt-design
    npm ci
    npm test
    npm run render

npm test는 브라우저 검사기, 레퍼런스 경로, 소개 사이트의 두 화면을 확인합니다. 검사기는 로컬 페이지의 로딩, 키보드 초점, 배치와 상태 변화를 확인할 수 있습니다. 미적 완성도나 독창성을 숫자로 보장하지는 않습니다.

    npm run check -- ./page.html --spec ./checks.json --out gestalt-results/task

## 라이선스

[MIT](../../LICENSE). 소개 사이트의 그림은 이 프로젝트를 위해 제작했습니다. 로컬 서체는 Inter Tight와 Pretendard이며 라이선스는 docs/fonts/에 있습니다.
