# 게슈탈트

[레퍼런스 비교 도구 열기](https://hoonex.github.io/gestalt-design-skill/) · [English](../../README.md) · [스킬 본문](../../skills/gestalt-design/SKILL.md)

두 화면을 나란히 놓고 참고할 부분을 표시하세요. 원하는 화면만 골라 메모와 함께 코딩 에이전트용 요청문으로 저장할 수 있습니다. 비교 도구는 스킬을 설치하지 않아도 쓸 수 있습니다.

## 바로 비교하기

- [Canva와 Miro](https://hoonex.github.io/gestalt-design-skill/#compare=canva-templates,miro-templates)에서 템플릿 검색창 아래에 무엇을 배치했는지 살펴보세요.
- [Strava와 Headspace](https://hoonex.github.io/gestalt-design-skill/#compare=strava-alerts,headspace-alerts)에서 알림을 허용하거나 나중에 결정하는 방법을 비교해 보세요.
- [Google과 Momondo](https://hoonex.github.io/gestalt-design-skill/#compare=google-dates,momondo-date)에서 날짜를 고를 때 앞뒤 달이 얼마나 보이는지 비교해 보세요.

기본 자료는 [UI-Patterns](https://ui-patterns.com/patterns)가 기록한 웹 화면 23장과 모바일 화면 7장입니다. 당시의 화면이라 현재 제품과 다를 수 있습니다. [사이트 목록 60곳](../../skills/gestalt-design/references/reference-directory.md)은 추가 사례를 찾을 때 씁니다. 사이트의 **화면 추가**를 누르면 출처 링크가 미리 채워집니다.

## 내 작업에 쓰기

1. 앱 이름이나 작업 내용으로 검색하세요. 한 화면을 열면 관련 사례와 함께 볼 수 있습니다. 여러 화면을 직접 고를 때는 각 화면 아래의 **비교**를 누르세요. 내 스크린샷은 **화면 추가**, 드래그, 붙여넣기로 가져올 수 있습니다.
2. **비교함**의 확대 조절기로 크기를 함께 바꾸세요. 이미지를 열고 원하는 위치를 누르면 표시가 남습니다. 긴 캡처는 폭에 맞춰 열리며 화면 안에서 위아래로 스크롤할 수 있습니다. 키보드로는 이미지에 초점을 맞춘 뒤 Enter를 누르고 방향키로 옮깁니다. Shift를 함께 누르면 화면에서 1픽셀씩 움직입니다.
3. 참고할 부분을 적으세요. **요청에 포함**을 해제하면 메모가 비교함에만 남습니다.
4. **작업 요청문**에서 만들 화면과 조건을 적고 결과를 복사하거나 마크다운 파일로 저장하세요. 요청문부터 썼다면 **이 내용으로 찾기**로 자료를 검색할 수 있습니다.

## 작업별로 나눠 쓰기

**비교함 관리**에서 작업 이름을 정하고 새 비교함을 만들 수 있습니다. 비교함마다 선택한 화면, 메모와 요청문이 따로 저장됩니다. 세 장 이상 담았을 때는 **교체**로 나란히 볼 두 화면을 고르세요. 교체하거나 화면을 뺀 직후 **되돌리기**로 원래 순서를 복원할 수 있습니다.

기본 화면 두 장에만 **요청에 포함**을 체크하면 **관리**에서 **두 화면 비교 링크 복사**를 쓸 수 있습니다. 링크에는 두 화면의 ID만 들어갑니다. 링크를 열어 수정하면 새 비교함으로 저장됩니다. 두 탭에서 같은 비교함을 수정할 때는 먼저 저장한 내용과 나중에 편집한 복사본을 각각 보관합니다.

**내 자료**는 비교함끼리 공유합니다. 비교함에서 화면을 빼면 해당 메모가 남아 다시 담을 때 볼 수 있습니다. **내 자료에서 삭제**하면 모든 비교함에서 그 자료와 메모가 함께 지워집니다.

이미지와 북마크는 이 브라우저의 IndexedDB에, 메모와 선택 항목, 요청문은 로컬 저장소에 보관합니다. 사이트 데이터를 지우면 사라집니다. 내 이미지는 요청문에 파일 이름만 들어가므로 필요한 파일을 에이전트에게 따로 첨부하세요. 외부 사이트는 링크를 직접 열 때 접속합니다. 유료 Gestalt API는 호출하지 않습니다.

저장소를 내려받은 뒤 [docs/index.html](../../docs/index.html)을 열어도 쓸 수 있습니다. 로컬 파일과 공개 사이트의 저장 공간은 별개입니다.

## 스킬 설치

Node.js 20 이상이 있는 프로젝트 폴더에서 실행하세요.

    npx skills add hoonex/gestalt-design-skill --skill gestalt-design

복사한 요청문을 붙여넣거나 직접 작업을 설명하세요.

    $gestalt-design
    이 화면에서 환승할 열차가 헷갈려. 기존 노선 색은 유지하고, 두 열차를 구별하는 방법을 찾아줘.

## 저장소에서 검색과 검사 실행하기

    npm run refs -- "모바일 예약 시간 선택"
    npm run refs -- --live --images reference-cases "자막 검수 인라인 편집"
    npm ci
    npm test
    npm run render
    npm run lint

기본 검색은 로컬에서 실행합니다. `--live`를 켜면 공개 목록과 미리보기를 새 임시 폴더에 가져옵니다. 동작을 판단할 때는 원본 사례를 확인하세요. 브라우저 검사에는 Playwright가 실행할 수 있는 브라우저가 필요합니다. 자세한 내용은 [도구 안내](../../scripts/README.md)를 참고하세요.

## 출처

코드에는 [MIT 라이선스](../../LICENSE)를 적용합니다. [UI-Patterns 화면의 출처와 이용 조건](../../docs/reference-cases/CREDITS.md)은 별도로 표시했습니다. [서체 폴더](../../docs/fonts/)에는 Inter Tight와 Pretendard의 라이선스가 있습니다.
