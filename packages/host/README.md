# host

列出、读取并写回指定工作区目录，并在该目录执行终端命令。路由前缀：`/dsh-files`。

- `GET /dsh-files/tree`
- `POST /dsh-files/search` — 按**文件名**广度搜索（NDJSON 先推根目录命中，再追加子目录；跳过 `node_modules`、`vscode`、`.node-gyp` 等）
- `POST /dsh-files/file` / `POST /dsh-files/save`
- `POST /dsh-files/open-system` — 用操作系统默认程序打开文件
- `GET|POST /dsh-files/terminal`
- `GET /dsh-files/approve` — 本机设置页读取局域网批准端口、地址与配对密钥
- `approval-bridge.ts` — 监听 `approval/request`，在 `0.0.0.0:18765` 向手机推送待批准命令（SSE `/events`，决定 `POST /decide`）
