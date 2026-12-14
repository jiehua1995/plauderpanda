/* 内容来源与校验：查询、汇总与来源说明（默认全部内容为 auto 已自动校验，来源可追溯） */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;
  var C = window.PP_CONTENT;

  var R = {};

  R.STATUSES = {
    auto: { key: 'auto', label: '已自动校验 · 来源可追溯', short: '已校验', chip: 'green' },
    reviewed: { key: 'reviewed', label: '已完成来源/质量复核', short: '已复核', chip: 'blue' },
    retired: { key: 'retired', label: '已退役', short: '已退役', chip: 'rose' }
  };

  R.ORDER = ['auto', 'reviewed', 'retired'];

  R.KINDS = [
    { kind: 'lesson', label: '课程', source: '本项目原创编写（L0 发音 + A1 课程）；结构、练习答案与引用完整性经自动校验', items: function () { return (C.lessons || []).map(function (x) { return x.id; }); } },
    { kind: 'word', label: '词汇', source: '本项目原创词条（冠词/复数/例句/翻译齐全）；结构、重复引用与例句完整性经自动校验', items: function () { return Object.keys(C.lexicon || {}); } },
    { kind: 'deck', label: '主题词库', source: '本项目原创主题词库；词条均存在于词典且与主线课程衔接，自动校验通过', items: function () { return (C.decks || []).map(function (x) { return x.id; }); } },
    { kind: 'grammar', label: '语法条目', source: '本项目原创中文讲解、变位表与德中例句；引用课程与结构经自动校验', items: function () { return (C.grammarItems || []).map(function (x) { return x.id; }); } },
    { kind: 'dialogue', label: '情景对话', source: '本项目原创情景对话；分支节点可达、选项与反馈完整，自动校验通过', items: function () { return Object.keys(C.dialogues || {}); } },
    { kind: 'life', label: '生活指南', source: '参考德国官方公开门户（BAMF、Bundesregierung、Arbeitsagentur、BMDV、Umweltbundesamt 等）；每条附来源 URL、核查日期、复查日期与免责声明', items: function () { return (C.lifeItems || []).map(function (x) { return x.id; }); } },
    { kind: 'exam', label: '模拟试卷', source: '原创模拟题；题型参考 CEFR 能力描述与公开考试说明（非官方试题）；答案、选项与解析引用自动校验通过', items: function () { return (C.exams || []).map(function (x) { return x.id; }); } },
    { kind: 'comic', label: '原创漫画', source: '本项目原创熊猫漫画脚本与 SVG 分镜', items: function () { return Object.keys(C.comics || {}); } },
    { kind: 'pron', label: '发音练习组', source: '本项目原创发音组与最小对立词；嘴形/舌位示意图为原创 SVG，词对与字段自动校验通过', items: function () { return ((C.pron && C.pron.groups) || []).map(function (x) { return x.id; }); } }
  ];

  function meta() { return (C && C.review) || {}; }

  R.sourceOf = function (kind) {
    var k = R.KINDS.filter(function (x) { return x.kind === kind; })[0];
    return k ? k.source : '';
  };

  R.statusOf = function (kind, id) {
    var base = meta();
    var rec = base.items && base.items[kind + ':' + id];
    var status = (rec && rec.status) || base.defaultStatus || 'auto';
    var info = R.STATUSES[status] || R.STATUSES.auto;
    return {
      kind: kind, id: id, status: status,
      label: info.label, short: info.short, chip: info.chip,
      origin: (rec && rec.origin) || base.origin || 'original',
      reviewer: (rec && rec.reviewer) || null,
      reviewedAt: (rec && rec.reviewedAt) || null,
      retiredAt: (rec && rec.retiredAt) || null,
      source: R.sourceOf(kind),
      note: (rec && rec.note) || base.note || ''
    };
  };

  R.badge = function (kind, id) {
    var s = R.statusOf(kind, id);
    var title = s.label + (s.reviewer ? '（' + s.reviewer + (s.reviewedAt ? '，' + s.reviewedAt : '') + '）' : '');
    return '<span class="chip review-chip ' + s.chip + '" data-review-status="' + U.esc(s.status) +
      '" data-review-item="' + U.esc(kind + ':' + id) + '" title="' + U.esc(title) + '">' + U.esc(s.short) + '</span>';
  };

  R.summary = function () {
    var out = { total: 0, auto: 0, reviewed: 0, retired: 0, byKind: {} };
    R.KINDS.forEach(function (k) {
      var ids = k.items();
      var row = { kind: k.kind, label: k.label, source: k.source, total: ids.length, auto: 0, reviewed: 0, retired: 0 };
      ids.forEach(function (id) {
        var st = R.statusOf(k.kind, id).status;
        row[st] = (row[st] || 0) + 1;
        out[st] = (out[st] || 0) + 1;
        out.total += 1;
      });
      out.byKind[k.kind] = row;
    });
    return out;
  };

  R.filter = function (kind, status) {
    var k = R.KINDS.filter(function (x) { return x.kind === kind; })[0];
    if (!k) return [];
    return k.items().filter(function (id) {
      return !status || status === 'all' || R.statusOf(kind, id).status === status;
    });
  };

  PP.review = R;
})();
