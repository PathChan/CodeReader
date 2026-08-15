# client UI

浏览器端界面。`inject` 只能包含 `slots`，工作区服务用 `ctx.get('workspaces')` 读取。

- `plugin.ts` — 文件夹行「打开文件」、拦截 `openPath`、Agent 生成时只读、注册设置与画板
- `views.ts` — 文件树、多标签编辑器（Ctrl+S 真正写盘）、终端、画板折叠
- `file-icons.ts` — VS Code 文件树 Seti 图标
- `prefs.ts` — 默认打开方式与编辑器主题（深色 / 浅色 / 跟随Harness，localStorage）
- `settings-page.ts` — 文件树设置页
- `design-system.ts` — 样式
- `highlight.ts` — 简易语法高亮
