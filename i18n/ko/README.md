# 게슈탈트 디자인

[예제 직접 써 보기](https://hoonex.github.io/gestalt-design-skill/) · [English](../../README.md) · [스킬 원문](../../skills/gestalt-design/SKILL.md) · [검사 옵션](../../skills/gestalt-design/references/check.md)

무엇을 한눈에 비교해야 하는지, 어디에 먼저 시선이 가야 하는지, 조작한 뒤에도 어떤 정보가 남아야 하는지부터 따져서 화면을 만듭니다. 배경색과 글꼴, 화면 배치는 프로젝트에 맞게 고릅니다. 꼭 지켜야 하는 동작이나 배치에는 브라우저 검사를 붙일 수 있습니다.

<p>
  <a href="https://hoonex.github.io/gestalt-design-skill/#orbit"><img width="32%" alt="궤도 전시 포스터" src="../../previews/orbit.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#pulse"><img width="32%" alt="펄스 8 리듬 머신" src="../../previews/pulse.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#pickup"><img width="32%" alt="모란 꽃집 픽업 관리" src="../../previews/pickup.png"></a>
</p>

각 화면을 직접 써 보세요. **요청과 검사**를 누르면 처음 요청한 내용과 화면을 그렇게 만든 이유, 실제 검사 조건을 볼 수 있습니다. 전시와 주문은 시연용이며 모든 예제는 로컬에서도 열립니다.

## 이렇게 요청해 보세요

> $gestalt-design으로 상영 시간표를 처음부터 다시 만들어 줘. 영화와 예매 기능은 유지해. 독립영화관에서 나눠주는 인쇄물 같은 분위기였으면 좋겠어. 휴대폰에서 같은 영화의 시간대를 비교할 수 있어야 해.

> $gestalt-design으로 360px에서 마지막 회차가 가려지는 문제만 고쳐 줘. 지금 색과 버튼 모양은 유지해. 키보드로 회차를 선택한 뒤에도 날짜가 남아 있는지 확인해 줘.

처음 요청은 구성을 새로 정할 여지가 큽니다. 두 번째 요청은 문제가 생긴 곳과 그 주변 상태를 집중해서 확인합니다. 평가만 필요하면 수정을 맡기지 않고 검토만 요청할 수 있습니다.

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
| [궤도](https://hoonex.github.io/gestalt-design-skill/#orbit) | 손으로 작품을 돌리고 관람 안내를 연 뒤 Esc로 닫기 | [동작 줄이기와 초점 복귀](../../docs/work/orbit.json) · `--reduced-motion` 사용 |
| [펄스 8](https://hoonex.github.io/gestalt-design-skill/#pulse) | 킥을 추가하고 템포를 바꾼 뒤 패턴을 비우고 되돌리기 | [연주 상태와 패턴](../../docs/work/pulse.json) |
| [모란 꽃집](https://hoonex.github.io/gestalt-design-skill/#pickup) | 이수민을 찾아 427번 주문만 수령 처리한 뒤 취소하기 | [주문 구별과 검색어 유지](../../docs/work/pickup.json) |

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

[이전 스킬·번역·예제·도구](https://github.com/hoonex/gestalt-design-skill/tree/fb6bef67193f104bc1911239e4f6df019e9f4fe3) · [MIT](../../LICENSE) · [Inter Tight](../../docs/fonts/inter-tight-LICENSE.txt) · [Pretendard](../../docs/fonts/pretendard-LICENSE.txt)
