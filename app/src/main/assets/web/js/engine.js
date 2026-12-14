/* 学习引擎：课程会话、题目生成、判分、奖励与成就 */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;
  var C = window.PP_CONTENT;

  var E = {};

  function st() { return PP.state.get(); }

  E.content = function () { return C; };

  /* ---------------- 词汇专项（主题词库 / 收藏词单） ---------------- */
  E.newWordAllowance = function () {
    var p = st().profile;
    var today = PP.state.today();
    var used = (today.newWordIds || []).length;
    return Math.max(0, (p.dailyNewWords || 10) - used);
  };

  E.deckToLesson = function (deck, wordIds) {
    return {
      id: deck.id,
      isDeck: true,
      level: deck.level || 'A1',
      unit: null,
      index: 12,
      title: deck.title,
      titleDe: deck.titleDe,
      minutes: deck.minutes || 10,
      objectives: deck.objectives && deck.objectives.length ? deck.objectives.slice() : ['掌握本组主题词汇', '能在听、读、写中认出这些词'],
      teach: deck.intro && deck.intro.length ? deck.intro : [{ h: '开始学习这组词', p: '词卡先看词选图或猜词义、看情景用法并自评，再做看图/听音/拼写混合作业。答错可重试，复习由 FSRS 安排。' }],
      words: (wordIds || deck.words).slice(),
      exercises: [],
      dialogue: null
    };
  };

  E.startDeck = function (deckId) {
    var deck = C.deckById(deckId);
    if (!deck) return { error: 'missing' };
    var allowance = E.newWordAllowance();
    var newWords = [], oldWords = [];
    deck.words.forEach(function (wid) {
      if (PP.scheduler.cardsForWord(wid).length) oldWords.push(wid); else newWords.push(wid);
    });
    var takeNew = Math.min(newWords.length, allowance);
    if (takeNew === 0 && oldWords.length === 0) return { error: 'limit' };
    // 先复习已学词，再学新词，避免只挑会的
    var lesson = E.deckToLesson(deck, oldWords.concat(newWords.slice(0, takeNew)));
    lesson.partial = takeNew < newWords.length;
    lesson.takeNew = takeNew;
    lesson.skippedNew = newWords.length - takeNew;
    var session = E.startLesson(deck.id, true, lesson);
    return { session: session, lesson: lesson, newCount: takeNew, oldCount: oldWords.length, skipped: lesson.skippedNew };
  };

  E.favoritesLesson = function () {
    var favs = (st().favorites || []).filter(function (id) { return !!C.lexicon[id]; });
    if (!favs.length) return null;
    return {
      id: 'CUSTOM.favorites', isDeck: true, level: 'A1', unit: null, index: 12,
      title: '我的收藏词单', titleDe: 'Meine Favoriten', minutes: 8,
      objectives: ['复习在词典中收藏的词', '检验自己是否真正记住了它们'],
      teach: [{ h: '收藏词单', p: '这里是在词典里点过星标的词。学习结束后会按 FSRS 安排复习；取消收藏不会删除已有复习卡。' }],
      words: favs, exercises: [], dialogue: null
    };
  };

  function mistakesBaseLesson() {
    return {
      id: 'CUSTOM.mistakes', isMistakes: true, isDeck: false, level: 'A1', unit: null, index: 12,
      title: '错题重练', titleDe: 'Fehler wiederholen', minutes: 6,
      objectives: ['把答错过的词换一种题型重新答对', '答对后自动移入“已攻克”，不原题机械重复'],
      teach: [{ h: '换题型重练', p: '这些题来自你的错题本。每道题会换一个技能方向或换用例句语境；首答正确即移入“已攻克”，答错可以重试，不扣分。' }],
      words: [], exercises: [], dialogue: null
    };
  }

  /* 错题重练：优先换一种与上次不同的技能方向；优先用例句完形换语境 */
  E.alternateDirFor = function (word, fromDir) {
    if (!word) return 'recognition';
    var candidates = [];
    if (word.ex && blankExample(word)) candidates.push('context');
    if (word.pos === 'noun' && (word.g === 'der' || word.g === 'die' || word.g === 'das')) candidates.push('article');
    candidates.push('production', 'listening', 'recognition');
    for (var i = 0; i < candidates.length; i++) {
      var d = candidates[i];
      if (d === fromDir) continue;
      var ex = E.makeCardExercise(word, d, 'probe');
      if (!ex) continue;
      if (d === 'context' && ex.dir !== 'context') continue;
      return d;
    }
    return fromDir && candidates.indexOf(fromDir) >= 0 ? fromDir : 'recognition';
  };

  E.mistakesLesson = function (opts) {
    opts = opts || {};
    var entries = PP.state.activeMistakes();
    if (opts.key) entries = entries.filter(function (m) { return m.key === opts.key; });
    if (opts.dir && opts.dir !== 'all') entries = entries.filter(function (m) { return m.dir === opts.dir; });
    var seen = {}, picked = [];
    entries.forEach(function (m) {
      if (seen[m.wordId]) return;
      seen[m.wordId] = true;
      picked.push(m);
    });
    var total = picked.length;
    var max = opts.limit || 12;
    picked = picked.slice(0, max);
    var exercises = [];
    picked.forEach(function (m, i) {
      var word = C.lexicon[m.wordId];
      if (!word) return;
      var altDir = E.alternateDirFor(word, m.dir);
      var ex = E.makeCardExercise(word, altDir, 'CUSTOM.mistakes:' + i + ':' + m.key);
      if (!ex) return;
      ex.wordId = word.id;
      ex.dir = ex.dir || altDir;
      ex.mistakeKey = m.key;
      ex.mistakeFromDir = m.dir;
      ex.isMistakePractice = true;
      if (ex.dir === 'context') ex.prompt = '换一个语境：填入正确的词，完成句子。';
      exercises.push(ex);
    });
    if (!exercises.length) return null;
    var dirLabel = (opts.dir && PP.scheduler && PP.scheduler.DIRS[opts.dir]) ? PP.scheduler.DIRS[opts.dir].label : '';
    var title = opts.key ? '单题重练' : (dirLabel ? '薄弱点重练 · ' + dirLabel : '错题重练');
    var lesson = mistakesBaseLesson();
    lesson.title = title;
    lesson.minutes = Math.max(4, Math.ceil(exercises.length * 0.8));
    lesson.objectives = ['把答错过的词换一种题型重新答对', '答对后自动移入“已攻克”，共 ' + total + ' 道待巩固'];
    lesson.exercises = exercises;
    lesson.note = total > max ? ('本次先练 ' + exercises.length + ' 道（共 ' + total + ' 道待巩固），练完再来。') : '';
    lesson.totalActive = total;
    return lesson;
  };

  E.startMistakes = function (opts) {
    var lesson = E.mistakesLesson(opts || {});
    if (!lesson) return { error: 'empty' };
    var session = E.startLesson('CUSTOM.mistakes', true, lesson);
    if (lesson.note) { session.note = lesson.note; E.saveSession(session); }
    return { session: session, lesson: lesson, count: lesson.exercises.length };
  };

  /* 每日挑战：按日期固定选出 5 个词，混合认词/听音/拼写/冠词/语境题型 */
  E.dailyLesson = function () {
    var seed = U.dayKey();
    var picked = [], seen = {};
    function add(w) {
      if (!w || seen[w.id] || picked.length >= 5) return;
      if (!w.ex) return;
      seen[w.id] = true;
      picked.push(w);
    }
    try {
      PP.scheduler.dailyQueue(30).forEach(function (c) { add(C.lexicon[c.senseId]); });
    } catch (e) {}
    var all = Object.keys(C.lexicon).map(function (k) { return C.lexicon[k]; })
      .filter(function (w) { return w && w.ex && (w.pos === 'noun' || w.pos === 'verb' || w.pos === 'adj' || w.pos === 'adv'); });
    all.sort(function (a, b) { return hashStr(seed + ':' + a.id) - hashStr(seed + ':' + b.id); });
    for (var i = 0; i < all.length && picked.length < 5; i++) add(all[i]);
    var dirs = ['recognition', 'listening', 'production', 'article', 'context'];
    var exercises = [];
    picked.forEach(function (w, idx) {
      var dir = dirs[(hashStr(seed + ':' + w.id + ':d') + idx) % dirs.length];
      if (dir === 'article' && !(w.pos === 'noun' && (w.g === 'der' || w.g === 'die' || w.g === 'das'))) dir = 'recognition';
      var ex = E.makeCardExercise(w, dir, 'CUSTOM.daily:' + seed + ':' + idx + ':' + w.id);
      if (!ex) ex = E.makeCardExercise(w, 'recognition', 'CUSTOM.daily:' + seed + ':' + idx + ':' + w.id);
      if (ex) {
        ex.daily = true;
        ex.wordId = w.id;
        ex.prompt = '每日挑战 · ' + ex.prompt;
        exercises.push(ex);
      }
    });
    if (!exercises.length && all.length) {
      var w0 = all[0];
      var ex0 = E.makeCardExercise(w0, 'recognition', 'CUSTOM.daily:' + seed + ':f:' + w0.id);
      if (ex0) { ex0.daily = true; ex0.wordId = w0.id; exercises.push(ex0); }
    }
    return {
      id: 'CUSTOM.daily', isDaily: true, isDeck: false, level: 'A2', unit: null, index: 12,
      title: '每日挑战', titleDe: 'Tägliche Herausforderung', minutes: 5,
      objectives: ['完成 5 道混合题型小测', '覆盖认词、听音、拼写、冠词或语境方向', '每天首次完成得 15 XP 与 8 金币'],
      teach: [{ h: '每日挑战', p: '每天 5 道混合题，优先来自到期卡片与词库；答错可以重试不扣分。每天首次完成有额外奖励，隔天题目会更新。' }],
      words: [], exercises: exercises, dialogue: null
    };
  };

  E.resolveLesson = function (id) {
    var l = C.lessonById(id);
    if (l) return l;
    var d = C.deckById(id);
    if (d) return E.deckToLesson(d);
    if (id === 'CUSTOM.favorites') return E.favoritesLesson();
    if (id === 'CUSTOM.mistakes') return E.mistakesLesson({}) || mistakesBaseLesson();
    if (id === 'CUSTOM.daily') return E.dailyLesson();
    return null;
  };

  E.deckProgress = function (deckId) {
    var deck = C.deckById(deckId);
    if (!deck) return { total: 0, started: 0, known: 0, done: false };
    var started = 0, known = 0;
    deck.words.forEach(function (wid) {
      if (PP.scheduler.cardsForWord(wid).length) started += 1;
      if (PP.scheduler.masteryScore(wid) >= 1) known += 1;
    });
    var p = st().progress.lessons[deckId];
    return { total: deck.words.length, started: started, known: known, done: !!(p && p.status === 'done') };
  };

  /* ---------------- 解锁规则 ---------------- */
  E.unitUnlocked = function (unitId) {
    var units = C.units;
    var idx = units.findIndex(function (u) { return u.id === unitId; });
    if (idx <= 0) return true;
    var profile = st().profile;
    if (unitId === 'A1-U01') return true; // 允许零基础用户直接进入 A1 第一单元
    if (profile.startLevel === 'a1' && units[idx].level === 'A1') {
      // 跳级用户仍需按顺序推进 A1，但已跳过 L0
      var prev = units[idx - 1];
      if (prev.level === 'L0') return true;
    }
    var prevUnit = units[idx - 1];
    return E.unitCompleted(prevUnit.id);
  };

  E.unitCompleted = function (unitId) {
    var u = C.units.find(function (x) { return x.id === unitId; });
    if (!u) return false;
    if (!u.lessonIds.length) return false;
    return u.lessonIds.every(function (id) {
      var p = st().progress.lessons[id];
      return p && p.status === 'done';
    });
  };

  E.unitProgress = function (unitId) {
    var u = C.units.find(function (x) { return x.id === unitId; });
    if (!u || !u.lessonIds.length) return 0;
    var done = u.lessonIds.filter(function (id) {
      var p = st().progress.lessons[id];
      return p && p.status === 'done';
    }).length;
    return done / u.lessonIds.length;
  };

  E.lessonStatus = function (lessonId) {
    var lesson = C.lessonById(lessonId);
    if (!lesson) return 'missing';
    var p = st().progress.lessons[lessonId];
    if (p && p.status === 'done') return 'done';
    if (!E.unitUnlocked(lesson.unit)) return 'locked';
    if (p && p.status === 'started') return 'started';
    return 'available';
  };

  E.nextLesson = function () {
    var lessons = C.lessons;
    for (var i = 0; i < lessons.length; i++) {
      var s = E.lessonStatus(lessons[i].id);
      if (s === 'available' || s === 'started') return lessons[i];
    }
    return lessons[lessons.length - 1] || null;
  };

  E.areaUnlocked = function (area) {
    if (!area) return false;
    if (area.locked) return false;
    if (!area.requires) return true;
    var req = area.requires;
    if (req.lesson) return E.lessonStatus(req.lesson) === 'done';
    if (req.unit) return E.unitCompleted(req.unit);
    if (req.anyOf) return req.anyOf.some(function (r) { return E.lessonStatus(r) === 'done'; });
    return true;
  };

  /* ---------------- 题目生成 ---------------- */
  function shuffledOtherWords(word, n) {
    var pool = Object.keys(C.lexicon).map(function (k) { return C.lexicon[k]; });
    var samePos = pool.filter(function (w) { return w.id !== word.id && w.pos === word.pos; });
    var sameTopic = samePos.filter(function (w) { return w.topic === word.topic; });
    var base = sameTopic.length >= n ? sameTopic : (samePos.length >= n ? samePos : pool.filter(function (w) { return w.id !== word.id; }));
    return U.pick(base, n);
  }

  function foldDe(s) {
    return String(s || '').toLocaleLowerCase('de-DE')
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss');
  }

  function isDeLetter(c) { return /[A-Za-zÄÖÜäöüß]/.test(c); }

  function matchWholeWord(sentence, target) {
    if (!target) return null;
    var low = sentence.toLocaleLowerCase('de-DE');
    var t = target.toLocaleLowerCase('de-DE');
    var from = 0;
    while (true) {
      var idx = low.indexOf(t, from);
      if (idx < 0) return null;
      var before = idx > 0 ? sentence.charAt(idx - 1) : '';
      var after = idx + t.length < sentence.length ? sentence.charAt(idx + t.length) : '';
      if (!isDeLetter(before) && !isDeLetter(after)) {
        return { before: sentence.slice(0, idx), form: sentence.slice(idx, idx + t.length), after: sentence.slice(idx + t.length), whole: sentence };
      }
      from = idx + 1;
    }
  }

  var VERB_PREFIXES = ['auf', 'an', 'ein', 'aus', 'mit', 'um', 'fern', 'zu', 'ab', 'bei', 'vor', 'weg', 'los', 'weiter', 'zurück', 'zurueck', 'statt', 'teil', 'fest'];

  /* 例句中常见词形变化：名词复数（Jahr → Jahre）、形容词词尾（stark → starke）、
     动词变位与可分前缀拆分（wohnen → wohne；aufstehen → stehe ... auf；sagen → gesagt）。 */
  function matchInflectedToken(sentence, word) {
    var fold = foldDe(word.de || '');
    if (!fold) return null;
    var tokens = [];
    var re = /[A-Za-zÄÖÜäöüß]+/g, m;
    while ((m = re.exec(sentence))) tokens.push({ raw: m[0], norm: foldDe(m[0]), index: m.index });

    function finish(i) {
      if (i === undefined || i === null || i < 0) return null;
      var tk = tokens[i];
      return { before: sentence.slice(0, tk.index), form: tk.raw, after: sentence.slice(tk.index + tk.raw.length), whole: sentence };
    }

    if (word.pos === 'verb') {
      var stems = {};
      var addStem = function (src) {
        var t = foldDe(src).replace(/[^a-z]/g, '');
        if (!t) return;
        var list = [t, t.replace(/(en|n)$/, ''), t.replace(/(st|t|e)$/, ''), t.replace(/eln$/, 'l'), t.replace(/ern$/, 'r')];
        VERB_PREFIXES.forEach(function (p) {
          var np = foldDe(p);
          if (t.indexOf(np) === 0 && t.length - np.length >= 3) {
            var r = t.slice(np.length);
            list.push(r, r.replace(/(en|n)$/, ''), r.replace(/eln$/, 'l'), r.replace(/ern$/, 'r'));
          }
        });
        list.forEach(function (x) { if (x.length >= 2) stems[x] = true; });
      };
      var deParts = String(word.de || '').trim().split(/\s+/);
      addStem(deParts[deParts.length - 1]);
      var praes = String(word.präsens || '').trim().split(/\s+/)[0];
      if (praes) addStem(praes);
      var perf = String(word.perfekt || '').trim().split(/\s+/).pop();
      if (perf) addStem(perf);
      var extra = fold === 'sein' ? { bin: 1, bist: 1, ist: 1, sind: 1, seid: 1, war: 1, waren: 1, gewesen: 1 } : {};
      var verbSuffix = /^(e|st|t|en|te|est|et|ten|tet|test|end|ende)$/;
      for (var i = 0; i < tokens.length; i++) {
        var tn = tokens[i].norm;
        if (extra[tn]) return finish(i);
        for (var st in stems) {
          if (tn.indexOf(st) === 0) {
            var suffix = tn.slice(st.length);
            if (suffix === '' || verbSuffix.test(suffix)) return finish(i);
          }
        }
      }
      return null;
    }

    if (word.pos === 'noun') {
      for (var n = 0; n < tokens.length; n++) {
        if (tokens[n].norm.indexOf(fold) === 0 && tokens[n].norm.length - fold.length <= 4) return finish(n);
      }
      return null;
    }
    if (word.pos === 'adj' || word.pos === 'adv') {
      var adjSuffix = /^(e|en|er|es|em|ste|sten|ster|stes|stem)$/;
      for (var k = 0; k < tokens.length; k++) {
        if (tokens[k].norm.indexOf(fold) === 0 && adjSuffix.test(tokens[k].norm.slice(fold.length))) return finish(k);
      }
    }
    return null;
  }

  function blankExample(word) {
    if (!word || !word.ex) return null;
    var ex = word.ex;
    var de = String(word.de || '').trim();
    if (!de) return null;
    var tries = [];
    function addTry(s) {
      s = String(s || '').replace(/[.!?…\s]+$/g, '').trim();
      if (!s || tries.indexOf(s) >= 0) return;
      tries.push(s);
      if (s.indexOf('/') >= 0) {
        s.split('/').forEach(function (part) { addTry(part); });
      } else if (s.indexOf(' ') >= 0) {
        addTry(s.split(/\s+/).pop());
      }
    }
    addTry(de);
    for (var i = 0; i < tries.length; i++) {
      var hit = matchWholeWord(ex, tries[i]);
      if (hit) return hit;
    }
    return matchInflectedToken(ex, word);
  }

  /* 供词卡“情景用法”高亮使用：返回例句中目标词的切分 */
  E.exampleParts = blankExample;

  /* ---------------- 看图题型（看图选词 / 看词选图） ---------------- */
  var GENERIC_PIC_EMOJI = { '🏃': 1, '✨': 1, '💬': 1, '🔢': 1 };
  var PIC_POS = { noun: 1, verb: 1, adj: 1, adv: 1 };

  function picKey(w) {
    if (!w) return '';
    if (w.art) return 'art:' + w.art;
    if (w.emoji && !(w.pos !== 'noun' && GENERIC_PIC_EMOJI[w.emoji])) return 'emoji:' + w.emoji;
    return '';
  }

  /* 有明确图义的词才出图片题；短语、数字、虚词与默认占位图不参与 */
  E.hasPicture = function (word) {
    if (!word) return false;
    if (word.art) return true;
    if (!word.emoji || !PIC_POS[word.pos]) return false;
    if (word.pos !== 'noun' && GENERIC_PIC_EMOJI[word.emoji]) return false;
    return true;
  };

  function picLabel(w) {
    return (w.pos === 'noun' && w.g ? w.g + ' ' : '') + w.de;
  }

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  function pickPictureDistractors(word, n) {
    var myKey = picKey(word);
    var all = Object.keys(C.lexicon).map(function (k) { return C.lexicon[k]; });
    var myLabel = picLabel(word);
    var pool = all.filter(function (w) {
      return w.id !== word.id && E.hasPicture(w) && picKey(w) !== myKey && picLabel(w) !== myLabel;
    });
    var samePos = pool.filter(function (w) { return w.pos === word.pos; });
    var sameTopic = samePos.filter(function (w) { return w.topic === word.topic; });
    var usedKey = {}, usedLabel = {};
    usedKey[myKey] = true;
    usedLabel[myLabel] = true;
    var out = [];
    function take(list) {
      var sh = U.shuffle(list);
      for (var i = 0; i < sh.length && out.length < n; i++) {
        var w = sh[i];
        var k = picKey(w), lb = picLabel(w);
        if (!k || usedKey[k] || usedLabel[lb]) continue;
        usedKey[k] = true; usedLabel[lb] = true;
        out.push(w);
      }
    }
    take(sameTopic);
    take(samePos);
    take(pool);
    return out.length >= n ? out : null;
  }

  function pictureItem(w) {
    return { id: w.id, art: w.art || '', emoji: w.emoji || '', de: w.de, zh: w.zh, label: picLabel(w) };
  }

  /* 词卡首步“看词选图”数据；无清晰图义或凑不齐 4 个不同图义时返回 null */
  E.wordPictureQuiz = function (word) {
    if (!E.hasPicture(word)) return null;
    var others = pickPictureDistractors(word, 3);
    if (!others) return null;
    var items = [word].concat(others).map(pictureItem);
    return { mode: 'word2img', items: U.shuffle(items), answer: word.id };
  };

  function makePicture(word, lesson, mode) {
    if (!E.hasPicture(word)) return null;
    var others = pickPictureDistractors(word, 3);
    if (!others) return null;
    if (mode === 'word2img') {
      var items = [word].concat(others).map(pictureItem);
      var label = picLabel(word);
      return {
        id: lesson.id + ':picw:' + word.id,
        type: 'picture', mode: 'word2img',
        prompt: '看词选图：选出与这个词对应的图片',
        headline: label,
        options: U.shuffle(items.map(function (it) { return it.id; })),
        optionItems: items,
        answer: word.id,
        answerLabel: label + ' — ' + word.zh,
        explain: label + ' — ' + word.zh + (word.ex ? '。' + word.ex + ' — ' + word.exZh : ''),
        wordId: word.id,
        dir: 'recognition',
        audioText: word.de,
        level: lesson.level
      };
    }
    var labels = [word].concat(others).map(picLabel);
    var correctLabel = picLabel(word);
    return {
      id: lesson.id + ':pici:' + word.id,
      type: 'picture', mode: 'img2word',
      prompt: '看图选词：这张图是哪个德语词？',
      picture: { art: word.art || '', emoji: word.emoji || '' },
      options: U.shuffle(labels),
      answer: correctLabel,
      explain: correctLabel + ' — ' + word.zh + (word.ex ? '。' + word.ex + ' — ' + word.exZh : ''),
      wordId: word.id,
      dir: 'recognition',
      deOptions: true,
      level: lesson.level
    };
  }
  E.makePicture = makePicture;

  function makeRecognition(word, lesson) {
    var others = shuffledOtherWords(word, 3);
    if (others.length < 2) return null;
    var options = U.shuffle([word.zh].concat(others.map(function (w) { return w.zh; })));
    return {
      id: lesson.id + ':rec:' + word.id,
      type: 'choice',
      prompt: '这个词是什么意思？',
      headline: word.de,
      headlineNote: word.pos === 'noun' ? (word.g + ' · 复数 ' + (word.pl || '—')) : U.grammarLabel(word.pos),
      options: options,
      answer: word.zh,
      explain: word.ex ? (word.ex + ' — ' + word.exZh) : (word.de + ' 的意思是「' + word.zh + '」。'),
      wordId: word.id,
      dir: 'recognition',
      audioText: word.de,
      level: lesson.level
    };
  }

  function makeListening(word, lesson) {
    var others = shuffledOtherWords(word, 3);
    if (others.length < 2) return null;
    var options = U.shuffle([word.de].concat(others.map(function (w) { return w.de; })));
    return {
      id: lesson.id + ':lis:' + word.id,
      type: 'listen',
      prompt: '听发音，选出你听到的词。',
      audio: word.de,
      options: options,
      answer: word.de,
      explain: word.de + ' — ' + word.zh + (word.ex ? '。' + word.ex : ''),
      wordId: word.id,
      dir: 'listening',
      level: lesson.level,
      deOptions: true
    };
  }

  function makeSpelling(word, lesson) {
    return {
      id: lesson.id + ':spl:' + word.id,
      type: 'spell',
      prompt: '请写出对应的德语单词',
      meaning: word.zh,
      hint: word.pos === 'noun' ? ('名词，冠词 ' + word.g + '，复数 ' + (word.pl || '—')) : U.grammarLabel(word.pos),
      answer: word.de,
      accepted: [word.de],
      explain: word.g ? (word.g + ' ' + word.de + ' · ' + word.zh) : (word.de + ' · ' + word.zh),
      wordId: word.id,
      dir: 'production',
      showSpeak: true,
      level: lesson.level
    };
  }

  function makeArticle(word, lesson) {
    return {
      id: lesson.id + ':art:' + word.id,
      type: 'article',
      prompt: '选择正确的冠词',
      headline: word.de,
      meaning: word.zh,
      options: ['der', 'die', 'das'],
      answer: word.g,
      explain: word.g + ' ' + word.de + (word.pl && word.pl !== '—' ? '（复数 die ' + word.pl + '）' : ''),
      wordId: word.id,
      dir: 'article',
      level: lesson.level
    };
  }

  function makeCloze(word, lesson) {
    var b = blankExample(word);
    if (!b) return null;
    var others = shuffledOtherWords(word, 2);
    if (others.length < 2) return null;
    var opts = U.shuffle([b.form].concat(others.map(function (w) { return w.de; })));
    var collo = '';
    if (word.collocations && word.collocations.length) {
      var c0 = word.collocations[0];
      collo = ' · 常见搭配：' + c0.de + (c0.zh ? '（' + c0.zh + '）' : '');
    }
    return {
      id: lesson.id + ':clz:' + word.id,
      type: 'choice',
      prompt: '填入合适的词，完成句子。',
      sentenceDe: b.before + '___' + b.after,
      sentenceZh: word.exZh,
      options: opts,
      answer: b.form,
      explain: word.ex + ' — ' + word.exZh + collo,
      wordId: word.id,
      dir: 'context',
      level: lesson.level,
      audioText: word.ex
    };
  }

  /* 百词斩式词卡：先猜词义 → 展示情景用法 → 自评（认识/模糊/不认识） */
  E.SELF_ASSESS = {
    known: { rating: 'Good', label: '记住了', sub: '按记忆曲线安排复习' },
    fuzzy: { rating: 'Hard', label: '有点模糊', sub: '马上再结合语境练一次' },
    unknown: { rating: 'Again', label: '不认识', sub: '马上再结合语境练一次' }
  };

  E.wordGuessOptions = function (word) {
    if (!word) return [];
    var all = Object.keys(C.lexicon).map(function (k) { return C.lexicon[k]; });
    var seen = {}, out = [];
    seen[word.zh] = true;
    function take(list) {
      var pool = U.shuffle(list);
      for (var i = 0; i < pool.length && out.length < 3; i++) {
        var w = pool[i];
        if (!w || w.id === word.id || seen[w.zh]) continue;
        seen[w.zh] = true;
        out.push(w.zh);
      }
    }
    take(all.filter(function (w) { return w.pos === word.pos && w.topic === word.topic; }));
    take(all.filter(function (w) { return w.pos === word.pos; }));
    take(all);
    if (out.length < 2) return [];
    return U.shuffle([word.zh].concat(out));
  };

  /* 本课为该词安排的技能方向（用于建卡与自评评分） */
  E.wordDirs = function (session, wordId) {
    var dirs = {};
    (session && session.steps || []).forEach(function (s) {
      if (s.kind === 'exercise' && s.ex && s.ex.wordId === wordId && s.ex.dir) dirs[s.ex.dir] = true;
    });
    return Object.keys(dirs);
  };

  E.autoExercises = function (word, lesson, order) {
    var out = [];
    if (order % 2 === 0) {
      var p = makePicture(word, lesson, order % 4 === 0 ? 'img2word' : 'word2img');
      if (p) out.push(p);
      else {
        var r = makeRecognition(word, lesson);
        if (r) out.push(r);
      }
    } else {
      var l = makeListening(word, lesson);
      if (l) out.push(l); else {
        var r2 = makeRecognition(word, lesson);
        if (r2) out.push(r2);
      }
    }
    if (order % 3 === 0) {
      if (word.pos === 'noun' && (word.g === 'der' || word.g === 'die' || word.g === 'das') && lesson.level !== 'L0') {
        out.push(makeArticle(word, lesson));
      } else if (lesson.level !== 'L0' || (lesson.index || 0) >= 8) {
        out.push(makeSpelling(word, lesson));
      }
    }
    if (order % 3 === 1) {
      var c = makeCloze(word, lesson);
      if (c) out.push(c);
    }
    if (order % 3 === 2 && word.pos === 'noun' && (word.g === 'der' || word.g === 'die' || word.g === 'das')) {
      out.push(makeArticle(word, lesson));
    }
    return out;
  };

  /* ---------------- 会话 ---------------- */
  E.buildSteps = function (lesson) {
    var steps = [{ kind: 'intro' }];
    (lesson.teach || []).forEach(function (t, i) {
      steps.push({ kind: 'teach', idx: i });
    });
    var words = (lesson.words || []).map(function (id) { return C.lexicon[id]; }).filter(Boolean);
    if (lesson.dialogue) {
      steps.push({ kind: 'story', dialogue: lesson.dialogue });
    }
    var chunk = 2;
    var order = 0;
    for (var i = 0; i < words.length; i += chunk) {
      var group = words.slice(i, i + chunk);
      group.forEach(function (w) { steps.push({ kind: 'word', wordId: w.id }); });
      group.forEach(function (w) {
        E.autoExercises(w, lesson, order++).forEach(function (ex) {
          steps.push({ kind: 'exercise', ex: ex });
        });
      });
    }
    (lesson.exercises || []).forEach(function (ex, i) {
      var clone = JSON.parse(JSON.stringify(ex));
      clone.id = lesson.id + ':auth:' + i;
      clone.level = lesson.level;
      steps.push({ kind: 'exercise', ex: clone });
    });
    steps.push({ kind: 'done' });
    return steps;
  };

  function snapshot(session) {
    return {
      id: session.id,
      lessonId: session.lessonId,
      index: session.index,
      steps: session.steps,
      answers: session.answers,
      startedAt: session.startedAt,
      xp: session.xp,
      coins: session.coins,
      note: session.note || '',
      lessonTitle: session.lessonTitle || '',
      resumeAt: Date.now()
    };
  }

  E.saveSession = function (session) {
    if (!session) return;
    st().activeSession = snapshot(session);
    PP.state.save();
  };

  E.startLesson = function (lessonId, forceNew, lessonOverride) {
    var lesson = lessonOverride || E.resolveLesson(lessonId);
    if (!lesson) throw new Error('课程不存在: ' + lessonId);
    var existing = st().activeSession;
    if (!forceNew && existing && existing.lessonId === lessonId &&
        (Date.now() - existing.resumeAt < 12 * 3600 * 1000)) {
      var s = existing;
      s.steps = s.steps || [];
      return s;
    }
    var session = {
      id: U.uid('s'),
      lessonId: lessonId,
      lessonTitle: lesson.title || '',
      index: 0,
      steps: E.buildSteps(lesson),
      answers: [],
      startedAt: Date.now(),
      xp: 0,
      coins: 0
    };
    if (lesson.partial) {
      session.note = '今日还可学 ' + (lesson.takeNew || 0) + ' 个新词' + (oldWordsCount(lesson) ? '，并复习本组已学词' : '') +
        (lesson.skippedNew ? '；另有 ' + lesson.skippedNew + ' 个留到明天（可在设置中调高每日新词上限）' : '');
    } else if (lesson.note) {
      session.note = lesson.note;
    }
    var prog = st().progress.lessons[lessonId] || {};
    prog.status = prog.status === 'done' ? 'done' : 'started';
    prog.startedAt = prog.startedAt || Date.now();
    prog.lastStep = 0;
    st().progress.lessons[lessonId] = prog;
    E.saveSession(session);
    // 课程接触到的词，登记词卡（只登记本课练习涉及的技能方向）
    return session;
  };

  function oldWordsCount(lesson) {
    return lesson && lesson.words ? lesson.words.length - (lesson.takeNew || 0) : 0;
  }

  E.clearSession = function () {
    st().activeSession = null;
    PP.state.save();
  };

  E.currentStep = function (session) {
    return session.steps[session.index];
  };

  E.advance = function (session) {
    if (session.index < session.steps.length - 1) session.index += 1;
    var prog = st().progress.lessons[session.lessonId] || {};
    prog.lastStep = session.index;
    st().progress.lessons[session.lessonId] = prog;
    E.saveSession(session);
    return E.currentStep(session);
  };

  /* 词卡注册：只为本课实际会练到的技能方向建卡 */
  E.registerWordCards = function (session, wordId) {
    E.wordDirs(session, wordId).forEach(function (d) { PP.scheduler.ensureCard(wordId, d); });
    PP.state.save();
  };

  /* 车轮战：为自评不熟的词挑一个与语境完形不同的题型，放在课末前再考一次 */
  E.roundupDirFor = function (word) {
    if (!word) return 'recognition';
    var dirs = [];
    if (word.pos === 'noun' && (word.g === 'der' || word.g === 'die' || word.g === 'das')) dirs.push('article');
    dirs.push('listening', 'production', 'recognition');
    var start = hashStr(word.id) % dirs.length;
    for (var i = 0; i < dirs.length; i++) {
      var d = dirs[(start + i) % dirs.length];
      var ex = E.makeCardExercise(word, d, 'probe');
      if (ex && ex.dir === d) return d;
    }
    return 'recognition';
  };

  /* 词卡自评：把“认识 / 模糊 / 不认识”写入 FSRS 初始评分；
     模糊与不认识会立即插入一道同词语境题，并在课末前插入一道换题型的“车轮战”题。 */
  E.assessWord = function (session, step, level) {
    if (!session || !step || step.kind !== 'word') return null;
    var info = E.SELF_ASSESS[level];
    if (!info) return null;
    var word = C.lexicon[step.wordId];
    if (!word) return null;
    step.state = step.state || {};
    if (step.state.assess) return { assess: step.state.assess, rating: step.state.assessRating || '', repeat: false, roundup: false };
    var rating = PP.FSRS.Rating[info.rating];
    var dirs = E.wordDirs(session, step.wordId);
    dirs.forEach(function (d) {
      var card = PP.scheduler.ensureCard(step.wordId, d);
      PP.scheduler.record(card, { source: 'self-assess', correct: level === 'known', hints: 0, elapsedMs: 0 }, rating);
    });
    step.state.assess = level;
    step.state.assessRating = info.rating;
    var repeat = false, roundup = false;
    if (level !== 'known') {
      var ex = E.makeCardExercise(word, 'context', session.id + ':reinforce:' + step.wordId + ':' + session.index);
      if (ex) {
        if (ex.dir === 'context') {
          ex.prompt = level === 'unknown' ? '刚标记为不认识：在句子里再认一次这个词。' : '有点模糊：在句子里再确认一次用法。';
        }
        ex.reinforceFor = step.wordId;
        session.steps.splice(session.index + 1, 0, { kind: 'exercise', ex: ex });
        repeat = true;
      }
      var rdir = E.roundupDirFor(word);
      var rEx = E.makeCardExercise(word, rdir, session.id + ':roundup:' + step.wordId + ':' + session.index);
      if (rEx) {
        rEx.isRoundup = true;
        rEx.roundupFor = step.wordId;
        rEx.prompt = '车轮战：换一种方式再认出这个词，首答正确就算“斩词”。';
        var doneIdx = -1;
        for (var i = session.steps.length - 1; i >= 0; i--) {
          if (session.steps[i].kind === 'done') { doneIdx = i; break; }
        }
        if (doneIdx < 0) doneIdx = session.steps.length;
        session.steps.splice(doneIdx, 0, { kind: 'exercise', ex: rEx });
        roundup = true;
      }
    }
    PP.state.save();
    E.saveSession(session);
    return { assess: level, rating: info.rating, repeat: repeat, roundup: roundup, dirs: dirs };
  };

  /* 为复习卡生成对应技能方向的题目 */
  E.makeCardExercise = function (word, dir, id) {
    if (!word) return null;
    var pseudoLesson = { id: id, level: word.level || 'A1' };
    var ex = null;
    if (dir === 'recognition') {
      if (E.hasPicture(word)) {
        var picks = ['img2word', 'word2img', 'choice'];
        var pick = picks[hashStr(word.id + ':' + id) % picks.length];
        ex = pick === 'choice' ? makeRecognition(word, pseudoLesson) : (makePicture(word, pseudoLesson, pick) || makeRecognition(word, pseudoLesson));
      } else {
        ex = makeRecognition(word, pseudoLesson);
      }
    }
    else if (dir === 'listening') ex = makeListening(word, pseudoLesson);
    else if (dir === 'production') ex = makeSpelling(word, pseudoLesson);
    else if (dir === 'article') ex = (word.pos === 'noun' && (word.g === 'der' || word.g === 'die' || word.g === 'das')) ? makeArticle(word, pseudoLesson) : null;
    else if (dir === 'context') ex = makeCloze(word, pseudoLesson) || makeRecognition(word, pseudoLesson);
    if (!ex) ex = makeRecognition(word, pseudoLesson);
    if (ex) ex.id = id;
    return ex;
  };

  /* ---------------- 判分 ---------------- */
  E.grade = function (ex, response) {
    if (ex.type === 'choice' || ex.type === 'listen' || ex.type === 'article' || ex.type === 'picture') {
      return U.normalizeDe(String(response)) === U.normalizeDe(String(ex.answer));
    }
    if (ex.type === 'spell' || ex.type === 'translate') {
      var accepted = ex.accepted || [ex.answer];
      return U.checkAnswer(response, accepted, { ignoreCase: ex.caseSensitive !== true, trimPunct: true });
    }
    if (ex.type === 'order') {
      var stripPunct = function (s) { return U.normalizeDe(String(s)).replace(/[.!?]+$/g, '').toLocaleLowerCase('de-DE'); };
      return stripPunct(response) === stripPunct(ex.answer);
    }
    if (ex.type === 'cloze') {
      return U.checkAnswer(response, ex.accepted || [ex.answer], { trimPunct: true });
    }
    if (ex.type === 'match' || ex.type === 'speak') return true;
    return false;
  };

  E.submit = function (session, ex, response, meta) {
    meta = meta || {};
    var step = session.steps[session.index];
    var wasDone = !!(step.state && step.state.recorded);
    var correct = E.grade(ex, response);
    var result = {
      correct: correct,
      hints: meta.hints || 0,
      elapsedMs: meta.elapsedMs || 0,
      revealed: !!meta.revealed
    };
    if (!wasDone) {
      step.state = { recorded: true, correct: correct, firstCorrect: correct, attempts: 1, hints: result.hints };
      session.answers.push({
        exId: ex.id, type: ex.type, correct: correct, wordId: ex.wordId,
        dir: ex.dir, hints: result.hints, elapsedMs: result.elapsedMs
      });
      if (ex.wordId && ex.dir) {
        var card = PP.scheduler.ensureCard(ex.wordId, ex.dir);
        PP.scheduler.record(card, Object.assign({ source: 'lesson' }, result),
          correct ? undefined : PP.FSRS.Rating.Again);
      }
      // 错题本：普通课程/词库答错记入错题本；错题重练首答正确则移入已攻克
      var isMistakePractice = session.lessonId === 'CUSTOM.mistakes';
      if (ex.wordId && ex.dir) {
        if (!correct) {
          PP.state.recordMistake(ex.wordId, ex.dir, {
            key: ex.mistakeKey || null,
            type: ex.type,
            source: isMistakePractice ? 'mistake-practice' : 'lesson',
            lessonId: session.lessonId
          });
        } else if (isMistakePractice && ex.mistakeKey) {
          PP.state.resolveMistake(ex.mistakeKey);
        }
      }
      if (correct) {
        session.xp += 6;
        session.coins += 2;
        PP.state.awardXp(6, 2, 'lesson-answer');
        PP.audio.success();
      } else {
        PP.audio.fail();
      }
    } else {
      step.state.attempts = (step.state.attempts || 1) + 1;
      if (correct) {
        step.state.correct = true;
        step.state.retrying = false;
        PP.audio.success();
      } else {
        PP.audio.fail();
      }
      // 重试不重复记录 FSRS，不重复发 XP
    }
    PP.state.save();
    E.saveSession(session);
    return {
      correct: correct,
      first: !wasDone,
      explanation: ex.explain || '',
      answer: ex.answerLabel || ex.answer || (ex.accepted && ex.accepted[0]) || '',
      rating: correct ? PP.FSRS.Rating.Good : PP.FSRS.Rating.Again
    };
  };

  E.stepCompleted = function (step) {
    if (!step) return false;
    if (step.kind === 'exercise') return step.state && step.state.correct;
    return true;
  };

  E.sessionProgress = function (session) {
    if (!session || !session.steps.length) return 0;
    return session.index / (session.steps.length - 1);
  };

  E.canFinish = function (session) {
    var wrong = session.answers.filter(function (a) { return !a.correct; });
    var fixed = {};
    session.steps.forEach(function (s) {
      if (s.kind === 'exercise' && s.state && s.state.correct) fixed[s.ex.id] = true;
    });
    return wrong.every(function (a) { return fixed[a.exId]; });
  };

  E.finishLesson = function (session) {
    var lesson = E.resolveLesson(session.lessonId) || mistakesBaseLesson();
    if (!lesson) throw new Error('课程不存在: ' + session.lessonId);
    var prog = st().progress.lessons[session.lessonId] || {};
    var hadCompleted = prog.status === 'done';
    prog.status = 'done';
    prog.completedAt = prog.completedAt || Date.now();
    prog.attempts = (prog.attempts || 0) + 1;
    st().progress.lessons[session.lessonId] = prog;

    var correctFirst = session.answers.filter(function (a) { return a.correct; }).length;
    var total = session.answers.length;
    var accuracy = total ? correctFirst / total : 1;

    var rewardXp = 0, rewardCoins = 0;
    // 词库/收藏词单按“首次完成”发奖；自定义收藏词单每次学习按练习量给少量 XP，避免刷分
    var firstCompletion = !hadCompleted;
    if (lesson.isMistakes) {
      // 错题重练：每天首次完成给一份小奖励，后续只保留答题即时奖励，防止刷分
      var mkey = 'mistakes:' + U.dayKey();
      if (!st().game.rewards[mkey]) {
        rewardXp = 10; rewardCoins = 5;
        PP.state.awardOnce(mkey, rewardXp, rewardCoins, 'mistake-practice');
      }
    } else if (lesson.isDaily) {
      var dkey = 'daily:' + U.dayKey();
      if (!st().game.rewards[dkey]) {
        rewardXp = 15; rewardCoins = 8;
        PP.state.awardOnce(dkey, rewardXp, rewardCoins, 'daily-challenge');
      }
    } else if (lesson.isDeck && lesson.id === 'CUSTOM.favorites') {
      rewardXp = 8;
      rewardCoins = 4;
      PP.state.awardXp(rewardXp, rewardCoins, 'custom-deck');
    } else if (firstCompletion) {
      rewardXp = lesson.isDeck ? 25 : 30;
      rewardCoins = lesson.isDeck ? 15 : 20;
      st().game.rewards['lesson:' + session.lessonId] = Date.now();
      PP.state.awardXp(rewardXp, rewardCoins, lesson.isDeck ? 'deck-complete' : 'lesson-complete');
      PP.state.today().lessons += 1;
      st().stats.totals.lessons += 1;
    } else if (lesson.isDeck) {
      // 重复学习同一词库只给少量练习奖励
      rewardXp = 5; rewardCoins = 2;
      PP.state.awardXp(rewardXp, rewardCoins, 'deck-repeat');
    }
    var unit = C.unitOfLesson(session.lessonId);
    if (unit && E.unitCompleted(unit.id) && !st().progress.units[unit.id]) {
      st().progress.units[unit.id] = { done: true, at: Date.now() };
      st().game.rewards['unit:' + unit.id] = Date.now();
      PP.state.awardXp(80, 60, 'unit-complete');
    }
    var weakWords = [];
    var clearedMap = {};
    session.steps.forEach(function (s) {
      if (s.kind === 'word' && s.state && (s.state.assess === 'unknown' || s.state.assess === 'fuzzy')) weakWords.push(s.wordId);
      if (s.kind === 'exercise' && s.ex && s.ex.roundupFor && s.state && s.state.firstCorrect) clearedMap[s.ex.roundupFor] = true;
    });
    var clearedWordIds = weakWords.filter(function (id) { return !!clearedMap[id]; });
    var remainingWordIds = weakWords.filter(function (id) { return !clearedMap[id]; });
    E.clearSession();
    // 估算学习时长（用于每日进度展示）：按每道题约 10 秒计，至少 60 秒
    var estSec = Math.max(60, Math.round(total * 10));
    PP.state.addStudyTime(estSec);
    var newly = E.checkAchievements();
    PP.state.save(true);
    return {
      lessonId: lesson.id,
      lessonTitle: session.lessonTitle || lesson.title,
      firstCompletion: firstCompletion,
      accuracy: accuracy,
      xp: session.xp + rewardXp,
      coins: session.coins + rewardCoins,
      answers: session.answers.length,
      newAchievements: newly,
      unit: unit,
      weakWords: weakWords.length,
      weakWordIds: weakWords,
      clearedWords: clearedWordIds.length,
      clearedWordIds: clearedWordIds,
      remainingWords: remainingWordIds.length,
      remainingWordIds: remainingWordIds
    };
  };

  /* ---------------- 成就 ---------------- */
  function countDoneLessons(prefix) {
    return Object.keys(st().progress.lessons).filter(function (id) {
      var p = st().progress.lessons[id];
      if (!p || p.status !== 'done') return false;
      if (!C.lessonById(id)) return false; // 自定义词库/收藏/错题重练不计入主线课程数
      return !prefix || id.indexOf(prefix) === 0;
    }).length;
  }

  function achievementMet(def) {
    var s = st();
    var cond = def.condition || {};
    switch (cond.type) {
      case 'lessons': return countDoneLessons(cond.prefix) >= cond.count;
      case 'lesson': return !!(s.progress.lessons[cond.id] && s.progress.lessons[cond.id].status === 'done');
      case 'unit': return E.unitCompleted(cond.id);
      case 'words': return PP.scheduler.knownWords() >= cond.count;
      case 'reviews': return s.stats.totals.reviews >= cond.count;
      case 'streak': return s.game.streak.count >= cond.count;
      case 'xp': return s.game.xp >= cond.count;
      case 'coins': return s.game.coins >= cond.count;
      case 'exam': return (s.exams || []).some(function (e) { return e.score >= (cond.minScore || 60); });
      case 'quest': return !!s.game.quests[cond.id];
      case 'dialogue': return !!s.progress.dialogues[cond.id];
      case 'level': return (s.game.level || 1) >= cond.count;
      default: return false;
    }
  }

  E.checkAchievements = function () {
    var s = st();
    var newly = [];
    (C.achievements || []).forEach(function (def) {
      if (s.game.achievements[def.id]) return;
      if (!achievementMet(def)) return;
      s.game.achievements[def.id] = { at: Date.now() };
      s.game.rewards['ach:' + def.id] = Date.now();
      s.game.xp += def.xp || 20;
      s.game.coins += def.coins || 10;
      newly.push(def);
      PP.audio.coin();
    });
    if (newly.length) PP.state.save();
    return newly;
  };

  E.achievementProgress = function (def) {
    var s = st();
    var cond = def.condition || {};
    if (cond.type === 'lessons') return { cur: countDoneLessons(cond.prefix), max: cond.count };
    if (cond.type === 'words') return { cur: PP.scheduler.knownWords(), max: cond.count };
    if (cond.type === 'reviews') return { cur: s.stats.totals.reviews, max: cond.count };
    if (cond.type === 'streak') return { cur: s.game.streak.count, max: cond.count };
    if (cond.type === 'xp') return { cur: s.game.xp, max: cond.count };
    if (cond.type === 'level') return { cur: s.game.level, max: cond.count };
    return { cur: s.game.achievements[def.id] ? 1 : 0, max: 1 };
  };

  /* ---------------- 任务 / NPC 奖励 ---------------- */
  E.completeQuest = function (questId, xp, coins, itemId) {
    var s = st();
    if (s.game.quests[questId]) return false;
    s.game.quests[questId] = { at: Date.now() };
    s.game.xp += xp || 0;
    s.game.coins += coins || 0;
    if (itemId && s.game.inventory.indexOf(itemId) < 0) s.game.inventory.push(itemId);
    s.game.rewards['quest:' + questId] = Date.now();
    E.checkAchievements();
    PP.state.save(true);
    return true;
  };

  E.awardDialogue = function (dialogueId, xp, coins) {
    var s = st();
    if (s.progress.dialogues[dialogueId] && s.progress.dialogues[dialogueId].done) return false;
    s.progress.dialogues[dialogueId] = { done: true, at: Date.now() };
    PP.state.awardXp(xp || 15, coins || 8, 'dialogue');
    E.checkAchievements();
    PP.state.save();
    return true;
  };

  E.streakStatus = function () {
    var g = st().game;
    if (!g.streak.lastDay) return { alive: false, count: 0 };
    var today = U.dayKey();
    var alive = g.streak.lastDay === today || g.streak.lastDay === U.addDaysKey(today, -1);
    return { alive: alive, count: g.streak.count };
  };

  PP.engine = E;
})();
