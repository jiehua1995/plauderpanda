/* 页面：学习统计（12 周热力图、到期预测、技能方向掌握度、薄弱点概览） */
(function () {
  var PP = window.PP;
  var U = PP.util, ui = PP.ui, A = PP.analytics, S = PP.scheduler;
  var h = U.esc;

  function fmtDuration(sec) {
    var min = Math.round((sec || 0) / 60);
    if (min < 60) return min + ' 分钟';
    var hh = Math.floor(min / 60), mm = min % 60;
    return hh + ' 小时' + (mm ? ' ' + mm + ' 分钟' : '');
  }

  function heatLabel(d) {
    var time = d.seconds >= 60 ? Math.round(d.seconds / 60) + ' 分钟' : (d.seconds ? d.seconds + ' 秒' : '未学习');
    return d.key + '：' + time + (d.answers ? '，' + d.answers + ' 次作答' : '');
  }

  PP.registerPage('stats', {
    nav: 'me',
    render: function () {
      var st = PP.state.get();
      var now = Date.now();
      var ov = A.overview(st, now);
      var heat = A.heatmap(st, now);
      var fc = A.forecast(st, now, 7);
      var skills = A.skillStats(st);
      var mis = PP.state.mistakeSummary();
      var studiedDays = Object.keys(st.stats.days || {}).filter(function (k) {
        var d = st.stats.days[k];
        return d && ((d.seconds || 0) > 0 || (d.answers || 0) > 0);
      }).length;
      var earned = Object.keys(st.game.achievements || {}).length;
      var wr = A.weeklyReport(st, now);

      var header = ui.topbar({ title: '学习统计', sub: '过去 12 周 · 到期预测 · 技能方向', back: true });

      var summary = '<div class="card">' +
        '<div class="stat-grid">' +
          '<div class="stat-box"><b data-stat-streak>' + ov.streak.count + '</b><span>当前连续天数</span></div>' +
          '<div class="stat-box"><b>' + ov.streak.best + '</b><span>最长连续天数</span></div>' +
          '<div class="stat-box"><b>' + h(fmtDuration(ov.seconds)) + '</b><span>累计学习时长</span></div>' +
          '<div class="stat-box"><b>' + ov.answers + '</b><span>累计作答</span></div>' +
          '<div class="stat-box"><b>' + (ov.accuracy === null ? '—' : ov.accuracy + '%') + '</b><span>首答正确率</span></div>' +
          '<div class="stat-box"><b>' + S.knownWords() + '</b><span>掌握词义</span></div>' +
        '</div>' +
        '<div class="row wrap mt-12" style="gap:6px">' +
          '<span class="chip green">' + studiedDays + ' 天有学习记录</span>' +
          '<span class="chip">' + ov.totalCards + ' 张复习卡</span>' +
          '<span class="chip blue">' + ov.reviewCards + ' 张已进入复习</span>' +
          '<span class="chip orange">' + earned + ' 个成就</span>' +
        '</div>' +
      '</div>';

      var heatCells = '';
      heat.weeks.forEach(function (col) {
        col.forEach(function (d) {
          if (d.future) {
            heatCells += '<span class="heat-cell future" aria-hidden="true"></span>';
          } else {
            var label = heatLabel(d);
            heatCells += '<span class="heat-cell lv' + d.level + '" data-heat="' + h(d.key) + '" title="' + h(label) + '" aria-label="' + h(label) + '"></span>';
          }
        });
      });
      var weekdayLabels = ['一', '', '三', '', '五', '', '日'].map(function (t) {
        return '<span>' + t + '</span>';
      }).join('');
      var legend = [0, 1, 2, 3, 4].map(function (lv) {
        return '<span class="heat-cell lv' + lv + '"></span>';
      }).join('');
      var heatCard = '<div class="section-head"><h2>学习热力图</h2><span class="faint">' + heat.totalActive + ' 天活跃</span></div>' +
        '<div class="card">' +
          '<div class="heat-wrap">' +
            '<div class="heat-days" aria-hidden="true">' + weekdayLabels + '</div>' +
            '<div class="heat-grid" data-heatmap>' + heatCells + '</div>' +
          '</div>' +
          '<div class="row heat-legend mt-12">' +
            '<span class="faint">少</span>' + legend + '<span class="faint">多</span>' +
          '</div>' +
          '<p class="faint mt-8">颜色按每天学习时长分档：有学习、5 分钟、15 分钟、30 分钟以上。只统计本机真实学习记录，不做断签惩罚。</p>' +
        '</div>';

      var maxFc = Math.max(1, Math.max.apply(null, fc.map(function (d) { return d.count; })));
      var fcBars = fc.map(function (d, i) {
        var px = d.count ? Math.max(6, Math.round(d.count / maxFc * 86)) : 2;
        return '<div class="fc-col' + (i === 0 ? ' today' : '') + '" data-fc-day="' + i + '">' +
          '<span class="fc-val">' + d.count + '</span>' +
          '<div class="fc-track"><i style="height:' + px + 'px"></i></div>' +
          '<span class="fc-day">' + h(d.label) + '</span>' +
          '<span class="fc-date">' + h(d.date) + '</span>' +
        '</div>';
      }).join('');
      var forecastCard = '<div class="section-head"><h2>未来 7 天到期预测</h2><span class="faint">FSRS 调度</span></div>' +
        '<div class="card">' +
          '<div class="fc-chart" data-forecast>' + fcBars + '</div>' +
          '<p class="faint mt-8">今天包含已到期与逾期卡片；数字来自当前复习卡的 FSRS 到期时间，新学词尚未计入。' +
            (ov.dueNow > 0 ? '目前有 ' + ov.dueNow + ' 张到期卡待复习。' : '目前没有到期卡片。') + '</p>' +
          '<div class="row wrap mt-8">' +
            '<a class="btn small' + (ov.dueNow > 0 ? '' : ' secondary') + '" href="#/review">' + (ov.dueNow > 0 ? '去复习 ' + ov.dueNow + ' 张' : '进入复习') + '</a>' +
            '<a class="btn small secondary" href="#/learn">继续学习</a>' +
          '</div>' +
        '</div>';

      var weeklyCard = '<div class="section-head"><h2>本周学习周报</h2><span class="faint">最近 7 天</span></div>' +
        '<div class="card" data-weekly-report>' +
          '<div class="stat-grid">' +
            '<div class="stat-box"><b>' + wr.activeDays + ' / ' + wr.days + '</b><span>活跃天数</span></div>' +
            '<div class="stat-box"><b>' + h(fmtDuration(wr.seconds)) + '</b><span>本周学习时长</span></div>' +
            '<div class="stat-box"><b>' + wr.answers + '</b><span>本周作答</span></div>' +
            '<div class="stat-box"><b>' + (wr.accuracy === null ? '—' : wr.accuracy + '%') + '</b><span>本周首答正确率</span></div>' +
            '<div class="stat-box"><b>' + wr.newCards + '</b><span>本周新学卡片</span></div>' +
            '<div class="stat-box"><b>' + wr.xp + '</b><span>本周获得 XP</span></div>' +
          '</div>' +
          '<p class="faint mt-8">与上周相比：' + (wr.deltaMinutes === null ? '—' : (wr.deltaMinutes >= 0 ? '+' : '') + wr.deltaMinutes + ' 分钟') +
            '。周报只统计本机学习记录，用来观察节奏，不做排名或惩罚。</p>' +
        '</div>';

      var examDate = st.profile.examDate || '';
      var examPlanHtml = '';
      if (examDate) {
        var exDay = new Date(examDate + 'T00:00:00');
        var daysLeft = Math.ceil((exDay.getTime() - new Date(now).setHours(0, 0, 0, 0)) / 86400000);
        var dueNow = ov.dueNow;
        examPlanHtml = daysLeft >= 0
          ? '<div class="row wrap mt-8" style="gap:6px"><span class="chip green" data-exam-days>' + daysLeft + ' 天后考试</span>' +
            '<span class="chip orange">当前到期 ' + dueNow + ' 张</span>' +
            '<span class="chip blue">建议每天：到期复习 + 1 节新课</span></div>' +
            '<p class="faint mt-8">考前 7 天建议每天完成到期复习并做一套模拟卷；本计划只保存在本机，不联网、不上传。</p>'
          : '<div class="row wrap mt-8" style="gap:6px"><span class="chip">考试日期 ' + h(examDate) + ' 已过去</span></div>';
      } else {
        examPlanHtml = '<p class="faint mt-8">设置一个目标考试日期，这里会显示倒计时与每日建议；留空则不设置计划。</p>';
      }
      var examPlanCard = '<div class="section-head"><h2>考试日期计划</h2><span class="faint">仅存本机</span></div>' +
        '<div class="card" data-exam-plan>' +
          '<div class="row wrap" style="gap:8px;align-items:center">' +
            '<label class="faint" for="exam-date-input">目标考试日期</label>' +
            '<input id="exam-date-input" class="answer-input" type="date" data-exam-date value="' + h(examDate) + '" aria-label="目标考试日期" style="max-width:190px">' +
            (examDate ? '<button class="btn small secondary" data-exam-clear>清除计划</button>' : '') +
          '</div>' +
          examPlanHtml +
          '<div class="row wrap mt-8"><a class="btn small' + (ov.dueNow > 0 ? '' : ' secondary') + '" href="#/review">去复习</a><a class="btn small secondary" href="#/exam">做模拟卷</a></div>' +
        '</div>';

      var skillRows = skills.map(function (s) {
        var info = S.DIRS[s.dir] || { label: s.dir, icon: '•' };
        var meta = s.total + ' 张卡 · 已掌握 ' + s.mastered +
          (s.accuracy === null ? '' : ' · 复习正确率 ' + s.accuracy + '%');
        return '<div class="skill-row" data-skill="' + h(s.dir) + '">' +
          '<div class="row" style="gap:8px">' +
            '<span class="skill-ic">' + info.icon + '</span>' +
            '<div class="grow"><b>' + h(info.label) + '</b><span class="faint skill-meta">' + h(meta) + '</span></div>' +
            '<b class="skill-pct">' + s.masteryPct + '%</b>' +
          '</div>' +
          '<div class="mt-8">' + ui.progress(s.masteryPct, 'thin') + '</div>' +
        '</div>';
      }).join('');
      var skillCard = '<div class="section-head"><h2>技能方向掌握度</h2><span class="faint">按方向独立统计</span></div>' +
        '<div class="card">' + skillRows +
          '<p class="faint mt-8">掌握 = 已进入复习且复习 3 次以上、稳定度 ≥ 21 天；同一词的不同技能方向分别计算，不会互相冒充。</p>' +
        '</div>';

      var weakDirs = Object.keys(mis.byDir).sort(function (a, b) { return mis.byDir[b] - mis.byDir[a]; });
      var weakChips = weakDirs.map(function (d) {
        var info = S.DIRS[d] || { label: d, icon: '•' };
        return '<span class="chip">' + info.icon + ' ' + h(info.label) + ' ' + mis.byDir[d] + '</span>';
      }).join('');
      var mistakeCard = '<div class="section-head"><h2>薄弱点与错题</h2><a class="faint" href="#/mistakes">打开错题本 →</a></div>' +
        '<div class="card">' +
          '<div class="stat-grid">' +
            '<div class="stat-box"><b>' + mis.activeCount + '</b><span>待巩固错题</span></div>' +
            '<div class="stat-box"><b>' + mis.resolvedCount + '</b><span>已攻克</span></div>' +
            '<div class="stat-box"><b>' + mis.total + '</b><span>累计错题</span></div>' +
          '</div>' +
          (weakChips
            ? '<div class="row wrap mt-12" style="gap:6px">' + weakChips + '</div>'
            : '<p class="faint mt-8">还没有待巩固的错题；课程、词库或复习中答错的词汇题会自动收集到这里。</p>') +
        '</div>';

      return header + summary + weeklyCard + examPlanCard + heatCard + forecastCard + skillCard + mistakeCard +
        '<div class="tip mt-12"><span class="ic">📊</span><span>统计全部来自本机学习记录，不上传、不联网；完成课程或复习后回到这里即可看到最新变化。</span></div>';
    },
    mount: function (root) {
      var dateInput = root.querySelector('[data-exam-date]');
      if (dateInput) {
        dateInput.addEventListener('change', function () {
          var v = dateInput.value || null;
          PP.state.update(function (s) { s.profile.examDate = v; }, true);
          PP.ui.toast(v ? '已保存考试日期计划' : '已清除考试日期计划');
          PP.refresh();
        });
      }
      var clearBtn = root.querySelector('[data-exam-clear]');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          PP.state.update(function (s) { s.profile.examDate = null; }, true);
          PP.ui.toast('已清除考试日期计划');
          PP.refresh();
        });
      }
    }
  });
})();
