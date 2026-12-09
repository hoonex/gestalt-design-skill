# Gestalt Design Skill

[English](../../README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · **简体中文** · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md)

这是一个把格式塔视知觉原理用于 UI 设计的智能体技能。它在相同内容和状态下比较结构不同的方案，并在真实渲染中验证选定方案。完成质感与可用性分开评估，不用强调色或装饰的数量衡量创意。

主要面向 GPT 系列智能体，但不绑定特定模型或运行环境。本项目独立于 Variant，不公开也不复现 Gestalt 模型的权重或内部实现。

## 本次修订

旧版在分组、层级和状态检查上是有效的，但用同一份摘要跑两次，结果收敛成了"只换了颜色的同一骨架"。因此加了两件事。

- **结构分化的强制检查。** 首屏列数、主操作位置、首屏密度、主要交互比喻、容器模型这五个轴，在渲染之前两侧都要填写。相同的轴一律视为尚未设计的轴；再用 390px 和桌面宽度下去掉颜色与圆角的灰度块检验，判断两者是否真是两副骨架。
- **视觉质感与触感的下限。** 用色调和两级阴影做出层级而不是堆边框，同心圆角，带实际数值的字体对比，非白底上的一个材料色，按下去会陷的控件。编辑式、仪表式、触感液态三种主张，各自说明会改变字体、构图、密度、图像和交互中的哪些。另外加了反趋同规则：列出这份需求会自己产生的默认套路，凡留下来的都要给一句理由。
- **禁用四种 AI 默认套路。** 标题上方的小标签、标题里的斜体词、装饰性 `01, 02, 03` 节编号、按钮和链接末尾的 `→`/`↗`，在 Contra Labs 的 Frontier Design 基准里远比人做的页面常见于 AI 页面。要保留，就得用一句话说明它在这一屏的作用。

仓库自己的落地页也用修订版技能重做了一遍。同样的文案、同样的导入失败状态，比较了基准与两个方向，两者的骨架本来就不同。[落地页对比](../../docs/compare/site-revamp/index.html) · [截图](../../screenshots/) · [打开站点](https://hoonex.github.io/gestalt-design-skill/)

![1440 像素下的当前落地页：同一块十二行设置界面，用四个知覚线索切换](../../screenshots/desktop.png)

这是一次演示，不是测量结果：两个方向由同一个智能体画出，又由它选了一个。 当前页面把那个导入演示换成了可切换的知觉面板，所以截图是后来的状态，比较页保留第一次的方案。

实用主题的对比也重做了一版：四家门店的结算控制台，同一份需求做了两次。不用技能的版本仍是常见的 AI 落地页；用了技能的版本可以直接操作关账表。[对比这两个页面](https://hoonex.github.io/gestalt-design-skill/compare/) · [参考来源与验证记录](../../docs/compare/notes.md)

## 使用方法

智能体若支持技能，可使用英文[技能目录](../../skills/gestalt-ui-review)，或使用当前目录中的[简体中文 SKILL.md](SKILL.md)和[参考资料](references/example.md)。安装中文版时，把目录名设为 frontmatter 的 name 值 `gestalt-ui-review`。对于不支持技能的智能体，可以粘贴文档内容后这样提问：

> 请把下面的 SKILL.md 作为工作指南。本界面的关键任务是［任务］，面向［用户与设备］。请用相同的内容和状态比较两个结构不同的方向，说明理由并选一个。先填五轴结构分化表，再用去掉颜色的灰度版确认两副骨架确实不同。只在我要求实现时修改，并检查渲染结果和键盘操作。请把观察结果与设计判断分开说明。

- [参考方向与出处](references/example.md)
- [评审指南](references/review-playbook.md) · [画面评审循环](references/visual-review.md)
- [使用与不使用技能的对比：任务、画面与验证局限](../../benchmark/README.md)
- [MIT 许可证](../../LICENSE)

## 审计与配方

提示词告诉代理该看什么。下面两件事告诉它文件已经在做什么、画面实际在做什么。

```sh
node scripts/audit.mjs page.html            # 静态检查（无依赖）
node scripts/audit.mjs page.html --render   # 实测检查（Playwright + Chromium）
```

它统计上面四种习惯，并指出没有收敛的配色、全站唯一的圆角、差一级的字号、布局属性过渡、被移除的焦点环、只在悬停出现的关闭按钮、低于 4.5:1 的对比度，以及小于 24px 和 44px 的控件。在本仓库的基准页上，它复现了公开数字（7、1、3、5；使用技能后为 0、0、0、0），并补上基准没数的项目。[`scripts/README.md`](../../scripts/README.md) 列出全部检查与限制，[`scripts/measure.js`](../../scripts/measure.js) 是可在任何浏览器中使用的实测部分。

边缘细节现在有可运行的代码：[光学内边距与胶囊两端](../../recipes/optical-padding.css)、[三步嵌套圆角](../../recipes/nested-corners.css)、[覆盖死区和圆端的命中区域](../../recipes/nav-hit-area.css)、[纯 CSS 文件夹标签](../../recipes/folder-tabs.css)、[永不隐藏的破坏性控件](../../recipes/destructive-close.css)、[带 50ms 停顿的安全多边形](../../recipes/safe-polygon.js)。出处与算式见[参考资料](references/ariakit-patterns.md)。

两者都不能代替看渲染结果。干净的结果只是它所执行检查的证据。
