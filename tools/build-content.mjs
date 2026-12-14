#!/usr/bin/env node
/* 内容构建与校验：
 *   1. 按顺序加载 content/*.js
 *   2. 校验引用完整性、答案合法性、对话分支、许可证字段
 *   3. 拷贝到 app/src/main/assets/web/content/
 *   用法：node tools/build-content.mjs [--check-only]
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const outDir = path.join(root, 'app', 'src', 'main', 'assets', 'web', 'content');
const artSrc = path.join(root, 'art');
const artOut = path.join(root, 'app', 'src', 'main', 'assets', 'web', 'art');

const ORDER = [
  'content-lib.js',
  'courses-l0.js',
  'courses-a1-1.js',
  'courses-a1-2.js',
  'courses-a1-3.js',
  'courses-a1-4.js',
  'courses-a1-5.js',
  'courses-a2-1.js',
  'courses-a2-2.js',
  'courses-b1-1.js',
  'courses-b1-2.js',
  'vocab-decks.js',
  'vocab-a1-ext.js',
  'pron-lab.js',
  'dialogues.js',
  'dialogues-b1.js',
  'comics.js',
  'grammar.js',
  'grammar-drills.js',
  'grammar-b1.js',
  'life.js',
  'life-b1.js',
  'exams.js',
  'exams-b1.js',
  'world.js',
  'enrich.js',
  'review-status.js',
  'releases.js'
];

const sandbox = { window: {} };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

for (const file of ORDER) {
  const full = path.join(contentDir, file);
  if (!fs.existsSync(full)) {
    console.error('缺少内容文件:', file);
    process.exit(1);
  }
  const code = fs.readFileSync(full, 'utf8');
  try {
    vm.runInContext(code, sandbox, { filename: file });
  } catch (e) {
    console.error('加载失败:', file, '\n', e.message);
    process.exit(1);
  }
}

const C = sandbox.window.PP_CONTENT;
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/* ---------- 课程与词库 ---------- */
const lessonIds = new Set();
const validLevels = new Set(['L0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
const unitIds = new Set(C.units.map(u => u.id));

for (const u of C.units) {
  if (!validLevels.has(u.level)) err(`单元 ${u.id} 等级非法: ${u.level}`);
  if (!u.title || !u.titleDe) err(`单元 ${u.id} 缺少标题`);
}

for (const l of C.lessons) {
  if (lessonIds.has(l.id)) err(`课程 ID 重复: ${l.id}`);
  lessonIds.add(l.id);
  if (!unitIds.has(l.unit)) err(`课程 ${l.id} 引用了不存在的单元 ${l.unit}`);
  if (!validLevels.has(l.level)) err(`课程 ${l.id} 等级非法`);
  if (!l.objectives || !l.objectives.length) err(`课程 ${l.id} 缺少学习目标`);
  if (!l.words || !l.words.length) err(`课程 ${l.id} 没有词汇`);
  if (!l.teach || !l.teach.length) err(`课程 ${l.id} 没有讲解卡`);
  const seen = new Set();
  for (const wid of l.words) {
    if (!C.lexicon[wid]) err(`课程 ${l.id} 引用了不存在的词条 ${wid}`);
    if (seen.has(wid)) warn(`课程 ${l.id} 词汇重复 ${wid}`);
    seen.add(wid);
  }
  if (l.dialogue && !C.dialogues[l.dialogue]) err(`课程 ${l.id} 引用了不存在的对话 ${l.dialogue}`);
  for (const ex of l.exercises) {
    if (!ex.type) err(`课程 ${l.id} 存在无类型练习`);
    const optionTypes = ['choice', 'listen', 'article'];
    if (optionTypes.includes(ex.type)) {
      if (!Array.isArray(ex.options) || ex.options.length < 2) err(`课程 ${l.id} 练习选项不足: ${ex.prompt}`);
      if (!ex.options.includes(ex.answer)) err(`课程 ${l.id} 练习答案不在选项中: ${ex.answer}`);
    }
    if (ex.type === 'order') {
      if (!ex.words || !ex.answer) err(`课程 ${l.id} 排序题数据不完整`);
      else {
        const joined = ex.words.join(' ').replace(/ ([,.?!;:])/g, '$1');
        if (joined !== ex.answer) warn(`课程 ${l.id} 排序题拼合与答案不一致: ${joined} ≠ ${ex.answer}`);
      }
    }
    if (ex.type === 'translate' && (!ex.accepted || !ex.accepted.length)) err(`课程 ${l.id} 翻译题缺少可接受答案`);
    if (ex.type === 'cloze' && (!ex.accepted && !ex.answer)) err(`课程 ${l.id} 完形题缺少答案`);
    if (ex.type !== 'speak' && ex.type !== 'choice' && ex.type !== 'listen' && ex.type !== 'order' && ex.type !== 'translate' && ex.type !== 'article' && ex.type !== 'spell' && ex.type !== 'cloze' && ex.type !== 'match' && ex.type !== 'picture') {
      warn(`课程 ${l.id} 未知题型: ${ex.type}`);
    }
    if (!ex.explain && ex.type !== 'speak') warn(`课程 ${l.id} 练习缺少解释: ${ex.prompt || ex.type}`);
  }
}

/* 词条质量 */
const wordIds = Object.keys(C.lexicon);
for (const id of wordIds) {
  const w = C.lexicon[id];
  if (!w.de || !w.zh) err(`词条 ${id} 缺少 de 或 zh`);
  if (!w.level || !validLevels.has(w.level)) err(`词条 ${id} 等级非法: ${w.level}`);
  if (w.pos === 'noun') {
    if (!['der', 'die', 'das', ''].includes(w.g)) err(`名词 ${id} 冠词非法: ${w.g}`);
    if (w.pl === undefined || w.pl === null) err(`名词 ${id} 缺少复数信息`);
  }
  if (!w.ex) warn(`词条 ${id} 缺少例句`);
  if (!w.source) warn(`词条 ${id} 缺少来源字段`);
  if (!w.topic || w.topic === 'allgemein' && false) { /* 允许 */ }
  if (!w.emoji && !w.art) warn(`词条 ${id} 没有图义（emoji 或 art）`);
  if (w.art && !fs.existsSync(path.join(artSrc, 'words', w.art + '.svg'))) {
    warn(`词条 ${id} 引用的图 ${w.art}.svg 尚未生成`);
  }
}

/* 词卡搭配与联想记忆字段校验 */
for (const id of (C.enrichErrors || [])) err(`词卡搭配补全引用了不存在的词条: ${id}`);
function checkPairs(w, field) {
  const arr = w[field];
  if (arr === undefined) return 0;
  if (!Array.isArray(arr) || !arr.length) { err(`词条 ${w.id} 的 ${field} 字段为空`); return 0; }
  for (const p of arr) {
    if (!p || !p.de || !p.zh) err(`词条 ${w.id} 的 ${field} 条目缺少 de 或 zh: ${JSON.stringify(p)}`);
  }
  return arr.length;
}
let collocationWords = 0, collocationItems = 0, oppositeWords = 0, familyWords = 0;
for (const id of wordIds) {
  const w = C.lexicon[id];
  const c = checkPairs(w, 'collocations');
  if (c) { collocationWords += 1; collocationItems += c; }
  if (checkPairs(w, 'opposite')) oppositeWords += 1;
  if (checkPairs(w, 'family')) familyWords += 1;
}

/* 单元完成度 */
for (const u of C.units) {
  if (!u.lessonIds.length) err(`单元 ${u.id} 没有任何课程`);
}

/* ---------- 对话 ---------- */
const speakers = new Set(['bao', 'verkäuferin', 'mitarbeiter', 'mitarbeiterin', 'kassiererin', 'vermieter', 'aerztin', 'bruder', 'nachbarin']);
for (const npcId of Object.keys(C.npcs)) speakers.add(npcId);

for (const [did, d] of Object.entries(C.dialogues)) {
  if (!d.nodes || !d.start) { err(`对话 ${did} 缺少节点或起点`); continue; }
  if (!d.nodes[d.start]) err(`对话 ${did} 起点节点不存在: ${d.start}`);
  if (d.npc && !C.npcs[d.npc] && !speakers.has(d.npc)) warn(`对话 ${did} 的 npc 未在角色表: ${d.npc}`);
  if (d.lesson && !lessonIds.has(d.lesson)) err(`对话 ${did} 关联了不存在的课程 ${d.lesson}`);
  const ids = Object.keys(d.nodes);
  for (const nid of ids) {
    const n = d.nodes[nid];
    if (!n.de || !n.zh) err(`对话 ${did}/${nid} 缺少双语文本`);
    if (n.speaker && !speakers.has(n.speaker)) warn(`对话 ${did}/${nid} 未知说话人: ${n.speaker}`);
    if (n.choices) {
      if (!n.choices.length) err(`对话 ${did}/${nid} 选项为空`);
      for (const c of n.choices) {
        if (!c.de || !c.zh) err(`对话 ${did}/${nid} 选项缺少双语`);
        if (c.next && c.next !== 'done' && !d.nodes[c.next]) err(`对话 ${did}/${nid} 指向不存在节点 ${c.next}`);
        if (!c.next) err(`对话 ${did}/${nid} 选项缺少 next`);
      }
    } else if (!n.next && nid !== 'done') {
      warn(`对话 ${did}/${nid} 既无选项也无 next`);
    }
    if (n.next && n.next !== 'done' && !d.nodes[n.next]) err(`对话 ${did}/${nid} next 指向不存在节点 ${n.next}`);
  }
  if (!ids.includes('done') && !Object.values(d.nodes).some(n => (n.choices || []).some(c => c.next === 'done') || n.next === 'done')) {
    warn(`对话 ${did} 没有可达的 done 结束节点`);
  }
}
for (const n of Object.values(C.npcs)) {
  if (n.quest && !C.dialogues[n.quest]) err(`NPC ${n.id} 的任务对话不存在: ${n.quest}`);
}

/* ---------- 主题词库（独立背词模式） ---------- */
const deckIds = new Set();
const deckWordSeen = new Map();
const lessonWordSet = new Set();
for (const l of C.lessons) for (const wid of l.words) lessonWordSet.add(wid);
for (const d of (C.decks || [])) {
  if (deckIds.has(d.id)) err(`词库 ID 重复: ${d.id}`);
  deckIds.add(d.id);
  if (!validLevels.has(d.level)) err(`词库 ${d.id} 等级非法`);
  if (!d.title || !d.titleDe || !d.desc) err(`词库 ${d.id} 缺少标题或描述`);
  if (!d.words || !d.words.length) err(`词库 ${d.id} 没有词汇`);
  if (!d.intro || !d.intro.length) err(`词库 ${d.id} 缺少导入讲解`);
  for (const wid of d.words) {
    if (!C.lexicon[wid]) err(`词库 ${d.id} 引用了不存在的词条 ${wid}`);
    if (deckWordSeen.has(wid)) warn(`词条 ${wid} 同时出现在词库 ${deckWordSeen.get(wid)} 与 ${d.id}`);
    deckWordSeen.set(wid, d.id);
  }
}
const deckOnlyWords = Array.from(deckWordSeen.keys()).filter(id => !lessonWordSet.has(id)).length;

/* ---------- 发音教室 ---------- */
const pronGroups = (C.pron && C.pron.groups) || [];
const pronIds = new Set();
let pronPairs = 0, pronDrills = 0;
for (const g of pronGroups) {
  if (!g.id || !g.title || !g.titleDe || !g.desc) err(`发音组 ${g.id || '?'} 缺少标题或说明`);
  if (pronIds.has(g.id)) err(`发音组 ID 重复: ${g.id}`);
  pronIds.add(g.id);
  if (g.diagram && !fs.existsSync(path.join(artSrc, g.diagram.replace(/^art\//, '')))) {
    err(`发音组 ${g.id} 引用的示意图不存在: ${g.diagram}`);
  }
  if (g.practiceOnly) {
    if (!g.drills || !g.drills.length) err(`发音组 ${g.id} 没有跟读句库`);
    pronDrills += (g.drills || []).length;
    for (const dr of (g.drills || [])) {
      if (!dr.de || !dr.zh) err(`发音组 ${g.id} 跟读句缺少德语或中文`);
    }
  } else {
    if (!g.pairs || !g.pairs.length) err(`发音组 ${g.id} 没有最小对立词`);
    pronPairs += (g.pairs || []).length;
    for (const p of (g.pairs || [])) {
      for (const side of ['a', 'b']) {
        const it = p[side];
        if (!it || !it.de || !it.zh || !it.ipa || !it.ex || !it.exZh) err(`发音组 ${g.id} 的词对缺少字段（${side}）`);
      }
      if (p.a && p.b && p.a.de === p.b.de) err(`发音组 ${g.id} 词对两侧相同: ${p.a.de}`);
    }
  }
}

/* ---------- 内容来源与校验状态 ---------- */
const review = C.review;
const reviewStatuses = new Set(['auto', 'reviewed', 'retired']);
if (!review) err('缺少内容来源与校验状态 C.review（content/review-status.js）');
else {
  if (!reviewStatuses.has(review.defaultStatus || 'auto')) err(`内容来源默认状态非法: ${review.defaultStatus}`);
  const kindIds = {
    lesson: lessonIds,
    word: new Set(wordIds),
    deck: deckIds,
    grammar: new Set(C.grammarItems.map(g => g.id)),
    dialogue: new Set(Object.keys(C.dialogues)),
    life: new Set(C.lifeItems.map(t => t.id)),
    exam: new Set(C.exams.map(e => e.id)),
    comic: new Set(Object.keys(C.comics)),
    pron: pronIds
  };
  for (const [key, val] of Object.entries(review.items || {})) {
    const idx = key.indexOf(':');
    const kind = idx > 0 ? key.slice(0, idx) : '';
    const id = idx > 0 ? key.slice(idx + 1) : '';
    if (!kindIds[kind] || !id) err(`来源校验条目键格式非法: ${key}`);
    else if (!kindIds[kind].has(id)) err(`来源校验条目引用了不存在的内容: ${key}`);
    if (!val || !reviewStatuses.has(val.status)) err(`来源校验条目 ${key} 状态非法`);
    if (val && val.status === 'reviewed' && (!val.reviewer || !val.reviewedAt)) err(`来源校验条目 ${key} 标记 reviewed 但缺少 reviewer/reviewedAt`);
    if (val && val.status === 'retired' && !val.retiredAt) warn(`来源校验条目 ${key} 标记 retired 但缺少 retiredAt`);
  }
}
const reviewCats = [
  ['lesson', C.lessons.map(x => x.id)],
  ['word', wordIds],
  ['deck', (C.decks || []).map(x => x.id)],
  ['grammar', C.grammarItems.map(x => x.id)],
  ['dialogue', Object.keys(C.dialogues)],
  ['life', C.lifeItems.map(x => x.id)],
  ['exam', C.exams.map(x => x.id)],
  ['comic', Object.keys(C.comics)],
  ['pron', pronGroups.map(x => x.id)]
];
const reviewStats = { total: 0, auto: 0, reviewed: 0, retired: 0 };
for (const [kind, ids] of reviewCats) {
  for (const id of ids) {
    const rec = review && review.items && review.items[kind + ':' + id];
    const st = (rec && rec.status) || (review && review.defaultStatus) || 'auto';
    reviewStats.total += 1;
    reviewStats[st] = (reviewStats[st] || 0) + 1;
  }
}

/* ---------- 更新记录 ---------- */
const releases = C.releases || [];
const releaseInfo = C.releaseInfo || {};
const parseVer = (v) => String(v || '0').replace(/^v/i, '').split(/[.\-+]/).map(x => parseInt(x, 10) || 0);
const cmpVer = (a, b) => {
  const x = parseVer(a), y = parseVer(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] || 0) - (y[i] || 0);
    if (d) return d;
  }
  return 0;
};
if (!releases.length) err('缺少更新记录 C.releases（content/releases.js）');
else {
  const seenVersions = new Set();
  for (const r of releases) {
    for (const k of ['version', 'date', 'title', 'summary']) if (!r[k]) err(`更新记录缺少字段 ${k}: ${r.version || '?'}`);
    if (!Array.isArray(r.items) || !r.items.length) err(`更新记录 ${r.version || '?'} 缺少更新条目`);
    if (seenVersions.has(r.version)) err(`更新记录版本重复: ${r.version}`);
    seenVersions.add(r.version);
  }
  const newest = releases.slice().sort((a, b) => cmpVer(b.version, a.version))[0];
  if (!releaseInfo.fallbackVersion) err('缺少 C.releaseInfo.fallbackVersion');
  else if (releaseInfo.fallbackVersion !== newest.version) err(`releaseInfo.fallbackVersion(${releaseInfo.fallbackVersion}) 与最新更新记录(${newest.version}) 不一致`);
  if (!releaseInfo.repoUrl || !/^https:\/\/github\.com\//.test(releaseInfo.repoUrl)) err('C.releaseInfo.repoUrl 需为 https://github.com/ 链接');
}

/* ---------- 练习覆盖率 ---------- */
const lessonsWithExercises = C.lessons.filter(l => l.exercises && l.exercises.length).length;

/* ---------- 漫画 / 语法 / 生活 / 考试 / 世界 ---------- */
for (const [cid, panels] of Object.entries(C.comics)) {
  if (!Array.isArray(panels) || panels.length < 2) err(`漫画 ${cid} 至少 2 格`);
  panels.forEach((p, i) => { if (!p.zh) err(`漫画 ${cid} 第 ${i + 1} 格缺少中文叙述`); });
}
for (const g of C.grammarItems) {
  if (!g.id || !g.title || !g.body || !g.body.length) err(`语法条目不完整: ${g.id || g.title}`);
  for (const lid of (g.lessons || [])) if (!lessonIds.has(lid)) err(`语法 ${g.id} 引用了不存在的课程 ${lid}`);
}
const grammarIds = new Set(C.grammarItems.map(g => g.id));
let grammarDrillCount = 0;
for (const [gid, list] of Object.entries(C.grammarDrills || {})) {
  if (!grammarIds.has(gid)) err(`语法小测引用了不存在的语法条目: ${gid}`);
  if (!Array.isArray(list) || !list.length) err(`语法小测 ${gid} 为空`);
  else list.forEach((q, i) => {
    if (!q.q || !Array.isArray(q.options) || q.options.length < 2) err(`语法小测 ${gid}/${i} 题干或选项不完整`);
    else if (!q.options.includes(q.answer)) err(`语法小测 ${gid}/${i} 答案不在选项中`);
    if (!q.explain) warn(`语法小测 ${gid}/${i} 缺少解释`);
    grammarDrillCount += 1;
  });
}
const lifeRequired = ['id', 'title', 'summary', 'jurisdiction', 'source_url', 'checked_at', 'review_due', 'disclaimer', 'sections', 'phrases'];
for (const t of C.lifeItems) {
  for (const k of lifeRequired) if (!t[k]) err(`生活指南 ${t.id || '?'} 缺少字段 ${k}`);
  if (!/^https:\/\//.test(t.source_url || '')) err(`生活指南 ${t.id} source_url 非 https`);
}
for (const ex of C.exams) {
  if (!ex.id || !ex.title || !ex.sections) err(`考试 ${ex.id || '?'} 结构不完整`);
  for (const sec of ex.sections) {
    if (sec.kind === 'auto') {
      for (const it of sec.items) {
        if (!it.options || !it.options.includes(it.answer)) err(`考试 ${ex.id}/${sec.id} 答案不在选项中: ${it.prompt}`);
        if (!it.explain) warn(`考试 ${ex.id}/${sec.id} 题目缺少解释: ${it.prompt}`);
        if (it.type === 'listen' && !it.audio) err(`考试 ${ex.id}/${sec.id} 听力题缺少 audio`);
      }
    } else if (sec.kind === 'rubric') {
      for (const t of sec.tasks) {
        if (!t.prompt || !t.sample || !t.criteria) err(`考试 ${ex.id}/${sec.id} 任务不完整`);
      }
    }
  }
}
const achIds = new Set();
for (const a of C.achievements) {
  if (achIds.has(a.id)) err(`成就 ID 重复: ${a.id}`);
  achIds.add(a.id);
  if (!a.condition || !a.condition.type) err(`成就 ${a.id} 缺少条件`);
}
const itemIds = new Set(C.items.map(i => i.id));
for (const d of Object.values(C.dialogues)) {
  if (d.reward && d.reward.item && !itemIds.has(d.reward.item)) err(`对话 ${d.id} 奖励物品不存在: ${d.reward.item}`);
}
for (const a of C.areas) {
  if (!a.id || !a.name) err(`区域定义不完整`);
  if (a.requires && a.requires.lesson && !lessonIds.has(a.requires.lesson)) err(`区域 ${a.id} 前置课程不存在`);
  if (a.requires && a.requires.unit && !unitIds.has(a.requires.unit)) err(`区域 ${a.id} 前置单元不存在`);
  for (const nid of (a.npcs || [])) if (!C.npcs[nid]) err(`区域 ${a.id} NPC 不存在: ${nid}`);
}

/* ---------- 报告 ---------- */
const stats = {
  version: C.version,
  lessons: C.lessons.length,
  lessonsL0: C.lessons.filter(l => l.level === 'L0').length,
  lessonsA1: C.lessons.filter(l => l.level === 'A1').length,
  units: C.units.length,
  words: wordIds.length,
  nouns: wordIds.filter(id => C.lexicon[id].pos === 'noun').length,
  verbs: wordIds.filter(id => C.lexicon[id].pos === 'verb').length,
  examples: wordIds.filter(id => C.lexicon[id].ex).length,
  collocationWords,
  collocationItems,
  oppositeWords,
  familyWords,
  lessonsA2: C.lessons.filter(l => l.level === 'A2').length,
  lessonsB1: C.lessons.filter(l => l.level === 'B1').length,
  authoredExercises: C.lessons.reduce((n, l) => n + l.exercises.length, 0),
  lessonsWithExercises,
  dialogues: Object.keys(C.dialogues).length,
  comics: Object.keys(C.comics).length,
  grammar: C.grammarItems.length,
  grammarDrills: grammarDrillCount,
  life: C.lifeItems.length,
  exams: C.exams.length,
  examItems: C.exams.reduce((n, e) => n + e.sections.reduce((m, s) => m + (s.items ? s.items.length : 0), 0), 0),
  achievements: C.achievements.length,
  areas: C.areas.length,
  npcs: Object.keys(C.npcs).length,
  decks: (C.decks || []).length,
  deckWords: (C.decks || []).reduce((n, d) => n + d.words.length, 0),
  deckOnlyWords,
  pronGroups: pronGroups.length,
  pronPairs,
  pronDrills,
  reviewTotal: reviewStats.total,
  reviewAuto: reviewStats.auto,
  reviewReviewed: reviewStats.reviewed,
  reviewRetired: reviewStats.retired,
  releases: releases.length
};

console.log('\n=== Plauderpanda 内容统计 ===');
console.log(JSON.stringify(stats, null, 2));
console.log(`\n错误 ${errors.length} 项，警告 ${warnings.length} 项`);
if (warnings.length) {
  console.log('\n--- 警告（前 40 条）---');
  warnings.slice(0, 40).forEach(w => console.log('  ⚠ ' + w));
  if (warnings.length > 40) console.log(`  … 另有 ${warnings.length - 40} 条`);
}
if (errors.length) {
  console.log('\n--- 错误 ---');
  errors.forEach(e => console.log('  ✖ ' + e));
  process.exit(1);
}

fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'content-stats.json'), JSON.stringify({ generatedAt: new Date().toISOString(), stats, warnings: warnings.length }, null, 2));

if (!process.argv.includes('--check-only')) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) fs.rmSync(path.join(outDir, f));
  for (const file of ORDER) fs.copyFileSync(path.join(contentDir, file), path.join(outDir, file));
  // 拷贝美术资源（如存在）
  if (fs.existsSync(artSrc)) {
    fs.mkdirSync(artOut, { recursive: true });
    const copyDir = (src, dst) => {
      fs.mkdirSync(dst, { recursive: true });
      for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
        const s = path.join(src, entry.name);
        const d = path.join(dst, entry.name);
        if (entry.isDirectory()) copyDir(s, d);
        else fs.copyFileSync(s, d);
      }
    };
    copyDir(artSrc, artOut);
  }
  console.log('\n内容已输出到', path.relative(root, outDir));
}
console.log('校验通过 ✔');
