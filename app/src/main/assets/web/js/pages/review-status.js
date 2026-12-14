/* 页面：内容来源与校验（展示自动校验 / 来源复核 / 已退役数量、来源依据与筛选） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, R = PP.review, C = window.PP_CONTENT;
  var h = U.esc;
  var filter = 'all';

  var KIND_EMOJI = {
    lesson: '📚', word: '📖', deck: '🗂️', grammar: '🧩', dialogue: '💬',
    life: '🇩🇪', exam: '📝', comic: '🐼', pron: '🗣️'
  };

  PP.registerPage('review-status', {
    nav: 'me',
    render: function () {
      var sum = R.summary();
      var meta = C.review || {};
      var filters = ['all'].concat(R.ORDER);
      var labels = { all: '全部', auto: '已校验', reviewed: '已复核', retired: '已退役' };
      var chips = '<div class="pill-row" style="margin-top:2px">' + filters.map(function (s) {
        return '<button class="chip ' + (filter === s ? 'green' : '') + '" data-review-filter="' + s + '">' +
          labels[s] + ' ' + (s === 'all' ? sum.total : (sum[s] || 0)) + '</button>';
      }).join('') + '</div>';

      var rows = R.KINDS.map(function (k) {
        var row = sum.byKind[k.kind];
        var active = filter === 'all' ? row.total : (row[filter] || 0);
        if (filter !== 'all' && !active) return '';
        var counts = R.ORDER.map(function (s) {
          var n = row[s] || 0;
          if (!n) return '';
          var info = R.STATUSES[s];
          return '<span class="chip ' + info.chip + '">' + h(info.short) + ' ' + n + '</span>';
        }).join('');
        return '<div class="review-kind" data-review-kind="' + k.kind + '">' +
          '<div class="row" style="padding:12px 0 4px">' +
            '<span class="ic" style="font-size:20px" aria-hidden="true">' + (KIND_EMOJI[k.kind] || '📄') + '</span>' +
            '<div class="grow"><b>' + h(k.label) + '</b><span>' +
              (filter === 'all' ? ('共 ' + row.total + ' 项') : ('含“' + labels[filter] + '” ' + active + ' 项')) +
            '</span></div>' +
            '<div class="row wrap" style="gap:4px;justify-content:flex-end;max-width:48%">' + (counts || '<span class="chip">0</span>') + '</div>' +
          '</div>' +
          '<div class="faint review-source" data-review-source="' + k.kind + '">来源与依据：' + h(k.source) + '</div>' +
        '</div>';
      }).join('');

      return ui.topbar({ title: '内容来源与校验', sub: '来源可追溯 · 自动校验', back: true }) +
        '<div class="card">' +
          '<div class="stat-grid">' +
            '<div class="stat-box" data-review-total><b>' + sum.total + '</b><span>内容条目</span></div>' +
            '<div class="stat-box" data-review-auto><b>' + sum.auto + '</b><span>已自动校验</span></div>' +
            '<div class="stat-box" data-review-reviewed><b>' + sum.reviewed + '</b><span>来源复核</span></div>' +
          '</div>' +
          '<div class="tip mt-12"><span class="ic">✅</span><span>' +
            '当前 ' + sum.auto + ' 条内容已通过自动校验，' + sum.reviewed + ' 条完成来源复核；' +
            h(meta.note || '内容以来源可追溯与自动校验为准，不依赖人工逐条审校。') +
          '</span></div>' +
          '<p class="faint mt-8">状态口径：auto = 已完成自动校验（结构、答案与引用完整性通过）；reviewed = 额外完成来源或质量复核并记录复核人与日期；retired = 已下线退出内容。更新于 ' + h(meta.updatedAt || '—') + '。</p>' +
        '</div>' +
        '<div class="section-head"><h2>按内容类型</h2><span class="faint">' + (filter === 'all' ? '全部' : labels[filter]) + '</span></div>' +
        chips +
        '<div class="card mt-8" style="padding:2px 14px">' +
          (rows || ui.empty({ mood: 'think', title: '没有符合条件的条目', text: '当前筛选：“' + labels[filter] + '”。' })) +
        '</div>' +
        '<div class="card mt-12">' +
          '<div class="card-title mb-8">数据来源与校验原则</div>' +
          '<ul class="update-list" data-source-principles>' +
            '<li><b>语言学习内容</b>（课程、词汇、语法、对话、漫画）：本项目原创编写，参考 CEFR 能力描述与公开教学顺序；不复制官方试题或受版权保护的教材。</li>' +
            '<li><b>德国生活指南</b>：参考德国官方公开门户（BAMF、Bundesregierung、Arbeitsagentur、BMDV、Umweltbundesamt 等），每条附来源 URL、核查日期与复查日期；法规会变化，办事前请查官方最新信息。</li>' +
            '<li><b>模拟考试</b>：题型参考 CEFR 与 Goethe/telc 公开考试说明，题目与文本全部原创，不是官方试题；成绩不等于真实考试成绩。</li>' +
            '<li><b>发音与算法</b>：德语发音优先使用随应用打包的内置离线语音（meSpeak / eSpeak，GPLv3；加载失败时回退系统 TTS）；间隔复习算法为 py-fsrs 5.1.0（MIT）的 JS 移植。</li>' +
          '</ul>' +
        '</div>' +
        '<div class="tip mt-12"><span class="ic">📝</span><span>自动校验覆盖结构、答案合法性、引用完整性与格式检查；内容更新会随新版本发布并在“更新记录”中列出。可在语法工坊、生活指南与考试中心按校验状态筛选。</span></div>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-review-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          filter = b.getAttribute('data-review-filter') || 'all';
          PP.refresh();
        });
      });
    }
  });
})();
