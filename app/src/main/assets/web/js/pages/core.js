/* 页面：引导、主页、我的、设置 */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, C = window.PP_CONTENT;
  var h = U.esc;

  /* ================= 引导 ================= */
  var ob = { step: 0, level: 'zero', minutes: 10, goals: ['alltag'], quizScore: 0, quizDone: false };

  PP.registerPage('onboarding', {
    nav: false,
    render: function () {
      var st = PP.state.get();
      var steps = 5;
      var content = '';
      if (ob.step === 0) {
        content =
          '<div class="panda-stage"><img src="' + ui.mascot('happy') + '" alt="熊猫 Bao"></div>' +
          '<h1>你好，我是 Bao。<br>欢迎来到熊猫话匣子。</h1>' +
          '<div class="motto">Deutsch lernen. Deutschland erleben.</div>' +
          '<p class="body">我会陪你在一个叫“竹林城”的德国小城里学德语：先听懂、敢开口，再一步步通过 A1–C2 考试，独立生活和工作。每天 10 分钟也可以。</p>' +
          '<div class="actions"><button class="btn block" data-next>开始设置</button></div>' +
          '<div class="dots">' + dots(steps, 0) + '</div>';
      } else if (ob.step === 1) {
        content =
          '<div class="stage-title">第 1 步 / 4</div><h1>你现在的德语水平？</h1>' +
          '<p class="body">不确定就选零基础；已经会一些，可以先做 6 道小测决定是否跳过 L0 发音课。</p>' +
          '<div class="choice-cards">' +
          card('zero', '零基础', '从字母和发音开始，稳稳打底', ob.level === 'zero') +
          card('a1', '会一点，想直接学 A1', '跳过 L0，从问候与自我介绍开始', ob.level === 'a1') +
          card('test', '让我做个小测', '6 道题，答对 5 题以上建议直接进入 A1', ob.level === 'test') +
          '</div>' +
          (ob.level === 'test' ? placementQuiz() : '') +
          '<div class="actions"><button class="btn block" data-next ' + (ob.level === 'test' && !ob.quizDone ? 'disabled' : '') + '>继续</button>' +
          '<button class="btn ghost" data-prev>上一步</button></div>' +
          '<div class="dots">' + dots(steps, 1) + '</div>';
      } else if (ob.step === 2) {
        content =
          '<div class="stage-title">第 2 步 / 4</div><h1>每天想学多久？</h1>' +
          '<p class="body">只是目标，不是打卡压力。没有连续签到惩罚，随时可以改。</p>' +
          '<div class="choice-cards">' +
          [5, 10, 20, 30].map(function (m) {
            return card(m, m + ' 分钟', m === 5 ? '轻量复习，保持语感' : m === 10 ? '推荐：一课 + 当天复习' : m === 20 ? '一课 + 复习 + 一点新词' : '沉浸学习，推进更快', ob.minutes === m, 'data-min');
          }).join('') +
          '</div>' +
          '<div class="actions"><button class="btn block" data-next>继续</button><button class="btn ghost" data-prev>上一步</button></div>' +
          '<div class="dots">' + dots(steps, 2) + '</div>';
      } else if (ob.step === 3) {
        var s = PP.audio.refreshStatus();
        var ok = PP.audio.canSpeakGerman();
        content =
          '<div class="stage-title">第 3 步 / 4</div><h1>试试德语发音</h1>' +
          '<p class="body">点一下听示范：“Guten Tag! Ich heiße Bao.” 内置离线德语语音已随应用打包，不依赖手机自带的语音包，也不联网；示范语音不冒充真人教材录音。</p>' +
          '<div class="card center mt-16"><button class="big-audio" data-test-tts aria-label="播放示范">' + ui.icon('speaker') + '</button>' +
          '<div class="de" style="font-size:18px;font-weight:600">Guten Tag! Ich heiße Bao.</div>' +
          '<div class="faint mt-8">' + h(PP.audio.status().engine || '内置离线语音') + '</div></div>' +
          '<div class="tip mt-16"><span class="ic">' + (ok ? '🔊' : 'ℹ️') + '</span><span>' +
          (ok ? '内置离线语音已就绪（不依赖手机语音包）。你可以在设置里调整语速。' : '内置离线语音正在后台加载；若加载失败才会尝试系统语音。你仍然可以正常学习，所有内容都有文字与中文解释。') +
          '</span></div>' +
          '<div class="actions"><button class="btn block" data-next>继续</button><button class="btn ghost" data-prev>上一步</button></div>' +
          '<div class="dots">' + dots(steps, 3) + '</div>';
      } else {
        content =
          '<div class="panda-stage"><img src="' + ui.mascot('happy') + '" alt=""></div>' +
          '<h1>准备好了，' + (ob.level === 'a1' ? 'A1 新生' : '德语新手') + '！</h1>' +
          '<p class="body">你的学习从“出发前的小屋”开始。每节课 5–10 分钟：先看小漫画和要点，再认词、听音、拼写，最后完成一个小任务。复习会按你真实的记忆状态自动安排。</p>' +
          '<div class="card mt-16"><div class="row"><span class="chip green">每天 ' + ob.minutes + ' 分钟</span><span class="chip blue">' + (ob.level === 'a1' ? '进入 A1' : '从 L0 发音开始') + '</span></div>' +
          '<p class="muted mt-8">无需注册、无需联网。学习记录只保存在本机，可随时导出备份。</p></div>' +
          '<div class="actions"><button class="btn block" data-finish>走进竹林城</button></div>' +
          '<div class="dots">' + dots(steps, 4) + '</div>';
      }
      return '<div class="onboard">' + content + '</div>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-level]').forEach(function (el) {
        el.addEventListener('click', function () {
          ob.level = el.getAttribute('data-level');
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-min]').forEach(function (el) {
        el.addEventListener('click', function () {
          ob.minutes = Number(el.getAttribute('data-min'));
          PP.refresh();
        });
      });
      var next = root.querySelector('[data-next]');
      if (next) next.addEventListener('click', function () { ob.step += 1; PP.refresh(); });
      var prev = root.querySelector('[data-prev]');
      if (prev) prev.addEventListener('click', function () { ob.step -= 1; PP.refresh(); });
      var test = root.querySelector('[data-test-tts]');
      if (test) test.addEventListener('click', function () { PP.audio.speak('Guten Tag! Ich heiße Bao.', { el: test }); });
      var qz = root.querySelectorAll('[data-qz]');
      qz.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var q = Number(btn.getAttribute('data-qz'));
          var v = btn.getAttribute('data-v');
          var qBox = btn.closest('[data-question]');
          if (qBox.getAttribute('data-answered')) return;
          qBox.setAttribute('data-answered', '1');
          var correct = v === btn.getAttribute('data-answer');
          if (correct) ob.quizScore += 1;
          qBox.querySelectorAll('[data-qz]').forEach(function (b) {
            if (b.getAttribute('data-v') === b.getAttribute('data-answer')) b.classList.add('correct');
            else if (b === btn) b.classList.add('wrong');
            b.disabled = true;
          });
          var left = root.querySelectorAll('[data-question]:not([data-answered])').length;
          if (left === 0) {
            ob.quizDone = true;
            setTimeout(function () {
              PP.ui.toast('答对 ' + ob.quizScore + ' / 6');
              PP.refresh();
            }, 350);
          }
        });
      });
      var fin = root.querySelector('[data-finish]');
      if (fin) fin.addEventListener('click', function () {
        var st = PP.state.get();
        st.profile.onboarded = true;
        st.profile.dailyMinutes = ob.minutes;
        st.profile.startLevel = ob.quizScore >= 5 ? 'a1' : (ob.level === 'a1' ? 'a1' : 'zero');
        if (PP.updates) st.profile.lastSeenRelease = PP.updates.currentVersion();
        st.flags.onboardedAt = Date.now();
        PP.state.save(true);
        PP.ui.toast('欢迎来到竹林城！');
        PP.navigate('#/home');
      });
    }
  });

  function dots(n, cur) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<i class="' + (i === cur ? 'on' : '') + '"></i>';
    return s;
  }
  function card(kind, title, desc, on, attr) {
    attr = attr || 'data-level';
    return '<button class="choice-card' + (on ? ' on' : '') + '" ' + attr + '="' + kind + '"><b>' + h(title) + '</b><span>' + h(desc) + '</span></button>';
  }

  var QUIZ = [
    { q: '“我叫 Bao”正确的说法是：', opts: ['Ich heiße Bao.', 'Ich bin Bao heißen.', 'Ich habe Bao.'], a: 'Ich heiße Bao.', ex: 'heißen 是第一人称变位 heiße。' },
    { q: 'Apfel 的冠词是：', opts: ['der', 'die', 'das'], a: 'der', ex: 'der Apfel，复数 die Äpfel。' },
    { q: '“我住在柏林”正确的是：', opts: ['Ich wohne in Berlin.', 'Ich wohne aus Berlin.', 'Ich bin wohnen Berlin.'], a: 'Ich wohne in Berlin.', ex: '居住地前用 in。' },
    { q: '“我不吃肉”正确的是：', opts: ['Ich esse kein Fleisch.', 'Ich esse nicht Fleisch.', 'Ich esse keine Fleisch.'], a: 'Ich esse kein Fleisch.', ex: 'das Fleisch 第四格用 kein。' },
    { q: '“星期三”是：', opts: ['Mittwoch', 'Mittewoche', 'Drittag'], a: 'Mittwoch', ex: 'Mittwoch 字面是“一周中间”。' },
    { q: 'Es ist halb acht. 是几点？', opts: ['7:30', '8:30', '8:00'], a: '7:30', ex: 'halb acht 指向八点差半小时，即 7:30。' }
  ];

  function placementQuiz() {
    return '<div class="mt-16">' + QUIZ.map(function (q, i) {
      return '<div class="card tight mb-8" data-question="' + i + '"><p style="font-weight:700;font-size:14px">' + (i + 1) + '. ' + h(q.q) + '</p>' +
        '<div class="options" style="margin-top:8px">' + q.opts.map(function (o) {
          return '<button class="option" data-qz="' + i + '" data-v="' + h(o) + '" data-answer="' + h(q.a) + '">' + h(o) + '</button>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
  }

  /* ================= 主页 ================= */
  var HOME_TIPS = [
    '答错不是失败，是大脑在标记“这里需要再看一眼”。',
    '听不懂时就说 Wie bitte? 没人会笑你。',
    '名词要连冠词一起背：der Tisch，不是 Tisch。',
    '每天 10 分钟，比周末突击两小时更有效。',
    '说错数量很尴尬？Bao 也把 zwei 说成 zehn 过。',
    '复习卡是算法按你的遗忘曲线排的，不是惩罚。'
  ];

  PP.registerPage('home', {
    nav: 'home',
    render: function () {
      var st = PP.state.get();
      var due = PP.scheduler.dueCount();
      var today = PP.state.today();
      var goalSec = (st.profile.dailyMinutes || 10) * 60;
      var pct = Math.min(100, Math.round(today.seconds / goalSec * 100));
      var next = PP.engine.nextLesson();
      var active = st.activeSession;
      var resumeLesson = active ? C.lessonById(active.lessonId) : null;
      var streak = PP.engine.streakStatus();
      var mistakeN = PP.state.activeMistakes().length;
      var dailyDone = !!(st.game.rewards && st.game.rewards['daily:' + U.dayKey()]);
      var mood = resumeLesson ? 'think' : 'happy';
      var greet = '早上好' + (st.profile.startLevel === 'a1' ? '' : '');
      var hour = new Date().getHours();
      if (hour < 5) greet = '夜深了';
      else if (hour < 11) greet = '早上好';
      else if (hour < 14) greet = '中午好';
      else if (hour < 18) greet = '下午好';
      else greet = '晚上好';

      var continueHref = resumeLesson ? '#/lesson/' + resumeLesson.id + '?resume=1' : (next ? '#/lesson/' + next.id : '#/learn');
      var continueLabel = resumeLesson ? ('继续：' + resumeLesson.title) : (next ? ('开始：' + next.title) : '查看课程');

      return ui.topbar({
        title: '',
        right: '<a class="icon-btn" href="#/settings" aria-label="设置">' + ui.icon('settings') + '</a>'
      }) +
      '<div class="row mb-12" style="padding:0 2px">' +
        '<div class="brand"><img class="logo" src="art/bao-happy.svg" alt=""><div><div class="name">熊猫话匣子</div><div class="tag">Plauderpanda</div></div></div>' +
        '<div class="grow"></div>' +
        '<span class="chip orange">🔥 ' + (streak.alive ? streak.count : 0) + ' 天</span>' +
        '<span class="chip">🪙 ' + st.game.coins + '</span>' +
      '</div>' +
      '<div class="hero">' +
        '<img class="panda" src="' + ui.mascot(mood) + '" alt="Bao">' +
        '<h2>' + greet + '，' + h(st.profile.name || 'Bao') + '</h2>' +
        '<div class="motto">Deutsch lernen. Deutschland erleben.</div>' +
        '<div class="stats">' +
          '<div class="stat"><b>' + due + '</b><span>到期复习</span></div>' +
          '<div class="stat"><b>' + Math.round(today.seconds / 60) + '/' + st.profile.dailyMinutes + '</b><span>今日分钟</span></div>' +
          '<div class="stat"><b>' + PP.scheduler.knownWords() + '</b><span>已掌握词义</span></div>' +
        '</div>' +
        '<div style="width:66%;margin-top:12px">' + ui.progress(pct) + '</div>' +
        '<div class="row" style="margin-top:14px;position:relative;z-index:2;flex-wrap:wrap">' +
          '<a class="btn" href="' + continueHref + '">' + h(continueLabel) + '</a>' +
          (due > 0 ? '<a class="btn secondary" href="#/review">复习 ' + due + ' 张</a>' : '') +
        '</div>' +
      '</div>' +

      '<div class="section-head"><h2>今日安排</h2><span class="faint">' + U.fmtDate(Date.now()) + '</span></div>' +
      '<div class="card">' +
        planRow('🎯', '每日挑战', dailyDone ? '今日挑战已完成，明天题目会更新' : '5 道混合题，完成得 15 XP 与 8 金币', dailyDone ? '已完成' : '去挑战', dailyDone ? 'green' : 'orange', '#/lesson/CUSTOM.daily') +
        planRow('📖', resumeLesson ? '继续上次课程' : '主线课程', resumeLesson ? resumeLesson.title : (next ? next.title : '已完成全部首发课程'), resumeLesson ? '未完成' : (next ? next.unit : ''), 'green') +
        planRow('🔁', '到期复习', due > 0 ? (due + ' 张卡片等你') : '目前没有到期卡片', due > 0 ? '优先' : '已清空', due > 0 ? 'orange' : 'blue') +
        planRow('📕', '错题本', mistakeN > 0 ? (mistakeN + ' 道错题待巩固，换题型重练') : '目前没有待巩固的错题', mistakeN > 0 ? '去重练' : '已清空', mistakeN > 0 ? 'rose' : 'blue', '#/mistakes') +
        planRow('🏡', '城市探索', '去城市地图看看 Bao 的新生活', '', 'blue') +
      '</div>' +
      '<div class="btn-row mt-12">' +
        '<a class="btn secondary" href="#/map">城市地图</a>' +
        '<a class="btn secondary" href="#/emergency">应急德语</a>' +
      '</div>' +

      '<div class="section-head"><h2>快捷入口</h2></div>' +
      '<div class="tile-grid">' +
        tile('🎴', 'vocab', '词汇专项', '12 个主题词库 · 自由背词', 'orange', '#/vocab') +
        tile('💬', 'npc', '找 NPC 练习', '布鲁诺、吉塞拉、费利克斯和莫莫', 'blue', '#/map') +
        tile('📚', 'learn', '课程目录', 'L0 20 + A1 100 + A2 20 + B1 20 课', '', '#/learn') +
        tile('🔍', 'dict', '词典', Object.keys(C.lexicon).length + ' 个词条', 'orange', '#/tools/dict') +
        tile('📝', 'exam', '模拟考试', C.exams.length + ' 套原创 A1 / B1 模拟卷', 'rose', '#/exam') +
        tile('🇩🇪', 'life', '德国生活指南', '登记、医保、垃圾分类…', 'green', '#/tools/life') +
        tile('📕', 'mistakes', '错题本', mistakeN > 0 ? (mistakeN + ' 道错题待巩固') : '换题型重练薄弱点', 'rose', '#/mistakes') +
        tile('🗣️', 'pron', '发音教室', '嘴形 · 最小对立词 · 慢速跟读 · 录音', 'blue', '#/pron') +
        tile('🎧', 'listen', '精听练习', '盲听句子 · 语境填空 · 原文对照', 'blue', '#/listen') +
      '</div>' +
      '<div class="tip mt-16"><span class="ic">🐼</span><span>' + h(HOME_TIPS[new Date().getDate() % HOME_TIPS.length]) + '</span></div>';
    }
  });

  function planRow(em, title, sub, badge, color, href) {
    var inner = '<span class="ic">' + em + '</span><div class="grow"><b>' + h(title) + '</b><span>' + h(sub) + '</span></div>' +
      (badge ? '<span class="chip ' + color + '">' + h(badge) + '</span>' : '');
    return href ? '<a class="list-item" href="' + href + '">' + inner + '</a>' : '<div class="list-item">' + inner + '</div>';
  }

  function tile(em, kind, title, desc, color, href) {
    return '<a class="tile" href="' + href + '"><span class="ic ' + color + '">' + em + '</span><b>' + h(title) + '</b><span>' + h(desc) + '</span></a>';
  }

  /* ================= 我的 ================= */
  PP.registerPage('me', {
    nav: 'me',
    render: function () {
      var st = PP.state.get();
      var g = st.game;
      var tot = st.stats.totals;
      var acc = tot.answers ? Math.round(tot.correct / tot.answers * 100) : 0;
      var done = Object.keys(st.progress.lessons).filter(function (id) { return C.lessonById(id) && st.progress.lessons[id].status === 'done'; }).length;
      var cards = Object.keys(st.cards).length;
      var due = PP.scheduler.dueCount();
      var nextLevel = 120 * Math.pow(g.level, 2);
      var curLevel = 120 * Math.pow(g.level - 1, 2);
      var levelPct = Math.min(100, Math.round((g.xp - curLevel) / Math.max(1, nextLevel - curLevel) * 100));
      var wear = Object.keys(g.equipped || {}).map(function (k) { return g.equipped[k]; });
      var hasHat = wear.indexOf('item.hat') >= 0;
      var revSum = PP.review ? PP.review.summary() : null;

      var week = '';
      var days = [];
      for (var i = 6; i >= 0; i--) {
        var key = U.addDaysKey(U.dayKey(), -i);
        var d = st.stats.days[key];
        days.push({ key: key, min: d ? Math.round(d.seconds / 60) : 0 });
      }
      var maxMin = Math.max(10, Math.max.apply(null, days.map(function (d) { return d.min; })));
      week = '<div class="row" style="align-items:flex-end;gap:6px;height:86px">' + days.map(function (d) {
        var pctH = Math.max(4, Math.round(d.min / maxMin * 70));
        return '<div class="col center" style="flex:1;gap:4px;align-items:center"><span class="faint" style="font-size:9px">' + (d.min || '') + '</span>' +
          '<div style="width:70%;height:' + pctH + 'px;border-radius:6px;background:' + (d.min ? 'var(--bamboo)' : 'var(--cream-2)') + '"></div>' +
          '<span class="faint" style="font-size:9px">' + d.key.slice(5).replace('-', '/') + '</span></div>';
      }).join('') + '</div>';

      return ui.topbar({
        title: '我的',
        right: '<a class="icon-btn" href="#/settings" aria-label="设置">' + ui.icon('settings') + '</a>'
      }) +
      '<div class="profile-head">' +
        '<div class="pa"><img src="art/bao-' + (hasHat ? 'proud' : 'happy') + '.svg" alt="Bao"></div>' +
        '<div class="grow"><h2>' + h(st.profile.name || 'Bao') + '</h2>' +
        '<div class="lvl">Lv.' + g.level + ' · 共 ' + g.xp + ' XP' + (hasHat ? ' · 戴着竹叶帽' : '') + '</div>' +
        '<div class="mt-8">' + ui.progress(levelPct, 'orange thin') + '</div>' +
        '<div class="faint" style="margin-top:3px">距离下一级还差 ' + Math.max(0, nextLevel - g.xp) + ' XP</div></div>' +
      '</div>' +
      '<div class="stat-grid mt-12">' +
        '<div class="stat-box"><b>' + done + '</b><span>完成课程</span></div>' +
        '<div class="stat-box"><b>' + tot.answers + '</b><span>累计作答</span></div>' +
        '<div class="stat-box"><b>' + acc + '%</b><span>首答正确率</span></div>' +
        '<div class="stat-box"><b>' + PP.scheduler.knownWords() + '</b><span>掌握词义</span></div>' +
        '<div class="stat-box"><b>' + cards + '</b><span>复习卡</span></div>' +
        '<div class="stat-box"><b>' + g.streak.best + '</b><span>最长连续天数</span></div>' +
      '</div>' +

      '<div class="section-head"><h2>最近 7 天</h2><a class="faint" href="#/stats">完整统计 →</a></div>' +
      '<div class="card">' + week + '</div>' +

      '<div class="section-head"><h2>我的收藏与养成</h2></div>' +
      '<div class="card">' +
        listLink('📊', '学习统计', '12 周热力图、到期预测、技能方向与薄弱点', '#/stats') +
        (revSum ? listLink('✅', '内容来源与校验', revSum.auto + ' 条已自动校验 · ' + revSum.reviewed + ' 条来源复核', '#/review-status') : '') +
        listLink('🆕', '更新记录', '当前 ' + (PP.updates ? PP.updates.currentVersion() : (PP.appVersion || '1.0.0')) + ' · 查看更新内容', '#/updates') +
        listLink('🏆', '成就图鉴', Object.keys(g.achievements).length + ' / ' + C.achievements.length + ' 已达成', '#/achievements') +
        listLink('🛋️', '熊猫公寓', '家具 ' + Object.keys(g.placed || {}).length + ' 件 · 金币 ' + g.coins, '#/apartment') +
        listLink('📝', '考试记录', (st.exams && st.exams.length) + ' 次模拟考试', '#/exam') +
        listLink('⚙️', '设置与数据', '主题、字号、语速、备份导入导出', '#/settings') +
      '</div>' +
      '<p class="faint center mt-16">熊猫话匣子 ' + (PP.updates ? PP.updates.currentVersion() : (PP.appVersion || '1.0.0')) + ' · 离线运行 · 无账号 · 无广告</p>';
    }
  });

  function listLink(em, title, sub, href) {
    return '<a class="list-item" href="' + href + '"><span class="ic">' + em + '</span><div class="grow"><b>' + h(title) + '</b><span>' + h(sub) + '</span></div><span class="chev">' + ui.icon('chevron') + '</span></a>';
  }

  /* ================= 设置 ================= */
  PP.registerPage('settings', {
    nav: false,
    render: function () {
      var st = PP.state.get();
      var p = st.profile;
      var tts = PP.audio.refreshStatus();
      var info = PP.appInfo || {};
      var revSum = PP.review ? PP.review.summary() : null;
      return ui.topbar({ title: '设置', back: true }) +
      '<div class="card">' +
        '<div class="card-title mb-8">外观</div>' +
        '<div class="setting-row"><div class="txt"><b>主题</b><span>跟随系统、浅色或深色</span></div></div>' +
        '<div class="segmented">' +
          ['auto', 'light', 'dark'].map(function (t) { return '<button class="' + (p.theme === t ? 'on' : '') + '" data-theme="' + t + '">' + ({ auto: '跟随系统', light: '浅色', dark: '深色' })[t] + '</button>'; }).join('') +
        '</div>' +
        '<div class="setting-row mt-12"><div class="txt"><b>字号</b><span>当前 ' + Math.round((p.fontScale || 1) * 100) + '%</span></div></div>' +
        '<div class="range-row"><input type="range" min="90" max="140" step="5" value="' + Math.round((p.fontScale || 1) * 100) + '" data-range="fontScale"></div>' +
        '<div class="setting-row"><div class="txt"><b>减少动态效果</b><span>关闭页面与按钮动画</span></div><button class="switch ' + (p.reduceMotion ? 'on' : '') + '" data-toggle="reduceMotion" aria-label="减少动态效果"></button></div>' +
      '</div>' +

      '<div class="card mt-12">' +
        '<div class="card-title mb-8">声音与发音</div>' +
        '<div class="setting-row"><div class="txt"><b>音效与语音</b><span>关闭后不播放内置语音与练习音效</span></div><button class="switch ' + (p.sound ? 'on' : '') + '" data-toggle="sound" aria-label="声音"></button></div>' +
        '<div class="setting-row"><div class="txt"><b>触感反馈</b><span>点击、切换页面和答题时轻微振动（勿扰/静音模式自动关闭）</span></div><button class="switch ' + (p.haptics ? 'on' : '') + '" data-toggle="haptics" aria-label="触感"></button></div>' +
        '<div class="setting-row"><div class="txt"><b>德语语速</b><span>当前 ' + Math.round((p.speechRate || 0.9) * 100) + '%（越慢越适合跟读）</span></div></div>' +
        '<div class="range-row"><input type="range" min="60" max="120" step="5" value="' + Math.round((p.speechRate || 0.9) * 100) + '" data-range="speechRate"><button class="btn small secondary" data-test-tts>试听</button></div>' +
        '<div class="tip mt-8"><span class="ic">ℹ️</span><span>' + (tts.bundledReady ? '内置离线语音已就绪（' + h(tts.engine || 'eSpeak 德语') + '），不依赖手机语音包、不联网；用于示范与跟读，不等同于真人教材录音。' : (tts.bundledError ? '内置语音加载失败，已回退系统 TTS；可在系统设置 → 文字转语音中检查德语语音。' : '内置离线语音加载中… 加载失败时会回退系统 TTS；没有语音时其他功能照常使用。')) + '</span></div>' +
      '</div>' +

      '<div class="card mt-12">' +
        '<div class="card-title mb-8">学习目标</div>' +
        '<div class="setting-row"><div class="txt"><b>每日时长目标</b><span>只影响复习队列长度与主页进度，不做断签惩罚</span></div></div>' +
        '<div class="segmented">' + [5, 10, 20, 30].map(function (m) {
          return '<button class="' + (p.dailyMinutes === m ? 'on' : '') + '" data-min="' + m + '">' + m + ' 分钟</button>';
        }).join('') + '</div>' +
        '<div class="setting-row mt-8"><div class="txt"><b>每日新词上限</b><span>用于词汇专项等自由背词；今日已学 ' + ((PP.state.today().newWordIds || []).length) + ' / ' + (p.dailyNewWords || 10) + '</span></div></div>' +
        '<div class="segmented">' + [5, 10, 15, 20].map(function (n) {
          return '<button class="' + (Number(p.dailyNewWords) === n ? 'on' : '') + '" data-newwords="' + n + '">' + n + ' 词</button>';
        }).join('') + '</div>' +
        '<div class="setting-row mt-8"><div class="txt"><b>目标记忆率</b><span>FSRS 参数：越高复习越频繁（默认 90%）</span></div></div>' +
        '<div class="segmented">' + [0.85, 0.90, 0.95].map(function (r) {
          return '<button class="' + (Number(p.desiredRetention) === r ? 'on' : '') + '" data-retention="' + r + '">' + Math.round(r * 100) + '%</button>';
        }).join('') + '</div>' +
        '<div class="setting-row"><div class="txt"><b>中文解释</b><span>初学建议开启；高级阶段可关闭中文提示</span></div><button class="switch ' + (p.showChinese ? 'on' : '') + '" data-toggle="showChinese" aria-label="中文解释"></button></div>' +
      '</div>' +

      '<div class="card mt-12">' +
        '<div class="card-title mb-8">数据与备份</div>' +
        '<button class="btn block secondary" data-export>导出学习记录（JSON 备份）</button>' +
        '<button class="btn block secondary mt-8" data-import>导入备份并覆盖</button>' +
        '<p class="faint mt-8">备份包含课程进度、复习卡、学习日志、金币与公寓状态；不包含发音教室的本地录音（录音只存应用私有目录，不上传、不导出）。导入前会再次确认。</p>' +
        '<button class="btn ghost" style="color:var(--rose);margin-top:8px" data-reset>清空全部本机数据</button>' +
      '</div>' +

      '<div class="card mt-12">' +
        '<div class="card-title mb-8">关于</div>' +
        '<div class="setting-row"><div class="txt"><b>熊猫话匣子 Plauderpanda</b><span>版本 ' + h((PP.updates ? PP.updates.currentVersion() : (info.versionName || PP.appVersion)) || '1.0.0') + ' · 内容包 ' + h(st.contentVersion || C.version) + '</span></div></div>' +
        '<div class="setting-row"><div class="txt"><b>复习算法</b><span>' + h(PP.FSRS.ALGORITHM_VERSION) + '（移植自 py-fsrs 5.1.0，MIT）</span></div></div>' +
        '<div class="setting-row"><div class="txt"><b>更新提示</b><span>查看各版本新增内容；离线应用可手动在浏览器打开 GitHub 发布页</span></div><a class="btn small secondary" href="#/updates">更新记录</a></div>' +
        (revSum ? '<div class="setting-row"><div class="txt"><b>内容来源与校验</b><span>' + revSum.auto + ' 条已自动校验 · ' + revSum.reviewed + ' 条来源复核</span></div><a class="btn small secondary" href="#/review-status">查看</a></div>' : '') +
        '<button class="btn block secondary" data-about>许可、来源与隐私说明</button>' +
      '</div>';
    },
    mount: function (root) {
      var p = PP.state.get().profile;
      root.querySelectorAll('[data-theme]').forEach(function (b) {
        b.addEventListener('click', function () {
          PP.state.update(function (s) { s.profile.theme = b.getAttribute('data-theme'); });
          PP.applyDisplaySettings(); PP.refresh();
        });
      });
      root.querySelectorAll('[data-toggle]').forEach(function (b) {
        b.addEventListener('click', function () {
          var key = b.getAttribute('data-toggle');
          PP.state.update(function (s) { s.profile[key] = !s.profile[key]; });
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-min]').forEach(function (b) {
        b.addEventListener('click', function () {
          PP.state.update(function (s) { s.profile.dailyMinutes = Number(b.getAttribute('data-min')); });
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-newwords]').forEach(function (b) {
        b.addEventListener('click', function () {
          PP.state.update(function (s) { s.profile.dailyNewWords = Number(b.getAttribute('data-newwords')); }, true);
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-retention]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = Number(b.getAttribute('data-retention'));
          PP.state.update(function (s) { s.profile.desiredRetention = v; });
          PP.FSRS.setConfig({ desiredRetention: v });
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-range]').forEach(function (r) {
        r.addEventListener('change', function () {
          var key = r.getAttribute('data-range');
          var val = Number(r.value);
          PP.state.update(function (s) {
            if (key === 'fontScale') s.profile.fontScale = val / 100;
            if (key === 'speechRate') s.profile.speechRate = val / 100;
          });
          PP.applyDisplaySettings(); PP.refresh();
        });
      });
      var test = root.querySelector('[data-test-tts]');
      if (test) test.addEventListener('click', function () {
        PP.audio.speak('Guten Tag! Ich heiße Bao. Wie geht es Ihnen?', { el: test, force: true });
      });
      root.querySelector('[data-export]').addEventListener('click', function () { PP.state.exportBackup(); });
      root.querySelector('[data-import]').addEventListener('click', function () { PP.state.requestImport(); });
      root.querySelector('[data-reset]').addEventListener('click', function () {
        PP.ui.confirm({ title: '清空全部数据？', text: '课程进度、复习卡、金币和公寓都会丢失，且无法恢复。建议先导出备份。', okText: '确认清空', danger: true }).then(function (yes) {
          if (!yes) return;
          PP.state.resetAll();
          location.hash = '#/onboarding';
          location.reload();
        });
      });
      root.querySelector('[data-about]').addEventListener('click', function () {
        var st = PP.state.get();
        var sources = (C.sources || []).map(function (s) {
          return '<li style="margin-bottom:6px"><b>' + h(s.name) + '</b><br><span class="faint">' + h(s.license) + ' · 核查于 ' + h(s.checked_at) + '</span><br><span class="faint">' + h(s.url) + '</span></li>';
        }).join('');
        PP.ui.sheet(
          '<h3>许可、来源与隐私</h3>' +
          '<div class="col" style="gap:12px">' +
          '<div class="tip"><span class="ic">🔒</span><span><b>隐私：</b>应用不申请网络权限，不内置统计或广告 SDK，不需要账号。学习记录只保存在本机；只有你主动导出备份时才会写入你选择的位置。发音教室的本地录音只存在应用私有目录，只在开始录音时按需请求麦克风权限，拒绝后仍可正常学习；录音不上传、不自动导出，也不包含在备份中。</span></div>' +
          '<div><b style="font-size:14px">原创内容与来源说明</b><p class="muted">课程讲解、例句、对话、模拟题、插画与漫画角色均为本项目原创（© 2026 Plauderpanda / Pocket Universe），随项目分发。内容以来源可追溯与自动校验为准，不依赖人工逐字审校：当前 ' + (revSum ? revSum.auto : 0) + ' 条已通过结构、答案与引用自动校验，' + (revSum ? revSum.reviewed : 0) + ' 条完成来源复核；德国生活指南逐条附官方来源与核查日期。可在“我的 → 内容来源与校验”查看。</p></div>' +
          '<div><b style="font-size:14px">开源与参考来源</b><ul style="padding-left:18px;font-size:12.5px" class="muted">' + sources + '</ul></div>' +
          '<div><b style="font-size:14px">发音说明</b><p class="muted">德语发音优先使用随应用打包的内置离线语音（eSpeak），不联网、不依赖手机语音包，失败时才回退系统 TTS。它适合示范与跟读，不是专业语音评估，也不是真人教材录音。</p></div>' +
          '</div>'
        );
      });
    }
  });
})();
