# Gestalt Design Skill

[English](../../README.md) · **한국어** · [日本語](../ja/README.md) · [简体中文](../zh-CN/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md)

게슈탈트 시지각 원리를 UI 설계에 쓰는 에이전트 스킬입니다. 같은 콘텐츠와 화면 상태에서 구조가 다른 시안을 비교하고, 선택한 안을 실제 렌더링에서 확인합니다. 디자인 완성도와 조작성을 따로 평가하며, 창의성을 포인트 색이나 장식의 개수로 판단하지 않습니다.

GPT 계열 에이전트를 우선 대상으로 삼았지만 모델이나 실행 환경에 종속되지 않습니다. Variant와 제휴하지 않은 독립 프로젝트이며, Gestalt 모델의 가중치나 내부 구현을 공개 또는 재현하지 않습니다.

## 사용법

에이전트가 스킬을 지원하면 영어 [스킬 폴더](../../skills/gestalt-ui-review) 또는 이 폴더의 [한국어 SKILL.md](SKILL.md)와 [참고자료](references/example.md)를 함께 사용하세요. 한국어판을 설치할 때는 디렉터리 이름을 frontmatter의 name인 `gestalt-ui-review`와 맞추세요. 스킬을 지원하지 않는 에이전트에는 문서 내용을 붙여 넣고 이렇게 요청할 수 있습니다.

> 아래 SKILL.md를 작업 지침으로 사용해 줘. 이 화면의 핵심 과업은 [과업]이고 대상은 [사용자·기기]야. 같은 콘텐츠와 상태에서 구조가 다른 방향 두 가지를 비교하고 이유를 들어 하나를 골라 줘. 구현을 요청한 경우에만 변경하고, 실제 렌더링과 키보드 조작을 확인해 줘. 관찰과 디자인 판단을 나눠 알려 줘.

- [상태별 사례 및 출처](references/example.md)
- [스킬 적용 전후 비교: 과제·화면·검증 한계](../../benchmark/README.md)
- [MIT 라이선스](../../LICENSE)
