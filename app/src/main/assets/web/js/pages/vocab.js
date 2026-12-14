/* 页面：词汇专项（独立背词模式）——主题词库、收藏词单、每日新词上限 */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, C = window.PP_CONTENT;
  var h = U.esc;

  PP.registerPage('vocab', {
    nav: 'learn',
    render: function () {
      var st = PP.state.get();
      var allowance = E.newWordAllowance();
      var limit = st.profile.dailyNewWords || 10;
      var today = PP.state.today();
      var used = (today.newWordIds || []).length;
      var favs = (st.favorites || []).filter(function (id) { return !!C.lexicon[id]; });

      var favCard = '';
      if (favs.length) {
        favCard = '<div class="card mt-12"><div class="row">' +
          '<span class="ic" style="font-size:26px;width:44px;height:44px;border-radius:14px;background:var(--orange-tint);display:grid;place-items:center;box-shadow:var(--well)">★</span>' +
          '<div class="grow"><b style="font-size:15px">我的收藏词单</b><div class="faint">在词典里点星标收藏的 ' + favs.length + ' 个词</div></div>' +
          '<button class="btn small orange" data-start-fav>学习词单</button></div>' +
          '<p class="faint mt-8">收藏词单会按你的记忆状态生成练习与复习卡；取消收藏不会删除已生成的复习卡。</p></div>';
      }

      var deckCards = (C.decks || []).map(function (d) {
        var p = E.deckProgress(d.id);
        var pct = p.total ? Math.round(p.started / p.total * 100) : 0;
        var blocked = allowance === 0 && p.started === 0;
        var label;
        if (blocked) label = '今日新词已用完';
        else if (p.started === 0) label = '开始学习';
        else if (p.done) label = '再学一遍';
        else label = '继续学习';
        return '<div class="card unit-card mt-12">' +
          '<div class="unit-head">' +
            '<span class="num" style="font-size:20px">' + d.emoji + '</span>' +
            '<div class="grow"><b>' + h(d.title) + '</b>' +
            '<span>' + h(d.titleDe) + ' · ' + p.total + ' 词</span>' +
            '<span style="display:block">已学 ' + p.started + ' · 已掌握 ' + p.known + '</span>' +
            '<div class="mt-8">' + ui.progress(pct) + '</div></div>' +
            (p.done ? '<span class="chip green">已学过</span>' : '') +
          '</div>' +
          '<div style="padding:0 16px 14px">' +
            '<p class="muted" style="font-size:13px;margin-top:10px">' + h(d.desc) + '</p>' +
            '<button class="btn block small mt-12 ' + (blocked ? 'secondary' : '') + '" data-start-deck="' + h(d.id) + '" ' + (blocked ? 'disabled' : '') + '>' + h(label) + '</button>' +
          '</div>' +
        '</div>';
      }).join('');

      return ui.topbar({
        title: '词汇专项', sub: '12 个主题词库 · ' + C.decks.reduce(function (n, d) { return n + d.words.length; }, 0) + ' 个拓展词', back: true,
        right: '<a class="chip orange" href="#/settings" style="text-decoration:none">今日新词 ' + used + ' / ' + limit + '</a>'
      }) +
      '<div class="tip"><span class="ic">🐼</span><span>主线课程之外，可以按主题自由背词。每天最多引入 <b>' + limit + '</b> 个新词（今日还剩 <b>' + allowance + '</b> 个），新词进入 FSRS 复习；已学过的词可随时回来复习，不占新词额度。</span></div>' +
      favCard +
      '<div class="section-head"><h2>主题词库</h2><a class="link" href="#/settings">调整每日新词上限</a></div>' +
      deckCards +
      '<div class="tip mt-16"><span class="ic">🧠</span><span>词库中的词同样按“认词 / 听力 / 拼写 / 冠词 / 语境”分别记录掌握度，并会出现在每天的 FSRS 复习队列里。</span></div>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-start-deck]').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-start-deck');
          var res = E.startDeck(id);
          if (res.error === 'limit') {
            PP.ui.confirm({
              title: '今日新词已用完',
              text: '你已学完今天的新词上限。可以先去复习到期卡片，或到设置里调高每日新词上限。',
              okText: '去复习', cancelText: '去设置'
            }).then(function (goReview) {
              location.hash = goReview ? '#/review' : '#/settings';
            });
            return;
          }
          if (res.error) { PP.ui.toast('词库不存在'); return; }
          if (res.skipped > 0) PP.ui.toast('今日新词只剩 ' + res.newCount + ' 个，先学这些');
          location.hash = '#/lesson/' + id;
        });
      });
      var fav = root.querySelector('[data-start-fav]');
      if (fav) fav.addEventListener('click', function () {
        var lesson = E.favoritesLesson();
        if (!lesson) { PP.ui.toast('还没有收藏的词'); return; }
        location.hash = '#/lesson/CUSTOM.favorites';
      });
    }
  });
})();
