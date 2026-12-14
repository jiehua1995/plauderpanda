/* 写作辅助：基于可解释规则的输入检查（不自动评分、不给分、不替代教师） */
(function () {
  var PP = window.PP = window.PP || {};
  var C = window.PP_CONTENT;

  var W = {};
  var cacheKey = null;
  var dict = null;

  function buildDict() {
    var lex = (C && C.lexicon) || {};
    var key = Object.keys(lex).length;
    if (cacheKey === key && dict) return dict;
    var nouns = {};
    var nonNouns = {};
    Object.keys(lex).forEach(function (id) {
      var w = lex[id];
      if (!w || !w.de) return;
      var low = String(w.de).toLowerCase();
      if (/\s/.test(low)) return;
      if (w.pos === 'noun') {
        if (!nouns[low]) nouns[low] = w;
      } else {
        nonNouns[low] = true;
      }
    });
    dict = { nouns: nouns, nonNouns: nonNouns };
    cacheKey = key;
    return dict;
  }

  function countWords(text) {
    var t = String(text || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }

  var GREETING_RE = /^(sehr geehrte[rn]?|liebe[rn]?|hallo|guten (morgen|tag|abend)|hi\b)/im;
  var CLOSING_RE = /(mit freundlichen grüßen|viele grüße|liebe grüße|herzliche grüße|beste grüße|bis bald|tschüss)/i;

  /* 返回 { words, empty, issues:[{code,message}] }；issues 只给提示，不判定对错 */
  W.check = function (text, opts) {
    opts = opts || {};
    var raw = String(text === undefined || text === null ? '' : text);
    var trimmed = raw.trim();
    var words = countWords(raw);
    var issues = [];
    var seen = {};
    function add(code, message) {
      if (seen[code + '|' + message]) return;
      seen[code + '|' + message] = true;
      issues.push({ code: code, message: message });
    }
    if (!trimmed) return { words: 0, empty: true, issues: [] };

    var d = buildDict();

    if (opts.minWords && words < opts.minWords) {
      add('short', '当前 ' + words + ' 词，题目建议至少 ' + opts.minWords + ' 词，可以再补充 1–2 句细节。');
    }

    if (/\s{2,}/.test(trimmed)) add('spacing', '单词之间保留一个空格即可，检查是否多打了空格。');
    if (/[ \t]+[,.!?;:]/.test(trimmed)) add('punct-space', '标点符号前面不要留空格（例如 “Hallo ,” 应写成 “Hallo,”）。');
    if (/[A-Za-zÄÖÜäöüß0-9]$/.test(trimmed)) add('final-punct', '句末通常需要标点：用 . / ? / ! 结束句子。');

    var nounFixes = [];
    var articleFixes = [];
    var artRe = /\b(ein|eine|einen|einem|einer|kein|keine|keinen|keinem|keiner|mein|meine|meinen|meinem|meiner|dein|deine|deinen|deinem|deiner)\s+([A-Za-zÄÖÜäöüß-]+)/g;
    var m;
    while ((m = artRe.exec(trimmed)) !== null) {
      var art = m[1];
      var token = m[2];
      var lowTok = token.toLowerCase();
      var noun = d.nouns[lowTok];
      if (!noun) continue;
      if (d.nonNouns[lowTok]) continue;
      if (token !== noun.de && token.charAt(0) === token.charAt(0).toLowerCase()) {
        if (nounFixes.indexOf(token + '→' + noun.de) < 0) nounFixes.push(token + '→' + noun.de);
      }
      var artLow = art.toLowerCase();
      var g = noun.g;
      var wrong = false;
      if ((artLow === 'ein' || artLow === 'kein' || artLow === 'mein' || artLow === 'dein') && g === 'die') wrong = true;
      if ((artLow === 'eine' || artLow === 'keine' || artLow === 'meine' || artLow === 'deine') && (g === 'der' || g === 'das')) wrong = true;
      if ((artLow === 'einen' || artLow === 'keinen' || artLow === 'meinen' || artLow === 'deinen') && g !== 'der') wrong = true;
      if ((artLow === 'einem' || artLow === 'keinem' || artLow === 'meinem' || artLow === 'deinem') && g === 'die') wrong = true;
      if ((artLow === 'einer' || artLow === 'keiner' || artLow === 'meiner' || artLow === 'deiner') && g !== 'die') wrong = true;
      if (wrong) {
        var fix = art + ' ' + token + '（' + noun.g + ' ' + noun.de + '）';
        if (articleFixes.indexOf(fix) < 0) articleFixes.push(fix);
      }
    }
    if (nounFixes.length) {
      add('noun-capital', '德语名词首字母要大写：' + nounFixes.slice(0, 3).join('、') + '。');
    }
    if (articleFixes.length) {
      add('article', '检查冠词与名词的性/格是否匹配：' + articleFixes.slice(0, 3).join('；') + '。');
    }

    if (opts.letter) {
      if (!GREETING_RE.test(trimmed)) add('greeting', '书信/消息通常需要开头称呼，例如 Hallo Felix, / Sehr geehrte Damen und Herren, / Guten Morgen Frau Weber,。');
      if (!CLOSING_RE.test(trimmed)) add('closing', '结尾通常需要问候与署名，例如 Viele Grüße, Bao / Mit freundlichen Grüßen, Bao Wang。');
    }

    return { words: words, empty: false, issues: issues };
  };

  W.summaryText = function (res) {
    if (!res || res.empty) return '输入德语后，这里会出现拼写、冠词、名词大写与格式提示（仅规则提示，不是自动评分）。';
    if (!res.issues.length) return '规则检查没有发现问题（仍需对照量规自评，不代表自动评分通过）。';
    return '规则检查发现 ' + res.issues.length + ' 条可改进的地方：';
  };

  PP.writing = W;
})();
