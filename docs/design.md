# 设计与计划

## 分工

TypeScript 负责排轴计算，React 负责编辑和预览。浏览器可独立运行。

Windows 版由 WinForms 和 WebView2 加载本地页面。主窗口与[悬浮条](../desktop/Axis.Desktop/Overlay/)共用桌面程序，无需监听端口。

## 共用播放

应用层提供 `playback`，时间轴、音游和悬浮条共用 `rotation`、`frame`、`end` 和 `playing`。

- `setRotation(新轴)` 校验并排序，暂停并回到第 0 帧。
- `toggle()` 播放或暂停，播完后重播。`seek(帧号)` 暂停并定位，传 0 重置。
- `jump(playback, 'previous' | 'next')` 跳到相邻动作帧。同帧算一步。

悬浮条接入约定：换轴时发送 `{ type: 'rotation', rotation }`。播放、暂停或定位时发送进度，如 `{"type":"playback","frame":90,"end":720,"playing":true}`。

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
