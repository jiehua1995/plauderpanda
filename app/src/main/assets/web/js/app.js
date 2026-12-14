/* 应用入口：路由、生命周期、启动 */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;

  var pages = PP.pages;
  var currentRoute = null;
  var currentPage = null;
  var studyTimer = null;
  var booted = false;

  function parseHash() {
    var h = location.hash || '#/home';
    if (h.indexOf('#/') !== 0) h = '#/' + h.replace(/^#/, '');
    var qIdx = h.indexOf('?');
    var query = {};
    var pathPart = h;
    if (qIdx >= 0) {
      pathPart = h.slice(0, qIdx);
      h.slice(qIdx + 1).split('&').forEach(function (kv) {
        var p = kv.split('=');
        if (p[0]) query[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
      });
    }
    var segs = pathPart.slice(2).split('/').filter(Boolean).map(decodeURIComponent);
    return { name: segs[0] || 'home', args: segs.slice(1), query: query, raw: h };
  }

  PP.navigate = function (hash, replace) {
    if (replace) location.replace(hash);
    else location.hash = hash;
  };

  function render() {
    var route = parseHash();
    var st = PP.state.get();

    if (!st.profile.onboarded && route.name !== 'onboarding') {
      location.hash = '#/onboarding';
      return;
    }
    if (st.profile.onboarded && route.name === 'onboarding') {
      location.hash = '#/home';
      return;
    }

    var page = null;
    if (route.args.length && pages[route.name + '/' + route.args[0]]) {
      page = pages[route.name + '/' + route.args[0]];
      route.name = route.name + '/' + route.args[0];
      route.args = route.args.slice(1);
    } else {
      page = pages[route.name];
    }
    if (!page) {
      PP.navigate('#/home', true);
      return;
    }
    var sameRoute = currentPage === page && currentRoute && currentRoute.raw === route.raw;
    if (currentPage && currentPage.unmount && !sameRoute) {
      try { currentPage.unmount(); } catch (e) { console.warn(e); }
    }
    currentRoute = route;
    currentPage = page;
    var view = document.getElementById('view');
    var nav = document.getElementById('nav');
    PP.audio.stop();
    try {
      var html = page.render(route.args, route.query);
      view.innerHTML = html;
      window.scrollTo(0, 0);
      if (page.nav === false) {
        nav.innerHTML = '';
        nav.style.display = 'none';
        view.className = 'page no-nav';
      } else {
        nav.style.display = '';
        view.className = 'page';
        nav.innerHTML = PP.ui.nav(page.nav || route.name);
      }
      if (page.mount) page.mount(view, route.args, route.query);
      view.setAttribute('data-study', page.study ? '1' : '0');
    } catch (e) {
      console.error('页面渲染失败', e);
      view.innerHTML = '<div class="page"><div class="card"><h2>页面出了点问题</h2><p class="muted">' +
        U.esc(e.message || String(e)) + '</p><button class="btn mt-12" onclick="location.hash=\'#/home\'">回到主页</button></div></div>';
    }
  }
  PP.refresh = render;

  function updateClock() {
    var st = PP.state.get();
    if (!st.profile.onboarded) return;
    // 仅在当前页面存在 study:true 标记时累计学习时长（每 30 秒）
    var view = document.getElementById('view');
    if (view && view.getAttribute('data-study') === '1' && document.visibilityState === 'visible') {
      PP.state.addStudyTime(30);
    }
  }

  PP.handleAndroidBack = function () {
    if (PP.ui && PP.ui.closeTopOverlay && PP.ui.closeTopOverlay()) return true;
    if (currentPage && currentPage.onBack) {
      try { if (currentPage.onBack() === true) return true; } catch (e) { console.warn(e); }
    }
    return false;
  };

  PP.onPause = function () {
    PP.state.flush();
    PP.audio.stop();
  };

  PP.onReady = function () {
    PP.state.flush();
  };

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') PP.state.flush();
  });

  window.addEventListener('hashchange', render);

  window.addEventListener('beforeunload', function () { PP.state.flush(); });

  function refreshAppInfo() {
    try {
      if (typeof window.PlauderpandaNative !== 'undefined' && window.PlauderpandaNative.appInfo) {
        PP.appInfo = JSON.parse(window.PlauderpandaNative.appInfo());
        if (PP.appInfo && PP.appInfo.versionName) PP.appVersion = PP.appInfo.versionName;
      }
    } catch (e) { /* 桌面预览无原生桥 */ }
    if (!PP.appVersion && window.PP_CONTENT && window.PP_CONTENT.releaseInfo && window.PP_CONTENT.releaseInfo.fallbackVersion) {
      PP.appVersion = window.PP_CONTENT.releaseInfo.fallbackVersion;
    }
  }

  function boot() {
    if (booted) return;
    booted = true;
    refreshAppInfo();
    PP.state.init();
    var st = PP.state.get();
    PP.FSRS.setConfig({ desiredRetention: st.profile.desiredRetention || 0.9 });
    applyDisplaySettings();
    PP.audio.init();
    PP.ui.bindGlobal();
    if (!location.hash) {
      location.hash = st.profile.onboarded ? '#/home' : '#/onboarding';
    }
    render();
    setTimeout(function () {
      if (PP.updates && PP.updates.showPending) PP.updates.showPending();
    }, 450);
    studyTimer = setInterval(updateClock, 30000);
    document.addEventListener('click', function () {
      // 首次交互后解锁 WebAudio
      if (window.PP && PP.audio && PP.audio.tone) {
        try { PP.audio.tone(1, 0.01, 'sine', 0.00001); } catch (e) {}
      }
    }, { once: true });
  }

  function applyDisplaySettings() {
    var p = PP.state.get().profile;
    var theme = p.theme || 'auto';
    var dark = theme === 'dark' || (theme === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-reduce-motion', p.reduceMotion ? '1' : '0');
    document.documentElement.style.fontSize = (16 * (p.fontScale || 1)) + 'px';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#151C19' : '#F7F3EA');
    // 同步 Android 状态栏/导航栏与根背景，让深浅主题切换不露白边
    try {
      if (typeof window.PlauderpandaNative !== 'undefined' && window.PlauderpandaNative.setSystemBars) {
        window.PlauderpandaNative.setSystemBars(!!dark);
      }
    } catch (e) { /* 桌面预览无原生桥 */ }
  }
  PP.applyDisplaySettings = applyDisplaySettings;

  if (window.matchMedia) {
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
        if (PP.state.get().profile.theme === 'auto') applyDisplaySettings();
      });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
