/* 更新提示与更新记录：完全离线，读取随包发布的 content/releases.js；不联网检查更新 */
(function () {
  var PP = window.PP = window.PP || {};
  var C = window.PP_CONTENT;
  var U = PP.util;

  var UPD = {};
  var sessionShown = false;

  function parseVersion(v) {
    return String(v || '0').replace(/^v/i, '').split(/[.\-+]/).map(function (x) {
      return parseInt(x, 10) || 0;
    });
  }

  function cmpVersion(a, b) {
    var x = parseVersion(a), y = parseVersion(b);
    var len = Math.max(x.length, y.length);
    for (var i = 0; i < len; i++) {
      var d = (x[i] || 0) - (y[i] || 0);
      if (d) return d;
    }
    return 0;
  }

  UPD.list = function () {
    return ((C && C.releases) || []).slice().sort(function (a, b) {
      return cmpVersion(b.version, a.version);
    });
  };

  UPD.currentVersion = function () {
    if (PP.appVersion) return PP.appVersion;
    if (C && C.releaseInfo && C.releaseInfo.fallbackVersion) return C.releaseInfo.fallbackVersion;
    var l = UPD.list();
    return l.length ? l[0].version : '0.0.0';
  };

  UPD.current = function () {
    var v = UPD.currentVersion();
    var all = UPD.list();
    for (var i = 0; i < all.length; i++) if (all[i].version === v) return all[i];
    return all.length ? all[0] : null;
  };

  UPD.isCurrent = function (rel) {
    return !!(rel && rel.version === UPD.currentVersion());
  };

  UPD.pending = function (st) {
    st = st || PP.state.get();
    var cur = UPD.current();
    if (!cur) return null;
    if (!st || !st.profile || !st.profile.onboarded) return null;
    if (st.profile.lastSeenRelease === cur.version) return null;
    return cur;
  };

  UPD.markSeen = function (version) {
    var v = version || UPD.currentVersion();
    PP.state.update(function (s) { s.profile.lastSeenRelease = v; }, true);
  };

  UPD.repoUrl = function () {
    return (C && C.releaseInfo && C.releaseInfo.repoUrl) || '';
  };

  UPD.releasesUrl = function () {
    return (C && C.releaseInfo && C.releaseInfo.releasesUrl) || UPD.repoUrl();
  };

  UPD.openExternal = function (url) {
    if (!url || !/^https:\/\//.test(url)) return false;
    try {
      if (typeof window.PlauderpandaNative !== 'undefined' && window.PlauderpandaNative.openUrl) {
        return !!window.PlauderpandaNative.openUrl(url);
      }
    } catch (e) { /* 桌面预览无原生桥 */ }
    try {
      var w = window.open(url, '_blank', 'noopener');
      return !!w;
    } catch (e2) { return false; }
  };

  UPD.notesHtml = function (rel) {
    if (!rel || !rel.items) return '';
    return '<ul class="update-list">' + rel.items.map(function (it) {
      return '<li>' + U.esc(it) + '</li>';
    }).join('') + '</ul>';
  };

  UPD.cardHtml = function (rel) {
    if (!rel) return '';
    var cur = UPD.isCurrent(rel);
    return '<div class="card update-card" data-release="' + U.esc(rel.version) + '">' +
      '<div class="row"><div class="grow"><div class="card-title">' + U.esc(rel.title) + '</div>' +
      '<div class="faint">版本 ' + U.esc(rel.version) + ' · ' + U.esc(rel.date) + '</div></div>' +
      (cur ? '<span class="chip green">当前版本</span>' : '') + '</div>' +
      '<p class="muted mt-8">' + U.esc(rel.summary || '') + '</p>' +
      UPD.notesHtml(rel) +
      '</div>';
  };

  UPD.show = function (rel) {
    if (!rel || !PP.ui || !PP.ui.sheet) return false;
    var html =
      '<div class="update-sheet" data-update-sheet="' + U.esc(rel.version) + '">' +
        '<div class="row" style="align-items:flex-start"><span class="update-ic" aria-hidden="true">🆕</span>' +
        '<div class="grow"><div class="faint">版本 ' + U.esc(rel.version) + ' · ' + U.esc(rel.date) + '</div>' +
        '<h2 style="font-size:20px;margin:2px 0">' + U.esc(rel.title) + '</h2></div></div>' +
        '<p class="muted mt-8">' + U.esc(rel.summary || '') + '</p>' +
        UPD.notesHtml(rel) +
        '<div class="faint mt-12">内容包 ' + U.esc((C && C.version) || '') + ' · 应用保持离线，不会自动联网</div>' +
        '<div class="btn-row mt-16"><a class="btn secondary" href="#/updates" data-update-all>全部更新记录</a>' +
        '<button class="btn" data-update-ok>知道了</button></div>' +
      '</div>';
    var close = PP.ui.sheet(html, {
      onClose: function () { UPD.markSeen(rel.version); }
    });
    var ok = document.querySelector('[data-update-ok]');
    if (ok) ok.addEventListener('click', function () { close(); });
    var all = document.querySelector('[data-update-all]');
    if (all) all.addEventListener('click', function () { close(); });
    return true;
  };

  UPD.showPending = function () {
    if (sessionShown) return false;
    var rel = UPD.pending();
    if (!rel) return false;
    sessionShown = true;
    return UPD.show(rel);
  };

  PP.updates = UPD;
})();
