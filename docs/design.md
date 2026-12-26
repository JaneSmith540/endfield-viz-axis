# 设计与计划

[开发约定](../AGENTS.md)要求每个 PR 只做必要改动，代码和文档保持简洁。

## 分工

TypeScript 负责排轴计算，React 负责编辑和预览。浏览器可独立运行。

Windows 版由 WinForms 和 WebView2 加载本地页面。主窗口与[悬浮条](../desktop/Axis.Desktop/Overlay/)共用桌面程序，无需监听端口。

## [排轴格式 v1](../examples/rotation.v1.json)

文件包含 `version: 1`、`fps: 60` 和动作数组 `steps`。时间从第 0 帧开始，同帧保留录入顺序。

| 字段 | 约定 |
| --- | --- |
| `id` | 轴内唯一的非空字符串 |
| `frame` | 整数，0～216000，60 帧为 1 秒 |
| `lane` | 整数，0～3 对应四名队员 |
| `label`、`key` | 动作名、按键提示，均为非空字符串 |

读写时只保留以上字段。新版本需明确转换规则。

详见[功能范围](features.md)。
