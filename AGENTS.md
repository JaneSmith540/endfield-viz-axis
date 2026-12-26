# 协作规范

- 每个 PR 只做当前任务必需的最小改动，不夹带无关重构或格式调整。
- 代码、文档和沟通保持简洁，只写必要内容。

## 分支与 PR

从 `master` 新建任务分支，一支一事。任务名用小写英文，单词之间用 `-`。

| 用途 | 分支 | PR 标题 |
| --- | --- | --- |
| 修复 | `fix/playback-offset` | `fix: 修正播放偏移` |
| 功能 | `feature/drag-step` | `feat: 支持拖动动作` |
| 文档 | `docs/quick-start` | `docs: 补充启动说明` |
| 测试 | `test/pause` | `test: 覆盖暂停恢复` |
| 重构 | `refactor/timeline` | `refactor: 拆分时间轴组件` |
| 维护 | `chore/ci` | `chore: 更新 CI` |

- 标题用半角冒号加空格。可写范围，如 `fix(时间轴): 修正播放偏移`。不兼容改动在冒号前加 `!`。
- PR 默认合入 `master`。按模板填写「变更」和「验证」，写明原因、改动和实测结果。未验证时说明原因。
- Issue 标题用 `[Bug] 问题描述` 或 `[Feature] 功能建议`。
