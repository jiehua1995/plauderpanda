/* 页面：城市地图、区域详情、对话/任务、漫画、应急词典 */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, E = PP.engine, C = window.PP_CONTENT;
  var h = U.esc;

  var selectedArea = null;

  var SPEAKERS = {
    bao: { name: 'Bao', avatar: 'bao-happy' },
    verkäuferin: { name: '面包店店员', avatar: 'npc-verkäuferin' },
    mitarbeiter: { name: '车站工作人员', avatar: 'npc-mitarbeiter' },
    mitarbeiterin: { name: '工作人员', avatar: 'npc-mitarbeiterin' },
    kassiererin: { name: '收银员', avatar: 'npc-kassiererin' },
    vermieter: { name: '房东', avatar: 'npc-vermieter' },
    aerztin: { name: '医生', avatar: 'npc-aerztin' },
    nachbarin: { name: '邻居', avatar: 'npc-nachbarin' }
  };

  function speakerInfo(id) {
    if (C.npcs[id]) {
      return { name: C.npcs[id].name + ' ' + C.npcs[id].species, avatar: 'npc-' + id, color: C.npcs[id].color };
    }
    if (SPEAKERS[id]) return SPEAKERS[id];
    return { name: id || 'NPC', avatar: 'npc-staff' };
  }

  function areaUnlocked(a) {
    if (a.locked) return false;
    return E.areaUnlocked(a);
  }

  function lockReason(a) {
    if (a.locked) return '内容制作中，暂不开放';
    var r = a.requires;
    if (!r) return '';
    if (r.lesson) { var l = C.lessonById(r.lesson); return '完成「' + (l ? l.title : r.lesson) + '」后解锁'; }
    if (r.unit) { var u = C.units.find(function (x) { return x.id === r.unit; }); return '完成单元「' + (u ? u.title : r.unit) + '」后解锁'; }
    return '前置条件未满足';
  }

  /* ================= 地图 ================= */
  PP.registerPage('map', {
    nav: 'map',
    render: function () {
      var st = PP.state.get();
      var areas = C.areas;
      var pins = areas.map(function (a) {
        var un = areaUnlocked(a);
        var cls = 'map-pin' + (un ? '' : ' locked') + (isCurrentArea(a) ? ' here' : '');
        return '<button class="' + cls + '" style="left:' + a.x + '%;top:' + a.y + '%" data-area="' + a.id + '" aria-label="' + h(a.name + (un ? '' : '，未解锁')) + '">' +
          '<span class="bubble">' + (un ? h(a.name) : '🔒 ' + h(a.name)) + '</span>' +
          '<span class="pin-dot">' + (un ? a.emoji : '🔒') + '</span></button>';
      }).join('');

      var rows = areas.map(function (a) {
        var un = areaUnlocked(a);
        var prog = a.lessonUnit ? Math.round(E.unitProgress(a.lessonUnit) * 100) : 0;
        return '<button class="area-row' + (un ? '' : ' locked') + '" data-area="' + a.id + '">' +
          '<span class="badge">' + (un ? a.emoji : '🔒') + '</span>' +
          '<span class="grow"><b>' + h(a.name) + ' <span class="faint" style="font-weight:500">' + h(a.nameDe) + '</span></b>' +
          '<span>' + (un ? (a.lessonUnit ? '课程进度 ' + prog + '% · ' : '') + h(a.theme.slice(0, 26)) + '…' : h(lockReason(a))) + '</span></span>' +
          '<span class="arrow">' + ui.icon('chevron') + '</span></button>';
      }).join('');

      var comics = Object.keys(C.comics).map(function (cid, i) {
        var data = C.comics[cid];
        return '<button class="tile" data-comic="' + cid + '"><span class="ic orange">📖</span><b>' + h(comicTitle(cid)) + '</b><span>' + data.length + ' 格漫画 · 点击阅读</span></button>';
      }).join('');

      return ui.topbar({ title: '竹林城', sub: 'Bambusstadt · 边生活边学德语' }) +
      '<div class="map-wrap">' +
        '<img src="art/map.svg" alt="竹林城地图：九个区域">' +
        '<div class="map-pins">' + pins + '</div>' +
      '</div>' +
      '<div class="tip mt-12"><span class="ic">🐾</span><span>点地图上的标记或下面的列表进入区域。锁定区域会写明前置条件，不用猜。</span></div>' +
      '<div class="section-head"><h2>区域导航（无障碍列表）</h2></div>' +
      '<div class="area-list">' + rows + '</div>' +
      '<div class="section-head"><h2>原创熊猫漫画</h2></div>' +
      '<div class="tile-grid">' + comics + '</div>' +
      '<div class="section-head"><h2>新朋友</h2></div>' +
      '<div class="card">' + Object.keys(C.npcs).map(function (nid) {
        var n = C.npcs[nid];
        var done = st.game.quests['quest.' + nid];
        return '<button class="list-item" data-npc="' + nid + '"><span class="ic" style="overflow:hidden;padding:0"><img src="art/npc-' + nid + '.svg" alt="" style="width:100%;height:100%;object-fit:cover"></span>' +
          '<span class="grow"><b>' + h(n.name) + '（' + h(n.species) + '）' + (done ? ' <span class="chip green" style="padding:1px 6px;font-size:9px">已完成</span>' : '') + '</b><span>' + h(n.role) + ' · ' + h(n.bio.slice(0, 24)) + '…</span></span>' +
          '<span class="chev">' + ui.icon('chevron') + '</span></button>';
      }).join('') + '</div>' +
      '<div class="btn-row mt-12"><a class="btn secondary" href="#/emergency">🆘 应急德语</a><a class="btn secondary" href="#/tools/life">🇩🇪 德国生活指南</a></div>';
    },
    mount: function (root) {
      root.querySelectorAll('[data-area]').forEach(function (b) {
        b.addEventListener('click', function () {
          openArea(b.getAttribute('data-area'));
        });
      });
      root.querySelectorAll('[data-comic]').forEach(function (b) {
        b.addEventListener('click', function () { location.hash = '#/comic/' + b.getAttribute('data-comic'); });
      });
      root.querySelectorAll('[data-npc]').forEach(function (b) {
        b.addEventListener('click', function () {
          var n = C.npcs[b.getAttribute('data-npc')];
          location.hash = '#/dialogue/' + n.quest;
        });
      });
    }
  });

  function isCurrentArea(a) {
    return a.id === 'home' && !PP.state.get().progress.lessons['L0.01'];
  }

  function comicTitle(cid) {
    var map = {
      'comic.arrival': '初到德国', 'comic.bakery': '两个还是十个？', 'comic.apartment': '钥匙去哪儿了',
      'comic.cityhall': '市政厅登记', 'comic.weekend': '周末的邀请', 'comic.doctor': '看医生'
    };
    return map[cid] || cid;
  }

  function openArea(areaId) {
    var a = C.areas.find(function (x) { return x.id === areaId; });
    if (!a) return;
    var un = areaUnlocked(a);
    var unit = a.lessonUnit ? C.units.find(function (u) { return u.id === a.lessonUnit; }) : null;
    var npcHtml = (a.npcs || []).map(function (nid) {
      var n = C.npcs[nid];
      var done = PP.state.get().game.quests['quest.' + nid];
      return '<div class="row mt-8"><img src="art/npc-' + nid + '.svg" alt="" style="width:48px;height:48px;border-radius:14px;background:var(--cream-2)">' +
        '<div class="grow"><b style="font-size:14px">' + h(n.name) + ' · ' + h(n.role) + '</b><div class="faint">' + h(n.greeting) + '</div></div>' +
        (un ? '<button class="btn small ' + (done ? 'secondary' : '') + '" data-open-dialogue="' + n.quest + '">' + (done ? '重玩' : '对话') + '</button>' : '') + '</div>';
    }).join('');

    var lessonHtml = '';
    if (unit && un) {
      var lessons = unit.lessonIds.map(function (id) {
        var l = C.lessonById(id);
        var done = (PP.state.get().progress.lessons[id] || {}).status === 'done';
        return '<button class="lesson-row' + (done ? ' done' : '') + '" data-lesson="' + id + '"><span class="st">' + (done ? '✓' : l.index) + '</span>' +
          '<span class="grow"><b>' + h(l.title) + '</b><span>' + h(l.titleDe) + '</span></span><span class="chev">' + ui.icon('chevron') + '</span></button>';
      }).join('');
      lessonHtml = '<div class="card mt-12" style="padding:0;overflow:hidden"><div class="unit-head"><span class="num">' + unit.level + '</span>' +
        '<div class="grow"><b>' + h(unit.title) + '</b><span>' + h(unit.titleDe) + '</span></div></div><div class="lesson-list">' + lessons + '</div></div>';
    }

    var close = ui.sheet(
      '<div class="row"><div class="grow"><div class="stage-title">' + h(a.nameDe) + '</div><h3 style="margin:2px 0 4px">' + a.emoji + ' ' + h(a.name) + '</h3></div></div>' +
      '<p class="muted" style="font-size:13.5px">' + h(a.theme) + '</p>' +
      (un ? '' : '<div class="tip mt-12"><span class="ic">🔒</span><span>未解锁：' + h(lockReason(a)) + '</span></div>') +
      (a.locked ? '<div class="tip mt-12"><span class="ic">🚧</span><span>这一区域对应 B1 以上的高级内容。首发版本尚未编写，因此不开放，也不放虚假的课程进度。</span></div>' : '') +
      npcHtml +
      lessonHtml +
      (a.id === 'apartment' ? '<a class="btn block secondary mt-12" href="#/apartment">进入熊猫公寓（装饰）</a>' : '') +
      (a.id === 'shopping' ? '<a class="btn block secondary mt-12" href="#/lesson/A1-U03-10">去面包店点餐</a>' : '') +
      '<button class="btn ghost block mt-8" data-close-sheet>关闭</button>'
    );
    document.querySelectorAll('[data-close-sheet]').forEach(function (b) { b.addEventListener('click', close); });
    document.querySelectorAll('.sheet [data-open-dialogue]').forEach(function (b) {
      b.addEventListener('click', function () { close(); location.hash = '#/dialogue/' + b.getAttribute('data-open-dialogue'); });
    });
  }

  /* ================= 对话 / 任务 ================= */
  var dlg = null;

  PP.registerPage('dialogue', {
    nav: false,
    render: function (args) {
      var id = args[0];
      var d = C.dialogues[id];
      if (!d) return ui.topbar({ title: '对话不存在', back: true }) + ui.empty({ title: '找不到这段对话' });
      if (!dlg || dlg.id !== id) {
        dlg = { id: id, nodeId: d.start, transcript: [], feedback: null, done: false, reward: null, tries: 0 };
      }
      if (dlg.done) return renderDialogueResult(d, dlg);

      var npc = d.npc ? speakerInfo(d.npc) : null;
      var bubbles = dlg.transcript.map(function (t) {
        var sp = speakerInfo(t.speaker);
        var me = t.speaker === 'bao';
        return '<div class="bubble-row' + (me ? ' me' : '') + '"><span class="avatar"><img src="art/' + sp.avatar + '.svg" alt=""></span>' +
          '<div class="bubble"><div class="de">' + h(t.de) + '</div><div class="zh">' + h(t.zh) + '</div></div></div>';
      }).join('');

      var node = d.nodes[dlg.nodeId];
      var sp2 = speakerInfo(node.speaker);
      var current = '<div class="bubble-row' + (node.speaker === 'bao' ? ' me' : '') + '"><span class="avatar"><img src="art/' + sp2.avatar + '.svg" alt=""></span>' +
        '<div class="bubble"><div class="faint" style="font-size:10px;margin-bottom:2px">' + h(sp2.name) + '</div>' +
        '<div class="de">' + h(node.de) + '</div><div class="zh">' + h(node.zh) + '</div>' +
        (node.audio ? '<button class="btn small secondary mt-8" data-play="' + h(node.audio) + '">' + ui.icon('speaker') + ' 听音频</button>' : '') +
        '</div></div>';

      var choices = '';
      if (node.choices) {
        choices = '<div class="choice-list">' + node.choices.map(function (c, i) {
          var cls = 'choice';
          if (dlg.feedback && dlg.feedback.idx === i) cls += c.ok ? ' ok' : ' bad';
          return '<button class="' + cls + '" data-choice="' + i + '" ' + (dlg.feedback ? 'disabled' : '') + '>' +
            '<span class="de">' + h(c.de) + '</span><span class="zh">' + h(c.zh) + '</span></button>';
        }).join('') + '</div>';
      }
      var fb = '';
      if (dlg.feedback) {
        var ch = node.choices[dlg.feedback.idx];
        fb = '<div aria-live="polite" class="feedback ' + (ch.ok ? 'ok' : 'no') + '"><h4>' + (ch.ok ? '✅ 这个说法很好' : '💡 还可以更自然') + '</h4>' +
          (ch.feedback ? '<p>' + h(ch.feedback) + '</p>' : '') + '</div>' +
          '<button class="btn block mt-12" data-continue>继续</button>';
      } else if (!node.choices) {
        fb = '<button class="btn block mt-12" data-continue>继续</button>';
      }

      var prog = '<div class="row mb-8"><a class="icon-btn" href="#/map" aria-label="返回">' + ui.icon('back') + '</a>' +
        '<div class="grow"><div style="font-weight:800;font-size:16px">' + h(d.title) + '</div><div class="faint">' + h(d.titleDe) + (d.quest ? ' · 任务' : ' · 情景') + '</div>' +
        '<div style="margin-top:4px">' + (PP.review ? PP.review.badge('dialogue', d.id) : '') + '</div></div>' +
        (npc ? '<span class="chip">' + h(npc.name) + '</span>' : '') + '</div>';

      return '<div class="stage">' + prog +
        (d.quest ? '<div class="tip mb-12"><span class="ic">🎯</span><span>和 ' + h(npc ? npc.name : 'NPC') + ' 完成对话即可获得奖励。选错可以重来，试着找到最自然的说法。</span></div>' : '') +
        '<div class="dialogue">' + bubbles + current + '</div>' + choices + fb +
      '</div>';
    },
    mount: function (root, args) {
      var d = C.dialogues[args[0]];
      if (!d || !dlg || dlg.done) {
        if (dlg && dlg.done) {
          root.querySelectorAll('[data-again]').forEach(function (b) { b.addEventListener('click', function () { dlg = null; PP.refresh(); }); });
        }
        return;
      }
      var node = d.nodes[dlg.nodeId];
      root.querySelectorAll('[data-choice]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (dlg.feedback) return;
          var i = Number(b.getAttribute('data-choice'));
          var c = node.choices[i];
          dlg.feedback = { idx: i };
          if (!c.ok) dlg.tries += 1;
          PP.refresh();
        });
      });
      var cont = root.querySelector('[data-continue]');
      if (cont) cont.addEventListener('click', function () {
        var ch = node.choices && dlg.feedback ? node.choices[dlg.feedback.idx] : null;
        var nextId = ch ? ch.next : node.next;
        dlg.transcript.push({ speaker: node.speaker, de: node.de, zh: node.zh });
        if (ch) {
          // 把玩家选择的回答也放进记录
          dlg.transcript.push({ speaker: 'bao', de: ch.de, zh: ch.zh });
        }
        dlg.feedback = null;
        if (!nextId || nextId === 'done') {
          finishDialogue(d);
          PP.refresh();
          return;
        }
        dlg.nodeId = nextId;
        PP.refresh();
      });
    },
    onBack: function () {
      if (dlg && !dlg.done) {
        PP.ui.confirm({ title: '离开这段对话？', text: '当前进度不会保存，重新进入会从头开始。', okText: '离开', cancelText: '继续对话' }).then(function (yes) {
          if (yes) { dlg = null; location.hash = '#/map'; }
        });
        return true;
      }
      return false;
    }
  });

  function finishDialogue(d) {
    dlg.done = true;
    var r = d.reward || { xp: 15, coins: 8 };
    var st = PP.state.get();
    var wasDialogueDone = st.progress.dialogues[d.id] && st.progress.dialogues[d.id].done;
    var wasQuestDone = d.quest && st.game.quests[d.quest];
    if (!wasQuestDone) {
      if (d.quest) {
        st.progress.dialogues[d.id] = { done: true, at: Date.now() };
        E.completeQuest(d.quest, r.xp || 0, r.coins || 0, r.item);
      } else {
        E.awardDialogue(d.id, r.xp, r.coins);
      }
    }
    var newly = E.checkAchievements();
    PP.state.save(true);
    dlg.reward = { xp: wasQuestDone ? 0 : (r.xp || 0), coins: wasQuestDone ? 0 : (r.coins || 0), item: r.item, newly: newly, replay: !!(wasQuestDone || (wasDialogueDone && !d.quest)) };
  }

  function renderDialogueResult(d, state) {
    var rw = dlg.reward || { xp: 0, coins: 0, newly: [], replay: true };
    var item = rw.item ? C.items.find(function (i) { return i.id === rw.item; }) : null;
    var ach = (rw.newly || []).map(function (a) {
      return '<div class="row mt-8"><img src="art/badge/' + a.icon + '.svg" alt="" style="width:40px;height:40px"><div><b style="font-size:14px">' + h(a.title) + '</b><div class="faint">' + h(a.desc) + '</div></div></div>';
    }).join('');
    return '<div class="stage">' +
      '<div class="result-hero"><img src="' + ui.mascot('proud') + '" alt="">' +
      '<h2>' + (d.quest ? '任务完成！' : '对话完成！') + '</h2>' +
      '<p>' + h(d.title) + (rw.replay ? ' · 已获得过奖励' : '') + '</p></div>' +
      '<div class="result-stats">' +
        '<div class="b"><b>+' + (rw.xp || 0) + '</b><span>XP</span></div>' +
        '<div class="b"><b>+' + (rw.coins || 0) + '</b><span>金币</span></div>' +
        '<div class="b"><b>' + (state.tries ? state.tries + ' 次' : '一次') + '</b><span>修正选择</span></div>' +
      '</div>' +
      (item ? '<div class="card mt-16 center"><img src="art/items/' + item.art + '.svg" alt="" style="width:84px;height:84px;margin:0 auto 6px"><b>' + h(item.name) + '</b><div class="faint">' + h(item.desc) + '</div></div>' : '') +
      (ach ? '<div class="card mt-12"><div class="card-title mb-8">🏆 新成就</div>' + ach + '</div>' : '') +
      '<div class="btn-row mt-16"><a class="btn secondary" href="#/map">回到城市</a><a class="btn" href="#/home">回到主页</a></div>' +
      '<button class="btn ghost block mt-8" data-again>再练一次</button>' +
    '</div>';
  }

  /* ================= 漫画 ================= */
  var comicState = null;

  PP.registerPage('comic', {
    nav: false,
    render: function (args) {
      var cid = args[0];
      var panels = C.comics[cid];
      if (!panels) return ui.topbar({ title: '漫画不存在', back: true }) + ui.empty({ title: '找不到这篇漫画' });
      if (!comicState || comicState.id !== cid) comicState = { id: cid, i: 0 };
      var p = panels[comicState.i];
      var bg = {
        sky: 'linear-gradient(180deg,#BFE0F2,#FFF3D6)',
        cream: 'linear-gradient(180deg,#FBEED8,#F6E7CC)',
        bamboo: 'linear-gradient(180deg,#DDEBCF,#C5DDB8)',
        blue: 'linear-gradient(180deg,#D6E6F0,#EAF3F8)',
        clinic: 'linear-gradient(180deg,#E6F2EE,#F7FBF8)'
      }[p.bg] || 'var(--cream-2)';
      var chars = '<div style="position:relative;height:270px;background:' + bg + ';overflow:hidden">' +
        '<div class="faint" style="position:absolute;left:12px;top:8px;font-size:10px">竹林城 · ' + h(sceneName(p.scene)) + '</div>' +
        (p.left ? '<img src="art/' + p.left + '.svg" alt="" style="position:absolute;left:6%;bottom:-6px;width:42%;max-width:180px">' : '') +
        (p.right ? '<img src="art/' + p.right + '.svg" alt="" style="position:absolute;right:6%;bottom:-6px;width:42%;max-width:180px">' : '') +
        '<span class="comic-counter">' + (comicState.i + 1) + ' / ' + panels.length + '</span></div>';
      var caption = '<div class="caption">' +
        (p.de ? '<div class="row"><button class="btn small secondary" data-play="' + h(p.de) + '">' + ui.icon('speaker') + '</button><div class="de" style="font-size:17px;font-weight:600">' + h(p.de) + '</div></div>' : '') +
        '<div class="zh" style="margin-top:4px">' + h(p.zh) + '</div></div>';
      return '<div class="stage">' +
        '<div class="row mb-12"><a class="icon-btn" href="#/map" aria-label="返回">' + ui.icon('back') + '</a><div class="grow"><b>' + h(comicTitle(cid)) + '</b><div class="faint">原创熊猫漫画 · ' + panels.length + ' 格</div></div></div>' +
        '<div class="comic">' + chars + caption + '</div>' +
        '<div class="btn-row mt-16">' +
          '<button class="btn secondary" data-prev ' + (comicState.i === 0 ? 'disabled' : '') + '>上一格</button>' +
          '<button class="btn" data-next-comic>' + (comicState.i >= panels.length - 1 ? '看完啦，返回城市' : '下一格') + '</button>' +
        '</div>' +
        '<div class="row mt-12" style="justify-content:center;gap:6px">' + panels.map(function (_, i) {
          return '<span style="width:' + (i === comicState.i ? '20px' : '7px') + ';height:7px;border-radius:99px;background:' + (i === comicState.i ? 'var(--bamboo)' : 'var(--line-strong)') + ';display:inline-block"></span>';
        }).join('') + '</div>' +
      '</div>';
    },
    mount: function (root, args) {
      var panels = C.comics[args[0]];
      var prev = root.querySelector('[data-prev]');
      if (prev) prev.addEventListener('click', function () { if (comicState.i > 0) { comicState.i -= 1; PP.refresh(); } });
      var next = root.querySelector('[data-next-comic]');
      if (next) next.addEventListener('click', function () {
        if (comicState.i < panels.length - 1) { comicState.i += 1; PP.refresh(); }
        else location.hash = '#/map';
      });
    }
  });

  function sceneName(s) {
    return ({ plane: '飞机上', station: '车站', bakery: '面包店', room: 'Bao 的房间', cityhall: '市政厅', park: '公园', clinic: '诊所', market: '商业街', apartment: '公寓', party: '聚会' })[s] || '竹林城';
  }

  /* ================= 应急词典 ================= */
  PP.registerPage('emergency', {
    nav: false,
    render: function () {
      var groups = (C.emergency || []).map(function (g, gi) {
        return '<div class="card mt-12"><div class="card-title mb-8">' + g.emoji + ' ' + h(g.group) + '</div>' +
          g.items.map(function (it) {
            return '<div class="row" style="padding:9px 0;border-bottom:1px solid var(--line)">' +
              '<div class="grow"><div class="de" style="font-size:17px;font-weight:600">' + h(it.de) + '</div><div class="faint">' + h(it.zh) + '</div></div>' +
              '<button class="icon-btn" data-play="' + h(it.de) + '" aria-label="播放发音">' + ui.icon('speaker') + '</button></div>';
          }).join('') + '</div>';
      }).join('');
      return ui.topbar({ title: '应急德语', sub: '无需解锁 · 断网也能用 · 可点喇叭听发音', back: true }) +
        '<div class="tip"><span class="ic">🆘</span><span>紧急电话：急救/消防 <b>112</b>，报警 <b>110</b>。接通后先说地址（Straße + Hausnummer + Ort），再说发生了什么。语言不通也请先拨打，可请身边人帮忙翻译。</span></div>' +
        groups +
        '<p class="faint center mt-16">语音来自内置离线语音（失败时才回退系统 TTS）。没有语音时仍可展示文字。</p>';
    }
  });
})();
