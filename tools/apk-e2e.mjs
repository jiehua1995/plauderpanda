#!/usr/bin/env node
/* 在 Android 模拟器上对 Debug APK 的真实 WebView 做端到端验证（通过 WebView DevTools 的原始 CDP WebSocket）
 * 覆盖：原生桥、TTS、引导、完整一课、原生 saveState、FSRS 复习、强杀重启持久化、地图渲染、权限检查
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const adb = path.join(root, '.toolchain', 'android-sdk', 'platform-tools', 'adb.exe');
const pkg = 'org.pocketuniverse.plauderpanda.debug';
const component = pkg + '/org.pocketuniverse.plauderpanda.MainActivity';
const apk = path.join(root, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
const shots = path.join(root, 'docs', 'screenshots');
fs.mkdirSync(shots, { recursive: true });

function adbRun(args) { return execFileSync(adb, args, { encoding: 'utf8' }).trim(); }
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const log = [];
let passed = 0, failed = 0;
function check(cond, msg) {
  if (cond) { passed++; console.log('  ✔ ' + msg); log.push('PASS ' + msg); }
  else { failed++; console.log('  ✖ ' + msg); log.push('FAIL ' + msg); }
}

function forwardDevtools() {
  const pid = adbRun(['shell', 'pidof', pkg]);
  try { adbRun(['forward', '--remove', 'tcp:9333']); } catch (e) {}
  adbRun(['forward', 'tcp:9333', 'localabstract:webview_devtools_remote_' + pid]);
  return pid;
}

async function getPageSocket() {
  for (let i = 0; i < 20; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9333/json/list');
      const list = await res.json();
      const target = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl) || list.find(t => t.webSocketDebuggerUrl);
      if (target) return target.webSocketDebuggerUrl;
    } catch (e) {}
    await sleep(500);
  }
  throw new Error('无法获取 WebView DevTools 目标');
}

class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); this.events = []; }
  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = (e) => reject(new Error('ws error')); });
    const c = new CDP(ws);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && c.pending.has(msg.id)) { const { resolve, reject } = c.pending.get(msg.id); c.pending.delete(msg.id); if (msg.error) reject(new Error(JSON.stringify(msg.error))); else resolve(msg.result); }
      else c.events.push(msg);
    };
    return c;
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => { if (this.pending.has(id)) { this.pending.delete(id); reject(new Error('CDP timeout: ' + method)); } }, 120000);
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('页面脚本异常: ' + JSON.stringify(r.exceptionDetails).slice(0, 500));
    return r.result ? r.result.value : undefined;
  }
  async screenshot(file) {
    const r = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
  }
  close() { try { this.ws.close(); } catch (e) {} }
}

console.log('[APK] 安装 debug 变体并启动');
adbRun(['install', '-r', apk]);
try { adbRun(['shell', 'pm', 'clear', pkg]); } catch (e) {}
try { adbRun(['shell', 'pm', 'grant', pkg, 'android.permission.RECORD_AUDIO']); } catch (e) {}
adbRun(['logcat', '-c']);
adbRun(['shell', 'am', 'start', '-n', component]);
await sleep(4500);
forwardDevtools();
await sleep(800);

let cdp = await CDP.connect(await getPageSocket());
await sleep(600);

let env = null;
for (let i = 0; i < 20; i++) {
  env = await cdp.eval(`(() => {
    const hasBridge = typeof window.PlauderpandaNative !== 'undefined';
    let info = null, tts = null;
    try { info = JSON.parse(PlauderpandaNative.appInfo()); } catch (e) { info = { error: String(e) }; }
    try { tts = JSON.parse(PlauderpandaNative.ttsStatus()); } catch (e) { tts = { error: String(e) }; }
    return { hasBridge, info, tts, hash: location.hash, ua: navigator.userAgent };
  })()`);
  if (env.hash === '#/onboarding' || env.hash === '#/home') break;
  await sleep(500);
}
console.log('  设备信息:', JSON.stringify(env.info), '| TTS:', JSON.stringify(env.tts));
check(env.hasBridge, '原生 JavaScript 桥 PlauderpandaNative 可用');
check(env.ua.includes('Android'), '连接到真实 Android WebView（' + (env.ua.match(/Android [0-9.]+/) || ['Android'])[0] + '）');
check(env.hash === '#/onboarding', '首次启动进入引导页');
await cdp.screenshot(path.join(shots, 'apk-08-webview-onboarding.png'));
const ttsStatus = await cdp.eval(`(async () => {
  for (let i = 0; i < 30; i++) { const st = PP.audio.status(); if (st.bundledReady || st.bundledError) break; await new Promise(r => setTimeout(r, 400)); }
  const ok = PP.audio.speak('Guten Tag! Ich heiße Bao.');
  return { ok, status: JSON.parse(JSON.stringify(PP.audio.status())) };
})()`);
check(ttsStatus.status.bundledReady === true && ttsStatus.status.bundledError === null && String(ttsStatus.status.engine || '').includes('内置离线语音'),
  '随 APK 内置的离线德语语音在 Android WebView 加载成功（不依赖手机语音包，引擎 ' + (ttsStatus.status.engine || '?') + '）');
check(ttsStatus.ok === true, '内置离线语音可直接朗读德语句子');
const hapticStatus = await cdp.eval(`(() => {
  const b = window.PlauderpandaNative;
  const has = !!(b && typeof b.haptic === 'function');
  let ret = null, err = null;
  try { ret = b.haptic('light'); } catch (e) { err = String(e); }
  let page = null;
  try { page = PP.audio.haptic('tap'); } catch (e) { page = 'err:' + e; }
  return { has, ret, err, page };
})()`);
check(hapticStatus.has && hapticStatus.err === null && typeof hapticStatus.ret === 'boolean' && hapticStatus.page === true,
  '原生马达触感桥 haptic(kind) 可调用（勿扰/静音时自动静默，返回 ' + hapticStatus.ret + '）');

/* 引导 + 完整一课 + 复习（全部在 WebView 页面内真实点击 DOM） */
const flow = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const $ = (sel) => document.querySelector(sel);
  const clickAttr = (selector, attr, value) => { const el = Array.from(document.querySelectorAll(selector)).find(e => e.getAttribute(attr) === value); if (!el) throw new Error('missing ' + selector + '=' + value); el.click(); };
  // 引导
  $('[data-next]').click(); await sleep(200);
  $('[data-level="zero"]').click(); await sleep(120); $('[data-next]').click(); await sleep(250);
  $('[data-min="10"]').click(); await sleep(120); $('[data-next]').click(); await sleep(250);
  $('[data-next]').click(); await sleep(250);
  $('[data-finish]').click(); await sleep(700);
  const afterOnboard = location.hash;
  // 课程 L0.01
  location.hash = '#/lesson/L0.01'; await sleep(700);
  $('[data-start]').click(); await sleep(200);
  let guard = 0, wordAssessedOnce = false, sawWordGuess = false, sawWordPic = false, sawWordReveal = false, sawReinforce = false, sawMorph = false, sawRoundup = false, sawAssoc = false;
  while (guard++ < 300) {
    const s = window.PP._lessonSession();
    if (!s) throw new Error('lesson session lost');
    const step = s.steps[s.index];
    if (step.kind === 'done') break;
    if (step.kind === 'word') {
      const st = step.state || {};
      const w = window.PP_CONTENT.lexicon[step.wordId];
      if (!st.phase) {
        const picBtns = Array.from(document.querySelectorAll('[data-word-pic]'));
        if (picBtns.length === 4) {
          sawWordGuess = true;
          sawWordPic = true;
          const picOpt = picBtns.find(b => b.getAttribute('data-word-pic') === step.wordId);
          if (!picOpt) throw new Error('word picture option missing: ' + w.id);
          picOpt.click(); await sleep(120); continue;
        }
        if (document.querySelectorAll('[data-word-option]').length === 4) sawWordGuess = true;
        const opt = Array.from(document.querySelectorAll('[data-word-option]')).find(b => b.getAttribute('data-word-option') === w.zh);
        if (!opt) throw new Error('word guess option missing: ' + w.id);
        opt.click(); await sleep(120); continue;
      }
      if (!st.assess) {
        if (document.querySelectorAll('[data-assess]').length === 3 && document.querySelector('.scene-de .hl')) sawWordReveal = true;
        if (document.querySelectorAll('.assoc-box').length >= 2 && document.querySelector('.assoc-box').innerText.includes('常见搭配')) sawAssoc = true;
        if (document.querySelector('.morph-row')) sawMorph = true;
        const btn = document.querySelector('[data-assess="' + (wordAssessedOnce ? 'known' : 'unknown') + '"]');
        if (!btn) throw new Error('assess button missing: ' + w.id);
        btn.click(); await sleep(160); wordAssessedOnce = true; continue;
      }
      const nb = $('[data-next]');
      if (!nb) throw new Error('word continue missing: ' + w.id);
      nb.click(); await sleep(70); continue;
    }
    if (step.kind !== 'exercise') { $('[data-next]').click(); await sleep(70); continue; }
    if (step.state && step.state.recorded && !step.state.retrying) { $('[data-next]').click(); await sleep(70); continue; }
    const ex = step.ex;
    if (ex.reinforceFor) sawReinforce = true;
    if (ex.roundupFor && document.querySelector('[data-roundup-ex]')) sawRoundup = true;
    if (['choice','listen','article','cloze','picture'].includes(ex.type)) {
      clickAttr('[data-option]', 'data-option', String(ex.answer));
    } else if (ex.type === 'spell' || ex.type === 'translate') {
      const input = $('[data-input]'); input.value = (ex.accepted && ex.accepted[0]) || ex.answer; input.dispatchEvent(new Event('input', { bubbles: true })); await sleep(30);
      $('[data-submit]').click();
    } else if (ex.type === 'order') {
      const used = {}; const seq = [];
      ex.words.forEach(tok => { for (let i = 0; i < ex.scrambled.length; i++) { if (!used[i] && ex.scrambled[i] === tok) { used[i] = true; seq.push(i); break; } } });
      for (const i of seq) { clickAttr('[data-place]', 'data-place', String(i)); await sleep(20); }
      $('[data-submit]').click();
    } else if (ex.type === 'speak') { $('[data-submit]').click(); }
    else if (ex.type === 'match') { const pairs = ex.pairs || []; for (let i = 0; i < pairs.length; i++) { clickAttr('[data-left]', 'data-left', String(i)); clickAttr('[data-right]', 'data-right', String(i)); } }
    await sleep(230);
  }
  const doneText = document.querySelector('.stage').innerText;
  await sleep(800);
  const rawNative = window.PlauderpandaNative.loadState();
  const before = window.PP.state.get();
  // 复习
  Object.values(before.cards).forEach(c => { c.due = Date.now() - 1000; });
  window.PP.state.save(true);
  location.hash = '#/review'; await sleep(800);
  document.querySelector('[data-start-review]').click(); await sleep(500);
  let rated = 0, rguard = 0;
  while (rguard++ < 120) {
    const rq = window.PP._reviewState();
    if (!rq) throw new Error('review state lost');
    if (rq.summary) break;
    if (rq.feedback) { document.querySelector('[data-rate="3"]').click(); rated++; await sleep(200); continue; }
    const ex = rq.ex;
    if (['choice','listen','article','cloze','picture'].includes(ex.type)) clickAttr('[data-option]', 'data-option', String(ex.answer));
    else if (ex.type === 'spell' || ex.type === 'translate') { const input = $('[data-input]'); input.value = (ex.accepted && ex.accepted[0]) || ex.answer; input.dispatchEvent(new Event('input', { bubbles: true })); await sleep(30); $('[data-submit]').click(); }
    else if (ex.type === 'order') {
      const used = {}; const seq = [];
      ex.words.forEach(tok => { for (let i = 0; i < ex.scrambled.length; i++) { if (!used[i] && ex.scrambled[i] === tok) { used[i] = true; seq.push(i); break; } } });
      for (const i of seq) { clickAttr('[data-place]', 'data-place', String(i)); await sleep(20); }
      $('[data-submit]').click();
    } else if (ex.type === 'speak') $('[data-submit]').click();
    else if (ex.type === 'match') { const pairs = ex.pairs || []; for (let i = 0; i < pairs.length; i++) { clickAttr('[data-left]', 'data-left', String(i)); clickAttr('[data-right]', 'data-right', String(i)); } }
    await sleep(220);
  }
  await sleep(900);
  const summaryText = document.querySelector('.stage').innerText;
  await sleep(400);
  const fin = window.PP.state.get();
  const beforeKill = { done: Object.keys(fin.progress.lessons).filter(id => fin.progress.lessons[id].status === 'done').length, logs: fin.logs.length, xp: fin.game.xp, cards: Object.keys(fin.cards).length };
  const rawNative2 = window.PlauderpandaNative.loadState();
  return { afterOnboard, guard, doneText, rawLen: rawNative2 ? rawNative2.length : 0, rawHasLesson: rawNative2 ? rawNative2.includes('L0.01') : false, beforeKill, rated, summaryText, sawWordGuess, sawWordPic, sawWordReveal, sawReinforce, sawMorph, sawRoundup, sawAssoc };
})()`);

check(flow.afterOnboard === '#/home', '在 WebView 中完成引导进入主页');
check(flow.sawWordGuess && flow.sawWordReveal && flow.sawReinforce, 'Android WebView 中词卡看词选图/猜词义、情景用法高亮与自评可用（“不认识”会插入语境加练）');
check(flow.sawWordPic && flow.sawMorph, 'Android WebView 中看图猜词与动词变位展示可用');
check(flow.doneText.includes('课程完成'), '在 Android WebView 中完成 L0.01 全部步骤（' + flow.guard + ' 步）');
check(flow.sawRoundup && flow.doneText.includes('课末斩词'), 'Android WebView 中课末车轮战与斩词结算可用');
check(flow.sawAssoc, 'Android WebView 中词卡展示常见搭配与词族联想');
check(flow.rawLen > 500 && flow.rawHasLesson, '原生层 saveState 原子写入状态文件（' + flow.rawLen + ' 字符，含 L0.01）');
check(flow.rated > 0 && flow.summaryText.includes('复习完成'), '在 Android WebView 中完成 FSRS 复习并评分（' + flow.rated + ' 张）');
await cdp.screenshot(path.join(shots, 'apk-09-review-summary.png'));
console.log('  强杀前状态:', JSON.stringify(flow.beforeKill));
cdp.close();

/* 强杀并重启，验证持久化 */
console.log('[APK] 强制停止并重新启动，验证进度持久化');
adbRun(['shell', 'am', 'force-stop', pkg]);
await sleep(1200);
adbRun(['shell', 'am', 'start', '-n', component]);
await sleep(4500);
forwardDevtools();
await sleep(800);
cdp = await CDP.connect(await getPageSocket());
await sleep(800);
let afterKill = null;
for (let i = 0; i < 24; i++) {
  try {
    afterKill = await cdp.eval(`(() => { const s = PP.state.get(); return { hash: location.hash, onboarded: s.profile.onboarded, done: Object.keys(s.progress.lessons).filter(id => s.progress.lessons[id].status === 'done').length, logs: s.logs.length, xp: s.game.xp, cards: Object.keys(s.cards).length, loadError: s.flags.loadError || null, nativeLen: (PlauderpandaNative.loadState() || '').length }; })()`);
    if (afterKill && afterKill.hash) break;
  } catch (e) { /* 冷启动 WebView 尚未就绪，稍后重试 */ }
  await sleep(500);
}
console.log('  重启后状态:', JSON.stringify(afterKill));
check(afterKill.onboarded === true && afterKill.hash === '#/home', '强杀重启后仍处于已引导主页');
check(afterKill.done === flow.beforeKill.done && afterKill.done >= 1, '强杀重启后课程完成状态保留');
check(afterKill.logs === flow.beforeKill.logs && afterKill.logs > 0, '强杀重启后复习日志保留 (' + afterKill.logs + ')');
check(afterKill.xp === flow.beforeKill.xp && afterKill.xp > 0, '强杀重启后 XP 保留 (' + afterKill.xp + ')');
check(!afterKill.loadError, '重启读取状态无错误');
await cdp.screenshot(path.join(shots, 'apk-10-home-after-relaunch.png'));

const mapCount = await cdp.eval(`(async () => { location.hash = '#/map'; await new Promise(r => setTimeout(r, 900)); const n = document.querySelectorAll('[data-area]').length; const img = document.querySelector('.map-wrap img'); return { n, mapLoaded: img ? (img.complete && img.naturalWidth > 0) : false }; })()`);
check(mapCount.n >= 9 && mapCount.mapLoaded, 'Android WebView 中地图插画加载且区域列表可点击（' + mapCount.n + ' 个）');
await cdp.screenshot(path.join(shots, 'apk-11-map.png'));

const vocabCount = await cdp.eval(`(async () => { location.hash = '#/vocab'; await new Promise(r => setTimeout(r, 900)); return { decks: document.querySelectorAll('[data-start-deck]').length, title: (document.querySelector('.topbar h1') || {}).textContent || '' }; })()`);
check(vocabCount.decks === 12 && vocabCount.title === '词汇专项', 'Android WebView 中词汇专项页正常渲染（' + vocabCount.decks + ' 个主题词库）');
await cdp.screenshot(path.join(shots, 'apk-12-vocab.png'));

const mistakesInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  PP.state.recordMistake('n.apfel', 'recognition', { type: 'choice', source: 'lesson' });
  location.hash = '#/mistakes'; await sleep(900);
  const out = {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    rows: document.querySelectorAll('.mistake-row').length,
    hasWeak: document.body.innerText.includes('薄弱点专项'),
    hasBtn: !!document.querySelector('[data-practice-all]')
  };
  PP.state.resolveMistake('n.apfel::recognition');
  return out;
})()`);
check(mistakesInfo.rows >= 1 && mistakesInfo.title === '错题本' && mistakesInfo.hasWeak && mistakesInfo.hasBtn,
  'Android WebView 中错题本与薄弱点专项正常渲染（' + mistakesInfo.rows + ' 道错题）');
