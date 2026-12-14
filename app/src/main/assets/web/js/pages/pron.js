/* 页面：发音教室（嘴形/舌位图、最小对立词听辨、慢速示范、本地录音回放） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, C = window.PP_CONTENT;
  var h = U.esc;

  var groups = (C.pron && C.pron.groups) || [];
  var cur = {
    groupIdx: 0,
    pairIdx: 0,
    quiz: null,
    targetSide: 'a',
    drillIdx: 0,
    rec: { supported: false, granted: null, has: false, recording: false, playing: false, startedAt: 0, size: 0, mtime: 0 }
  };
  var mounted = false;
  var pendingRecord = false;
  var recTimer = null;
  var compareTimer = null;
  var MAX_REC_MS = 30000;

  function bridge() {
    return (typeof window.PlauderpandaNative !== 'undefined') ? window.PlauderpandaNative : null;
  }

  function parseJson(s) {
    try { return JSON.parse(s || '{}'); } catch (e) { return {}; }
  }

  function syncNative() {
    var b = bridge();
    cur.rec.supported = !!(b && b.startRecording && b.micStatus && b.recordingInfo);
    if (!cur.rec.supported) { cur.rec.granted = null; cur.rec.has = false; return; }
    try {
      var ms = parseJson(b.micStatus());
      cur.rec.granted = !!ms.granted;
      var info = parseJson(b.recordingInfo());
      cur.rec.has = !!info.exists;
      cur.rec.size = info.size || 0;
      cur.rec.mtime = info.mtime || 0;
      cur.rec.recording = !!info.recording;
      cur.rec.playing = !!info.playing;
      if (cur.rec.recording && !cur.rec.startedAt) cur.rec.startedAt = Date.now();
      if (!cur.rec.recording) cur.rec.startedAt = 0;
    } catch (e) { /* 保持旧状态 */ }
  }

  function currentGroup() { return groups[cur.groupIdx] || groups[0]; }

  function currentTarget() {
    var g = currentGroup();
    if (!g) return { de: '', zh: '', tip: '' };
    if (g.practiceOnly) {
      var dr = (g.drills || [])[cur.drillIdx || 0] || (g.drills || [])[0];
      return dr ? dr : { de: '', zh: '', tip: '' };
    }
    var p = (g.pairs || [])[cur.pairIdx];
    if (!p) return { de: '', zh: '', tip: '' };
    var it = p[cur.targetSide] || p.a;
    return it;
  }

  function ensureQuiz() {
    var g = currentGroup();
    if (!g || g.practiceOnly) { cur.quiz = null; return null; }
    var p = (g.pairs || [])[cur.pairIdx];
    if (!p) { cur.quiz = null; return null; }
    if (!cur.quiz || cur.quiz.pairIdx !== cur.pairIdx) {
      cur.quiz = { pairIdx: cur.pairIdx, side: cur.pairIdx % 2 === 0 ? 'a' : 'b', answered: false, selected: null };
    }
    return cur.quiz;
  }

  function playBtn(text, slow, label) {
    return '<button class="btn small ' + (slow ? 'secondary' : '') + '" data-play="' + h(text) + '"' + (slow ? ' data-rate="0.65"' : '') + '>' +
      (slow ? '🐢 慢速' : (ui.icon('speaker') + ' ' + (label || '听示范'))) + '</button>';
  }

  function fmtBytes(n) {
    if (!n) return '';
    if (n < 1024) return n + ' B';
    return Math.round(n / 1024) + ' KB';
  }

  function fmtClock(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    var m = Math.floor(s / 60);
    s = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function renderRecordingCard() {
    var g = currentGroup();
    var target = currentTarget();
    if (!g || !target.de) return '';
    var isPair = !g.practiceOnly;
    var targetRow = isPair
      ? '<div class="pill-row mt-8">' +
          '<button class="chip ' + (cur.targetSide === 'a' ? 'green' : '') + '" data-pron-target="a">跟读 A：' + h(g.pairs[cur.pairIdx].a.de) + '</button>' +
          '<button class="chip ' + (cur.targetSide === 'b' ? 'green' : '') + '" data-pron-target="b">跟读 B：' + h(g.pairs[cur.pairIdx].b.de) + '</button>' +
        '</div>'
      : '<div class="faint mt-8">在下方句库点“设为跟读”可切换句子。</div>';

    var controls = '';
    if (!cur.rec.supported) {
      controls = '<div class="tip mt-12"><span class="ic">ℹ️</span><span>本地录音回放仅在 Android 应用内可用；你现在仍可听示范、慢速跟读并完成听辨练习。</span></div>';
    } else {
      var r = cur.rec;
      var status;
      if (r.recording) status = '<span class="pron-rec-dot"></span>录音中… <b data-rec-timer>00:00</b>';
      else if (r.playing) status = '正在回放我的录音…';
      else if (r.has) status = '已有本地录音（' + fmtBytes(r.size) + '，' + (r.mtime ? U.fmtDateTime(r.mtime) : '本机') + '）';
      else status = '还没有录音';
      controls = '<div class="row mt-12"><div class="grow pron-rec-status" aria-live="polite">' + status + '</div></div>' +
        '<div class="row wrap mt-8">' +
          (!r.recording ? '<button class="btn small" data-rec-start>' + (r.has ? '重新录音' : '开始录音') + '</button>' : '<button class="btn small orange" data-rec-stop>停止录音</button>') +
          (r.has && !r.recording && !r.playing ? '<button class="btn small secondary" data-rec-play>回放我的录音</button>' : '') +
          (r.has && !r.recording && !r.playing ? '<button class="btn small" data-rec-compare>对比听：示范 → 我的录音</button>' : '') +
          (r.playing ? '<button class="btn small secondary" data-rec-stop-play>停止回放</button>' : '') +
          (r.has && !r.recording ? '<button class="btn small ghost" style="color:var(--rose-deep)" data-rec-del>删除录音</button>' : '') +
        '</div>' +
        (r.granted === false ? '<div class="tip mt-8"><span class="ic">🎤</span><span>尚未允许麦克风权限：点“开始录音”时系统会询问；拒绝后仍可听示范与做听辨练习。</span></div>' : '') +
        '<p class="faint mt-8">录音只保存在本机应用私有目录，不上传、不自动导出，也不包含在备份文件里；最长 30 秒，可随时删除。</p>';
    }

    return '<div class="card mt-12" data-pron-rec>' +
      '<div class="card-title mb-8">🎙️ 跟读与本地录音</div>' +
      '<div class="pron-target"><span class="faint">当前跟读</span><div class="de pron-target-de">' + h(target.de) + '</div><div class="faint">' + h(target.zh) + '</div></div>' +
      targetRow +
      '<div class="row wrap mt-12">' + playBtn(target.de) + playBtn(target.de, true) + '</div>' +
      controls +
    '</div>';
  }

  PP.registerPage('pron', {
    nav: 'learn',
    render: function () {
      syncNative();
      if (!groups.length) {
        return ui.topbar({ title: '发音教室', back: true }) + ui.empty({ title: '发音教室内容缺失', text: '内容包中未找到发音练习。' });
      }
      var g = currentGroup();
      var quiz = ensureQuiz();
      var head = ui.topbar({ title: '发音教室', sub: '嘴形 · 最小对立词 · 慢速跟读 · 本地录音', back: true });

      var groupChips = '<div class="pill-row">' + groups.map(function (gr, i) {
        return '<button class="chip ' + (i === cur.groupIdx ? 'green' : '') + '" data-pron-group="' + i + '">' + h(gr.title) + '</button>';
      }).join('') + '</div>';

      var infoCard = '<div class="card mt-12">' +
        '<div class="pron-head">' +
          '<div class="pron-diagram"><img src="' + h(g.diagram) + '" alt="发音嘴形与舌位示意图"></div>' +
          '<div class="grow"><h2 style="font-size:19px;font-weight:800">' + h(g.title) + '</h2>' +
          '<div class="faint de" style="font-size:12.5px">' + h(g.titleDe) + '</div>' +
          '<p class="muted" style="font-size:13px;margin-top:6px">' + h(g.desc) + '</p></div>' +
        '</div>' +
        '<div class="col mt-12" style="gap:6px">' + (g.tips || []).map(function (t) {
          return '<div class="row" style="align-items:flex-start;gap:8px"><span class="faint" style="color:var(--bamboo-deep);font-weight:800">•</span><span class="muted" style="font-size:12.5px">' + h(t) + '</span></div>';
        }).join('') + '</div>' +
      '</div>';

      var body = '';
      if (g.practiceOnly) {
        body = '<div class="section-head"><h2>跟读句库</h2><span class="faint">' + (g.drills || []).length + ' 句</span></div>' +
          '<div class="col" style="gap:10px">' + (g.drills || []).map(function (dr, i) {
            var active = i === (cur.drillIdx || 0);
            return '<div class="card tight pron-drill' + (active ? ' active' : '') + '">' +
              '<div class="row" style="align-items:flex-start"><div class="grow">' +
                '<div class="de" style="font-size:17px;font-weight:650;line-height:1.35">' + h(dr.de) + '</div>' +
                '<div class="faint" style="margin-top:2px">' + h(dr.zh) + '</div>' +
              '</div>' + (active ? '<span class="chip green">跟读中</span>' : '') + '</div>' +
              (dr.tip ? '<div class="tip mt-8"><span class="ic">🎵</span><span>' + h(dr.tip) + '</span></div>' : '') +
              '<div class="row wrap mt-8">' + playBtn(dr.de) + playBtn(dr.de, true) +
                '<button class="btn small ' + (active ? 'secondary' : '') + '" data-pron-drill="' + i + '">' + (active ? '当前跟读' : '设为跟读') + '</button>' +
              '</div></div>';
          }).join('') + '</div>';
      } else {
        var p = g.pairs[cur.pairIdx];
        var item = p[quiz.side];
        var answered = quiz.answered;
        var pairCard = '<div class="card mt-12" data-pron-quiz>' +
          '<div class="row"><div class="faint">词对 ' + (cur.pairIdx + 1) + ' / ' + g.pairs.length + '</div><div class="grow"></div>' +
            '<button class="btn small secondary" data-pron-next>换一组 →</button></div>' +
          (p.note ? '<div class="chip blue mt-8">' + h(p.note) + '</div>' : '') +
          '<div class="prompt mt-12">先听辨：点播放按钮，听听你听到的是下面哪一个词。</div>' +
          '<div class="center mt-8">' +
            '<button class="big-audio" data-pron-play aria-label="播放题目">' + ui.icon('speaker') + '</button>' +
            '<div class="row" style="justify-content:center;gap:8px;margin-top:4px">' +
              '<button class="btn small secondary" data-pron-play data-rate="0.65">🐢 慢速</button>' +
              '<button class="btn small secondary" data-pron-play>🔊 再听一次</button>' +
            '</div>' +
          '</div>' +
          '<div class="pron-pair-grid mt-12">' +
            ['a', 'b'].map(function (side) {
              var it = p[side];
              var cls = 'pron-option';
              if (answered) {
                if (side === quiz.side) cls += ' correct';
                else if (side === quiz.selected) cls += ' wrong';
                else cls += ' dim';
              }
              return '<button class="' + cls + '" data-pron-choose="' + side + '" data-side="' + side + '" ' + (answered ? 'disabled' : '') + '>' +
                '<div class="row" style="gap:6px"><span class="key">' + (side === 'a' ? 'A' : 'B') + '</span>' +
                (answered && side === quiz.side ? '<span class="pron-check">✓</span>' : '') + '</div>' +
                '<div class="de pron-word">' + h(it.de) + '</div>' +
                '<div class="faint" style="font-size:11.5px">' + h(it.ipa) + '</div>' +
                '<div class="muted" style="font-size:12.5px">' + h(it.zh) + '</div>' +
              '</button>';
            }).join('') +
          '</div>';
        if (answered) {
          var ok = quiz.selected === quiz.side;
          pairCard += '<div aria-live="polite" class="feedback ' + (ok ? 'ok' : 'no') + '">' +
            '<h4>' + (ok ? '✅ 听对了！' : '❌ 再听一遍') + '</h4>' +
            '<p>正确答案：<b class="de">' + h(item.de) + '</b> ' + h(item.ipa) + ' — ' + h(item.zh) + '</p>' +
            '<p style="margin-top:4px">' + h(item.ex) + ' — ' + h(item.exZh) + '</p>' +
            '<div class="row wrap mt-8">' + playBtn(item.de, false, '听这个音') + playBtn(item.de, true) +
              '<button class="btn small" data-pron-next>下一组 →</button></div>' +
          '</div>';
        }
        pairCard += '</div>';
        body = '<div class="section-head"><h2>最小对立词听辨</h2><span class="faint">' + g.pairs.length + ' 组</span></div>' + pairCard;
      }

      var tip = '<div class="tip mt-12"><span class="ic">🗣️</span><span>示范发音优先使用随应用打包的内置离线语音（不依赖手机语音包），可慢速跟读；录完后可用“对比听：示范 → 我的录音”连续对比，并自查长短音、重音和语调是否接近示范。录音只给你自己参考，不做自动发音评分，也不等同于真人教师纠音。</span></div>';

      return head + groupChips + infoCard + body + renderRecordingCard() + tip;
    },
    mount: function (root) {
      mounted = true;
      root.querySelectorAll('[data-pron-group]').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = Number(b.getAttribute('data-pron-group'));
          if (i === cur.groupIdx) return;
          cur.groupIdx = i; cur.pairIdx = 0; cur.quiz = null; cur.targetSide = 'a'; cur.drillIdx = 0;
          refreshHere();
        });
      });
      root.querySelectorAll('[data-pron-next]').forEach(function (b) {
        b.addEventListener('click', function () {
          var g = currentGroup();
          cur.pairIdx = (cur.pairIdx + 1) % g.pairs.length;
          cur.quiz = null; cur.targetSide = 'a';
          refreshHere();
        });
      });
      root.querySelectorAll('[data-pron-choose]').forEach(function (b) {
        b.addEventListener('click', function () {
          var quiz = cur.quiz;
          if (!quiz || quiz.answered) return;
          quiz.answered = true;
          quiz.selected = b.getAttribute('data-pron-choose');
          if (quiz.selected === quiz.side) PP.audio.success(); else PP.audio.fail();
          cur.targetSide = quiz.side;
          refreshHere();
        });
      });
      root.querySelectorAll('[data-pron-play]').forEach(function (b) {
        b.addEventListener('click', function () {
          var g = currentGroup();
          var quiz = ensureQuiz();
          if (!quiz) return;
          var p = g.pairs[quiz.pairIdx];
          var rate = b.getAttribute('data-rate');
          PP.audio.speak(p[quiz.side].de, { rate: rate ? Number(rate) : undefined, el: b });
          if (b.classList.contains('big-audio')) {
            b.classList.add('speaking');
            setTimeout(function () { b.classList.remove('speaking'); }, 1400);
          }
        });
      });
      root.querySelectorAll('[data-pron-target]').forEach(function (b) {
        b.addEventListener('click', function () {
          cur.targetSide = b.getAttribute('data-pron-target') === 'b' ? 'b' : 'a';
          refreshHere();
        });
      });
      root.querySelectorAll('[data-pron-drill]').forEach(function (b) {
        b.addEventListener('click', function () {
          cur.drillIdx = Number(b.getAttribute('data-pron-drill'));
          refreshHere();
        });
      });

      var startBtn = root.querySelector('[data-rec-start]');
      if (startBtn) startBtn.addEventListener('click', requestRecord);
      var stopBtn = root.querySelector('[data-rec-stop]');
      if (stopBtn) stopBtn.addEventListener('click', stopRecord);
      var playRecBtn = root.querySelector('[data-rec-play]');
      if (playRecBtn) playRecBtn.addEventListener('click', playRecord);
      var compareBtn = root.querySelector('[data-rec-compare]');
      if (compareBtn) compareBtn.addEventListener('click', function () {
        var target = currentTarget();
        if (!target.de) return;
        clearTimeout(compareTimer);
        var b = bridge();
        try { if (b && b.stopPlayback) b.stopPlayback(); } catch (e) {}
        cur.rec.playing = false;
        PP.audio.speak(target.de);
        PP.ui.toast('先听示范，随后播放你的录音');
        compareTimer = setTimeout(function () {
          if (mounted && cur.rec.has && !cur.rec.recording) playRecord();
        }, 1900);
        refreshHere();
      });
      var stopPlayBtn = root.querySelector('[data-rec-stop-play]');
      if (stopPlayBtn) stopPlayBtn.addEventListener('click', function () {
        var b = bridge();
        try { if (b && b.stopPlayback) b.stopPlayback(); } catch (e) {}
        cur.rec.playing = false;
        refreshHere();
      });
      var delBtn = root.querySelector('[data-rec-del]');
      if (delBtn) delBtn.addEventListener('click', function () {
        PP.ui.confirm({
          title: '删除本机录音？',
          text: '只会删除本机保存的这次发音录音，不影响学习进度。',
          okText: '删除', cancelText: '保留', danger: true
        }).then(function (yes) {
          if (!yes) return;
          var b = bridge();
          try { if (b && b.deleteRecording) b.deleteRecording(); } catch (e) {}
          cur.rec.playing = false; cur.rec.recording = false;
          syncNative();
          PP.ui.toast('已删除本机录音');
          refreshHere();
        });
      });

      if (cur.rec.recording) startTimer();
    },
    unmount: function () {
      mounted = false;
      stopTimer();
      clearTimeout(compareTimer);
      pendingRecord = false;
      var b = bridge();
      try {
        if (b && cur.rec.recording && b.stopRecording) b.stopRecording();
        if (b && cur.rec.playing && b.stopPlayback) b.stopPlayback();
      } catch (e) {}
      cur.rec.recording = false;
      cur.rec.playing = false;
    }
  });

  function nativeOk(name) {
    var b = bridge();
    return !!(b && typeof b[name] === 'function');
  }

  function requestRecord() {
    if (!nativeOk('startRecording')) {
      PP.ui.toast('当前环境不支持录音回放');
      return;
    }
    syncNative();
    if (cur.rec.granted === false) {
      pendingRecord = true;
      try {
        var already = bridge().requestMic ? bridge().requestMic() : false;
        if (already) { pendingRecord = false; startRecordNow(); }
        else PP.ui.toast('请在系统弹窗中允许麦克风权限');
      } catch (e) { pendingRecord = false; PP.ui.toast('麦克风授权失败'); }
      return;
    }
    startRecordNow();
  }

  function startRecordNow() {
    var b = bridge();
    var res = {};
    try { res = parseJson(b.startRecording()); } catch (e) { res = { ok: false, error: 'call_failed' }; }
    if (res.ok) {
      cur.rec.recording = true;
      cur.rec.playing = false;
      cur.rec.startedAt = Date.now();
      startTimer();
      refreshHere();
    } else if (res.error === 'permission') {
      pendingRecord = true;
      try { bridge().requestMic && bridge().requestMic(); } catch (e) {}
    } else {
      PP.ui.toast('无法开始录音：' + (res.error || '未知错误'));
      syncNative();
      refreshHere();
    }
  }

  function stopRecord() {
    var b = bridge();
    var res = {};
    try { res = parseJson(b.stopRecording()); } catch (e) { res = { ok: false, error: 'call_failed' }; }
    cur.rec.recording = false;
    stopTimer();
    if (res.ok) {
      PP.ui.toast('录音已保存到本机');
    } else if (res.error && res.error !== 'not_recording') {
      PP.ui.toast('录音未保存：' + res.error);
    }
    syncNative();
    refreshHere();
  }

  function playRecord() {
    var b = bridge();
    var res = {};
    try { res = parseJson(b.playRecording()); } catch (e) { res = { ok: false, error: 'call_failed' }; }
    if (res.ok) {
      cur.rec.playing = true;
      refreshHere();
    } else {
      PP.ui.toast(res.error === 'no_file' ? '还没有录音' : '无法回放录音');
      syncNative();
      refreshHere();
    }
  }

  function startTimer() {
    stopTimer();
    recTimer = setInterval(function () {
      if (!cur.rec.recording) { stopTimer(); return; }
      var elapsed = Date.now() - (cur.rec.startedAt || Date.now());
      var nodes = document.querySelectorAll('[data-rec-timer]');
      nodes.forEach(function (n) { n.textContent = fmtClock(elapsed); });
      if (elapsed >= MAX_REC_MS) {
        PP.ui.toast('已达到 30 秒上限，自动停止录音');
        stopRecord();
      }
    }, 250);
  }

  function stopTimer() {
    if (recTimer) { clearInterval(recTimer); recTimer = null; }
  }

  /* 同页重绘时保留滚动位置，避免点击录音后跳回页首看不到状态与停止按钮 */
  function refreshHere() {
    var y = window.scrollY || 0;
    PP.refresh();
    if (y) window.scrollTo(0, y);
  }

  /* 原生回调 */
  PP.onMicPermission = function (granted) {
    cur.rec.granted = !!granted;
    if (granted && pendingRecord) {
      pendingRecord = false;
      startRecordNow();
      return;
    }
    if (!granted) {
      pendingRecord = false;
      PP.ui.toast('未获得麦克风权限，仍可继续听示范与做听辨');
    }
    if (mounted) refreshHere();
  };

  PP.onRecordingPlayback = function (playing) {
    cur.rec.playing = !!playing;
    if (mounted) refreshHere();
  };

  /* 调试/自动化钩子：只读发音教室状态 */
  PP._pronState = function () {
    var g = currentGroup();
    return {
      groupId: g ? g.id : null,
      pairIdx: cur.pairIdx,
      quiz: cur.quiz ? { side: cur.quiz.side, answered: cur.quiz.answered, selected: cur.quiz.selected } : null,
      target: currentTarget().de,
      rec: { supported: cur.rec.supported, granted: cur.rec.granted, has: cur.rec.has, recording: cur.rec.recording, playing: cur.rec.playing }
    };
  };
})();
