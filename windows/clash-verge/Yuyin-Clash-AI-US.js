/*
 * 余音 · Clash Verge Rev 订阅扩展脚本   2026-12-21
 * 订阅 → 右键当前订阅 → 编辑脚本，粘贴全文后保存，使用规则模式。
 * AI 手选美国节点。没有匹配的美国节点时拒绝命中请求。其他代理流量默认亚洲自动。
 * 不改 DNS、TUN、端口、节点或凭据。适配含内联 proxies 和 MATCH 策略组的订阅。
 * 数据取自 https://github.com/v2fly/domain-list-community/tree/master/data
 * category-ai-!cn、category-ai-cn 和相关子表，经筛选、去重并补充 API。离线快照。
 * 恢复方法：还原原来的订阅脚本。若原脚本为空模板，改为 function main(config) { return config; }
 */
function main(config) {
  // 自建网关在这里加域名，例如 ["llm.example.com"]。不要填 URL、密钥或共享主域。
  var extraAI = [];
  // 留空时在界面手选。若填写节点全名，找不到该美国节点时会拒绝 AI 请求。
  var pinnedUS = "";
  var AI = "AI · 固定美国", DAILY = "日常 · 海外", ASIA = "亚洲 · 自动";
  var id = "yuyin-ai-domains-v1";
  var nodes = config.proxies || [], groups = config["proxy-groups"] || [];
  var rules = config.rules || [], providers = config["rule-providers"] || {};
  var has = function (arr, name) { return arr.indexOf(name) >= 0; };
  var names = groups.map(function (g) { return g.name; });
  if (providers[id] && has(names, AI) && has(rules, "RULE-SET," + id + "," + AI)) return config;
  var us = [], asia = [];
  var usLabel = /^(?:🇺🇸\s*|美国|美國|美区|美西|美东|美東|洛杉矶|洛杉磯|圣何塞|聖荷西|西雅图|纽约|紐約|(?:US|USA|United States)(?=$|[^a-z]))/i;
  var asiaLabel = /^(?:🇭🇰|🇯🇵|🇸🇬|🇹🇼|香港|日本|新加坡|台湾|台灣|臺灣|东京|東京|大阪|(?:HK|JP|SG|TW|Hong Kong|Japan|Singapore|Taiwan)(?=$|[^a-z]))/i;
  nodes.forEach(function (p) {
    var n = p.name || "";
    if (!n || /^(direct|reject|reject-drop|dns|compatible)$/i.test(p.type || "")) return;
    if (/剩余|到期|重置|官网|订阅|套餐|流量用尽|过期|expire|traffic left/i.test(n)) return;
    var label = n.trim().replace(/^[【[(\s]+/, "");
    if (usLabel.test(label) && !/香港|日本|新加坡|台湾|台灣|🇭🇰|🇯🇵|🇸🇬|🇹🇼/.test(label)) {
      if ((!pinnedUS || pinnedUS === n) && !has(us, n)) us.push(n);
    } else if (asiaLabel.test(label) && !has(asia, n)) asia.push(n);
  });
  if (providers[id] || [AI, DAILY, ASIA].some(function (g) {
    return has(names, g) || nodes.some(function (p) { return p.name === g; });
  })) throw new Error("余音分流组或规则集重名，请检查其他扩展脚本。");

  var list = [
    "+.agentclientprotocol.com",
    "+.ai-gateway.vercel.com",
    "+.ai-gateway.vercel.sh",
    "+.ai.meta.com",
    "+.ai.studio",
    "+.aicode.googleapis.com",
    "+.aida.googleapis.com",
    "+.aidemos.meta.com",
    "+.aihubmix.com",
    "+.aiplatform.googleapis.com",
    "+.aisandbox-pa.googleapis.com",
    "+.aistudio.google.com",
    "+.ant.dev",
    "+.anthropic.com",
    "+.anthropic.team",
    "+.antigravity-unleash.goog",
    "+.antigravity.google",
    "+.antigravity.google.com",
    "+.antspace.dev",
    "+.anythingllm.com",
    "+.arena.ai",
    "+.ark.ap-southeast.bytepluses.com",
    "+.ark.cn-beijing.volces.com",
    "+.artificialanalysis.ai",
    "+.baichuan-ai.com",
    "+.bailian.console.aliyun.com",
    "+.bard.google.com",
    "+.bigmodel.cn",
    "+.bolt.new",
    "+.cerebras.ai",
    "+.chat.com",
    "+.chatbotclaude.com",
    "+.chatglm.cn",
    "+.chatgpt.com",
    "+.chatgpt.livekit.cloud",
    "+.chatgpt.site",
    "+.chatgptusercontent.com",
    "+.chutes.ai",
    "+.cici.com",
    "+.ciciai.com",
    "+.ciciaicdn.com",
    "+.clau.de",
    "+.claude.ai",
    "+.claude.app",
    "+.claude.com",
    "+.claude.dev",
    "+.claude.new",
    "+.claude.site",
    "+.claudeacademy.com",
    "+.claudemcpclient.com",
    "+.claudemcpcontent.com",
    "+.claudepages.dev",
    "+.claudestudio.com",
    "+.claudeusercontent.com",
    "+.clawhub.ai",
    "+.cline.bot",
    "+.clipdrop.co",
    "+.codebuddy.cn",
    "+.codeium.com",
    "+.codeiumdata.com",
    "+.coderabbit.ai",
    "+.coderabbit.gallery.vsassets.io",
    "+.cohere.ai",
    "+.cohere.com",
    "+.comfy.org",
    "+.comfyci.org",
    "+.comfyregistry.org",
    "+.commandcode.ai",
    "+.context7.com",
    "+.copilot-stg.com",
    "+.copilot.cloud.microsoft",
    "+.copilot.com",
    "+.copilot.github.com",
    "+.copilot.githubusercontent.com",
    "+.copilot.microsoft.com",
    "+.coze-dns-01.com",
    "+.coze.cn",
    "+.coze.com",
    "+.coze.email",
    "+.coze.site",
    "+.cozeapp.net",
    "+.cozebaas.cn",
    "+.cozebuild.com",
    "+.cozecdn.com",
    "+.cozedeploy.com",
    "+.cozefn.cn",
    "+.cozeide.cn",
    "+.cozesdk.com",
    "+.crewai.com",
    "+.crixet.com",
    "+.cursor-cdn.com",
    "+.cursor.com",
    "+.cursor.sh",
    "+.cursorapi.com",
    "+.cursorvm.com",
    "+.dashscope-intl.aliyuncs.com",
    "+.dashscope-us.aliyuncs.com",
    "+.dashscope.aliyuncs.com",
    "+.deepmind.com",
    "+.deepmind.google",
    "+.deepseek.com",
    "+.deepseeksvc.com",
    "+.deepwiki.com",
    "+.deepwiki.org",
    "+.devin.ai",
    "+.diabrowser.com",
    "+.diabrowser.engineering",
    "+.dify.ai",
    "+.dola.com",
    "+.doubao-dev.com",
    "+.doubao.com",
    "+.doubaoapps.com",
    "+.doubaocdn.com",
    "+.dreamgen.com",
    "+.duck.ai",
    "+.elevenlabs.com",
    "+.elevenlabs.io",
    "+.elevenlabsusercontent.com",
    "+.fal.ai",
    "+.fal.run",
    "+.fireworks.ai",
    "+.flow.google",
    "+.flow.google.com",
    "+.g.ai",
    "+.gateway.ai.cloudflare.com",
    "+.geller-pa.googleapis.com",
    "+.gemini.google",
    "+.gemini.google.com",
    "+.gemini.gstatic.com",
    "+.gemma.ai",
    "+.generativeai.google",
    "+.generativelanguage.googleapis.com",
    "+.githubcopilot.com",
    "+.grazie.ai",
    "+.grazie.aws.intellij.net",
    "+.grok.com",
    "+.grok.x.com",
    "+.grokbot.com",
    "+.grokipedia.com",
    "+.groq.com",
    "+.h2o.ai",
    "+.hailuoai.com",
    "+.hf.co",
    "+.hf.space",
    "+.host.livekit.cloud",
    "+.huggingface.co",
    "+.huggingface.com",
    "+.hunyuan.tencent.com",
    "+.jasper.ai",
    "+.jetbrains.ai",
    "+.jules.google",
    "+.jules.google.com",
    "+.kimi.ai",
    "+.kimi.com",
    "+.kiro.dev",
    "+.kling.ai",
    "+.klingai.com",
    "+.labs.google",
    "+.labs.google.com",
    "+.labstailwind.pa.googleapis.com",
    "+.langchain.com",
    "+.llama.com",
    "+.lmstudio.ai",
    "+.lovable.dev",
    "+.lovart.ai",
    "+.magnific.com",
    "+.makersuite.google.com",
    "+.manus.im",
    "+.manuscdn.com",
    "+.marscode.com",
    "+.meta.ai",
    "+.metaaiusercontent.com",
    "+.metaaivm.com",
    "+.midjourney.com",
    "+.minimax.io",
    "+.minimaxi.com",
    "+.mistral.ai",
    "+.models.ai.azure.com",
    "+.models.github.ai",
    "+.moonshot.ai",
    "+.moonshot.cn",
    "+.mozilla.ai",
    "+.muse.ai",
    "+.notebook.google",
    "+.notebook.google.com",
    "+.notebooklm.google",
    "+.notebooklm.google.com",
    "+.notegpt.io",
    "+.nousresearch.com",
    "+.novelai.net",
    "+.oaistatic.com",
    "+.oaistatsig.com",
    "+.oaiusercontent.com",
    "+.ollama.com",
    "+.opal.google",
    "+.opal.google.com",
    "+.openai.azure.com",
    "+.openai.com",
    "+.openai.com.cdn.cloudflare.net",
    "+.openai.org",
    "+.openaiapps.com",
    "+.openaifoundation.org",
    "+.openaimerge.com",
    "+.openart.ai",
    "+.openclaw.ai",
    "+.opencode.ai",
    "+.openrouter.ai",
    "+.openspec.dev",
    "+.perplexity.ai",
    "+.perplexity.com",
    "+.plannotator.ai",
    "+.poe.com",
    "+.poecdn.net",
    "+.pplx.ai",
    "+.proactivebackend-pa.googleapis.com",
    "+.qianwen.aliyun.com",
    "+.qianwen.com",
    "+.qianwenai.com",
    "+.qoder.com",
    "+.qwen.ai",
    "+.qwen.com",
    "+.qwenlm.ai",
    "+.replicate.com",
    "+.replicate.delivery",
    "+.robinfrontend-pa.googleapis.com",
    "+.runwayml.com",
    "+.searchgpt.com",
    "+.services.ai.azure.com",
    "+.sider.ai",
    "+.siliconflow.cn",
    "+.siliconflow.com",
    "+.sora.com",
    "+.spicywriter.com",
    "+.stability.ai",
    "+.stepfun.com",
    "+.stitch.withgoogle.com",
    "+.suno.ai",
    "+.suno.com",
    "+.syntx.ai",
    "+.tabbit.ai",
    "+.talkai.info",
    "+.tapnow.ai",
    "+.together.ai",
    "+.together.xyz",
    "+.tongyi.aliyun.com",
    "+.tongyi.com",
    "+.trae.ai",
    "+.trae.cn",
    "+.trae.com.cn",
    "+.trae.guru",
    "+.tripo3d.ai",
    "+.turn.livekit.cloud",
    "+.typesafe.ai",
    "+.udio.com",
    "+.undetectable.ai",
    "+.v0.dev",
    "+.vibes.ai",
    "+.wenxin.baidu.com",
    "+.windsurf.build",
    "+.windsurf.com",
    "+.workbuddy.cn",
    "+.workbuddy.host",
    "+.x.ai",
    "+.xinghuo.xfyun.cn",
    "+.youmind.ai",
    "+.youmind.com",
    "+.youmind.site",
    "+.yuanbao.tencent.com",
    "+.z.ai",
    "+.zhipuai.cn",
    "ai.google.dev",
    "aicode.clients.google.com",
    "aicode.clients6.google.com",
    "alkalicore-pa.clients.google.com",
    "alkalicore-pa.clients6.google.com",
    "alkalimakersuite-pa.clients.google.com",
    "alkalimakersuite-pa.clients6.google.com",
    "antigravity-pa.googleapis.com",
    "antigravity.googleapis.com",
    "antigravity.static.usercontent.goog",
    "appsgenaiserver-pa.clients.google.com",
    "appsgenaiserver-pa.clients6.google.com",
    "appsgenaiserver-pa.googleapis.com",
    "cloudaicompanion.googleapis.com",
    "cloudcode-pa.googleapis.com",
    "copilot-proxy.githubusercontent.com",
    "copilot-workspace.githubnext.com",
    "copilotprodattachments.blob.core.windows.net",
    "daily-cloudcode-pa.googleapis.com",
    "geminiweb-pa.clients.google.com",
    "geminiweb-pa.clients6.google.com",
    "notebooklm-pa.googleapis.com",
    "notebooklm.googleapis.com",
    "openaiapi-site.azureedge.net",
    "openaiassets.blob.core.windows.net",
    "openaicom-api-bdcpf8c6d2e9atf6.z01.azurefd.net",
    "openaicom.imgix.net",
    "openaicomproductionae4b.blob.core.windows.net",
    "ppl-ai-file-upload.s3.amazonaws.com",
    "pplx-res.cloudinary.com",
    "production-copilot-host-westus.webpubsub.azure.com",
    "production-openaicom-storage.azureedge.net",
    "servd-anthropic-website.b-cdn.net",
    "webchannel-alkalimakersuite-pa.clients.google.com",
    "webchannel-alkalimakersuite-pa.clients6.google.com"
  ];
  extraAI.forEach(function (d) {
    d = d.trim().toLowerCase();
    if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(d)) throw new Error("自定义 AI 域名格式不正确");
    if (!has(list, "+." + d)) list.push("+." + d);
  });
  providers[id] = {type: "inline", behavior: "domain", payload: list};
  config["rule-providers"] = providers;
  var added = [{name: AI, type: "select", proxies: us.length ? us : ["REJECT"]}];
  var fallback = "";
  rules.some(function (rule) {
    var parts = rule.split(",");
    if (/^(MATCH|FINAL)$/i.test(parts[0].trim())) { fallback = parts[1].trim(); return true; }
    return false;
  });
  // 只接管原来交给默认代理组的规则，保留内网、直连、拦截以及独立策略。
  if (asia.length && has(names, fallback)) {
    added.push({name: DAILY, type: "select", proxies: [ASIA, fallback].concat(asia)});
    added.push({name: ASIA, type: "url-test", proxies: asia,
      url: "https://www.gstatic.com/generate_204", interval: 600, tolerance: 80, lazy: true});
    rules = rules.map(function (rule) {
      var fields = rule.split(",");
      var pos = fields.length - 1;
      while (pos > 0 && /^(no-resolve|src)$/i.test(fields[pos].trim())) pos--;
      if (pos > 0 && fields[pos].trim() === fallback) fields[pos] = DAILY;
      return fields.join(",");
    });
  }
  // 保持原订阅开头的例外和广告拦截顺序。AI 规则放在常规地区、国外和国内域名规则之前。
  var cut = 0;
  if (rules.length > 1 && /,DIRECT$/.test(rules[0]) && /,REJECT$/.test(rules[1])
      && rules[0].indexOf("DOMAIN-SUFFIX,") === 0 && !list.some(function (x) {
        var root = rules[0].split(",")[1], d = x.replace(/^\+\./, "");
        return d === root || d.endsWith("." + root) || root.endsWith("." + d);
      })) cut = 1;
  while (cut < rules.length && /,REJECT(?:-DROP)?(?:,no-resolve)?$/.test(rules[cut])) cut++;
  var match = ["RULE-SET," + id, "DOMAIN-REGEX,^chatgpt-async-webps-prod-[a-z0-9-]+-[0-9]+\\.webpubsub\\.azure\\.com$",
               "DOMAIN-REGEX,^[a-z0-9-]+-aiplatform\\.googleapis\\.com$"];
  var bind = function (target) { return match.map(function (m) { return m + "," + target; }); };
  // 若所选节点的协议不支持 UDP，阻止同一域名落到后面的其他地区规则。
  config.rules = rules.slice(0, cut).concat(bind(AI), bind("REJECT"), rules.slice(cut));
  config["proxy-groups"] = added.concat(groups);
  return config;
}

/*
MIT License

Copyright (c) 2018-2019 V2Ray

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
