# client UI

浏览器端界面。`inject` 只能包含 `slots`，工作区服务用 `ctx.get('workspaces')` 读取。

- `plugin.ts` — 文件夹行「打开文件」、拦截 `openPath`、Agent 生成时只读、注册设置与画板、@ 菜单、引用 chip 来源注册
- `views.ts` — 文件树、多标签编辑器（Ctrl+S 真正写盘）、终端、画板折叠
- `composer.ts` — 输入框唯一写入口：草稿读写走 `conversation.input.dock` 的 `input`/`inputActions` 桥；引用落成输入框里的 chip，插不进去才退回 `<file>`/`<sel>` 文本标签；含会话切回时的标签「重新变回 chip」
- `reference-codec.ts` — 引用登记表（ref → 标签文本 + 来源信息）与注册到 `ctx.inputTriggers` 的编解码来源（提交时把 chip 还原成模型文本，chip 被点击时转给 `reference-preview.ts`）
- `reference-preview.ts` — 悬停 chip/tag 显示原文浮层，点击定位（AI 回复 → 高亮原文段落；画板/文件 → 在画板打开并选中行）
- `composer-ui.ts` / `mention-menu.ts` / `conversation-ui.ts` — 无壳输入桥 + 画板选区「添加到对话框」、@ 菜单、对话气泡把 `<file>`/`<sel>` 换成 tag
- `file-icons.ts` — VS Code 文件树 Seti 图标
- `prefs.ts` — 默认打开方式与编辑器主题（深色 / 浅色 / 跟随Harness，localStorage）
- `settings-page.ts` — 文件树设置页、手机批准配对
- `design-system.ts` — 样式
- `highlight.ts` — 简易语法高亮

## 输入框约束（改这里之前先读）

DSH 的输入框是 Lexical 富文本（`[data-composer-input]`），不是 textarea：

- 草稿只有一条通道 `input.draft` + `inputActions.setDraft`，由无壳组件 `ComposerBridge`（挂在 `conversation.input.dock`）绑定成 `composerBridge`。不要再用 `document.querySelector('[data-composer-card] textarea')` 读草稿或量位置：那里没有 textarea，读出来是空串、量出来是 0。
- **引用只有一套 UI**：输入框里的 chip（DSH 渲染）。不要再往输入框上方加第二套标签栏——那会和 chip 重复。
- 插 chip：先 `inputActions.captureInsertion()` 拿光标跨度，再在会话作用域（`sessions.scope(sessionId)`）派发 `slash/input-insert-reference`，`source` 用 `reference-codec.ts` 的 `CHIP_SOURCE`；提交时由该来源的 `codec.serialize` 还原成标签文本。
- **回显**：会话切走再切回来时，DSH 会用草稿投影（chip 已经是文本）重新 `setDraft`，chip 会消失。`rechipComposerTags()` 在草稿里出现未覆盖的标签、且当前没有任何 chip 时，从右往左把标签换回 chip——右侧改动不影响左侧偏移，所以只能从右往左，且只在整份草稿被拍平时做。
- 悬停预览与点击定位统一走 `reference-preview.ts`：气泡 tag 从 `data-wf-*` 读来源，输入框 chip 靠「chip 节点与 `input.occurrences` 同序」按 ref 反查登记表。
