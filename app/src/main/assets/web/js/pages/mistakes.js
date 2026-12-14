/* 页面：错题本与薄弱点专项（换题型 / 换语境重练） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, S = PP.scheduler, C = window.PP_CONTENT;
  var h = U.esc;

  PP.registerPage('mistakes', {
    nav: 'review',
    render: function () {
      var st = PP.state.get();
      var sum = PP.state.mistakeSummary();
      var active = sum.active;
      var header = ui.topbar({ title: '错题本', sub: '换题型重练 · 答对移入已攻克', back: true });
      var resume = st.activeSession && st.activeSession.lessonId === 'CUSTOM.mistakes' &&
        (Date.now() - (st.activeSession.resumeAt || 0) < 12 * 3600 * 1000)
        ? '<div class="card tight mt-12 row"><span style="font-size:20px">⏸</span><div class="grow"><b style="font-size:14px">上次还有重练没做完</b><div class="faint">进度已保存，可以接着练</div></div><a class="btn small secondary" href="#/lesson/CUSTOM.mistakes">继续</a></div>'
        : '';

      if (!active.length) {
        return header + resume +
          ui.empty({
            mood: 'happy',
            title: '错题本清空了',
            text: sum.resolvedCount
              ? ('你已经攻克了 ' + sum.resolvedCount + ' 道错题，继续保持。新的错题会自动收集到这里。')
              : '在做课程、词库或复习时答错的词汇题会自动收集到这里。',
            action: '<a class="btn mt-12" href="#/learn">去学习</a>'
          }) +
          '<div class="card mt-12"><div class="stat-grid">' +
            '<div class="stat-box"><b>0</b><span>待巩固</span></div>' +
            '<div class="stat-box"><b>' + sum.resolvedCount + '</b><span>已攻克</span></div>' +
            '<div class="stat-box"><b>' + sum.total + '</b><span>累计错题</span></div>' +
          '</div></div>' +
          '<div class="tip mt-12"><span class="ic">📕</span><span>错题本会收集课程、词库与复习中答错的词汇题；重练时换一种题型或例句语境，首答正确即移入“已攻克”。考试错题请回到对应模拟卷查看逐题解析。</span></div>';
      }

      var dirOrder = Object.keys(sum.byDir).sort(function (a, b) { return sum.byDir[b] - sum.byDir[a]; });
      var weak = dirOrder.map(function (d) {
        var info = S.DIRS[d] || { label: d, icon: '•' };
        return '<div class="list-item">' +
          '<span class="ic">' + info.icon + '</span>' +
          '<div class="grow"><b>' + h(info.label) + '</b><span>' + sum.byDir[d] + ' 道错题待巩固</span></div>' +
          '<button class="btn small secondary" data-practice-dir="' + h(d) + '">专项重练</button>' +
        '</div>';
      }).join('');

      var rows = active.map(function (m) {
        var w = C.lexicon[m.wordId];
        if (!w) return '';
        var info = S.DIRS[m.dir] || { label: m.dir, icon: '•' };
        var alt = E.alternateDirFor(w, m.dir);
        var altInfo = S.DIRS[alt] || { label: alt, icon: '•' };
        var wordHtml = (w.g ? ui.article(w.g) : '') + '<span class="de">' + h(w.de) + '</span>';
        return '<div class="card tight mt-8 mistake-row" data-mistake="' + h(m.key) + '">' +
          '<div class="row">' +
            '<div class="grow" style="min-width:0">' +
              '<b style="font-size:15px">' + wordHtml + '</b>' +
              '<span class="faint" style="display:block">' + h(w.zh) + '</span>' +
              '<div class="row wrap" style="margin-top:6px;gap:6px">' +
                '<span class="chip">' + info.icon + ' 上次错：' + h(info.label) + ' × ' + (m.wrong || 1) + '</span>' +
                '<span class="chip blue">换题：' + altInfo.icon + ' ' + h(altInfo.label) + '</span>' +
              '</div>' +
            '</div>' +
            '<button class="btn small secondary" data-retry-key="' + h(m.key) + '">重练</button>' +
          '</div></div>';
      }).join('');

      return header + resume +
        '<div class="card">' +
          '<div class="stat-grid">' +
            '<div class="stat-box"><b>' + sum.activeCount + '</b><span>待巩固</span></div>' +
            '<div class="stat-box"><b>' + sum.resolvedCount + '</b><span>已攻克</span></div>' +
            '<div class="stat-box"><b>' + sum.total + '</b><span>累计错题</span></div>' +
          '</div>' +
          '<p class="faint mt-12">错题来自课程、词库与复习中答错的词汇题。重练会换一种题型或例句语境；首答正确后移入“已攻克”。考试错题请回模拟卷看逐题解析。</p>' +
        '</div>' +
        (weak ? '<div class="section-head"><h2>薄弱点专项</h2><span class="faint">按技能方向</span></div>' +
          '<div class="card" style="padding:2px 14px">' + weak + '</div>' : '') +
        '<div class="section-head"><h2>全部错题</h2><span class="faint">' + sum.activeCount + ' 道</span></div>' +
        '<button class="btn block" data-practice-all>换题重练全部 ' + sum.activeCount + ' 道</button>' +
        '<div class="tip mt-12"><span class="ic">🔁</span><span>同一道错题不会原样重复：会换技能方向或例句语境。每次最多练 12 道，练不完的留在错题本里。每天首次完成重练有小奖励。</span></div>' +
        rows;
    },
    mount: function (root) {
      function go(opts) {
        var res = E.startMistakes(opts || {});
        if (res.error === 'empty') {
          PP.ui.toast('现在没有可重练的错题');
          PP.refresh();
          return;
        }
        location.hash = '#/lesson/' + res.lesson.id;
      }
      var all = root.querySelector('[data-practice-all]');
      if (all) all.addEventListener('click', function () { go({}); });
      root.querySelectorAll('[data-practice-dir]').forEach(function (b) {
        b.addEventListener('click', function () { go({ dir: b.getAttribute('data-practice-dir') }); });
      });
      root.querySelectorAll('[data-retry-key]').forEach(function (b) {
        b.addEventListener('click', function () { go({ key: b.getAttribute('data-retry-key') }); });
      });
    }
  });
})();
