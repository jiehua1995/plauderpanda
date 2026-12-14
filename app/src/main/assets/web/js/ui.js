/* 共享 UI 组件 */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util;
  var ui = {};

  var ICONS = {
    home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
    map: '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 4v13M15 6.5v13" stroke="currentColor" stroke-width="1.8"/>',
    learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 7.5h8M8 11h6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    review: '<path d="M20 12a8 8 0 1 1-2.6-5.9" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
    tools: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m15.5 8.5-2.2 5-5 2.2 2.2-5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
    me: '<circle cx="12" cy="8.5" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    back: '<path d="m14.5 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    close: '<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    speaker: '<path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.8a7.5 7.5 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    check: '<path d="m4.5 12.5 4.5 4.5L19.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
    lock: '<rect x="5" y="10" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.2 10V7.8a3.8 3.8 0 0 1 7.6 0V10" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    chevron: '<path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="m15.5 15.5 4.5 4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    settings: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    coin: '<circle cx="12" cy="12" r="8.5" fill="#F2B66A" stroke="#D08F3F" stroke-width="1.6"/><path d="M12 7.2v9.6M9.4 9.6h4a1.9 1.9 0 0 1 0 3.8h-3a1.9 1.9 0 0 0 0 3.8h4" fill="none" stroke="#6B4516" stroke-width="1.5" stroke-linecap="round"/>',
    flame: '<path d="M12 3.5c.4 3.4 4.8 4.4 4.8 9A4.8 4.8 0 0 1 12 17.3 4.8 4.8 0 0 1 7.2 12.5c0-2.4 1.4-3.6 2-5.4.8 1.2 1.6 1.7 2.4 1.9-.3-2-.1-3.8.4-5.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    clock: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5V12l3.2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    star: '<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    arrow: '<path d="M4.5 12h14M13 6.5l5.5 5.5L13 17.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    book: '<path d="M5 4.5h6a3 3 0 0 1 3 3V20a2.5 2.5 0 0 0-2.5-2.5H5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M19 4.5h-2a3 3 0 0 0-3 3V20a2.5 2.5 0 0 1 2.5-2.5H19z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    mic: '<rect x="9" y="3.5" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    key: '<circle cx="8" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11.8 12H20M17 12v3.5M14.5 12v2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    heart: '<path d="M12 19.5S4 15 4 9.8A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 8 2.4c0 5.2-8 9.7-8 9.7Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M8 3.5v4M16 3.5v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    pin: '<path d="M12 21s6.5-6.2 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.8 6.5 11 6.5 11Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    dots: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>'
  };

  ui.icon = function (name, cls) {
    var body = ICONS[name] || ICONS.dots;
    return '<svg viewBox="0 0 24 24" aria-hidden="true" class="' + (cls || '') + '">' + body + '</svg>';
  };

  ui.esc = U.esc;

  ui.mascot = function (mood) {
    return 'art/bao-' + (mood || 'happy') + '.svg';
  };

  ui.npcAvatar = function (id) {
    return 'art/npc-' + id + '.svg';
  };

  ui.article = function (g) {
    if (!g) return '';
    return '<span class="' + U.articleClass(g) + '">' + U.esc(g) + '</span> ';
  };

  ui.wordLabel = function (w) {
    if (!w) return '';
    if (w.pos === 'noun' && w.g) {
      return ui.article(w.g) + '<span class="de">' + U.esc(w.de) + '</span>';
    }
    return '<span class="de">' + U.esc(w.de) + '</span>';
  };

  ui.pluralText = function (w) {
    if (!w || w.pos !== 'noun') return '';
    if (!w.pl) return '复数：—';
    return '复数：die ' + w.pl;
  };

  ui.wordArt = function (w, size) {
    var s = size || 84;
    if (w && w.art) {
      return '<img src="art/words/' + w.art + '.svg" alt="" style="width:' + s + 'px;height:' + s + 'px">';
    }
    var emoji = (w && w.emoji) || '🐼';
    return '<span aria-hidden="true" style="font-size:' + Math.round(s * 0.42) + 'px">' + emoji + '</span>';
  };

  ui.toast = function (msg, duration) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, duration || 2200);
  };

  ui.xpPop = function (text, x, y) {
    var el = document.createElement('div');
    el.className = 'xp-pop';
    el.textContent = text;
    el.style.left = (x || window.innerWidth / 2) + 'px';
    el.style.top = (y || window.innerHeight * 0.6) + 'px';
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1000);
  };

  ui.confirm = function (opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var back = document.createElement('div');
      back.className = 'modal-backdrop';
      back.innerHTML =
        '<div class="modal" role="dialog" aria-modal="true">' +
        '<h3>' + U.esc(opts.title || '确认') + '</h3>' +
        '<p>' + U.esc(opts.text || '') + '</p>' +
        '<div class="btn-row">' +
        '<button class="btn secondary" data-v="0">' + U.esc(opts.cancelText || '取消') + '</button>' +
        '<button class="btn ' + (opts.danger ? 'orange' : '') + '" data-v="1">' + U.esc(opts.okText || '确定') + '</button>' +
        '</div></div>';
      document.body.appendChild(back);
      function done(v) {
        var i = overlays.indexOf(cancel);
        if (i >= 0) overlays.splice(i, 1);
        back.remove();
        resolve(v);
      }
      function cancel() { done(false); }
      overlays.push(cancel);
      back.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]');
        if (b) done(b.getAttribute('data-v') === '1');
        else if (e.target === back && !opts.sticky) done(false);
      });
    });
  };

  /* 浮层栈：返回键优先关闭弹层 */
  var overlays = [];
  ui.closeTopOverlay = function () {
    if (!overlays.length) return false;
    var fn = overlays[overlays.length - 1];
    try { fn(); } catch (e) { console.warn(e); }
    return true;
  };

  ui.sheet = function (html, opts) {
    opts = opts || {};
    var back = document.createElement('div');
    back.className = 'sheet-backdrop';
    var sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.innerHTML = '<div class="grab"></div>' + html;
    document.body.appendChild(back);
    document.body.appendChild(sheet);
    var closed = false;
    function close() {
      if (closed) return;
      closed = true;
      var i = overlays.indexOf(close);
      if (i >= 0) overlays.splice(i, 1);
      back.remove();
      sheet.remove();
      document.removeEventListener('keydown', onKey);
      if (opts.onClose) opts.onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    back.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    overlays.push(close);
    return close;
  };

  ui.topbar = function (opts) {
    var left = opts.back
      ? '<button class="icon-btn" data-act="back" aria-label="返回">' + ui.icon('back') + '</button>'
      : '';
    var right = opts.right || '';
    return '<div class="topbar">' + left +
      '<div class="grow">' +
      (opts.title ? '<h1>' + U.esc(opts.title) + '</h1>' : '') +
      (opts.sub ? '<div class="sub">' + U.esc(opts.sub) + '</div>' : '') +
      '</div>' + right + '</div>';
  };

  ui.nav = function (active) {
    var due = PP.scheduler ? PP.scheduler.dueCount() : 0;
    var items = [
      { id: 'home', label: '主页', icon: 'home', href: '#/home' },
      { id: 'map', label: '城市', icon: 'map', href: '#/map' },
      { id: 'learn', label: '学习', icon: 'learn', href: '#/learn' },
      { id: 'review', label: '复习', icon: 'review', href: '#/review', badge: due },
      { id: 'tools', label: '工具', icon: 'tools', href: '#/tools' },
      { id: 'me', label: '我的', icon: 'me', href: '#/me' }
    ];
    return '<nav class="nav" aria-label="主导航">' + items.map(function (it) {
      var badge = it.badge ? '<span class="dot">' + (it.badge > 99 ? '99+' : it.badge) + '</span>' : '';
      return '<a class="nav-item' + (active === it.id ? ' active' : '') + '" href="' + it.href + '"' +
        (active === it.id ? ' aria-current="page"' : '') + '>' +
        '<span class="nav-ic">' + ui.icon(it.icon) + badge + '</span>' +
        '<span>' + it.label + '</span></a>';
    }).join('') + '</nav>';
  };

  ui.empty = function (opts) {
    return '<div class="empty"><img src="' + ui.mascot(opts.mood || 'think') + '" alt="">' +
      '<h3>' + U.esc(opts.title) + '</h3><p>' + U.esc(opts.text || '') + '</p>' +
      (opts.action || '') + '</div>';
  };

  ui.progress = function (pct, cls) {
    return '<div class="progress ' + (cls || '') + '"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>';
  };

  ui.ripple = function (host, x, y) {
    if (!host || document.documentElement.getAttribute('data-reduce-motion') === '1') return;
    try {
      host.classList.add('ripple-host');
      var r = host.getBoundingClientRect();
      var size = Math.max(r.width, r.height) * 1.7;
      var layer = document.createElement('span');
      layer.className = 'ripple-layer';
      var sp = document.createElement('span');
      sp.className = 'ripple';
      sp.style.width = sp.style.height = size + 'px';
      sp.style.left = ((x || (r.left + r.width / 2)) - r.left) + 'px';
      sp.style.top = ((y || (r.top + r.height / 2)) - r.top) + 'px';
      layer.appendChild(sp);
      host.appendChild(layer);
      setTimeout(function () { try { layer.remove(); } catch (e) {} }, 600);
    } catch (e) {}
  };

  /* 全局事件：触感与涟漪 / 返回 / 说话 / 跳转 */
  ui.bindGlobal = function () {
    document.addEventListener('pointerdown', function (e) {
      var tap = e.target && e.target.closest ? e.target.closest('button, a.btn, a.nav-item, .option, .pic-option, .assess-btn, .chip, .tile, .list-item, .lesson-row, .choice-card, .choice, .icon-btn, .switch') : null;
      if (!tap || tap.disabled) return;
      if (PP.audio && PP.audio.haptic) PP.audio.haptic('light');
      if (tap.matches('.btn, .option, .pic-option, .assess-btn, .icon-btn, .chip, .tile, .lesson-row, .choice-card, .choice, .list-item, .nav-item')) {
        ui.ripple(tap, e.clientX, e.clientY);
      }
    }, { passive: true });
    document.addEventListener('click', function (e) {
      var back = e.target.closest('[data-act="back"]');
      if (back) { history.back(); return; }
      var sp = e.target.closest('[data-speak]');
      if (sp) {
        e.preventDefault();
        var text = sp.getAttribute('data-speak');
        PP.audio.speak(text, { el: sp });
        return;
      }
      var pl = e.target.closest('[data-play]');
      if (pl) {
        e.preventDefault();
        var t2 = pl.getAttribute('data-play');
        var rate = pl.getAttribute('data-rate');
        PP.audio.speak(t2, { el: pl, rate: rate ? Number(rate) : undefined });
        if (pl.classList.contains('big-audio')) {
          pl.classList.add('speaking');
          setTimeout(function () { pl.classList.remove('speaking'); }, 1600);
        }
        return;
      }
      var go = e.target.closest('[data-go]');
      if (go) {
        e.preventDefault();
        location.hash = go.getAttribute('data-go');
      }
    });
  };

  PP.ui = ui;
})();
