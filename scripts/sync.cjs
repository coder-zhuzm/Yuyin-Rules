// Read domain data only from a single v2fly revision. Do not execute upstream code.
'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const path = require('node:path');
const upstream = path.resolve(process.argv[2] || '../domain-list-community');
const files = [
  "category-ai-!cn",
  "category-ai-cn",
  "anthropic",
  "bytedance-ai-!cn",
  "cerebras",
  "comfy",
  "cursor",
  "elevenlabs",
  "github-copilot",
  "google-deepmind",
  "groq",
  "huggingface",
  "jetbrains-ai",
  "manus",
  "meta-ai",
  "openai",
  "perplexity",
  "poe",
  "windsurf",
  "xai",
  "youmind",
  "deepseek",
  "doubao",
  "trae",
  "dola"
];
const read = name => execFileSync('git', ['-C', upstream, 'show', 'HEAD:data/' + name],
  { encoding: 'utf8', maxBuffer: 250000 });
const domain = /^(?:\+\.)?(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
function validate(value) {
  assert(domain.test(value) && value.length <= 253, 'Invalid domain in input');
  return value;
}
function custom(name) {
  return fs.readFileSync('sources/' + name + '.txt', 'utf8').split(/\r?\n/)
    .map(x => x.split('#')[0].trim()).filter(Boolean).map(validate);
}
const allowedCN = /^(qianwen|tongyi|kimi|moonshot|bigmodel|chatglm|z\.ai|zhipuai|yuanbao\.|hunyuan\.|minimaxi|hailuoai|stepfun|xinghuo\.|wenxin\.|klingai|codebuddy|workbuddy|baichuan-ai)/;
const selected = new Set();
for (const name of files) {
  const data = read(name);
  assert(data.trim().length, 'Empty upstream file ' + name);
  for (let line of data.split(/\r?\n/)) {
    line = line.split('#')[0].trim().toLowerCase();
    // Includes are explicitly allowlisted in files. Regexes are handled locally by Clash.
    if (!line || /^(include|regexp|keyword):/.test(line) || /@(ads|telemetry)\b/.test(line)) continue;
    const item = line.split(/\s+/)[0];
    const host = item.replace(/^(full|domain):/, '');
    if (name === 'category-ai-cn' && !allowedCN.test(host)) continue;
    if (name === 'trae' && !host.startsWith('trae.')) continue;
    if (name === 'doubao' && !/^(coze|doubao)/.test(host)) continue;
    selected.add(validate(item.startsWith('full:') ? host : '+.' + host));
  }
}
const omit = new Set(custom('exclude'));
for (const x of custom('add')) {
  assert(!omit.has(x), 'Conflicting manual rules: ' + x);
  selected.add(x);
}
for (const x of omit) selected.delete(x);
const rows = [...selected].sort();
const matches = h => rows.some(d => d.startsWith('+.') ? h===d.slice(2) || h.endsWith(d.slice(1)) : d===h);
for (const h of ['openai.com','api.openai.com','chatgpt.com','api.anthropic.com','claude.ai','gemini.google.com','api.githubcopilot.com','deepseek.com','grok.com']) {
  assert(matches(h), 'Missing core service: ' + h);
}
for (const h of ['google.com','googleapis.com','github.com','githubusercontent.com','microsoft.com','cloudflare.com','amazonaws.com','apple.com','qq.com','baidu.com','aliyun.com','azure.com','x.com','youtube.com','live.com','example.org']) {
  assert(!matches(h), 'Shared domain too broad: ' + h);
}
const old = new Set(fs.readFileSync('rules/ai.txt','utf8').trim().split(/\r?\n/));
const changed = rows.filter(x=>!old.has(x)).length + [...old].filter(x=>!selected.has(x)).length;
assert(rows.length >= 240 && rows.length <= 1200 && changed <= Math.max(40,old.size*0.20),
  'Large change detected. Inspect upstream before publishing.');
const loon = rows.map(d=>d.startsWith('+.') ? 'DOMAIN-SUFFIX,' + d.slice(2) : 'DOMAIN,' + d);
fs.writeFileSync('rules/ai.txt', rows.join('\n') + '\n');
fs.writeFileSync('loon/AI.list', loon.join('\n') + '\n');
console.log(rows.length + ' domains, ' + changed + ' changes');
