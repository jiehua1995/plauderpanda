#!/usr/bin/env node
/* 端到端测试（Edge/Chromium headless + 本地静态服务器）
 * 覆盖：引导 → 课程学习闭环（含答错重试）→ 刷新持久化 → 每日复习(FSRS 评分) →
 *       词典 → 模拟考试 → 地图/漫画/情景对话/任务 → 公寓养成 → 深色主题
 */
import { chromium } from './pw/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const shots = path.join(root, 'docs', 'screenshots');
fs.mkdirSync(shots, { recursive: true });
const base = process.env.BASE_URL || 'http://localhost:8765';
const log = [];
let passed = 0, failed = 0;
function check(cond, msg) {
  if (cond) { passed += 1; log.push('  ✔ ' + msg); console.log('  ✔ ' + msg); }
  else { failed += 1; log.push('  ✖ ' + msg); console.log('  ✖ ' + msg); }
}
const shot = async (page, name) => page.screenshot({ path: path.join(shots, name) });

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push('[console] ' + m.text()); });
page.on('pageerror', e => errors.push('[pageerror] ' + e.message));

async function clickAttr(selector, attr, value) {
  const ok = await page.evaluate(({ selector, attr, value }) => {
    const els = Array.from(document.querySelectorAll(selector));
    const el = els.find(e => e.getAttribute(attr) === value);
    if (!el) return false;
    el.click();
    return true;
  }, { selector, attr, value });
  if (!ok) throw new Error(`未找到 ${selector}[${attr}="${value}"]`);
  await page.waitForTimeout(120);
}

