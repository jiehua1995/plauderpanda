/* 通用工具函数 */
(function () {
  var PP = window.PP = window.PP || {};

  var U = {};

  U.DAY = 86400000;

  U.esc = function (s) {
    if (s === null || s === undefined) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  U.attr = U.esc;

  U.uid = function (prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  };

  U.clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };

  U.round = function (v, digits) {
    var f = Math.pow(10, digits || 0);
    return Math.round(v * f) / f;
  };

  /* 本地日期键 YYYY-MM-DD（用于每日统计与连续天数；底层始终存 UTC 毫秒） */
  U.dayKey = function (ts) {
    var d = new Date(ts === undefined ? Date.now() : ts);
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  };

  U.addDaysKey = function (key, delta) {
    var parts = key.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    d.setDate(d.getDate() + delta);
    return U.dayKey(d.getTime());
  };

  U.fmtDate = function (ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  };

  U.fmtDateTime = function (ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    var h = d.getHours();
    var mi = d.getMinutes();
    return U.fmtDate(ts) + ' ' + (h < 10 ? '0' + h : h) + ':' + (mi < 10 ? '0' + mi : mi);
  };

  U.fmtInterval = function (days) {
    if (days < 1) return '今天';
    if (days < 1.5) return '明天';
    if (days < 30) return Math.round(days) + ' 天后';
    if (days < 365) return (days / 30).toFixed(1).replace('.0', '') + ' 个月后';
    return (days / 365).toFixed(1).replace('.0', '') + ' 年后';
  };

  U.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  U.pick = function (arr, n) { return U.shuffle(arr).slice(0, n); };

  U.sample = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  /* 德语文本规范化：NFC、统一空白、替换常见错误引号；保留大小写与变音 */
  U.normalizeDe = function (s) {
    if (s === null || s === undefined) return '';
    var t = String(s);
    if (t.normalize) t = t.normalize('NFC');
    t = t.replace(/[\u2018\u2019\u201B]/g, "'").replace(/[\u201C\u201D\u201E\u201F]/g, '"');
    t = t.replace(/\u00A0/g, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    return t;
  };

  U.lowerDe = function (s) {
    return U.normalizeDe(s).toLocaleLowerCase('de-DE');
  };

  /* 比较用户输入与答案。ignoreCase 用于拼写题（大小写不扣分），
     但冠词/名词大写题必须区分大小写。 */
  U.checkAnswer = function (input, spec, opts) {
    opts = opts || {};
    var user = U.normalizeDe(input);
    if (!user) return false;
    var candidates = [];
    if (typeof spec === 'string') candidates = [spec];
    else if (Array.isArray(spec)) candidates = spec;
    else if (spec && spec.accepted) candidates = spec.accepted;
    for (var i = 0; i < candidates.length; i++) {
      var target = U.normalizeDe(candidates[i]);
      if (opts.ignoreCase === false) {
        if (user === target) return true;
      } else {
        if (user.toLocaleLowerCase('de-DE') === target.toLocaleLowerCase('de-DE')) return true;
      }
      if (opts.trimPunct) {
        var a = user.replace(/[.,!?;:]+$/g, '');
        var b = target.replace(/[.,!?;:]+$/g, '');
        if (a.toLocaleLowerCase('de-DE') === b.toLocaleLowerCase('de-DE')) return true;
      }
    }
    return false;
  };

  U.levenshtein = function (a, b) {
    a = String(a); b = String(b);
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = new Array(n + 1);
    var cur = new Array(n + 1);
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      cur[0] = i;
      for (var k = 1; k <= n; k++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(k - 1) ? 0 : 1;
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[n];
  };

  U.debounce = function (fn, wait) {
    var timer = null;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  };

  U.throttle = function (fn, wait) {
    var last = 0;
    return function () {
      var now = Date.now();
      if (now - last >= wait) { last = now; fn.apply(this, arguments); }
    };
  };

  U.escapeRegExp = function (s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  };

  U.articleClass = function (g) {
    return g === 'der' ? 'article-der' : g === 'die' ? 'article-die' : g === 'das' ? 'article-das' : '';
  };

  U.grammarLabel = function (pos) {
    var map = {
      noun: '名词', verb: '动词', adj: '形容词', adv: '副词', phrase: '短语',
      num: '数词', prep: '介词', pron: '代词', conj: '连词', part: '语气词', interj: '感叹词'
    };
    return map[pos] || pos || '';
  };

  PP.util = U;
})();
