# host

列出、读取并写回指定工作区目录，并在该目录执行终端命令。路由前缀：`/dsh-files`。

- `GET /dsh-files/tree`
- `POST /dsh-files/file` / `POST /dsh-files/save`
- `POST /dsh-files/open-system` — 用操作系统默认程序打开文件
- `GET|POST /dsh-files/terminal`
