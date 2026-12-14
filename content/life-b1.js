/* B1 德国生活指南补充（劳动合同、职业进修、退租交接） */
(function () {
  var C = window.PP_CONTENT;
  var CHECKED = '2026-12-15';
  var REVIEW = '2027-06-30';

  function topic(o) {
    o.jurisdiction = o.jurisdiction || 'DE（联邦层面；各州/城市可能不同）';
    o.checked_at = CHECKED;
    o.review_due = REVIEW;
    o.disclaimer = '本文只用于语言学习与文化说明，不构成法律、税务或医疗建议。具体规定请以当地官方最新信息为准。';
    C.life(o);
  }

  topic({
    id: 'life.arbeitsvertrag', title: '劳动合同、试用期与解约', emoji: '📄',
    summary: '在德国开始工作前通常会签订书面劳动合同；试用期、工作时间、休假和解约通知期都是常见关注点。',
    source_url: 'https://www.bmwsb.bundesregierung.de/',
    sections: [
      { h: '合同里看什么', p: '劳动合同（Arbeitsvertrag）通常写明岗位、开始日期、工作地点、每周工时、工资、休假天数与解约通知期（Kündigungsfrist）。签字前把不清楚的条款问清楚，口头承诺尽量写进合同。' },
      { h: '试用期与解约', p: '试用期（Probezeit）常见为三到六个月，期间解约通知期通常较短。解约需要书面形式（Schriftform），口头解约一般无效。具体规则因合同与集体协议而异，可咨询工会或劳动法律顾问。' },
      { h: '语言任务', p: '练习说：Im Vertrag steht eine Probezeit von drei Monaten. / Wie viele Urlaubstage habe ich? / Können wir das schriftlich festhalten?' }
    ],
    phrases: [
      { de: 'Im Vertrag steht eine Probezeit von drei Monaten.', zh: '合同里写着三个月试用期。' },
      { de: 'Wie lang ist die Kündigungsfrist?', zh: '解约通知期是多久？' },
      { de: 'Könnten wir das schriftlich festhalten?', zh: '您能把这个书面记录下来吗？' }
    ]
  });

  topic({
    id: 'life.weiterbildung', title: '职业进修与转岗培训', emoji: '🎓',
    summary: '德国有多种职业进修与转岗培训（Weiterbildung / Umschulung）渠道，部分费用可由公共机构补贴或贷款支持。',
    source_url: 'https://www.arbeitsagentur.de/',
    sections: [
      { h: '常见形式', p: 'Weiterbildung 指在职或脱产的继续培训；Umschulung 指转入新职业的系统培训。许多课程有证书（Zertifikat），可用于求职或晋升。' },
      { h: '如何咨询', p: '可以先向当地 Arbeitsagentur 或 Jobcenter 咨询资助条件，也可以问雇主是否提供内部培训或学费报销。资助资格、额度与申请流程因个人情况和政策变化而异，务必以官方最新信息为准。' },
      { h: '语言任务', p: '练习说：Ich interessiere mich für eine Weiterbildung im Bereich Technik. / Welche Förderung gibt es? / Können Sie mir das schriftlich geben?' }
    ],
    phrases: [
      { de: 'Ich interessiere mich für eine Weiterbildung.', zh: '我对一项进修感兴趣。' },
      { de: 'Welche Förderung gibt es für eine Umschulung?', zh: '转岗培训有哪些资助？' },
      { de: 'Können Sie mir das schriftlich geben?', zh: '您能把这个书面给我吗？' }
    ]
  });

  topic({
    id: 'life.wohnungsuebergabe', title: '退租与房屋交接', emoji: '🔑',
    summary: '退租时通常需要按合同期限提前书面解约，并约定交接日期、抄表、钥匙归还与押金退还。',
    source_url: 'https://www.bmwsb.bundesregierung.de/',
    sections: [
      { h: '提前解约', p: '退租通知（Kündigung）一般需要书面形式并提前按合同或法定通知期提出；通知期长短取决于租住时间和合同约定。发送后保留副本或回执。' },
      { h: '交接当天', p: '房屋交接（Wohnungsübergabe）时通常一起抄水表、电表、暖气表，检查房间状况并列出缺陷清单（Mängelliste），归还全部钥匙，双方签署交接记录（Übergabeprotokoll）。押金（Kaution）通常在交接后一段时间内退还，具体期限可参考合同。' },
      { h: '语言任务', p: '练习说：Ich möchte meine Wohnung zum Ende des Monats kündigen. / Wann können wir die Übergabe machen? / Bitte erstellen wir ein Übergabeprotokoll.' }
    ],
    phrases: [
      { de: 'Ich möchte meine Wohnung fristgerecht kündigen.', zh: '我想按期限解约我的公寓。' },
      { de: 'Wann können wir die Wohnungsübergabe machen?', zh: '我们什么时候可以房屋交接？' },
      { de: 'Bitte erstellen wir ein Übergabeprotokoll.', zh: '请我们做一份交接记录。' }
    ]
  });
})();
