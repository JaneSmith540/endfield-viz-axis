# 排轴与战斗辅助调研

**建议先做音游练习和手动跟轴。** 练习看按键时机，实战看技能能否放出。两者不能用同一种判定。

| 参考 | 已有能力 | 对我们的启发 |
| --- | --- | --- |
| [可视化排轴器](https://hsdsdb.github.io/-/) | 编辑技能顺序、分享轴、局内悬浮显示 | 同一条轴用于练习和实战 |
| [Endaxis](https://github.com/Lieyuan621/Endaxis) | 逐帧编排，导入按键录制 | 保留原始帧号，不强行把技能移到鼓点上 |
| [EndHud](https://github.com/Nedlitex/EndHud) | 从画面判断技能是否可用、哪些步骤已完成 | 区分「轮到这步」和「这步能放」 |
| [MaaEnd v3.7.0](https://github.com/MaaEnd/MaaEnd/blob/v3.7.0/docs/zh_cn/developers/components/auto-fight.md#L70-L93) | 自动普攻、闪避、锁敌、打断蓄力、低血量换人，也能按轴放技能 | 战斗节奏会变，必须能停轴和恢复 |

## MaaEnd 的排轴能做到哪一步

它能读取 Endaxis 数据码，按轴释放战技和终结技。技力不足、终结技未就绪或丢失目标时会等。连携看画面提示，不能按关卡或阵容自动换轴。[调度代码](https://github.com/MaaEnd/MaaEnd/blob/v3.7.0/agent/go-service/autofight/autofight.go#L802-L857)

例如第 6 秒该放战技，实际第 8 秒才有技力。首版让玩家暂停两秒再继续，后续再评估识别技力并自动等候。

调研依据为公开文档和源码，未实机测试。
