# Yuyin Rules · 余音分流

Windows 使用 Clash Verge Rev。macOS 和 iOS 的 Loon 规则将在同一个仓库维护。仓库只保存可复用的规则，不保存个人订阅或节点。

| 平台 | 入口 | 状态 |
| --- | --- | --- |
| Windows | [Clash Verge Rev 扩展脚本](windows/clash-verge/Yuyin-Clash-AI-US.js) | 可用 |
| macOS / iOS | [Loon 说明](loon/README.md) | 预留，暂未提供规则 |

## Windows 使用方法

1. 打开 Clash Verge Rev，备份目标订阅的原扩展脚本。
2. 在上方脚本页面选择 **Raw**，复制完整代码。进入「订阅」→ 右键目标订阅 →「编辑脚本」，替换默认模板后保存。若使用全局扩展脚本，所有订阅都会受影响。两处只选一处。
3. 使用规则模式。在「代理」→「AI · 固定美国」中手选一个可用美国节点。
4. 在「连接」检查新请求的策略链。预期 api.openai.com、gemini.google.com 和 api.githubcopilot.com 进入 AI 组。普通 GitHub 页面沿用原规则，原默认代理流量改交日常组。
5. 回退时恢复原来的脚本并保存。脚本不会改写 TUN、DNS、端口或节点凭据。

## 分流行为

- **AI · 固定美国** 仅匹配名称以美国地区标记开头的内联节点。没有匹配项时拒绝命中清单的请求。节点名称不能保证真实出口国家或固定 IP。千问、豆包、DeepSeek 等国内 AI 也在清单内。
- **日常 · 海外** 默认使用「亚洲 · 自动」。香港、日本、新加坡和台湾节点按需测延迟，间隔 600 秒，容差 80 毫秒。也可手动选原代理组。脚本仅在原配置提供匹配的兜底策略组和亚洲节点时创建这两组。
- 适配 `proxies` 内联节点和 `MATCH` 兜底组。仅使用 `proxy-providers` 的订阅不能在脚本执行时枚举到美国节点。
- 匹配依据是域名。共享登录服务、同域名下的不同网页路径和自建中转地址可能无法区分。仅在本地副本中设置 `extraAI` 或 `pinnedUS`。

## 维护与同步

编辑 [脚本](windows/clash-verge/Yuyin-Clash-AI-US.js) 的域名清单后，在仓库根目录运行 `node tests/check.cjs`，无需安装依赖。测试使用虚构节点，覆盖 AI、日常、直连、拦截和无美国节点的情况。

GitHub 保存版本，客户端不会自动更新粘贴的脚本。私有仓库的 Raw 链接不适合直接作为长期订阅地址。请通过已登录的 GitHub 客户端拉取更新，不要将访问令牌放进配置或链接。

## 来源

域名基于 [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community/tree/master/data) 的 category-ai-!cn、category-ai-cn 和相关子表筛选，补充了常用 API。脚本末尾保留上游 MIT 声明。参考 [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat)、[Clash Verge Rev 扩展说明](https://www.clashverge.dev/guide/extend.html) 和 [Mihomo 路由规则](https://wiki.metacubex.one/config/rules/)。
