/* 页面：精听练习（盲听句子 → 语境填空 → 看原文与再听） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, C = window.PP_CONTENT;
  var h = U.esc;

  var session = null;

  function pickWords() {
    var all = Object.keys(C.lexicon).map(function (id) { return C.lexicon[id]; })
      .filter(function (w) { return w && w.ex && w.pos !== 'phrase' && w.pos !== 'num'; });
    var dueIds = {};
    try {
      if (PP.scheduler) {
        PP.scheduler.dailyQueue(20).forEach(function (card) { dueIds[card.senseId] = true; });
      }
    } catch (e) {}
    var due = all.filter(function (w) { return dueIds[w.id]; });
    var rest = U.shuffle(all.filter(function (w) { return !dueIds[w.id]; }));
    var picked = [];
    function take(list, n) {
      for (var i = 0; i < list.length && picked.length < 8 && n > 0; i++) {
        var w = list[i];
        if (picked.some(function (x) { return x.id === w.id; })) continue;
        var ex = E.makeCardExercise(w, 'context', 'listen:' + w.id);
        if (!ex || ex.dir !== 'context' || !ex.sentenceDe || !ex.options) continue;
        picked.push(w);
        n -= 1;
      }
    }
    take(U.shuffle(due), 4);
    take(rest, 8 - picked.length);
    return picked.map(function (w) {
      var ex = E.makeCardExercise(w, 'context', 'listen:' + w.id);
      return { word: w, ex: ex };
    }).filter(function (it) { return it.ex; });
  }

  function ensureSession(reset) {
    if (!session || reset || session.done) {
      session = { items: pickWords(), idx: 0, selected: null, correct: 0, done: false };
    }
    return session;
  }

  function playButtons(text) {
    return '<div class="row wrap" style="justify-content:center;gap:8px">' +
      '<button class="big-audio" data-play="' + h(text) + '" aria-label="播放句子">' + ui.icon('speaker') + '</button>' +
      '<button class="btn small secondary" data-play="' + h(text) + '" data-rate="0.65">🐢 慢速</button>' +
      '<button class="btn small secondary" data-play="' + h(text) + '">🔊 再听一次</button>' +
      '</div>';
  }

  PP.registerPage('listen', {
    nav: 'tools',
    render: function () {
      var s = ensureSession(false);
      var head = ui.topbar({ title: '精听练习', sub: '盲听 · 语境填空 · 原文对照', back: true });
      var tip = '<div class="tip mb-12"><span class="ic">🎧</span><span>先点播放，只听不看文字；再选择正确的词补全句子。答完后才会显示完整原文与中文，方便你逐句精听。</span></div>';
      if (!s.items.length) {
        return head + tip + ui.empty({ mood: 'think', title: '暂时没有可用的精听句子', text: '完成几节课程后再来精听，效果更好。' });
      }
      if (s.done) {
        var pct = Math.round(s.correct / s.items.length * 100);
        var mood = pct >= 80 ? 'proud' : (pct >= 50 ? 'happy' : 'think');
        return head + tip +
          '<div class="result-hero"><img src="' + ui.mascot(mood) + '" alt="">' +
          '<h2>精听完成！</h2><p>本组听对 ' + s.correct + ' / ' + s.items.length + ' 句 · ' + pct + '%</p></div>' +
          '<div class="result-stats"><div class="b"><b>' + s.correct + '</b><span>听对</span></div><div class="b"><b>' + (s.items.length - s.correct) + '</b><span>需再听</span></div><div class="b"><b>' + s.items.length + '</b><span>本组句数</span></div></div>' +
          '<div class="btn-row mt-16"><button class="btn secondary" data-listen-again>再练一组</button><a class="btn" href="#/tools">回到工具</a></div>';
      }
      var it = s.items[s.idx];
      var w = it.word, ex = it.ex;
      var answered = s.selected !== null && s.selected !== undefined;
      var opts = ex.options.map(function (o, i) {
        var cls = 'option';
        if (answered) {
          if (U.normalizeDe(String(o)) === U.normalizeDe(String(ex.answer))) cls += ' correct';
          else if (U.normalizeDe(String(o)) === U.normalizeDe(String(s.selected))) cls += ' wrong';
        }
        return '<button class="' + cls + '" data-listen-opt="' + h(o) + '" ' + (answered ? 'disabled' : '') + '><span class="key">' + String.fromCharCode(65 + i) + '</span><span class="de">' + h(o) + '</span></button>';
      }).join('');
      var fb = '';
      if (answered) {
        var ok = U.normalizeDe(String(s.selected)) === U.normalizeDe(String(ex.answer));
        fb = '<div aria-live="polite" class="feedback ' + (ok ? 'ok' : 'no') + '"><h4>' + (ok ? '✅ 听对了！' : '📖 正确答案：' + h(ex.answer)) + '</h4>' +
          '<p>' + h(ex.explain || '') + '</p>' +
          '<div class="de" style="font-size:16px;font-weight:600;margin-top:8px;line-height:1.45">' + h(w.ex) + '</div>' +
          '<div class="faint" style="margin-top:2px">' + h(w.exZh || '') + '</div>' +
          '<div class="row mt-8" style="gap:8px"><button class="btn small secondary" data-play="' + h(w.ex) + '">' + ui.icon('speaker') + ' 听原文</button>' +
          '<button class="btn small secondary" data-play="' + h(w.ex) + '" data-rate="0.65">🐢 慢速</button></div>' +
          '</div><button class="btn block mt-12" data-listen-next>' + (s.idx + 1 >= s.items.length ? '查看结果' : '下一句') + '</button>';
      }
      return head + tip +
        '<div class="stage" data-listen-step>' +
        '<div class="stage-title">精听 · 第 ' + (s.idx + 1) + ' / ' + s.items.length + ' 句</div>' +
        '<div class="card mt-8 center">' +
          '<div class="faint mb-8">点击喇叭，听整句德语</div>' +
          playButtons(w.ex) +
          '<div class="prompt mt-12" style="text-align:left"><b>听句子</b>：选出正确的词补全下面这句。</div>' +
          '<div class="de" style="font-size:17px;font-weight:600;margin-top:10px;padding:12px;border-radius:14px;background:var(--paper-2);box-shadow:var(--well);text-align:left">' + h(ex.sentenceDe || '') + '</div>' +
          '<div class="options" style="margin-top:10px">' + opts + '</div>' +
          fb +
        '</div></div>';
    },
    mount: function (root) {
      var s = ensureSession(false);
      root.querySelectorAll('[data-listen-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!s || s.done || s.selected !== null) return;
          s.selected = b.getAttribute('data-listen-opt');
          var ex = s.items[s.idx].ex;
          if (U.normalizeDe(String(s.selected)) === U.normalizeDe(String(ex.answer))) { s.correct += 1; PP.audio.success(); } else { PP.audio.fail(); }
          PP.refresh();
        });
      });
      var next = root.querySelector('[data-listen-next]');
      if (next) next.addEventListener('click', function () {
        if (!s) return;
        s.idx += 1;
        s.selected = null;
        if (s.idx >= s.items.length) s.done = true;
        PP.refresh();
      });
      var again = root.querySelector('[data-listen-again]');
      if (again) again.addEventListener('click', function () {
        ensureSession(true);
        PP.refresh();
      });
    },
    onBack: function () {
      session = null;
      return false;
    }
  });
})();
