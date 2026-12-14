/* 页面：工具（词典、语法、德国生活、考试中心） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, C = window.PP_CONTENT;
  var h = U.esc;

  /* ================= 工具首页 ================= */
  PP.registerPage('tools', {
    nav: 'tools',
    render: function () {
      var st = PP.state.get();
      var tts = PP.audio.status();
      var wordCount = Object.keys(C.lexicon).length;
      return ui.topbar({ title: '工具', sub: '词典 · 语法 · 考试 · 德国生活' }) +
        '<div class="search-bar" data-open-dict role="button" tabindex="0"><span>' + ui.icon('search') + '</span><span class="faint grow">搜索 ' + wordCount + ' 个德语词条…</span></div>' +
        '<div class="tool-grid mt-12">' +
          toolTile('🎴', '词汇专项', '12 个主题词库与收藏词单，每天限量学新词', '#/vocab', 'orange') +
          toolTile('📖', '离线词典', '中德互查、冠词、复数、例句', '#/tools/dict', 'green') +
          toolTile('🧩', '语法工坊', C.grammarItems.length + ' 个语法点，配例句与随堂小测', '#/tools/grammar', 'orange') +
          toolTile('🎧', '精听练习', '盲听句子 → 语境填空 → 原文对照', '#/listen', 'blue') +
          toolTile('📝', '考试中心', '原创 A1 / B1 模拟卷与成绩解析', '#/exam', 'blue') +
          toolTile('🇩🇪', '德国生活指南', C.lifeItems.length + ' 个主题：登记、保险、垃圾分类…', '#/tools/life', 'rose') +
          toolTile('🆘', '应急德语', '无需解锁，马上能用', '#/emergency', 'rose') +
          toolTile('🏠', '熊猫公寓', '用金币装饰你的小屋', '#/apartment', 'green') +
        '</div>' +
        '<div class="section-head"><h2>发音与语音</h2></div>' +
        '<div class="card"><div class="row"><span class="ic" style="font-size:22px">' + (tts.bundledReady || (tts.ready && tts.german) ? '🔊' : '🔇') + '</span>' +
        '<div class="grow"><b style="font-size:14px">' + (tts.bundledReady ? '内置离线德语语音可用' : (tts.bundledError ? '内置语音加载失败，回退系统 TTS' : '内置离线语音加载中…')) + '</b>' +
        '<div class="faint">' + h(tts.bundledReady ? tts.engine : (tts.engine || 'eSpeak 德语')) + ' · 不依赖手机语音包，不联网</div></div>' +
        '<button class="btn small secondary" data-play="Guten Tag! Willkommen bei Plauderpanda.">' + ui.icon('speaker') + ' 试听</button></div>' +
        '<p class="faint mt-8">内置 eSpeak 德语语音随应用打包，用于示范和跟读，不是专业发音评估，也不是真人教材录音。可在设置中调整语速。</p></div>' +
        '<div class="section-head"><h2>我的词库</h2></div>' +
        '<div class="card"><div class="stat-grid">' +
          '<div class="stat-box"><b>' + wordCount + '</b><span>总词条</span></div>' +
          '<div class="stat-box"><b>' + PP.scheduler.knownWords() + '</b><span>已掌握</span></div>' +
          '<div class="stat-box"><b>' + (st.favorites || []).length + '</b><span>收藏词</span></div>' +
        '</div><a class="btn block secondary mt-12" href="#/tools/dict?fav=1">查看收藏</a></div>';
    },
    mount: function (root) {
      var d = root.querySelector('[data-open-dict]');
      if (d) d.addEventListener('click', function () { location.hash = '#/tools/dict'; });
    }
  });

  function toolTile(em, title, desc, href, color) {
    return '<a class="tool-tile" href="' + href + '"><span class="ic">' + em + '</span><b>' + h(title) + '</b><span>' + h(desc) + '</span></a>';
  }

  /* ================= 词典 ================= */
  var dictQuery = '';
  var dictLevel = 'all';
  var dictFavOnly = false;
  var dictTopic = 'all';

  var TOPICS = {
    all: '全部主题', person: '人物', familie: '家庭', sprache: '语言', land: '国家', stadt: '城市',
    verkehr: '交通', wohnen: '居住', alltag: '日常', buero: '办公', lernen: '学习', zeit: '时间',
    zahlen: '数字', essen: '饮食', einkaufen: '购物', kleidung: '衣物', gesundheit: '健康', koerper: '身体',
    freizeit: '休闲', kommunikation: '沟通', kultur: '文化', natur: '自然', gefuehle: '情感', arbeit: '工作',
    beruf: '职业', gesellschaft: '社会', farben: '颜色', tier: '动物', reise: '旅行', technik: '科技与设备', allgemein: '通用'
  };

  function wordMatches(w, q) {
    if (!q) return true;
    var nq = q.toLowerCase();
    var hay = [w.de, w.zh, w.id, w.ex || '', w.exZh || '', w.pl || ''].join(' ').toLowerCase();
    return hay.indexOf(nq) >= 0;
  }

  PP.registerPage('tools/dict', {
    nav: 'tools',
    render: function (args, query) {
      if (query && query.fav === '1') dictFavOnly = true;
      var st = PP.state.get();
      var favs = st.favorites || [];
      var words = Object.keys(C.lexicon).map(function (k) { return C.lexicon[k]; });
      var filtered = words.filter(function (w) {
        if (dictLevel !== 'all' && w.level !== dictLevel) return false;
        if (dictTopic !== 'all' && w.topic !== dictTopic) return false;
        if (dictFavOnly && favs.indexOf(w.id) < 0) return false;
        return wordMatches(w, dictQuery);
      });
      filtered.sort(function (a, b) { return a.de.localeCompare(b.de, 'de'); });
      var shown = filtered.slice(0, 120);
      var rows = shown.map(function (w) {
        return '<button class="dict-row" data-word="' + h(w.id) + '">' +
          '<div class="grow"><div class="de">' + (w.g ? ui.article(w.g) : '') + h(w.de) + '</div><div class="zh">' + h(w.zh) + '</div></div>' +
          '<span class="chip ' + C.levelColor(w.level) + '">' + h(w.level) + '</span></button>';
      }).join('');
      return ui.topbar({ title: '词典', sub: '离线可用 · ' + filtered.length + ' 个结果' + (filtered.length > 120 ? '（显示前 120）' : ''), back: true }) +
        '<div class="search-bar"><span>' + ui.icon('search') + '</span><input type="search" placeholder="输入德语或中文，例如 Apfel / 苹果" value="' + h(dictQuery) + '" data-dict-input autocomplete="off"><button class="btn small secondary" data-clear-dict>清空</button></div>' +
        '<div class="pill-row mt-12">' +
          ['all', 'L0', 'A1'].map(function (lv) { return '<button class="chip ' + (dictLevel === lv ? 'green' : '') + '" data-dl="' + lv + '">' + (lv === 'all' ? '全部等级' : lv) + '</button>'; }).join('') +
          '<button class="chip ' + (dictFavOnly ? 'orange' : '') + '" data-dfav>★ 收藏 ' + favs.length + '</button>' +
        '</div>' +
        '<div class="mt-8"><select data-dtopic style="width:100%;padding:10px 12px;border-radius:13px;border:1px solid var(--line-strong);background:var(--paper);box-shadow:var(--well);color:var(--ink)">' +
          Object.keys(TOPICS).map(function (t) { return '<option value="' + t + '"' + (dictTopic === t ? ' selected' : '') + '>' + TOPICS[t] + '</option>'; }).join('') +
        '</select></div>' +
        '<div class="mt-12">' + (rows || ui.empty({ mood: 'think', title: '没有找到匹配的词', text: '换个关键词，或者清空筛选条件。' })) + '</div>' +
        (dictFavOnly && favs.length ? '<a class="btn block orange mt-12" href="#/vocab">用收藏词单学习（' + favs.length + ' 词）</a>' : '');
    },
    mount: function (root) {
      var input = root.querySelector('[data-dict-input]');
      if (input) {
        input.addEventListener('input', U.debounce(function () {
          dictQuery = input.value;
          PP.refresh();
          var again = document.querySelector('[data-dict-input]');
          if (again) { again.focus(); try { again.setSelectionRange(again.value.length, again.value.length); } catch (e) {} }
        }, 260));
      }
      root.querySelectorAll('[data-dl]').forEach(function (b) {
        b.addEventListener('click', function () { dictLevel = b.getAttribute('data-dl'); PP.refresh(); });
      });
      var fav = root.querySelector('[data-dfav]');
      if (fav) fav.addEventListener('click', function () { dictFavOnly = !dictFavOnly; PP.refresh(); });
      var sel = root.querySelector('[data-dtopic]');
      if (sel) sel.addEventListener('change', function () { dictTopic = sel.value; PP.refresh(); });
      var clr = root.querySelector('[data-clear-dict]');
      if (clr) clr.addEventListener('click', function () { dictQuery = ''; dictLevel = 'all'; dictTopic = 'all'; dictFavOnly = false; PP.refresh(); });
      root.querySelectorAll('[data-word]').forEach(function (b) {
        b.addEventListener('click', function () { openWord(b.getAttribute('data-word')); });
      });
    }
  });

  function openWord(id) {
    var w = C.lexicon[id];
    if (!w) return;
    var st = PP.state.get();
    var isFav = (st.favorites || []).indexOf(id) >= 0;
    var mastery = PP.scheduler.masteryOf(id);
    var sourceLessons = C.lessons.filter(function (l) { return l.words.indexOf(id) >= 0; });
    var dirHtml = '';
    if (Object.keys(mastery).length) {
      dirHtml = '<div class="row wrap mt-8">' + Object.keys(mastery).map(function (d) {
        var m = mastery[d];
        var label = (PP.scheduler.DIRS[d] || { label: d }).label;
        return '<span class="chip ' + (m >= 2 ? 'green' : (m >= 1 ? 'blue' : '')) + '">' + label + ' ' + (m >= 2 ? '稳固' : (m >= 1 ? '复习中' : '学习中')) + '</span>';
      }).join('') + '</div>';
    }
    var forms = '';
    if (w.pos === 'verb') {
      forms = '<div class="faint mt-8">现在时第三人称：' + h(w.präsens || '—') + (w.perfekt ? ' · 完成时：' + h(w.perfekt) : '') + (w.separable ? ' · 可分动词' : '') + '</div>';
    } else if (w.pos === 'noun') {
      forms = '<div class="faint mt-8">复数：' + (w.pl && w.pl !== '—' ? 'die ' + h(w.pl) : '无复数') + '</div>';
    }
    PP.ui.sheet(
      '<div class="wordcard" style="border:none;box-shadow:none;padding:4px 0">' +
        '<div class="head"><div class="art">' + ui.wordArt(w, 84) + '</div>' +
        '<div class="grow"><div class="headline">' + (w.g ? ui.article(w.g) : '') + '<span class="de">' + h(w.de) + '</span></div>' +
        '<div class="subline">' + h(U.grammarLabel(w.pos)) + ' · ' + h(w.level) + ' · ' + h(TOPICS[w.topic] || w.topic) + '</div>' +
        '<div class="row mt-8"><button class="btn small secondary" data-play="' + h(w.de) + '">' + ui.icon('speaker') + ' 听发音</button>' +
        '<button class="btn small ' + (isFav ? 'orange' : 'secondary') + '" data-fav>' + (isFav ? '★ 已收藏' : '☆ 收藏') + '</button></div></div></div>' +
        '<div class="meaning">' + h(w.zh) + '</div>' + forms + dirHtml +
        (w.ex ? '<div class="example mt-12"><div class="row"><button class="btn small secondary" data-play="' + h(w.ex) + '">' + ui.icon('speaker') + '</button><div class="de" style="font-size:16px">' + h(w.ex) + '</div></div><div class="faint" style="margin-top:3px">' + h(w.exZh || '') + '</div></div>' : '') +
        (w.note ? '<div class="tip mt-12"><span class="ic">💡</span><span>' + h(w.note) + '</span></div>' : '') +
        '<div class="row wrap mt-12" style="gap:6px">' + (PP.review ? PP.review.badge('word', id) : '') + '<span class="faint">来源：' + h(w.source || '原创教材') + '</span></div>' +
      '</div>' +
      (sourceLessons.length ? '<div class="mt-12"><div class="card-title mb-8">出现在课程</div>' + sourceLessons.slice(0, 4).map(function (l) {
        return '<button class="lesson-row" data-lesson="' + l.id + '" style="border:1px solid var(--line);border-radius:12px;margin-bottom:6px"><span class="st">' + l.index + '</span><span class="grow"><b>' + h(l.title) + '</b><span>' + h(l.level) + ' · ' + h(l.titleDe) + '</span></span></button>';
      }).join('') + '</div>' : '')
    );
    var favBtn = document.querySelector('.sheet [data-fav]');
    if (favBtn) favBtn.addEventListener('click', function () {
      PP.state.update(function (s) {
        s.favorites = s.favorites || [];
        var i = s.favorites.indexOf(id);
        if (i >= 0) s.favorites.splice(i, 1); else s.favorites.push(id);
      }, true);
      PP.ui.toast(isFav ? '已取消收藏' : '已收藏');
      openWord(id);
    });
  }

  /* ================= 语法工坊 ================= */
  var grammarOpen = {};
  var grammarFilter = 'all';
  var grammarDrillState = {};
  var lifeFilter = 'all';

  function grammarDrillOf(gid) { return (C.grammarDrills && C.grammarDrills[gid]) || []; }

  function renderGrammarDrill(g) {
    var qs = grammarDrillOf(g.id);
    if (!qs.length) return '';
    var ds = grammarDrillState[g.id];
    if (!ds || !ds.started) {
      var best = PP.state.get().flags && PP.state.get().flags.grammarDrills && PP.state.get().flags.grammarDrills[g.id];
      return '<div class="row wrap mt-12"><button class="btn small orange" data-drill-start="' + g.id + '">🧩 随堂小测 ' + qs.length + ' 题</button>' +
        (best ? '<span class="chip green">最佳 ' + best.best + ' / ' + qs.length + '</span>' : '') + '</div>';
    }
    if (ds.i >= qs.length) {
      var st = PP.state.get();
      if (!st.flags.grammarDrills) st.flags.grammarDrills = {};
      var prev = st.flags.grammarDrills[g.id] || { best: 0, at: 0 };
      if (ds.correct > prev.best) { st.flags.grammarDrills[g.id] = { best: ds.correct, at: Date.now() }; PP.state.save(); }
      return '<div class="card tight mt-12"><div class="row"><b class="grow">🎉 小测完成：' + ds.correct + ' / ' + qs.length + ' 正确</b>' +
        '<button class="btn small secondary" data-drill-start="' + g.id + '">再练一次</button></div></div>';
    }
    var q = qs[ds.i];
    var answered = ds.selected !== null && ds.selected !== undefined;
    return '<div class="card tight mt-12" data-grammar-drill="' + g.id + '">' +
      '<div class="faint mb-8">随堂小测 ' + (ds.i + 1) + ' / ' + qs.length + ' · 已对 ' + ds.correct + '</div>' +
      '<div style="font-weight:700;font-size:14px">' + h(q.q) + '</div>' +
      '<div class="options" style="margin-top:8px">' + q.options.map(function (o, i) {
        var cls = 'option';
        if (answered) {
          if (o === q.answer) cls += ' correct';
          else if (o === ds.selected) cls += ' wrong';
        }
        return '<button class="' + cls + '" data-drill-opt="' + g.id + '" data-val="' + h(o) + '" ' + (answered ? 'disabled' : '') + '><span class="key">' + String.fromCharCode(65 + i) + '</span><span>' + h(o) + '</span></button>';
      }).join('') + '</div>' +
      (answered ? '<div aria-live="polite" class="feedback ' + (ds.selected === q.answer ? 'ok' : 'no') + '"><h4>' + (ds.selected === q.answer ? '✅ 答对了！' : '❌ 正确答案：' + h(q.answer)) + '</h4><p>' + h(q.explain) + '</p></div>' +
        '<button class="btn small mt-8" data-drill-next="' + g.id + '">' + (ds.i + 1 >= qs.length ? '查看结果' : '下一题') + '</button>' : '') +
      '</div>';
  }

  PP.registerPage('tools/grammar', {
    nav: 'tools',
    render: function () {
      var allItems = C.grammarItems.slice().sort(function (a, b) {
        var order = { L0: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
        return (order[a.level] || 9) - (order[b.level] || 9);
      });
      var items = allItems.filter(function (g) {
        return grammarFilter === 'all' || PP.review.statusOf('grammar', g.id).status === grammarFilter;
      });
      var html = items.map(function (g) {
        var open = !!grammarOpen[g.id];
        var body = open ? '<div class="body">' + g.body.map(function (b) {
          var out = '';
          if (b.p) out += '<p class="mt-8">' + h(b.p) + '</p>';
          if (b.de) out += '<div class="de-block" style="margin:8px 0">' + h(b.de) + '</div>' + (b.zh ? '<div class="faint">' + h(b.zh) + '</div>' : '');
          if (b.tip) out += '<div class="tip mt-8"><span class="ic">💡</span><span>' + h(b.tip) + '</span></div>';
          if (b.table) {
            out += '<table class="table mt-8"><thead><tr>' + b.table.head.map(function (c) { return '<th>' + h(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
              b.table.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i > 0 ? ' class="de"' : '') + '>' + h(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
          }
          return out;
        }).join('') +
        beforeLessonLinks(g) + renderGrammarDrill(g) + '</div>' : '';
        return '<div class="grammar-item" data-grammar-item="' + g.id + '"><button class="row" style="width:100%;text-align:left;padding:14px 2px" data-grammar="' + g.id + '">' +
          '<span class="chip ' + C.levelColor(g.level) + '">' + h(g.level) + '</span><span class="grow" style="font-weight:700;font-size:14px">' + h(g.title) + '</span>' +
          (PP.review ? PP.review.badge('grammar', g.id) : '') + '<span class="faint">' + (open ? '▴' : '▾') + '</span></button>' + body + '</div>';
      }).join('');
      var filterStatuses = ['all', 'auto', 'reviewed', 'retired'];
      var filterLabels = { all: '全部', auto: '已校验', reviewed: '已复核', retired: '已退役' };
      var filterBar = '<div class="pill-row" style="margin-bottom:10px">' + filterStatuses.map(function (st) {
        var n = st === 'all' ? C.grammarItems.length : PP.review.filter('grammar', st).length;
        return '<button class="chip ' + (grammarFilter === st ? 'green' : '') + '" data-grammar-filter="' + st + '">' + filterLabels[st] + ' ' + n + '</button>';
      }).join('') + '</div>';
      return ui.topbar({ title: '语法工坊', sub: C.grammarItems.length + ' 个语法点 · 中文讲解 + 德语句型', back: true }) +
        '<div class="tip mb-12"><span class="ic">🏗️</span><span>语法不是拿来背的，是拿来造句的。每个语法点都配了可点的例句和对应课程，建议学完课程后回来查阅。</span></div>' +
        filterBar +
        '<div class="card" style="padding:4px 14px">' + (html || ui.empty({ mood: 'think', title: '没有符合条件的语法点', text: '当前筛选：“' + filterLabels[grammarFilter] + '”。' })) + '</div>' +
        '<p class="faint mt-8">全部条目均由本项目原创编写，并通过结构、答案与引用完整性自动校验；来源与校验说明见“我的 → 内容来源与校验”。</p>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-grammar]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-grammar');
          grammarOpen[id] = !grammarOpen[id];
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-grammar-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          grammarFilter = b.getAttribute('data-grammar-filter') || 'all';
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-drill-start]').forEach(function (b) {
        b.addEventListener('click', function () {
          var gid = b.getAttribute('data-drill-start');
          grammarDrillState[gid] = { started: true, i: 0, selected: null, correct: 0 };
          grammarOpen[gid] = true;
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-drill-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          var gid = b.getAttribute('data-drill-opt');
          var ds = grammarDrillState[gid];
          var qs = grammarDrillOf(gid);
          if (!ds || ds.selected !== null || !qs[ds.i]) return;
          ds.selected = b.getAttribute('data-val');
          if (ds.selected === qs[ds.i].answer) { ds.correct += 1; PP.audio.success(); } else { PP.audio.fail(); }
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-drill-next]').forEach(function (b) {
        b.addEventListener('click', function () {
          var gid = b.getAttribute('data-drill-next');
          var ds = grammarDrillState[gid];
          if (!ds) return;
          ds.i += 1;
          ds.selected = null;
          PP.refresh();
        });
      });
    }
  });

  function beforeLessonLinks(g) {
    if (!(g.lessons || []).length) return '';
    return '<div class="row wrap mt-12">' + g.lessons.map(function (lid) {
      var l = C.lessonById(lid);
      return l ? '<a class="chip green" href="#/lesson/' + l.id + '">去练习：' + h(l.title) + '</a>' : '';
    }).join('') + '</div>';
  }

  /* ================= 德国生活指南 ================= */
  PP.registerPage('tools/life', {
    nav: 'tools',
    render: function (args) {
      var id = args && args[0];
      if (id) {
        var t = C.lifeItems.find(function (x) { return x.id === id; });
        if (!t) return ui.topbar({ title: '主题不存在', back: true }) + ui.empty({ title: '找不到这篇指南' });
        return ui.topbar({ title: t.title, sub: '德国生活指南', back: true }) +
          '<div class="card"><div class="row"><span style="font-size:30px">' + t.emoji + '</span><p class="muted" style="font-size:13.5px">' + h(t.summary) + '</p></div>' +
          '<div class="row wrap mt-8" style="gap:6px">' + (PP.review ? PP.review.badge('life', t.id) : '') + '<span class="faint" style="font-size:11px">原创整理 · 每条附官方来源与核查日期（非法律/行政建议）</span></div></div>' +
          t.sections.map(function (s) {
            return '<div class="card mt-12"><div class="card-title mb-8">' + h(s.h) + '</div><p class="muted" style="font-size:13.5px">' + h(s.p) + '</p></div>';
          }).join('') +
          '<div class="section-head"><h2>马上能用的句子</h2></div>' +
          '<div class="card">' + t.phrases.map(function (p) {
            return '<div class="row" style="padding:9px 0;border-bottom:1px solid var(--line)"><div class="grow"><div class="de" style="font-size:17px;font-weight:600">' + h(p.de) + '</div><div class="faint">' + h(p.zh) + '</div></div>' +
              '<button class="icon-btn" data-play="' + h(p.de) + '" aria-label="播放">' + ui.icon('speaker') + '</button></div>';
          }).join('') + '</div>' +
          '<div class="card mt-12"><div class="faint">适用范围：' + h(t.jurisdiction) + '<br>来源：<a href="' + h(t.source_url) + '" onclick="return false">' + h(t.source_url) + '</a><br>核查日期：' + h(t.checked_at) + ' · 计划复查：' + h(t.review_due) + '</div>' +
          '<div class="tip mt-8"><span class="ic">⚠️</span><span>' + h(t.disclaimer) + '</span></div></div>';
      }
      var lifeStatuses = ['all', 'auto', 'reviewed', 'retired'];
      var lifeLabels = { all: '全部', auto: '已校验', reviewed: '已复核', retired: '已退役' };
      var lifeItems = C.lifeItems.filter(function (t) {
        return lifeFilter === 'all' || PP.review.statusOf('life', t.id).status === lifeFilter;
      });
      var lifeFilterBar = '<div class="pill-row" style="margin-bottom:10px">' + lifeStatuses.map(function (st) {
        var n = st === 'all' ? C.lifeItems.length : PP.review.filter('life', st).length;
        return '<button class="chip ' + (lifeFilter === st ? 'green' : '') + '" data-life-filter="' + st + '">' + lifeLabels[st] + ' ' + n + '</button>';
      }).join('') + '</div>';
      return ui.topbar({ title: '德国生活指南', sub: C.lifeItems.length + ' 个主题 · 语言任务与社会规则结合', back: true }) +
        '<div class="tip mb-8"><span class="ic">🇩🇪</span><span>每条信息都标了适用范围、官方来源与核查日期，并经自动校验完整性。法规和行政流程会变化，办事前请查官方最新信息；本指南不构成法律或行政建议。</span></div>' +
        lifeFilterBar +
        '<div class="card">' + (lifeItems.length ? lifeItems.map(function (t) {
          return '<button class="life-row" data-life="' + t.id + '"><span class="em">' + t.emoji + '</span><div class="grow"><b>' + h(t.title) + '</b><span>' + h(t.summary.slice(0, 30)) + '…</span></div>' +
            (PP.review ? PP.review.badge('life', t.id) : '') + '<span class="chev">' + ui.icon('chevron') + '</span></button>';
        }).join('') : ui.empty({ mood: 'think', title: '没有符合条件的主题', text: '当前筛选：“' + lifeLabels[lifeFilter] + '”。' })) + '</div>';
    },
    mount: function (root, args) {
      root.querySelectorAll('[data-life]').forEach(function (b) {
        b.addEventListener('click', function () { location.hash = '#/tools/life/' + b.getAttribute('data-life'); });
      });
      root.querySelectorAll('[data-life-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          lifeFilter = b.getAttribute('data-life-filter') || 'all';
          PP.refresh();
        });
      });
    }
  });

  /* ================= 考试中心 ================= */
  var exState = null; // {examId, answers, texts, submitted, result, self}
  var exTimer = null;

  function examById(id) { return C.exams.find(function (e) { return e.id === id; }); }

  PP.registerPage('exam', {
    nav: 'tools',
    render: function (args) {
      var id = args && args[0];
      if (id) return renderExamRun(id);
      // 回到考试中心列表时清除上一份结果视图，但保留已保存的记录
      if (exState && exState.result) exState = null;
      stopExamTimer();
      var attempts = PP.state.get().exams || [];
      return ui.topbar({ title: '考试中心', sub: '原创模拟题 · 明确标注非官方', back: true }) +
        '<div class="tip mb-12"><span class="ic">📝</span><span>模拟题全部原创，题型参考 CEFR A1 / B1 能力描述与公开考试说明，不是 Goethe/telc 官方试题，也不代表官方授权。模拟成绩不等于真实考试成绩。</span></div>' +
        C.exams.map(function (ex) {
          var best = attempts.filter(function (a) { return a.examId === ex.id; }).reduce(function (m, a) { return Math.max(m, a.score || 0); }, 0);
          return '<div class="card mt-12"><div class="row"><div class="grow"><div class="card-title">' + h(ex.title) + '</div>' +
            '<div class="faint">' + ex.minutes + ' 分钟 · 阅读 ' + ex.sections[0].items.length + ' 题 · 听力 ' + ex.sections[1].items.length + ' 题 · 写作 ' + ex.sections[2].tasks.length + ' 任务 · 口语 ' + ex.sections[3].tasks.length + ' 任务</div></div>' +
            '<span class="chip ' + (best >= 60 ? 'green' : '') + '">' + (best ? '最佳 ' + best + '%' : '未完成') + '</span></div>' +
            '<div class="row wrap mt-8" style="gap:6px">' + (PP.review ? PP.review.badge('exam', ex.id) : '') + '<span class="faint" style="font-size:11px">原创模拟题，非官方试题；答案与选项经自动校验</span></div>' +
            '<a class="btn block mt-12" href="#/exam/' + ex.id + '">开始模拟考试</a>' +
            '<div class="row wrap mt-8"><span class="chip">阅读</span><span class="chip orange">听力</span><span class="chip blue">写作 · 自评</span><span class="chip rose">口语 · 自评</span></div></div>';
        }).join('') +
        (attempts.length ? '<div class="section-head"><h2>我的考试记录</h2></div><div class="card">' + attempts.slice().reverse().map(function (a) {
          return '<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="grow"><b style="font-size:13.5px">' + h(a.title) + '</b><div class="faint">' + U.fmtDateTime(a.at) + '</div></div><span class="chip ' + (a.score >= 60 ? 'green' : 'orange') + '">' + a.score + '%</span></div>';
        }).join('') + '</div>' : '');
    },
    mount: function (root, args, query) {
      var id = args && args[0];
      if (id) {
        if (exState && exState.result) mountExamResult(root);
        else mountExamRun(root);
      }
    },
    onBack: function () {
      if (exState && exState.running && !exState.result) {
        PP.ui.confirm({ title: '退出模拟考试？', text: '本次作答不会保存。', okText: '退出', cancelText: '继续考试' }).then(function (yes) { if (yes) { stopExamTimer(); exState = null; location.hash = '#/exam'; } });
        return true;
      }
      if (exState && exState.result) {
        // 让返回先回到考试列表
        return false;
      }
      return false;
    }
  });

  function writeHintsHtml(text, task) {
    if (!PP.writing) return '';
    var res = PP.writing.check(text, { minWords: task && task.minWords, letter: true });
    return '<div class="faint write-sum">' + h(PP.writing.summaryText(res)) + '</div>' +
      (res.issues.length ? '<ul class="write-list">' + res.issues.map(function (it) { return '<li>' + h(it.message) + '</li>'; }).join('') + '</ul>' : '');
  }

  function renderExamRun(id) {
    var ex = examById(id);
    if (!ex) return ui.topbar({ title: '考试不存在', back: true }) + ui.empty({ title: '找不到这套试卷' });
    if (exState && exState.examId === id && exState.result) return renderExamResult();
    if (!exState || exState.examId !== id) {
      var savedDrafts = (PP.state.get().drafts && PP.state.get().drafts[id]) || {};
      exState = { examId: id, running: true, answers: {}, texts: Object.assign({}, savedDrafts), submitted: false, result: null, startedAt: Date.now() };
      startExamTimer(ex);
    }
    var remaining = Math.max(0, ex.minutes * 60 - Math.floor((Date.now() - exState.startedAt) / 1000));
    var sections = ex.sections.map(function (sec, si) {
      var body = '';
      if (sec.kind === 'auto') {
        body = sec.items.map(function (it, ii) {
          var key = sec.id + ':' + ii;
          var chosen = exState.answers[key];
          var isListen = it.type === 'listen';
          return '<div class="card tight mt-8" data-item="' + key + '"><div class="prompt">' + (ii + 1) + '. ' + h(it.prompt) + '</div>' +
            (it.text ? '<div class="de" style="font-size:16px;margin:8px 0;padding:10px 12px;background:var(--cream-2);border-radius:12px">' + h(it.text) + '</div>' : '') +
            (isListen ? '<div class="row mt-8"><button class="btn small secondary" data-play="' + h(it.audio) + '">' + ui.icon('speaker') + ' 播放</button><button class="btn small secondary" data-play="' + h(it.audio) + '" data-rate="0.7">🐢 慢速</button><span class="faint">可重复播放</span></div>' : '') +
            '<div class="options" style="margin-top:8px">' + it.options.map(function (o) {
              return '<button class="option' + (chosen === o ? ' correct' : '') + '" data-ans="' + h(key) + '" data-val="' + h(o) + '" style="min-height:46px;padding:10px 12px;' + (chosen === o ? 'border-color:var(--bamboo);background:var(--bamboo-tint)' : '') + '">' + h(o) + '</button>';
            }).join('') + '</div></div>';
        }).join('');
      } else {
        body = sec.tasks.map(function (t, ti) {
          var key = sec.id + ':' + ti;
          var isWrite = sec.id === 'schreiben';
          return '<div class="card tight mt-8"><div class="prompt"><b>' + (ti + 1) + '.</b> ' + h(t.prompt) + '</div>' +
            (t.zh ? '<div class="faint mt-8">' + h(t.zh) + '</div>' : '') +
            (isWrite ?
              '<textarea data-text="' + key + '" rows="5" placeholder="在这里写德语…" style="width:100%;margin-top:10px;padding:12px;border-radius:14px;border:1px solid var(--line-strong);background:var(--paper-2);box-shadow:var(--well);color:var(--ink);font-family:var(--font-de);font-size:16px;resize:vertical;outline:none">' + h(exState.texts[key] || '') + '</textarea>' +
              '<div class="faint mt-8" data-count="' + key + '">' + countWords(exState.texts[key] || '') + ' 词</div>' +
              '<div class="write-hints mt-8" data-write-hints="' + key + '" aria-live="polite">' + writeHintsHtml(exState.texts[key] || '', t) + '</div>' +
              '<div class="faint mt-8" data-draft-saved="' + key + '">' + (exState.texts[key] ? '已载入上次草稿（自动保存在本机）' : '草稿会自动保存在本机，下次打开继续写') + '</div>' :
              '<div class="tip mt-8"><span class="ic">🎤</span><span>这是口语任务：请大声说出来，并对照量规自评。想听自己的发音，可到“发音教室”按需开启本地录音回放。</span></div>') +
            '</div>';
        }).join('');
      }
      return '<div class="section-head"><h2>' + h(sec.title) + '</h2><span class="faint">' + sec.minutes + ' 分钟</span></div>' +
        (sec.intro ? '<p class="muted" style="font-size:12.5px;margin-bottom:6px">' + h(sec.intro) + '</p>' : '') + body;
    }).join('');

    return '<div class="lesson-top" style="position:sticky;background:var(--cream)"><button class="close" data-exit-exam>×</button>' +
      '<div class="bar"><b>' + h(ex.title) + '</b><div class="faint">模拟考试 · 非官方试题</div></div>' +
      '<span class="chip orange" data-timer>' + fmtTime(remaining) + '</span></div>' +
      '<div class="stage">' + sections +
      '<button class="btn block mt-20" data-submit-exam>交卷并评分</button>' +
      '<p class="faint mt-8">交卷后阅读与听力自动评分并给出解析；写作与口语提供量规自评与参考范文。</p></div>';
  }

  function countWords(t) { return t.trim() ? t.trim().split(/\s+/).length : 0; }
  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function startExamTimer(ex) {
    stopExamTimer();
    exTimer = setInterval(function () {
      if (!exState || !exState.running || !location.hash.indexOf('#/exam/')) { stopExamTimer(); return; }
      if (location.hash.indexOf('#/exam/') !== 0) { stopExamTimer(); return; }
      var remaining = ex.minutes * 60 - Math.floor((Date.now() - exState.startedAt) / 1000);
      var el = document.querySelector('[data-timer]');
      if (el) el.textContent = fmtTime(Math.max(0, remaining));
      if (remaining <= 0 && !exState.submitted) {
        stopExamTimer();
        finishExam(true);
      }
    }, 1000);
  }
  function stopExamTimer() { if (exTimer) { clearInterval(exTimer); exTimer = null; } }

  function mountExamRun(root) {
    root.querySelectorAll('[data-ans]').forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-ans');
        exState.answers[key] = b.getAttribute('data-val');
        // 更新该题选项高亮
        var card = b.closest('[data-item]');
        card.querySelectorAll('[data-ans]').forEach(function (x) {
          x.classList.remove('correct');
          x.style.borderColor = '';
          x.style.background = '';
        });
        b.classList.add('correct');
        b.style.borderColor = 'var(--bamboo)';
        b.style.background = 'var(--bamboo-tint)';
      });
    });
    root.querySelectorAll('[data-text]').forEach(function (ta) {
      ta.addEventListener('input', function () {
        var key = ta.getAttribute('data-text');
        exState.texts[key] = ta.value;
        try {
          var st = PP.state.get();
          if (!st.drafts) st.drafts = {};
          if (!st.drafts[exState.examId]) st.drafts[exState.examId] = {};
          st.drafts[exState.examId][key] = ta.value;
          PP.state.save();
          var sv = root.querySelector('[data-draft-saved="' + key + '"]');
          if (sv) sv.textContent = '草稿已自动保存（仅存本机）';
        } catch (e) {}
        var c = root.querySelector('[data-count="' + key + '"]');
        if (c) c.textContent = countWords(ta.value) + ' 词';
        var hints = root.querySelector('[data-write-hints="' + key + '"]');
        if (hints) {
          var parts = key.split(':');
          var ex = examById(exState.examId);
          var sec = ex && ex.sections.filter(function (s) { return s.id === parts[0]; })[0];
          var task = sec && sec.tasks ? sec.tasks[Number(parts[1])] : null;
          hints.innerHTML = writeHintsHtml(ta.value, task);
        }
      });
    });
    var exit = root.querySelector('[data-exit-exam]');
    if (exit) exit.addEventListener('click', function () {
      PP.ui.confirm({ title: '退出模拟考试？', text: '本次作答不会保存。', okText: '退出', cancelText: '继续考试' }).then(function (yes) {
        if (yes) { stopExamTimer(); exState = null; location.hash = '#/exam'; }
      });
    });
    var sub = root.querySelector('[data-submit-exam]');
    if (sub) sub.addEventListener('click', function () {
      PP.ui.confirm({ title: '确认交卷？', text: '交卷后不能修改答案。', okText: '交卷' }).then(function (yes) {
        if (yes) finishExam(false);
      });
    });
  }

  function finishExam(auto) {
    if (!exState || exState.submitted) return;
    var ex = examById(exState.examId);
    exState.submitted = true;
    exState.running = false;
    stopExamTimer();
    // 自动评分
    var autoScores = {};
    ex.sections.forEach(function (sec) {
      if (sec.kind !== 'auto') return;
      var correct = 0;
      sec.items.forEach(function (it, ii) {
        if (exState.answers[sec.id + ':' + ii] === it.answer) correct += 1;
      });
      autoScores[sec.id] = { correct: correct, total: sec.items.length, pct: Math.round(correct / sec.items.length * 100) };
    });
    exState.self = { schreiben: [], sprechen: [] };
    exState.checked = { schreiben: [], sprechen: [] };
    exState.result = { auto: autoScores, checked: exState.checked, selfPct: { schreiben: 0, sprechen: 0 }, score: 0, autoSubmitted: !!auto };
    recomputeExamScore(ex);
    PP.audio.coin();
    PP.refresh();
  }

  function recomputeExamScore(ex) {
    var r = exState.result;
    var parts = [];
    ex.sections.forEach(function (sec) {
      if (sec.kind === 'auto') parts.push(r.auto[sec.id] ? r.auto[sec.id].pct : 0);
      else {
        var total = sec.tasks.reduce(function (n, t) { return n + t.criteria.length; }, 0);
        var done = (r.checked[sec.id] || []).length;
        r.selfPct[sec.id] = total ? Math.round(done / total * 100) : 0;
        parts.push(r.selfPct[sec.id]);
      }
    });
    r.score = Math.round(parts.reduce(function (a, b) { return a + b; }, 0) / parts.length);
  }

  function renderExamResult() {
    var ex = examById(exState.examId);
    var r = exState.result;
    var score = r.score;
    var detail = ex.sections.map(function (sec) {
      if (sec.kind === 'auto') {
        var sc = r.auto[sec.id] || { correct: 0, total: sec.items.length, pct: 0 };
        var items = sec.items.map(function (it, ii) {
          var chosen = exState.answers[sec.id + ':' + ii];
          var ok = chosen === it.answer;
          return '<div class="card tight mt-8"><div class="row"><span class="chip ' + (ok ? 'green' : 'rose') + '">' + (ok ? '✓ 正确' : '✗ 错误') + '</span><span class="faint">第 ' + (ii + 1) + ' 题</span></div>' +
            '<div class="muted mt-8" style="font-size:13px">' + h(it.prompt) + '</div>' +
            (it.text ? '<div class="faint" style="margin-top:4px">原文：' + h(it.text) + '</div>' : '') +
            (it.audio && sec.id === 'hoeren' ? '<div class="faint" style="margin-top:4px">音频文本：' + h(it.audio) + '</div>' : '') +
            '<div style="margin-top:6px;font-size:13px">你的答案：<b>' + h(chosen || '未作答') + '</b>' + (ok ? '' : ' · 正确答案：<b>' + h(it.answer) + '</b>') + '</div>' +
            '<div class="faint" style="margin-top:4px">' + h(it.explain) + '</div></div>';
        }).join('');
        return '<div class="section-head"><h2>' + h(sec.title) + '</h2><span class="chip ' + (sc.pct >= 60 ? 'green' : 'orange') + '">' + sc.correct + ' / ' + sc.total + ' · ' + sc.pct + '%</span></div>' + items;
      }
      // rubric
      var tasks = sec.tasks.map(function (t, ti) {
        var checked = (r.checked[sec.id] || []);
        var boxes = t.criteria.map(function (c, ci) {
          var key = ti + ':' + ci;
          return '<label><input type="checkbox" data-self="' + sec.id + ':' + key + '" ' + (checked.indexOf(key) >= 0 ? 'checked' : '') + '><span>' + h(c.label) + '</span></label>';
        }).join('');
        return '<div class="card tight mt-8"><div class="prompt"><b>' + (ti + 1) + '.</b> ' + h(t.prompt) + '</div>' +
          (t.zh ? '<div class="faint mt-8">' + h(t.zh) + '</div>' : '') +
          (exState.texts[sec.id + ':' + ti] ? '<div class="de" style="font-size:14px;margin-top:8px;padding:10px 12px;background:var(--cream-2);border-radius:12px;white-space:pre-wrap">' + h(exState.texts[sec.id + ':' + ti]) + '</div>' : '') +
          '<details class="mt-8"><summary class="btn small secondary" style="display:inline-flex">查看参考范文</summary><div class="de" style="font-size:14px;margin-top:8px;padding:10px 12px;background:var(--cream-2);border-radius:12px">' + h(t.sample) + '</div></details>' +
          '<div class="faint mt-8">对照量规自评（达成即勾选）：</div><div class="rubric mt-8">' + boxes + '</div></div>';
      }).join('');
      return '<div class="section-head"><h2>' + h(sec.title) + '</h2><span class="chip blue">自评 ' + (r.selfPct[sec.id] || 0) + '%</span></div>' +
        '<div class="tip mb-8"><span class="ic">ℹ️</span><span>写作与口语没有可靠的全自动评分，因此使用明确量规自评，不计入官方意义上的分数。勾选你达成的条目即可更新总分。</span></div>' + tasks;
    }).join('');

    return '<div class="stage">' +
      '<div class="result-hero"><img src="' + ui.mascot(score >= 60 ? 'proud' : 'think') + '" alt="">' +
      '<h2>' + (r.autoSubmitted ? '时间到，已自动交卷' : '模拟考试完成') + '</h2>' +
      '<p>' + h(ex.title) + ' · 总分 <b style="color:var(--ink)">' + score + '%</b>（含写作口语自评）</p></div>' +
      '<div class="result-stats">' + ex.sections.map(function (sec) {
        var v;
        if (sec.kind === 'auto') v = r.auto[sec.id] ? r.auto[sec.id].pct + '%' : '—';
        else v = (r.selfPct[sec.id] || 0) + '%';
        return '<div class="b"><b>' + v + '</b><span>' + h(sec.title.split(' ')[0]) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="tip mt-12"><span class="ic">⚠️</span><span>' + h(ex.note) + '</span></div>' +
      detail +
      '<div class="btn-row mt-16"><a class="btn secondary" href="#/exam">返回考试中心</a><button class="btn" data-retry-exam>再考一次</button></div>' +
    '</div>';
  }

  function mountExamResult(root) {
    var ex = examById(exState.examId);
    root.querySelectorAll('[data-self]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var parts = cb.getAttribute('data-self').split(':');
        var sec = parts[0], key = parts[1] + ':' + parts[2];
        var arr = exState.result.checked[sec] || (exState.result.checked[sec] = []);
        var i = arr.indexOf(key);
        if (cb.checked && i < 0) arr.push(key);
        if (!cb.checked && i >= 0) arr.splice(i, 1);
        recomputeExamScore(ex);
        saveExamAttempt();
        PP.refresh();
      });
    });
    var retry = root.querySelector('[data-retry-exam]');
    if (retry) retry.addEventListener('click', function () {
      var id = exState.examId;
      exState = null;
      if (location.hash === '#/exam/' + id) PP.refresh();
      else location.hash = '#/exam/' + id;
    });
    // 保存记录（幂等更新同一条）
    saveExamAttempt();
    var back = root.querySelector('[data-exit-exam]');
    if (back) back.addEventListener('click', function () { exState = null; location.hash = '#/exam'; });
  }

  function saveExamAttempt() {
    var ex = examById(exState.examId);
    var r = exState.result;
    if (!r) return;
    recomputeExamScore(ex);
    var st = PP.state.get();
    st.exams = st.exams || [];
    var rec = {
      examId: ex.id, title: ex.title, at: Date.now(), score: r.score,
      auto: r.auto, self: { schreiben: r.selfPct.schreiben || 0, sprechen: r.selfPct.sprechen || 0 }
    };
    if (exState.attemptIndex === undefined || exState.attemptIndex < 0) {
      exState.attemptIndex = st.exams.length;
      st.exams.push(rec);
    } else {
      st.exams[exState.attemptIndex] = rec;
      rec.at = st.exams[exState.attemptIndex] ? st.exams[exState.attemptIndex].at : Date.now();
      st.exams[exState.attemptIndex].score = r.score;
      st.exams[exState.attemptIndex].self = rec.self;
    }
    if (r.score >= 60) E.checkAchievements();
    PP.state.save();
  }
})();