await cdp.screenshot(path.join(shots, 'apk-13-mistakes.png'));

const pronInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/pron'; await sleep(900);
  const img = document.querySelector('.pron-diagram img');
  const st = PP._pronState ? PP._pronState() : null;
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    groups: document.querySelectorAll('[data-pron-group]').length,
    imgOk: img ? (img.complete && img.naturalWidth > 0) : false,
    hasStart: !!document.querySelector('[data-rec-start]'),
    supported: st ? st.rec.supported : false,
    granted: st ? st.rec.granted : null
  };
})()`);
check(pronInfo.title === '发音教室' && pronInfo.groups === 6 && pronInfo.imgOk && pronInfo.hasStart && pronInfo.supported && pronInfo.granted === true,
  'Android WebView 中发音教室渲染，嘴形图加载且麦克风权限就绪（6 组）');
await cdp.screenshot(path.join(shots, 'apk-14-pron.png'));

const recResult = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const start = document.querySelector('[data-rec-start]');
  if (!start) return { ok: false, step: 'no-start' };
  start.click(); await sleep(1200);
  const mid = PP._pronState().rec;
  const stop = document.querySelector('[data-rec-stop]');
  if (stop) { stop.click(); await sleep(700); }
  const after = PP._pronState().rec;
  const play = document.querySelector('[data-rec-play]');
  let played = false;
  if (play) { play.click(); played = PP._pronState().rec.playing; await sleep(200); }
  const b = window.PlauderpandaNative;
  let info = null;
  try { info = JSON.parse(b.recordingInfo()); } catch (e) {}
  if (b && b.stopPlayback) { try { b.stopPlayback(); } catch (e) {} }
  return { ok: true, midRecording: !!mid.recording, afterHas: after.has, played, info };
})()`);
check(recResult.ok && recResult.midRecording && recResult.afterHas && recResult.played && recResult.info && recResult.info.exists && recResult.info.size > 0,
  '原生本地录音与回放可用（' + (recResult.info ? recResult.info.size : 0) + ' 字节）');

const statsInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/stats'; await sleep(800);
  const text = document.body.innerText;
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    heat: document.querySelectorAll('[data-heatmap] .heat-cell').length,
    forecast: document.querySelectorAll('[data-forecast] .fc-col').length,
    skills: document.querySelectorAll('.skill-row').length,
    summary: text.includes('累计学习时长') && text.includes('首答正确率'),
    mistakes: text.includes('薄弱点与错题'),
    weekly: !!document.querySelector('[data-weekly-report]'),
    plan: !!document.querySelector('[data-exam-plan]') && !!document.querySelector('[data-exam-date]'),
    weeklyText: text.includes('本周学习周报'),
    planText: text.includes('考试日期计划')
  };
})()`);
check(statsInfo.title === '学习统计' && statsInfo.heat === 84 && statsInfo.forecast === 7 && statsInfo.skills === 5 && statsInfo.summary && statsInfo.mistakes,
  'Android WebView 中学习统计渲染：12 周热力图、7 天到期预测与 5 个技能方向');
check(statsInfo.weekly && statsInfo.plan && statsInfo.weeklyText && statsInfo.planText,
  'Android WebView 中学习统计含本周学习周报与考试日期计划');
await cdp.screenshot(path.join(shots, 'apk-15-stats.png'));

const reviewInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/review-status'; await sleep(800);
  const text = document.body.innerText;
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    total: (document.querySelector('[data-review-total] b') || {}).textContent,
    auto: (document.querySelector('[data-review-auto] b') || {}).textContent,
    reviewed: (document.querySelector('[data-review-reviewed] b') || {}).textContent,
    kinds: document.querySelectorAll('[data-review-kind]').length,
    sources: document.querySelectorAll('[data-review-kind] [data-review-source]').length,
    note: text.includes('已通过自动校验') && text.includes('官方公开门户') && text.includes('数据来源与校验原则')
  };
})()`);
check(reviewInfo.title === '内容来源与校验' && reviewInfo.total === '1468' && reviewInfo.auto === '1468' && reviewInfo.reviewed === '0' && reviewInfo.kinds === 9 && reviewInfo.sources === 9 && reviewInfo.note,
  'Android WebView 中内容来源与校验页正常渲染（1468 条 / 已自动校验 1468 / 9 类来源依据）');
