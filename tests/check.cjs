'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const file = path.resolve(__dirname, '../windows/clash-verge/Yuyin-Clash-AI-US.js');
const main = vm.runInNewContext(fs.readFileSync(file, 'utf8') + '\nmain', {}, {timeout: 1000});
const config = names => ({
  proxies: names.map(name => ({ name, type: 'socks5', server: '127.0.0.1', port: 1080, udp: true })),
  'proxy-groups': [{name: 'Default', type: 'select', proxies: names}],
  rules: [
    'DOMAIN-SUFFIX,local.example,DIRECT',
    'DOMAIN-KEYWORD,ad-test,REJECT',
    'DOMAIN-SUFFIX,chatgpt.com,Default',
    'DOMAIN-SUFFIX,google.com,Default',
    'DOMAIN-SUFFIX,qq.com,DIRECT',
    'DOMAIN-SUFFIX,cn,DIRECT',
    'IP-CIDR,10.0.0.0/8,DIRECT,no-resolve',
    'MATCH,Default'
  ]
});
const c = main(config(['美国-01', 'US02', '日本-01', '香港-02', '台湾-03', '新加坡-04', '英国-01']));
const [ai, daily, asia] = c['proxy-groups'];
assert.deepEqual(Array.from(ai.proxies), ['美国-01', 'US02']);
assert.equal(asia.proxies.length, 4);
assert.equal(daily.proxies[0], asia.name);
assert.equal(c.rules.at(-1), 'MATCH,' + daily.name);
assert.equal(c.rules[1], 'DOMAIN-KEYWORD,ad-test,REJECT');
assert.ok(c.rules.includes('IP-CIDR,10.0.0.0/8,DIRECT,no-resolve'));
assert.equal(main(config(['香港-01','Australia','RUSSIA','美国-到期']))['proxy-groups'][0].proxies.join(), 'REJECT');
const rules = c['rule-providers']['yuyin-ai-domains-v1'].payload;
assert.equal(new Set(rules).size, rules.length);
const matches = host => rules.some(d => d.startsWith('+.') ?
  host === d.slice(2) || host.endsWith(d.slice(1)) : host === d);
for (const h of ['chatgpt.com','api.openai.com','api.anthropic.com','gemini.google.com',
  'api.githubcopilot.com','grok.com','api.cursor.sh','api.deepseek.com','dashscope.aliyuncs.com']) {
  assert.ok(matches(h), h);
}
for (const h of ['github.com','google.com','qq.com','example.cn','notchatgpt.com','chatgpt.com.example.org']) {
  assert.ok(!matches(h), h);
}
const snapshot = JSON.stringify(c);
assert.equal(JSON.stringify(main(c)), snapshot);
if (process.argv.includes('--fixture')) process.stdout.write(snapshot);
else console.log('OK: ' + rules.length + ' domains, regional groups, blocking and idempotence');
