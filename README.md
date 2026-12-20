# Gestalt Design Skill

[소개 사이트](https://hoonex.github.io/gestalt-design-skill/) · [한국어 안내](i18n/ko/README.md) · [스킬 본문](skills/gestalt-design/SKILL.md)

Gestalt Design Skill helps a coding agent make a visual decision for a particular brief. It can use a supplied screen, a saved UI reference or a detail that feels wrong. References are evidence for the work. They do not become a template.

The gallery shows one brief in two working interfaces. “비 오는 숲의 소리를 직접 섞어 듣고 싶어” becomes a landscape where sound sources live in the scene and a compact field mixer where the four levels can be compared. Both views share the same audio state.

Open **레퍼런스** to search the saved UI directory. Add a note beside a source and copy a request with the selected URLs. The gallery is a local static page and does not call the paid Gestalt API.

## Use it on your project

    $gestalt-design
    이 화면에서 환승할 열차가 헷갈려. 기존 노선 색은 유지하고, 두 열차를 구별하는 방법을 찾아줘.

A new visual direction can start from a sentence, a screenshot or existing work. A small defect can stay within the existing system. The skill keeps those situations separate through judgment rather than a fixed page structure.

## References

The saved [UI reference directory](skills/gestalt-design/references/reference-directory.md) contains product flows, Korean and Japanese sites, controls, motion, typography and visual material. The lookup command ranks useful listings locally.

    npm run refs -- "모바일 예약 시간 선택"
    npm run refs -- --live --images reference-cases "자막 검수 인라인 편집"

The live command fetches public listings and available previews into a new scratch folder. Inspect the individual case before using it. Keep reference captures out of the product and respect offline or source restrictions.

## Install

From a project folder with Node.js 20 or newer:

    npx skills add hoonex/gestalt-design-skill --skill gestalt-design

The skill folder is self-contained. It does not need a Gestalt API key. The optional paid API is a separate workflow that requires the user's explicit request and credentials in their own environment.

## Check a result

Install the development dependency and run the browser checks:

    npm ci
    npm test
    npm run render

npm test checks the portable browser checker, reference routing and the two gallery views. npm run render writes captures to gestalt-results/gallery. The checker can also run against another local page.

    npm run check -- ./page.html --spec ./checks.json --out gestalt-results/task

A check can prove loading, keyboard focus, geometry and state transitions. It cannot assign a taste score or guarantee originality. Read the rendered screen at the intended size.

## License

[MIT](LICENSE). The gallery illustration was generated for this project. Local typefaces are Inter Tight and Pretendard under the licenses in docs/fonts/.
