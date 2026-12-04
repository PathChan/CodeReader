# DSH 批准（独立安卓小应用）

只做一件事：电脑上的 DSH 有命令需要人批准时，弹出通知；点击通知后出现覆盖其他 App 的悬浮框，显示命令详情，可「批准」或「拒绝」。

本目录与仓库里的 `androidMobile/`（CodingWeb 对话客户端）无关。

## 运行

```powershell
cd d:\Codes\iFollowWorld\CodingWeb\dsh-workspace-files\android-approve
flutter pub get
flutter run
```

电脑需已启动带 CodeReader 插件的 `npx @deepseek-ai/dsh web`。在 DSH 设置的「文件树设置 → 手机批准」复制地址（如 `http://192.168.1.8:18765`）和配对密钥。

请开启：

- 通知权限
- 显示在其他应用上层（否则只能点通知后看到批准框，无法盖在其他 App 上）