/* ---------- 1. 引导 ---------- */
console.log('\n[1] 首次启动引导');
await page.goto(base + '/index.html', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
check((await page.evaluate(() => location.hash)) === '#/onboarding', '未引导用户进入引导页');
await shot(page, '01-onboarding.png');
await page.click('[data-next]');
await page.waitForTimeout(200);
await page.click('[data-level="zero"]');
await page.click('[data-next]');
await page.waitForTimeout(200);
await page.click('[data-min="10"]');
await page.click('[data-next]');
await page.waitForTimeout(200);
check((await page.locator('body').innerText()).includes('试试德语发音'), '进入发音检查步骤');
await page.click('[data-next]');
await page.waitForTimeout(200);
await page.click('[data-finish]');
await page.waitForTimeout(400);
check((await page.evaluate(() => location.hash)) === '#/home', '完成引导进入主页');
check((await page.locator('.hero').count()) === 1, '主页 hero 渲染');
await shot(page, '02-home-empty.png');

/* ---------- 1b. 内置离线语音、触感与流体云 ---------- */
console.log('\n[1b] 内置离线语音、触感与流体云');
let voiceSt = null;
for (let i = 0; i < 80; i++) {
  voiceSt = await page.evaluate(() => (window.PP && PP.audio && PP.audio.status) ? JSON.parse(JSON.stringify(PP.audio.status())) : null);
  if (voiceSt && (voiceSt.bundledReady || voiceSt.bundledError)) break;
  await page.waitForTimeout(250);
}
check(voiceSt && voiceSt.bundledReady === true && (voiceSt.engine || '').includes('内置离线语音'), '内置离线德语语音已加载（不依赖手机语音包）');
check(voiceSt && voiceSt.bundledError === null, '内置离线语音无加载错误');
const fluid = await page.evaluate(() => {
  const el = document.getElementById('fluid-cloud');
  return { show: !!(el && el.classList.contains('show')), title: el ? (el.getAttribute('data-fluid-title') || '') : '', text: el ? el.innerText : '' };
});
check(fluid.show && fluid.text.length > 0, '主页显示应用内流体云胶囊：' + fluid.title);
const btnSheen = await page.evaluate(() => {
  const b = document.querySelector('.btn');
  return b ? getComputedStyle(b, '::before').content : 'none';
});
check(btnSheen && btnSheen !== 'none', '按钮液态高光层已生效');
await page.click('#fluid-cloud');
await page.waitForTimeout(250);
check(await page.evaluate(() => document.getElementById('fluid-cloud').classList.contains('expanded')), '点击流体云展开详情');
await shot(page, '02b-fluid-cloud.png');
await page.evaluate(() => { const el = document.getElementById('fluid-cloud'); if (el) el.classList.remove('expanded'); });

/* ---------- 2. 课程目录与第一课 ---------- */
console.log('\n[2] 课程学习闭环');
await page.goto(base + '/index.html#/learn');
await page.waitForTimeout(400);
await shot(page, '03-catalog-l0.png');
check((await page.locator('.lesson-row').count()) >= 20, 'L0 目录至少 20 课');
await page.goto(base + '/index.html#/lesson/L0.01');
await page.waitForTimeout(400);
await shot(page, '04-lesson-intro.png');
await page.click('[data-start]');
await page.waitForTimeout(200);

let wrongTested = false;
let guard = 0;
let wordAssessedOnce = false;
const wordUi = { picGuess: false, textGuess: false, reveal: false, morph: false, morphShot: false };
let sawPictureEx = false;
let pictureShot = false;
let sawRoundup = false;
let roundupShot = false;
while (guard++ < 200) {
  const step = await page.evaluate(() => {
    const s = window.PP._lessonSession();
    if (!s) return null;
    const st = s.steps[s.index];
    return {
      kind: st.kind, index: s.index, total: s.steps.length,
      state: st.state || null, wordId: st.wordId || null,
      ex: st.ex ? { type: st.ex.type, answer: st.ex.answer, accepted: st.ex.accepted, words: st.ex.words, scrambled: st.ex.scrambled, options: st.ex.options, pairs: st.ex.pairs, id: st.ex.id, dir: st.ex.dir || '', reinforceFor: st.ex.reinforceFor || '', roundupFor: st.ex.roundupFor || '', prompt: st.ex.prompt || '' } : null
    };
  });
  if (!step) throw new Error('课程会话丢失');
  if (step.kind === 'done') break;
  if (step.kind === 'intro' || step.kind === 'teach' || step.kind === 'story') {
    await page.click('[data-next]');
    await page.waitForTimeout(90);
    continue;
  }
  if (step.kind === 'word') {
    if (!step.state || !step.state.phase) {
      const hasPic = (await page.locator('[data-word-pic]').count()) === 4;
      if (hasPic) {
        if (!wordUi.picGuess) {
          check(true, '词卡先看词选图：给出 4 张图片选项');
          check((await page.locator('.stage').innerText()).includes('看词选图'), '图片猜词提示“看词选图”');
          await shot(page, '05-lesson-word-pic.png');
          wordUi.picGuess = true;
        }
        await clickAttr('[data-word-pic]', 'data-word-pic', step.wordId);
      } else {
        const optCount = await page.locator('[data-word-option]').count();
        if (!wordUi.textGuess) {
          check(optCount === 4, '词卡先猜词义：给出 4 个中文选项');
          check((await page.locator('.stage').innerText()).includes('先猜一猜'), '文字猜词提示先猜词义');
          wordUi.textGuess = true;
        }
        const zh = await page.evaluate((id) => window.PP_CONTENT.lexicon[id].zh, step.wordId);
        await clickAttr('[data-word-option]', 'data-word-option', zh);
      }
      await page.waitForTimeout(200);
      if (!wordUi.reveal) {
        const reveal = await page.evaluate(() => ({
          scene: !!document.querySelector('.scene-de .hl'),
          sceneText: (document.querySelector('.scene-box') || {}).innerText || '',
          assess: document.querySelectorAll('[data-assess]').length,
          guessOk: !!document.querySelector('.guess-fb.ok'),
          assoc: document.querySelectorAll('.assoc-box').length,
          assocText: (document.querySelector('.assoc-box') || {}).innerText || ''
        }));
        check(reveal.guessOk, '猜对后给出即时反馈');
        check(reveal.scene && reveal.sceneText.includes('情景用法'), '猜完后展示高亮目标词的情景用法例句');
        check(reveal.assess === 3, '词卡自评 3 个选项：不认识 / 有点模糊 / 记住了');
        check(reveal.assoc >= 2 && reveal.assocText.includes('常见搭配'), '词卡展示常见搭配与词族联想');
        await shot(page, '05-lesson-word.png');
        wordUi.reveal = true;
      }
      if ((await page.locator('.morph-row').count()) > 0) {
        wordUi.morph = true;
        if (!wordUi.morphShot) { await shot(page, '05-lesson-word-verb.png'); wordUi.morphShot = true; }
      }
      continue;
    }
    if (!step.state.assess) {
      if ((await page.locator('.morph-row').count()) > 0) {
        wordUi.morph = true;
        if (!wordUi.morphShot) { await shot(page, '05-lesson-word-verb.png'); wordUi.morphShot = true; }
      }
      await clickAttr('[data-assess]', 'data-assess', wordAssessedOnce ? 'known' : 'unknown');
      await page.waitForTimeout(240);
      if (!wordAssessedOnce) {
        const nextStep = await page.evaluate(() => {
          const s = window.PP._lessonSession();
          const stp = s.steps[s.index];
          return { kind: stp.kind, dir: stp.ex ? stp.ex.dir : '', reinforceFor: stp.ex ? stp.ex.reinforceFor : '', prompt: stp.ex ? stp.ex.prompt : '' };
        });
        check(nextStep.kind === 'exercise' && nextStep.dir === 'context' && nextStep.reinforceFor === step.wordId, '自评“不认识”后立刻插入一道同词语境加练题');
      }
      wordAssessedOnce = true;
      continue;
    }
    await page.click('[data-next]');
    await page.waitForTimeout(90);
    continue;
  }
  // exercise
  if (step.state && step.state.recorded && !step.state.retrying) {
    await page.click('[data-next]');
    await page.waitForTimeout(90);
    continue;
  }
  const ex = step.ex;
  if (ex.roundupFor) {
    sawRoundup = true;
    const rt = await page.locator('.stage').innerText();
    check(rt.includes('车轮战') && rt.includes('斩词'), '课末车轮战换题型重现不熟的词，并提示斩词规则');
    if (!roundupShot) { await shot(page, '06b-lesson-roundup.png'); roundupShot = true; }
  }
  if (ex.type === 'picture') {
    sawPictureEx = true;
    if (!pictureShot) { await shot(page, '06-lesson-picture.png'); pictureShot = true; }
  }
  const mod = await page.evaluate(() => window.PP._lessonSession().steps);
  void mod;
  if (ex.type === 'choice' || ex.type === 'listen' || ex.type === 'article' || ex.type === 'cloze' || ex.type === 'picture') {
    if (!wrongTested) {
      wrongTested = true;
      const wrongVal = ex.options.find(o => String(o) !== String(ex.answer));
      await clickAttr('[data-option]', 'data-option', String(wrongVal));
      await page.waitForTimeout(250);
      check((await page.locator('[data-retry]').count()) === 1, '答错出现“再试一次”与解释');
      await shot(page, '06-lesson-feedback-wrong.png');
      const ansBefore = await page.evaluate(() => 0);
      void ansBefore;
      await page.click('[data-retry]');
      await page.waitForTimeout(200);
      const answersLen = await page.evaluate(() => window.PP._lessonSession().answers.length);
      check(answersLen === 1, '重试不会重复记录作答');
    }
    await clickAttr('[data-option]', 'data-option', String(ex.answer));
    await page.waitForTimeout(220);
    if ((await page.locator('[data-next]').count()) === 0) {
      // 答错后的重试按钮出现，说明答案未匹配（调试信息）
      const html = await page.locator('.stage').innerText();
      throw new Error('选项未判定为正确: ' + ex.id + ' / ' + ex.type + ' / ' + ex.answer + ' :: ' + html.slice(0, 120));
    }
    await page.waitForTimeout(100);
  } else if (ex.type === 'spell' || ex.type === 'translate') {
    const val = (ex.accepted && ex.accepted[0]) || ex.answer;
    await page.fill('[data-input]', val);
    await page.click('[data-submit]');
    await page.waitForTimeout(220);
    if ((await page.locator('[data-next]').count()) === 0) throw new Error('输入题未判定正确: ' + ex.id);
  } else if (ex.type === 'order') {
    // 按答案顺序点击打乱后的词块
    const order = await page.evaluate(() => {
      const s = window.PP._lessonSession();
      const ex = s.steps[s.index].ex;
      const tokens = ex.words.slice();
      const used = {};
      const seq = [];
      tokens.forEach(tok => {
        for (let i = 0; i < ex.scrambled.length; i++) {
          if (!used[i] && ex.scrambled[i] === tok) { used[i] = true; seq.push(i); break; }
        }
      });
      return seq;
    });
    for (const idx of order) {
      await clickAttr('[data-place]', 'data-place', String(idx));
    }
    await page.click('[data-submit]');
    await page.waitForTimeout(220);
    if ((await page.locator('[data-next]').count()) === 0) throw new Error('排序题未判定正确: ' + ex.id);
  } else if (ex.type === 'match') {
    const pairs = ex.pairs || [];
    for (let i = 0; i < pairs.length; i++) {
      await clickAttr('[data-left]', 'data-left', String(i));
      await clickAttr('[data-right]', 'data-right', String(i));
    }
    await page.waitForTimeout(300);
  } else if (ex.type === 'speak') {
    await shot(page, '07-lesson-speak.png');
    await page.click('[data-submit]');
    await page.waitForTimeout(220);
  } else {
    throw new Error('未知题型: ' + ex.type);
  }
}
check(guard < 200, '课程循环正常结束（共 ' + guard + ' 步）');
check(wordUi.picGuess && wordUi.textGuess, '词卡首步同时覆盖“看词选图”与“猜中文词义”');
check(wordUi.morph, '动词词卡展示现在时/完成时变位');
check(sawPictureEx, '课后自动练习混入看图选词 / 看词选图题型');
check(sawRoundup, '课末车轮战重现自评不熟的词');
await page.waitForTimeout(400);
const doneText = await page.locator('.stage').innerText();
check(doneText.includes('课程完成'), '课程结算页出现');
check(doneText.includes('课末斩词') && doneText.includes('1 / 1'), '结算页显示斩词 X / Y');
check((await page.locator('[data-roundup-summary]').count()) === 1, '结算页带斩词统计卡片');
check(/\+[1-9]/.test(doneText), '课程奖励 XP 显示');
await shot(page, '08-lesson-done.png');
check((await page.locator('.badge-item, .card-title').count()) >= 1, '结算页内容完整');

/* ---------- 2b. A2 职场单元目录 ---------- */
console.log('\n[2b] A2 职场单元目录');
await page.goto(base + '/index.html#/learn');
await page.waitForTimeout(400);
await page.click('[data-level="A2"]');
await page.waitForTimeout(300);
const a2Cat = await page.evaluate(() => ({
  levelLabel: (document.querySelector('[data-level="A2"]') || {}).textContent || '',
  cards: document.querySelectorAll('.unit-card').length,
  rows: document.querySelectorAll('.lesson-row').length,
  locked: document.querySelectorAll('.lesson-row.locked').length,
  text: document.querySelector('.page').innerText
}));
check(a2Cat.levelLabel.indexOf('筹备中') < 0, 'A2 标签不再标注筹备中');
check(a2Cat.cards === 2 && a2Cat.rows === 20, 'A2 目录显示 2 个单元 20 课');
check(a2Cat.text.includes('职场与求职进阶') && a2Cat.text.includes('城市生活与绿色日常') && a2Cat.text.includes('招聘广告'), 'A2 目录展示两个单元与课程简介');
check(a2Cat.locked === 20, '未完成 A1 时 A2 单元课程显示锁定');
await shot(page, '03b-catalog-a2.png');
await page.click('[data-level="B1"]');
await page.waitForTimeout(300);
const b1Cat = await page.evaluate(() => ({
  label: (document.querySelector('[data-level="B1"]') || {}).textContent || '',
  cards: document.querySelectorAll('.unit-card').length,
  rows: document.querySelectorAll('.lesson-row').length,
  locked: document.querySelectorAll('.lesson-row.locked').length,
  text: document.querySelector('.page').innerText
}));
check(b1Cat.label.indexOf('筹备中') < 0 && b1Cat.cards === 2 && b1Cat.rows === 20 && b1Cat.locked === 20,
  'B1 目录显示 2 个单元 20 课（未完成 A2 时锁定）');
check(b1Cat.text.includes('表达经历') && b1Cat.text.includes('表达观点') && b1Cat.text.includes('B1 共 2 个单元 20 课'),
  'B1 目录展示两个单元与说明');
await shot(page, '03c-catalog-b1.png');
await page.click('[data-level="B2"]');
await page.waitForTimeout(300);
const b2Text = await page.evaluate(() => document.querySelector('.page').innerText);
check(b2Text.includes('B2 内容正在制作中') && b2Text.includes('B1 2 个单元 20 课'), 'B2 保持筹备中空状态并如实列出可用内容');
// 回归：下一课已经“开始学习”时，手动切换级别标签仍应保留所选级别
await page.evaluate(() => window.PP.state.update(s => { s.progress.lessons['L0.02'] = { status: 'started' }; s.flags.catalogTouched = false; }, true));
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.click('[data-level="B1"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => document.querySelectorAll('.unit-card').length === 2 && document.querySelector('.page').innerText.includes('B1 共 2 个单元 20 课')),
  '下一课已开始学习时仍可手动切换到 B1 目录');
await page.evaluate(() => window.PP.state.update(s => { delete s.progress.lessons['L0.02']; }, true));
await page.goto(base + '/index.html#/lesson/A2-U01-01');
await page.waitForTimeout(400);
const a2Intro = await page.evaluate(() => document.querySelector('.page').innerText);
check(a2Intro.includes('读懂招聘广告') && a2Intro.includes('5 个词'), 'A2 第一课可打开并展示课程介绍');
await page.evaluate(() => {
  window.PP.state.update(s => { delete s.progress.lessons['A2-U01-01']; s.activeSession = null; }, true);
});
await page.goto(base + '/index.html#/home');
await page.waitForTimeout(300);

/* ---------- 3. 持久化 ---------- */
console.log('\n[3] 持久化与主页');
const before = await page.evaluate(() => {
  const s = window.PP.state.get();
  return { cards: Object.keys(s.cards).length, done: Object.keys(s.progress.lessons).filter(id => s.progress.lessons[id].status === 'done').length, xp: s.game.xp, coins: s.game.coins, logs: s.logs.length };
});
console.log('  [debug] ls length=', await page.evaluate(() => (localStorage.getItem('plauderpanda.state.v1') || '').length), 'has L0.01=', await page.evaluate(() => (localStorage.getItem('plauderpanda.state.v1') || '').includes('L0.01')));
await page.goto(base + '/index.html#/home');
await page.waitForTimeout(300);
console.log('  [debug] after goto hash=', await page.evaluate(() => location.hash), 'ls=', await page.evaluate(() => (localStorage.getItem('plauderpanda.state.v1') || '').length), 'onboarded=', await page.evaluate(() => window.PP.state.get().profile.onboarded), 'done=', await page.evaluate(() => Object.keys(window.PP.state.get().progress.lessons).length));
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(600);
console.log('  [debug] after reload ls=', await page.evaluate(() => (localStorage.getItem('plauderpanda.state.v1') || '').length), 'loadError=', await page.evaluate(() => window.PP.state.get().flags.loadError || 'none'), 'onboarded=', await page.evaluate(() => window.PP.state.get().profile.onboarded), 'hash=', await page.evaluate(() => location.hash));
const after = await page.evaluate(() => {
  const s = window.PP.state.get();
  return { cards: Object.keys(s.cards).length, done: Object.keys(s.progress.lessons).filter(id => s.progress.lessons[id].status === 'done').length, xp: s.game.xp, coins: s.game.coins, logs: s.logs.length };
});
check(after.done === 1 && before.done === 1, '刷新后课程完成状态保留');
check(after.cards > 0 && after.cards === before.cards, '刷新后复习卡保留 (' + after.cards + ' 张)');
check(after.xp === before.xp && after.xp > 0, '刷新后 XP 保留 (' + after.xp + ')');
check(after.logs === before.logs && after.logs > 0, '刷新后复习日志保留 (' + after.logs + ' 条)');
await shot(page, '09-home-after-lesson.png');

/* ---------- 4. 复习（FSRS） ---------- */
console.log('\n[4] 每日复习');
await page.evaluate(() => {
  window.PP.state.update(s => { Object.values(s.cards).forEach(c => { c.due = Date.now() - 60000; }); }, true);
});
await page.goto(base + '/index.html#/review');
await page.waitForTimeout(400);
check((await page.locator('[data-start-review]').count()) === 1, '复习页有开始按钮');
const rvFilters = await page.evaluate(() => ({
  topics: document.querySelectorAll('[data-filter-topic]').length,
  pos: document.querySelectorAll('[data-filter-pos]').length,
  reset: !!document.querySelector('[data-filter-reset]')
}));
check(rvFilters.topics > 0 && rvFilters.pos > 0 && rvFilters.reset, '复习页提供按主题/词性筛选到期卡片');
await page.click('[data-filter-pos="noun"]');
await page.waitForTimeout(220);
check((await page.locator('[data-start-review]').innerText()).includes('开始复习'), '按词性筛选后仍可开始复习');
await page.click('[data-filter-reset]');
await page.waitForTimeout(220);
await shot(page, '10-review-landing.png');
const dueBefore = await page.evaluate(() => window.PP.scheduler.dueCount());
await page.click('[data-start-review]');
await page.waitForTimeout(400);
let rguard = 0;
let rated = 0;
while (rguard++ < 60) {
  const state = await page.evaluate(() => {
    const rq = window.PP._reviewState();
    if (!rq) return null;
    if (rq.summary) return { summary: rq.summary };
    return { ex: rq.ex ? { type: rq.ex.type, answer: rq.ex.answer, accepted: rq.ex.accepted, options: rq.ex.options, words: rq.ex.words, scrambled: rq.ex.scrambled, pairs: rq.ex.pairs } : null, feedback: !!rq.feedback };
  });
  if (!state) throw new Error('复习状态丢失');
  if (state.summary) break;
  const ex = state.ex;
  if (state.feedback) {
    if (rated === 0) await shot(page, '11-review-rating.png');
    await page.click('[data-rate="' + (rated === 0 ? '4' : '3') + '"]');
    rated += 1;
    await page.waitForTimeout(200);
    continue;
  }
  if (ex.type === 'choice' || ex.type === 'listen' || ex.type === 'article' || ex.type === 'cloze' || ex.type === 'picture') {
    await clickAttr('[data-option]', 'data-option', String(ex.answer));
  } else if (ex.type === 'spell' || ex.type === 'translate') {
    await page.fill('[data-input]', (ex.accepted && ex.accepted[0]) || ex.answer);
    await page.click('[data-submit]');
  } else if (ex.type === 'order') {
    const order = await page.evaluate(() => {
      const rq = window.PP._reviewState();
      const ex = rq.ex;
      const used = {}; const seq = [];
      ex.words.forEach(tok => { for (let i = 0; i < ex.scrambled.length; i++) { if (!used[i] && ex.scrambled[i] === tok) { used[i] = true; seq.push(i); break; } } });
      return seq;
    });
    for (const idx of order) await clickAttr('[data-place]', 'data-place', String(idx));
    await page.click('[data-submit]');
  } else if (ex.type === 'match') {
    const pairs = ex.pairs || [];
    for (let i = 0; i < pairs.length; i++) { await clickAttr('[data-left]', 'data-left', String(i)); await clickAttr('[data-right]', 'data-right', String(i)); }
  } else if (ex.type === 'speak') {
    await page.click('[data-submit]');
  }
  await page.waitForTimeout(220);
}
check(rated > 0, '完成复习卡评分 (' + rated + ' 张)');
const sumText = await page.locator('.stage').innerText();
check(sumText.includes('复习完成'), '复习总结页出现');
await shot(page, '12-review-summary.png');
const logInfo = await page.evaluate(() => {
  const s = window.PP.state.get();
  const last = s.logs[s.logs.length - 1];
  return { logs: s.logs.length, hasPrevNext: !!(last.prev && last.next), algo: last.algorithm, reviewState: Object.values(s.cards).filter(c => c.state === 2).length };
});
check(logInfo.logs > before.logs && logInfo.hasPrevNext, 'FSRS 日志记录了前后状态');
check(logInfo.algo === 'fsrs-5.1.0-js', '日志带算法版本: ' + logInfo.algo);
check(logInfo.reviewState > 0, '存在进入 Review 状态的卡片 (' + logInfo.reviewState + ')');

/* ---------- 5. 词典 ---------- */
console.log('\n[5] 词典与词卡');
await page.goto(base + '/index.html#/tools/dict');
await page.waitForTimeout(400);
await page.fill('[data-dict-input]', 'Apfel');
await page.waitForTimeout(600);
check((await page.locator('[data-word]').count()) >= 1, '搜索 Apfel 有结果');
await page.locator('[data-word]').first().click();
await page.waitForTimeout(300);
const sheetText = await page.locator('.sheet').innerText();
check(sheetText.includes('苹果') && sheetText.includes('Äpfel'), '词卡展示词义与复数');
await shot(page, '13-dictionary.png');
await page.keyboard.press('Escape');

/* ---------- 5b. 词汇专项 ---------- */
console.log('\n[5b] 词汇专项与每日新词上限');
await page.goto(base + '/index.html#/vocab');
await page.waitForTimeout(500);
check((await page.locator('[data-start-deck]').count()) === 12, '12 个主题词库可学习');
const allowanceBefore = await page.evaluate(() => PP.engine.newWordAllowance());
check(allowanceBefore > 0, '每日新词额度可用: ' + allowanceBefore);
await shot(page, '13b-vocab.png');
await page.evaluate(() => { PP.state.update(s => { s.profile.dailyNewWords = 8; }, true); });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.locator('[data-start-deck]').first().click();
await page.waitForTimeout(700);
check((await page.evaluate(() => location.hash)).indexOf('#/lesson/DECK.') === 0, '点击词库进入词库课程');
const deckInfo = await page.evaluate(() => {
  const s = PP._lessonSession();
  const l = PP.engine.resolveLesson(s.lessonId);
  return { title: l.title, words: s.steps.filter(x => x.kind === 'word').length, note: s.note || '' };
});
check(deckInfo.words > 0 && deckInfo.words <= 8, '受每日新词上限约束：本组 ' + deckInfo.words + ' 词（' + deckInfo.title + '）');
check(deckInfo.note.length > 0, '词库课程显示新词额度说明');
await shot(page, '13c-deck-intro.png');
// 退出词库课程
await page.click('[data-exit]');
await page.waitForTimeout(300);
await page.click('.modal [data-v="1"]');
await page.waitForTimeout(400);
// 收藏词单
await page.evaluate(() => { PP.state.update(s => { s.favorites = ['n.apfel', 'n.tisch']; }, true); });
await page.goto(base + '/index.html#/vocab');
await page.waitForTimeout(500);
check((await page.locator('[data-start-fav]').count()) === 1, '收藏词单入口出现');
await page.locator('[data-start-fav]').click();
await page.waitForTimeout(700);
check((await page.evaluate(() => location.hash)) === '#/lesson/CUSTOM.favorites', '进入收藏词单学习');
const favTitle = await page.evaluate(() => PP.engine.resolveLesson('CUSTOM.favorites').title);
check(favTitle === '我的收藏词单', '收藏词单标题正确');

/* ---------- 5c. 错题本与薄弱点重练 ---------- */
console.log('\n[5c] 错题本与薄弱点重练');
await page.goto(base + '/index.html#/mistakes');
await page.waitForTimeout(500);
const misBefore = await page.evaluate(() => {
  const s = window.PP.state.get();
  return { active: window.PP.state.activeMistakes().length, total: Object.keys(s.mistakes || {}).length };
});
check(misBefore.active >= 1, '答错的词汇题进入错题本 (' + misBefore.active + ' 道)');
check((await page.locator('[data-practice-all]').count()) === 1 && (await page.locator('[data-practice-dir]').count()) >= 1, '错题本显示薄弱点专项与重练入口');
await shot(page, '13d-mistakes.png');
await page.locator('[data-practice-dir]').first().click();
await page.waitForTimeout(700);
check((await page.evaluate(() => location.hash)) === '#/lesson/CUSTOM.mistakes', '从薄弱点进入错题重练课程');
const misLesson = await page.evaluate(() => {
  const s = window.PP._lessonSession();
  return {
    title: s ? s.lessonTitle : '',
    exercises: s ? s.steps.filter(x => x.kind === 'exercise').length : 0,
    dirs: s ? s.steps.filter(x => x.kind === 'exercise').map(x => x.ex.dir) : [],
    original: s ? s.steps.filter(x => x.kind === 'exercise').map(x => x.ex.mistakeFromDir) : []
  };
});
check(misLesson.exercises >= 1 && misLesson.title.indexOf('薄弱点重练') === 0, '错题重练课程生成（' + misLesson.title + '）');
check(misLesson.dirs.every((d, i) => d !== misLesson.original[i]), '重练换用不同技能方向: ' + misLesson.original[0] + ' → ' + misLesson.dirs[0]);
await shot(page, '13e-mistake-intro.png');
await page.click('[data-start]');
await page.waitForTimeout(250);
let mguard = 0;
while (mguard++ < 80) {
  const step = await page.evaluate(() => {
    const s = window.PP._lessonSession();
    if (!s) return null;
    const st = s.steps[s.index];
    return {
      kind: st.kind, state: st.state || null,
      ex: st.ex ? { type: st.ex.type, answer: st.ex.answer, accepted: st.ex.accepted, options: st.ex.options, words: st.ex.words, scrambled: st.ex.scrambled, pairs: st.ex.pairs } : null
    };
  });
  if (!step) throw new Error('错题重练会话丢失');
  if (step.kind === 'done') break;
  if (step.kind !== 'exercise') { await page.click('[data-next]'); await page.waitForTimeout(80); continue; }
  if (step.state && step.state.recorded && !step.state.retrying) { await page.click('[data-next]'); await page.waitForTimeout(80); continue; }
  const ex = step.ex;
  if (ex.type === 'choice' || ex.type === 'listen' || ex.type === 'article' || ex.type === 'cloze' || ex.type === 'picture') {
    await clickAttr('[data-option]', 'data-option', String(ex.answer));
  } else if (ex.type === 'spell' || ex.type === 'translate') {
    await page.fill('[data-input]', (ex.accepted && ex.accepted[0]) || ex.answer);
    await page.click('[data-submit]');
  } else if (ex.type === 'order') {
    const order = await page.evaluate(() => {
      const s = window.PP._lessonSession();
      const ex = s.steps[s.index].ex;
      const used = {}; const seq = [];
      ex.words.forEach(tok => { for (let i = 0; i < ex.scrambled.length; i++) { if (!used[i] && ex.scrambled[i] === tok) { used[i] = true; seq.push(i); break; } } });
      return seq;
    });
    for (const idx of order) await clickAttr('[data-place]', 'data-place', String(idx));
    await page.click('[data-submit]');
  } else if (ex.type === 'match') {
    const pairs = ex.pairs || [];
    for (let i = 0; i < pairs.length; i++) { await clickAttr('[data-left]', 'data-left', String(i)); await clickAttr('[data-right]', 'data-right', String(i)); }
  } else if (ex.type === 'speak') {
    await page.click('[data-submit]');
  }
  await page.waitForTimeout(230);
}
await page.waitForTimeout(500);
const misDoneText = await page.locator('.stage').innerText();
check(misDoneText.includes('错题重练完成'), '错题重练完成结算');
await page.goto(base + '/index.html#/mistakes');
await page.waitForTimeout(500);
const misAfter = await page.evaluate(() => ({ active: window.PP.state.activeMistakes().length, resolved: window.PP.state.mistakeSummary().resolvedCount }));
check(misAfter.active === 0 && misAfter.resolved >= 1, '首答正确的错题移入已攻克');
check((await page.locator('.page').innerText()).includes('错题本清空了'), '错题本空状态显示');
await shot(page, '13f-mistakes-cleared.png');

/* ---------- 5d. 发音教室 ---------- */
console.log('\n[5d] 发音教室');
await page.goto(base + '/index.html#/pron');
await page.waitForTimeout(500);
const pronInfo = await page.evaluate(() => {
  const img = document.querySelector('.pron-diagram img');
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    groups: document.querySelectorAll('[data-pron-group]').length,
    options: document.querySelectorAll('[data-pron-choose]').length,
    imgOk: img ? img.complete && img.naturalWidth > 0 : false
  };
});
check(pronInfo.title === '发音教室' && pronInfo.groups === 6, '发音教室渲染 6 个发音组');
check(pronInfo.options === 2 && pronInfo.imgOk, '嘴形示意图加载且最小对立词可听辨');
await shot(page, '13g-pron.png');
const qSide = await page.evaluate(() => window.PP._pronState().quiz.side);
await page.locator('[data-pron-choose="' + qSide + '"]').click();
await page.waitForTimeout(300);
check((await page.locator('.feedback.ok').count()) === 1 && (await page.locator('[data-pron-next]').count()) >= 1, '听辨选择即时反馈');
const pairBefore = await page.evaluate(() => window.PP._pronState().pairIdx);
await page.locator('[data-pron-next]').first().click();
await page.waitForTimeout(300);
const pairAfter = await page.evaluate(() => window.PP._pronState().pairIdx);
check(pairAfter !== pairBefore, '换一组切换到下一组词对');
await page.locator('[data-pron-group="2"]').click();
await page.waitForTimeout(300);
const g2 = await page.evaluate(() => ({ id: window.PP._pronState().groupId, options: document.querySelectorAll('[data-pron-choose]').length }));
check(g2.id === 'ich-ach' && g2.options === 2, '切换发音组：ich / ach 音');
await page.locator('[data-pron-group="5"]').click();
await page.waitForTimeout(300);
const g5 = await page.evaluate(() => ({
  id: window.PP._pronState().groupId,
  drills: document.querySelectorAll('.pron-drill').length,
  recUnsupported: document.body.innerText.includes('仅在 Android 应用内可用')
}));
check(g5.id === 'melody' && g5.drills === 5, '重音与句调组显示 5 句跟读');
check(g5.recUnsupported, '桌面预览明确提示本地录音仅 Android 应用内可用');
await shot(page, '13h-pron-melody.png');

