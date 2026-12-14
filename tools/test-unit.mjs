#!/usr/bin/env node
/* 单元测试：工具函数、FSRS 接口、调度队列、判分、课程会话、解锁、成就幂等、状态迁移 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const web = path.join(root, 'app', 'src', 'main', 'assets', 'web');
const store = {};
const timers = [];
const sandbox = {
  console, Date, Math, JSON, setTimeout: (fn) => { timers.push(fn); return timers.length; }, clearTimeout: () => {},
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } }
};
sandbox.window = sandbox; sandbox.window.window = sandbox;
vm.createContext(sandbox);
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(web, rel), 'utf8'), sandbox, { filename: rel });

// 内容与引擎
['content/content-lib.js', 'content/courses-l0.js', 'content/courses-a1-1.js', 'content/courses-a1-2.js', 'content/courses-a1-3.js',
 'content/courses-a1-4.js', 'content/courses-a1-5.js', 'content/courses-a2-1.js', 'content/courses-a2-2.js', 'content/courses-b1-1.js', 'content/courses-b1-2.js', 'content/vocab-decks.js', 'content/vocab-a1-ext.js', 'content/pron-lab.js', 'content/dialogues.js', 'content/dialogues-b1.js', 'content/comics.js', 'content/grammar.js', 'content/grammar-drills.js', 'content/grammar-b1.js',
 'content/life.js', 'content/life-b1.js', 'content/exams.js', 'content/exams-b1.js', 'content/world.js', 'content/enrich.js', 'content/review-status.js', 'content/releases.js',
 'js/registry.js', 'js/util.js', 'js/fsrs.js', 'js/state.js', 'js/audio.js', 'js/ui.js', 'js/review-status.js', 'js/writing.js', 'js/updates.js', 'js/scheduler.js', 'js/analytics.js', 'js/engine.js'
].forEach(load);

const PP = sandbox.PP;
const C = sandbox.PP_CONTENT;
const U = PP.util, F = PP.FSRS;
let passed = 0, failed = 0;
const failures = [];
function test(name, fn) {
  try { fn(); passed += 1; console.log('  ✔ ' + name); }
  catch (e) { failed += 1; console.log('  ✖ ' + name + ' — ' + e.message); failures.push(name + ': ' + e.stack); }
}
function eq(a, b, msg) { if (a !== b) throw new Error((msg || '') + ' 期望 ' + JSON.stringify(b) + ' 实际 ' + JSON.stringify(a)); }
function ok(v, msg) { if (!v) throw new Error(msg || '断言失败'); }
function near(a, b, tol, msg) { if (Math.abs(a - b) > tol) throw new Error((msg || '') + ' 期望≈' + b + ' 实际 ' + a); }

PP.state.init();
// 模拟音频初始化（无原生桥、无 speechSynthesis）
PP.audio.init();

console.log('\n[A] 工具与判分');
test('normalizeDe: NFC 合并组合变音并压缩空白', () => {
  const nfc = 'Apfel'.normalize('NFC');
  eq(U.normalizeDe('  a\u0308  b\t c '), 'ä b c');
  eq(U.normalizeDe(nfc), nfc);
});
test('checkAnswer: 默认忽略大小写，caseSensitive 时区分', () => {
  ok(U.checkAnswer('apfel', ['Apfel']));
  ok(!U.checkAnswer('apfel', ['Apfel'], { ignoreCase: false }));
  ok(U.checkAnswer('  Ich heiße Bao.  ', ['Ich heiße Bao.']));
});
test('checkAnswer: 同义表达与尾部标点', () => {
  ok(U.checkAnswer('Ich möchte einen Kaffee', ['Ich möchte einen Kaffee.'], { trimPunct: true }));
  ok(U.checkAnswer('Einen Kaffee und ein Brot, bitte', ['Einen Kaffee und ein Brot, bitte.'], { trimPunct: true }));
  ok(!U.checkAnswer('Ich möchte ein Kaffee', ['Ich möchte einen Kaffee.']));
});
test('grade: 各题型', () => {
  eq(PP.engine.grade({ type: 'choice', answer: 'zwei' }, 'zwei'), true);
  eq(PP.engine.grade({ type: 'choice', answer: 'zwei' }, 'zehn'), false);
  eq(PP.engine.grade({ type: 'spell', answer: 'Brötchen', accepted: ['Brötchen'] }, 'brötchen'), true);
  eq(PP.engine.grade({ type: 'order', answer: 'Ich heiße Bao.' }, 'Ich  heiße  Bao.'), true);
  eq(PP.engine.grade({ type: 'order', answer: 'Ich heiße Bao.' }, 'Ich heiße Bao'), true);
  eq(PP.engine.grade({ type: 'match' }, 'matched'), true);
  eq(PP.engine.grade({ type: 'article', answer: 'die' }, 'die'), true);
});

console.log('\n[B] FSRS 与调度');
test('新卡片四档间隔单调递增（Again ≤ Hard ≤ Good ≤ Easy）', () => {
  const c = F.newCard({ now: 1000000 });
  const p = F.preview(c, 1000000);
  ok(p[1].due <= p[2].due && p[2].due <= p[3].due && p[3].due <= p[4].due, JSON.stringify(p));
  eq(p[1].minutes, 1); eq(p[2].minutes, 6); eq(p[3].minutes, 10);
  ok(p[4].minutes >= 15 * 1440);
});
test('Again 进入重新学习并记录遗忘次数', () => {
  const card = PP.scheduler.ensureCard('n.apfel', 'recognition');
  const learned = F.schedule(card, 3, 1000); // Good
  card.state = learned.state; card.step = learned.step; card.stability = learned.stability;
  card.difficulty = learned.difficulty; card.due = learned.due; card.lastReview = learned.lastReview;
  // 直接设为 Review 状态再答错
  card.state = F.State.Review; card.step = null; card.stability = 10; card.difficulty = 5; card.lastReview = 1000; card.due = 1000 + 86400000;
  card.reps = 3;
  const res = PP.scheduler.record(card, { correct: false }, undefined);
  eq(res.rating, F.Rating.Again);
  eq(card.state, F.State.Relearning);
  eq(card.lapses, 1);
  eq(PP.state.get().logs[PP.state.get().logs.length - 1].algorithm, 'fsrs-5.1.0-js');
});
test('手动修正评分覆盖自动建议', () => {
  const card = PP.scheduler.ensureCard('n.buch', 'recognition');
  const res = PP.scheduler.record(card, { correct: true, hints: 0 }, F.Rating.Hard);
  eq(res.rating, F.Rating.Hard);
});
test('每日队列交错：相邻卡片不同词', () => {
  PP.state.update(s => {
    s.cards = {};
    ['n.tisch', 'n.stuhl', 'n.lampe'].forEach(id => { PP.scheduler.ensureCard(id, 'recognition'); PP.scheduler.ensureCard(id, 'listening'); });
    Object.values(s.cards).forEach(c => { c.due = Date.now() - 1000; });
  }, true);
  const q = PP.scheduler.dailyQueue(6);
  eq(q.length, 6);
  for (let i = 1; i < q.length; i++) ok(q[i].senseId !== q[i - 1].senseId, '相邻同词: ' + q[i].senseId);
});
test('到期计数与到期卡片一致', () => {
  eq(PP.scheduler.dueCount(), Object.values(PP.state.get().cards).filter(c => c.due <= Date.now()).length);
});
test('掌握度按方向独立统计', () => {
  PP.state.update(s => { s.cards = {}; }, true);
  const a = PP.scheduler.ensureCard('n.apfel', 'recognition');
  a.state = F.State.Review; a.reps = 4; a.stability = 30; a.lastReview = Date.now() - 86400000;
  const b = PP.scheduler.ensureCard('n.apfel', 'production');
  b.reps = 1;
  const m = PP.scheduler.masteryOf('n.apfel');
  eq(m.recognition, 2); eq(m.production, 0.5);
});

console.log('\n[C] 课程内容与练习生成');
test('全部 160 课可生成步骤，且每课至少 1 道练习', () => {
  eq(C.lessons.length, 160);
  for (const l of C.lessons) {
    const steps = PP.engine.buildSteps(l);
    ok(steps.length > 4, l.id + ' 步骤过少');
    const exs = steps.filter(s => s.kind === 'exercise');
    ok(exs.length >= 1, l.id + ' 无练习');
    ok(steps[steps.length - 1].kind === 'done', l.id + ' 未以 done 结束');
  }
});
test('所有选择题/听力/冠词题答案均在选项中，输入题答案可判定为正确', () => {
  for (const l of C.lessons) {
    const steps = PP.engine.buildSteps(l);
    for (const s of steps) {
      if (s.kind !== 'exercise') continue;
      const ex = s.ex;
      if (['choice', 'listen', 'article', 'cloze', 'picture'].includes(ex.type)) {
        ok(ex.options.includes(ex.answer), l.id + ' 选项缺答案: ' + ex.id);
        eq(PP.engine.grade(ex, ex.answer), true, l.id + ' 正确答案未判对: ' + ex.id);
        const wrong = ex.options.find(o => o !== ex.answer);
        if (wrong !== undefined) eq(PP.engine.grade(ex, wrong), false, l.id + ' 错误选项被判对: ' + ex.id);
      } else if (ex.type === 'spell' || ex.type === 'translate') {
        const acc = (ex.accepted && ex.accepted[0]) || ex.answer;
        eq(PP.engine.grade(ex, acc), true, l.id + ' 输入题标准答案未判对: ' + ex.id);
      } else if (ex.type === 'order') {
        eq(PP.engine.grade(ex, ex.answer), true, l.id + ' 排序题答案未判对: ' + ex.id);
      }
    }
  }
});

console.log('\n[D] 学习闭环与持久化');
test('完成一课：奖励、进度、卡片、日志、成就只发一次', () => {
  PP.state.resetAll();
  const before = { xp: PP.state.get().game.xp, coins: PP.state.get().game.coins };
  const s = PP.engine.startLesson('L0.01', true);
  let guard = 0;
  while (guard++ < 200) {
    const step = PP.engine.currentStep(s);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      if (ex.type === 'speak') PP.engine.submit(s, ex, 'done', { selfAssess: true });
      else if (ex.type === 'match') PP.engine.submit(s, ex, 'matched', {});
      else if (ex.type === 'order') PP.engine.submit(s, ex, ex.answer, {});
      else if (ex.type === 'spell' || ex.type === 'translate') PP.engine.submit(s, ex, (ex.accepted && ex.accepted[0]) || ex.answer, {});
      else PP.engine.submit(s, ex, ex.answer, {});
    }
    PP.engine.advance(s);
  }
  const res = PP.engine.finishLesson(s);
  ok(res.firstCompletion, '首次完成');
  eq(res.accuracy, 1);
  eq(PP.engine.lessonStatus('L0.01'), 'done');
  ok(PP.state.get().game.xp > before.xp + 50, 'XP 增加');
  ok(Object.keys(PP.state.get().cards).length >= 4, '生成了复习卡');
  ok(PP.state.get().logs.length >= 4, '记录了复习日志');
  ok(PP.state.get().game.achievements['ach.first-step'], '解锁首课成就');
  const xpAfter = PP.state.get().game.xp, coinsAfter = PP.state.get().game.coins;
  ok(Math.abs((PP.state.today().seconds) - 0) > 0, '累计学习时长');
  // 重玩同一课
  const s2 = PP.engine.startLesson('L0.01', true);
  while (true) {
    const step = PP.engine.currentStep(s2);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const ans = ex.type === 'order' ? ex.answer : (ex.type === 'spell' || ex.type === 'translate' ? ((ex.accepted && ex.accepted[0]) || ex.answer) : (ex.type === 'speak' ? 'done' : (ex.type === 'match' ? 'matched' : ex.answer)));
      PP.engine.submit(s2, ex, ans, {});
    }
    PP.engine.advance(s2);
  }
  const res2 = PP.engine.finishLesson(s2);
  ok(!res2.firstCompletion, '重玩不算首次完成');
  ok(PP.state.get().game.coins - coinsAfter < 60, '重玩不重复发大额奖励');
  ok(PP.state.get().game.xp > xpAfter, '重玩仍按练习给少量 XP');
});
test('克隆状态可完整恢复（备份往返）', () => {
  const st = PP.state.get();
  const raw = JSON.stringify(st);
  const clone = JSON.parse(raw);
  PP.state.replaceState(clone);
  eq(Object.keys(PP.state.get().cards).length, Object.keys(st.cards).length);
  eq(PP.engine.lessonStatus('L0.01'), 'done');
  ok(PP.state.get().game.achievements['ach.first-step'], '成就随备份恢复');
});
test('拒绝更高 schema 的备份', () => {
  let threw = false;
  try { PP.state.replaceState({ schema: 99, profile: {}, progress: {}, cards: {} }); } catch (e) { threw = true; }
  ok(threw, '应拒绝未来版本 schema');
});
test('备份缺字段时补齐默认值', () => {
  PP.state.replaceState({ schema: 1, profile: { onboarded: true }, progress: { lessons: {} }, cards: {}, tts: { ready: true } });
  eq(PP.state.get().profile.onboarded, true);
  ok(Array.isArray(PP.state.get().logs), 'logs 默认数组');
  eq(PP.state.get().tts.ready, true);
  eq(PP.state.get().profile.dailyMinutes, 10);
});

console.log('\n[E] 解锁、成就与任务幂等');
test('单元解锁顺序：A1-U01 可直接进入，后续需完成前一单元', () => {
  PP.state.resetAll();
  ok(PP.engine.unitUnlocked('L0'));
  ok(PP.engine.unitUnlocked('A1-U01'));
  ok(!PP.engine.unitUnlocked('A1-U02'));
  PP.state.update(s => {
    C.units.find(u => u.id === 'A1-U01').lessonIds.forEach(id => { s.progress.lessons[id] = { status: 'done' }; });
  }, true);
  ok(PP.engine.unitCompleted('A1-U01'));
  ok(PP.engine.unitUnlocked('A1-U02'));
});
test('区域按前置课程/单元解锁', () => {
  const home = C.areas.find(a => a.id === 'home');
  const station = C.areas.find(a => a.id === 'station');
  const shopping = C.areas.find(a => a.id === 'shopping');
  const uni = C.areas.find(a => a.id === 'university');
  ok(PP.engine.areaUnlocked(home));
  ok(!PP.engine.areaUnlocked(station));
  ok(PP.engine.areaUnlocked(shopping), '完成 A1-U01 后商业街解锁');
  ok(!PP.engine.areaUnlocked(uni), '完成 A2-U02 前大学与公共论坛保持锁定');
  PP.state.update(s => {
    C.units.find(u => u.id === 'A2-U02').lessonIds.forEach(id => { s.progress.lessons[id] = { status: 'done' }; });
  }, true);
  ok(PP.engine.areaUnlocked(uni), '完成 A2-U02 后大学与公共论坛解锁');
});
test('任务奖励只发一次', () => {
  PP.state.resetAll();
  eq(PP.engine.completeQuest('quest.test', 40, 20, 'item.cup'), true);
  const c1 = PP.state.get().game.coins;
  eq(PP.engine.completeQuest('quest.test', 40, 20, 'item.cup'), false);
  eq(PP.state.get().game.coins, c1);
  ok(PP.state.get().game.inventory.includes('item.cup'));
});
test('情景对话奖励只发一次', () => {
  PP.state.resetAll();
  eq(PP.engine.awardDialogue('d.bakery', 25, 12), true);
  const xp = PP.state.get().game.xp;
  eq(PP.engine.awardDialogue('d.bakery', 25, 12), false);
  eq(PP.state.get().game.xp, xp);
});
test('成就条件：words 与 exam', () => {
  PP.state.resetAll();
  ok(!PP.state.get().game.achievements['ach.exam-a1']);
  PP.state.update(s => { s.exams.push({ examId: 'exam.a1.a', title: 'A1 模拟卷 A', score: 66, at: Date.now() }); }, true);
  const newly = PP.engine.checkAchievements();
  ok(newly.some(a => a.id === 'ach.exam-a1'), '模拟考 ≥60% 解锁成就');
  ok(PP.state.get().game.achievements['ach.exam-a1'], '成就记录');
  const again = PP.engine.checkAchievements();
  ok(!again.some(a => a.id === 'ach.exam-a1'), '成就不会重复发放');
});

console.log('\n[F] 备份导出结构');
test('导出的状态包含 schema / 内容版本 / 算法版本', () => {
  const st = PP.state.get();
  PP.state.save(true);
  const raw = store['plauderpanda.state.v1'];
  ok(raw && raw.length > 100, '已写入存储');
  const parsed = JSON.parse(raw);
  eq(parsed.schema, 1);
  ok(parsed.contentVersion === C.version);
  eq(parsed.algorithmVersion, F.ALGORITHM_VERSION);
  ok(parsed.cards && parsed.profile && parsed.progress && parsed.game);
});

console.log('\n[G] 词汇专项（主题词库 / 收藏词单 / 每日新词上限）');
test('词库数据完整：12 组、271 词、全部有例句与导入讲解', () => {
  eq(C.decks.length, 12);
  let total = 0;
  for (const d of C.decks) {
    ok(d.words.length >= 15, d.id + ' 词数过少');
    ok(d.intro.length >= 1, d.id + ' 缺导入');
    for (const wid of d.words) { const w = C.lexicon[wid]; ok(w && w.ex, d.id + ' 词条缺例句: ' + wid); }
    total += d.words.length;
  }
  eq(total, 271);
  const deckOnly = new Set(C.decks.flatMap(d => d.words));
  const lessonWords = new Set(C.lessons.flatMap(l => l.words));
  for (const wid of deckOnly) ok(!lessonWords.has(wid), '词库词与主线课程重叠: ' + wid);
});
test('每个词库都能生成完整课程步骤', () => {
  for (const d of C.decks) {
    const steps = PP.engine.buildSteps(PP.engine.deckToLesson(d));
    ok(steps.length > 10, d.id + ' 步骤过少');
    ok(steps[steps.length - 1].kind === 'done', d.id + ' 未以 done 结束');
    ok(steps.filter(s => s.kind === 'exercise').length >= 10, d.id + ' 练习不足');
  }
});
test('每日新词上限：超额自动截断并记录已学新词', () => {
  PP.state.resetAll();
  PP.state.update(s => { s.profile.dailyNewWords = 3; }, true);
  const r1 = PP.engine.startDeck('DECK.zeit');
  ok(r1.session && r1.newCount === 3 && r1.skipped === 19, '应只取 3 个新词，跳过 19');
  ok(!!r1.session.note, '会话带有新词额度提示');
  const wordSteps = r1.session.steps.filter(s => s.kind === 'word').length;
  eq(wordSteps, 3);
  // 模拟学完这 3 个词：进入词卡即建卡并计入今日新词
  r1.session.steps.filter(s => s.kind === 'word').forEach(s => PP.engine.registerWordCards(r1.session, s.wordId));
  eq(PP.engine.newWordAllowance(), 0);
  eq(PP.engine.startDeck('DECK.stadt').error, 'limit');
  // 已学过的词不受新词上限限制
  PP.state.update(s => { s.profile.dailyNewWords = 10; }, true);
  const r2 = PP.engine.startDeck('DECK.zeit');
  eq(r2.oldCount, 3); eq(r2.newCount, 7);
  eq(r2.session.steps.filter(s => s.kind === 'word').length, 10);
});
test('完成词库：首次奖励 25 XP / 15 金币且只发一次，重学只给少量', () => {
  PP.state.resetAll();
  PP.state.update(s => { s.profile.dailyNewWords = 30; }, true);
  const r = PP.engine.startDeck('DECK.kleidung');
  const s = r.session;
  let guard = 0;
  while (guard++ < 300) {
    const step = PP.engine.currentStep(s);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const ans = ex.type === 'order' ? ex.answer : (ex.type === 'spell' || ex.type === 'translate' ? ((ex.accepted && ex.accepted[0]) || ex.answer) : (ex.type === 'speak' ? 'done' : (ex.type === 'match' ? 'matched' : ex.answer)));
      PP.engine.submit(s, ex, ans, {});
    }
    PP.engine.advance(s);
  }
  const res = PP.engine.finishLesson(s);
  ok(res.firstCompletion, '词库首次完成');
  eq(res.xp, r.session.answers.length * 6 + 25, '首次奖励 25 XP');
  eq(PP.engine.deckProgress('DECK.kleidung').done, true);
  ok(C.decks.find(d => d.id === 'DECK.kleidung').words.every(w => PP.scheduler.cardsForWord(w).length > 0), '词库词均生成复习卡');
  // 重学
  const r2 = PP.engine.startDeck('DECK.kleidung');
  const s2 = r2.session;
  guard = 0;
  while (guard++ < 300) {
    const step = PP.engine.currentStep(s2);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const ans = ex.type === 'order' ? ex.answer : (ex.type === 'spell' || ex.type === 'translate' ? ((ex.accepted && ex.accepted[0]) || ex.answer) : (ex.type === 'speak' ? 'done' : (ex.type === 'match' ? 'matched' : ex.answer)));
      PP.engine.submit(s2, ex, ans, {});
    }
    PP.engine.advance(s2);
  }
  const res2 = PP.engine.finishLesson(s2);
  ok(!res2.firstCompletion, '重学不算首次');
  eq(res2.xp, s2.answers.length * 6 + 5, '重学只给 5 XP 额外奖励');
});
test('收藏词单：解析为课程并按普通练习发少量奖励', () => {
  PP.state.resetAll();
  PP.state.update(s => { s.favorites = ['n.apfel', 'n.tisch', '不存在的词']; }, true);
  const lesson = PP.engine.resolveLesson('CUSTOM.favorites');
  ok(lesson && lesson.words.length === 2, '只包含有效收藏词');
  const s = PP.engine.startLesson('CUSTOM.favorites', true);
  ok(s.steps.filter(x => x.kind === 'word').length === 2, '词卡步骤为 2');
});

console.log('\n[H] 错题本与薄弱点重练');
function rightAnswerFor(ex) {
  if (ex.type === 'order') return ex.answer;
  if (ex.type === 'spell' || ex.type === 'translate') return (ex.accepted && ex.accepted[0]) || ex.answer;
  if (ex.type === 'speak') return 'done';
  if (ex.type === 'match') return 'matched';
  return ex.answer;
}
test('错题记录与薄弱点统计：同词同方向累加，重新答错可重新打开', () => {
  PP.state.resetAll();
  const m1 = PP.state.recordMistake('n.apfel', 'recognition', { type: 'choice', source: 'lesson', lessonId: 'L0.01' });
  PP.state.recordMistake('n.apfel', 'recognition', { type: 'choice', source: 'lesson' });
  PP.state.recordMistake('n.tisch', 'listening', { type: 'listen', source: 'review' });
  eq(PP.state.activeMistakes().length, 2, '两个错题条目');
  eq(m1.wrong, 2, '同词同方向累加错误次数');
  eq(PP.state.mistakeSummary().byDir.recognition, 1);
  eq(PP.state.mistakeSummary().byDir.listening, 1);
  PP.state.resolveMistake('n.apfel::recognition');
  eq(PP.state.activeMistakes().length, 1, '答对后移出待巩固');
  eq(PP.state.mistakeSummary().resolvedCount, 1, '已攻克计数');
  PP.state.recordMistake('n.apfel', 'recognition', { type: 'spell', source: 'lesson' });
  eq(PP.state.activeMistakes().length, 2, '再次答错重新进入待巩固');
  eq(PP.state.mistakeSummary().resolvedCount, 0, '已攻克计数回退');
});
test('错题重练：换技能方向 / 换语境，并保留原错题键', () => {
  PP.state.resetAll();
  PP.state.recordMistake('n.apfel', 'recognition', { type: 'choice', source: 'lesson' });
  PP.state.recordMistake('n.tisch', 'context', { type: 'choice', source: 'lesson' });
  const lesson = PP.engine.mistakesLesson({});
  ok(lesson && lesson.isMistakes, '生成错题课程');
  ok(PP.engine.resolveLesson('CUSTOM.mistakes'), 'resolveLesson 支持 CUSTOM.mistakes');
  eq(lesson.words.length, 0, '错题重练不重复展示词卡');
  eq(lesson.exercises.length, 2, '两条错题生成两道练习');
  ok(lesson.exercises.every(e => e.wordId && e.mistakeKey && e.dir), '每题保留词、错题键与方向');
  const ap = lesson.exercises.find(e => e.wordId === 'n.apfel');
  ok(ap.dir !== 'recognition', 'apfel 换了方向: ' + ap.dir);
  eq(ap.mistakeKey, 'n.apfel::recognition');
  const ti = lesson.exercises.find(e => e.wordId === 'n.tisch');
  ok(ti.dir !== 'context', 'tisch 从语境换成其他方向: ' + ti.dir);
  const filtered = PP.engine.mistakesLesson({ dir: 'recognition' });
  eq(filtered.exercises.length, 1, '按薄弱方向筛选');
  eq(filtered.exercises[0].wordId, 'n.apfel');
  eq(PP.engine.mistakesLesson({ key: '不存在' }), null, '无匹配返回 null');
});
test('错题重练流程：首答正确移入已攻克，重试不算，日首次完成有奖励', () => {
  PP.state.resetAll();
  PP.state.recordMistake('n.apfel', 'recognition', { type: 'choice', source: 'lesson' });
  const r1 = PP.engine.startMistakes({});
  ok(r1.session && r1.count === 1, '开始重练');
  const s1 = r1.session;
  while (true) {
    const step = PP.engine.currentStep(s1);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const wrong = ex.options ? ex.options.find(o => String(o) !== String(ex.answer)) : '___falsch___';
      PP.engine.submit(s1, ex, wrong, {});
      eq(PP.state.activeMistakes().length, 1, '重练答错仍留在待巩固');
      PP.engine.submit(s1, ex, rightAnswerFor(ex), {});
      eq(PP.state.activeMistakes().length, 1, '重试答对不算首答正确');
    }
    PP.engine.advance(s1);
  }
  const r2 = PP.engine.startMistakes({});
  const s2 = r2.session;
  while (true) {
    const step = PP.engine.currentStep(s2);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      PP.engine.submit(s2, ex, rightAnswerFor(ex), {});
      eq(PP.state.activeMistakes().length, 0, '首答正确移入已攻克');
    }
    PP.engine.advance(s2);
  }
  const fin = PP.engine.finishLesson(s2);
  eq(fin.lessonTitle, '错题重练');
  eq(fin.xp, 6 + 10, '答题 XP + 当日首次完成奖励');
  PP.state.recordMistake('n.tisch', 'listening', { type: 'listen', source: 'lesson' });
  const r3 = PP.engine.startMistakes({});
  const s3 = r3.session;
  while (true) {
    const step = PP.engine.currentStep(s3);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      PP.engine.submit(s3, step.ex, rightAnswerFor(step.ex), {});
    }
    PP.engine.advance(s3);
  }
  const fin3 = PP.engine.finishLesson(s3);
  eq(fin3.xp, 6, '当日第二次重练只有答题 XP');
});
test('错题本随状态保存，旧数据缺字段时自动补齐', () => {
  PP.state.resetAll();
  PP.state.recordMistake('n.apfel', 'recognition', { type: 'choice', source: 'lesson' });
  ok(PP.state.get().mistakes['n.apfel::recognition'], '状态中包含错题');
  const raw = JSON.parse(JSON.stringify(PP.state.get()));
  delete raw.mistakes;
  PP.state.replaceState(raw);
  ok(PP.state.get().mistakes && typeof PP.state.get().mistakes === 'object', '旧备份自动补齐 mistakes 字段');
});

console.log('\n[I] 发音教室内容');
test('发音教室：6 组内容完整，28 组最小对立词与 5 句跟读', () => {
  const pron = C.pron;
  ok(pron && Array.isArray(pron.groups), '缺少 PP_CONTENT.pron');
  eq(pron.groups.length, 6, '发音组数量');
  const ids = new Set();
  let pairs = 0, drills = 0;
  for (const g of pron.groups) {
    ok(g.id && g.title && g.titleDe && g.desc, '发音组字段完整');
    ok(!ids.has(g.id), '发音组 ID 重复: ' + g.id);
    ids.add(g.id);
    ok(g.diagram && fs.existsSync(path.join(root, g.diagram)), '示意图不存在: ' + g.diagram);
    if (g.practiceOnly) {
      ok(g.drills && g.drills.length > 0, '跟读组缺句库');
      for (const dr of g.drills) ok(dr.de && dr.zh && dr.tip, '跟读句字段不完整');
      drills += g.drills.length;
    } else {
      ok(g.pairs && g.pairs.length > 0, '词对组缺词对');
      for (const p of g.pairs) {
        for (const side of ['a', 'b']) {
          const it = p[side];
          ok(it && it.de && it.zh && it.ipa && it.ex && it.exZh, '词对字段不完整: ' + g.id);
        }
        ok(p.a.de !== p.b.de, '词对两侧不能相同');
      }
      pairs += g.pairs.length;
    }
  }
  eq(pairs, 28, '最小对立词组数');
  eq(drills, 5, '跟读句数量');
  ok(pron.groups.some(g => g.id === 'vowel-length') && pron.groups.some(g => g.id === 'ich-ach') && pron.groups.some(g => g.id === 'melody'), '核心发音组存在');
});

console.log('\n[J] 学习统计');
test('热力图：12 周 × 7 天，今天正确落位且活跃分档', () => {
  const now = new Date(2026, 11, 14, 12, 0, 0).getTime(); // 2026-12-14 周一
  const st = {
    stats: {
      days: {
        '2026-12-14': { seconds: 1200, answers: 3 }, // 20 分钟 → lv3
        '2026-12-13': { seconds: 0, answers: 2 },      // 仅作答 → lv1
        '2026-12-10': { seconds: 2000, answers: 5 },   // 33 分钟 → lv4
        '2026-12-09': { seconds: 400, answers: 1 }     // 6.7 分钟 → lv2
      }
    }
  };
  const hm = PP.analytics.heatmap(st, now);
  eq(hm.weeks.length, 12, '12 周');
  ok(hm.weeks.every(w => w.length === 7), '每周 7 天');
  const flat = hm.weeks.flat();
  eq(flat.length, 84);
  const byKey = Object.fromEntries(flat.map(d => [d.key, d]));
  eq(byKey['2026-12-14'].future, false);
  eq(byKey['2026-12-14'].level, 3);
  eq(byKey['2026-12-13'].level, 1);
  eq(byKey['2026-12-10'].level, 4);
  eq(byKey['2026-12-09'].level, 2);
  eq(byKey['2026-12-08'].level, 0);
  // 周一为今天时，本周周二至周日共 6 个未来格
  eq(flat.filter(d => d.future).length, 6);
  eq(hm.totalActive, 4);
  eq(PP.analytics.heatmap({ stats: { days: {} } }, now).totalActive, 0);
});
test('连续学习：最后学习日为今天或昨天才保留当前连续天数', () => {
  const now = new Date(2026, 11, 14, 10, 0, 0).getTime();
  eq(PP.analytics.streak({ game: { streak: { count: 5, best: 9, lastDay: '2026-12-14' } } }, now).count, 5);
  eq(PP.analytics.streak({ game: { streak: { count: 5, best: 9, lastDay: '2026-12-13' } } }, now).count, 5);
  const old = PP.analytics.streak({ game: { streak: { count: 5, best: 9, lastDay: '2026-12-10' } } }, now);
  eq(old.count, 0, '断签后当前连续天数显示 0');
  eq(old.best, 9, '最长连续天数保留');
  eq(PP.analytics.streak({ game: {} }, now).count, 0);
});
test('到期预测：7 天分桶，逾期与今日到期计入今天', () => {
  const now = new Date(2026, 11, 14, 10, 0, 0).getTime();
  const today0 = new Date(2026, 11, 14, 0, 0, 0).getTime();
  const day = 86400000;
  const cards = {
    overdue: { due: now - day },
    laterToday: { due: now + 3600000 },
    tomorrow: { due: today0 + day + 9 * 3600000 },
    inThreeDays: { due: today0 + 3 * day + 12 * 3600000 },
    inEightDays: { due: today0 + 8 * day }
  };
  const fc = PP.analytics.forecast({ cards }, now, 7);
  eq(fc.length, 7);
  eq(fc[0].label, '今天');
  eq(fc[0].count, 2, '逾期 + 今日到期');
  eq(fc[1].label, '明天');
  eq(fc[1].count, 1);
  eq(fc[2].count, 0);
  eq(fc[3].count, 1);
  eq(fc[4].count, 0);
  eq(fc[6].count, 0, '第 8 天不进入 7 天窗口');
  ok(fc.every(x => /^\d+\/\d+$/.test(x.date)), '日期标签格式');
  const empty = PP.analytics.forecast({ cards: {} }, now, 3);
  ok(empty.every(x => x.count === 0));
});
test('技能方向统计：按方向统计卡片、掌握与复习正确率', () => {
  const F = PP.FSRS;
  const cards = {
    'a::recognition': { dir: 'recognition', state: F.State.Review, reps: 4, stability: 30, due: 1 },
    'b::recognition': { dir: 'recognition', state: F.State.Learning, reps: 2, stability: 1, due: 1 },
    'c::recognition': { dir: 'recognition', state: F.State.Review, reps: 1, stability: 5, due: 1 },
    'd::listening': { dir: 'listening', state: F.State.New ? F.State.New : 0, reps: 0, stability: 0, due: 1 }
  };
  const logs = [
    { dir: 'recognition', correct: true },
    { dir: 'recognition', correct: false },
    { dir: 'recognition', correct: true },
    { dir: 'listening', correct: true },
    { dir: 'unknown', correct: true }
  ];
  const skills = PP.analytics.skillStats({ cards, logs });
  eq(skills.length, 5, '5 个固定技能方向');
  const rec = skills.find(s => s.dir === 'recognition');
  eq(rec.total, 3);
  eq(rec.mastered, 1, '仅 Review + reps≥3 + stability≥21 算掌握');
  eq(rec.learning, 2, '有复习但未掌握（含复习次数/稳定度未达标的卡片）');
  eq(rec.reviews, 3);
  eq(rec.accuracy, 67);
  eq(rec.masteryPct, 33);
  const lis = skills.find(s => s.dir === 'listening');
  eq(lis.total, 1);
  eq(lis.mastered, 0);
  eq(lis.accuracy, 100);
  const prod = skills.find(s => s.dir === 'production');
  eq(prod.total, 0);
  eq(prod.accuracy, null, '无复习记录时正确率为 null');
  eq(prod.masteryPct, 0);
});
test('总览：累计时长、正确率、到期数与连续学习', () => {
  const F = PP.FSRS;
  const now = new Date(2026, 11, 14, 10, 0, 0).getTime();
  const st = {
    stats: { totals: { seconds: 3900, answers: 10, correct: 8, xp: 220 } },
    cards: {
      a: { state: F.State.Review, due: now - 1000 },
      b: { state: F.State.Learning, due: now + 3600000 },
      c: { state: F.State.Learning, due: now + 86400000 * 2 }
    },
    game: { streak: { count: 3, best: 6, lastDay: '2026-12-14' } }
  };
  const ov = PP.analytics.overview(st, now);
  eq(ov.seconds, 3900);
  eq(ov.minutes, 65);
  eq(ov.answers, 10);
  eq(ov.accuracy, 80);
  eq(ov.totalCards, 3);
  eq(ov.reviewCards, 1);
  eq(ov.dueNow, 1);
  eq(ov.streak.count, 3);
  const empty = PP.analytics.overview({ stats: { totals: {} }, cards: {}, game: {} }, now);
  eq(empty.accuracy, null);
  eq(empty.totalCards, 0);
  eq(empty.dueNow, 0);
});

console.log('\n[K] 内容来源与校验');
test('默认全部内容为已自动校验：总数 1468，来源可追溯', () => {
  ok(C.review, '缺少 PP_CONTENT.review');
  eq(C.review.defaultStatus, 'auto');
  eq(C.review.origin, 'original');
  eq(Object.keys(C.review.items).length, 0, '当前不应有额外复核记录');
  const s = PP.review.summary();
  eq(s.total, 1468);
  eq(s.auto, 1468);
  eq(s.reviewed, 0);
  eq(s.retired, 0);
  eq(s.byKind.lesson.total, 160);
  eq(s.byKind.word.total, 1182);
  eq(s.byKind.deck.total, 12);
  eq(s.byKind.grammar.total, 47);
  eq(s.byKind.dialogue.total, 22);
  eq(s.byKind.life.total, 29);
  eq(s.byKind.exam.total, 4);
  eq(s.byKind.pron.total, 6);
  ['lesson', 'word', 'deck', 'grammar', 'dialogue', 'life', 'exam', 'comic', 'pron'].forEach(k => {
    ok(PP.review.sourceOf(k), '缺少来源说明: ' + k);
  });
  ok(PP.review.sourceOf('life').indexOf('官方') >= 0, '生活指南来源应说明官方门户');
});
test('statusOf/badge/filter：默认 auto 与来源复核登记叠加', () => {
  const s0 = PP.review.statusOf('word', 'n.apfel');
  eq(s0.status, 'auto');
  ok(s0.label.indexOf('自动校验') >= 0, s0.label);
  eq(s0.origin, 'original');
  eq(s0.reviewer, null);
  ok(s0.source && s0.source.indexOf('原创') >= 0, s0.source);
  const b0 = PP.review.badge('word', 'n.apfel');
  ok(b0.indexOf('data-review-status="auto"') >= 0, b0);
  ok(b0.indexOf('data-review-item="word:n.apfel"') >= 0, b0);
  ok(b0.indexOf('已校验') >= 0, b0);
  eq(PP.review.filter('grammar', 'auto').length, 47);
  eq(PP.review.filter('grammar', 'reviewed').length, 0);
  eq(PP.review.filter('grammar', 'all').length, 47);
  eq(PP.review.filter('不存在', 'auto').length, 0);
  // 临时登记一条来源复核，验证叠加逻辑后恢复，避免污染真实数据
  const orig = C.review.items;
  C.review.items = { 'grammar:g.imperativ': { status: 'reviewed', reviewer: '来源复核', reviewedAt: '2026-12-14' } };
  try {
    const s1 = PP.review.statusOf('grammar', 'g.imperativ');
    eq(s1.status, 'reviewed');
    eq(s1.reviewer, '来源复核');
    eq(s1.reviewedAt, '2026-12-14');
    ok(s1.label.indexOf('来源/质量复核') >= 0, s1.label);
    eq(PP.review.filter('grammar', 'reviewed').length, 1);
    eq(PP.review.filter('grammar', 'auto').length, 46);
    const b1 = PP.review.badge('grammar', 'g.imperativ');
    ok(b1.indexOf('data-review-status="reviewed"') >= 0 && b1.indexOf('来源复核') >= 0, b1);
    const sum = PP.review.summary();
    eq(sum.reviewed, 1);
    eq(sum.auto, 1467);
  } finally { C.review.items = orig; }
  eq(PP.review.statusOf('grammar', 'g.imperativ').status, 'auto');
});

console.log('\n[L] 写作规则辅助');
test('空输入与基本词数检查', () => {
  const W = PP.writing;
  const r = W.check('   ');
  eq(r.empty, true); eq(r.words, 0); eq(r.issues.length, 0);
  const r2 = W.check('Guten Tag.', { minWords: 10 });
  eq(r2.words, 2);
  ok(r2.issues.some(i => i.code === 'short'), '应提示词数不足');
  ok(W.summaryText(r2).indexOf('规则检查发现') >= 0);
});
test('格式规则：双空格、标点前空格、句末标点', () => {
  const W = PP.writing;
  const sp = W.check('Ich  heiße Bao.');
  ok(sp.issues.some(i => i.code === 'spacing'), JSON.stringify(sp.issues));
  const ps = W.check('Hallo , Welt.');
  ok(ps.issues.some(i => i.code === 'punct-space'), JSON.stringify(ps.issues));
  const fp = W.check('Ich heiße Bao');
  ok(fp.issues.some(i => i.code === 'final-punct'), JSON.stringify(fp.issues));
});
test('名词大写与冠词性/格匹配提示', () => {
  const W = PP.writing;
  const nc = W.check('ich habe ein apfel.');
  ok(nc.issues.some(i => i.code === 'noun-capital' && i.message.indexOf('Apfel') >= 0), JSON.stringify(nc.issues));
  const art = W.check('ich habe ein Lampe.');
  ok(art.issues.some(i => i.code === 'article' && i.message.indexOf('die Lampe') >= 0), JSON.stringify(art.issues));
  const art2 = W.check('Das ist eine Buch.');
  ok(art2.issues.some(i => i.code === 'article' && i.message.indexOf('das Buch') >= 0), JSON.stringify(art2.issues));
  const okArt = W.check('Ich habe ein Buch.');
  ok(!okArt.issues.some(i => i.code === 'article' || i.code === 'noun-capital'), JSON.stringify(okArt.issues));
});
test('书信规则：称呼与结尾提示，完整文本无问题', () => {
  const W = PP.writing;
  const no = W.check('Ich lerne Deutsch.', { letter: true });
  ok(no.issues.some(i => i.code === 'greeting'), JSON.stringify(no.issues));
  ok(no.issues.some(i => i.code === 'closing'), JSON.stringify(no.issues));
  const full = W.check('Liebe Anna, ich habe ein Buch. Viele Grüße, Bao.', { letter: true, minWords: 5 });
  eq(full.issues.length, 0, JSON.stringify(full.issues));
  eq(W.summaryText(full), '规则检查没有发现问题（仍需对照量规自评，不代表自动评分通过）。');
  ok(W.summaryText({ empty: true }).indexOf('不是自动评分') >= 0);
});

console.log('\n[M] A1 内容补强（1.0.6）');
test('A1 词汇扩充：总词条 1182，新增名词/动词/形容词均有例句与释义', () => {
  eq(Object.keys(C.lexicon).length, 1182);
  const byDe = {};
  Object.values(C.lexicon).forEach(w => { if (w && w.de) byDe[w.de] = w; });
  ['Seife', 'Handtuch', 'Kartoffel', 'Taxi', 'U-Bahn', 'Tochter', 'Polizei', 'Mond', 'Schal'].forEach(de => {
    const w = byDe[de];
    ok(w && w.ex && w.zh, '缺少或字段不全: ' + de);
    if (w && !/\s/.test(de)) ok(!/\s/.test(w.de), '词形异常: ' + de);
  });
  ['öffnen', 'schließen', 'fragen', 'vergessen', 'reservieren'].forEach(de => {
    const w = byDe[de];
    ok(w && w.ex && w.zh, '缺少动词或字段不全: ' + de);
  });
  ['schnell', 'leicht', 'schmutzig'].forEach(de => {
    const w = byDe[de];
    ok(w && w.ex && w.zh, '缺少形容词或字段不全: ' + de);
  });
});
test('A1 语法补全：总 47 条，新增 8 条均有讲解与例句', () => {
  eq(C.grammarItems.length, 47);
  ['g.imperativ', 'g.futur', 'g.praeteritum', 'g.perfekt-hilfsverben', 'g.personalpronomen', 'g.adverbien-zeit', 'g.konjunktionen', 'g.ordinalzahlen'].forEach(id => {
    const g = C.grammarItems.find(x => x.id === id);
    ok(g, '缺少语法: ' + id);
    eq(g.level, 'A1', id + ' 级别');
    ok(g.body && g.body.length >= 3, id + ' 内容过少');
    ok(g.body.some(b => b.de && b.zh), id + ' 缺德中对照例句');
  });
});
test('A1 对话补全：总 22 段，新增银行/旅馆/租房节点引用完整', () => {
  const ids = Object.keys(C.dialogues);
  eq(ids.length, 22);
  ['d.bank', 'd.hotel', 'd.wohnung'].forEach(id => {
    const d = C.dialogues[id];
    ok(d, '缺少对话: ' + id);
    eq(d.level, 'A1', id + ' 级别');
    ok(d.nodes && d.nodes[d.start], id + ' 缺起始节点');
    const keys = Object.keys(d.nodes);
    ok(keys.length >= 5, id + ' 节点过少');
    keys.forEach(k => {
      const n = d.nodes[k];
      ok(n.de && n.zh, id + ' 节点缺台词: ' + k);
      (n.choices || []).forEach(ch => {
        ok(ch.de && ch.zh, id + ' 选项缺文本: ' + k);
        if (ch.next && ch.next !== 'done') ok(d.nodes[ch.next], id + ' 引用了不存在的节点: ' + k + '→' + ch.next);
      });
    });
  });
});
test('生活指南补全：总 29 个主题，新增 3 个主题带官方来源', () => {
  eq(C.lifeItems.length, 29);
  ['life.kindergeld', 'life.buergergeld', 'life.fuehrerschein'].forEach(id => {
    const it = C.lifeItems.find(x => x.id === id);
    ok(it, '缺少主题: ' + id);
    ok(it.sections && it.sections.length >= 2, id + ' 内容过少');
    ok(it.phrases && it.phrases.length >= 1, id + ' 缺常用句');
    ok(it.source_url && /^https?:\/\//.test(it.source_url), id + ' 缺官方来源链接');
  });
});
test('模拟卷补全：总 4 套，模拟卷 C 含阅读/听力/写作/口语且总客观题 80', () => {
  eq(C.exams.length, 4);
  const c = C.exams.find(e => e.id === 'exam.a1.c');
  ok(c, '缺少 A1 模拟卷 C');
  eq(c.level, 'A1');
  const kinds = c.sections.map(s => s.id).join(',');
  eq(kinds, 'lesen,hoeren,schreiben,sprechen');
  const w = c.sections.find(s => s.id === 'schreiben');
  eq(w.tasks.length, 2);
  ok(w.tasks.every(t => t.minWords >= 20 && t.sample), '写作任务需有词数与范文');
  const s = c.sections.find(s => s.id === 'sprechen');
  eq(s.tasks.length, 3);
  let objective = 0;
  C.exams.forEach(ex => ex.sections.filter(sec => sec.kind === 'auto').forEach(sec => { objective += sec.items.length; }));
  eq(objective, 80, '4 套模拟卷客观题总数');
});

console.log('\n[N] 更新提示与更新记录');
test('更新记录结构完整，最新版本与当前版本一致', () => {
  eq(C.version, '1.7.0');
  ok(Array.isArray(C.releases) && C.releases.length >= 10, '更新记录过少');
  ok(C.releaseInfo && C.releaseInfo.fallbackVersion === '1.3.0', 'fallbackVersion 应为 1.3.0');
  ok(C.releaseInfo.repoUrl && /^https:\/\/github\.com\//.test(C.releaseInfo.repoUrl), '缺少 GitHub 仓库链接');
  const versions = new Set();
  C.releases.forEach(r => {
    ok(r.version && r.date && r.title && r.summary, '更新记录字段不完整: ' + r.version);
    ok(Array.isArray(r.items) && r.items.length >= 2, '更新记录条目过少: ' + r.version);
    ok(!versions.has(r.version), '版本重复: ' + r.version);
    versions.add(r.version);
  });
  const list = PP.updates.list();
  eq(list[0].version, '1.3.0');
  eq(list[list.length - 1].version, '1.0.3');
  eq(PP.updates.currentVersion(), '1.3.0');
  eq(PP.updates.current().version, '1.3.0');
  ok(PP.updates.current().title.indexOf('B1') >= 0, PP.updates.current().title);
  ok(PP.updates.cardHtml(list[0]).indexOf('当前版本') >= 0, '当前版本卡片标记');
});
test('更新提示：仅在已引导且上次查看版本落后时提示一次', () => {
  PP.state.resetAll();
  const st = PP.state.get();
  eq(st.profile.lastSeenRelease, null);
  eq(PP.updates.pending(st), null, '未完成引导不提示');
  st.profile.onboarded = true;
  eq(PP.updates.pending(st).version, '1.3.0', '升级后应提示当前版本');
  st.profile.lastSeenRelease = '1.2.0';
  eq(PP.updates.pending(st).version, '1.3.0', '旧版本查看记录应再次提示');
  PP.updates.markSeen();
  eq(PP.state.get().profile.lastSeenRelease, '1.3.0');
  eq(PP.updates.pending(PP.state.get()), null, '确认后不再重复提示');
  // 旧备份缺 lastSeenRelease 时自动补齐为 null，从而升级后提示
  PP.state.replaceState({ schema: 1, profile: { onboarded: true }, progress: { lessons: {} }, cards: {} });
  eq(PP.state.get().profile.lastSeenRelease, null);
  eq(PP.updates.pending(PP.state.get()).version, '1.3.0');
  PP.updates.markSeen();
  eq(PP.state.get().profile.lastSeenRelease, '1.3.0');
});
test('更新记录页与外部链接工具', () => {
  const html = PP.updates.cardHtml(PP.updates.current());
  ok(html.indexOf('data-release="1.3.0"') >= 0, html);
  ok(html.indexOf('B1') >= 0, html);
  ok(PP.updates.notesHtml(PP.updates.current()).indexOf('<li>') >= 0);
  ok(PP.updates.releasesUrl().indexOf('/releases') >= 0, PP.updates.releasesUrl());
  eq(PP.updates.openExternal('http://example.com'), false, '仅允许 https');
  eq(PP.updates.openExternal(''), false);
});

console.log('\n[O] 百词斩式词卡与情景用法');
test('全部词条都有情景例句，数词 18 条缺口已补齐', () => {
  eq(Object.keys(C.lexicon).length, 1182);
  const missing = Object.values(C.lexicon).filter(w => !w.ex || !w.exZh);
  eq(missing.length, 0, '缺例句词条: ' + missing.slice(0, 5).map(w => w.id).join(', '));
  const nums = Object.keys(C.lexicon).filter(id => id.indexOf('num.') === 0);
  eq(nums.length, 21, '数词 0–20 共 21 个');
  ['num.null', 'num.drei', 'num.zwanzig'].forEach(id => {
    const w = C.lexicon[id];
    ok(w && w.ex && w.exZh, '数词缺情景例句: ' + id);
  });
  ok(C.lexicon['num.null'].ex.indexOf('null') >= 0, '零的例句应包含 null');
  // 每个词都能高亮例句中的目标词形并生成语境完形题
  let contextCount = 0;
  Object.values(C.lexicon).forEach(w => {
    const parts = PP.engine.exampleParts(w);
    ok(parts && parts.before + parts.form + parts.after === w.ex, '例句无法高亮目标词: ' + w.id);
    const ex = PP.engine.makeCardExercise(w, 'context', 'test:' + w.id);
    ok(ex && ex.dir === 'context' && ex.type === 'choice', '词条无法生成语境题: ' + w.id);
    ok(ex.sentenceDe && ex.sentenceDe.indexOf('___') >= 0, '语境题缺少填空: ' + w.id);
    ok(ex.options.includes(ex.answer), '语境题答案不在选项中: ' + w.id);
    contextCount += 1;
  });
  eq(contextCount, 1182, '全部词条可生成语境题');
});
test('词卡猜词义：每个词都能生成 4 个不重复中文选项且含正确答案', () => {
  Object.values(C.lexicon).forEach(w => {
    const opts = PP.engine.wordGuessOptions(w);
    eq(opts.length, 4, '选项数量: ' + w.id);
    eq(new Set(opts).size, 4, '选项重复: ' + w.id);
    ok(opts.includes(w.zh), '缺少正确释义: ' + w.id);
  });
  eq(PP.engine.wordGuessOptions(null).length, 0);
});
test('词卡自评：认识/模糊/不认识对应不同 FSRS 安排，模糊或不认识触发语境加练', () => {
  function assessWith(level) {
    PP.state.resetAll();
    const s = PP.engine.startLesson('L0.01', true);
    const wi = s.steps.findIndex(x => x.kind === 'word');
    ok(wi >= 0, 'L0.01 应有词卡步骤');
    s.index = wi;
    const step = s.steps[wi];
    const wid = step.wordId;
    const beforeLen = s.steps.length;
    const res = PP.engine.assessWord(s, step, level);
    ok(res && res.assess === level, '自评结果: ' + level);
    return { s, wi, step, wid, beforeLen, res, cards: PP.scheduler.cardsForWord(wid), answers: PP.state.today().answers };
  }
  const known = assessWith('known');
  eq(known.res.rating, 'Good');
  eq(known.res.repeat, false);
  eq(known.s.steps.length, known.beforeLen, '记住了不插入加练');
  ok(known.cards.length > 0 && known.cards.every(c => c.reps === 1), '自评应写入卡片');
  ok(known.cards.every(c => PP.state.get().logs.some(l => l.cardId === c.id && l.source === 'self-assess')), '自评应记入日志');
  eq(known.answers, 0, '词卡自评不计入作答数');

  const fuzzy = assessWith('fuzzy');
  eq(fuzzy.res.rating, 'Hard');
  eq(fuzzy.res.repeat, true);
  eq(fuzzy.res.roundup, true, '模糊应安排课末车轮战');
  eq(fuzzy.s.steps.length, fuzzy.beforeLen + 2, '模糊应插入一道即时加练与一道课末车轮战');
  eq(fuzzy.s.steps[fuzzy.wi + 1].kind, 'exercise');
  eq(fuzzy.s.steps[fuzzy.wi + 1].ex.reinforceFor, fuzzy.wid);
  eq(fuzzy.s.steps[fuzzy.wi + 1].ex.dir, 'context');
  ok(fuzzy.s.steps[fuzzy.wi + 1].ex.prompt.indexOf('模糊') >= 0, fuzzy.s.steps[fuzzy.wi + 1].ex.prompt);
  eq(fuzzy.s.steps[fuzzy.s.steps.length - 1].kind, 'done', '车轮战应在总结前');
  eq(fuzzy.s.steps[fuzzy.s.steps.length - 2].kind, 'exercise');
  eq(fuzzy.s.steps[fuzzy.s.steps.length - 2].ex.roundupFor, fuzzy.wid);
  ok(fuzzy.s.steps[fuzzy.s.steps.length - 2].ex.dir !== 'context', '车轮战应换题型');

  const unknown = assessWith('unknown');
  eq(unknown.res.rating, 'Again');
  eq(unknown.res.repeat, true);
  eq(unknown.res.roundup, true);
  eq(unknown.s.steps.length, unknown.beforeLen + 2);
  eq(unknown.s.steps[unknown.wi + 1].ex.dir, 'context');
  ok(unknown.s.steps[unknown.wi + 1].ex.prompt.indexOf('不认识') >= 0);
  ok(unknown.cards.some(c => c.lapses >= 1), '“不认识”应按 Again 记一次遗忘');

  // 幂等：同一词卡不重复评分、不重复插入
  const lenBefore = unknown.s.steps.length;
  const again = PP.engine.assessWord(unknown.s, unknown.step, 'known');
  eq(again.repeat, false);
  eq(again.roundup, false);
  eq(unknown.s.steps.length, lenBefore);
  eq(unknown.step.state.assess, 'unknown');
  eq(unknown.step.state.assessRating, 'Again');

  // 初始到期时间：不认识 < 模糊 < 记住了
  const dueOf = (r) => Math.min.apply(null, r.cards.map(c => c.due));
  ok(dueOf(unknown) < dueOf(fuzzy), '不认识应比模糊更早复习');
  ok(dueOf(fuzzy) < dueOf(known), '模糊应比记住了更早复习');
});
test('课末车轮战：首答正确才斩词，答错仍留在待巩固', () => {
  function roundupWith(level, mode) {
    PP.state.resetAll();
    const s = PP.engine.startLesson('L0.01', true);
    const wi = s.steps.findIndex(x => x.kind === 'word');
    s.index = wi;
    const wid = s.steps[wi].wordId;
    const res = PP.engine.assessWord(s, s.steps[wi], level);
    ok(res.roundup, '应插入课末车轮战题');
    const ri = s.steps.findIndex(x => x.kind === 'exercise' && x.ex.roundupFor === wid);
    ok(ri >= 0 && ri < s.steps.length - 1, '车轮战题应在总结前');
    const rstep = s.steps[ri];
    ok(rstep.ex.dir !== 'context', '车轮战应换题型而非语境完形: ' + rstep.ex.dir);
    ok(rstep.ex.prompt.indexOf('车轮战') >= 0, rstep.ex.prompt);
    s.index = ri;
    if (mode === 'wrong-first') {
      let wrong;
      if (rstep.ex.type === 'spell' || rstep.ex.type === 'translate') wrong = 'zzz';
      else wrong = (rstep.ex.options || []).find(o => String(o) !== String(rstep.ex.answer));
      PP.engine.submit(s, rstep.ex, wrong, {});
      PP.engine.submit(s, rstep.ex, rstep.ex.answer, {});
    } else {
      PP.engine.submit(s, rstep.ex, rstep.ex.answer, {});
    }
    return { fin: PP.engine.finishLesson(s), wid };
  }
  const cleared = roundupWith('unknown', 'right');
  eq(cleared.fin.weakWords, 1);
  eq(cleared.fin.clearedWords, 1, '车轮战首答正确应斩词');
  eq(cleared.fin.remainingWords, 0);
  eq(cleared.fin.clearedWordIds[0], cleared.wid);

  const kept = roundupWith('fuzzy', 'wrong-first');
  eq(kept.fin.weakWords, 1);
  eq(kept.fin.clearedWords, 0, '车轮战首答错误不算斩词');
  eq(kept.fin.remainingWords, 1);
  eq(kept.fin.remainingWordIds[0], kept.wid);

  // 记住了的词不进入车轮战
  PP.state.resetAll();
  const s2 = PP.engine.startLesson('L0.01', true);
  const wi2 = s2.steps.findIndex(x => x.kind === 'word');
  s2.index = wi2;
  const wid2 = s2.steps[wi2].wordId;
  const r2 = PP.engine.assessWord(s2, s2.steps[wi2], 'known');
  eq(r2.roundup, false);
  eq(s2.steps.some(x => x.kind === 'exercise' && x.ex.roundupFor === wid2), false);
});

console.log('\n[Q] 词卡搭配与联想记忆（1.1.0）');
test('搭配 / 反义 / 词族字段结构完整且覆盖高频词', () => {
  eq((C.enrichErrors || []).length, 0, '搭配补全引用了不存在的词条: ' + (C.enrichErrors || []).join(','));
  const words = Object.values(C.lexicon);
  const withColloc = words.filter(w => w.collocations);
  const withOpp = words.filter(w => w.opposite);
  const withFamily = words.filter(w => w.family);
  ok(withColloc.length >= 90, '带常见搭配的词数: ' + withColloc.length);
  ok(withFamily.length >= 90, '带词族联想的词数: ' + withFamily.length);
  ok(withOpp.length >= 30, '带反义/易混的词数: ' + withOpp.length);
  const bad = [];
  words.forEach(w => {
    ['collocations', 'opposite', 'family'].forEach(field => {
      const arr = w[field];
      if (!arr) return;
      if (!Array.isArray(arr) || !arr.length) bad.push(w.id + ':' + field + ':empty');
      else arr.forEach(p => {
        if (!p || !p.de || !p.zh) bad.push(w.id + ':' + field + ':item');
      });
    });
  });
  eq(bad.length, 0, '字段结构问题: ' + bad.slice(0, 5).join(', '));
  // 关键样例
  eq(C.lexicon['n.termin'].collocations[0].de, 'einen Termin machen');
  eq(C.lexicon['n.termin'].collocations[0].zh, '预约一个时间');
  ok(C.lexicon['a.gross'].opposite.some(p => p.de === 'klein'), 'groß 的反义词应含 klein');
  ok(C.lexicon['n.apfel'].family.some(p => p.de === 'Apfelkuchen' || p.de === 'der Apfelkuchen'), 'Apfel 应有词族联想');
  ok(C.lexicon['n.apfel'].family.length > 0);
  // 无效词条会被记录
  const before = C.enrichErrors.length;
  eq(C.enrich('n.__missing__', { collocations: ['x|y'] }), false);
  eq(C.enrichErrors.length, before + 1);
  C.enrichErrors.pop();
});
test('搭配用于语境题解析与词卡展示数据', () => {
  const w = C.lexicon['n.termin'];
  const ex = PP.engine.makeCardExercise(w, 'context', 'test:termin');
  ok(ex && ex.dir === 'context', '应生成语境完形题');
  ok(ex.explain.indexOf('常见搭配') >= 0 && ex.explain.indexOf('einen Termin machen') >= 0, ex.explain);
  const noColloc = { id: 'x.none', de: 'Test', pos: 'noun', g: 'der', pl: 'Tests', zh: '测试', ex: 'Der Test ist wichtig.', exZh: '测试很重要。' };
  const ex2 = PP.engine.makeCardExercise(noColloc, 'context', 'test:none');
  ok(ex2 && ex2.explain.indexOf('常见搭配') < 0, '无搭配时不追加文案');
});

console.log('\n[P] 看图题型与词卡增强（1.0.9）');
test('看图题型：900 个词有明确图义且都能出看词选图', () => {
  const words = Object.values(C.lexicon);
  const picWords = words.filter(w => PP.engine.hasPicture(w));
  eq(picWords.length, 900, '有图义词条数量');
  const noQuiz = picWords.filter(w => !PP.engine.wordPictureQuiz(w));
  eq(noQuiz.length, 0, '有图义但无法生成看词选图: ' + noQuiz.slice(0, 5).map(w => w.id).join(', '));
  let quizCount = 0;
  words.forEach(w => {
    const q = PP.engine.wordPictureQuiz(w);
    if (!q) return;
    quizCount += 1;
    eq(q.items.length, 4, '看词选图选项数: ' + w.id);
    const keys = q.items.map(it => it.art ? ('art:' + it.art) : ('emoji:' + it.emoji));
    eq(new Set(keys).size, 4, '选项图义重复: ' + w.id);
    eq(new Set(q.items.map(it => it.label || it.de)).size, 4, '选项词形重复: ' + w.id);
    ok(q.items.some(it => it.id === w.id) && q.answer === w.id, '缺少正确图: ' + w.id);
  });
  eq(quizCount, 900, '可出看词选图的词数（以名词为主）');
  // 无清晰图义的词不硬出图片题
  ok(!PP.engine.hasPicture(C.lexicon['p.guten-morgen']), '短语不出图片题');
  ok(!PP.engine.hasPicture(C.lexicon['num.drei']), '数词不出图片题');
  eq(PP.engine.wordPictureQuiz(C.lexicon['num.drei']), null);
  eq(PP.engine.hasPicture(null), false);
});
test('看图选词 / 看词选图：两种模式选项与判分正确', () => {
  const pseudo = { id: 'pic-test', level: 'A1' };
  ['n.apfel', 'n.alphabet', 'a.rot'].forEach(id => {
    const w = C.lexicon[id];
    ['img2word', 'word2img'].forEach(mode => {
      const ex = PP.engine.makePicture(w, pseudo, mode);
      ok(ex && ex.type === 'picture' && ex.mode === mode && ex.dir === 'recognition', id + '/' + mode);
      eq(ex.options.length, 4, id + '/' + mode + ' 选项数');
      eq(new Set(ex.options).size, 4, id + '/' + mode + ' 选项重复');
      ok(ex.options.includes(ex.answer), id + '/' + mode + ' 选项缺答案');
      eq(PP.engine.grade(ex, ex.answer), true, id + '/' + mode + ' 正确答案未判对');
      const wrong = ex.options.find(o => o !== ex.answer);
      eq(PP.engine.grade(ex, wrong), false, id + '/' + mode + ' 错误选项被判对');
      ok(ex.wordId === w.id && ex.explain, id + '/' + mode + ' 缺少解析/词 id');
      if (mode === 'word2img') {
        eq(ex.optionItems.length, 4, '选项图数据');
        ok(ex.optionItems.every(it => it.art || it.emoji), '选项图缺少图义');
        ok(ex.answerLabel && ex.answerLabel.indexOf(w.zh) >= 0, '缺少可读答案标签');
      } else {
        ok(ex.picture && (ex.picture.art || ex.picture.emoji), '题干缺少图义');
      }
    });
  });
  eq(PP.engine.makePicture(C.lexicon['num.drei'], pseudo, 'img2word'), null, '无图义词返回 null');
});
test('课后练习与复习队列混入看图题，且全部题目答案合法', () => {
  let lessonPics = 0;
  C.lessons.forEach(l => {
    PP.engine.buildSteps(l).forEach(s => {
      if (s.kind !== 'exercise' || s.ex.type !== 'picture') return;
      lessonPics += 1;
      const ex = s.ex;
      ok(ex.options.includes(ex.answer), '图片题选项缺答案: ' + ex.id);
      eq(new Set(ex.options).size, ex.options.length, '图片题选项重复: ' + ex.id);
      eq(PP.engine.grade(ex, ex.answer), true, '图片题判分失败: ' + ex.id);
    });
  });
  ok(lessonPics >= 200, '主线课程图片题过少: ' + lessonPics);
  const s1 = PP.engine.startLesson('L0.01', true);
  ok(s1.steps.some(s => s.kind === 'exercise' && s.ex.type === 'picture'), 'L0.01 应包含图片题');
  const wordModes = s1.steps.filter(s => s.kind === 'word').map(s => PP.engine.wordPictureQuiz(C.lexicon[s.wordId]) ? 'pic' : 'text');
  ok(wordModes.includes('pic') && wordModes.includes('text'), 'L0.01 词卡应同时覆盖看词选图与猜中文: ' + wordModes.join(','));
  // 复习认词方向会混入图片题型
  const types = {};
  Object.values(C.lexicon).forEach(w => {
    for (let i = 0; i < 2; i++) {
      const ex = PP.engine.makeCardExercise(w, 'recognition', 'card:' + w.id + ':' + i);
      if (ex) types[ex.type] = (types[ex.type] || 0) + 1;
    }
  });
  ok(types.picture > 0 && types.choice > 0, '认词复习应同时包含普通选择题与图片题: ' + JSON.stringify(types));
});
test('词卡增强：动词变位数据完整、全部词条有图义、结算统计待巩固词', () => {
  const words = Object.values(C.lexicon);
  eq(words.filter(w => !w.emoji && !w.art).length, 0, '仍有词条缺少图义');
  const verbs = words.filter(w => w.pos === 'verb');
  eq(verbs.length, 155);
  ok(verbs.every(w => w.präsens && w.perfekt), '动词缺少现在时/完成时: ' + verbs.filter(w => !w.präsens || !w.perfekt).slice(0, 3).map(w => w.id).join(','));
  eq(C.lexicon['v.wohnen'].präsens, 'wohnt');
  eq(C.lexicon['v.wohnen'].perfekt, 'hat gewohnt');

  PP.state.resetAll();
  const s = PP.engine.startLesson('L0.01', true);
  const wi = s.steps.findIndex(x => x.kind === 'word');
  const wi2 = s.steps.findIndex((x, i) => i > wi && x.kind === 'word');
  s.index = wi;
  PP.engine.assessWord(s, s.steps[wi], 'unknown');
  s.index = wi2;
  PP.engine.assessWord(s, s.steps[wi2], 'known');
  const fin = PP.engine.finishLesson(s);
  eq(fin.weakWords, 1, '待巩固词数量');
  eq(fin.weakWordIds[0], s.steps[wi].wordId, '待巩固词 id');
});

console.log('\n[R] A2 单元与原创插画（1.1.0 / 1.2.0）');
test('A2-U01/U02：20 课 100 词，可生成练习，按单元顺序解锁', () => {
  const a2unit = C.units.find(u => u.id === 'A2-U01');
  ok(a2unit && a2unit.level === 'A2' && a2unit.index === 1, '缺少 A2-U01');
  eq(a2unit.lessonIds.length, 10);
  const a2unit2 = C.units.find(u => u.id === 'A2-U02');
  ok(a2unit2 && a2unit2.level === 'A2' && a2unit2.index === 2, '缺少 A2-U02');
  eq(a2unit2.lessonIds.length, 10);
  const a2Lessons = C.lessons.filter(l => l.level === 'A2');
  eq(a2Lessons.length, 20);
  a2Lessons.forEach(l => {
    ok(l.unit === 'A2-U01' || l.unit === 'A2-U02', l.id + ' 应属于 A2 单元');
    ok(l.objectives.length >= 2, l.id + ' 学习目标不足');
    ok(l.teach.length >= 1, l.id + ' 缺讲解');
    ok(l.words.length >= 5, l.id + ' 词汇不足');
    ok(l.exercises.length >= 2, l.id + ' 手写练习不足');
    const steps = PP.engine.buildSteps(l);
    ok(steps.length > 6 && steps.some(s => s.kind === 'exercise'), l.id + ' 无法生成练习步骤');
  });
  ok(a2unit.lessonIds.some(id => C.lessonById(id).title.indexOf('综合') >= 0), 'A2-U01 第 10 课应为综合挑战');
  ok(a2unit2.lessonIds.some(id => C.lessonById(id).title.indexOf('综合') >= 0), 'A2-U02 第 10 课应为综合挑战');
  const a2Words = Object.values(C.lexicon).filter(w => w.level === 'A2');
  eq(a2Words.length, 100, 'A2 新词数量');
  a2Words.forEach(w => {
    ok(w.ex && w.exZh, 'A2 词缺例句: ' + w.id);
    ok(w.emoji || w.art, 'A2 词缺图义: ' + w.id);
    if (w.pos === 'noun') ok(w.g && w.pl !== undefined, 'A2 名词缺冠词/复数: ' + w.id);
    if (w.pos === 'verb') ok(w.präsens && w.perfekt, 'A2 动词缺变位: ' + w.id);
    const parts = PP.engine.exampleParts(w);
    ok(parts && parts.before + parts.form + parts.after === w.ex, 'A2 例句无法高亮目标词: ' + w.id);
  });
  PP.state.resetAll();
  eq(PP.engine.unitUnlocked('A2-U01'), false, '未完成 A1 时 A2-U01 应锁定');
  eq(PP.engine.lessonStatus('A2-U01-01'), 'locked');
  PP.state.update(s => {
    C.units.find(u => u.id === 'A1-U10').lessonIds.forEach(id => { s.progress.lessons[id] = { status: 'done' }; });
  }, true);
  eq(PP.engine.unitUnlocked('A2-U01'), true, '完成 A1-U10 后应解锁 A2-U01');
  eq(PP.engine.lessonStatus('A2-U01-01'), 'available');
  eq(PP.engine.unitUnlocked('A2-U02'), false, '未完成 A2-U01 时 A2-U02 应锁定');
  PP.state.update(s => {
    a2unit.lessonIds.forEach(id => { s.progress.lessons[id] = { status: 'done' }; });
  }, true);
  eq(PP.engine.unitUnlocked('A2-U02'), true, '完成 A2-U01 后应解锁 A2-U02');
  eq(PP.engine.lessonStatus('A2-U02-01'), 'available');
  // A2 课也能按正常流程生成完整会话并完成
  PP.state.resetAll();
  const s = PP.engine.startLesson('A2-U01-04', true);
  let guard = 0;
  while (guard++ < 200) {
    const step = PP.engine.currentStep(s);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const ans = ex.type === 'order' ? ex.answer : ((ex.type === 'spell' || ex.type === 'translate') ? ((ex.accepted && ex.accepted[0]) || ex.answer) : ex.answer);
      PP.engine.submit(s, ex, ans, {});
    }
    PP.engine.advance(s);
  }
  const fin = PP.engine.finishLesson(s);
  eq(fin.lessonId, 'A2-U01-04');
  eq(fin.accuracy, 1);
});
test('原创词义 SVG 插画扩充到 124 个，词条引用均存在', () => {
  const dir = path.join(root, 'art', 'words');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.svg'));
  eq(files.length, 124);
  const used = new Set();
  Object.values(C.lexicon).forEach(w => {
    if (!w.art) return;
    ok(fs.existsSync(path.join(dir, w.art + '.svg')), '词条引用的插画不存在: ' + w.id + ' -> ' + w.art);
    used.add(w.art);
  });
  eq(used.size, 124, '全部插画应至少被一个词条引用');
  ['n.kopf', 'n.auge', 'n.hand', 'n.fuss', 'n.taxi', 'n.tasse', 'n.tomate', 'n.koffer'].forEach(id => {
    ok(C.lexicon[id] && C.lexicon[id].art, '缺少词义插画绑定: ' + id);
  });
  eq(C.lexicon['n.kopf'].art, 'kopf');
  ok(PP.engine.hasPicture(C.lexicon['n.kopf']), '有 SVG 插画的词应可出图片题');
  ok(PP.engine.wordPictureQuiz(C.lexicon['n.kopf']), '头词卡应能生成看词选图');
});

console.log('\n[T] B1 单元与 1.3.0 学习计划（1.3.0）');
test('B1-U01/U02：20 课 100 词，配套语法/对话/考试/生活指南，按顺序解锁', () => {
  const u1 = C.units.find(u => u.id === 'B1-U01');
  const u2 = C.units.find(u => u.id === 'B1-U02');
  ok(u1 && u1.level === 'B1' && u1.index === 1 && u1.lessonIds.length === 10, 'B1-U01 结构');
  ok(u2 && u2.level === 'B1' && u2.index === 2 && u2.lessonIds.length === 10, 'B1-U02 结构');
  const b1Lessons = C.lessons.filter(l => l.level === 'B1');
  eq(b1Lessons.length, 20);
  b1Lessons.forEach(l => {
    ok(l.words.length >= 5, l.id + ' 词汇不足');
    ok(l.teach.length >= 1 && l.exercises.length >= 2, l.id + ' 讲解或练习不足');
    const steps = PP.engine.buildSteps(l);
    ok(steps.length > 6 && steps.some(s => s.kind === 'exercise'), l.id + ' 无法生成步骤');
  });
  const b1Words = Object.values(C.lexicon).filter(w => w.level === 'B1');
  eq(b1Words.length, 100, 'B1 新词数量');
  b1Words.forEach(w => {
    ok(w.ex && w.exZh && (w.emoji || w.art), 'B1 词缺例句或图义: ' + w.id);
    const parts = PP.engine.exampleParts(w);
    ok(parts && parts.before + parts.form + parts.after === w.ex, 'B1 例句无法高亮目标词: ' + w.id);
  });
  const b1Ids = ['g.relativsatz', 'g.praeteritum-erzaehlen', 'g.passiv-prozess', 'g.konjunktionen2', 'g.konjunktiv2-gebrauch', 'g.indirekte-frage', 'g.adjektivdeklination', 'g.verb-praepositionen2', 'g.temporale-nebensaetze', 'g.infinitiv-zu'];
  b1Ids.forEach(id => {
    const g = C.grammarItems.find(x => x.id === id);
    ok(g && g.level === 'B1', '缺少 B1 语法: ' + id);
    ok(g.body && g.body.length >= 2, 'B1 语法内容过少: ' + id);
    ok(Array.isArray(C.grammarDrills[id]) && C.grammarDrills[id].length === 3, 'B1 语法缺小测: ' + id);
  });
  ['d.b1_interview', 'd.b1_hotel_problem', 'd.b1_doctor', 'd.b1_debate'].forEach(id => {
    const d = C.dialogues[id];
    ok(d && d.level === 'B1' && d.nodes && d.nodes[d.start], '缺少 B1 对话: ' + id);
    Object.values(d.nodes).forEach(n => (n.choices || []).forEach(ch => {
      if (ch.next && ch.next !== 'done') ok(d.nodes[ch.next], id + ' 引用不存在节点: ' + ch.next);
    }));
  });
  const b1Exam = C.exams.find(e => e.id === 'exam.b1.a');
  ok(b1Exam && b1Exam.level === 'B1', '缺少 B1 模拟卷');
  eq(b1Exam.sections.map(s => s.id).join(','), 'lesen,hoeren,schreiben,sprechen');
  eq(b1Exam.sections[0].items.length, 10);
  eq(b1Exam.sections[1].items.length, 10);
  ['life.arbeitsvertrag', 'life.weiterbildung', 'life.wohnungsuebergabe'].forEach(id => {
    ok(C.lifeItems.find(x => x.id === id), '缺少 B1 生活指南: ' + id);
  });
  PP.state.resetAll();
  eq(PP.engine.unitUnlocked('B1-U01'), false, '未完成 A2 时 B1-U01 应锁定');
  PP.state.update(s => {
    C.units.find(u => u.id === 'A2-U02').lessonIds.forEach(id => { s.progress.lessons[id] = { status: 'done' }; });
  }, true);
  eq(PP.engine.unitUnlocked('B1-U01'), true, '完成 A2-U02 后应解锁 B1-U01');
  eq(PP.engine.unitUnlocked('B1-U02'), false, '未完成 B1-U01 时 B1-U02 应锁定');
  PP.state.update(s => {
    u1.lessonIds.forEach(id => { s.progress.lessons[id] = { status: 'done' }; });
  }, true);
  eq(PP.engine.unitUnlocked('B1-U02'), true, '完成 B1-U01 后应解锁 B1-U02');
  PP.state.resetAll();
  const s = PP.engine.startLesson('B1-U02-01', true);
  let guard = 0;
  while (guard++ < 200) {
    const step = PP.engine.currentStep(s);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const ans = ex.type === 'order' ? ex.answer : ((ex.type === 'spell' || ex.type === 'translate') ? ((ex.accepted && ex.accepted[0]) || ex.answer) : ex.answer);
      PP.engine.submit(s, ex, ans, {});
    }
    PP.engine.advance(s);
  }
  const fin = PP.engine.finishLesson(s);
  eq(fin.lessonId, 'B1-U02-01');
  eq(fin.accuracy, 1);
});
test('学习周报与考试日期计划（1.3.0）', () => {
  const now = new Date(2026, 11, 15, 12, 0, 0).getTime();
  const st = {
    stats: { days: {
      '2026-12-15': { seconds: 600, answers: 10, correct: 8, newCards: 4, xp: 50, coins: 10 },
      '2026-12-14': { seconds: 300, answers: 5, correct: 5, newCards: 2, xp: 20, coins: 4 },
      '2026-12-09': { seconds: 120, answers: 0, correct: 0, newCards: 0, xp: 0, coins: 0 },
      '2026-12-08': { seconds: 900, answers: 4, correct: 2, newCards: 1, xp: 10, coins: 0 }
    } }
  };
  const wr = PP.analytics.weeklyReport(st, now);
  eq(wr.activeDays, 3, '活跃天数');
  eq(wr.answers, 15, '本周作答');
  eq(wr.accuracy, 87, '本周正确率');
  eq(wr.newCards, 6, '本周新学卡片');
  eq(wr.xp, 70, '本周 XP');
  eq(wr.minutes, 17, '本周时长分钟');
  eq(wr.deltaMinutes, 2, '与上周对比分钟');
  PP.state.resetAll();
  eq(PP.state.get().profile.examDate, null, 'examDate 默认 null');
  PP.state.update(s => { s.profile.examDate = '2027-01-15'; }, true);
  eq(PP.state.get().profile.examDate, '2027-01-15');
  PP.state.replaceState({ schema: 1, profile: { onboarded: true }, progress: { lessons: {} }, cards: {} });
  eq(PP.state.get().profile.examDate, null, '旧备份补齐 examDate');
});

console.log('\n[S] 离线语音、触感与学习功能（1.2.0）');
test('内置离线语音与触感接口', () => {
  ok(PP.audio && typeof PP.audio.preloadBundled === 'function', '缺少内置语音预加载接口');
  ok(typeof PP.audio.haptic === 'function', '缺少触感接口');
  const st = PP.audio.status();
  ok(st && typeof st.bundled === 'boolean' && typeof st.bundledReady === 'boolean', '语音状态缺少 bundled 字段');
  ok(typeof PP.audio.speak === 'function' && typeof PP.audio.stop === 'function');
  // 无 DOM/无原生桥环境下调用触感应安全返回 false 而不抛错
  const r = PP.audio.haptic('tap');
  ok(r === false || r === true, 'haptic 应返回布尔值');
  // 声音总开关关闭时不播放
  PP.state.resetAll();
  PP.state.get().profile.sound = false;
  eq(PP.audio.speak('Guten Tag', { el: null }), false, '声音关闭时不播放');
  PP.state.get().profile.sound = true;
});
test('语法随堂小测：32 个语法点 96 题，答案均在选项中', () => {
  const drills = C.grammarDrills || {};
  const keys = Object.keys(drills);
  eq(keys.length, 32, '语法小测覆盖的语法点数');
  const gids = new Set(C.grammarItems.map(g => g.id));
  let total = 0;
  keys.forEach(gid => {
    ok(gids.has(gid), '小测引用了不存在的语法点: ' + gid);
    ok(Array.isArray(drills[gid]) && drills[gid].length === 3, gid + ' 应有 3 道题');
    drills[gid].forEach((q, i) => {
      ok(q.q && Array.isArray(q.options) && q.options.length >= 2, gid + '/' + i + ' 题干或选项不完整');
      ok(q.options.includes(q.answer), gid + '/' + i + ' 答案不在选项中');
      ok(q.explain, gid + '/' + i + ' 缺少解释');
      total += 1;
    });
  });
  eq(total, 96);
});
test('每日挑战：每日 5 题、同一天题目稳定、首次完成发奖', () => {
  PP.state.resetAll();
  const l1 = PP.engine.dailyLesson();
  const l2 = PP.engine.dailyLesson();
  eq(l1.id, 'CUSTOM.daily');
  ok(l1.isDaily === true, '应标记 isDaily');
  eq(l1.exercises.length, 5, '每日挑战应为 5 题');
  eq(l1.exercises.map(e => e.id).join('|'), l2.exercises.map(e => e.id).join('|'), '同一天题目应稳定');
  l1.exercises.forEach(ex => {
    ok(ex.wordId && C.lexicon[ex.wordId], '题目缺少词条引用');
    ok(ex.prompt.indexOf('每日挑战') >= 0, '题干应带每日挑战标识');
  });
  eq(PP.engine.resolveLesson('CUSTOM.daily').id, 'CUSTOM.daily', 'resolveLesson 应支持每日挑战');
  const s = PP.engine.startLesson('CUSTOM.daily', true);
  let guard = 0;
  while (guard++ < 100) {
    const step = PP.engine.currentStep(s);
    if (step.kind === 'done') break;
    if (step.kind === 'exercise') {
      const ex = step.ex;
      const ans = ex.type === 'spell' || ex.type === 'translate' ? ((ex.accepted && ex.accepted[0]) || ex.answer) : ex.answer;
      PP.engine.submit(s, ex, ans, {});
    }
    PP.engine.advance(s);
  }
  const fin = PP.engine.finishLesson(s);
  const dayKey = 'daily:' + U.dayKey();
  ok(PP.state.get().game.rewards[dayKey], '首次完成应记录每日奖励');
  ok(fin.xp >= 15 && fin.coins >= 8, '首次完成应发放奖励: xp=' + fin.xp + ' coins=' + fin.coins);
  eq(PP.state.get().profile.haptics, true, '默认开启触感反馈');
  eq(PP.state.get().drafts && typeof PP.state.get().drafts, 'object', '状态应包含写作草稿容器');
});

console.log(`\n单元测试：通过 ${passed} 项，失败 ${failed} 项`);
fs.writeFileSync(path.join(root, 'docs', 'unit-test-report.json'), JSON.stringify({ at: new Date().toISOString(), passed, failed, failures }, null, 2));
if (failed) { console.log(failures.join('\n---\n')); process.exit(1); }
