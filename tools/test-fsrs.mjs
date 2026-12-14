#!/usr/bin/env node
/* FSRS 对齐测试：逐条对照官方 py-fsrs 5.1.0 生成的测试向量 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {}, console };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'app/src/main/assets/web/js/fsrs.js'), 'utf8'), sandbox, { filename: 'fsrs.js' });
const F = sandbox.window.PP.FSRS;
F.setConfig({ enableFuzzing: false, desiredRetention: 0.9 });

const vectors = JSON.parse(fs.readFileSync(path.join(root, 'tools/fixtures/fsrs_vectors.json'), 'utf8'));
let passed = 0, failed = 0;
const failures = [];
function close(a, b, tol = 1e-8) {
  if (a === null || b === null) return a === b;
  return Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
}
for (const sc of vectors.vectors) {
  let card = F.newCard({ now: sc.records[0].ts });
  for (let i = 0; i < sc.records.length; i++) {
    const v = sc.records[i];
    // 与 py-fsrs 行为一致：按给定时间点评分
    card = F.schedule(card, v.rating, v.ts);
    const checks = [
      ['state', card.state, v.state],
      ['step', card.step === undefined ? null : card.step, v.step],
      ['stability', card.stability, v.stability],
      ['difficulty', card.difficulty, v.difficulty],
      ['due', card.due, v.due],
      ['lastReview', card.lastReview, v.lastReview]
    ];
    let ok = true;
    for (const [key, got, exp] of checks) {
      const good = key === 'stability' || key === 'difficulty' ? close(got, exp, 1e-7) : got === exp;
      if (!good) {
        ok = false;
        failures.push(`${sc.name}#${i} ${key}: js=${got} py=${exp}`);
      }
    }
    if (ok) passed += 1; else failed += 1;
  }
}
console.log(`FSRS 测试向量对照：通过 ${passed} 步，失败 ${failed} 步`);
if (failures.length) {
  console.log(failures.slice(0, 20).join('\n'));
  process.exit(1);
}
// 额外：参数版本与建议评分
const card = F.newCard({ now: 1000 });
console.log('算法版本:', F.ALGORITHM_VERSION, '| 参数版本:', F.PARAM_VERSION);
console.log('suggestRating 正确无提示:', F.suggestRating({ correct: true, hints: 0, elapsedMs: 6000 }), '(期望 3=Good)');
console.log('suggestRating 答错:', F.suggestRating({ correct: false }), '(期望 1=Again)');
console.log('suggestRating 用提示:', F.suggestRating({ correct: true, hints: 1 }), '(期望 2=Hard)');
fs.writeFileSync(path.join(root, 'docs', 'fsrs-test-report.json'), JSON.stringify({ at: new Date().toISOString(), reference: vectors.version, passed, failed }, null, 2));
console.log('全部对齐 ✔');
