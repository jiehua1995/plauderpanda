/* 学习统计：基于状态快照的纯函数（热力图、连续学习、到期预测、技能方向） */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;

  var DIR_ORDER = ['recognition', 'listening', 'production', 'article', 'context'];
  var A = {};

  /* 每日活跃等级：0 无记录；1 有学习；2 ≥5 分钟；3 ≥15 分钟；4 ≥30 分钟 */
  A.levelOf = function (seconds, answers) {
    var sec = seconds || 0;
    if (!(sec > 0) && !(answers > 0)) return 0;
    if (sec >= 1800) return 4;
    if (sec >= 900) return 3;
    if (sec >= 300) return 2;
    return 1;
  };

  /* 过去 12 周（周一为一周起点），每周 7 天；今天之后的格子标记为 future */
  A.heatmap = function (st, now) {
    var t = now === undefined ? Date.now() : now;
    var today = new Date(t);
    today.setHours(0, 0, 0, 0);
    var dow = (today.getDay() + 6) % 7; // 0 = 周一
    var start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dow - 11 * 7);
    var days = (st && st.stats && st.stats.days) || {};
    var weeks = [];
    var totalActive = 0, totalSeconds = 0;

    for (var w = 0; w < 12; w++) {
      var col = [];
      for (var d = 0; d < 7; d++) {
        var dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
        var key = U.dayKey(dt.getTime());
        if (dt.getTime() > today.getTime()) {
          col.push({ key: key, future: true, level: 0, seconds: 0, answers: 0, xp: 0 });
          continue;
        }
        var info = days[key] || {};
        var level = A.levelOf(info.seconds || 0, info.answers || 0);
        if (level > 0) totalActive += 1;
        totalSeconds += info.seconds || 0;
        col.push({
          key: key, future: false, level: level,
          seconds: info.seconds || 0, answers: info.answers || 0, xp: info.xp || 0
        });
      }
      weeks.push(col);
    }
    return { weeks: weeks, totalActive: totalActive, totalSeconds: totalSeconds, todayKey: U.dayKey(t) };
  };

  /* 连续学习：最后学习日不是今天或昨天时，当前连续天数显示为 0（不惩罚，只是如实显示） */
  A.streak = function (st, now) {
    var t = now === undefined ? Date.now() : now;
    var g = (st && st.game && st.game.streak) || {};
    var today = new Date(t);
    today.setHours(0, 0, 0, 0);
    var yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    var todayKey = U.dayKey(today.getTime());
    var yKey = U.dayKey(yesterday.getTime());
    var active = g.lastDay === todayKey || g.lastDay === yKey;
    return {
      count: active ? (g.count || 0) : 0,
      best: g.best || 0,
      studiedToday: g.lastDay === todayKey,
      lastDay: g.lastDay || null
    };
  };

  /* 未来 n 天到期预测：第 0 天包含已到期/逾期卡片（与 scheduler.forecast 口径一致） */
  A.forecast = function (st, now, n) {
    var count = n || 7;
    var t = now === undefined ? Date.now() : now;
    var today = new Date(t);
    today.setHours(0, 0, 0, 0);
    var cards = (st && st.cards) || {};
    var weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    var out = [];
    for (var d = 0; d < count; d++) {
      var from = new Date(today.getFullYear(), today.getMonth(), today.getDate() + d);
      var to = new Date(today.getFullYear(), today.getMonth(), today.getDate() + d + 1);
      var fromTs = from.getTime(), toTs = to.getTime(), num = 0;
      for (var k in cards) {
        var due = cards[k].due;
        if (d === 0) { if (due < toTs) num += 1; }
        else if (due >= fromTs && due < toTs) num += 1;
      }
      out.push({
        ts: fromTs,
        label: d === 0 ? '今天' : d === 1 ? '明天' : weekdays[from.getDay()],
        date: (from.getMonth() + 1) + '/' + from.getDate(),
        count: num
      });
    }
    return out;
  };

  /* 技能方向统计：卡片数、已掌握、学习中、复习正确率 */
  A.skillStats = function (st) {
    var F = PP.FSRS;
    var cards = (st && st.cards) || {};
    var logs = (st && st.logs) || [];
    var map = {};
    function ensure(dir) {
      if (!map[dir]) map[dir] = { dir: dir, total: 0, mastered: 0, learning: 0, reviews: 0, correct: 0 };
      return map[dir];
    }
    DIR_ORDER.forEach(ensure);
    for (var k in cards) {
      var c = cards[k];
      var s = ensure(c.dir);
      s.total += 1;
      var mastered = c.state === F.State.Review && (c.reps || 0) >= 3 && (c.stability || 0) >= 21;
      if (mastered) s.mastered += 1;
      else if ((c.reps || 0) > 0) s.learning += 1;
    }
    for (var i = 0; i < logs.length; i++) {
      var l = logs[i];
      if (!map[l.dir]) continue;
      map[l.dir].reviews += 1;
      if (l.correct) map[l.dir].correct += 1;
    }
    return DIR_ORDER.map(function (d) {
      var s = map[d];
      s.accuracy = s.reviews ? Math.round(s.correct / s.reviews * 100) : null;
      s.masteryPct = s.total ? Math.round(s.mastered / s.total * 100) : 0;
      return s;
    });
  };

  /* 总览：累计时长、作答、正确率、卡片与到期数 */
  A.overview = function (st, now) {
    var t = now === undefined ? Date.now() : now;
    var F = PP.FSRS;
    var totals = (st && st.stats && st.stats.totals) || {};
    var cards = (st && st.cards) || {};
    var totalCards = 0, reviewCards = 0, dueNow = 0;
    for (var k in cards) {
      var c = cards[k];
      totalCards += 1;
      if (c.state === F.State.Review) reviewCards += 1;
      if (c.due <= t) dueNow += 1;
    }
    var answers = totals.answers || 0;
    return {
      seconds: totals.seconds || 0,
      minutes: Math.round((totals.seconds || 0) / 60),
      answers: answers,
      accuracy: answers ? Math.round((totals.correct || 0) / answers * 100) : null,
      xp: totals.xp || 0,
      totalCards: totalCards,
      reviewCards: reviewCards,
      dueNow: dueNow,
      streak: A.streak(st, t)
    };
  };

  /* 本周（最近 7 天）学习周报：用于统计页“本周学习周报”卡片，纯函数 */
  A.weeklyReport = function (st, now) {
    var t = now === undefined ? Date.now() : now;
    var days = (st && st.stats && st.stats.days) || {};
    var today = new Date(t);
    today.setHours(0, 0, 0, 0);
    var out = { days: 7, activeDays: 0, seconds: 0, minutes: 0, answers: 0, correct: 0, accuracy: null, newCards: 0, xp: 0, coins: 0, prevSeconds: 0, deltaMinutes: null };
    for (var i = 0; i < 14; i++) {
      var dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      var info = days[U.dayKey(dt.getTime())] || {};
      var sec = info.seconds || 0, ans = info.answers || 0;
      if (i < 7) {
        out.seconds += sec;
        out.answers += ans;
        out.correct += info.correct || 0;
        out.newCards += info.newCards || 0;
        out.xp += info.xp || 0;
        out.coins += info.coins || 0;
        if (sec > 0 || ans > 0) out.activeDays += 1;
      } else {
        out.prevSeconds += sec;
      }
    }
    out.minutes = Math.round(out.seconds / 60);
    out.accuracy = out.answers ? Math.round(out.correct / out.answers * 100) : null;
    out.deltaMinutes = Math.round((out.seconds - out.prevSeconds) / 60);
    return out;
  };

  PP.analytics = A;
})();
