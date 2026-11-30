#!/usr/bin/env node
/**
 * tier2_refresh.js — 拉取腾讯文档四个引擎端点的 tools/list（匿名可列），
 * 与 scripts/tier2-baseline.json 对比，报告新增/消失的工具。
 *
 * 用途：源文档删除后，tier-2 清单靠这个脚保持与线上一致。
 * 注意：能列出 != 能调用；实际调用仍需宿主完成鉴权。
 *
 * 用法：
 *   node scripts/tier2_refresh.js           # 人类可读摘要
 *   node scripts/tier2_refresh.js --json    # 机器可读
 * 退出码：0 正常（含发现差异）；2 网络/解析失败
 */
'use strict';
const https = require('https');
const fs = require('fs');
const path = require('path');

const ENDPOINTS = {
  doc: 'https://docs.qq.com/api/v6/doc/mcp',
  sheet: 'https://docs.qq.com/api/v6/sheet/mcp',
  slide: 'https://docs.qq.com/api/v6/slide/mcp',
  form: 'https://docs.qq.com/api/v6/form/mcp',
};
const payload = JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list', params: {} });

function post(url) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'Content-Length': Buffer.byteLength(payload) }, timeout: 30000 }, res => {
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => resolve(data));
    });
    req.on('timeout', () => { req.destroy(new Error('timeout')); });
    req.on('error', reject);
    req.end(payload);
  });
}

function parseList(raw) {
  try { return JSON.parse(raw); } catch (_) { /* SSE 回退 */ }
  const line = raw.split(/\r?\n/).find(l => l.startsWith('data:'));
  if (!line) throw new Error('unexpected response');
  return JSON.parse(line.slice(5).trim());
}

(async () => {
  const asJson = process.argv.includes('--json');
  const basePath = path.join(__dirname, 'tier2-baseline.json');
  const baseline = fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')).endpoints : {};
  const report = { endpoints: {}, drift: {} };
  let failed = false;
  for (const [ep, url] of Object.entries(ENDPOINTS)) {
    try {
      const payloadObj = parseList(await post(url));
      const names = (payloadObj.result && payloadObj.result.tools ? payloadObj.result.tools : []).map(t => t.name).sort();
      const before = baseline[ep] || [];
      const added = names.filter(n => !before.includes(n));
      const removed = before.filter(n => !names.includes(n));
      report.endpoints[ep] = { count: names.length, baseline: before.length };
      report.drift[ep] = { added, removed };
    } catch (err) {
      failed = true;
      report.endpoints[ep] = { error: String(err && err.message ? err.message : err) };
    }
  }
  if (asJson) { console.log(JSON.stringify(report, null, 2)); }
  else {
    console.log('腾讯文档引擎端点工具清单（匿名 tools/list）');
    for (const [ep, info] of Object.entries(report.endpoints)) {
      if (info.error) { console.log('  ' + ep + ': 失败 ' + info.error); continue; }
      const d = report.drift[ep];
      console.log('  ' + ep + ': ' + info.count + ' 条（基线 ' + info.baseline + '）' + (d.added.length || d.removed.length ? '  差异 +' + d.added.length + ' / -' + d.removed.length : '  无差异'));
      if (d.added.length) console.log('    新增: ' + d.added.join(', '));
      if (d.removed.length) console.log('    消失: ' + d.removed.join(', '));
    }
    console.log('\n提示：能列出不代表能调用，实际调用仍需宿主完成鉴权。');
  }
  process.exit(failed ? 2 : 0);
})();
