# 게슈탈트 디자인

[예제 직접 써 보기](https://hoonex.github.io/gestalt-design-skill/) · [English](../../README.md) · [스킬 원문](../../skills/gestalt-design/SKILL.md) · [검사 옵션](../../skills/gestalt-design/references/check.md)

새 화면을 만들 때 에이전트가 먼저 [UI 레퍼런스 60곳](../../skills/gestalt-design/references/reference-directory.md)에서 작업에 맞는 사례를 찾습니다. 개별 화면을 열어 배치와 조작 방식을 확인한 뒤 내 작업에서 무엇을 바꾸고 어떤 부분을 버릴지 정합니다.

[![가게 세 곳의 간판을 누를 수 있는 게슈탈트 거리](../../previews/street.png)](https://hoonex.github.io/gestalt-design-skill/)

첫 화면의 **UI 레퍼런스**에서 가게를 고르는 방식을 어떻게 정했는지 확인할 수 있습니다. 가게를 열고 **설계 노트**를 누르면 참고한 화면과 적용한 결정, 실제 테스트를 볼 수 있습니다. 세 가게는 모두 가상이며 로컬 파일로도 작동합니다.

<p>
  <a href="https://hoonex.github.io/gestalt-design-skill/#key"><img width="32%" alt="대광열쇠 각인 도안" src="../../previews/key.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#match"><img width="32%" alt="청운탁구장 점수판" src="../../previews/match.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#hem"><img width="32%" alt="미진옷수선 기장 조절" src="../../previews/hem.png"></a>
</p>

## 이렇게 요청해 보세요

> $gestalt-design으로 상영 시간표를 처음부터 다시 만들어 줘. 영화와 예매 기능은 유지해. 독립영화관에서 나눠주는 인쇄물 같은 분위기였으면 좋겠어. 휴대폰에서 같은 영화의 시간대를 비교할 수 있어야 해.

> $gestalt-design으로 360px에서 마지막 회차가 가려지는 문제만 고쳐 줘. 지금 색과 버튼 모양은 유지해. 키보드로 회차를 선택한 뒤에도 날짜가 남아 있는지 확인해 줘.

처음 요청은 구성을 새로 정할 여지가 큽니다. 두 번째 요청은 문제가 생긴 곳과 그 주변 상태를 집중해서 확인합니다. 평가만 필요하면 수정을 맡기지 않고 검토만 요청할 수 있습니다.

## 레퍼런스 탐색

새 디자인을 요청하면 레퍼런스를 찾아 달라는 말을 덧붙일 필요가 없습니다. 기존 화면의 작은 오류를 고칠 때는 같은 제품에서 정상 작동하는 화면을 우선합니다. 웹을 쓸 수 없거나 요청에서 제외했다면 로컬 자료를 사용하고 확인하지 못한 부분을 밝힙니다.

도구만 실행할 수도 있습니다. 저장소 폴더에서 Node.js 20 이상을 사용합니다. 패키지 설치는 필요 없습니다.

```sh
npm run refs -- "재고 관리 표 필터"
npm run refs -- --live "모바일 예약 시간 선택" --images booking-refs
```

첫 명령은 인터넷을 쓰지 않고 후보를 고릅니다. 두 번째 명령은 공개 목록에서 개별 화면 주소를 찾고, 제공되는 미리보기를 새 폴더에 저장합니다. 자동 추출을 지원하는 곳은 9곳이며, 나머지는 작업에 맞춰 직접 살펴볼 링크로 제안합니다. 검색어는 로컬에서만 사용합니다. 저장한 자료는 검토용입니다.

`--list`로 작업 종류를 살펴보고, 분류가 어긋나면 `--topic nav`처럼 직접 정할 수 있습니다. `--offset 3`을 붙이면 다음 후보를 봅니다. 후보 목록을 얻었다고 화면을 검토한 것은 아닙니다. 실제로 본 사례와 반영한 선택을 작업 기록이나 결과 설명에 남깁니다.

## 설치

[스킬 폴더](../../skills/gestalt-design)를 통째로 에이전트의 스킬 경로에 복사합니다. 스킬만 쓸 때는 별도 프로그램을 설치할 필요가 없습니다. [소개 사이트](https://hoonex.github.io/gestalt-design-skill/)의 **설치하기**에서 환경에 맞는 명령어를 복사할 수 있습니다.

Windows에서 Codex에 처음 설치할 때는 Git이 설치된 상태에서 빈 폴더를 열고 PowerShell에서 실행하세요.

```powershell
& {
  $ErrorActionPreference = "Stop"
  $dir = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { "$HOME/.codex" }
  if (Test-Path -LiteralPath "$dir/skills/gestalt-design") { throw "Already installed" }
  git clone --depth 1 https://github.com/hoonex/gestalt-design-skill.git
  if ($LASTEXITCODE) { throw "Clone failed" }
  New-Item -ItemType Directory -Force "$dir/skills" | Out-Null
  Copy-Item -Recurse gestalt-design-skill/skills/gestalt-design "$dir/skills/"
}
```

설치 후 새 세션에서 `$gestalt-design`을 불러 보세요. 기존 설치를 바꾸려면 로컬 변경을 확인하고 스킬 경로 밖에 이전 폴더를 백업한 뒤 새 폴더로 교체하세요. 이전에 설치한 검토용 스킬이나 번역본이 있다면 지침이 겹치는지도 확인하세요.

## 검사 프로그램만 쓰기

저장소 폴더에서 Node.js 20 이상과 Chrome, Edge 또는 Playwright Chromium을 사용합니다. 지원하는 브라우저가 없다면 `npm ci`를 한 뒤 `npx playwright install chromium`을 실행하세요.

```sh
npm ci
npm run demo
```

`gestalt-results` 아래 각 예제 폴더의 `index.html`에서 휴대폰과 PC 화면, 검사 내용과 결과를 함께 볼 수 있습니다.

| 예제 | 직접 해 볼 일 | 검사 파일 |
| --- | --- | --- |
| [대광열쇠](https://hoonex.github.io/gestalt-design-skill/#key) | 이름과 호실을 입력하고 문양을 바꾼 뒤 도안 저장 | [입력 보존과 초기화](../../docs/work/key.json) |
| [청운탁구장](https://hoonex.github.io/gestalt-design-skill/#match) | 득점한 쪽을 누르고 마지막 점수 취소 | [서브 교대와 되돌리기](../../docs/work/match.json) |
| [미진옷수선](https://hoonex.github.io/gestalt-design-skill/#hem) | 밑단을 끌어 올리고 완성 기장이 적힌 메모 복사 | [측정값과 입력 오류](../../docs/work/hem.json) |

다른 프로젝트라면 바뀌면 안 되는 조건을 먼저 파일에 적습니다. 예를 들어 아래 검사는 예약 날짜를 선택한 뒤에도 검색어가 남는지 확인합니다. 선택자는 실제 화면에 맞게 고치세요.

```json
{
  "viewports": [[360, 740], [1280, 800]],
  "steps": [
    { "name": "영화 찾기", "fill": ["#search", "바다"], "usable": ["#last-date"] },
    { "name": "날짜 선택", "click": "#last-date", "value": [["#search", "바다"]], "text": [["#selection", "31일"]] }
  ]
}
```

```sh
npm run check -- http://localhost:5173 --spec ./checks.json --out gestalt-results/task
```

이 명령을 프로젝트 테스트에 넣으면 다음 요청에 같은 설명을 반복하지 않아도 됩니다. 요구사항 파일을 생략하면 로딩, 스크립트 오류, 리소스 요청 실패와 가로 넘침을 검사합니다. 종료 코드 0은 통과, 1은 검사 실패, 2는 잘못된 입력이나 실행 중단입니다.

실제 클릭과 입력이 일어나므로 테스트 데이터로 실행하세요. 캡처와 보고서에 화면 속 개인정보가 들어갈 수 있습니다. 완성도와 독창성은 직접 판단하세요. [도구별 한계](../../scripts/README.md)도 확인할 수 있습니다.

[이전 스킬·번역·예제·도구](https://github.com/hoonex/gestalt-design-skill/tree/fb6bef67193f104bc1911239e4f6df019e9f4fe3) · [MIT](../../LICENSE) · [Inter Tight](../../docs/fonts/inter-tight-LICENSE.txt) · [Pretendard](../../docs/fonts/pretendard-LICENSE.txt) · [Oleo Script](../../docs/fonts/oleoscript-OFL.txt) · [Black Han Sans](../../docs/fonts/blackhansans-OFL.txt) · [Anton](../../docs/fonts/anton-OFL.txt) · [Gowun Batang](../../docs/fonts/gowunbatang-OFL.txt)

거리와 가게에 쓴 이미지는 이 예제를 위해 생성했습니다. 외부 UI 자료는 원본 링크로 연결했습니다.
