# Yuyin Rules · 余音分流

[![同步状态](https://github.com/coder-zhuzm/Yuyin-Rules/actions/workflows/sync.yml/badge.svg)](https://github.com/coder-zhuzm/Yuyin-Rules/actions/workflows/sync.yml)

同一份 AI 域名清单，生成 Clash Verge Rev 和 Loon 两种订阅格式。只提供规则，不提供节点。请勿提交个人配置、密钥、订阅地址或网关。

| 设备 | 推荐入口 | 更新方式 |
| --- | --- | --- |
| Windows | [Clash Verge 自动版](windows/clash-verge/Yuyin-Auto.js) | 初次粘贴脚本，以后每 5 天由 Mihomo 拉取域名表 |
| macOS / iOS | [Loon 订阅步骤](loon/README.md) · [原始列表](https://raw.githubusercontent.com/coder-zhuzm/Yuyin-Rules/main/loon/AI.list) | 共用同一个链接，刷新时间取决于客户端 |
| Windows 离线备用 | [原版快照](windows/clash-verge/Yuyin-Clash-AI-US.js) | 内置 305 项，不自动更新 |

## Windows

1. 备份原订阅扩展脚本。打开 [自动版源码](https://raw.githubusercontent.com/coder-zhuzm/Yuyin-Rules/main/windows/clash-verge/Yuyin-Auto.js)，复制全文，粘贴到目标订阅的「编辑脚本」。如果已经使用全局扩展脚本，直接替换原版本，两处只保留一份。不要粘贴到 Merge。
2. 保存并使用规则模式。在「代理」里为 **AI · 固定美国** 选一个可用美国节点。脚本按名称识别内联节点，不保证实际地区或固定 IP。未识别到美国节点时，命中列表的请求被拒绝。
3. 在「规则集」检查 `yuyin-ai-http-v1` 已下载且域名数非零。首次拉取失败或无法访问 GitHub Raw 时，请先使用离线版。远程规则未加载时，不能保证 AI 连接的出口。
4. 在「连接」检查新请求。api.openai.com、gemini.google.com、api.githubcopilot.com 应进入美国组。国内 AI 如 DeepSeek、千问、豆包也包含在内。普通 GitHub 和 Google 主域没有整站加入 AI 组。
5. 原默认代理流量交给 **日常 · 海外**，默认使用香港、日本、新加坡和台湾节点按需测延迟。仍可改选原代理组。脚本面向含内联 `proxies` 和 `MATCH` 兜底组的订阅，不覆盖 DNS、TUN 或端口。

规则按域名区分，不能识别同域不同路径。自建网关可在本地的 `extraAI` 中加入域名。需要锁定某个美国节点名称时填写 `pinnedUS`。本地复制的 JavaScript 不会被远程执行或替换，只有域名表自动刷新。恢复旧脚本即可回退。

## 同步与维护

- 从 2026-12-21 起算，每隔 5 天北京时间 04:00 同步一次。GitHub 的定时入口每天只判断日期，非同步日跳过下载、生成和提交。跨月不重置。GitHub 调度可能延迟，公开仓库连续 60 天没有活动可能暂停定时任务。
- [Actions](https://github.com/coder-zhuzm/Yuyin-Rules/actions/workflows/sync.yml) 支持手动运行。同步脚本、测试、Windows 脚本或覆盖列表变更时也会运行。只有输出变化才会提交。客户端下载和仓库更新各有自己的时间表。
- 使用 [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community/tree/master/data) 的指定数据文件。每次读取同一提交的域名数据，不运行上游代码。保留 [上游 MIT 声明](sources/LICENSE.v2fly)。过滤遥测和广告标记，不自动跟随未审核的新 include。Mihomo 有两条额外的服务域名正则，Loon 仅使用精确和后缀规则。
- [补充清单](sources/add.txt) 和 [排除清单](sources/exclude.txt) 一行一个域名，`+.example.com` 匹配主域及子域，`api.example.com` 仅精确匹配。排除按条目精确删除。手工覆盖不要直接写入自动生成的文件。
- 同步时校验域名语法、冲突、关键服务、共享主域、变动规模和双端一致性。失败时保留上个已发布版本。如需回退，可还原对应提交，再修正覆盖清单以避免下次重新引入。

### 本地复现

```sh
git clone --depth=1 --branch master --no-checkout https://github.com/v2fly/domain-list-community.git ../domain-list-community
node scripts/sync.cjs ../domain-list-community
node tests/check.cjs
node tests/online.cjs
```
