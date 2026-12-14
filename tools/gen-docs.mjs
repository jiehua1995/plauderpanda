#!/usr/bin/env node
/* 根据内容包自动生成 CURRICULUM.md 与 docs/provenance.json，保证文档与教材一致 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORDER = ['content-lib.js', 'courses-l0.js', 'courses-a1-1.js', 'courses-a1-2.js', 'courses-a1-3.js', 'courses-a1-4.js', 'courses-a1-5.js', 'courses-a2-1.js', 'courses-a2-2.js', 'courses-b1-1.js', 'courses-b1-2.js', 'vocab-decks.js', 'vocab-a1-ext.js', 'pron-lab.js', 'dialogues.js', 'dialogues-b1.js', 'comics.js', 'grammar.js', 'grammar-drills.js', 'grammar-b1.js', 'life.js', 'life-b1.js', 'exams.js', 'exams-b1.js', 'world.js', 'enrich.js', 'review-status.js', 'releases.js'];
const sandbox = { window: {} };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
for (const f of ORDER) vm.runInContext(fs.readFileSync(path.join(root, 'content', f), 'utf8'), sandbox, { filename: f });
const C = sandbox.window.PP_CONTENT;

const words = Object.values(C.lexicon);
const reviewDefault = (C.review && C.review.defaultStatus) || 'auto';
const reviewItems = (C.review && C.review.items) || {};
const reviewCats = [
  ['lesson', C.lessons.map(x => x.id)],
  ['word', Object.keys(C.lexicon)],
  ['deck', (C.decks || []).map(x => x.id)],
  ['grammar', C.grammarItems.map(x => x.id)],
  ['dialogue', Object.keys(C.dialogues)],
  ['life', C.lifeItems.map(x => x.id)],
  ['exam', C.exams.map(x => x.id)],
  ['comic', Object.keys(C.comics)],
  ['pron', ((C.pron && C.pron.groups) || []).map(x => x.id)]
];
const reviewCounts = { auto: 0, reviewed: 0, retired: 0 };
for (const [kind, ids] of reviewCats) {
  for (const id of ids) {
    const st = (reviewItems[kind + ':' + id] && reviewItems[kind + ':' + id].status) || reviewDefault;
    reviewCounts[st] = (reviewCounts[st] || 0) + 1;
  }
}
const stats = {
  lessons: C.lessons.length,
  l0: C.lessons.filter(l => l.level === 'L0').length,
  a1: C.lessons.filter(l => l.level === 'A1').length,
  a2: C.lessons.filter(l => l.level === 'A2').length,
  b1: C.lessons.filter(l => l.level === 'B1').length,
  units: C.units.length,
  words: words.length,
  nouns: words.filter(w => w.pos === 'noun').length,
  verbs: words.filter(w => w.pos === 'verb').length,
  adjectives: words.filter(w => w.pos === 'adj').length,
  others: words.filter(w => !['noun', 'verb', 'adj'].includes(w.pos)).length,
  examples: words.filter(w => w.ex).length,
  collocationWords: words.filter(w => w.collocations).length,
  collocationItems: words.reduce((n, w) => n + (w.collocations ? w.collocations.length : 0), 0),
  oppositeWords: words.filter(w => w.opposite).length,
  familyWords: words.filter(w => w.family).length,
  authored: C.lessons.reduce((n, l) => n + l.exercises.length, 0),
  grammar: C.grammarItems.length,
  grammarDrillPoints: Object.keys(C.grammarDrills || {}).length,
  grammarDrills: Object.values(C.grammarDrills || {}).reduce((n, a) => n + a.length, 0),
  dialogues: Object.keys(C.dialogues).length,
  dialogueNodes: Object.values(C.dialogues).reduce((n, d) => n + Object.keys(d.nodes).length, 0),
  comics: Object.keys(C.comics).length,
  comicPanels: Object.values(C.comics).reduce((n, p) => n + p.length, 0),
  life: C.lifeItems.length,
  exams: C.exams.length,
  examItems: C.exams.reduce((n, e) => n + e.sections.reduce((m, s) => m + (s.items ? s.items.length : 0), 0), 0),
  achievements: C.achievements.length,
  areas: C.areas.length,
  npcs: Object.keys(C.npcs).length,
  emergencyPhrases: C.emergency.reduce((n, g) => n + g.items.length, 0),
  items: C.items.length,
  wordArts: new Set(words.filter(w => w.art).map(w => w.art)).size,
  decks: (C.decks || []).length,
  deckWords: (C.decks || []).reduce((n, d) => n + d.words.length, 0),
  pronGroups: (C.pron && C.pron.groups || []).length,
  pronPairs: (C.pron && C.pron.groups || []).reduce((n, g) => n + (g.pairs ? g.pairs.length : 0), 0),
  pronDrills: (C.pron && C.pron.groups || []).reduce((n, g) => n + (g.drills ? g.drills.length : 0), 0),
  reviewAuto: reviewCounts.auto,
  reviewReviewed: reviewCounts.reviewed,
  reviewRetired: reviewCounts.retired
};

const esc = (s) => String(s).replace(/\|/g, '\\|');
const lessonRow = (l) => `| ${l.id} | ${esc(l.title)} | ${esc(l.titleDe)} | ${esc(l.objectives.join('；'))} | ${l.words.length} | ${l.minutes} 分钟 | ${l.exercises.length}${l.dialogue ? ' + 对话' : ''} |`;

let md = `# CURRICULUM · 课程大纲、覆盖率与知识点清单

> 本文件由 \`tools/gen-docs.mjs\` 根据内容包自动生成，反映当前实际内容（内容版本 ${C.version}，生成于 ${new Date().toISOString().slice(0, 10)}）。
> 课程、例句、讲解与题目均为本项目原创编写，并通过 \`tools/build-content.mjs\` 的自动校验；内容以**来源可追溯 + 自动校验**为准（不依赖人工逐条审校），不应标称为官方教材或官方考试试题。

## 1. 等级框架与当前覆盖率

CEFR 等级在图谱上按 \`等级 → 单元 → 课 → 知识点 → 任务\` 组织，先修关系由单元顺序与课程内容决定。A2 已开放 ${C.units.filter(u => u.level === 'A2').length} 个单元（${stats.a2} 课），B1 已开放 ${C.units.filter(u => u.level === 'B1').length} 个单元（${stats.b1} 课）；B2–C2 已在架构与界面中预留框架，但**当前不含已编写课程**，界面中明确标注“筹备中”，不提供空课程。

| 等级 | 主题 | 状态 | 课程数 |
|---|---|---|---|
| L0 | 声音与文字（字母、拼读、语调） | ✅ 已交付 | ${stats.l0} |
| L1 | 身边世界（并入 A1 第 2 单元） | ✅ 并入 A1-U02 | — |
| A1.1 | 初到德国（U01–U05） | ✅ 已交付 | 50 |
| A1.2 | 安顿生活（U06–U10） | ✅ 已交付 | 50 |
| A2 | 独立生活 / 职场社交 | 🟡 阶段交付：U01–U02 已上线，其余单元扩展中 | ${stats.a2} |
| B1 | 表达经历 / 观点 | 🟡 阶段交付：U01–U02 已上线，其余单元扩展中 | ${stats.b1} |
| B2 | 专业沟通 / 深入交流 | 🚧 框架预留，课程未编写 | 0 |
| C1 | 高级语言 | 🚧 框架预留，课程未编写 | 0 |
| C2 | 精细表达 | 🚧 框架预留，课程未编写 | 0 |

## 2. 首发目标 vs 实际交付（明确统计口径）

| 项目 | 计划目标 | 实际交付 | 覆盖率 | 说明 |
|---|---|---|---|---|
| L0 发音课 | 20 | ${stats.l0} | 100% | 每课含目标、讲解、词卡、听辨/拼读练习 |
| A1 课程 | 100（10 单元×10 课） | ${stats.a1} | 100% | 每单元第 10 课为综合挑战 |
| A2 课程 | 分批扩展（先交付 U01–U02） | ${stats.a2}（2 个单元，每单元 10 课） | — | U01 职场与求职进阶、U02 城市生活与绿色日常；每单元第 10 课为综合挑战；后续单元按版本更新继续扩展 |
| B1 课程 | 分批扩展（先交付 U01–U02） | ${stats.b1}（2 个单元，每单元 10 课） | — | U01 表达经历：工作、旅行与解决问题、U02 表达观点：社会、媒体与环境；每单元第 10 课为综合挑战；后续单元按版本更新继续扩展 |
| 核心词汇（词义口径） | 1000–1500 | ${stats.words}（含 ${stats.deckWords} 个词库拓展词） | ${Math.round(stats.words / 1500 * 100)}–${Math.round(stats.words / 1000 * 100)}% | 名词 ${stats.nouns}、动词 ${stats.verbs}、形容词/副词 ${stats.adjectives}、其他 ${stats.others}；每个词条含冠词/复数/词性/中文/例句/来源；另设 ${stats.decks} 个主题词库支持独立背词 |
| 例句 | 约 5000 | ${stats.examples}（词条例句）+ 对话与练习内句子 | 约 ${Math.round(stats.examples / 5000 * 100)}% | 词条例句 ${stats.examples} 条，另有 ${stats.dialogues} 段情景对话与 ${stats.authored} 道手写练习中的句子 |
| 语法点 | 60–80 | ${stats.grammar} | ${Math.round(stats.grammar / 80 * 100)}–${Math.round(stats.grammar / 60 * 100)}% | 覆盖 L0 发音规则、A1 核心语法，并含 A2/B1 预习条目（形容词变格、反身动词、情态动词过去时、被动、虚拟式 II 等） |
| 原创情景故事/对话 | 50 | ${stats.dialogues} 段（${stats.dialogueNodes} 个节点，含分支） + ${stats.comics} 篇漫画（${stats.comicPanels} 格） | ${Math.round(stats.dialogues / 50 * 100)}% | 每段对话有多个可选回答与错误恢复反馈；4 段为 NPC 任务 |
| 社会知识条目 | 100 | ${stats.life} 个主题 | ${Math.round(stats.life / 100 * 100)}% | 每条含适用范围、来源、核查日期、复查日期、免责声明与配套句型 |
| 模拟卷 | 5 套（A1） | ${stats.exams} 套（3 套 A1 + 1 套 B1） | ${Math.round(stats.exams / 5 * 100)}% | 每套含阅读 10 题、听力 10 题、写作 2 任务、口语 3 任务；全部原创，非官方试题 |
| 成就 | — | ${stats.achievements} | — | 均基于可验证学习行为，只发放一次 |
| 城市区域 | 9 | ${stats.areas} | 100% | 全部 9 个区域均有对应课程与解锁条件；“大学与公共论坛”需完成 A2-U02 后开放，对应 B1 课程 |
| NPC | 4 | ${stats.npcs} | 100% | 布鲁诺、吉塞拉、费利克斯、莫莫，各 1 个可完成分支任务 |
| 发音教室 | 发音专项（路线图 P1） | ${stats.pronGroups} 组 / ${stats.pronPairs} 组最小对立词 / ${stats.pronDrills} 句跟读 | — | 6 张原创嘴形/舌位 SVG、A/B 听辨即时反馈、正常/0.65 倍速慢读；Android 内可选本地录音回放（按需申请麦克风权限，拒绝仍可学；录音不导出、不进入备份、不做自动评分） |
| 内容来源与校验 | 全部条目可追溯 | 已自动校验 ${stats.reviewAuto} 条 / 来源复核 ${stats.reviewReviewed} 条 / 已退役 ${stats.reviewRetired} 条 | — | 每条课程/词汇/语法/对话/生活指南/模拟卷/词库/漫画/发音组均带来源与校验状态（auto / reviewed / retired）；语言内容为原创编写并通过结构/答案/引用自动校验，生活指南逐条附官方来源与核查日期；界面如实标注 |
| 词卡搭配与联想 | 高频词辅助记忆 | ${stats.collocationWords} 个词（${stats.collocationItems} 条常见搭配 / ${stats.oppositeWords} 个反义或易混 / ${stats.familyWords} 个词族联想） | — | 展示在词卡揭示阶段；语境题解析会带出首条常见搭配 |
| 词义插画 | 高频具体词 | ${stats.wordArts} 个矢量词义图 | — | 其余抽象/功能词使用主题 emoji 作为图义提示，不为抽象词强配无意义图 |
| 应急德语 | 独立入口 | ${stats.emergencyPhrases} 句 | — | 无需解锁、离线可用 |

> 说明：数量未达标的部分不虚报为完成；扩展接口已保留（在 \`content/\` 下新增数据文件并在 \`tools/build-content.mjs\` 的 ORDER 中登记即可）。

## 3. L0 · 发音与文字（${stats.l0} 课）

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
${C.lessons.filter(l => l.level === 'L0').map(lessonRow).join('\n')}

## 4. A1 · 十个单元（${stats.a1} 课）
`;

for (const u of C.units.filter(u => u.level === 'A1')) {
  md += `\n### ${u.id} · ${u.title}（${u.titleDe}）\n\n- 主题：${u.theme}\n- 单元目标：${u.objectives.join('；')}\n- 对应城市区域：${u.area}\n\n| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |\n|---|---|---|---|---|---|---|\n`;
  md += u.lessonIds.map(id => lessonRow(C.lessonById(id))).join('\n') + '\n';
}

const a2Units = C.units.filter(u => u.level === 'A2');
if (a2Units.length) {
  md += `\n## 4.1 A2 · 已开放单元（${stats.a2} 课）\n\n> A2 正在分批扩展；当前开放 ${a2Units.length} 个单元：${a2Units.map(u => '「' + u.title + '」').join('、')}。其余 A2 单元仍在制作中，界面会如实标注，不提供空课程。\n`;
  for (const u of a2Units) {
    md += `\n### ${u.id} · ${u.title}（${u.titleDe}）\n\n- 主题：${u.theme}\n- 单元目标：${u.objectives.join('；')}\n- 对应城市区域：${u.area}\n\n| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |\n|---|---|---|---|---|---|---|\n`;
    md += u.lessonIds.map(id => lessonRow(C.lessonById(id))).join('\n') + '\n';
  }
}
const b1Units = C.units.filter(u => u.level === 'B1');
if (b1Units.length) {
  md += `\n## 4.2 B1 · 已开放单元（${stats.b1} 课）\n\n> B1 正在分批扩展；当前开放 ${b1Units.length} 个单元：${b1Units.map(u => '「' + u.title + '」').join('、')}。B2–C2 仍在制作中，界面会如实标注，不提供空课程。\n`;
  for (const u of b1Units) {
    md += `\n### ${u.id} · ${u.title}（${u.titleDe}）\n\n- 主题：${u.theme}\n- 单元目标：${u.objectives.join('；')}\n- 对应城市区域：${u.area}\n\n| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |\n|---|---|---|---|---|---|---|\n`;
    md += u.lessonIds.map(id => lessonRow(C.lessonById(id))).join('\n') + '\n';
  }
}

md += `\n## 4.3 独立背词 · 主题词库（${stats.decks} 组 / ${stats.deckWords} 词）\n\n> 不属于主线课程，可在“词汇专项”中自由学习；每天可引入的新词数量受设置中的“每日新词上限”控制，已学词可随时复习且不占新词额度。同样进入 FSRS 复习队列。\n\n| ID | 标题 | 等级 | 主题 | 词数 | 学习目标 |\n|---|---|---|---|---|---|\n` +
  (C.decks || []).map(d => `| ${d.id} | ${esc(d.title)}（${esc(d.titleDe)}） | ${d.level} | ${d.topic} | ${d.words.length} | ${esc(d.objectives.join('；'))} |`).join('\n') + '\n';

md += `\n## 4.4 发音教室（${stats.pronGroups} 组 / ${stats.pronPairs} 组最小对立词 / ${stats.pronDrills} 句跟读）\n\n> 页面入口 \`#/pron\`。示范发音优先使用随 APK 内置的离线德语语音（meSpeak / eSpeak），不依赖手机预装语音包；加载失败时才回退系统 TTS。Android 应用内可选本地录音回放（按需申请麦克风权限，拒绝仍可听示范与做听辨），录音只保存在应用私有目录，不上传、不导出、不进入备份，也不做自动发音评分。\n\n| ID | 中文标题 | 德语标题 | 示意图 | 最小对立词 | 跟读句 |\n|---|---|---|---|---|---|\n` +
  (C.pron && C.pron.groups || []).map(g => `| ${g.id} | ${esc(g.title)} | ${esc(g.titleDe)} | ${g.diagram} | ${g.pairs ? g.pairs.length : 0} | ${g.drills ? g.drills.length : 0} |`).join('\n') + '\n';

md += `\n## 5. 语法工坊（${stats.grammar} 个条目 / ${stats.grammarDrillPoints} 个语法点随堂小测共 ${stats.grammarDrills} 题）\n\n> 每个语法条目可展开随堂小测（每个语法点 3 题，即时反馈与解析，最佳成绩保存在本机）。\n\n| ID | 等级 | 标题 | 对应课程 |\n|---|---|---|---|\n` +
  C.grammarItems.map(g => `| ${g.id} | ${g.level} | ${esc(g.title)} | ${(g.lessons || []).join(', ') || '—'} |`).join('\n') + '\n';

md += `\n## 6. 情景对话与 NPC 任务（${stats.dialogues} 段）\n\n| ID | 标题 | 角色 | 等级 | 节点数 | 奖励 | 类型 |\n|---|---|---|---|---|---|---|\n` +
  Object.values(C.dialogues).map(d => `| ${d.id} | ${esc(d.title)} | ${d.npc || '—'} | ${d.level} | ${Object.keys(d.nodes).length} | ${d.reward ? (d.reward.xp + ' XP / ' + d.reward.coins + ' 金币' + (d.reward.item ? ' / ' + d.reward.item : '')) : '—'} | ${d.quest ? 'NPC 任务' : '情景对话'} |`).join('\n') + '\n';

md += `\n## 7. 原创漫画（${stats.comics} 篇 / ${stats.comicPanels} 格）\n\n| ID | 格数 | 说明 |\n|---|---|---|\n` +
  Object.entries(C.comics).map(([id, p]) => `| ${id} | ${p.length} | ${esc(p.map(x => x.zh).join(' → '))} |`).join('\n') + '\n';

md += `\n## 8. 德国生活指南（${stats.life} 个主题）\n\n| ID | 主题 | 适用范围 | 来源 | 核查日期 | 计划复查 |\n|---|---|---|---|---|---|\n` +
  C.lifeItems.map(t => `| ${t.id} | ${esc(t.title)} | ${esc(t.jurisdiction)} | ${t.source_url} | ${t.checked_at} | ${t.review_due} |`).join('\n') + '\n';

md += `\n## 9. 考试中心（${stats.exams} 套 / ${stats.examItems} 道客观题）\n\n| ID | 标题 | 时长 | 阅读 | 听力 | 写作 | 口语 |\n|---|---|---|---|---|---|---|\n` +
  C.exams.map(e => `| ${e.id} | ${esc(e.title)} | ${e.minutes} 分钟 | ${e.sections[0].items.length} | ${e.sections[1].items.length} | ${e.sections[2].tasks.length}（自评） | ${e.sections[3].tasks.length}（自评） |`).join('\n') +
  `\n\n- 写作与口语不提供虚假的“自动评分”，采用明确量规自评 + 参考范文，并在结果页透明说明限制。\n- 所有模拟题均为原创，不含任何官方样题；成绩不代表官方考试结果。\n`;

md += `\n## 10. 题型目录与能力方向\n\n| 题型 | 代码 | 目标 | 说明 |\n|---|---|---|---|\n| 看词选义 | choice | 识别 | 干扰项来自同词性/同主题词 |
| 看词选图 / 看图选词 | picture | 识别 | 图片四选一；有清晰图义（原创 SVG 或具体 emoji）的词条才出图片题 |
| 课末车轮战 | exercise(roundup) | 巩固 | 自评“不认识 / 有点模糊”的词在课末换题型再考一次；首答正确记为“斩词”，答错仍留在待巩固 |\n| 听音选词 | listen | 听辨 | 内置离线语音（优先）或系统 TTS，可慢速重播；以德语词形为选项 |\n| 主动拼写 | spell | 主动回忆 | 支持 ä ö ü ß 输入栏、首字母提示、看答案 |\n| 冠词选择 | article | 语法性别 | der/die/das |\n| 语境完形 | choice(cloze) | 迁移 | 从词条例句中挖空 |\n| 句子排序 | order | 语序 | 词块点击，允许多种合法词序容错（去尾部标点） |\n| 翻译输入 | translate | 主动表达 | 支持多个可接受答案与尾部标点容错 |\n| 配对 | match | 搭配 | 左右配对（引擎已实现，当前内容含较少） |\n| 口语自评 | speak | 说 | 示范 + 自查；不录音、不做虚假发音评分（发音教室提供可选的本机录音回放用于自我对比） |\n| NPC 分支对话 | dialogue | 实用交流 | 多分支、错误有解释并可重试 |\n\n能力方向独立记录：\`recognition / listening / production / article / context\`。同一词义的不同方向是不同复习卡，不互相冒充成功。\n`;

md += `\n## 11. 词汇主题分布\n\n| 主题 | 词条数 |\n|---|---|\n` +
  Object.entries(words.reduce((m, w) => { m[w.topic] = (m[w.topic] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`).join('\n') + '\n';

md += `\n## 12. 已知差距与后续内容计划\n\n1. 词汇量 ${stats.words} / 目标 1000–1500；例句 ${stats.examples} / 目标约 5000。后续按主题批量补充并通过自动校验与来源核对。
2. 语法条目 ${stats.grammar} / 目标 60–80（另配套 ${stats.grammarDrills} 道随堂小测）；A2 已开放 ${a2Units.length} 个单元（${stats.a2} 课）、B1 已开放 ${b1Units.length} 个单元（${stats.b1} 课）并配套练习，其余 A2 / B1 单元与更高等级仍需继续扩展。\n3. 情景对话 ${stats.dialogues} 段 / 目标 50 段；漫画 ${stats.comics} 篇。\n4. 德国生活指南 ${stats.life} 个主题 / 目标 100 条；法规类信息需在复查日期前核对官方来源。\n5. 模拟卷 ${stats.exams} 套（3 套 A1 + 1 套 B1）/ 目标 A1 5 套，B1 及更高等级模拟卷继续扩展。\n6. 口语与发音教室不做自动发音评分；发音教室提供可选的本机录音回放（按需申请麦克风权限，拒绝仍可完整使用；录音不导出、不进入备份），真人录音与自动评估仍待后续版本。\n7. 内容以**来源可追溯 + 自动校验**为准（不依赖人工逐条审校）：语言内容由本项目原创编写并通过结构、答案与引用完整性校验，生活指南逐条附官方来源、核查日期与复查日期；后续内容增量随版本发布并记录在更新记录中。\n`;

fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'CURRICULUM.md'), md);

/* 机器可读 provenance */
const artFiles = [];
function walk(dir, base) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, base);
    else if (e.name.endsWith('.svg')) artFiles.push(path.relative(base, full).replace(/\\/g, '/'));
  }
}
if (fs.existsSync(path.join(root, 'art'))) walk(path.join(root, 'art'), root);
const provenance = {
  generatedAt: new Date().toISOString(),
  contentVersion: C.version,
  stats,
  sources: C.sources,
  contentLicense: '原创内容 © 2026 Plauderpanda / Pocket Universe；随项目分发；见 docs/LICENSES/ORIGINAL-CONTENT.md',
  software: [
    { name: 'py-fsrs', version: '5.1.0', license: 'MIT', url: 'https://github.com/open-spaced-repetition/py-fsrs', usage: 'js/fsrs.js 移植参考与测试向量生成' },
    { name: 'meSpeak.js (meSpeak-front 2.0.7 + meSpeak-core 2.0.6) + eSpeak 德语语音', version: '2.0.7 / 2.0.6', license: 'GPL-3.0-or-later', url: 'https://www.masswerk.at/mespeak/', usage: '随 APK 内置的离线德语语音合成（vendor/mespeak/），已做小补丁：voice-de.js 内联经 Blob URL 加载、卸载事件改用 pagehide' }
  ],
  assets: [
    { id: 'art.characters', type: 'illustration', files: artFiles.filter(f => /art\/(bao|npc|bruno|gisela|felix|momo)/.test(f)), creator: 'Plauderpanda 原创（tools/gen-characters.mjs）', license: '原创，随项目分发', reviewStatus: '风格统一性已目检；无第三方素材' },
    { id: 'art.map', type: 'illustration', files: artFiles.filter(f => f.endsWith('art/map.svg')), creator: 'Plauderpanda 原创', license: '原创', reviewStatus: '已目检' },
    { id: 'art.room_items', type: 'illustration', files: artFiles.filter(f => f.includes('art/items/') || f.endsWith('art/room.svg')), creator: 'Plauderpanda 原创', license: '原创', reviewStatus: '已目检' },
    { id: 'art.words', type: 'illustration', files: artFiles.filter(f => f.includes('art/words/')), creator: 'Plauderpanda 原创', license: '原创', reviewStatus: '已按词义绘制；抽象词使用 emoji 替代' },
    { id: 'art.pron', type: 'illustration', files: artFiles.filter(f => f.includes('art/pron/')), creator: 'Plauderpanda 原创（tools/gen-pron.mjs）', license: '原创，随项目分发', reviewStatus: '风格统一性已目检；无第三方素材' },
    { id: 'art.badges', type: 'illustration', files: artFiles.filter(f => f.includes('art/badge/')), creator: 'Plauderpanda 原创', license: '原创', reviewStatus: '已目检' },
    { id: 'audio.tts', type: 'tts', files: [], creator: '设备系统 TTS（运行时合成）', license: '不随 APK 分发音频', reviewStatus: '合成语音，非真人录音' }
  ],
  fonts: { bundled: false, stack: '系统字体（Noto Sans SC / PingFang SC / Microsoft YaHei / Noto Sans）' },
  wordArtsMissing: words.filter(w => !w.art).map(w => w.id).length
};
fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'docs', 'provenance.json'), JSON.stringify(provenance, null, 2));
fs.writeFileSync(path.join(root, 'docs', 'content-stats.json'), JSON.stringify({ generatedAt: provenance.generatedAt, stats }, null, 2));
console.log('docs/CURRICULUM.md 已生成；统计:', JSON.stringify(stats));
