# 设计与计划

每个 PR 只做必要的最小改动。代码和文档保持简洁。详见[协作规范](../AGENTS.md)。

## 分工

TypeScript 负责排轴计算，React 负责编辑和预览。浏览器可独立运行。

Windows 版由 WinForms 和 WebView2 加载本地页面。主窗口与[悬浮条](../desktop/Axis.Desktop/Overlay/)共用桌面程序，无需监听端口。

## 共用播放

应用只创建一次 `usePlayback`，各模块共用 [Playback](../src/core/index.ts)。

- 编辑器调用 `setRotation(新轴)`。校验、排序后暂停并回到第 0 帧。
- 时间轴、练习页和悬浮条读取 `rotation`、`frame`、`end`、`playing`。
- `send` 接受 `play`、`pause`、`reset`、`previous`、`next` 或 `{ seek: 90 }`。定位和跳步会暂停，同帧算一步。播完再播放从头开始。

接入悬浮条时，换轴发送 `{ type: 'rotation', rotation }`。开始、暂停或跳转时发送进度，悬浮条按帧率推算中间帧。

```json
{"type":"playback","frame":90,"end":720,"playing":true}
```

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