await cdp.screenshot(path.join(shots, 'apk-16-review-status.png'));

const a2Info = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/learn'; await sleep(1200);
  const tab = Array.from(document.querySelectorAll('[data-level]')).find(b => b.getAttribute('data-level') === 'A2');
  if (tab) tab.click(); await sleep(700);
  const text = document.body.innerText;
  return {
    cards: document.querySelectorAll('.unit-card').length,
    rows: document.querySelectorAll('.lesson-row').length,
    hasTitle: text.includes('职场与求职进阶') && text.includes('城市生活与绿色日常') && text.includes('招聘广告')
  };
})()`);
check(a2Info.cards === 2 && a2Info.rows === 20 && a2Info.hasTitle, 'Android WebView 中 A2 目录显示 2 个单元 20 课');
await cdp.screenshot(path.join(shots, 'apk-19-catalog-a2.png'));

const b1Info = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const tab = Array.from(document.querySelectorAll('[data-level]')).find(b => b.getAttribute('data-level') === 'B1');
  if (tab) tab.click(); await sleep(700);
  const text = document.body.innerText;
  return {
    cards: document.querySelectorAll('.unit-card').length,
    rows: document.querySelectorAll('.lesson-row').length,
    locked: document.querySelectorAll('.lesson-row.locked').length,
    hasTitle: text.includes('表达经历') && text.includes('表达观点') && text.includes('B1 共 2 个单元 20 课')
  };
})()`);
check(b1Info.cards === 2 && b1Info.rows === 20 && b1Info.locked === 20 && b1Info.hasTitle,
  'Android WebView 中 B1 目录显示 2 个单元 20 课（未完成 A2 时锁定）');
