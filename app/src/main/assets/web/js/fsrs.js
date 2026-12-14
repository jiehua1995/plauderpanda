/* FSRS-5 调度器（JavaScript 移植）
 *
 * 来源：open-spaced-repetition/py-fsrs 5.1.0（MIT License）
 *       https://github.com/open-spaced-repetition/py-fsrs
 * 本文件逐行移植其 Scheduler 与 Card 行为，默认参数与官方 5.1.0 一致。
 * 版本号固定写入学习记录，便于未来迁移与日志重放。
 */
(function () {
  var PP = window.PP = window.PP || {};

  var FSRS = {};

  FSRS.ALGORITHM_VERSION = 'fsrs-5.1.0-js';
  FSRS.PARAM_VERSION = 'py-fsrs-5.1.0';

  FSRS.DEFAULT_PARAMETERS = [
    0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046,
    1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315,
    2.9898, 0.51655, 0.6621
  ];

  FSRS.DECAY = -0.5;
  FSRS.FACTOR = Math.pow(0.9, 1 / FSRS.DECAY) - 1;

  FSRS.State = { Learning: 1, Review: 2, Relearning: 3 };
  FSRS.Rating = { Again: 1, Hard: 2, Good: 3, Easy: 4 };

  FSRS.FUZZ_RANGES = [
    { start: 2.5, end: 7.0, factor: 0.15 },
    { start: 7.0, end: 20.0, factor: 0.10 },
    { start: 20.0, end: Infinity, factor: 0.05 }
  ];

  var config = {
    parameters: FSRS.DEFAULT_PARAMETERS.slice(),
    desiredRetention: 0.90,
    learningSteps: [1, 10],       // 分钟
    relearningSteps: [10],        // 分钟
    maximumInterval: 36500,
    enableFuzzing: false          // 默认关闭：便于测试与跨设备一致性
  };

  FSRS.setConfig = function (patch) {
    if (!patch) return;
    if (patch.desiredRetention) config.desiredRetention = Math.min(0.98, Math.max(0.7, patch.desiredRetention));
    if (patch.learningSteps) config.learningSteps = patch.learningSteps.slice();
    if (patch.relearningSteps) config.relearningSteps = patch.relearningSteps.slice();
    if (typeof patch.enableFuzzing === 'boolean') config.enableFuzzing = patch.enableFuzzing;
    if (patch.maximumInterval) config.maximumInterval = patch.maximumInterval;
  };

  FSRS.getConfig = function () {
    return {
      parameters: config.parameters.slice(),
      desiredRetention: config.desiredRetention,
      learningSteps: config.learningSteps.slice(),
      relearningSteps: config.relearningSteps.slice(),
      maximumInterval: config.maximumInterval,
      enableFuzzing: config.enableFuzzing
    };
  };

  function daysBetween(fromMs, toMs) {
    if (fromMs === null || fromMs === undefined) return null;
    return Math.floor((toMs - fromMs) / 86400000);
  }

  FSRS.retrievability = function (card, nowMs) {
    if (!card.lastReview || !card.stability) return 0;
    var elapsed = Math.max(0, daysBetween(card.lastReview, nowMs === undefined ? Date.now() : nowMs));
    return Math.pow(1 + FSRS.FACTOR * elapsed / card.stability, FSRS.DECAY);
  };

  function initialStability(rating) {
    return Math.max(config.parameters[rating - 1], 0.1);
  }

  function initialDifficulty(rating) {
    var d = config.parameters[4] - Math.exp(config.parameters[5] * (rating - 1)) + 1;
    return Math.min(Math.max(d, 1.0), 10.0);
  }

  function nextInterval(stability) {
    var ivl = (stability / FSRS.FACTOR) *
      (Math.pow(config.desiredRetention, 1 / FSRS.DECAY) - 1);
    ivl = Math.round(ivl);
    ivl = Math.max(ivl, 1);
    ivl = Math.min(ivl, config.maximumInterval);
    return ivl;
  }

  function shortTermStability(stability, rating) {
    return stability * Math.exp(config.parameters[17] * (rating - 3 + config.parameters[18]));
  }

  function nextDifficulty(difficulty, rating) {
    var p = config.parameters;
    function linearDamping(delta, d) { return (10.0 - d) * delta / 9.0; }
    function meanReversion(a, b) { return p[7] * a + (1 - p[7]) * b; }
    var arg1 = initialDifficulty(FSRS.Rating.Easy);
    var delta = -(p[6] * (rating - 3));
    var arg2 = difficulty + linearDamping(delta, difficulty);
    var nd = meanReversion(arg1, arg2);
    return Math.min(Math.max(nd, 1.0), 10.0);
  }

  function nextForgetStability(difficulty, stability, retrievability) {
    var p = config.parameters;
    var longTerm = p[11] * Math.pow(difficulty, -p[12]) *
      (Math.pow(stability + 1, p[13]) - 1) *
      Math.exp((1 - retrievability) * p[14]);
    var shortTerm = stability / Math.exp(p[17] * p[18]);
    return Math.min(longTerm, shortTerm);
  }

  function nextRecallStability(difficulty, stability, retrievability, rating) {
    var p = config.parameters;
    var hardPenalty = rating === FSRS.Rating.Hard ? p[15] : 1;
    var easyBonus = rating === FSRS.Rating.Easy ? p[16] : 1;
    return stability * (1 + Math.exp(p[8]) * (11 - difficulty) *
      Math.pow(stability, -p[9]) *
      (Math.exp((1 - retrievability) * p[10]) - 1) *
      hardPenalty * easyBonus);
  }

  function nextStability(difficulty, stability, retrievability, rating) {
    if (rating === FSRS.Rating.Again) {
      return nextForgetStability(difficulty, stability, retrievability);
    }
    return nextRecallStability(difficulty, stability, retrievability, rating);
  }

  function fuzz(intervalMs) {
    var days = Math.floor(intervalMs / 86400000);
    if (days < 2.5) return intervalMs;
    var delta = 1.0;
    for (var i = 0; i < FSRS.FUZZ_RANGES.length; i++) {
      var r = FSRS.FUZZ_RANGES[i];
      if (days >= r.start && days < r.end) { delta = r.factor * days; break; }
    }
    var minIvl = Math.max(2, Math.round(days - delta));
    var maxIvl = Math.min(Math.round(days + delta), config.maximumInterval);
    var fuzzed = Math.floor(Math.random() * (maxIvl - minIvl + 1)) + minIvl;
    return fuzzed * 86400000;
  }

  FSRS.newCard = function (init) {
    init = init || {};
    var now = init.now || Date.now();
    return {
      state: FSRS.State.Learning,
      step: 0,
      stability: null,
      difficulty: null,
      due: now,
      lastReview: null,
      algorithmVersion: FSRS.ALGORITHM_VERSION,
      paramsVersion: FSRS.PARAM_VERSION
    };
  };

  /**
   * 按 FSRS 更新卡片。
   * @param {object} card 卡片（不会被修改）
   * @param {number} rating 1..4
   * @param {number} nowMs 复习时间（UTC 毫秒）
   * @param {object} opts {fuzzing:boolean}
   */
  FSRS.schedule = function (card, rating, nowMs, opts) {
    opts = opts || {};
    var now = nowMs === undefined || nowMs === null ? Date.now() : nowMs;
    var c = {
      state: card.state, step: card.step, stability: card.stability,
      difficulty: card.difficulty, due: card.due, lastReview: card.lastReview,
      algorithmVersion: card.algorithmVersion, paramsVersion: card.paramsVersion
    };
    if (c.state === undefined || c.state === null) c.state = FSRS.State.Learning;
    if (c.state === FSRS.State.Learning && (c.step === undefined || c.step === null)) c.step = 0;

    var days = daysBetween(c.lastReview, now);
    var intervalMs;

    function updateMemory() {
      if (c.stability === null || c.stability === undefined) {
        c.stability = initialStability(rating);
        c.difficulty = initialDifficulty(rating);
      } else if (days !== null && days < 1) {
        c.stability = shortTermStability(c.stability, rating);
        c.difficulty = nextDifficulty(c.difficulty, rating);
      } else {
        c.stability = nextStability(c.difficulty, c.stability, FSRS.retrievability(c, now), rating);
        c.difficulty = nextDifficulty(c.difficulty, rating);
      }
    }

    if (c.state === FSRS.State.Learning) {
      updateMemory();

      if (config.learningSteps.length === 0 || c.step > config.learningSteps.length) {
        c.state = FSRS.State.Review;
        c.step = null;
        intervalMs = nextInterval(c.stability) * 86400000;
      } else {
        if (rating === FSRS.Rating.Again) {
          c.step = 0;
          intervalMs = config.learningSteps[0] * 60000;
        } else if (rating === FSRS.Rating.Hard) {
          if (c.step === 0 && config.learningSteps.length === 1) {
            intervalMs = config.learningSteps[0] * 1.5 * 60000;
          } else if (c.step === 0 && config.learningSteps.length >= 2) {
            intervalMs = (config.learningSteps[0] + config.learningSteps[1]) / 2 * 60000;
          } else {
            intervalMs = config.learningSteps[c.step] * 60000;
          }
        } else if (rating === FSRS.Rating.Good) {
          if (c.step + 1 === config.learningSteps.length) {
            c.state = FSRS.State.Review;
            c.step = null;
            intervalMs = nextInterval(c.stability) * 86400000;
          } else {
            c.step += 1;
            intervalMs = config.learningSteps[c.step] * 60000;
          }
        } else {
          c.state = FSRS.State.Review;
          c.step = null;
          intervalMs = nextInterval(c.stability) * 86400000;
        }
      }
    } else if (c.state === FSRS.State.Review) {
      updateMemory();
      if (rating === FSRS.Rating.Again) {
        if (config.relearningSteps.length === 0) {
          intervalMs = nextInterval(c.stability) * 86400000;
        } else {
          c.state = FSRS.State.Relearning;
          c.step = 0;
          intervalMs = config.relearningSteps[0] * 60000;
        }
      } else {
        intervalMs = nextInterval(c.stability) * 86400000;
      }
    } else { // Relearning
      updateMemory();
      if (config.relearningSteps.length === 0 || c.step > config.relearningSteps.length) {
        c.state = FSRS.State.Review;
        c.step = null;
        intervalMs = nextInterval(c.stability) * 86400000;
      } else {
        if (rating === FSRS.Rating.Again) {
          c.step = 0;
          intervalMs = config.relearningSteps[0] * 60000;
        } else if (rating === FSRS.Rating.Hard) {
          if (c.step === 0 && config.relearningSteps.length === 1) {
            intervalMs = config.relearningSteps[0] * 1.5 * 60000;
          } else if (c.step === 0 && config.relearningSteps.length >= 2) {
            intervalMs = (config.relearningSteps[0] + config.relearningSteps[1]) / 2 * 60000;
          } else {
            intervalMs = config.relearningSteps[c.step] * 60000;
          }
        } else if (rating === FSRS.Rating.Good) {
          if (c.step + 1 === config.relearningSteps.length) {
            c.state = FSRS.State.Review;
            c.step = null;
            intervalMs = nextInterval(c.stability) * 86400000;
          } else {
            c.step += 1;
            intervalMs = config.relearningSteps[c.step] * 60000;
          }
        } else {
          c.state = FSRS.State.Review;
          c.step = null;
          intervalMs = nextInterval(c.stability) * 86400000;
        }
      }
    }

    if (config.enableFuzzing && c.state === FSRS.State.Review) {
      intervalMs = fuzz(intervalMs);
    }

    c.due = now + intervalMs;
    c.lastReview = now;
    c.algorithmVersion = FSRS.ALGORITHM_VERSION;
    c.paramsVersion = FSRS.PARAM_VERSION;
    return c;
  };

  /* 预测四个按钮的间隔，用于 UI 展示 */
  FSRS.preview = function (card, nowMs) {
    var now = nowMs || Date.now();
    var out = {};
    [1, 2, 3, 4].forEach(function (r) {
      var c = FSRS.schedule(card, r, now, { fuzzing: false });
      out[r] = { due: c.due, minutes: Math.round((c.due - now) / 60000) };
    });
    return out;
  };

  /* 便捷：根据练习表现给出建议评分 */
  FSRS.suggestRating = function (result) {
    // result: {correct, hints, elapsedMs, revealed, fast}
    if (!result.correct) return FSRS.Rating.Again;
    if (result.revealed) return FSRS.Rating.Again;
    if (result.hints > 0) return FSRS.Rating.Hard;
    if (result.elapsedMs !== undefined && result.elapsedMs < 3500 && result.fast !== false) {
      return FSRS.Rating.Easy;
    }
    return FSRS.Rating.Good;
  };

  PP.FSRS = FSRS;
})();
