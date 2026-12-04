# Gestalt Design Skill

[English](../../README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · **简体中文** · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md)

这是一项将格式塔视觉知觉原理用于 UI 设计的智能体技能。它在内容和状态一致的情况下比较结构不同的方案，再检查选定方案的真实渲染效果。它将设计质感与操作性分开评估，不用高亮色或装饰的数量衡量创意。

主要面向 GPT 系列智能体，但不绑定特定模型或运行环境。本项目独立于 Variant，并非官方项目，不公开也不复现 Gestalt 模型权重或内部实现。

## 使用方法

智能体若支持技能，可使用英文[技能目录](../../skills/gestalt-ui-review)，或使用当前目录中的[简体中文 SKILL.md](SKILL.md)和[参考资料](references/example.md)。安装中文版时，将目录名设为 frontmatter 的 name 值 `gestalt-ui-review`。对于不支持技能的智能体，可以粘贴文档内容后这样提问：

> 请把下面的 SKILL.md 作为工作指南。本界面的关键任务是［任务］，面向［用户与设备］。请用相同的内容和状态比较两个结构不同的方案，选择一个并说明理由。只在我要求实现时修改，并检查渲染结果和键盘操作。请将观察结果与设计判断分开说明。

- [不同状态下的案例与来源](references/example.md)
- [使用与不使用技能的对比：任务、画面与验证局限](../../benchmark/README.md)
- [MIT 许可证](../../LICENSE)
