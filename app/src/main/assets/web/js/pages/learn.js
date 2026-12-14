/* 页面：课程目录与课程播放器 */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, C = window.PP_CONTENT;
  var h = U.esc;

  var LEVEL_TABS = ['L0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var catalogLevel = 'L0';

  PP.registerPage('learn', {
    nav: 'learn',
    render: function () {
      var st = PP.state.get();
      var next = E.nextLesson();
      if (next && st.progress.lessons[next.id] && st.progress.lessons[next.id].status === 'started') {
        catalogLevel = next.level;
      } else if (!st.flags.catalogTouched && next && next.level) {
        catalogLevel = next.level;
      }
      var units = C.units.filter(function (u) { return u.level === catalogLevel; });
      var body = '';
      if (catalogLevel === 'L0' || catalogLevel === 'A1') {
        body = units.map(function (u) { return unitCard(u); }).join('');
      } else {
        body = ui.empty({
          mood: 'think',
          title: catalogLevel + ' 内容正在制作中',
          text: '课程框架已预留到 C2，但 ' + catalogLevel + ' 尚未编写，不会用空课程冒充完成。目前可用：L0 发音 20 课与 A1 全部 10 个单元 100 课。'
        });
      }
      var doneCount = Object.keys(st.progress.lessons).filter(function (id) { return C.lessonById(id) && st.progress.lessons[id].status === 'done'; }).length;
      return ui.topbar({ title: '学习', sub: '已完成 ' + doneCount + ' / ' + C.lessons.length + ' 课' }) +
        '<div class="pill-row">' + LEVEL_TABS.map(function (lv) {
          var has = C.units.some(function (u) { return u.level === lv; });
          return '<button class="chip ' + (catalogLevel === lv ? 'green' : '') + '" data-level="' + lv + '">' + lv + (has ? '' : ' · 筹备中') + '</button>';
        }).join('') + '</div>' +
        (catalogLevel === 'A1' ? '<div class="tip mt-8"><span class="ic">🐼</span><span>A1 共 10 个单元、100 课。每个单元第 10 课是“综合挑战”，建议按顺序学，也可以直接点开任意已解锁单元里的课。</span></div>' : '') +
        (catalogLevel === 'L0' ? '<div class="card tight mt-12 row"><span style="font-size:22px">🗣️</span><div class="grow"><b style="font-size:14px">想练好发音？</b><div class="faint">嘴形图示 · 最小对立词 · 慢速跟读 · 本地录音</div></div><a class="btn small blue" href="#/pron">发音教室</a></div>' : '') +
        '<div class="card tight mt-12 row"><span style="font-size:22px">🎴</span><div class="grow"><b style="font-size:14px">想按主题自由背词？</b><div class="faint">12 个主题词库 · 收藏词单 · 每日新词上限可调</div></div><a class="btn small orange" href="#/vocab">词汇专项</a></div>' +
        '<div class="col mt-12" style="gap:14px">' + body + '</div>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-level]').forEach(function (b) {
        b.addEventListener('click', function () {
          catalogLevel = b.getAttribute('data-level');
          PP.state.get().flags.catalogTouched = true;
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-unit-toggle]').forEach(function (b) {
        b.addEventListener('click', function () {
          var card = b.closest('.unit-card');
          var list = card.querySelector('.lesson-list');
          var hidden = list.style.display === 'none';
          list.style.display = hidden ? '' : 'none';
        });
      });
    }
  });

  function unitCard(u) {
    var prog = E.unitProgress(u.id);
    var unlocked = E.unitUnlocked(u.id);
    var doneN = u.lessonIds.filter(function (id) { var p = PP.state.get().progress.lessons[id]; return p && p.status === 'done'; }).length;
    var rows = u.lessonIds.map(function (id) {
      var l = C.lessonById(id);
      var status = E.lessonStatus(id);
      var stCls = status === 'done' ? 'done' : (status === 'locked' ? 'locked' : (status === 'started' ? 'next' : ''));
      var icon = status === 'done' ? '✓' : (status === 'locked' ? '🔒' : (status === 'started' ? '▶' : (l.index)));
      return '<button class="lesson-row ' + stCls + '" data-lesson="' + id + '">' +
        '<span class="st">' + icon + '</span>' +
        '<span class="grow"><b>' + h(l.title) + '</b><span>' + h(l.titleDe) + ' · ' + l.minutes + ' 分钟' + (status === 'locked' ? ' · 需先完成上一单元' : '') + '</span></span>' +
        '<span class="chev" style="color:var(--ink-faint)">' + ui.icon('chevron') + '</span></button>';
    }).join('');
    return '<div class="card unit-card">' +
      '<div class="unit-head">' +
        '<span class="num">' + (u.level === 'L0' ? 'L0' : 'U' + (u.index < 10 ? '0' + u.index : u.index)) + '</span>' +
        '<div class="grow"><b>' + h(u.title) + '</b><span>' + h(u.titleDe) + ' · ' + doneN + '/' + u.lessonIds.length + ' 课' + (unlocked ? '' : ' · 未解锁') + '</span>' +
        '<div class="mt-8">' + ui.progress(Math.round(prog * 100)) + '</div></div>' +
        '<button class="icon-btn" data-unit-toggle aria-label="展开或收起">▾</button>' +
      '</div>' +
      '<div class="lesson-list">' + rows + '</div>' +
    '</div>';
  }

  /* 点击课程行的全局委托（避免每页重复绑定） */
  document.addEventListener('click', function (e) {
    var row = e.target.closest('[data-lesson]');
    if (!row) return;
    var id = row.getAttribute('data-lesson');
    var status = E.lessonStatus(id);
    if (status === 'locked') {
      var lesson = C.lessonById(id);
      var unit = C.unitOfLesson(id);
      PP.ui.toast('先完成上一单元即可解锁（' + (unit ? unit.title : '') + '）');
      return;
    }
    if (PP.ui.closeTopOverlay) PP.ui.closeTopOverlay();
    location.hash = '#/lesson/' + id;
  });

  /* 调试/自动化测试钩子：只读当前课程会话（不改变学习逻辑） */
  PP._lessonSession = function () { return session; };

  /* ================= 课程播放器 ================= */
  var session = null;
  var attempt = {};
  var feedback = null;
  var result = null;
  var stepStart = 0;
  var finished = false;

  function currentLessonId(args) {
    return args && args[0];
  }

  PP.registerPage('lesson', {
    nav: false,
    study: true,
    render: function (args, query) {
      var lessonId = currentLessonId(args);
      var lesson = E.resolveLesson(lessonId);
      if (!lesson) return ui.topbar({ title: '课程不存在', back: true }) + ui.empty({ title: '没有找到这节课', text: '可能内容包版本不一致。' });

      var activeSnap = PP.state.get().activeSession;
      if (!session || session.lessonId !== lessonId || (activeSnap && activeSnap.id !== session.id)) {
        session = E.startLesson(lessonId, false);
        attempt = {};
        feedback = null;
        result = null;
        finished = false;
        stepStart = Date.now();
      }
      var step = E.currentStep(session);
      if (step.kind === 'done' && !finished) {
        finished = true;
        result = E.finishLesson(session);
        PP.audio.coin();
      }
      var idx = session.index;
      var total = session.steps.length - 1;
      var pct = Math.round(idx / Math.max(1, total) * 100);

      var header = '<div class="lesson-top">' +
        '<button class="close" data-exit aria-label="退出课程">×</button>' +
        '<div class="bar">' + ui.progress(pct) + '</div>' +
        '<span class="faint">' + (step.kind === 'done' ? '完成' : (idx + 1) + ' / ' + total) + '</span>' +
      '</div>';

      if (step.kind === 'done') return header + renderDone(lesson, result);
      if (step.kind === 'intro') return header + renderIntro(lesson);
      if (step.kind === 'teach') return header + renderTeach(lesson, step);
      if (step.kind === 'story') return header + renderStory(lesson, step);
      if (step.kind === 'word') return header + renderWord(lesson, step);
      if (step.kind === 'exercise') return header + renderExercise(lesson, step);
      return header + '<div class="stage"><p>未知步骤</p></div>';
    },
    mount: function (root, args, query) {
      var lessonId = currentLessonId(args);
      var lesson = E.resolveLesson(lessonId);
      if (!lesson || !session) return;
      var step = E.currentStep(session);

      var exitBtn = root.querySelector('[data-exit]');
      if (exitBtn) exitBtn.addEventListener('click', function () {
        PP.ui.confirm({ title: '暂时离开这节课？', text: '进度会自动保存，下次可以从主页或课程目录继续。', okText: '离开', cancelText: '继续学习' }).then(function (yes) {
          if (yes) { E.saveSession(session); location.hash = '#/home'; }
        });
      });

      var nextBtn = root.querySelector('[data-next]');
      if (nextBtn) nextBtn.addEventListener('click', goNext);
      var startBtn = root.querySelector('[data-start]');
      if (startBtn) startBtn.addEventListener('click', goNext);
      var retryBtn = root.querySelector('[data-retry]');
      if (retryBtn) retryBtn.addEventListener('click', function () {
        var stp = session.steps[session.index];
        stp.state = stp.state || {};
        stp.state.retrying = true;
        attempt = {};
        feedback = null;
        stepStart = Date.now();
        PP.refresh();
      });
      var giveup = root.querySelector('[data-giveup]');
      if (giveup) giveup.addEventListener('click', function () {
        var st = session.steps[session.index];
        st.state = st.state || { attempts: 1 };
        st.state.correct = true;
        PP.state.save();
        E.saveSession(session);
        feedback = Object.assign({}, feedback || {}, { shownAnswer: true, correct: false });
        attempt.answered = true;
        PP.refresh();
      });

      if (step.kind === 'exercise') mountExercise(root, lesson, step);
      if (step.kind === 'word') {
        var w = C.lexicon[step.wordId];
        if (!w) return;
        // 进入词汇卡时注册卡片（幂等）
        E.registerWordCards(session, step.wordId);
        // 自动播报一次？不自动，避免打扰
      }
    }
  });

  function goNext() {
    var step = E.currentStep(session);
    if (step.kind === 'done') return;
    if (step.kind === 'exercise') {
      var st = step.state;
      if (!st || !st.correct) { PP.ui.toast('先答对这道题，或点“查看答案”'); return; }
    }
    var next = E.advance(session);
    attempt = {};
    feedback = null;
    stepStart = Date.now();
    if (next.kind === 'done' && !finished) {
      finished = true;
      result = E.finishLesson(session);
      PP.audio.coin();
    }
    PP.refresh();
  }

  function reviewBadgeForLesson(lesson) {
    if (!PP.review) return '';
    if (C.lessonById(lesson.id)) return PP.review.badge('lesson', lesson.id);
    if (lesson.isDeck && C.deckById(lesson.id)) return PP.review.badge('deck', lesson.id);
    return '';
  }

  function renderIntro(lesson) {
    var unit = C.unitOfLesson(lesson.id);
    var isM = !!lesson.isMistakes;
    var wcount = isM ? (lesson.exercises || []).length : (lesson.words ? lesson.words.length : 0);
    var titleText = (session && session.lessonTitle) ? session.lessonTitle : lesson.title;
    var flowText = isM
      ? '每道题只练你答错过的词，并会换一种技能方向或例句语境；首答正确即移入“已攻克”，答错可以重试，不扣分也不掉血。'
      : '先看要点讲解 → 认识词汇（点喇叭可听发音）→ 穿插小练习 → ' + (lesson.dialogue ? '情景对话 → ' : '') + '应用任务 → 总结。答错可以重试，不扣分也不掉血。';
    var reviewChip = reviewBadgeForLesson(lesson);
    return '<div class="stage">' +
      '<div class="stage-title">' + h(unit ? unit.title : (isM ? '错题本 · 换题型重练' : (lesson.isDeck ? '词汇专项 · 独立背词' : lesson.level))) + ' · ' + h(lesson.level) + '</div>' +
      '<h2>' + h(titleText) + '</h2>' +
      '<div class="muted de" style="font-size:15px">' + h(lesson.titleDe) + '</div>' +
      (reviewChip ? '<div class="row wrap mt-8" style="gap:6px">' + reviewChip + '<span class="faint" style="font-size:11px">本项目原创内容，已通过结构、答案与引用自动校验</span></div>' : '') +
      (session && session.note ? '<div class="tip mt-12"><span class="ic">' + (isM ? '🔁' : '📅') + '</span><span>' + h(session.note) + '</span></div>' : '') +
      '<div class="row mt-12"><span class="chip green">⏱ ' + lesson.minutes + ' 分钟</span><span class="chip">📚 ' + wcount + (isM ? ' 道题' : ' 个词') + '</span>' + (isM ? '<span class="chip orange">🔁 换题型 / 换语境</span>' : '') + (lesson.dialogue ? '<span class="chip blue">💬 情景对话</span>' : '') + '</div>' +
      '<div class="card mt-16"><div class="card-title mb-8">学完这' + (isM ? '一轮' : '节课') + '，你能……</div>' +
      '<div class="objectives">' + (lesson.objectives || []).map(function (o) { return '<div class="objective"><span class="tick">✓</span><span>' + h(o) + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="card mt-12"><div class="card-title mb-8">' + (isM ? '重练规则' : '本课流程') + '</div>' +
      '<div class="muted" style="font-size:13px">' + h(flowText) + '</div></div>' +
      '<button class="btn block mt-20" data-start>' + (isM ? '开始重练' : '开始学习') + '</button>' +
    '</div>';
  }

  function renderTeach(lesson, step) {
    var t = lesson.teach[step.idx];
    if (!t) return '<div class="stage"><button class="btn" data-next>继续</button></div>';
    var table = '';
    if (t.table) {
      table = '<table class="table"><thead><tr>' + t.table.head.map(function (c) { return '<th>' + h(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        t.table.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i > 0 ? ' class="de"' : '') + '>' + h(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    }
    return '<div class="stage">' +
      '<div class="stage-title">知识要点 ' + (step.idx + 1) + ' / ' + lesson.teach.length + '</div>' +
      '<div class="teach-card"><h3>' + h(t.h) + '</h3>' + (t.p ? '<p>' + h(t.p) + '</p>' : '') +
      (t.de ? '<div class="de-block">' + h(t.de) + '</div>' +
        '<div class="row"><button class="btn small secondary" data-play="' + h(t.de) + '">' + ui.icon('speaker') + ' 听示范</button>' + (t.deZh ? '<span class="faint">' + h(t.deZh) + '</span>' : '') + '</div>' : '') +
      (table ? '<div class="mt-12">' + table + '</div>' : '') + '</div>' +
      '<button class="btn block mt-20" data-next>明白了，继续</button>' +
    '</div>';
  }

  function renderStory(lesson, step) {
    var d = C.dialogues[step.dialogue];
    if (!d) return '<div class="stage"><button class="btn" data-next>继续</button></div>';
    var done = PP.state.get().progress.dialogues[d.id] && PP.state.get().progress.dialogues[d.id].done;
    return '<div class="stage">' +
      '<div class="stage-title">情景</div>' +
      '<h2>' + h(d.title) + '</h2><div class="muted de">' + h(d.titleDe) + '</div>' +
      '<div class="card mt-16 center"><img src="art/bao-think.svg" alt="" style="width:120px;margin:0 auto 8px">' +
      '<p class="muted">和 NPC 一起完成一段真实对话。选错了可以重来，没有唯一死答案。</p>' +
      '<a class="btn block mt-12" href="#/dialogue/' + d.id + '">' + (done ? '再进去看看' : '进入情景对话') + '</a>' +
      '<button class="btn block ghost mt-8" data-next>' + (done ? '继续上课' : '先跳过，继续上课') + '</button></div>' +
    '</div>';
  }

  function renderWord(lesson, step) {
    var w = C.lexicon[step.wordId];
    if (!w) return '<div class="stage"><button class="btn" data-next>继续</button></div>';
    var plural = w.pos === 'noun' ? (w.pl && w.pl !== '—' ? '复数 die ' + w.pl : '无复数') : U.grammarLabel(w.pos);
    return '<div class="stage">' +
      '<div class="stage-title">认识一个词</div>' +
      '<div class="wordcard mt-8">' +
        '<div class="head">' +
          '<div class="art">' + ui.wordArt(w, 84) + '</div>' +
          '<div class="grow"><div class="headline">' + (w.g ? ui.article(w.g) : '') + '<span class="de">' + h(w.de) + '</span></div>' +
          '<div class="subline">' + h(plural) + ' · ' + h(U.grammarLabel(w.pos)) + ' · ' + h(w.level) + '</div>' +
          '<button class="btn small secondary mt-8" data-play="' + h(w.de) + '">' + ui.icon('speaker') + ' 听发音</button></div>' +
        '</div>' +
        '<div class="meaning">' + h(w.zh) + '</div>' +
        (w.ex ? '<div class="example mt-8"><div class="row"><button class="btn small secondary" data-play="' + h(w.ex) + '">' + ui.icon('speaker') + '</button><div class="de">' + h(w.ex) + '</div></div><div class="zh faint">' + h(w.exZh || '') + '</div></div>' : '') +
        (w.note ? '<div class="tip mt-8"><span class="ic">💡</span><span>' + h(w.note) + '</span></div>' : '') +
      '</div>' +
      '<button class="btn block mt-20" data-next>记住了，继续</button>' +
    '</div>';
  }

  function renderExercise(lesson, step) {
    var ex = step.ex;
    var st = step.state || {};
    var answered = !!st.recorded && !st.retrying;
    var showFeedback = !!feedback && attempt.answered;
    var ctx = { answered: answered, state: attempt, userAnswer: attempt.userAnswer };
    var fb = '';
    if (showFeedback) {
      var ok = !!(feedback && (feedback.correct || feedback.shownAnswer));
      fb = '<div class="feedback ' + (feedback.correct ? 'ok' : 'no') + '">' +
        '<h4>' + (feedback.correct ? '✅ 答对了！' : (feedback.shownAnswer ? '📖 正确答案' : '❌ 再看一眼')) + '</h4>' +
        (feedback.explain ? '<p>' + h(feedback.explain) + '</p>' : '') +
        ((!feedback.correct) ? '<div class="answer">正确答案：' + h(feedback.answer) + '</div>' : '') +
        (ex.audioText ? '<button class="btn small secondary mt-8" data-play="' + h(ex.audioText) + '">' + ui.icon('speaker') + ' 听正确句子</button>' : '') +
      '</div>';
    }
    var actions = '';
    if (answered) {
      if (st.correct) actions = '<button class="btn block mt-16" data-next>继续</button>';
      else actions = '<div class="btn-row mt-16"><button class="btn secondary" data-retry>再试一次</button><button class="btn orange" data-giveup>查看答案</button></div>';
    }
    return '<div class="stage" data-ex>' +
      '<div class="stage-title">' + h(dirLabel(ex.dir)) + '</div>' +
      PP.exUI.render(ex, ctx) +
      fb + actions +
    '</div>';
  }

  function dirLabel(dir) {
    var map = { recognition: '认词', listening: '听力', production: '拼写', article: '冠词', context: '语境', grammar: '语法', application: '应用' };
    return map[dir] || '练习';
  }

  function mountExercise(root, lesson, step) {
    var ex = step.ex;
    var st = step.state || {};
    if (st.recorded && !st.retrying) return;
    PP.exUI.mount(root, ex, {
      state: attempt,
      onSubmit: function (response, meta) { doAnswer(ex, response, meta); },
      onSelect: function (value) { doAnswer(ex, value, {}); },
      answered: false
    });
  }

  function doAnswer(ex, response, meta) {
    meta = meta || {};
    var elapsed = Date.now() - stepStart;
    var resultObj = E.submit(session, ex, response, {
      hints: (attempt.hints || 0) + (meta.hints || 0),
      revealed: !!attempt.revealed || !!meta.revealed,
      elapsedMs: elapsed
    });
    attempt.userAnswer = response;
    attempt.answered = true;
    attempt.hints = (attempt.hints || 0) + (meta.hints || 0);
    feedback = resultObj;
    PP.refresh();
  }

  function renderDone(lesson, res) {
    if (!res) return '<div class="stage"><p>正在结算…</p></div>';
    var isM = !!lesson.isMistakes;
    var next = E.nextLesson();
    var due = PP.scheduler.dueCount();
    var acc = Math.round((res.accuracy || 0) * 100);
    var mood = acc >= 0.8 ? 'proud' : (acc >= 0.5 ? 'happy' : 'think');
    var ach = (res.newAchievements || []).map(function (a) {
      return '<div class="row mt-8"><img src="art/badge/' + a.icon + '.svg" alt="" style="width:40px;height:40px"><div><b style="font-size:14px">' + h(a.title) + '</b><div class="faint">' + h(a.desc) + '</div></div></div>';
    }).join('');
    var nextLesson = !isM && next && next.id !== lesson.id && E.lessonStatus(next.id) !== 'locked' && !PP.state.get().progress.lessons[next.id] ? next : null;
    var activeLeft = isM ? PP.state.activeMistakes().length : 0;
    return '<div class="stage">' +
      '<div class="result-hero"><img src="' + ui.mascot(mood) + '" alt="">' +
      '<h2>' + (isM ? '错题重练完成！' : (res.firstCompletion ? '课程完成！' : '又复习了一遍！')) + '</h2>' +
      '<p>' + h(res.lessonTitle || lesson.title) + ' · 首答正确率 ' + acc + '%</p></div>' +
      '<div class="result-stats">' +
        '<div class="b"><b>+' + res.xp + '</b><span>XP</span></div>' +
        '<div class="b"><b>+' + res.coins + '</b><span>金币</span></div>' +
        '<div class="b"><b>' + res.answers + '</b><span>本次作答</span></div>' +
      '</div>' +
      (ach ? '<div class="card mt-16"><div class="card-title mb-8">🏆 新成就</div>' + ach + '</div>' : '') +
      (isM ? (activeLeft > 0
        ? '<div class="card mt-12"><div class="card-title mb-8">📕 错题本还有 ' + activeLeft + ' 道</div><p class="muted">本次答对的题已移入“已攻克”。剩下的可以继续换题重练。</p><a class="btn block orange mt-12" href="#/mistakes">回到错题本</a></div>'
        : '<div class="card mt-12"><div class="card-title mb-8">🎉 错题本清空了</div><p class="muted">本次的错题已全部答对并移入“已攻克”。新的错题会自动收集。</p><a class="btn block secondary mt-12" href="#/mistakes">查看错题本</a></div>')
      : (due > 0 ? '<div class="card mt-12"><div class="card-title mb-8">🔁 到期复习</div><p class="muted">有 ' + due + ' 张卡片到期。趁热复习，记忆保留率最高。</p><a class="btn block orange mt-12" href="#/review">去复习</a></div>' :
        '<div class="card mt-12"><div class="card-title mb-8">🧠 今日记忆任务已清空</div><p class="muted">算法会在合适的时间把词再带回给你。现在可以探索城市或学下一课。</p></div>')) +
      '<div class="btn-row mt-16">' +
        '<a class="btn secondary" href="#/home">回到主页</a>' +
        (isM ? '<a class="btn" href="#/mistakes">回到错题本</a>' : (nextLesson ? '<a class="btn" href="#/lesson/' + nextLesson.id + '">下一课</a>' : '<a class="btn" href="#/map">去城市看看</a>')) +
      '</div>' +
    '</div>';
  }
})();