/* ---------- 5e. 学习统计 ---------- */
console.log('\n[5e] 学习统计');
await page.goto(base + '/index.html#/stats');
await page.waitForTimeout(500);
const statsInfo = await page.evaluate(() => {
  const pageText = document.querySelector('.page').innerText;
  const hm = window.PP.analytics.heatmap(window.PP.state.get());
  const todayCell = document.querySelector('[data-heat="' + hm.todayKey + '"]');
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    allCells: document.querySelectorAll('[data-heatmap] .heat-cell').length,
    dataCells: document.querySelectorAll('[data-heat]').length,
    futureCells: document.querySelectorAll('[data-heatmap] .heat-cell.future').length,
    forecast: document.querySelectorAll('[data-forecast] .fc-col').length,
    forecastToday: document.querySelectorAll('[data-forecast] .fc-col.today').length,
    skills: document.querySelectorAll('.skill-row').length,
    summary: pageText.includes('累计学习时长') && pageText.includes('首答正确率'),
    mistakes: pageText.includes('薄弱点与错题'),
    activeDays: hm.totalActive,
    todayClass: todayCell ? todayCell.className : ''
  };
});
check(statsInfo.title === '学习统计' && statsInfo.allCells === 84 && statsInfo.dataCells + statsInfo.futureCells === 84,
  '学习统计渲染 12 周热力图（84 格，' + statsInfo.dataCells + ' 天已到 + ' + statsInfo.futureCells + ' 天未来）');
