/*
 * 余音 · Clash Verge Rev 订阅扩展脚本   2026-12-21
 * 订阅 → 右键当前订阅 → 编辑脚本，粘贴全文后保存，使用规则模式。
 * AI 手选美国节点。没有匹配的美国节点时拒绝命中请求。其他代理流量默认亚洲自动。
 * 不改 DNS、TUN、端口、节点或凭据。适配含内联 proxies 和 MATCH 策略组的订阅。
 * 数据取自 https://github.com/v2fly/domain-list-community/tree/master/data
 * category-ai-!cn、category-ai-cn 和相关子表，在线规则集。每 5 天刷新一次，只下载域名数据。
 * 恢复方法：还原原来的订阅脚本。若原脚本为空模板，改为 function main(config) { return config; }
 */
function main(config) {
  // 自建网关在这里加域名，例如 ["llm.example.com"]。不要填 URL、密钥或共享主域。
  var extraAI = [];
  // 留空时在界面手选。若填写节点全名，找不到该美国节点时会拒绝 AI 请求。
  var pinnedUS = "";
  var AI = "AI · 固定美国", DAILY = "日常 · 海外", ASIA = "亚洲 · 自动";
  var id = "yuyin-ai-http-v1";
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

  var list = [];
  extraAI.forEach(function (d) {
    d = d.trim().toLowerCase();
    if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(d)) throw new Error("自定义 AI 域名格式不正确");
    if (!has(list, "+." + d)) list.push("+." + d);
  });
  providers[id] = {
    type: "http", behavior: "domain", format: "text", interval: 432000,
    url: "https://raw.githubusercontent.com/coder-zhuzm/Yuyin-Rules/main/rules/ai.txt",
    path: "./ruleset/yuyin-ai-v1.txt"
  };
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
  // AI 规则优先于常规地区规则。
  var cut = 0;
  // 原订阅以一条例外和一组拦截开头。让 AI 对可能冲突的直连规则优先。
  if (rules.length > 1 && /^DOMAIN-SUFFIX,[^,]+,DIRECT$/.test(rules[0]) &&
      /,REJECT$/.test(rules[1])) {
    var first = rules.shift();
    var i = 0;
    while (i < rules.length && /,REJECT(?:-DROP)?(?:,no-resolve)?$/.test(rules[i])) i++;
    rules.splice(i, 0, first);
  }
  while (cut < rules.length && /,REJECT(?:-DROP)?(?:,no-resolve)?$/.test(rules[cut])) cut++;
  var match = ["RULE-SET," + id, "DOMAIN-REGEX,^chatgpt-async-webps-prod-[a-z0-9-]+-[0-9]+\\.webpubsub\\.azure\\.com$",
               "DOMAIN-REGEX,^[a-z0-9-]+-aiplatform\\.googleapis\\.com$"];
  list.forEach(function (d) { match.unshift("DOMAIN-SUFFIX," + d.slice(2)); });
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