await cdp.screenshot(path.join(shots, 'apk-22-catalog-b1.png'));

const examCInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/exam'; await sleep(700);
  const listText = document.body.innerText;
  const cards = document.querySelectorAll('a[href^="#/exam/exam."]').length;
  location.hash = '#/exam/exam.a1.c'; await sleep(800);
  const ta = document.querySelector('[data-text="schreiben:0"]');
  let hints = '';
  if (ta) {
    ta.value = 'Hallo Felix , ich habe ein apfel';
    ta.dispatchEvent(new Event('input', { bubbles: true })); await sleep(200);
    hints = (document.querySelector('[data-write-hints="schreiben:0"]') || {}).innerText || '';
  }
  return {
    cards: cards,
    hasC: listText.includes('A1 模拟卷 C'),
    hasB1: listText.includes('B1 模拟卷 A'),
    title: (document.querySelector('.lesson-top b') || {}).textContent || '',
    writes: document.querySelectorAll('[data-text^="schreiben:"]').length,
    hintsOk: hints.includes('名词首字母要大写') && hints.includes('Apfel') && hints.includes('标点符号前面不要留空格')
  };
})()`);
check(examCInfo.cards === 4 && examCInfo.hasC && examCInfo.hasB1 && examCInfo.title === 'A1 模拟卷 C' && examCInfo.writes === 2 && examCInfo.hintsOk,
  'Android WebView 中考试中心 4 套模拟卷（含 A1 模拟卷 C、B1 模拟卷 A）与写作规则提示可用');
await cdp.screenshot(path.join(shots, 'apk-17-exam-c.png'));

const featureInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/home'; await sleep(900);
  const fc = document.getElementById('fluid-cloud');
  const fluid = { show: !!(fc && fc.classList.contains('show')), title: fc ? (fc.getAttribute('data-fluid-title') || '') : '', text: fc ? fc.innerText : '' };
  const btn = document.querySelector('.btn');
  const sheen = btn ? getComputedStyle(btn, '::before').content : 'none';
  // 精听练习
  location.hash = '#/listen'; await sleep(900);
  const listen = {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    opts: document.querySelectorAll('[data-listen-opt]').length,
    plays: document.querySelectorAll('[data-play]').length
  };
  // 语法随堂小测
  location.hash = '#/tools/grammar'; await sleep(900);
  const item = document.querySelector('[data-grammar="g.artikel"]');
  if (item) item.click(); await sleep(500);
  const drillStart = document.querySelector('[data-drill-start="g.artikel"]');
  if (drillStart) drillStart.click(); await sleep(500);
  const drill = {
    hasStart: !!drillStart,
    opts: document.querySelectorAll('[data-drill-opt="g.artikel"]').length
  };
  // 每日挑战
  location.hash = '#/lesson/CUSTOM.daily'; await sleep(900);
  const dailyText = document.querySelector('.page').innerText;
  const daily = { title: dailyText.includes('每日挑战'), five: dailyText.includes('5 道') };
  // 写作草稿自动保存
  location.hash = '#/exam/exam.a1.c'; await sleep(900);
  const ta = document.querySelector('[data-text="schreiben:0"]');
  if (ta) { ta.value = 'Hallo Felix, ich habe einen Apfel.'; ta.dispatchEvent(new Event('input', { bubbles: true })); await sleep(300); }
  const drafts = PP.state.get().drafts || {};
  const saved = drafts['exam.a1.c'] && drafts['exam.a1.c']['schreiben:0'];
  const savedHint = ((document.querySelector('[data-draft-saved]') || {}).innerText || '');
  return { fluid, sheen, listen, drill, daily, draftSaved: !!saved, savedHint };
})()`);
check(featureInfo.fluid.show && featureInfo.fluid.text.length > 0, 'Android WebView 中显示应用内流体云胶囊：' + featureInfo.fluid.title);
check(featureInfo.sheen && featureInfo.sheen !== 'none', 'Android WebView 中按钮液态高光层生效');
check(featureInfo.listen.title === '精听练习' && featureInfo.listen.opts >= 2 && featureInfo.listen.plays >= 2,
  'Android WebView 中精听练习页可用（盲听 + 语境填空）');
