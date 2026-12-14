/* 德语发音与音效 */
(function () {
  var PP = window.PP = window.PP || {};

  var A = {};
  var synth = window.speechSynthesis || null;
  var status = { checked: false, native: false, ready: false, german: false, engine: '' };
  var currentUtterance = null;

  function bridge() {
    return (typeof window.PlauderpandaNative !== 'undefined') ? window.PlauderpandaNative : null;
  }

  A.init = function () {
    var b = bridge();
    if (b && b.ttsStatus) {
      try {
        var info = JSON.parse(b.ttsStatus());
        status.native = true;
        status.ready = !!info.ready;
        status.german = !!info.german;
        status.engine = info.engine || 'Android TTS';
      } catch (e) {
        status.ready = false;
      }
    } else if (synth) {
      status.ready = true;
      status.german = true;
      status.engine = '浏览器语音合成（预览）';
    }
    status.checked = true;
    var st = PP.state.get();
    st.tts = { ready: status.ready, german: status.german, checkedAt: Date.now() };
    return status;
  };

  A.status = function () { return status; };

  /* 重新向原生层查询 TTS 状态：系统 TTS 引擎初始化是异步的，冷启动后可能稍晚就绪 */
  A.refreshStatus = function () {
    var b = bridge();
    if (b && b.ttsStatus) {
      try {
        var info = JSON.parse(b.ttsStatus());
        status.native = true;
        status.ready = !!info.ready;
        status.german = !!info.german;
        status.engine = info.engine || status.engine || 'Android TTS';
        status.checked = true;
        var st = PP.state.get();
        st.tts = { ready: status.ready, german: status.german, checkedAt: Date.now() };
      } catch (e) { /* 保持旧状态 */ }
    }
    return status;
  };

  A.canSpeakGerman = function () {
    return !!(status.ready && status.german);
  };

  A.rate = function () {
    var r = PP.state.get().profile.speechRate || 0.9;
    return Math.max(0.55, Math.min(1.25, r));
  };

  A.speak = function (text, opts) {
    opts = opts || {};
    var st = PP.state.get();
    if (st.profile.sound === false && !opts.force) {
      // 声音总开关关闭时不播放
      return false;
    }
    text = (text || '').trim();
    if (!text) return false;
    var rate = opts.rate ? Math.max(0.5, Math.min(1.4, opts.rate)) : A.rate();
    var b = bridge();
    if (b && b.speak) {
      try {
        b.speak(text, rate);
        setSpeaking(true, opts.el);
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
        u.onstart = function () { setSpeaking(true, opts.el); };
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
  };

  function setSpeaking(on, el) {
    document.querySelectorAll('.big-audio.speaking').forEach(function (n) { n.classList.remove('speaking'); });
    if (el && on) el.classList.add('speaking');
    if (!on) return;
    clearTimeout(setSpeaking._t);
    setSpeaking._t = setTimeout(function () {
      document.querySelectorAll('.big-audio.speaking').forEach(function (n) { n.classList.remove('speaking'); });
    }, 2600);
  }

  A.stop = function () {
    var b = bridge();
    if (b && b.stopSpeak) { try { b.stopSpeak(); } catch (e) {} }
    if (synth) synth.cancel();
    setSpeaking(false);
  };

  A.haptic = function (ms) {
    var st = PP.state.get();
    if (!st.profile.haptics) return;
    var b = bridge();
    if (b && b.vibrate) { try { b.vibrate(ms || 12); return; } catch (e) {} }
    if (navigator.vibrate) navigator.vibrate(ms || 12);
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
  };

  A.fail = function () {
    A.tone(240, 0.16, 'triangle', 0.045);
    setTimeout(function () { A.tone(190, 0.18, 'triangle', 0.04); }, 100);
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
