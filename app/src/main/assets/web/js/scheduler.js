/* 复习队列与卡片记录（FSRS 之上的一层） */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;
  var F = PP.FSRS;
  var S = null;

  var SC = {};

  function state() { return PP.state.get(); }

  SC.DIRS = {
    recognition: { label: '看词识义', icon: '👀' },
    listening: { label: '听音辨义', icon: '👂' },
    production: { label: '主动拼写', icon: '✍️' },
    article: { label: '冠词性别', icon: '🔤' },
    context: { label: '语境运用', icon: '💬' }
  };

  SC.key = function (senseId, dir) { return senseId + '::' + dir; };

  SC.ensureCard = function (senseId, dir, now) {
    var st = state();
    var key = SC.key(senseId, dir);
    if (st.cards[key]) return st.cards[key];
    // 记录今日新学词（按词义计，而非按卡片数），用于每日新词上限
    var hadAny = false;
    for (var k in st.cards) { if (st.cards[k].senseId === senseId) { hadAny = true; break; } }
    var base = F.newCard({ now: now || Date.now() });
    var card = {
      id: key,
      senseId: senseId,
      dir: dir,
      state: base.state,
      step: base.step,
      stability: base.stability,
      difficulty: base.difficulty,
      due: base.due,
      lastReview: base.lastReview,
      reps: 0,
      lapses: 0,
      createdAt: now || Date.now(),
      algorithmVersion: base.algorithmVersion,
      paramsVersion: base.paramsVersion
    };
    st.cards[key] = card;
    var day = PP.state.today();
    day.newCards = (day.newCards || 0) + 1;
    if (!hadAny) {
      day.newWordIds = day.newWordIds || [];
      if (day.newWordIds.indexOf(senseId) < 0) day.newWordIds.push(senseId);
    }
    return card;
  };

  SC.cardsForWord = function (senseId) {
    var st = state();
    var out = [];
    for (var k in st.cards) {
      if (st.cards[k].senseId === senseId) out.push(st.cards[k]);
    }
    return out;
  };

  SC.dueCards = function (now) {
    var st = state();
    var t = now || Date.now();
    var out = [];
    for (var k in st.cards) {
      var c = st.cards[k];
      if (c.due <= t) out.push(c);
    }
    out.sort(function (a, b) { return a.due - b.due; });
    return out;
  };

  SC.dueCount = function () {
    return SC.dueCards().length;
  };

  SC.dueByDir = function () {
    var out = {};
    SC.dueCards().forEach(function (c) { out[c.dir] = (out[c.dir] || 0) + 1; });
    return out;
  };

  SC.secondsLeftToday = function () {
    var p = state().profile;
    var target = (p.dailyMinutes || 10) * 60;
    return Math.max(0, target - PP.state.today().seconds);
  };

  SC.dailyQueue = function (max) {
    var due = SC.dueCards();
    var cap = max || Math.max(6, Math.ceil(SC.secondsLeftToday() / 14));
    cap = Math.min(cap, 80);
    // 交错：相邻卡片避免同一个词，降低答案泄露
    var ordered = [];
    var buckets = {};
    due.forEach(function (c) { (buckets[c.senseId] = buckets[c.senseId] || []).push(c); });
    var keys = Object.keys(buckets);
    var lastSense = null;
    while (ordered.length < cap) {
      var added = false;
      keys = U.shuffle(keys);
      for (var i = 0; i < keys.length && ordered.length < cap; i++) {
        var k = keys[i];
        var list = buckets[k];
        if (!list.length) continue;
        if (k === lastSense && keys.length > 1) continue;
        var card = list.shift();
        ordered.push(card);
        lastSense = k;
        added = true;
      }
      if (!added) break;
    }
    return ordered;
  };

  SC.record = function (card, result, ratingOverride) {
    var st = state();
    var now = Date.now();
    var rating = ratingOverride || F.suggestRating(result);
    var prev = {
      state: card.state, step: card.step, stability: card.stability,
      difficulty: card.difficulty, due: card.due, lastReview: card.lastReview
    };
    var next = F.schedule(card, rating, now);
    card.state = next.state;
    card.step = next.step;
    card.stability = next.stability;
    card.difficulty = next.difficulty;
    card.due = next.due;
    card.lastReview = next.lastReview;
    card.algorithmVersion = next.algorithmVersion;
    card.paramsVersion = next.paramsVersion;
    card.reps = (card.reps || 0) + 1;
    if (rating === F.Rating.Again) card.lapses = (card.lapses || 0) + 1;

    st.logs.push({
      cardId: card.id,
      senseId: card.senseId,
      dir: card.dir,
      ts: now,
      rating: rating,
      correct: !!result.correct,
      hints: result.hints || 0,
      elapsedMs: result.elapsedMs || 0,
      source: result.source || 'review',
      prev: prev,
      next: { state: card.state, stability: card.stability, difficulty: card.difficulty, due: card.due },
      algorithm: F.ALGORITHM_VERSION
    });
    if (st.logs.length > 6000) st.logs = st.logs.slice(-4000);
    st.stats.totals.reviews += 1;
    PP.state.today().reviews += 1;
    // 词卡自评只用于安排复习，不计入“作答/正确率”统计
    if (result.source !== 'self-assess') PP.state.recordAnswer(!!result.correct);
    return { rating: rating, card: card };
  };

  /* 掌握度：按方向分别统计，不把一种成功冒充全部学会 */
  SC.masteryOf = function (senseId) {
    var cards = SC.cardsForWord(senseId);
    var out = {};
    cards.forEach(function (c) {
      var m = 0;
      if (c.state === F.State.Review) {
        if (c.reps >= 3 && c.stability >= 21) m = 2;
        else m = 1;
      } else if (c.reps > 0) m = 0.5;
      out[c.dir] = m;
    });
    return out;
  };

  SC.masteryScore = function (senseId) {
    var m = SC.masteryOf(senseId);
    var vals = Object.keys(m).map(function (k) { return m[k]; });
    if (!vals.length) return 0;
    return vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
  };

  SC.knownWords = function () {
    var st = state();
    var bySense = {};
    for (var k in st.cards) {
      var c = st.cards[k];
      var s = bySense[c.senseId] || (bySense[c.senseId] = { strength: 0, dirs: 0 });
      if (c.state === F.State.Review) s.strength += 1;
      if (c.reps > 0) s.dirs += 1;
    }
    var n = 0;
    for (var k2 in bySense) {
      if (bySense[k2].strength >= 2) n += 1;
    }
    return n;
  };

  SC.forecast = function (days) {
    var st = state();
    var out = [];
    var start = new Date();
    start.setHours(0, 0, 0, 0);
    for (var d = 0; d < days; d++) {
      var from = start.getTime() + d * 86400000;
      var to = from + 86400000;
      var n = 0;
      for (var k in st.cards) {
        var due = st.cards[k].due;
        if (d === 0) { if (due < to) n++; }
        else if (due >= from && due < to) n++;
      }
      out.push(n);
    }
    return out;
  };

  SC.todayReviewed = function () {
    var st = state();
    var start = new Date(); start.setHours(0, 0, 0, 0);
    var n = 0;
    for (var i = st.logs.length - 1; i >= 0; i--) {
      if (st.logs[i].ts < start.getTime()) break;
      n++;
    }
    return n;
  };

  PP.scheduler = SC;
})();
