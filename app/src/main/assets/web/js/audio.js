/* 德语发音与音效
 * 发音优先使用随 APK 打包的内置离线语音（meSpeak / eSpeak 德语语音），
 * 不依赖手机是否预装德语语音包；内置语音加载失败时才回退到系统 TTS。
 */
(function () {
  var PP = window.PP = window.PP || {};

  var A = {};
  var synth = window.speechSynthesis || null;
  var status = {
    checked: false, native: false, ready: false, german: false, engine: '',
    bundled: false, bundledReady: false, bundledLoading: false, bundledError: null
  };
  var currentUtterance = null;
  var pendingBundled = null;
  var bundledLoadCbs = [];

  function bridge() {
    return (typeof window.PlauderpandaNative !== 'undefined') ? window.PlauderpandaNative : null;
  }

  /* ---------------- 内置离线语音（meSpeak / eSpeak） ---------------- */
  function loadScript(src, cb) {
    try {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { cb(true); };
      s.onerror = function () { cb(false); };
      document.head.appendChild(s);
    } catch (e) { cb(false); }
  }

  function ensureBundled(cb) {
    if (cb) {
      if (status.bundledReady || status.bundledError) {
        try { cb(status.bundledReady); } catch (e) {}
      } else {
        bundledLoadCbs.push(cb);
      }
    }
    if (status.bundledReady || status.bundledLoading || status.bundledError) return;
    status.bundledLoading = true;

    function finish(ok, err) {
      status.bundledLoading = false;
      if (ok) {
        status.bundled = true;
        status.bundledReady = true;
        status.bundledError = null;
        status.engine = '内置离线语音（eSpeak 德语）';
        status.ready = true;
        status.german = true;
        try {
          var st = PP.state.get();
          st.tts = { ready: true, german: true, engine: status.engine, bundled: true, checkedAt: Date.now() };
        } catch (e) {}
      } else {
        status.bundled = false;
        status.bundledError = err || 'load_failed';
        console.warn('内置离线语音加载失败，回退系统 TTS:', status.bundledError);
        refreshSystem();
      }
      var cbs = bundledLoadCbs.splice(0);
      cbs.forEach(function (f) { try { f(status.bundledReady); } catch (e) {} });
      if (ok) {
        var p = pendingBundled;
        pendingBundled = null;
        if (p) A.speak(p.text, p.opts, true);
      } else if (pendingBundled) {
        var p2 = pendingBundled;
        pendingBundled = null;
        setSpeaking(false);
        speakSystem(p2.text, p2.rate || A.rate(), p2.opts);
      }
    }

    function afterVoice() {
      try {
        if (!window.meSpeak) return finish(false, 'mespeak_missing');
        window.meSpeak.loadVoice(window.PP_VOICE_DE, function (ok) {
          finish(!!ok, ok ? null : 'voice_failed');
        });
      } catch (e) { finish(false, String(e)); }
    }

    function afterVoiceScript() {
      if (!window.PP_VOICE_DE) return finish(false, 'voice_script_missing');
      // meSpeak 会自动加载同目录的 mespeak-core.js；loadVoice 在 core 就绪前会排队等待
      loadScript('vendor/mespeak/mespeak.js', function (ok) {
        if (!ok) return finish(false, 'mespeak_script_failed');
        afterVoice();
      });
    }

    if (window.meSpeak && window.PP_VOICE_DE) return afterVoice();
    if (window.PP_VOICE_DE) {
      if (window.meSpeak) return afterVoice();
      return loadScript('vendor/mespeak/mespeak.js', function (ok) {
        if (!ok) return finish(false, 'mespeak_script_failed');
        afterVoice();
      });
    }
    loadScript('vendor/mespeak/voice-de.js', function (ok) {
      if (!ok) return finish(false, 'voice_script_failed');
      afterVoiceScript();
    });
  }

  A.preloadBundled = function () { ensureBundled(); };

  /* ---------------- 系统 TTS 状态（回退用） ---------------- */
  function refreshSystem() {
    var b = bridge();
    if (b && b.ttsStatus) {
      try {
        var info = JSON.parse(b.ttsStatus());
        status.native = true;
        status.ready = !!info.ready;
        status.german = !!info.german;
        status.engine = info.engine || 'Android TTS';
      } catch (e) { status.ready = false; }
    } else if (synth) {
      status.native = false;
      status.ready = true;
      status.german = true;
      status.engine = '浏览器语音合成（预览）';
    } else {
      status.ready = false;
      status.german = false;
    }
  }

  A.init = function () {
    refreshSystem();
    status.engine = '内置离线语音（eSpeak 德语）';
    status.checked = true;
    try {
      var st = PP.state.get();
      st.tts = { ready: status.ready || status.bundledReady, german: status.german || status.bundledReady, engine: status.engine, checkedAt: Date.now() };
    } catch (e) {}
    // 启动后稍等片刻在后台加载内置语音，避免影响首屏渲染
    setTimeout(function () { ensureBundled(); }, 350);
    return status;
  };

  A.status = function () { return status; };

  /* 重新查询状态：内置语音加载完成会直接覆盖；否则刷新系统 TTS 回退状态 */
  A.refreshStatus = function () {
    if (status.bundledReady) return status;
    if (!status.bundledLoading && !status.bundledError) ensureBundled();
    refreshSystem();
    if (!status.bundledReady && !status.bundledError) {
      // 内置语音仍在加载时，对外仍可提示“内置离线语音准备中”
      status.engine = '内置离线语音（eSpeak 德语）';
    }
    try {
      var st = PP.state.get();
      st.tts = { ready: status.ready || status.bundledReady, german: status.german || status.bundledReady, engine: status.engine, checkedAt: Date.now() };
    } catch (e) {}
    return status;
  };

  A.canSpeakGerman = function () {
    return !!(status.bundledReady || (status.ready && status.german));
  };

  A.rate = function () {
    var r = (PP.state.get().profile.speechRate) || 0.9;
    return Math.max(0.55, Math.min(1.25, r));
  };

  function setSpeaking(on, el) {
    document.querySelectorAll('.big-audio.speaking').forEach(function (n) { n.classList.remove('speaking'); });
    if (el && on && el.classList) el.classList.add('speaking');
    if (!on) return;
    clearTimeout(setSpeaking._t);
    setSpeaking._t = setTimeout(function () {
      document.querySelectorAll('.big-audio.speaking').forEach(function (n) { n.classList.remove('speaking'); });
    }, 3200);
  }

  function speakNative(text, rate, opts) {
    var b = bridge();
    if (b && b.speak) {
      try {
        b.speak(text, rate);
        setSpeaking(true, opts && opts.el);
        return true;
      } catch (e) { console.warn('TTS 失败', e); }
    }
    if (synth) {
      try {
        synth.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'de-DE';
        u.rate = rate;
        var voices = synth.getVoices();
        for (var i = 0; i < voices.length; i++) {
          if ((voices[i].lang || '').toLowerCase().indexOf('de') === 0) { u.voice = voices[i]; break; }
        }
        u.onstart = function () { setSpeaking(true, opts && opts.el); };
        u.onend = function () { setSpeaking(false); };
        u.onerror = function () { setSpeaking(false); };
        currentUtterance = u;
        synth.speak(u);
        return true;
      } catch (e2) {
        console.warn('speechSynthesis 失败', e2);
      }
    }
    return false;
  }

  function speakSystem(text, rate, opts) {
    var ok = speakNative(text, rate, opts);
    if (!ok) setSpeaking(false);
    return ok;
  }

  A.speak = function (text, opts, fromQueue) {
    opts = opts || {};
    var st = PP.state.get();
    if (st.profile.sound === false && !opts.force) {
      // 声音总开关关闭时不播放
      return false;
    }
    text = (text || '').trim();
    if (!text) return false;
    var rate = opts.rate ? Math.max(0.5, Math.min(1.4, opts.rate)) : A.rate();

    // 1) 内置离线语音（首选，不依赖手机自带语音包）
    if (status.bundledReady && window.meSpeak) {
      try {
        try {
          if (window.meSpeak.stopSound) window.meSpeak.stopSound();
          else if (window.meSpeak.stop) window.meSpeak.stop();
        } catch (e0) {}
        var speed = Math.max(90, Math.min(260, Math.round(175 * rate)));
        window.meSpeak.speak(text, {
          speed: speed,
          pitch: 50,
          amplitude: 90,
          wordgap: rate < 0.75 ? 1 : 0
        }, function () { setSpeaking(false); });
        setSpeaking(true, opts.el);
        return true;
      } catch (e) {
        console.warn('内置语音播放失败，回退系统 TTS', e);
      }
    } else if (!status.bundledError && !fromQueue) {
      // 2) 内置语音尚未加载完：先排队再触发加载，加载完成后播放（失败则自动回退系统 TTS）
      pendingBundled = { text: text, opts: opts, rate: rate };
      setSpeaking(true, opts.el);
      ensureBundled();
      return true;
    }

    // 3) 回退：系统 TTS
    return speakSystem(text, rate, opts);
  };

  A.stop = function () {
    pendingBundled = null;
    var b = bridge();
    if (b && b.stopSpeak) { try { b.stopSpeak(); } catch (e) {} }
    if (window.meSpeak) {
      try {
        if (window.meSpeak.stopSound) window.meSpeak.stopSound();
        else if (window.meSpeak.stop) window.meSpeak.stop();
      } catch (e0) {}
    }
    if (synth) synth.cancel();
    setSpeaking(false);
  };

  /* ---------------- 触感反馈 ---------------- */
  A.haptic = function (kind) {
    try {
      var st = PP.state.get();
      if (st.profile.haptics === false) return false;
      var b = bridge();
      if (b && b.haptic) { b.haptic(String(kind || 'tap')); return true; }
      if (b && b.vibrate) { b.vibrate(kind === 'success' || kind === 'warn' ? 18 : 9); return true; }
      if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) {
        var ms = kind === 'success' || kind === 'warn' ? 18 : 9;
        navigator.vibrate(ms);
      }
    } catch (e) {}
    return false;
  };

  /* ---- 轻量音效：WebAudio 合成，不依赖外部音频素材 ---- */
  var ctx = null;
  function audioCtx() {
    if (ctx) return ctx;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try { ctx = new Ctx(); } catch (e) { return null; }
    return ctx;
  }

  A.tone = function (freq, dur, type, gainVal) {
    var st = PP.state.get();
    if (!st.profile.sound) return;
    var c = audioCtx();
    if (!c) return;
    if (c.state === 'suspended') c.resume();
    var osc = c.createOscillator();
    var g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    g.gain.value = 0;
    osc.connect(g); g.connect(c.destination);
    var t = c.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gainVal === undefined ? 0.06 : gainVal, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.12));
    osc.start(t); osc.stop(t + (dur || 0.12) + 0.02);
  };

  A.success = function () {
    A.tone(660, 0.10, 'sine', 0.05);
    setTimeout(function () { A.tone(880, 0.14, 'sine', 0.05); }, 90);
    A.haptic('success');
  };

  A.fail = function () {
    A.tone(240, 0.16, 'triangle', 0.045);
    setTimeout(function () { A.tone(190, 0.18, 'triangle', 0.04); }, 100);
    A.haptic('warn');
  };

  A.coin = function () {
    A.tone(988, 0.07, 'square', 0.025);
    setTimeout(function () { A.tone(1319, 0.12, 'square', 0.02); }, 70);
  };

  if (synth) {
    synth.onvoiceschanged = function () { /* 允许延迟加载的语音 */ };
  }

  PP.audio = A;
})();
