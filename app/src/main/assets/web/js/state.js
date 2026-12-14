/* 本地状态、持久化与备份 */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;

  var STORAGE_KEY = 'plauderpanda.state.v1';
  var SCHEMA_VERSION = 1;
  var CONTENT_VERSION = (window.PP_CONTENT && window.PP_CONTENT.version) || '1.7.0';
  var native = null;

  function bridge() {
    if (native) return native;
    native = (typeof window.PlauderpandaNative !== 'undefined') ? window.PlauderpandaNative : null;
    return native;
  }

  PP.nativeAvailable = function () { return !!bridge(); };

  function defaults() {
    return {
      schema: SCHEMA_VERSION,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      contentVersion: CONTENT_VERSION,
      algorithmVersion: PP.FSRS.ALGORITHM_VERSION,
      profile: {
        name: 'Bao',
        startLevel: 'zero',
        dailyMinutes: 10,
        dailyNewWords: 10,
        onboarded: false,
        theme: 'auto',
        fontScale: 1,
        sound: true,
        haptics: true,
        reduceMotion: false,
        showChinese: true,
        desiredRetention: 0.90,
        speechRate: 0.9,
        lastSeenRelease: null,
        examDate: null
      },
      progress: {
        lessons: {},
        units: {},
        exams: {},
        dialogues: {}
      },
      cards: {},
      logs: [],
      stats: {
        days: {},
        totals: { seconds: 0, answers: 0, correct: 0, lessons: 0, reviews: 0, xp: 0 }
      },
      game: {
        xp: 0,
        coins: 0,
        level: 1,
        inventory: [],
        equipped: {},
        placed: {},
        achievements: {},
        quests: {},
        areas: { home: true },
        streak: { count: 0, best: 0, lastDay: null },
        rewards: {},
        roomStyle: 'default'
      },
      exams: [],
      drafts: {},
      favorites: [],
      mistakes: {},
      flags: {},
      tts: { ready: null, german: null, checkedAt: 0 }
    };
  }

  var state = null;
  var dirty = false;
  var saveTimer = null;
  var listeners = [];

  function deepMergeDefaults(obj, def) {
    if (obj === null || obj === undefined) return def;
    if (def === null || def === undefined || typeof def !== 'object') return obj;
    if (Array.isArray(def)) return Array.isArray(obj) ? obj : def;
    if (typeof def === 'object') {
      var out = Array.isArray(obj) ? [] : {};
      var keys = {};
      for (var k in def) keys[k] = true;
      for (var k2 in obj) keys[k2] = true;
      for (var key in keys) {
        if (def[key] !== undefined) out[key] = deepMergeDefaults(obj[key], def[key]);
        else out[key] = obj[key];
      }
      return out;
    }
    return obj;
  }

  function migrate(loaded) {
    if (!loaded || typeof loaded !== 'object') return defaults();
    if (!loaded.schema) loaded.schema = 1;
    // 未来 schema 升级在此按版本顺序迁移；目前只有 schema 1。
    if (loaded.schema > SCHEMA_VERSION) {
      // 拒绝读取更高版本的数据，避免旧应用破坏新数据
      throw new Error('备份来自更高版本的应用，请先升级应用');
    }
    var merged = deepMergeDefaults(loaded, defaults());
    merged.schema = SCHEMA_VERSION;
    merged.contentVersion = CONTENT_VERSION;
    return merged;
  }

  function readRaw() {
    var b = bridge();
    if (b) {
      try {
        var raw = b.loadState();
        if (raw) return raw;
      } catch (e) { console.warn('native load failed', e); }
    }
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e2) { return null; }
  }

  function writeRaw(json) {
    var b = bridge();
    var ok = false;
    if (b) {
      try { ok = b.saveState(json); } catch (e) { console.warn('native save failed', e); }
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, json);
      ok = true;
    } catch (e2) {
      console.warn('localStorage save failed', e2);
    }
    return ok;
  }

  function load() {
    var raw = readRaw();
    if (!raw) { state = defaults(); return state; }
    try {
      state = migrate(JSON.parse(raw));
    } catch (e) {
      console.error('状态读取失败，使用新状态', e);
      state = defaults();
      state.flags.loadError = String(e && e.message ? e.message : e) + ' | ' + String((e && e.stack) || '').split('\n').slice(1, 3).join(' ');
    }
    return state;
  }

  function serialize() {
    state.updatedAt = Date.now();
    return JSON.stringify(state);
  }

  function persist() {
    if (!state) return false;
    try {
      return writeRaw(serialize());
    } catch (e) {
      console.error('保存失败', e);
      return false;
    }
  }

  var persistDebounced = U.debounce(function () { persist(); }, 260);

  var S = {};

  S.init = function () {
    load();
    return state;
  };

  S.get = function () {
    if (!state) load();
    return state;
  };

  S.save = function (immediate) {
    dirty = true;
    notify();
    if (immediate) {
      clearTimeout(saveTimer);
      return persist();
    }
    persistDebounced();
    return true;
  };

  S.flush = function () {
    if (dirty) {
      dirty = false;
      return persist();
    }
    return true;
  };

  S.update = function (fn, immediate) {
    if (!state) load();
    fn(state);
    S.save(immediate);
  };

  S.subscribe = function (fn) { listeners.push(fn); };
  function notify() { listeners.forEach(function (f) { try { f(state); } catch (e) { console.warn(e); } }); }

  S.resetAll = function () {
    state = defaults();
    persist();
    notify();
  };

  S.replaceState = function (next) {
    state = migrate(next);
    persist();
    notify();
  };

  S.defaults = defaults;

  /* ---------- 每日统计与连续学习 ---------- */
  S.today = function () {
    var key = U.dayKey();
    var s = S.get().stats.days;
    if (!s[key]) s[key] = { seconds: 0, answers: 0, correct: 0, lessons: 0, reviews: 0, xp: 0, coins: 0, newCards: 0 };
    return s[key];
  };

  S.addStudyTime = function (seconds) {
    if (seconds <= 0) return;
    var t = S.today();
    t.seconds += seconds;
    S.get().stats.totals.seconds += seconds;
    markStudyDay();
    S.save();
  };

  function markStudyDay() {
    var g = S.get().game;
    var today = U.dayKey();
    if (g.streak.lastDay === today) return;
    var yesterday = U.addDaysKey(today, -1);
    if (g.streak.lastDay === yesterday) g.streak.count += 1;
    else g.streak.count = 1;
    g.streak.lastDay = today;
    if (g.streak.count > g.streak.best) g.streak.best = g.streak.count;
  }

  S.recordAnswer = function (correct) {
    var t = S.today();
    t.answers += 1;
    S.get().stats.totals.answers += 1;
    if (correct) {
      t.correct += 1;
      S.get().stats.totals.correct += 1;
    }
    markStudyDay();
    S.save();
  };

  S.awardXp = function (xp, coins, reason) {
    var g = S.get().game;
    var t = S.today();
    g.xp += xp;
    g.coins += coins || 0;
    t.xp += xp;
    t.coins += coins || 0;
    S.get().stats.totals.xp += xp;
    g.level = 1 + Math.floor(Math.sqrt(g.xp / 120));
    S.save();
    PP.bus.emit('xp', { xp: xp, coins: coins || 0, reason: reason });
  };

  /* 一次性奖励（防刷）：同一 key 只发一次 */
  S.awardOnce = function (key, xp, coins, reason) {
    var g = S.get().game;
    if (g.rewards[key]) return false;
    g.rewards[key] = Date.now();
    S.awardXp(xp, coins, reason);
    return true;
  };

  /* ---------- 错题本 ---------- */
  S.recordMistake = function (wordId, dir, opts) {
    if (!wordId) return null;
    opts = opts || {};
    var s = S.get();
    if (!s.mistakes) s.mistakes = {};
    var d = dir || 'recognition';
    var key = opts.key || (wordId + '::' + d);
    var m = s.mistakes[key];
    if (!m) {
      m = s.mistakes[key] = {
        key: key, wordId: wordId, dir: d,
        wrong: 0, right: 0,
        firstAt: Date.now(), lastAt: Date.now(), resolvedAt: null,
        lastType: '', lastSource: '', lessonId: ''
      };
    }
    m.wordId = wordId;
    if (!opts.key) m.dir = d;
    m.wrong = (m.wrong || 0) + 1;
    m.lastAt = Date.now();
    m.resolvedAt = null;
    if (opts.type) m.lastType = opts.type;
    if (opts.source) m.lastSource = opts.source;
    if (opts.lessonId) m.lessonId = opts.lessonId;
    S.save();
    return m;
  };

  S.resolveMistake = function (key) {
    var s = S.get();
    var m = s.mistakes && s.mistakes[key];
    if (!m) return false;
    m.right = (m.right || 0) + 1;
    m.resolvedAt = Date.now();
    m.lastAt = Date.now();
    S.save();
    return true;
  };

  S.activeMistakes = function () {
    var s = S.get();
    var map = s.mistakes || {};
    var out = [];
    var lex = (window.PP_CONTENT && window.PP_CONTENT.lexicon) || {};
    Object.keys(map).forEach(function (k) {
      var m = map[k];
      if (!m || m.resolvedAt) return;
      if (!lex[m.wordId]) return;
      out.push(m);
    });
    out.sort(function (a, b) {
      return ((b.wrong || 0) - (a.wrong || 0)) || ((b.lastAt || 0) - (a.lastAt || 0));
    });
    return out;
  };

  S.mistakeSummary = function () {
    var map = S.get().mistakes || {};
    var lex = (window.PP_CONTENT && window.PP_CONTENT.lexicon) || {};
    var active = S.activeMistakes();
    var byDir = {}, byTopic = {}, resolvedCount = 0;
    active.forEach(function (m) {
      byDir[m.dir] = (byDir[m.dir] || 0) + 1;
      var w = lex[m.wordId];
      var t = (w && w.topic) || 'allgemein';
      byTopic[t] = (byTopic[t] || 0) + 1;
    });
    Object.keys(map).forEach(function (k) { if (map[k] && map[k].resolvedAt) resolvedCount += 1; });
    return { active: active, activeCount: active.length, resolvedCount: resolvedCount, total: Object.keys(map).length, byDir: byDir, byTopic: byTopic };
  };

  /* ---------- 备份 ---------- */
  S.exportBackup = function () {
    var json = serialize();
    var name = 'plauderpanda-backup-' + U.dayKey() + '.json';
    var b = bridge();
    if (b && b.exportBackup) {
      try { return b.exportBackup(json, name); } catch (e) { console.warn(e); }
    }
    // 桌面浏览器回退
    try {
      var blob = new Blob([json], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      return true;
    } catch (e2) {
      PP.ui.toast('导出失败：' + e2.message);
      return false;
    }
  };

  S.requestImport = function () {
    var b = bridge();
    if (b && b.importBackup) {
      try { return b.importBackup(); } catch (e) { console.warn(e); }
    }
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = function () {
      var file = input.files && input.files[0];
      if (!file) return;
      if (file.size > 24 * 1024 * 1024) { PP.ui.toast('文件过大'); return; }
      var reader = new FileReader();
      reader.onload = function () { PP.onBackupImported(reader.result); };
      reader.readAsText(file);
    };
    input.click();
    return true;
  };

  PP.state = S;
  PP.bus = PP.bus || (function () {
    var handlers = {};
    return {
      on: function (evt, fn) { (handlers[evt] = handlers[evt] || []).push(fn); },
      emit: function (evt, data) { (handlers[evt] || []).forEach(function (f) { try { f(data); } catch (e) { console.warn(e); } }); }
    };
  })();

  /* 原生回调 */
  PP.onBackupImported = function (okOrJson, maybeJson) {
    // 支持两种调用：原生先传 JSON 字符串；或布尔值后读 readImportedBackup
    var json = null;
    if (typeof okOrJson === 'string') json = okOrJson;
    else if (okOrJson === true) {
      var b = bridge();
      if (b && b.readImportedBackup) json = b.readImportedBackup();
    }
    if (!json) { if (okOrJson === false) PP.ui.toast('已取消导入'); return; }
    var parsed;
    try { parsed = JSON.parse(json); } catch (e) { PP.ui.toast('备份文件不是有效 JSON'); return; }
    if (!parsed || !parsed.profile || !parsed.progress || !parsed.cards) {
      PP.ui.toast('这不是熊猫话匣子的备份文件'); return;
    }
    PP.ui.confirm({
      title: '导入备份？',
      text: '导入会覆盖当前学习记录（包括 ' + (Object.keys(S.get().cards).length) + ' 张复习卡）。建议先导出当前进度。',
      okText: '覆盖并导入',
      danger: true
    }).then(function (yes) {
      if (!yes) return;
      try {
        S.replaceState(parsed);
        PP.ui.toast('备份已导入');
        setTimeout(function () { location.hash = '#/home'; location.reload(); }, 600);
      } catch (e) {
        PP.ui.toast('导入失败：' + e.message);
      }
    });
  };

  PP.onBackupExported = function (ok) {
    if (ok) PP.ui.toast('备份已保存到所选位置');
  };
})();