check(statsInfo.forecast === 7 && statsInfo.forecastToday === 1, '未来 7 天到期预测柱状图');
check(statsInfo.skills === 5 && statsInfo.summary && statsInfo.mistakes, '5 个技能方向掌握度与薄弱点概览');
check(statsInfo.activeDays >= 1 && statsInfo.todayClass.includes('lv') && !statsInfo.todayClass.includes('lv0'), '今天有学习记录并在热力图中着色');
const statsExtra = await page.evaluate(async () => {
  const el = document.querySelector('[data-exam-date]');
  if (el) { el.value = '2027-01-15'; el.dispatchEvent(new Event('change', { bubbles: true })); }
  await new Promise(r => setTimeout(r, 500));
  return {
    weekly: !!document.querySelector('[data-weekly-report]'),
    plan: !!document.querySelector('[data-exam-plan]'),
    days: !!document.querySelector('[data-exam-days]'),
    examDate: window.PP.state.get().profile.examDate,
    text: document.querySelector('.page').innerText
  };
});
check(statsExtra.weekly && statsExtra.text.includes('本周学习周报'), '学习统计页显示本周学习周报');
check(statsExtra.plan && statsExtra.days && statsExtra.examDate === '2027-01-15' && statsExtra.text.includes('天后考试'), '考试日期计划可保存并显示倒计时');
await shot(page, '13i-stats.png');
await page.goto(base + '/index.html#/me');
await page.waitForTimeout(400);
check((await page.locator('a[href="#/stats"]').count()) >= 2, '“我的”页提供学习统计入口');
await page.locator('a[href="#/stats"]').first().click();
await page.waitForTimeout(400);
check((await page.evaluate(() => location.hash)) === '#/stats', '从“我的”进入学习统计');

