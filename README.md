# 终末地可视化排轴器

在时间轴上预演四人队伍的技能顺序。当前可播放、暂停、重置，点击动作可跳到对应帧。编辑功能待开发。

## 运行

使用 Node.js 24。桌面版另需 Windows、.NET 10 SDK 和 WebView2 运行时。

Windows 下双击 [script/start.cmd](script/start.cmd) 启动桌面版。首次运行需联网安装依赖。

```powershell
npm.cmd ci           # 安装依赖
npm.cmd run dev      # 浏览器预览
npm.cmd run desktop  # 构建并打开桌面版
npm.cmd run check    # 单元测试、类型检查和前端构建
```

## 目录

| 路径 | 用途 |
| --- | --- |
| [src/core](src/core/) | 排轴数据与校验 |
| [src/features/timeline](src/features/timeline/) | 时间轴与播放控制 |
| [desktop](desktop/) | Windows 桌面程序 |
| [examples](examples/) | 虚构的示例轴 |
| [tests](tests/) | 单元测试 |

[功能范围](docs/features.md) · [调研](docs/research.md) · [技术设计](docs/design.md) · [Apache-2.0](LICENSE)

非官方项目，与游戏发行方无关。请遵守游戏规则，使用第三方工具可能存在账号风险。
