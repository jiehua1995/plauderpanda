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
      if (!st.flags.catalogTouched && next && next.level) {
        catalogLevel = next.level;
      }
      var units = C.units.filter(function (u) { return u.level === catalogLevel; });
      var body = '';
      if (units.length) {
        body = units.map(function (u) { return unitCard(u); }).join('');
      } else {
        var availableText = LEVEL_TABS.map(function (lv) {
          var lvUnits = C.units.filter(function (u) { return u.level === lv; });
          if (!lvUnits.length) return '';
          var n = lvUnits.reduce(function (s, u) { return s + u.lessonIds.length; }, 0);
          return lv + ' ' + lvUnits.length + ' 个单元 ' + n + ' 课';
        }).filter(Boolean).join('、');
        body = ui.empty({
          mood: 'think',
          title: catalogLevel + ' 内容正在制作中',
          text: '课程框架已预留到 C2，但 ' + catalogLevel + ' 尚未编写，不会用空课程冒充完成。目前可用：' + availableText + '。'
        });
      }
      var doneCount = Object.keys(st.progress.lessons).filter(function (id) { return C.lessonById(id) && st.progress.lessons[id].status === 'done'; }).length;
      return ui.topbar({ title: '学习', sub: '已完成 ' + doneCount + ' / ' + C.lessons.length + ' 课' }) +
        '<div class="pill-row">' + LEVEL_TABS.map(function (lv) {
          var has = C.units.some(function (u) { return u.level === lv; });
          return '<button class="chip ' + (catalogLevel === lv ? 'green' : '') + '" data-level="' + lv + '">' + lv + (has ? '' : ' · 筹备中') + '</button>';
        }).join('') + '</div>' +
        (catalogLevel === 'A1' ? '<div class="tip mt-8"><span class="ic">🐼</span><span>A1 共 10 个单元、100 课。每个单元第 10 课是“综合挑战”，建议按顺序学，也可以直接点开任意已解锁单元里的课。完成第 10 单元后解锁 A2 第 1 单元。</span></div>' : '') +
        (catalogLevel === 'A2' ? '<div class="tip mt-8"><span class="ic">💼</span><span>A2 共 2 个单元 20 课：「职场与求职进阶」与「城市生活与绿色日常」。学完 A1 第 10 单元后解锁第 1 单元；也可以先预览目录。</span></div>' : '') +
        (catalogLevel === 'B1' ? '<div class="tip mt-8"><span class="ic">🎓</span><span>B1 共 2 个单元 20 课：「表达经历：工作、旅行与解决问题」与「表达观点：社会、媒体与环境」，含语法讲解、随堂小测、情景对话和原创模拟卷。学完 A2 第 2 单元后解锁；B2–C2 仍在制作中。</span></div>' : '') +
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
  PP._lessonSession = function () { return session; };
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
      if (step.kind === 'word') mountWord(root, step);
    }
  });

  function goNext() {
    var step = E.currentStep(session);
    if (step.kind === 'done') return;
    if (step.kind === 'exercise') {
      var st = step.state;
      if (!st || !st.correct) { PP.ui.toast('先答对这道题，或点“查看答案”'); return; }
    }
    if (step.kind === 'word') {
      if (!step.state || !step.state.assess) { PP.ui.toast('先选一下：不认识、有点模糊，还是记住了'); return; }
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
      : '先看要点讲解 → 认识词汇（先看词选图或猜词义，再看情景用法并自评）→ 穿插看图/听音/拼写小练习 → ' + (lesson.dialogue ? '情景对话 → ' : '') + '应用任务 → 课末车轮战（自评模糊/不认识的词换题型再考一次，答对即斩词）→ 总结。答错可以重试，不扣分也不掉血。';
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

  function highlightWord(word) {
    var sentence = word && word.ex ? word.ex : '';
    if (!sentence) return '';
    var p = E.exampleParts ? E.exampleParts(word) : null;
    if (!p) return h(sentence);
    return h(p.before) + '<mark class="hl">' + h(p.form) + '</mark>' + h(p.after);
  }

  function pictureArt(item, size) {
    var s = size || 64;
    if (item && item.art) {
      return '<img src="art/words/' + h(item.art) + '.svg" alt="" style="width:' + s + 'px;height:' + s + 'px">';
    }
    var emoji = (item && item.emoji) || '🐼';
    return '<span aria-hidden="true" style="font-size:' + Math.round(s * 0.72) + 'px;line-height:1">' + h(emoji) + '</span>';
  }

  function subline(w) {
    if (w.pos === 'noun') {
      var plural = w.pl && w.pl !== '—' ? '复数 die ' + w.pl : '无复数';
      return '<div class="subline">' + h(plural) + ' · ' + h(U.grammarLabel(w.pos)) + ' · ' + h(w.level) + '</div>';
    }
    return '<div class="subline">' + h(U.grammarLabel(w.pos)) + ' · ' + h(w.level) + '</div>';
  }

  function morphRow(w) {
    if (w.pos === 'verb' && (w.präsens || w.perfekt)) {
      return '<div class="morph-row"><span class="morph-label">动词变位</span>' +
        '<span class="chip">现在时 ' + h(w.präsens || '—') + '</span>' +
        '<span class="chip">完成时 ' + h(w.perfekt || '—') + '</span></div>';
    }
    return '';
  }

  function assocBox(label, pairs) {
    if (!pairs || !pairs.length) return '';
    return '<div class="assoc-box"><div class="assoc-label">' + label + '</div>' +
      pairs.map(function (p) {
        return '<div class="assoc-row"><span class="de">' + h(p.de) + '</span>' + (p.zh ? '<span class="faint">' + h(p.zh) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
  }

  function wordHead(w) {
    return '<div class="head">' +
      '<div class="art">' + ui.wordArt(w, 84) + '</div>' +
      '<div class="grow"><div class="headline">' + (w.g ? ui.article(w.g) : '') + '<span class="de">' + h(w.de) + '</span></div>' +
      subline(w) +
      '<div class="row mt-8" style="gap:8px">' +
        '<button class="btn small secondary" data-play="' + h(w.de) + '">' + ui.icon('speaker') + ' 听发音</button>' +
        '<button class="btn small secondary" data-play="' + h(w.de) + '" data-rate="0.65">🐢 慢速</button>' +
      '</div></div>' +
    '</div>';
  }

  function assessBtn(level, label, sub, ic) {
    return '<button class="assess-btn ' + level + '" data-assess="' + level + '">' +
      '<span class="ic" aria-hidden="true">' + ic + '</span><b>' + h(label) + '</b><span>' + h(sub) + '</span></button>';
  }

  function renderWord(lesson, step) {
    var w = C.lexicon[step.wordId];
    if (!w) return '<div class="stage"><button class="btn" data-next>继续</button></div>';
    var st = step.state || {};
    var head = wordHead(w);

    if (!st.phase) {
      var picQuiz = E.wordPictureQuiz ? E.wordPictureQuiz(w) : null;
      if (picQuiz) {
        return '<div class="stage" data-word-step>' +
          '<div class="stage-title">认识一个词 · 看词选图</div>' +
          '<div class="wordcard guess-word mt-8">' +
            '<div class="headline">' + (w.g ? ui.article(w.g) : '') + '<span class="de">' + h(w.de) + '</span></div>' +
            subline(w) +
            '<div class="row mt-8" style="justify-content:center;gap:8px">' +
              '<button class="btn small secondary" data-play="' + h(w.de) + '">' + ui.icon('speaker') + ' 听发音</button>' +
              '<button class="btn small secondary" data-play="' + h(w.de) + '" data-rate="0.65">🐢 慢速</button>' +
            '</div>' +
          '</div>' +
          '<div class="prompt mt-16 center"><b>看词选图</b>：哪张图是这个词？</div>' +
          '<div class="pic-grid" data-word-pics>' + picQuiz.items.map(function (it, i) {
            return '<button class="pic-option" data-word-pic="' + h(it.id) + '" aria-label="图片选项 ' + String.fromCharCode(65 + i) + '">' +
              '<span class="pic-art">' + pictureArt(it, 60) + '</span></button>';
          }).join('') + '</div>' +
          '<div class="tip mt-16"><span class="ic">🐼</span><span>先凭印象选图，再看词义和情景用法，最后按真实感觉自评。</span></div>' +
        '</div>';
      }
      var opts = E.wordGuessOptions(w);
      if (opts.length) {
        return '<div class="stage" data-word-step>' +
          '<div class="stage-title">认识一个词 · 先猜一猜</div>' +
          '<div class="wordcard mt-8">' + head + '</div>' +
          '<div class="prompt mt-16"><b>先猜一猜</b>：这个词是什么意思？</div>' +
          '<div class="options" data-word-options>' + opts.map(function (o, i) {
            return '<button class="option" data-word-option="' + h(o) + '">' +
              '<span class="key">' + String.fromCharCode(65 + i) + '</span><span>' + h(o) + '</span></button>';
          }).join('') + '</div>' +
          '<div class="tip mt-16"><span class="ic">🐼</span><span>先凭印象选一个，再看词义和情景用法，最后按真实感觉自评。</span></div>' +
        '</div>';
      }
    }

    var guessFb = '';
    if (st.guess) {
      if (st.guessMode === 'pic') {
        guessFb = st.guessOk
          ? '<div class="guess-fb ok">✅ 选对了！现在把它放进情景里，看看怎么用。</div>'
          : '<div class="guess-fb no">❌ 这张图不对，正确答案是「' + h(w.zh) + '」。跟着例句再看一遍。</div>';
      } else {
        guessFb = st.guessOk
          ? '<div class="guess-fb ok">✅ 猜对了！现在把它放进情景里，看看怎么用。</div>'
          : '<div class="guess-fb no">❌ 你选的是「' + h(st.guess) + '」，正确答案是「' + h(w.zh) + '」。跟着例句再看一遍。</div>';
      }
    }
    var scene = w.ex
      ? '<div class="scene-box">' +
          '<div class="scene-label"><span>💬 情景用法</span><span class="faint">在真实句子里怎么用</span></div>' +
          '<div class="scene-de">' + highlightWord(w) + '</div>' +
          '<div class="scene-zh">' + h(w.exZh || '') + '</div>' +
          '<div class="row mt-8" style="gap:8px">' +
            '<button class="btn small secondary" data-play="' + h(w.ex) + '">' + ui.icon('speaker') + ' 听例句</button>' +
            '<button class="btn small secondary" data-play="' + h(w.ex) + '" data-rate="0.65">🐢 慢速</button>' +
          '</div>' +
        '</div>'
      : '<div class="tip mt-8"><span class="ic">📝</span><span>这个词暂时没有例句，先用词义和发音把它记住。</span></div>';

    var footer;
    if (st.assess) {
      var info = E.SELF_ASSESS[st.assess] || { label: st.assess };
      footer = '<div class="assess-done mt-16"><span class="chip green">你的自评：' + h(info.label) + '</span>' +
          '<span class="faint">已按这个感觉安排复习。</span></div>' +
        '<button class="btn block mt-12" data-next>继续</button>';
    } else {
      footer = '<div class="assess-block mt-16">' +
        '<div class="assess-title">现在，你记住这个词了吗？</div>' +
        '<div class="assess-row">' +
          assessBtn('unknown', '不认识', '马上再练一次', '🙈') +
          assessBtn('fuzzy', '有点模糊', '结合语境再练', '🤔') +
          assessBtn('known', '记住了', '按记忆曲线复习', '✅') +
        '</div>' +
        '<div class="faint center mt-8" style="font-size:12px">不同选择会改变这个词的复习安排，并决定是否马上加练一道语境题。</div>' +
      '</div>';
    }

    return '<div class="stage" data-word-step>' +
      '<div class="stage-title">认识一个词</div>' +
      '<div class="wordcard mt-8">' + head +
        '<div class="meaning">' + h(w.zh) + '</div>' +
        morphRow(w) +
        scene +
        assocBox('🧩 常见搭配', w.collocations) +
        assocBox('↔️ 反义 / 易混', w.opposite) +
        assocBox('🌱 词族联想', w.family) +
        (w.note ? '<div class="tip mt-8"><span class="ic">💡</span><span>用法提示：' + h(w.note) + '</span></div>' : '') +
      '</div>' +
      guessFb +
      footer +
    '</div>';
  }

  function mountWord(root, step) {
    var w = C.lexicon[step.wordId];
    if (!w) return;
    // 进入词汇卡时注册卡片（幂等）
    E.registerWordCards(session, step.wordId);
    root.querySelectorAll('[data-word-option]').forEach(function (b) {
      b.addEventListener('click', function () {
        var stp = session.steps[session.index];
        if (!stp || stp.kind !== 'word') return;
        stp.state = stp.state || {};
        if (stp.state.phase) return;
        var pick = b.getAttribute('data-word-option');
        stp.state.phase = 'reveal';
        stp.state.guessMode = 'text';
        stp.state.guess = pick;
        stp.state.guessOk = pick === w.zh;
        if (stp.state.guessOk) PP.audio.success(); else PP.audio.fail();
        E.saveSession(session);
        PP.refresh();
      });
    });
    root.querySelectorAll('[data-word-pic]').forEach(function (b) {
      b.addEventListener('click', function () {
        var stp = session.steps[session.index];
        if (!stp || stp.kind !== 'word') return;
        stp.state = stp.state || {};
        if (stp.state.phase) return;
        var pick = b.getAttribute('data-word-pic');
        stp.state.phase = 'reveal';
        stp.state.guessMode = 'pic';
        stp.state.guess = pick;
        stp.state.guessOk = pick === w.id;
        if (stp.state.guessOk) PP.audio.success(); else PP.audio.fail();
        E.saveSession(session);
        PP.refresh();
      });
    });
    root.querySelectorAll('[data-assess]').forEach(function (b) {
      b.addEventListener('click', function () {
        var stp = session.steps[session.index];
        if (!stp || stp.kind !== 'word' || (stp.state && stp.state.assess)) return;
        var level = b.getAttribute('data-assess');
        E.assessWord(session, stp, level);
        if (level === 'known') PP.audio.success();
        goNext();
      });
    });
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
      fb = '<div aria-live="polite" class="feedback ' + (feedback.correct ? 'ok' : 'no') + '">' +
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
    var roundupTip = ex.roundupFor
      ? '<div class="tip mt-8 roundup-tip"><span class="ic">⚔️</span><span>课末车轮战：答对即斩掉这个词；答错也没关系，它会留在待巩固里，按记忆曲线再复习。</span></div>'
      : '';
    return '<div class="stage" data-ex' + (ex.roundupFor ? ' data-roundup-ex data-roundup-for="' + h(ex.roundupFor) + '"' : '') + '>' +
      '<div class="stage-title">' + (ex.roundupFor ? '车轮战 · 斩词 · ' + h(dirLabel(ex.dir)) : h(dirLabel(ex.dir))) + '</div>' +
      roundupTip +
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
    attempt.selected = response;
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
      ((res.weakWords || 0) > 0 ? (function () {
        var cleared = res.clearedWords || 0, remain = res.remainingWords || 0;
        var msg = remain > 0
          ? '自评“不认识 / 有点模糊”的词在车轮战里斩掉 ' + cleared + ' 个；还有 ' + remain + ' 个待巩固，已缩短首次复习间隔，稍后会出现在复习队列里。'
          : '自评“不认识 / 有点模糊”的 ' + res.weakWords + ' 个词都在车轮战里答对了，全部斩掉！它们仍会按记忆曲线安排复习。';
        return '<div class="card mt-12 roundup-card" data-roundup-summary="' + cleared + '/' + res.weakWords + '"><div class="card-title mb-4">⚔️ 课末斩词：' + cleared + ' / ' + res.weakWords + '</div><p class="muted">' + h(msg) + '</p></div>';
      })() : '') +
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