check(featureInfo.drill.hasStart && featureInfo.drill.opts >= 2, 'Android WebView 中语法随堂小测可开始作答');
check(featureInfo.daily.title && featureInfo.daily.five, 'Android WebView 中每日挑战（5 道混合题）可打开');
check(featureInfo.draftSaved && featureInfo.savedHint.includes('已自动保存'), 'Android WebView 中写作草稿自动保存到本机');
await cdp.screenshot(path.join(shots, 'apk-21-features.png'));

const updateInfo = await cdp.eval(`(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  location.hash = '#/updates'; await sleep(800);
  const pageText = document.body.innerText;
  const cards = document.querySelectorAll('[data-release]').length;
  const hasShow = !!document.querySelector('[data-show-current]');
  PP.state.update(s => { s.profile.lastSeenRelease = '1.2.0'; }, true);
  PP.updates.showPending(); await sleep(600);
  const sheet = document.querySelector('[data-update-sheet="1.3.0"]');
  const sheetText = sheet ? sheet.innerText : '';
  const ok = document.querySelector('[data-update-ok]');
  if (ok) ok.click(); await sleep(300);
  return {
    title: (document.querySelector('.topbar h1') || {}).textContent || '',
    cards: cards,
    hasShow: hasShow,
    hasText: pageText.includes('1.3.0') && pageText.includes('B1'),
    sheetOk: !!sheet && sheetText.includes('B1') && sheetText.includes('知道了'),
    closed: !document.querySelector('[data-update-sheet]'),
    seen: PP.state.get().profile.lastSeenRelease
  };
})()`);
check(updateInfo.title === '更新记录' && updateInfo.cards >= 10 && updateInfo.hasShow && updateInfo.hasText && updateInfo.sheetOk && updateInfo.closed && updateInfo.seen === '1.3.0',
  'Android WebView 中更新记录页与升级后更新提示可用（' + updateInfo.cards + ' 个版本，关闭后记录已读 1.3.0）');
