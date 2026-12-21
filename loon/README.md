# Loon · macOS / iOS

在两台设备中各添加一次**订阅规则**，选择一个只含美国节点的本地策略组。两台设备可使用不同的策略组名。

```text
https://raw.githubusercontent.com/coder-zhuzm/Yuyin-Rules/main/loon/AI.list
```

使用配置文件时，在现有 `[Remote Rule]` 下加入以下一行，把 `AI-US` 换成本机已有的策略名。Loon 界面添加和配置文件添加只选一种。

```ini
https://raw.githubusercontent.com/coder-zhuzm/Yuyin-Rules/main/loon/AI.list,AI-US
```

- 这是域名列表，不能作为节点订阅或整份配置导入。不需要开启 MitM。
- 先手动刷新一次，再检查 api.openai.com 与 gemini.google.com 的请求记录。若与现有规则冲突，检查本地和插件规则，它们的优先级可能更高。
- 服务器每 5 天检查上游。实际刷新频率由 Loon 管理。禁用这条订阅即可回退。
- [官方订阅规则说明](https://nsloon.app/docs/Rule/sub_rule/) · [匹配顺序](https://nsloon.app/docs/Rule/)