/* ---------- 5f. 内容来源与校验、A1 扩充 ---------- */
console.log('\n[5f] 内容来源与校验、A1 扩充');
await page.goto(base + '/index.html#/me');
await page.waitForTimeout(400);
const meRevText = await page.evaluate(() => document.querySelector('.page').innerText);
check(meRevText.includes('内容来源与校验') && meRevText.includes('1468 条已自动校验') && meRevText.includes('更新记录'), '“我的”页显示内容来源与校验、更新记录入口');
await page.locator('a[href="#/review-status"]').first().click();
await page.waitForTimeout(400);
const rev = await page.evaluate(() => {
  const t = document.querySelector('.page').innerText;
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    total: (document.querySelector('[data-review-total] b') || {}).textContent,
    auto: (document.querySelector('[data-review-auto] b') || {}).textContent,
    reviewed: (document.querySelector('[data-review-reviewed] b') || {}).textContent,
    chips: document.querySelectorAll('[data-review-filter]').length,
    kinds: document.querySelectorAll('[data-review-kind]').length,
    sources: document.querySelectorAll('[data-review-kind] [data-review-source]').length,
    note: t.includes('已通过自动校验') && t.includes('官方公开门户') && t.includes('数据来源与校验原则')
  };
});
check(rev.title === '内容来源与校验' && rev.total === '1468' && rev.auto === '1468' && rev.reviewed === '0',
  '内容来源与校验页：1468 条内容，1468 条已自动校验，0 条来源复核');