await cdp.screenshot(path.join(shots, 'apk-18-updates.png'));

const perms = adbRun(['shell', 'dumpsys', 'package', pkg]).split('\n').filter(l => l.includes('android.permission'));
const permNames = Array.from(new Set(perms.map(p => (p.match(/android\.permission\.[A-Z_]+/) || [''])[0]).filter(Boolean)));
check(!permNames.includes('android.permission.INTERNET') && permNames.length === 2 &&
  permNames.includes('android.permission.VIBRATE') && permNames.includes('android.permission.RECORD_AUDIO'),
  '权限仅 VIBRATE 与 RECORD_AUDIO，无 INTERNET（' + permNames.join('; ') + '）');
const topActivity = adbRun(['shell', 'dumpsys', 'activity', 'activities']).split('\n').find(l => l.includes('topResumedActivity')) || '';
check(topActivity.includes(pkg), '应用处于前台运行: ' + topActivity.trim().slice(0, 80));
cdp.close();

console.log(`\n=== APK E2E 汇总：通过 ${passed}，失败 ${failed} ===`);
fs.writeFileSync(path.join(root, 'docs', 'apk-e2e-report.json'), JSON.stringify({ at: new Date().toISOString(), device: env.info, tts: env.tts, ua: env.ua, passed, failed, log, flow: { guard: flow.guard, rated: flow.rated, beforeKill: flow.beforeKill }, afterKill }, null, 2));
process.exit(failed ? 1 : 0);
