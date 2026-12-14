/* 内容模型与创作辅助函数
 * 教材数据与引擎分离：本文件只负责注册内容，不包含任何界面逻辑。
 */
(function () {
  var C = window.PP_CONTENT = window.PP_CONTENT || {
    version: '1.7.0',
    lexicon: {},
    lessons: [],
    units: [],
    dialogues: {},
    npcs: {},
    grammarItems: [],
    grammarDrills: {},
    lifeItems: [],
    exams: [],
    achievements: [],
    comics: {},
    houses: [],
    items: [],
    sources: [],
    decks: [],
    pron: null,
    review: null,
    releases: [],
    releaseInfo: null,
    enrichErrors: []
  };

  function slug(s) {
    return String(s)
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  /* 搭配 / 反义 / 词族：支持 "de|zh" 字符串、{de,zh} 对象或数组，统一成 {de, zh}[] */
  function normPairs(v) {
    if (!v) return undefined;
    var list = Array.isArray(v) ? v : String(v).split(';');
    var out = [];
    list.forEach(function (item) {
      if (!item) return;
      if (typeof item === 'object') {
        var de = String(item.de || '').trim();
        var zh = String(item.zh || '').trim();
        if (de) out.push({ de: de, zh: zh });
        return;
      }
      var s = String(item).trim();
      if (!s) return;
      var idx = s.indexOf('|');
      out.push({ de: (idx >= 0 ? s.slice(0, idx) : s).trim(), zh: (idx >= 0 ? s.slice(idx + 1) : '').trim() });
    });
    return out.length ? out : undefined;
  }
  C.normPairs = normPairs;

  function register(w) {
    w.level = w.level || 'A1';
    w.topic = w.topic || 'allgemein';
    w.zh = C.clean(w.zh);
    if (!w.source) w.source = '原创教材';
    if (w.collocations) w.collocations = normPairs(w.collocations);
    if (w.opposite) w.opposite = normPairs(w.opposite);
    if (w.family) w.family = normPairs(w.family);
    if (C.lexicon[w.id]) return w.id;
    C.lexicon[w.id] = w;
    return w.id;
  }

  /* 为已有词条补充搭配、反义/易混、词族联想（供 content/enrich.js 使用） */
  C.enrich = function (id, data) {
    var w = C.lexicon[id];
    if (!w) {
      C.enrichErrors.push(id);
      return false;
    }
    data = data || {};
    if (data.collocations) w.collocations = normPairs(data.collocations);
    if (data.opposite) w.opposite = normPairs(data.opposite);
    if (data.family) w.family = normPairs(data.family);
    if (data.note) w.note = data.note;
    if (data.art) w.art = data.art;
    return true;
  };

  /* 统一中文标点与空白 */
  C.clean = function (s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/\s+/g, ' ')
      .trim();
  };

  function parse(str, n, label) {
    var parts = String(str).split('|').map(function (x) { return x.trim(); });
    if (parts.length < n) {
      throw new Error(label + ' 数据字段不足: ' + str);
    }
    return parts;
  }

  /* 名词：der Apfel|Äpfel|苹果|Der Apfel ist rot.|这个苹果是红的。 */
  C.n = function (str, opts) {
    opts = opts || {};
    var p = parse(str, 5, '名词');
    var gender = p[0].split(' ')[0];
    var de = p[0].slice(gender.length).trim();
    var w = {
      id: opts.id || ('n.' + slug(de)),
      de: de,
      pos: 'noun',
      g: gender,
      pl: String(p[1] || '').replace(/^die\s+/i, '').trim(),
      zh: p[2],
      ex: p[3],
      exZh: p[4],
      level: opts.level, topic: opts.topic, art: opts.art,
      emoji: opts.emoji, note: opts.note, ipa: opts.ipa,
      collocations: opts.collocations, opposite: opts.opposite, family: opts.family,
      source: opts.source || '原创教材'
    };
    return register(w);
  };

  /* 动词：essen|isst|hat gegessen|吃|Ich esse gern Nudeln.|我喜欢吃面条。 */
  C.v = function (str, opts) {
    opts = opts || {};
    var p = parse(str, 6, '动词');
    return register({
      id: opts.id || ('v.' + slug(p[0])),
      de: p[0], pos: 'verb', präsens: p[1], perfekt: p[2],
      zh: p[3], ex: p[4], exZh: p[5],
      level: opts.level, topic: opts.topic, art: opts.art, emoji: opts.emoji || '🏃',
      separable: opts.separable, aux: (p[2] || '').indexOf('ist ') === 0 ? 'sein' : 'haben',
      note: opts.note, collocations: opts.collocations, opposite: opts.opposite, family: opts.family,
      source: opts.source || '原创教材'
    });
  };

  /* 形容词/副词：rot|红色的|Die Rose ist rot.|玫瑰是红色的。 */
  C.a = function (str, opts) {
    opts = opts || {};
    var p = parse(str, 4, '形容词');
    return register({
      id: opts.id || ('a.' + slug(p[0])),
      de: p[0], pos: opts.pos || 'adj', zh: p[1], ex: p[2], exZh: p[3],
      level: opts.level, topic: opts.topic, emoji: opts.emoji || '✨',
      note: opts.note, art: opts.art,
      collocations: opts.collocations, opposite: opts.opposite, family: opts.family,
      source: opts.source || '原创教材'
    });
  };

  /* 短语/固定表达：Guten Tag|你好（白天）|Guten Tag, Frau Müller!|您好，穆勒女士！ */
  C.p = function (str, opts) {
    opts = opts || {};
    var p = parse(str, 4, '短语');
    return register({
      id: opts.id || ('p.' + slug(p[0])),
      de: p[0], pos: 'phrase', zh: p[1], ex: p[2], exZh: p[3],
      level: opts.level, topic: opts.topic, emoji: opts.emoji || '💬',
      note: opts.note, collocations: opts.collocations, opposite: opts.opposite, family: opts.family,
      source: opts.source || '原创教材'
    });
  };

  /* 数词：zwei|二|Ich habe zwei Brötchen.|我有两个小面包。 */
  C.num = function (str, opts) {
    opts = opts || {};
    var p = parse(str, 2, '数词');
    return register({
      id: opts.id || ('num.' + slug(p[0])),
      de: p[0], pos: 'num', zh: p[1], ex: p[2] || '', exZh: p[3] || '',
      level: opts.level || 'A1', topic: opts.topic || 'zahlen', emoji: opts.emoji || '🔢',
      note: opts.note, source: opts.source || '原创教材'
    });
  };

  /* 通用词条（介词、代词、连词等） */
  C.w = function (spec) {
    return register(spec);
  };

  C.lesson = function (obj) {
    obj.words = obj.words || [];
    obj.teach = obj.teach || [];
    obj.exercises = obj.exercises || [];
    obj.objectives = obj.objectives || [];
    obj.minutes = obj.minutes || 8;
    C.lessons.push(obj);
    var u = C.units.find(function (x) { return x.id === obj.unit; });
    if (u) u.lessonIds.push(obj.id);
    return obj.id;
  };

  C.unit = function (obj) {
    obj.lessonIds = [];
    C.units.push(obj);
    return obj;
  };

  C.dialogue = function (obj) {
    C.dialogues[obj.id] = obj;
    return obj.id;
  };

  C.comic = function (id, panels) {
    C.comics[id] = panels;
    return id;
  };

  C.grammar = function (obj) {
    C.grammarItems.push(obj);
    return obj.id;
  };

  C.life = function (obj) {
    C.lifeItems.push(obj);
    return obj.id;
  };

  C.exam = function (obj) {
    C.exams.push(obj);
    return obj.id;
  };

  C.achievement = function (obj) {
    C.achievements.push(obj);
    return obj.id;
  };

  C.deck = function (obj) {
    obj.words = obj.words || [];
    obj.intro = obj.intro || [];
    obj.objectives = obj.objectives || [];
    obj.minutes = obj.minutes || 10;
    C.decks.push(obj);
    return obj.id;
  };

  C.npc = function (obj) {
    C.npcs[obj.id] = obj;
    return obj.id;
  };

  C.source = function (obj) {
    C.sources.push(obj);
    return obj;
  };

  C.release = function (obj) {
    C.releases.push(obj);
    return obj.version;
  };

  /* 获取词条 */
  C.word = function (id) {
    return C.lexicon[id];
  };

  C.unitOfLesson = function (lessonId) {
    for (var i = 0; i < C.units.length; i++) {
      if (C.units[i].lessonIds.indexOf(lessonId) >= 0) return C.units[i];
    }
    return null;
  };

  C.lessonById = function (id) {
    for (var i = 0; i < C.lessons.length; i++) if (C.lessons[i].id === id) return C.lessons[i];
    return null;
  };

  C.lessonIndex = function (id) {
    return C.lessons.findIndex(function (l) { return l.id === id; });
  };

  C.deckById = function (id) {
    return (C.decks || []).find(function (d) { return d.id === id; }) || null;
  };

  C.levelColor = function (level) {
    if (!level) return 'green';
    if (level.indexOf('L0') === 0) return 'blue';
    if (level.indexOf('A1') === 0) return 'green';
    if (level.indexOf('A2') === 0) return 'orange';
    return 'rose';
  };

  /* 供内容校验脚本使用的最终统计 */
  C.stats = function () {
    return {
      words: Object.keys(C.lexicon).length,
      lessons: C.lessons.length,
      units: C.units.length,
      dialogues: Object.keys(C.dialogues).length,
      exercises: C.lessons.reduce(function (n, l) { return n + l.exercises.length; }, 0),
      examples: Object.keys(C.lexicon).filter(function (k) { return !!C.lexicon[k].ex; }).length,
      decks: C.decks.length,
      deckWords: C.decks.reduce(function (n, d) { return n + d.words.length; }, 0)
    };
  };
})();