check(rev.chips === 4 && rev.kinds === 9 && rev.sources === 9 && rev.note, '来源校验页显示 4 个筛选芯片、9 类内容来源依据与数据来源原则');
await shot(page, '13j-review-status.png');
await page.click('[data-review-filter="reviewed"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => document.querySelectorAll('[data-review-kind]').length === 0 && document.querySelector('.page').innerText.includes('没有符合条件的条目')),
  '来源校验页筛选“已复核”显示空状态');
await page.click('[data-review-filter="auto"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => document.querySelectorAll('[data-review-kind]').length === 9), '来源校验页筛选“已校验”显示全部 9 类');
await page.click('[data-review-filter="all"]');
await page.waitForTimeout(300);

await page.goto(base + '/index.html#/tools/grammar');
await page.waitForTimeout(400);
const gr = await page.evaluate(() => ({
  items: document.querySelectorAll('[data-grammar-item]').length,
  badges: document.querySelectorAll('[data-grammar-item] [data-review-status="auto"]').length,
  mention: document.querySelector('.page').innerText.includes('自动校验') && document.querySelector('.page').innerText.includes('内容来源与校验')
}));
check(gr.items === 47 && gr.badges === 47 && gr.mention, '语法工坊 47 条，每条带“已校验”徽标与说明');
await page.click('[data-grammar-filter="reviewed"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => document.querySelectorAll('[data-grammar-item]').length === 0 && document.querySelector('.page').innerText.includes('没有符合条件的语法点')),
  '语法工坊筛选“已复核”为空');
await page.click('[data-grammar-filter="auto"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => document.querySelectorAll('[data-grammar-item]').length === 47), '语法工坊筛选“已校验”为 47 条');
await shot(page, '13k-grammar-draft.png');
// 语法随堂小测：展开第一条语法点并答完 3 题
await page.click('[data-grammar="g.artikel"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => !!document.querySelector('[data-drill-start="g.artikel"]')), '语法条目展开后可开始随堂小测');
await page.click('[data-drill-start="g.artikel"]');
await page.waitForTimeout(250);
for (let q = 0; q < 3; q++) {
  const ans = await page.evaluate((idx) => window.PP_CONTENT.grammarDrills['g.artikel'][idx].answer, q);
  await page.evaluate((ansVal) => {
    document.querySelectorAll('[data-drill-opt="g.artikel"]').forEach(b => { if (b.getAttribute('data-val') === ansVal) b.click(); });
  }, ans);
  await page.waitForTimeout(220);
  await page.click('[data-drill-next="g.artikel"]');
  await page.waitForTimeout(220);
}
check(await page.evaluate(() => document.querySelector('.page').innerText.includes('小测完成：3 / 3')), '语法随堂小测 3 题全部答对并显示结果');
await shot(page, '13o-grammar-drill.png');

await page.goto(base + '/index.html#/tools/life');
await page.waitForTimeout(400);
const life = await page.evaluate(() => ({
  items: document.querySelectorAll('[data-life]').length,
  badges: document.querySelectorAll('[data-life] [data-review-status="auto"]').length,
  hasNew: document.querySelector('.page').innerText.includes('儿童金')
}));
check(life.items === 29 && life.badges === 29 && life.hasNew, '生活指南 29 个主题（含新增儿童金），每条带“已校验”徽标');
await page.click('[data-life-filter="reviewed"]');
await page.waitForTimeout(300);
check(await page.evaluate(() => document.querySelectorAll('[data-life]').length === 0 && document.querySelector('.page').innerText.includes('没有符合条件的主题')),
  '生活指南筛选“已复核”为空');
await page.click('[data-life-filter="all"]');
await page.waitForTimeout(300);
await page.goto(base + '/index.html#/tools/life/life.kindergeld');
await page.waitForTimeout(400);
const lifeDetail = await page.evaluate(() => {
  const t = document.querySelector('.page').innerText;
  return { badge: document.querySelector('[data-review-status="auto"]') ? true : false, source: t.includes('来源：') && t.includes('官方'), phrases: t.includes('马上能用的句子') };
});
check(lifeDetail.badge && lifeDetail.source && lifeDetail.phrases, '新增生活指南详情：已校验徽标、官方来源与常用句齐全');
await shot(page, '13l-life-kindergeld.png');

/* ---------- 5g. 精听练习 ---------- */
console.log('\n[5g] 精听练习');
await page.goto(base + '/index.html#/listen');
await page.waitForTimeout(600);
const lis = await page.evaluate(() => ({
  title: (document.querySelector('.topbar h1') || {}).textContent || '',
  step: !!document.querySelector('[data-listen-step]'),
  opts: document.querySelectorAll('[data-listen-opt]').length,
  plays: document.querySelectorAll('[data-play]').length
}));
check(lis.title === '精听练习' && lis.step && lis.opts >= 2 && lis.plays >= 2, '精听练习页：盲听播放按钮 + 语境填空选项');
await shot(page, '13p-listen.png');
await page.locator('[data-listen-opt]').first().click();
await page.waitForTimeout(400);
check(await page.evaluate(() => !!document.querySelector('[data-listen-next]') && !!document.querySelector('.feedback')), '精听作答后显示反馈、原文与下一句');

/* ---------- 5h. 每日挑战入口 ---------- */
console.log('\n[5h] 每日挑战');
await page.goto(base + '/index.html#/home');
await page.waitForTimeout(400);
check(await page.evaluate(() => document.querySelector('.page').innerText.includes('每日挑战') && !!document.querySelector('a[href="#/lesson/CUSTOM.daily"]')), '主页“今日安排”提供每日挑战入口');
await page.click('a[href="#/lesson/CUSTOM.daily"]');
await page.waitForTimeout(500);
const dIntro = await page.evaluate(() => document.querySelector('.page').innerText);
check(dIntro.includes('每日挑战') && dIntro.includes('5 道'), '每日挑战介绍页可打开并说明 5 道混合题');
await shot(page, '13q-daily-challenge.png');

/* ---------- 6. 模拟考试 ---------- */
console.log('\n[6] A1 模拟考试');
await page.goto(base + '/index.html#/exam');
await page.waitForTimeout(400);
const examList = await page.evaluate(() => ({
  cards: document.querySelectorAll('a[href^="#/exam/exam."]').length,
  hasC: document.querySelector('.page').innerText.includes('A1 模拟卷 C'),
  hasB1: document.querySelector('.page').innerText.includes('B1 模拟卷 A'),
  badges: document.querySelectorAll('[data-review-status="auto"]').length,
  note: document.querySelector('.page').innerText.includes('非官方试题') && document.querySelector('.page').innerText.includes('经自动校验')
}));
check(examList.cards === 4 && examList.hasC && examList.hasB1 && examList.badges === 4 && examList.note, '考试中心 4 套原创模拟卷（含 A1 模拟卷 C、B1 模拟卷 A）并标注来源与自动校验');
await shot(page, '14-exam-list.png');
await page.goto(base + '/index.html#/exam/exam.a1.a');
await page.waitForTimeout(500);
const answers = await page.evaluate(() => {
  const ex = window.PP_CONTENT.exams[0];
  const out = [];
  ex.sections.filter(s => s.kind === 'auto').forEach(s => s.items.forEach((it, i) => out.push({ key: s.id + ':' + i, answer: it.answer })));
  return out;
});
// 精确作答：按 key+val 点击正确选项（模拟真实用户点击）
await page.evaluate((answers) => {
  answers.forEach(a => {
    const b = Array.from(document.querySelectorAll('[data-ans]')).find(x => x.getAttribute('data-ans') === a.key && x.getAttribute('data-val') === String(a.answer));
    if (b) b.click();
  });
}, answers);
await page.waitForTimeout(300);
await page.fill('[data-text="schreiben:0"]', 'Guten Morgen Frau Weber, ich bin krank und kann heute nicht in den Kurs kommen. Welche Hausaufgaben haben wir? Viele Grüße, Bao');
await page.waitForTimeout(200);
await shot(page, '15-exam-run.png');
await page.click('[data-submit-exam]');
await page.waitForTimeout(300);
await page.click('.modal [data-v="1"]');
await page.waitForTimeout(500);
const resText = await page.locator('.stage').innerText();
check(resText.includes('模拟考试完成'), '考试结果页出现');
check(resText.includes('100%'), '阅读与听力自动评分满分');
const boxes = page.locator('[data-self]');
const nBoxes = await boxes.count();
check(nBoxes >= 20, '写作与口语量规可自评 (' + nBoxes + ' 项)');
for (let i = 0; i < Math.min(nBoxes, 12); i++) { await boxes.nth(i).check(); await page.waitForTimeout(60); }
await page.waitForTimeout(400);
await shot(page, '16-exam-result.png');
const examRec = await page.evaluate(() => { const s = window.PP.state.get(); return s.exams[s.exams.length - 1]; });
check(examRec && examRec.score > 50, '考试记录已保存，含自评后总分 ' + (examRec ? examRec.score : '?') + '%');

/* ---------- 6b. 模拟卷 C 与写作规则辅助 ---------- */
console.log('\n[6b] 模拟卷 C 与写作规则辅助');
await page.goto(base + '/index.html#/exam/exam.a1.c');
await page.waitForTimeout(500);
const exC = await page.evaluate(() => ({
  title: (document.querySelector('.lesson-top b') || {}).textContent || '',
  ans: document.querySelectorAll('[data-ans]').length,
  writes: document.querySelectorAll('[data-text^="schreiben:"]').length,
  hints: document.querySelectorAll('[data-write-hints]').length
}));
check(exC.title === 'A1 模拟卷 C' && exC.writes === 2 && exC.hints === 2, '模拟卷 C 可打开，含 2 道写作输入与规则提示区');
check(exC.ans === 60, '模拟卷 C 阅读与听力共 20 题、选项 60 个');
await page.fill('[data-text="schreiben:0"]', 'Hallo Felix , ich habe ein apfel');
await page.waitForTimeout(250);
let hintText = await page.locator('[data-write-hints="schreiben:0"]').innerText();
check(hintText.includes('名词首字母要大写') && hintText.includes('Apfel') && hintText.includes('标点符号前面不要留空格') && hintText.includes('词，题目建议至少'),
  '写作规则提示识别名词大写、标点前空格与词数不足');
await shot(page, '15b-write-hints.png');
await page.fill('[data-text="schreiben:0"]', 'Hallo Felix, ich habe ein Lampe.');
await page.waitForTimeout(350);
hintText = await page.locator('[data-write-hints="schreiben:0"]').innerText();
check(hintText.includes('冠词与名词的性/格是否匹配') && hintText.includes('die Lampe'), '写作规则提示识别冠词与名词性不匹配');
const draftState = await page.evaluate(() => {
  const st = window.PP.state.get();
  const savedEl = document.querySelector('[data-draft-saved="schreiben:0"]');
  return { hasDraft: !!(st.drafts && st.drafts['exam.a1.c'] && st.drafts['exam.a1.c']['schreiben:0'] === 'Hallo Felix, ich habe ein Lampe.'), savedText: savedEl ? savedEl.textContent : '' };
});
check(draftState.hasDraft && draftState.savedText.includes('已自动保存'), '写作草稿自动保存到本机状态');
await page.reload();
await page.waitForTimeout(1100);
const draftReload = await page.evaluate(() => {
  const ta = document.querySelector('[data-text="schreiben:0"]');
  const savedEl = document.querySelector('[data-draft-saved="schreiben:0"]');
  return { val: ta ? ta.value : '', savedText: savedEl ? savedEl.textContent : '' };
});
check(draftReload.val === 'Hallo Felix, ich habe ein Lampe.' && draftReload.savedText.includes('已载入上次草稿'), '重新打开模拟卷 C 自动载入写作草稿');
await shot(page, '15c-draft-restored.png');
await page.goto(base + '/index.html#/exam');
await page.waitForTimeout(300);

/* ---------- 6c. 更新提示与更新记录 ---------- */
console.log('\n[6c] 更新提示与更新记录');
await page.goto(base + '/index.html#/updates');
await page.waitForTimeout(400);
const upd = await page.evaluate(() => ({
  title: (document.querySelector('.topbar h1') || {}).textContent || '',
  cards: document.querySelectorAll('[data-release]').length,
  currentChip: (document.querySelector('.update-card .chip.green') || {}).textContent || '',
  hasRepo: !!document.querySelector('[data-open-releases]'),
  hasShow: !!document.querySelector('[data-show-current]'),
  text: document.querySelector('.page').innerText
}));
check(upd.title === '更新记录' && upd.cards >= 5 && upd.currentChip.includes('当前版本') && upd.hasRepo && upd.hasShow,
  '更新记录页显示 ' + upd.cards + ' 个版本、当前版本标记与 GitHub 发布页入口');
check(upd.text.includes('1.3.0') && upd.text.includes('B1') && upd.text.includes('纯离线'), '更新记录列出 1.3.0 更新内容与离线说明');
await shot(page, '13m-updates.png');
await page.click('[data-show-current]');
await page.waitForTimeout(400);
const manualSheet = page.locator('[data-update-sheet="1.3.0"]');
check((await manualSheet.count()) === 1 && (await manualSheet.innerText()).includes('B1') && (await manualSheet.innerText()).includes('知道了'),
  '可手动查看本次更新提示');
await shot(page, '13n-update-sheet.png');
await page.click('[data-update-ok]');
await page.waitForTimeout(300);
check((await page.locator('[data-update-sheet]').count()) === 0, '点击“知道了”关闭更新提示');
// 模拟从 1.2.0 升级：重置已读版本并完整刷新，应自动弹出更新提示
await page.evaluate(() => { window.PP.state.update(s => { s.profile.lastSeenRelease = '1.2.0'; }, true); });
await page.goto(base + '/index.html#/home');
await page.reload();
await page.waitForTimeout(1100);
const autoSheet = page.locator('[data-update-sheet="1.3.0"]');
check((await autoSheet.count()) === 1 && (await autoSheet.innerText()).includes('B1'), '升级后首次进入主页自动显示更新提示');
const seenBefore = await page.evaluate(() => window.PP.state.get().profile.lastSeenRelease);
check(seenBefore === '1.2.0', '未关闭更新提示前不提前标记已读');
await page.click('[data-update-ok]');
await page.waitForTimeout(350);
const seenAfter = await page.evaluate(() => window.PP.state.get().profile.lastSeenRelease);
check(seenAfter === '1.3.0', '关闭更新提示后记录已读版本 1.3.0');
await page.reload();
await page.waitForTimeout(1000);
check((await page.locator('[data-update-sheet]').count()) === 0, '同一版本不再重复弹出更新提示');

/* ---------- 7. 地图 / 漫画 / 对话任务 ---------- */
console.log('\n[7] 城市地图、漫画与 NPC 任务');
await page.goto(base + '/index.html#/map');
await page.waitForTimeout(500);
check((await page.locator('[data-area]').count()) >= 9, '地图区域可点击（含列表）');
await shot(page, '17-map.png');
await page.goto(base + '/index.html#/comic/comic.bakery');
await page.waitForTimeout(400);
await shot(page, '18-comic.png');
check((await page.locator('[data-next-comic]').count()) === 1, '漫画分格阅读器可用');
// 布鲁诺任务
await page.goto(base + '/index.html#/dialogue/d.bruno_quiz');
await page.waitForTimeout(400);
let dguard = 0;
while (dguard++ < 30) {
  const state = await page.evaluate(() => {
    const dlgEl = document.querySelector('.stage');
    const text = dlgEl ? dlgEl.innerText : '';
    return { done: text.includes('任务完成'), hasChoices: document.querySelectorAll('[data-choice]').length, hasContinue: document.querySelectorAll('[data-continue]').length };
  });
  if (state.done) break;
  if (state.hasContinue) { await page.click('[data-continue]'); await page.waitForTimeout(150); continue; }
  if (state.hasChoices) {
    // 读取当前对话节点，选择第一个 ok 选项
    const idx = await page.evaluate(() => {
      const id = location.hash.split('/')[2];
      const d = window.PP_CONTENT.dialogues[id];
      const nodes = d.nodes;
      const curText = document.querySelector('.bubble .de') ? Array.from(document.querySelectorAll('.bubble')).pop().querySelector('.de').textContent : '';
      for (const key of Object.keys(nodes)) {
        const n = nodes[key];
        if (n.de === curText && n.choices) {
          const i = n.choices.findIndex(c => c.ok);
          return i >= 0 ? i : 0;
        }
      }
      return 0;
    });
    await clickAttr('[data-choice]', 'data-choice', String(idx));
    await page.waitForTimeout(200);
    continue;
  }
  await page.waitForTimeout(200);
}
const dlText = await page.locator('.stage').innerText();
check(dlText.includes('任务完成'), '布鲁诺发音任务可完成');
check((await page.evaluate(() => !!window.PP.state.get().game.quests['quest.bruno'])), '任务状态写入 game.quests');
await shot(page, '19-dialogue-done.png');

/* ---------- 8. 公寓与成就 ---------- */
console.log('\n[8] 公寓与成就');
await page.evaluate(() => window.PP.state.update(s => { s.game.coins += 300; }, true));
await page.goto(base + '/index.html#/apartment');
await page.waitForTimeout(400);
await page.click('[data-buy="item.plant"]');
await page.waitForTimeout(300);
const placed = await page.evaluate(() => window.PP.state.get().game.placed);
check(placed.plant === 'item.plant', '购买并摆放家具');
await shot(page, '20-apartment.png');
await page.goto(base + '/index.html#/achievements');
await page.waitForTimeout(400);
await shot(page, '21-achievements.png');
const achCount = await page.evaluate(() => Object.keys(window.PP.state.get().game.achievements).length);
check(achCount >= 2, '成就已解锁 (' + achCount + ' 个)');

/* ---------- 9. 深色主题与设置 ---------- */
console.log('\n[9] 设置与深色主题');
await page.goto(base + '/index.html#/settings');
await page.waitForTimeout(300);
await page.click('[data-theme="dark"]');
await page.waitForTimeout(300);
check((await page.evaluate(() => document.documentElement.getAttribute('data-theme'))) === 'dark', '深色主题生效');
await shot(page, '22-settings-dark.png');
await page.goto(base + '/index.html#/home');
await page.waitForTimeout(400);
await shot(page, '23-home-dark.png');
await page.evaluate(() => window.PP.state.update(s => { s.profile.theme = 'light'; }, true));

/* ---------- 汇总 ---------- */
console.log('\n=== E2E 汇总 ===');
console.log(`通过 ${passed} 项，失败 ${failed} 项`);
console.log('控制台错误: ' + (errors.length ? errors.join('\n') : '无'));
const report = {
  at: new Date().toISOString(),
  base, browser: 'Edge headless (Chromium)',
  passed, failed, errors, checks: log,
  finalState: await page.evaluate(() => {
    const s = window.PP.state.get();
    return { xp: s.game.xp, coins: s.game.coins, cards: Object.keys(s.cards).length, logs: s.logs.length, lessonsDone: Object.keys(s.progress.lessons).filter(id => s.progress.lessons[id].status === 'done').length, quests: Object.keys(s.game.quests), exams: s.exams.length };
  })
};
fs.writeFileSync(path.join(root, 'docs', 'e2e-report.json'), JSON.stringify(report, null, 2));
await browser.close();
process.exit(failed ? 1 : (errors.length ? 2 : 0));
