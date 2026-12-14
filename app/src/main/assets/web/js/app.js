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
    var isNewRoute = !sameRoute;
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
      if (isNewRoute && st.profile.onboarded && PP.audio && PP.audio.haptic) {
        try { PP.audio.haptic('page'); } catch (e) {}
      }
      updateFluidCloud(route, page, st);
    } catch (e) {
      console.error('页面渲染失败', e);
      view.innerHTML = '<div class="page"><div class="card"><h2>页面出了点问题</h2><p class="muted">' +
        U.esc(e.message || String(e)) + '</p><button class="btn mt-12" onclick="location.hash=\'#/home\'">回到主页</button></div></div>';
    }
  }
  PP.refresh = render;

  /* 应用内“流体云”胶囊：随页面显示当前学习上下文，点击展开一行详情 */
  function updateFluidCloud(route, page, st) {
    var el = document.getElementById('fluid-cloud');
    if (!el) return;
    var show = st.profile.onboarded && route.name !== 'onboarding';
    if (!show) {
      el.classList.remove('show', 'expanded');
      document.body.classList.remove('fluid-show');
      return;
    }
    var title = '', detail = '', orb = '🐼';
    var due = PP.scheduler ? PP.scheduler.dueCount() : 0;
    var streakObj = PP.engine ? PP.engine.streakStatus() : { alive: false, count: 0 };
    var streak = streakObj.alive ? streakObj.count : 0;
    if (route.name === 'lesson') {
      var sess = (PP._lessonSession && PP._lessonSession()) || null;
      if (sess) {
        var total = Math.max(1, sess.steps.length - 1);
        var cur = Math.min(total, sess.index + 1);
        title = '课程 ' + cur + ' / ' + total;
        detail = (sess.lessonTitle || '正在学习') + ' · 第 ' + cur + ' 步';
        orb = '📖';
      } else {
        title = '准备开始课程';
        detail = '保持节奏，每天 10 分钟';
        orb = '📖';
      }
    } else if (route.name === 'review') {
      title = due > 0 ? ('待复习 ' + due + ' 张') : '今日复习已清空';
      detail = 'FSRS-5 间隔复习';
      orb = '🔁';
    } else if (route.name === 'learn') {
      var done = Object.keys(st.progress.lessons).filter(function (id) { return window.PP_CONTENT.lessonById(id) && st.progress.lessons[id].status === 'done'; }).length;
      title = '已完成 ' + done + ' / ' + window.PP_CONTENT.lessons.length + ' 课';
      detail = 'L0 · A1 · A2 · B1 课程目录';
      orb = '🎓';
    } else if (route.name === 'vocab') {
      title = '词汇专项';
      detail = '12 个主题词库 · 每日新词上限可调';
      orb = '🎴';
    } else if (route.name === 'home') {
      title = due > 0 ? ('今日 ' + due + ' 张待复习') : '今日记忆任务已清空';
      detail = '连续 ' + streak + ' 天 · 已掌握 ' + (PP.scheduler ? PP.scheduler.knownWords() : 0) + ' 词';
      orb = streak > 0 ? '🔥' : '🐼';
    } else {
      title = '🔥 ' + streak + ' 天 · 🪙 ' + st.game.coins;
      detail = '内置离线语音 · 无网络权限';
      orb = '🐼';
    }
    el.innerHTML = '<span class="orb" aria-hidden="true">' + orb + '</span><span class="txt"><span>' + U.esc(title) + '</span><small>' + U.esc(detail) + '</small></span>';
    el.setAttribute('data-fluid-title', title);
    el.classList.add('show');
    document.body.classList.add('fluid-show');
  }

  function bindFluidCloud() {
    var el = document.getElementById('fluid-cloud');
    if (!el) return;
    el.addEventListener('click', function () {
      el.classList.toggle('expanded');
      if (PP.audio && PP.audio.haptic) PP.audio.haptic('light');
      if (currentRoute && currentRoute.name === 'lesson') {
        try { window.scrollTo(0, 0); } catch (e) {}
      }
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  }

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
    bindFluidCloud();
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
