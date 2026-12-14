/* 页面：熊猫公寓（装饰/衣橱/纪念品）与成就图鉴 */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, C = window.PP_CONTENT;
  var h = U.esc;

  var aptTab = 'room';

  function owns(itemId) {
    var g = PP.state.get().game;
    return g.inventory.indexOf(itemId) >= 0;
  }
  function itemById(id) { return C.items.find(function (i) { return i.id === id; }); }

  PP.registerPage('apartment', {
    nav: 'none',
    render: function () {
      var st = PP.state.get();
      var g = st.game;
      var placed = g.placed || {};
      var furn = '';
      Object.keys(placed).forEach(function (slot) {
        var it = itemById(placed[slot]);
        if (!it) return;
        var x = it.x, y = it.y;
        furn += '<div class="furn" style="left:' + x + '%;top:' + y + '%"><img src="art/items/' + it.art + '.svg" alt="' + h(it.name) + '"></div>';
      });
      var roomItems = C.items.filter(function (i) { return i.category === 'room'; });
      var wearItems = C.items.filter(function (i) { return i.category === 'wear'; });
      var keepsakes = C.items.filter(function (i) { return i.category === 'keepsake'; });

      var shopHtml = function (list, kind) {
        return '<div class="shop-grid">' + list.map(function (it) {
          var owned = owns(it.id);
          var isPlaced = Object.keys(placed).some(function (s) { return placed[s] === it.id; });
          var equipped = g.equipped && g.equipped[it.slot] === it.id;
          var btn;
          if (kind === 'room') {
            btn = owned ? '<button class="btn small ' + (isPlaced ? 'secondary' : '') + '" data-place="' + it.id + '">' + (isPlaced ? '收起' : '摆放') + '</button>'
              : '<button class="btn small ' + (g.coins >= it.price ? 'orange' : 'secondary') + '" data-buy="' + it.id + '">' + it.price + ' 🪙 购买</button>';
          } else if (kind === 'wear') {
            btn = owned ? '<button class="btn small ' + (equipped ? 'secondary' : '') + '" data-wear="' + it.id + '">' + (equipped ? '取下' : '戴上') + '</button>'
              : '<button class="btn small ' + (g.coins >= it.price ? 'orange' : 'secondary') + '" data-buy="' + it.id + '">' + it.price + ' 🪙 购买</button>';
          } else {
            btn = owned ? '<span class="chip green">已获得</span>' : '<span class="chip">未获得</span>';
          }
          return '<div class="shop-item"><img src="art/items/' + it.art + '.svg" alt=""><b>' + h(it.name) + '</b><div class="faint" style="font-size:10px;margin:2px 0 6px">' + h(it.desc) + '</div>' + btn + '</div>';
        }).join('') + '</div>';
      };

      var body = '';
      if (aptTab === 'room') body = shopHtml(roomItems, 'room');
      else if (aptTab === 'wear') body = shopHtml(wearItems, 'wear');
      else body = shopHtml(keepsakes, 'keepsake');

      return ui.topbar({ title: '熊猫公寓', sub: '金币只在本机使用，不影响学习权限', back: true, right: '<span class="chip orange">🪙 ' + g.coins + '</span>' }) +
        '<div class="room">' +
          '<img class="bg" src="art/room.svg" alt="Bao 的房间">' +
          furn +
          (!Object.keys(placed).length ? '<div class="empty-hint">房间还空空的，往下看看家具吧</div>' : '') +
        '</div>' +
        '<div class="row mt-8"><span class="chip blue">🐼 Bao 现在看起来很开心</span></div>' +
        '<div class="segmented mt-12">' +
          '<button class="' + (aptTab === 'room' ? 'on' : '') + '" data-tab="room">家具</button>' +
          '<button class="' + (aptTab === 'wear' ? 'on' : '') + '" data-tab="wear">衣橱</button>' +
          '<button class="' + (aptTab === 'keepsake' ? 'on' : '') + '" data-tab="keepsake">纪念品</button>' +
        '</div>' +
        '<div class="mt-12">' + body + '</div>' +
        '<div class="tip mt-16"><span class="ic">🪙</span><span>金币来自完成课程与复习（重复刷同一熟题不会持续产出）。买装饰只是好玩，不会解锁任何课程或功能。</span></div>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-tab]').forEach(function (b) {
        b.addEventListener('click', function () { aptTab = b.getAttribute('data-tab'); PP.refresh(); });
      });
      root.querySelectorAll('[data-buy]').forEach(function (b) {
        b.addEventListener('click', function () {
          var it = itemById(b.getAttribute('data-buy'));
          var st = PP.state.get();
          if (!it || owns(it.id)) return;
          if (st.game.coins < it.price) { PP.ui.toast('金币还差 ' + (it.price - st.game.coins) + ' 个，继续学习或复习就能赚到'); return; }
          st.game.coins -= it.price;
          st.game.inventory.push(it.id);
          if (it.category === 'room') { st.game.placed = st.game.placed || {}; st.game.placed[it.slot] = it.id; }
          if (it.category === 'wear') { st.game.equipped = st.game.equipped || {}; st.game.equipped[it.slot] = it.id; }
          PP.state.save(true);
          PP.audio.coin();
          PP.ui.toast('已购入：' + it.name);
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-place]').forEach(function (b) {
        b.addEventListener('click', function () {
          var it = itemById(b.getAttribute('data-place'));
          var st = PP.state.get();
          st.game.placed = st.game.placed || {};
          if (st.game.placed[it.slot] === it.id) delete st.game.placed[it.slot];
          else st.game.placed[it.slot] = it.id;
          PP.state.save(true);
          PP.ui.toast(st.game.placed[it.slot] ? '已摆放' : '已收起');
          PP.refresh();
        });
      });
      root.querySelectorAll('[data-wear]').forEach(function (b) {
        b.addEventListener('click', function () {
          var it = itemById(b.getAttribute('data-wear'));
          var st = PP.state.get();
          st.game.equipped = st.game.equipped || {};
          if (st.game.equipped[it.slot] === it.id) delete st.game.equipped[it.slot];
          else st.game.equipped[it.slot] = it.id;
          PP.state.save(true);
          PP.refresh();
        });
      });
    }
  });

  PP.registerPage('achievements', {
    nav: 'none',
    render: function () {
      var st = PP.state.get();
      var earned = st.game.achievements || {};
      var count = Object.keys(earned).length;
      var list = C.achievements.map(function (a) {
        var got = earned[a.id];
        var prog = E.achievementProgress(a);
        var pct = Math.min(100, Math.round(prog.cur / Math.max(1, prog.max) * 100));
        return '<div class="badge-item' + (got ? '' : ' locked') + '">' +
          '<img src="art/badge/' + a.icon + '.svg" alt="">' +
          '<b>' + h(a.title) + '</b>' +
          '<span>' + h(a.desc) + '</span>' +
          (got ? '<span style="color:var(--bamboo-deep);font-weight:700">' + U.fmtDate(got.at) + ' 达成</span>' :
            '<div class="mt-8">' + ui.progress(pct, 'thin') + '<span>' + Math.min(prog.cur, prog.max) + ' / ' + prog.max + '</span></div>') +
        '</div>';
      }).join('');
      return ui.topbar({ title: '成就图鉴', sub: count + ' / ' + C.achievements.length + ' 已达成 · 每个成就都有可验证条件，只发一次', back: true }) +
        '<div class="badge-grid">' + list + '</div>' +
        '<div class="tip mt-16"><span class="ic">🏆</span><span>成就考查真实学习行为：完成的课程、掌握的词义、连续练习、情景任务和模拟考试，不奖励无意义的点击。</span></div>';
    }
  });
})();
