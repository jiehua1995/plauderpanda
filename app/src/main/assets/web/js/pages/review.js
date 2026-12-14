/* 页面：每日复习（FSRS 队列） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, S = PP.scheduler, F = PP.FSRS, C = window.PP_CONTENT;
  var h = U.esc;

  var filterDir = 'all';
  var filterTopic = 'all';
  var filterPos = 'all';
  var rq = null; // {queue, idx, ex, card, attempt, feedback, startedAt, reviewed, correct, xp, coins, summary}

  var TOPIC_LABELS = {
    beruf: '职场', reise: '旅行', wohnen: '居住', gesundheit: '健康', behoerde: '办事', umwelt: '环境',
    technik: '科技', medien: '媒体', bildung: '教育', verkehr: '交通', konsum: '消费', gesellschaft: '社会',
    diskussion: '讨论', alltag: '日常', zeit: '时间', finanzen: '财务', kultur: '文化', biografie: '经历',
    allgemein: '通用', zahlen: '数字', familie: '家庭', essen: '饮食', kleidung: '衣物', stadt: '城市'
  };
  var POS_LABELS = { noun: '名词', verb: '动词', adj: '形容词', adv: '副词', phrase: '短语' };

  function wordOfCard(c) { return C.lexicon[c.senseId] || {}; }
  function applyFilters(q) {
    return q.filter(function (c) {
      if (filterDir !== 'all' && c.dir !== filterDir) return false;
      var w = wordOfCard(c);
      if (filterTopic !== 'all' && w.topic !== filterTopic) return false;
      if (filterPos !== 'all' && w.pos !== filterPos) return false;
      return true;
    });
  }

  PP._reviewState = function () { return rq; };

  function dirChip(dir) {
    var d = S.DIRS[dir] || { label: dir, icon: '•' };
    return '<span class="chip">' + d.icon + ' ' + d.label + '</span>';
  }

  function ring(pct, big, small) {
    var r = 64, c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(1, pct)));
    return '<div class="ring"><svg width="168" height="168" viewBox="0 0 168 168">' +
      '<circle cx="84" cy="84" r="' + r + '" fill="none" stroke="var(--cream-2)" stroke-width="14"/>' +
      '<circle cx="84" cy="84" r="' + r + '" fill="none" stroke="var(--bamboo)" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + off + '"/>' +
      '</svg><div class="num"><div><b>' + big + '</b><span>' + small + '</span></div></div></div>';
  }

  PP.registerPage('review', {
    nav: 'review',
    study: true,
    render: function (args, query) {
      if (rq && !rq.summary) return renderSession();
      if (rq && rq.summary) return renderSummary();
      return renderLanding();
    },
    mount: function (root, args, query) {
      if (rq && !rq.summary) { mountSession(root); return; }
      if (rq && rq.summary) {
        var again = root.querySelector('[data-again]');
        if (again) again.addEventListener('click', function () { rq = null; PP.refresh(); });
        var home = root.querySelector('[data-done-home]');
        if (home) home.addEventListener('click', function () { rq = null; location.hash = '#/home'; });
        return;
      }
      root.querySelectorAll('[data-filter]').forEach(function (b) {
        b.addEventListener('click', function () { filterDir = b.getAttribute('data-filter'); PP.refresh(); });
      });
      root.querySelectorAll('[data-filter-topic]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-filter-topic');
          filterTopic = filterTopic === v ? 'all' : v;
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-filter-pos]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-filter-pos');
          filterPos = filterPos === v ? 'all' : v;
          PP.refresh();
        });
      });
      var filterReset = root.querySelector('[data-filter-reset]');
      if (filterReset) filterReset.addEventListener('click', function () {
        filterTopic = 'all'; filterPos = 'all'; PP.refresh();
      });
      var start = root.querySelector('[data-start-review]');
      if (start) start.addEventListener('click', function () {
        var q = applyFilters(S.dailyQueue());
        if (!q.length) { PP.ui.toast('这个筛选暂时没有到期卡片'); return; }
        startQueue(q);
        PP.refresh();
      });
    },
    onBack: function () {
      if (rq && !rq.summary) {
        PP.ui.confirm({ title: '暂停复习？', text: '已完成的卡片已经保存，未完成的会留在到期队列里。', okText: '暂停', cancelText: '继续复习' }).then(function (yes) {
          if (yes) { rq = null; PP.refresh(); }
        });
        return true;
      }
      return false;
    }
  });

  function mistakesCard() {
    var sum = PP.state.mistakeSummary();
    if (!sum.activeCount) {
      return '<div class="card mt-12"><div class="row">' +
        '<span style="width:40px;height:40px;border-radius:13px;background:var(--cream-2);display:grid;place-items:center;font-size:18px;box-shadow:var(--well)">📕</span>' +
        '<div class="grow"><b style="font-size:14px">错题本</b><div class="faint">' +
        (sum.resolvedCount ? '已攻克 ' + sum.resolvedCount + ' 道错题' : '答错的词汇题会自动收集到这里') +
        '</div></div><a class="btn small secondary" href="#/mistakes">查看</a></div></div>';
    }
    var dirs = Object.keys(sum.byDir).map(function (d) {
      var info = S.DIRS[d] || { label: d, icon: '•' };
      return info.icon + ' ' + info.label + ' ' + sum.byDir[d];
    }).join(' · ');
    return '<div class="card mt-12"><div class="row">' +
      '<span style="width:40px;height:40px;border-radius:13px;background:var(--rose-tint);display:grid;place-items:center;font-size:18px;box-shadow:var(--well)">📕</span>' +
      '<div class="grow"><b style="font-size:14px">错题本 · ' + sum.activeCount + ' 道待巩固</b>' +
      '<div class="faint">' + h(dirs) + '</div></div>' +
      '<a class="btn small orange" href="#/mistakes">换题重练</a></div></div>';
  }

  function renderLanding() {
    var due = S.dueCards();
    var byDir = S.dueByDir();
    var today = PP.state.today();
    var target = PP.state.get().profile.dailyMinutes * 60;
    var reviewedToday = S.todayReviewed();
    var pct = Math.min(1, reviewedToday / Math.max(8, due.length + reviewedToday));
    var filtered = applyFilters(due);
    var topicCount = {}, posCount = {};
    due.forEach(function (c) {
      var w = wordOfCard(c);
      if (w.topic) topicCount[w.topic] = (topicCount[w.topic] || 0) + 1;
      if (w.pos) posCount[w.pos] = (posCount[w.pos] || 0) + 1;
    });
    var dueTopics = Object.keys(topicCount).sort(function (a, b) { return topicCount[b] - topicCount[a]; }).slice(0, 8);
    var duePos = ['noun', 'verb', 'adj', 'adv', 'phrase'].filter(function (p) { return posCount[p]; });
    var extraFilters = (dueTopics.length || duePos.length)
      ? '<div class="row wrap mt-8" style="gap:6px;justify-content:center">' +
          '<button class="chip ' + (filterTopic === 'all' && filterPos === 'all' ? 'green' : '') + '" data-filter-reset>主题/词性不限</button>' +
          dueTopics.map(function (t) {
            return '<button class="chip ' + (filterTopic === t ? 'green' : '') + '" data-filter-topic="' + h(t) + '">' + h(TOPIC_LABELS[t] || t) + ' ' + topicCount[t] + '</button>';
          }).join('') +
          duePos.map(function (p) {
            return '<button class="chip ' + (filterPos === p ? 'green' : '') + '" data-filter-pos="' + p + '">' + h(POS_LABELS[p] || p) + ' ' + posCount[p] + '</button>';
          }).join('') +
        '</div>'
      : '';
    var forecast = S.forecast(7);
    var maxF = Math.max(1, Math.max.apply(null, forecast));
    var fcBars = '<div class="row" style="align-items:flex-end;gap:6px;height:64px;margin-top:6px">' + forecast.map(function (n, i) {
      var pctH = Math.max(4, Math.round(n / maxF * 52));
      return '<div class="col center" style="flex:1;align-items:center;gap:3px"><span class="faint" style="font-size:9px">' + (n || '') + '</span>' +
        '<div style="width:66%;height:' + pctH + 'px;border-radius:6px;background:' + (i === 0 ? 'var(--orange)' : 'var(--bamboo)') + '"></div>' +
        '<span class="faint" style="font-size:9px">' + (i === 0 ? '今天' : (i === 1 ? '明天' : i + '天后')) + '</span></div>';
    }).join('') + '</div>';

    if (!due.length) {
      return ui.topbar({ title: '每日复习', sub: 'FSRS 间隔重复' }) +
        ui.empty({
          mood: 'happy',
          title: '今天的到期卡片清空啦',
          text: '算法会根据你的记忆稳定性，在合适的时间把词再带回来。现在去学新课，或自由查阅词典吧。',
          action: '<a class="btn mt-12" href="#/learn">去学习</a>'
        }) +
        mistakesCard() +
        '<div class="card mt-12"><div class="card-title mb-8">未来 7 天到期预测</div>' + fcBars + '</div>' +
        '<div class="card mt-12"><div class="card-title mb-8">今日复习统计</div>' +
        '<div class="stat-grid"><div class="stat-box"><b>' + reviewedToday + '</b><span>今日复习次数</span></div><div class="stat-box"><b>' + Object.keys(PP.state.get().cards).length + '</b><span>总卡片数</span></div><div class="stat-box"><b>' + PP.scheduler.knownWords() + '</b><span>掌握词义</span></div></div></div>';
    }

    return ui.topbar({ title: '每日复习', sub: '先复习到期卡片，再学新内容' }) +
      '<div class="review-hero">' +
        ring(pct, due.length, '张到期') +
        '<p class="muted" style="margin-top:10px">今日已复习 ' + reviewedToday + ' 次 · 目标时长 ' + Math.round(target / 60) + ' 分钟</p>' +
      '</div>' +
      '<div class="pill-row" style="justify-content:center">' +
        '<button class="chip ' + (filterDir === 'all' ? 'green' : '') + '" data-filter="all">全部 ' + due.length + '</button>' +
        Object.keys(S.DIRS).map(function (d) {
          return '<button class="chip ' + (filterDir === d ? 'green' : '') + '" data-filter="' + d + '">' + S.DIRS[d].icon + ' ' + S.DIRS[d].label + ' ' + (byDir[d] || 0) + '</button>';
        }).join('') +
      '</div>' +
      extraFilters +
      '<button class="btn block mt-16" data-start-review ' + (filtered.length ? '' : 'disabled') + '>' + (filtered.length ? '开始复习 ' + filtered.length + ' 张' : '当前筛选暂无到期') + '</button>' +
      '<div class="tip mt-12"><span class="ic">🧠</span><span>每答完一张卡，你会看到自动建议的记忆评分（Again/Hard/Good/Easy）和预计间隔，可以手动修正。答错会缩短间隔并给解释，不会扣血。</span></div>' +
      mistakesCard() +
      '<div class="card mt-16"><div class="card-title mb-8">未来 7 天到期预测</div>' + fcBars + '</div>' +
      '<div class="card mt-12"><div class="card-title mb-8">按技能看掌握情况</div>' +
        Object.keys(S.DIRS).map(function (d) {
          var cards = Object.keys(PP.state.get().cards).map(function (k) { return PP.state.get().cards[k]; }).filter(function (c) { return c.dir === d; });
          var inReview = cards.filter(function (c) { return c.state === F.State.Review; }).length;
          return '<div class="row" style="margin-top:8px"><span style="width:104px;font-size:12px">' + S.DIRS[d].icon + ' ' + S.DIRS[d].label + '</span>' +
            '<div class="grow">' + ui.progress(cards.length ? Math.round(inReview / cards.length * 100) : 0, 'thin') + '</div>' +
            '<span class="faint" style="width:46px;text-align:right">' + inReview + '/' + cards.length + '</span></div>';
        }).join('') +
      '</div>';
  }

  function startQueue(queue) {
    rq = {
      queue: queue,
      idx: 0,
      reviewed: 0,
      correct: 0,
      xp: 0,
      coins: 0,
      startedAt: Date.now(),
      summary: null,
      attempt: {},
      feedback: null,
      ex: null,
      card: null,
      stepStart: Date.now()
    };
    prepareCard();
  }

  function prepareCard() {
    if (!rq) return;
    if (rq.idx >= rq.queue.length) {
      rq.summary = {
        reviewed: rq.reviewed,
        correct: rq.correct,
        xp: rq.xp,
        coins: rq.coins,
        seconds: Math.round((Date.now() - rq.startedAt) / 1000),
        dueLeft: S.dueCount()
      };
      PP.state.addStudyTime(Math.max(20, rq.summary.seconds));
      rq.card = null; rq.ex = null;
      return;
    }
    var card = rq.queue[rq.idx];
    // 跳过期间已被其他路径复习掉的卡
    rq.card = card;
    var word = C.lexicon[card.senseId];
    rq.ex = E.makeCardExercise(word, card.dir, card.id + ':' + card.reps + ':' + rq.idx);
    rq.attempt = { startedAt: Date.now() };
    rq.feedback = null;
  }

  function renderSession() {
    if (rq.summary) return renderSummary();
    var card = rq.card;
    var ex = rq.ex;
    var word = C.lexicon[card.senseId];
    if (!ex || !word) {
      rq.idx += 1; prepareCard();
      if (rq.summary) return renderSummary();
      card = rq.card; ex = rq.ex; word = C.lexicon[card.senseId];
    }
    var dir = S.DIRS[card.dir] || { label: card.dir, icon: '•' };
    var answered = !!rq.feedback;
    var ctx = { answered: answered, state: rq.attempt, userAnswer: rq.attempt.userAnswer };
    var html = '<div class="lesson-top">' +
      '<button class="close" data-pause aria-label="暂停">×</button>' +
      '<div class="bar">' + ui.progress(Math.round(rq.idx / Math.max(1, rq.queue.length) * 100), 'orange') + '</div>' +
      '<span class="faint">' + (rq.idx + 1) + ' / ' + rq.queue.length + '</span></div>' +
      '<div class="stage" data-ex>' +
      '<div class="counter-row"><span>' + dir.icon + ' ' + dir.label + '</span><span>卡片 ' + (card.reps + 1) + ' 次复习</span></div>' +
      PP.exUI.render(ex, ctx);

    if (!answered) {
      html += '<p class="faint center mt-16">答完后可修正记忆评分</p>';
    } else {
      var res = rq.feedback;
      var suggested = res.suggested;
      var preview = F.preview(card, Date.now());
      html += '<div aria-live="polite" class="feedback ' + (res.correct ? 'ok' : 'no') + '">' +
        '<h4>' + (res.correct ? '✅ 答对了' : '❌ 答错了') + (res.hints ? '（用了提示）' : '') + '</h4>' +
        (res.explain ? '<p>' + h(res.explain) + '</p>' : '') +
        (!res.correct ? '<div class="answer">正确答案：' + h(res.answer) + '</div>' : '') +
        '</div>' +
        '<div class="card flat mt-12" style="background:var(--cream-2);border:none">' +
        '<div class="card-title mb-8">这张卡记得怎么样？<span class="faint" style="font-weight:500;margin-left:auto;font-size:11px">已按表现建议</span></div>' +
        '<div class="rating-row">' +
        ratingBtn(1, 'Again', '忘了', preview[1], suggested === 1) +
        ratingBtn(2, 'Hard', '很吃力', preview[2], suggested === 2) +
        ratingBtn(3, 'Good', '记得', preview[3], suggested === 3) +
        ratingBtn(4, 'Easy', '太简单', preview[4], suggested === 4) +
        '</div></div>';
    }
    html += '</div>';
    return html;
  }

  function ratingBtn(r, label, zh, pv, suggested) {
    var interval = pv.minutes < 60 ? (pv.minutes <= 1 ? '1 分钟' : pv.minutes + ' 分钟') :
      (pv.minutes < 1440 ? Math.round(pv.minutes / 60) + ' 小时' : U.fmtInterval(Math.round(pv.minutes / 1440)));
    return '<button class="r' + r + (suggested ? ' suggested' : '') + '" data-rate="' + r + '">' + label +
      '<small>' + zh + ' · ' + interval + '</small>' + (suggested ? '<small style="color:var(--bamboo-deep)">建议</small>' : '') + '</button>';
  }

  function renderSummary() {
    var s = rq.summary;
    var acc = s.reviewed ? Math.round(s.correct / s.reviewed * 100) : 0;
    return '<div class="stage">' +
      '<div class="result-hero"><img src="' + ui.mascot('proud') + '" alt="">' +
      '<h2>复习完成！</h2><p>首答正确率 ' + acc + '% · 用时 ' + Math.max(1, Math.round(s.seconds / 60)) + ' 分钟</p></div>' +
      '<div class="result-stats">' +
        '<div class="b"><b>' + s.reviewed + '</b><span>复习卡片</span></div>' +
        '<div class="b"><b>+' + s.xp + '</b><span>XP</span></div>' +
        '<div class="b"><b>+' + s.coins + '</b><span>金币</span></div>' +
      '</div>' +
      (s.dueLeft > 0 ? '<div class="card mt-16"><div class="card-title mb-8">还有 ' + s.dueLeft + ' 张到期</div><p class="muted">今天的时间预算差不多用完了，剩下的会留到下次。想要更多复习可以在设置里调高每日时长。</p><button class="btn block secondary mt-12" data-again>再复习一组</button></div>' :
        '<div class="card mt-16"><div class="card-title mb-8">到期卡片已清空</div><p class="muted">明天见，或者现在去学新课。</p></div>') +
      '<div class="btn-row mt-16"><button class="btn secondary" data-again>再看看</button><button class="btn" data-done-home>回到主页</button></div>' +
    '</div>';
  }

  function mountSession(root) {
    var pause = root.querySelector('[data-pause]');
    if (pause) pause.addEventListener('click', function () {
      PP.ui.confirm({ title: '暂停复习？', text: '已完成的卡片已保存，未完成的留在到期队列。', okText: '暂停', cancelText: '继续' }).then(function (yes) {
        if (yes) { rq = null; PP.refresh(); }
      });
    });
    if (!rq || rq.summary) return;
    if (!rq.feedback) {
      PP.exUI.mount(root, rq.ex, {
        state: rq.attempt,
        onSelect: function (v) { submitReview(v, {}); },
        onSubmit: function (v, m) { submitReview(v, m || {}); }
      });
    } else {
      root.querySelectorAll('[data-rate]').forEach(function (b) {
        b.addEventListener('click', function () {
          commitRating(Number(b.getAttribute('data-rate')));
        });
      });
      var lastRate = root.querySelector('[data-rate].suggested');
      // 延迟自动滚动到评分区（用户可修正）
      var rr = root.querySelector('.rating-row');
      if (rr && rr.scrollIntoView) { try { rr.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }
      void lastRate;
    }
  }

  function submitReview(response, meta) {
    var ex = rq.ex;
    var correct = E.grade(ex, response);
    var elapsed = Date.now() - (rq.attempt.startedAt || Date.now());
    var hints = meta.hints || 0;
    var result = {
      correct: correct,
      hints: hints,
      revealed: !!meta.revealed,
      elapsedMs: elapsed,
      source: 'review'
    };
    var suggested = F.suggestRating(result);
    // 拼写/选择类答对且极快不建议 Easy，避免乱点变 Easy
    if (suggested === F.Rating.Easy) suggested = F.Rating.Good;
    if (correct) PP.audio.success(); else PP.audio.fail();
    rq.attempt.userAnswer = response;
    rq.attempt.selected = response;
    rq.attempt.hints = hints;
    rq.feedback = {
      correct: correct,
      hints: hints,
      explain: ex.explain || '',
      answer: ex.answerLabel || ex.answer || (ex.accepted && ex.accepted[0]) || '',
      suggested: suggested,
      result: result
    };
    PP.refresh();
  }

  function commitRating(rating) {
    if (!rq || !rq.card || !rq.feedback) return;
    var res = rq.feedback.result;
    S.record(rq.card, res, rating);
    if (!res.correct && rq.card) {
      PP.state.recordMistake(rq.card.senseId, rq.card.dir, {
        type: rq.ex && rq.ex.type,
        source: 'review'
      });
    }
    rq.reviewed += 1;
    if (res.correct) rq.correct += 1;
    var today = PP.state.today();
    if (today.xp < 800) {
      var xp = res.correct ? 8 : 3;
      var coins = res.correct ? 3 : 1;
      rq.xp += xp; rq.coins += coins;
      PP.state.awardXp(xp, coins, 'review');
    }
    rq.idx += 1;
    prepareCard();
    PP.state.save();
    E.checkAchievements();
    PP.refresh();
  }
})();
