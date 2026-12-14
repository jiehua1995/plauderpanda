/* 页面：更新记录与手动检查更新（离线应用，外部链接用系统浏览器打开） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, C = window.PP_CONTENT;
  var h = U.esc;

  PP.registerPage('updates', {
    nav: 'me',
    render: function () {
      var UPD = PP.updates;
      var list = UPD ? UPD.list() : [];
      var cur = UPD ? UPD.current() : null;
      var repo = UPD ? UPD.repoUrl() : '';
      var relUrl = UPD ? UPD.releasesUrl() : '';
      var ver = UPD ? UPD.currentVersion() : '—';
      var info = PP.appInfo || {};
      var verText = info.versionName ? (info.versionName + (info.versionCode ? '（' + info.versionCode + '）' : '')) : ver;
      return ui.topbar({ title: '更新记录', sub: '当前版本 ' + verText + ' · 内容包 ' + (C.version || '—'), back: true }) +
        '<div class="card" data-update-check>' +
          '<div class="card-title mb-8">关于更新</div>' +
          '<p class="muted">熊猫话匣子保持纯离线运行，不申请网络权限；新版本通过安装新的 APK 更新，安装后首次打开会自动显示本次更新提示。</p>' +
          (cur ? '<button class="btn block mt-12" data-show-current>查看本次更新（' + h(cur.version) + '）</button>' : '') +
          (repo ? '<button class="btn block secondary mt-8" data-open-releases>在浏览器中打开 GitHub 发布页</button>' +
            '<p class="faint mt-8">链接：' + h(relUrl || repo) + '（由系统浏览器打开；应用内仍不联网）</p>' : '') +
        '</div>' +
        '<div class="section-head"><h2>版本历史</h2><span class="faint">' + list.length + ' 个版本</span></div>' +
        (list.length ? list.map(function (rel) { return UPD.cardHtml(rel); }).join('') :
          ui.empty({ mood: 'think', title: '暂无更新记录', text: '内容更新后会在这里显示。' }));
    },
    mount: function (root) {
      var UPD = PP.updates;
      var curBtn = root.querySelector('[data-show-current]');
      if (curBtn) curBtn.addEventListener('click', function () {
        if (PP.updates) PP.updates.show(PP.updates.current());
      });
      var openBtn = root.querySelector('[data-open-releases]');
      if (openBtn) openBtn.addEventListener('click', function () {
        var url = PP.updates ? PP.updates.releasesUrl() : '';
        if (!PP.updates || !PP.updates.openExternal(url)) {
          PP.ui.toast('请手动在浏览器打开：' + url, 3200);
        }
      });
    }
  });
})();
