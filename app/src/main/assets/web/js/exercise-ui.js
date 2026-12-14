/* 题型渲染与交互（课程与复习共用） */
(function () {
  var PP = window.PP = window.PP || {};
  var U = PP.util, ui = PP.ui;
  var h = U.esc;

  var X = {};

  function pictureArt(item, size) {
    var s = size || 72;
    if (item && item.art) {
      return '<img src="art/words/' + h(item.art) + '.svg" alt="" style="width:' + s + 'px;height:' + s + 'px">';
    }
    var emoji = (item && item.emoji) || '🐼';
    return '<span class="emoji" aria-hidden="true" style="font-size:' + Math.round(s * 0.72) + 'px;line-height:1">' + h(emoji) + '</span>';
  }

  function seededShuffle(arr, seed) {
    var a = arr.slice();
    var s = 0;
    for (var k = 0; k < seed.length; k++) s = (s * 31 + seed.charCodeAt(k)) >>> 0;
    for (var i = a.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      var j = s % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  X.render = function (ex, ctx) {
    ctx = ctx || {};
    var answered = !!ctx.answered;
    var state = ctx.state || {};
    switch (ex.type) {
      case 'choice':
      case 'cloze':
        return '<div class="prompt">' + h(ex.prompt || '选择正确答案') + '</div>' +
          (ex.headline ? '<div class="question-de">' + h(ex.headline) + '</div><div class="faint">' + h(ex.headlineNote || '') + '</div>' : '') +
          (ex.sentenceDe ? '<div class="question-de">' + formatBlank(ex.sentenceDe) + '</div>' : '') +
          (ex.sentenceZh ? '<div class="faint">' + h(ex.sentenceZh) + '</div>' : '') +
          ((ex.headline || ex.sentenceDe) && ex.audioText ? '<button class="btn small secondary mt-8" data-play="' + h(ex.audioText) + '">' + ui.icon('speaker') + ' 听句子</button>' : '') +
          '<div class="options">' + ex.options.map(function (o, i) {
            var cls = 'option';
            if (ex.deOptions) cls += ' de';
            if (answered) {
              if (U.normalizeDe(String(o)) === U.normalizeDe(String(ex.answer))) cls += ' correct';
              else if (state.selected === o || state.userAnswer === o) cls += ' wrong';
              else cls += ' dim';
            }
            return '<button class="' + cls + '" data-option="' + h(o) + '" ' + (answered ? 'disabled' : '') + '>' +
              '<span class="key">' + String.fromCharCode(65 + i) + '</span><span>' + h(o) + '</span>' +
              (answered && U.normalizeDe(String(o)) === U.normalizeDe(String(ex.answer)) ? '<span style="margin-left:auto">' + ui.icon('check') + '</span>' : '') +
              '</button>';
          }).join('') + '</div>';

      case 'article':
        return '<div class="prompt">' + h(ex.prompt || '选择正确冠词') + '</div>' +
          '<div class="question-de center" style="margin-top:14px">' + h(ex.headline) + '</div>' +
          '<div class="faint center">' + h(ex.meaning || '') + '</div>' +
          '<div class="options" style="grid-template-columns:repeat(3,1fr);display:grid">' + ex.options.map(function (o) {
            var cls = 'option center';
            var style = 'justify-content:center;';
            if (answered) {
              if (o === ex.answer) cls += ' correct';
              else if (state.selected === o || state.userAnswer === o) cls += ' wrong';
              else cls += ' dim';
            }
            return '<button class="' + cls + '" style="' + style + '" data-option="' + h(o) + '" ' + (answered ? 'disabled' : '') + '>' +
              '<span class="de ' + U.articleClass(o) + '" style="font-size:20px;font-weight:700">' + h(o) + '</span></button>';
          }).join('') + '</div>';

      case 'listen':
        return '<div class="prompt center">' + h(ex.prompt || '听发音，选出正确答案') + '</div>' +
          '<div class="center"><button class="big-audio" data-play="' + h(ex.audio) + '" aria-label="播放德语发音">' + ui.icon('speaker') + '</button>' +
          '<div class="row" style="justify-content:center;gap:8px;margin-top:4px">' +
          '<button class="btn small secondary" data-play="' + h(ex.audio) + '" data-rate="0.65">🐢 慢速</button>' +
          '<button class="btn small secondary" data-play="' + h(ex.audio) + '">🔊 再听一次</button></div></div>' +
          '<div class="options">' + ex.options.map(function (o, i) {
            var cls = 'option' + (ex.deOptions || true ? ' de' : '');
            if (answered) {
              if (String(o) === String(ex.answer)) cls += ' correct';
              else if (state.selected === o || state.userAnswer === o) cls += ' wrong';
              else cls += ' dim';
            }
            return '<button class="' + cls + '" data-option="' + h(o) + '" ' + (answered ? 'disabled' : '') + '>' +
              '<span class="key">' + String.fromCharCode(65 + i) + '</span><span>' + h(o) + '</span></button>';
          }).join('') + '</div>';

      case 'picture':
        if (ex.mode === 'word2img') {
          return '<div class="prompt center">' + h(ex.prompt || '看词选图：选出与这个词对应的图片') + '</div>' +
            '<div class="question-de center" style="margin-top:6px">' + h(ex.headline || '') + '</div>' +
            '<div class="pic-grid">' + (ex.optionItems || []).map(function (it) {
              var cls = 'pic-option';
              if (answered) {
                if (String(it.id) === String(ex.answer)) cls += ' correct';
                else if (String(state.selected) === String(it.id) || String(state.userAnswer) === String(it.id)) cls += ' wrong';
                else cls += ' dim';
              }
              return '<button class="' + cls + '" data-option="' + h(it.id) + '" aria-label="图片选项" ' + (answered ? 'disabled' : '') + '>' +
                '<span class="pic-art">' + pictureArt(it, 66) + '</span>' +
                (answered ? '<span class="pic-label">' + h(it.label || it.de) + '</span>' : '') +
                '</button>';
            }).join('') + '</div>';
        }
        return '<div class="prompt center">' + h(ex.prompt || '看图选词：这张图是哪个德语词？') + '</div>' +
          '<div class="pic-question">' + pictureArt(ex.picture || {}, 128) + '</div>' +
          '<div class="options">' + ex.options.map(function (o, i) {
            var cls = 'option de';
            if (answered) {
              if (String(o) === String(ex.answer)) cls += ' correct';
              else if (String(state.selected) === o || String(state.userAnswer) === o) cls += ' wrong';
              else cls += ' dim';
            }
            return '<button class="' + cls + '" data-option="' + h(o) + '" ' + (answered ? 'disabled' : '') + '>' +
              '<span class="key">' + String.fromCharCode(65 + i) + '</span><span>' + h(o) + '</span>' +
              (answered && String(o) === String(ex.answer) ? '<span style="margin-left:auto">' + ui.icon('check') + '</span>' : '') +
              '</button>';
          }).join('') + '</div>';

      case 'spell':
      case 'translate':
        return '<div class="prompt">' + h(ex.prompt || (ex.type === 'spell' ? '写出德语单词' : '翻译成德语')) + '</div>' +
          (ex.meaning ? '<div class="question-de center">' + h(ex.meaning) + '</div>' : '') +
          (ex.hint ? '<div class="faint center">' + h(ex.hint) + '</div>' : '') +
          (ex.showSpeak && answered ? '' : '') +
          '<input class="answer-input mt-12" data-input type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="输入德语…" value="' + h(answered ? (ctx.userAnswer || '') : (state.input || '')) + '" ' + (answered ? 'disabled' : '') + ' aria-label="答案输入框">' +
          (answered ? '' :
            '<div class="umlaut-bar">' + ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(function (c) { return '<button type="button" data-uml="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
            '<div class="btn-row mt-12"><button class="btn secondary small" data-hint>提示首字母</button><button class="btn secondary small" data-reveal>不会，看答案</button></div>' +
            '<button class="btn block mt-12" data-submit>检查</button>');

      case 'order': {
        var placed = state.placed || [];
        var used = {};
        placed.forEach(function (p) { used[p] = true; });
        var bank = ex.words || [];
        // 打乱词块（保持标点跟随，简单打乱即可）
        var scrambled = ex.scrambled || (ex.scrambled = seededShuffle(bank.map(function (w, i) { return w; }), ex.id));
        // 解决重复词块：用索引跟踪
        var placedIdx = state.placedIdx || [];
        var usedIdx = {};
        placedIdx.forEach(function (i) { usedIdx[i] = true; });
        return '<div class="prompt">' + h(ex.prompt || '把词排成一句话') + '</div>' +
          '<div class="word-builder mt-12" data-builder>' + (placedIdx.length ? placedIdx.map(function (i) {
            return '<button class="placed" data-unplace="' + i + '">' + h(scrambled[i]) + '</button>';
          }).join('') : '<span class="faint" style="padding:8px">点击下面的词块，按顺序排列</span>') + '</div>' +
          '<div class="word-bank" data-bank>' + scrambled.map(function (w, i) {
            return '<button data-place="' + i + '" class="' + (usedIdx[i] ? 'used' : '') + '">' + h(w) + '</button>';
          }).join('') + '</div>' +
          (answered ? '' : '<button class="btn block mt-16" data-submit>检查</button>');
      }

      case 'match': {
        var pairs = ex.pairs || [];
        var right = seededShuffle(pairs.map(function (p, i) { return { zh: p[1], i: i }; }), ex.id + 'r');
        return '<div class="prompt">' + h(ex.prompt || '把德语和中文意思配对') + '</div>' +
          '<div class="row mt-12" style="align-items:flex-start;gap:10px">' +
          '<div class="col grow">' + pairs.map(function (p, i) { return '<button class="option de" data-left="' + i + '" style="min-height:46px;padding:10px 12px">' + h(p[0]) + '</button>'; }).join('') + '</div>' +
          '<div class="col grow">' + right.map(function (r) { return '<button class="option" data-right="' + r.i + '" style="min-height:46px;padding:10px 12px">' + h(r.zh) + '</button>'; }).join('') + '</div>' +
          '</div>';
      }

      case 'speak':
        return '<div class="prompt">' + h(ex.prompt || '开口说德语') + '</div>' +
          (ex.de ? '<div class="de-block">' + h(ex.de) + '</div><div class="center"><button class="btn small secondary" data-play="' + h(ex.de) + '">' + ui.icon('speaker') + ' 听示范</button></div>' : '') +
          (ex.zh ? '<div class="faint center mt-8">' + h(ex.zh) + '</div>' : '') +
          (ex.tips ? '<div class="tip mt-12"><span class="ic">🐼</span><span>' + h(ex.tips) + '</span></div>' : '') +
          (ex.info ? '<div class="muted mt-12" style="font-size:13px">' + h(ex.info) + '</div>' : '') +
          '<div class="tip mt-12"><span class="ic">ℹ️</span><span>练习页不做自动发音评分，也不会自动录音。请大声说出来对照示范；想听自己的发音，可到“发音教室”按需开启本地录音回放。</span></div>' +
          (answered ? '' : '<button class="btn block mt-16" data-submit>我说完了</button>');

      default:
        return '<div class="card"><p class="muted">未知题型：' + h(ex.type) + '</p></div>';
    }
  };

  function formatBlank(s) {
    return h(s).replace(/___/g, '<span class="blank">?</span>');
  }

  X.mount = function (container, ex, opts) {
    opts = opts || {};
    var state = opts.state || {};
    var answered = !!opts.answered;
    var root = container.querySelector('[data-ex]') || container;

    function play(text, rate) {
      PP.audio.speak(text, { rate: rate, el: root.querySelector('.big-audio') });
    }

    if (answered) return;

    root.querySelectorAll('[data-option]').forEach(function (b) {
      b.addEventListener('click', function () {
        opts.onSelect(b.getAttribute('data-option'));
      });
    });

    var input = root.querySelector('[data-input]');
    if (input) {
      input.addEventListener('input', function () { state.input = input.value; });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doSubmit(); } });
      root.querySelectorAll('[data-uml]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = b.getAttribute('data-uml');
          var start = input.selectionStart || input.value.length;
          var end = input.selectionEnd || input.value.length;
          input.value = input.value.slice(0, start) + c + input.value.slice(end);
          var pos = start + c.length;
          input.focus();
          try { input.setSelectionRange(pos, pos); } catch (e) {}
          state.input = input.value;
        });
      });
      var hintBtn = root.querySelector('[data-hint]');
      if (hintBtn) hintBtn.addEventListener('click', function () {
        var ans = ex.accepted && ex.accepted[0] ? ex.accepted[0] : ex.answer;
        state.hints = (state.hints || 0) + 1;
        input.value = ans.slice(0, Math.min(ans.length, 1 + (state.hints - 1) * 2));
        state.input = input.value;
        input.focus();
        PP.ui.toast('已填入开头，再想想剩下的');
      });
      var revealBtn = root.querySelector('[data-reveal]');
      if (revealBtn) revealBtn.addEventListener('click', function () {
        state.revealed = true;
        var ans = ex.accepted && ex.accepted[0] ? ex.accepted[0] : ex.answer;
        state.input = ans;
        input.value = ans;
        doSubmit();
      });
      var submitBtn = root.querySelector('[data-submit]');
      if (submitBtn) submitBtn.addEventListener('click', doSubmit);
    }

    function doSubmit() {
      var val = input.value;
      state.input = val;
      opts.onSubmit(val, { hints: state.hints || 0, revealed: !!state.revealed });
    }

    var builder = root.querySelector('[data-builder]');
    if (builder) {
      var placedIdx = state.placedIdx || (state.placedIdx = []);
      var scrambled = ex.scrambled || [];
      function repaint() {
        builder.innerHTML = placedIdx.length ? placedIdx.map(function (i) {
          return '<button class="placed" data-unplace="' + i + '">' + h(scrambled[i]) + '</button>';
        }).join('') : '<span class="faint" style="padding:8px">点击下面的词块，按顺序排列</span>';
        root.querySelectorAll('[data-place]').forEach(function (b) {
          b.classList.toggle('used', placedIdx.indexOf(Number(b.getAttribute('data-place'))) >= 0);
        });
        builder.querySelectorAll('[data-unplace]').forEach(function (b) {
          b.addEventListener('click', function () {
            var idx = Number(b.getAttribute('data-unplace'));
            placedIdx.splice(placedIdx.indexOf(idx), 1);
            repaint();
          });
        });
      }
      root.querySelectorAll('[data-place]').forEach(function (b) {
        b.addEventListener('click', function () {
          var i = Number(b.getAttribute('data-place'));
          if (placedIdx.indexOf(i) >= 0) return;
          placedIdx.push(i);
          repaint();
        });
      });
      repaint();
      var sub = root.querySelector('[data-submit]');
      sub.addEventListener('click', function () {
        if (!placedIdx.length) { PP.ui.toast('先点击词块组成句子'); return; }
        var sentence = placedIdx.map(function (i) { return scrambled[i]; }).join(' ');
        // 标点前不加空格
        sentence = sentence.replace(/\s+([,.!?;:])/g, '$1');
        opts.onSubmit(sentence, {});
      });
    }

    if (ex.type === 'match') {
      var leftSel = null, rightSel = null, mistakes = 0, donePairs = 0;
      var leftBtns = root.querySelectorAll('[data-left]');
      var rightBtns = root.querySelectorAll('[data-right]');
      function update() {
        if (leftSel === null || rightSel === null) return;
        if (leftSel === rightSel) {
          leftBtns.forEach(function (b) { if (Number(b.getAttribute('data-left')) === leftSel) { b.classList.add('correct'); b.disabled = true; } });
          rightBtns.forEach(function (b) { if (Number(b.getAttribute('data-right')) === rightSel) { b.classList.add('correct'); b.disabled = true; } });
          donePairs += 1;
          if (donePairs === leftBtns.length) {
            opts.onSubmit('matched', { hints: mistakes });
          }
        } else {
          mistakes += 1;
          PP.audio.fail();
          leftBtns.forEach(function (b) { if (Number(b.getAttribute('data-left')) === leftSel) { b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); }, 500); } });
          rightBtns.forEach(function (b) { if (Number(b.getAttribute('data-right')) === rightSel) { b.classList.add('wrong'); setTimeout(function () { b.classList.remove('wrong'); }, 500); } });
        }
        leftSel = null; rightSel = null;
        leftBtns.forEach(function (b) { b.classList.remove('correct'); if (!b.disabled) b.style.outline = ''; });
        rightBtns.forEach(function (b) { if (!b.disabled) b.style.outline = ''; });
      }
      leftBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          leftBtns.forEach(function (x) { x.style.outline = ''; });
          b.style.outline = '2.5px solid var(--bamboo)';
          leftSel = Number(b.getAttribute('data-left'));
          update();
        });
      });
      rightBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          rightBtns.forEach(function (x) { x.style.outline = ''; });
          b.style.outline = '2.5px solid var(--bamboo)';
          rightSel = Number(b.getAttribute('data-right'));
          update();
        });
      });
    }
  };

  PP.exUI = X;
})();
