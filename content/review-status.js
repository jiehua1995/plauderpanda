/* 内容来源与校验登记
 * 规则：内容以“来源可追溯 + 自动校验”为准，不依赖人工逐条审校。
 * 默认所有条目均为 auto（已自动校验：结构、答案与引用完整性通过）；
 * 如后续对某条目完成来源/质量复核，可在 items 中以 reviewed 登记（需带 reviewer 与 reviewedAt）；
 * 退役内容标记 retired（需带 retiredAt）。items 为空表示全部沿用默认状态。
 */
(function () {
  var C = window.PP_CONTENT;
  C.review = {
    version: '2.0',
    defaultStatus: 'auto',
    origin: 'original',
    updatedAt: '2026-12-14',
    note: '语言学习内容由本项目原创编写并通过结构、答案与引用完整性自动校验；德国生活指南逐条标注德国官方公开来源、核查日期与复查日期。',
    items: {}
  };
})();
