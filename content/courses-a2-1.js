/* A2 · 单元 1（第 1–10 课）：职场与求职进阶 */
(function () {
  var C = window.PP_CONTENT;

  C.unit({
    id: 'A2-U01', level: 'A2', index: 1, title: '职场与求职进阶', titleDe: 'Arbeit und Bewerbung',
    theme: '招聘广告、申请材料、电话与邮件、面试表达、合同解约、会议协作、请假加班、进修晋升、失业转行与综合挑战。',
    area: 'cityhall',
    objectives: ['读懂常见德语招聘广告', '说明申请动机并表达同意与反对', '看懂合同里的期限与解约条款', '在会议、电话和邮件中完成基本职场沟通']
  });

  C.lesson({
    id: 'A2-U01-01', unit: 'A2-U01', level: 'A2', index: 1, minutes: 9,
    title: '读懂招聘广告', titleDe: 'Stellenanzeigen lesen',
    objectives: ['看懂招聘广告的常见结构', '说出雇主与雇员', '用 beschreiben 描述能力'],
    teach: [
      { h: 'Stellenanzeige 的四块信息', p: '招聘广告通常包含：职位（die Stelle）、任务（die Aufgaben）、要求（die Voraussetzungen）和联系方式。常见句式：Wir suchen ... / Sie sind ... / Wir bieten ...。', de: 'Wir suchen eine Verkäuferin. Sie sind freundlich und flexibel.', deZh: '我们招聘一位女售货员。您友好且灵活。' },
      { h: '申请职位用 sich bewerben um', p: 'sich bewerben um + 第四格表示“申请某个职位”，bei + 第三格表示“向某机构申请”。注意反身代词随主语变化：Ich bewerbe mich ... / Er bewirbt sich ...。', de: 'Ich bewerbe mich um die Stelle als Verkäufer bei Ihrer Firma.', deZh: '我向贵公司申请售货员这个职位。' }
    ],
    words: [
      C.n('die Stellenanzeige|die Stellenanzeigen|招聘广告|Ich lese die Stellenanzeige in der Zeitung.|我在报纸上看招聘广告。', { level: 'A2', topic: 'beruf', emoji: '📰', collocations: ['eine Stellenanzeige aufgeben|刊登一则招聘广告', 'sich auf eine Stellenanzeige bewerben|应聘一则招聘广告'] }),
      C.n('der Arbeitgeber|die Arbeitgeber|雇主|Mein Arbeitgeber bezahlt die Versicherung.|我的雇主支付保险费。', { level: 'A2', topic: 'beruf', emoji: '🏢', opposite: ['der Arbeitnehmer|雇员'], family: ['die Arbeit|工作', 'geben|给'] }),
      C.n('der Arbeitnehmer|die Arbeitnehmer|雇员|Die Arbeitnehmer haben Urlaub.|雇员们有假期。', { level: 'A2', topic: 'beruf', emoji: '👷', opposite: ['der Arbeitgeber|雇主'], family: ['die Arbeit|工作', 'nehmen|拿，取'] }),
      C.n('die Fähigkeit|die Fähigkeiten|能力|Gute Kommunikation ist eine wichtige Fähigkeit.|良好的沟通是一项重要能力。', { level: 'A2', topic: 'beruf', emoji: '💪', family: ['fähig|有能力的', 'fähig sein|能够'] }),
      C.v('beschreiben|beschreibt|hat beschrieben|描述|Bitte beschreiben Sie Ihre Erfahrung.|请描述一下您的经验。', { level: 'A2', topic: 'beruf', family: ['die Beschreibung|描述', 'die Beschwerde|投诉（形近词）'] })
    ],
    exercises: [
      { type: 'choice', prompt: '招聘广告里的 “Wir suchen ...” 是什么意思？', options: ['我们招聘……', '我们找过……', '我们被找了……'], answer: '我们招聘……', explain: 'Wir suchen ... 是招聘广告的常用开头，表示“我们在寻找/招聘……”。' },
      { type: 'choice', prompt: '选择正确的介词：Ich bewerbe mich ___ die Stelle als Verkäufer.', sentenceDe: 'Ich bewerbe mich ___ die Stelle als Verkäufer.', options: ['um', 'für', 'auf'], answer: 'um', explain: 'sich bewerben um + 第四格表示申请某个职位。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-02', unit: 'A2-U01', level: 'A2', index: 2, minutes: 9,
    title: '申请材料', titleDe: 'Bewerbungsunterlagen',
    objectives: ['说清学历与知识技能', '认识保险与税务词汇', '掌握 Kenntnisse 的用法'],
    teach: [
      { h: 'Abschluss 不只是“结束”', p: 'der Abschluss 在职场里常指“学历、结业证书”，如 einen Abschluss machen（取得学位或结业）；也表示“结束、成交”。', de: 'Sie hat einen Abschluss in Betriebswirtschaft.', deZh: '她拥有企业管理的学位。' },
      { h: 'Kenntnisse 常以复数出现', p: 'die Kenntnisse（知识、技能）通常用复数：gute Deutschkenntnisse, Computerkenntnisse。单独的 die Kenntnis 多指“对某事的了解”。', de: 'Ich habe gute Kenntnisse in Mathematik.', deZh: '我的数学知识不错。' }
    ],
    words: [
      C.n('die Kenntnis|die Kenntnisse|知识；了解|Ich habe gute Kenntnisse in Mathematik.|我的数学知识不错。', { level: 'A2', topic: 'beruf', emoji: '🧠', collocations: ['gute Kenntnisse haben|具备良好的知识', 'Deutschkenntnisse nachweisen|证明德语能力'] }),
      C.n('der Abschluss|die Abschlüsse|学历；结束|Sie hat einen Abschluss in Betriebswirtschaft.|她拥有企业管理的学位。', { level: 'A2', topic: 'beruf', emoji: '🎓', collocations: ['einen Abschluss machen|取得学位/结业', 'einen Abschluss in ... haben|拥有……专业的学位'], family: ['abschließen|结束；签订', 'der Abschlussbericht|结项报告'] }),
      C.n('die Versicherung|die Versicherungen|保险|Die Versicherung zahlt den Schaden.|保险公司赔偿损失。', { level: 'A2', topic: 'finanzen', emoji: '🛡️', family: ['sich versichern|投保', 'versichert|有保险的'] }),
      C.n('die Steuer|die Steuern|税|Die Steuer wird vom Gehalt abgezogen.|税款从工资中扣除。', { level: 'A2', topic: 'finanzen', emoji: '🧾', collocations: ['Steuern zahlen|缴税', 'die Steuererklärung abgeben|提交纳税申报'], family: ['steuerlich|税务上的', 'die Einkommensteuer|所得税'] }),
      C.n('die Krankenversicherung|die Krankenversicherungen|医疗保险|In Deutschland ist die Krankenversicherung Pflicht.|在德国医疗保险是强制的。', { level: 'A2', topic: 'finanzen', emoji: '🏥', family: ['krank|生病的', 'die Versicherung|保险', 'die Krankenkasse|医疗保险机构'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我的德语知识不错”最自然的是：', sentenceDe: 'Ich habe gute ___ .', options: ['Deutschkenntnisse', 'Deutschkenntnis', 'Deutsch Kenntnisse'], answer: 'Deutschkenntnisse', explain: 'Kenntnisse 常用复数，和 Deutsch 构成复合词 Deutschkenntnisse。' },
      { type: 'choice', prompt: '在德国，___ ist Pflicht. 填哪个词最合适？', sentenceDe: 'In Deutschland ist ___ Pflicht.', options: ['die Krankenversicherung', 'die Steuer', 'der Abschluss'], answer: 'die Krankenversicherung', explain: '在德国，医疗保险是强制性的；Pflicht 表示“义务、必须”。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-03', unit: 'A2-U01', level: 'A2', index: 3, minutes: 9,
    title: '电话与邮件沟通', titleDe: 'Telefon und E-Mail',
    objectives: ['认识部门与任务相关词汇', '用可分动词 weiterleiten 说转接/转发', '用 verantwortlich 表达负责'],
    teach: [
      { h: '正式邮件四件套', p: 'Betreff（主题）、Anrede（称呼）、Text（正文）、Grußformel（问候语）。写求职邮件时开头常用 Sehr geehrte Damen und Herren，结尾用 Mit freundlichen Grüßen。', de: 'Betreff: Bewerbung als Verkäufer — Sehr geehrte Damen und Herren, ...', deZh: '主题：应聘售货员——尊敬的女士们、先生们，……' },
      { h: 'weiterleiten 是可分动词', p: 'einen Anruf weiterleiten 把电话转接；eine E-Mail weiterleiten 转发邮件。现在时把可分前缀放在句末：Ich leite die E-Mail weiter.', de: 'Bitte leiten Sie die E-Mail an mich weiter.', deZh: '请把这封邮件转发给我。' }
    ],
    words: [
      C.n('der Anruf|die Anrufe|电话；来电|Ich habe einen Anruf von meinem Chef bekommen.|我接到了老板的电话。', { level: 'A2', topic: 'kommunikation', emoji: '📞', collocations: ['einen Anruf bekommen|接到一个电话', 'einen Anruf beantworten|接听电话'], family: ['anrufen|打电话', 'der Rückruf|回电'] }),
      C.n('die Aufgabe|die Aufgaben|任务|Diese Aufgabe ist nicht schwer.|这个任务不难。', { level: 'A2', topic: 'beruf', emoji: '📋', collocations: ['eine Aufgabe lösen|完成一项任务', 'eine Aufgabe übernehmen|承担一项任务'], family: ['aufgeben|放弃；交给', 'die Hausaufgabe|家庭作业'] }),
      C.n('die Abteilung|die Abteilungen|部门|Er arbeitet in der Abteilung für Marketing.|他在市场部工作。', { level: 'A2', topic: 'beruf', emoji: '🗂️', collocations: ['in einer Abteilung arbeiten|在某个部门工作', 'die Abteilung leiten|领导一个部门'], family: ['teilen|分，划分', 'der Abteilungsleiter|部门主管'] }),
      C.v('weiterleiten|leitet weiter|hat weitergeleitet|转接；转发|Bitte leiten Sie die E-Mail an mich weiter.|请把这封邮件转发给我。', { level: 'A2', topic: 'kommunikation', family: ['weiter|继续', 'leiten|引导；领导'] }),
      C.a('verantwortlich|负责的|Wer ist dafür verantwortlich?|谁对此负责？', { level: 'A2', topic: 'beruf', collocations: ['verantwortlich sein für|对……负责', 'die Verantwortung übernehmen|承担责任'], family: ['die Verantwortung|责任', 'verantworten|为……负责'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我把邮件转发给您”最自然的是：', sentenceDe: 'Ich ___ Ihnen die E-Mail ___.', options: ['leite ... weiter', 'leite ... um', 'weiterleite ... —'], answer: 'leite ... weiter', explain: 'weiterleiten 是可分动词，现在时前缀 weiter 放到句末：Ich leite Ihnen die E-Mail weiter.' },
      { type: 'choice', prompt: '“哪个部门负责这项任务？”', sentenceDe: 'Welche ___ ist für diese Aufgabe verantwortlich?', options: ['Abteilung', 'Anruf', 'Kenntnis'], answer: 'Abteilung', explain: 'die Abteilung 是部门；verantwortlich sein für 表示对……负责。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-04', unit: 'A2-U01', level: 'A2', index: 4, minutes: 9,
    title: '面试与表达观点', titleDe: 'Vorstellungsgespräch',
    objectives: ['提出建议、说明理由', '正确使用 zustimmen 与 ablehnen', '在面试中表达决定'],
    teach: [
      { h: '提出建议与说明理由', p: 'einen Vorschlag machen 提出建议；einen Vorschlag annehmen / ablehnen 接受或拒绝建议。说明理由用 begründen：Können Sie das begründen?', de: 'Das ist ein guter Vorschlag. Können Sie ihn begründen?', deZh: '这是个好建议。您能说明理由吗？' },
      { h: 'zustimmen 接第三格，ablehnen 接第四格', p: 'zustimmen 表示“同意”，宾语用第三格：Ich stimme Ihnen zu. ablehnen 是可分动词，接第四格：Ich lehne den Vorschlag ab.', de: 'Ich stimme Ihnen zu, aber ich lehne diesen Plan ab.', deZh: '我同意您的看法，但我拒绝这个计划。' }
    ],
    words: [
      C.n('der Vorschlag|die Vorschläge|建议|Das ist ein guter Vorschlag.|这是个好建议。', { level: 'A2', topic: 'kommunikation', emoji: '💡', collocations: ['einen Vorschlag machen|提出一个建议', 'einen Vorschlag annehmen|接受一个建议'], family: ['vorschlagen|建议', 'schlagen|打；敲'] }),
      C.n('die Entscheidung|die Entscheidungen|决定|Diese Entscheidung war richtig.|这个决定是对的。', { level: 'A2', topic: 'kommunikation', emoji: '⚖️', collocations: ['eine Entscheidung treffen|做出决定', 'eine Entscheidung begründen|说明决定的理由'], family: ['entscheiden|决定', 'entschieden|坚决的'] }),
      C.v('begründen|begründet|hat begründet|说明理由|Können Sie Ihre Entscheidung begründen?|您能说明这个决定的理由吗？', { level: 'A2', topic: 'kommunikation', family: ['der Grund|原因', 'die Begründung|理由，说明'] }),
      C.v('zustimmen|stimmt zu|hat zugestimmt|同意|Ich stimme Ihnen zu.|我同意您的看法。', { level: 'A2', topic: 'kommunikation', opposite: ['ablehnen|拒绝'], family: ['die Zustimmung|同意，赞同'] }),
      C.v('ablehnen|lehnt ab|hat abgelehnt|拒绝|Ich lehne den Vorschlag ab.|我拒绝这个建议。', { level: 'A2', topic: 'kommunikation', opposite: ['zustimmen|同意'], family: ['die Ablehnung|拒绝'] })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的一句：', sentenceDe: 'Ich stimme ___ zu.', options: ['Ihnen', 'Sie', 'Ihr'], answer: 'Ihnen', explain: 'zustimmen 支配第三格，敬称的第三格是 Ihnen。' },
      { type: 'choice', prompt: '“请说明您的决定”中的“说明理由”用哪个动词？', options: ['begründen', 'ablehnen', 'zustimmen'], answer: 'begründen', explain: 'begründen 表示说明理由、论证。' },
      { type: 'order', prompt: '把面试中的回答排成一句通顺的话。', words: ['Ich', 'lehne', 'den', 'Vorschlag', 'ab', '.'], answer: 'Ich lehne den Vorschlag ab.', explain: 'ablehnen 是可分动词，前缀 ab 放在句末。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-05', unit: 'A2-U01', level: 'A2', index: 5, minutes: 10,
    title: '合同与解约', titleDe: 'Vertrag und Kündigung',
    objectives: ['理解 Kündigung 与 Frist', '区分全职与兼职', '读懂试用期条款'],
    teach: [
      { h: 'Kündigung 与 Frist', p: 'die Kündigung 是解约通知（员工辞职或雇主解雇）；die Frist 是期限：eine Frist von drei Monaten。动词 kündigen 不是可分动词：Ich kündige den Vertrag.', de: 'Die Kündigung muss schriftlich erfolgen. Die Frist beträgt drei Monate.', deZh: '解约必须书面提出。期限是三个月。' },
      { h: 'Probezeit、Vollzeit 与 Teilzeit', p: 'die Probezeit 是试用期（常见为 6 个月）；Vollzeit 全职，Teilzeit 兼职。说工作类型时通常不加冠词：Sie arbeitet Teilzeit.', de: 'In der Probezeit kann man mit kurzer Frist kündigen.', deZh: '试用期内可以按较短期限解约。' }
    ],
    words: [
      C.n('die Kündigung|die Kündigungen|解约；解雇通知|Die Kündigung muss schriftlich erfolgen.|解约必须以书面形式提出。', { level: 'A2', topic: 'beruf', emoji: '✂️', collocations: ['die Kündigung einreichen|提交辞职/解约通知', 'eine Kündigung erhalten|收到解约通知'], family: ['kündigen|解约；辞退', 'die Frist|期限'] }),
      C.n('die Frist|die Fristen|期限|Die Frist beträgt drei Monate.|期限是三个月。', { level: 'A2', topic: 'beruf', emoji: '⏳', collocations: ['eine Frist einhalten|遵守期限', 'eine Frist verlängern|延长期限'], family: ['fristgerecht|按期', 'die Kündigungsfrist|解约通知期限'] }),
      C.n('die Probezeit|die Probezeiten|试用期|Die Probezeit dauert sechs Monate.|试用期为六个月。', { level: 'A2', topic: 'beruf', emoji: '🧪', family: ['die Probe|测验；样品', 'die Zeit|时间'] }),
      C.n('die Vollzeit|—|全职|Sie arbeitet Vollzeit in einem Büro.|她在办公室全职工作。', { level: 'A2', topic: 'beruf', emoji: '🕘', opposite: ['die Teilzeit|兼职'], family: ['voll|满的', 'die Zeit|时间'] }),
      C.n('die Teilzeit|—|兼职|Nach der Geburt arbeitet sie Teilzeit.|孩子出生后她做兼职。', { level: 'A2', topic: 'beruf', emoji: '🕐', opposite: ['die Vollzeit|全职'], family: ['der Teil|部分', 'die Zeit|时间'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“三个月的解约期限”应填：', sentenceDe: 'eine ___ von drei Monaten', options: ['Frist', 'Kündigung', 'Probezeit'], answer: 'Frist', explain: 'die Frist 表示期限；eine Frist von drei Monaten 是“三个月的期限”。' },
      { type: 'choice', prompt: '“我解除合同”最自然的是：', sentenceDe: 'Ich ___ den Vertrag.', options: ['kündige', 'kündige ab', 'kündige an'], answer: 'kündige', explain: 'kündigen 表示解除合同，不加可分前缀。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-06', unit: 'A2-U01', level: 'A2', index: 6, minutes: 9,
    title: '会议与协作', titleDe: 'Besprechung und Zusammenarbeit',
    objectives: ['用 besprechen 与 diskutieren 讨论问题', '提出解决方案与可能性', '用 planen 说计划'],
    teach: [
      { h: 'besprechen 与 diskutieren 的搭配区别', p: 'besprechen 直接接第四格：Wir besprechen den Plan. diskutieren 常与 über + 第四格连用：Wir diskutieren über das Projekt.', de: 'Wir besprechen den Plan und diskutieren über die Kosten.', deZh: '我们讨论计划，并商讨费用。' },
      { h: 'Lösung 与 Möglichkeit', p: 'eine Lösung finden 找到解决方案；die Möglichkeit haben, ... zu + 不定式表示“有机会做……”。', de: 'Wir haben die Möglichkeit, eine neue Lösung zu finden.', deZh: '我们有机会找到一个新方案。' }
    ],
    words: [
      C.n('die Lösung|die Lösungen|解决方案|Wir suchen eine Lösung für das Problem.|我们在为这个问题寻找解决方案。', { level: 'A2', topic: 'beruf', emoji: '🗝️', collocations: ['eine Lösung finden|找到解决方案', 'eine Lösung vorschlagen|提出解决方案'], family: ['lösen|解决；解开', 'lösbar|可解决的'] }),
      C.n('die Möglichkeit|die Möglichkeiten|可能性；机会|Haben wir die Möglichkeit, früher zu gehen?|我们有机会早点走吗？', { level: 'A2', topic: 'kommunikation', emoji: '🚪', collocations: ['die Möglichkeit haben|有机会', 'alle Möglichkeiten prüfen|检查所有可能性'], family: ['möglich|可能的', 'unmöglich|不可能的'] }),
      C.v('besprechen|bespricht|hat besprochen|讨论|Wir besprechen den Plan morgen.|我们明天讨论这个计划。', { level: 'A2', topic: 'kommunikation', family: ['sprechen|说', 'die Besprechung|会议'] }),
      C.v('diskutieren|diskutiert|hat diskutiert|讨论|Wir diskutieren über das neue Projekt.|我们讨论这个新项目。', { level: 'A2', topic: 'kommunikation', family: ['die Diskussion|讨论'] }),
      C.v('planen|plant|hat geplant|计划|Ich plane einen kurzen Urlaub.|我计划一次短假。', { level: 'A2', topic: 'beruf', family: ['der Plan|计划', 'die Planung|规划'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我们讨论一下这个计划”应填哪个动词？', sentenceDe: 'Wir ___ den Plan.', options: ['besprechen', 'diskutieren', 'planen'], answer: 'besprechen', explain: 'besprechen 直接接第四格；diskutieren 通常与 über 连用。' },
      { type: 'choice', prompt: '“有机会”的正确表达是：', sentenceDe: 'Ich habe die ___, im Ausland zu arbeiten.', options: ['Möglichkeit', 'Lösung', 'Absicht'], answer: 'Möglichkeit', explain: 'die Möglichkeit haben, ... zu + 不定式表示“有机会做……”。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-07', unit: 'A2-U01', level: 'A2', index: 7, minutes: 9,
    title: '请假与加班', titleDe: 'Urlaub und Überstunden',
    objectives: ['说明病假与请假意图', '用 genehmigen 说批准', '区分 zusätzlich 与 rechtzeitig'],
    teach: [
      { h: 'Krankmeldung 与 Absicht', p: 'die Krankmeldung 是病假通知或病假条；die Absicht 是意图、打算：Ich habe die Absicht, Urlaub zu nehmen.（我打算休假。）', de: 'Meine Krankmeldung ist heute beim Chef angekommen.', deZh: '我的病假条今天送到了老板那里。' },
      { h: 'genehmigen、zusätzlich 与 rechtzeitig', p: 'genehmigen 表示“批准、许可”：Der Chef genehmigt den Urlaub. zusätzlich 是“额外的”；rechtzeitig 是“及时的、按时的”。', de: 'Der Chef genehmigt zusätzliche Urlaubstage rechtzeitig.', deZh: '老板及时批准了额外的假期。' }
    ],
    words: [
      C.n('die Krankmeldung|die Krankmeldungen|病假通知；病假条|Meine Krankmeldung ist heute beim Chef angekommen.|我的病假通知今天送到了老板那里。', { level: 'A2', topic: 'beruf', emoji: '🤒', family: ['krank|生病的', 'die Meldung|通知，消息', 'sich krankmelden|请病假'] }),
      C.n('die Absicht|die Absichten|意图；打算|Ich habe die Absicht, den Job zu wechseln.|我打算换工作。', { level: 'A2', topic: 'kommunikation', emoji: '🎯', collocations: ['die Absicht haben, ... zu + 不定式|打算做……', 'mit der Absicht|带着……的意图'], family: ['absichtlich|故意的'] }),
      C.v('genehmigen|genehmigt|hat genehmigt|批准；许可|Der Chef genehmigt meinen Urlaub.|老板批准了我的假期。', { level: 'A2', topic: 'beruf', family: ['die Genehmigung|批准，许可'] }),
      C.a('zusätzlich|额外的；另外的|Wir brauchen zusätzliche Informationen.|我们需要额外的信息。', { level: 'A2', topic: 'allgemein', family: ['zusätzlich zu|除……之外', 'der Zusatz|附加物'] }),
      C.a('rechtzeitig|及时的；按时的|Bitte antworten Sie rechtzeitig.|请及时回复。', { level: 'A2', topic: 'zeit', opposite: ['zu spät|太晚'], family: ['die Zeit|时间', 'zeitig|及早的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我今天加班”最自然的是：', sentenceDe: 'Ich mache heute ___ .', options: ['Überstunden', 'Überstunde', 'die Überstunden'], answer: 'Überstunden', explain: '固定搭配 Überstunden machen（加班），常用复数。' },
      { type: 'choice', prompt: '“老板批准了我的假期”应填：', sentenceDe: 'Mein Chef ___ meinen Urlaub.', options: ['genehmigt', 'lehnt', 'stimmt'], answer: 'genehmigt', explain: 'genehmigen 表示批准、许可。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-08', unit: 'A2-U01', level: 'A2', index: 8, minutes: 9,
    title: '进修与晋升', titleDe: 'Weiterbildung und Karriere',
    objectives: ['区分 Weiterbildung 与 Fortbildung', '说晋升与职业发展', '用 verbessern 与 entwickeln 说提升'],
    teach: [
      { h: 'Weiterbildung 与 Fortbildung', p: 'die Weiterbildung 指继续教育、进修（范围较广）；die Fortbildung 多指与职业相关的短期培训。两者都常与 machen 连用：eine Fortbildung machen。', de: 'Meine Firma bezahlt eine Weiterbildung für mich.', deZh: '我的公司为我支付进修费用。' },
      { h: 'Beförderung 与动词 verbessern', p: 'die Beförderung 是晋升；动词是 befördern。verbessern 是改善、提高：Ich möchte mein Deutsch verbessern. entwickeln 是开发、发展。', de: 'Nach zwei Jahren bekam sie eine Beförderung.', deZh: '两年后她获得了晋升。' }
    ],
    words: [
      C.n('die Weiterbildung|die Weiterbildungen|进修；继续教育|Meine Firma bezahlt eine Weiterbildung für mich.|我的公司为我支付进修费用。', { level: 'A2', topic: 'beruf', emoji: '📚', collocations: ['eine Weiterbildung machen|参加进修', 'an einer Weiterbildung teilnehmen|参加进修课程'], family: ['weiter|继续', 'die Bildung|教育'] }),
      C.n('die Fortbildung|die Fortbildungen|培训；进修|Die Fortbildung dauert zwei Tage.|这次培训持续两天。', { level: 'A2', topic: 'beruf', emoji: '🖥️', collocations: ['eine Fortbildung machen|参加职业培训', 'eine Fortbildung anbieten|提供培训'], family: ['fort|继续', 'die Bildung|教育'] }),
      C.n('die Beförderung|die Beförderungen|晋升；提升|Nach zwei Jahren bekam sie eine Beförderung.|两年后她获得了晋升。', { level: 'A2', topic: 'beruf', emoji: '📈', opposite: ['die Kündigung|解约；解雇通知'], family: ['befördern|晋升；运送', 'der Aufzug|电梯'] }),
      C.v('verbessern|verbessert|hat verbessert|改善；提高|Ich möchte mein Deutsch verbessern.|我想提高我的德语。', { level: 'A2', topic: 'allgemein', opposite: ['verschlechtern|使变坏'], family: ['besser|更好的', 'die Verbesserung|改进'] }),
      C.v('entwickeln|entwickelt|hat entwickelt|开发；发展|Wir entwickeln eine neue App.|我们在开发一款新应用。', { level: 'A2', topic: 'technik', family: ['die Entwicklung|发展；开发', 'der Entwickler|开发者'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“两年后她获得了晋升”应填：', sentenceDe: 'Nach zwei Jahren bekam sie eine ___ .', options: ['Beförderung', 'Weiterbildung', 'Entscheidung'], answer: 'Beförderung', explain: 'die Beförderung 表示晋升；bekommen 表示得到。' },
      { type: 'translate', prompt: '把这句话说成德语：我想提高我的德语。', accepted: ['Ich möchte mein Deutsch verbessern.', 'Ich will mein Deutsch verbessern.'], explain: 'verbessern 接第四格；möchte 后动词放在句末。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-09', unit: 'A2-U01', level: 'A2', index: 9, minutes: 9,
    title: '失业与转行', titleDe: 'Arbeitslosigkeit und Neuanfang',
    objectives: ['说出就业中心与机会', '用 sich entscheiden 说决定', '用 verändern 与 verdienen 描述职业选择'],
    teach: [
      { h: 'die Arbeitsagentur 与 die Chance', p: 'die Arbeitsagentur 是劳动局（就业中心），帮人找工作；die Chance 是机会：eine gute Chance nutzen 抓住好机会。', de: 'Die Arbeitsagentur hilft bei der Jobsuche.', deZh: '就业中心帮助找工作。' },
      { h: 'sich entscheiden für + 第四格', p: 'sich entscheiden 是反身动词，表示“决定”：Ich entscheide mich für den neuen Job. 过去分词 entschieden。', de: 'Ich entscheide mich für den neuen Job.', deZh: '我决定选择这份新工作。' }
    ],
    words: [
      C.n('die Arbeitsagentur|die Arbeitsagenturen|劳动局；就业中心|Die Arbeitsagentur hilft bei der Jobsuche.|就业中心帮助找工作。', { level: 'A2', topic: 'behoerde', emoji: '🏛️', family: ['die Arbeit|工作', 'die Agentur|代理机构'] }),
      C.n('die Chance|die Chancen|机会|Das ist eine gute Chance für mich.|这对我来说是个好机会。', { level: 'A2', topic: 'beruf', emoji: '🌟', collocations: ['eine Chance nutzen|抓住机会', 'eine Chance haben|有机会'], opposite: ['das Risiko|风险'], family: ['chancenreich|充满机会的'] }),
      C.v('sich entscheiden|entscheidet sich|hat sich entschieden|决定|Ich entscheide mich für den neuen Job.|我决定选择这份新工作。', { level: 'A2', topic: 'kommunikation', family: ['die Entscheidung|决定', 'entschieden|坚决的'] }),
      C.v('verändern|verändert|hat verändert|改变|Der neue Job wird mein Leben verändern.|这份新工作会改变我的生活。', { level: 'A2', topic: 'allgemein', family: ['die Veränderung|变化', 'anders|不同的'] }),
      C.v('verdienen|verdient|hat verdient|挣得；值得|In diesem Beruf kann man gut verdienen.|从事这个职业可以挣得不错。', { level: 'A2', topic: 'finanzen', family: ['der Verdienst|收入', 'verdient|应得的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的介词：Ich entscheide mich ___ den neuen Job.', sentenceDe: 'Ich entscheide mich ___ den neuen Job.', options: ['für', 'um', 'auf'], answer: 'für', explain: 'sich entscheiden für + 第四格表示决定选择……。' },
      { type: 'choice', prompt: '“就业中心帮助找工作”应填：', sentenceDe: 'Die ___ hilft bei der Jobsuche.', options: ['Arbeitsagentur', 'Kündigung', 'Fortbildung'], answer: 'Arbeitsagentur', explain: 'die Arbeitsagentur 是就业中心、劳动局。' }
    ]
  });

  C.lesson({
    id: 'A2-U01-10', unit: 'A2-U01', level: 'A2', index: 10, minutes: 11,
    title: '综合：职场情景挑战', titleDe: 'Herausforderung: Arbeitswelt',
    objectives: ['在本单元职场场景中综合运用词汇与句式', '表达职场压力、活动安排与必要事项', '读懂招聘与合同相关的长句'],
    teach: [
      { h: '职场表达的骨架', p: '申请岗位 → 说明能力与理由 → 谈合同条件（试用期、期限、全职/兼职）→ 团队沟通（提出建议、同意或拒绝）→ 职业发展（进修、晋升）。先说事实，再给理由，最后提请求。', de: 'Ich bewerbe mich um die Stelle, weil ich gute Kenntnisse habe. Die Probezeit beträgt sechs Monate.', deZh: '我申请这个职位，因为我有良好的知识。试用期为六个月。' },
      { h: '高频小词收口', p: 'notwendig（必要的）、möglich（可能的）、gestresst（有压力的）。注意形容词作表语时不加词尾：Eine Pause ist notwendig.', de: 'Nach der Arbeit bin ich oft gestresst. Eine Pause ist notwendig.', deZh: '下班后我常常压力很大。休息是必要的。' }
    ],
    words: [
      C.n('die Veranstaltung|die Veranstaltungen|活动|Die Veranstaltung findet im Büro statt.|活动在办公室举行。', { level: 'A2', topic: 'beruf', emoji: '🎪', collocations: ['eine Veranstaltung organisieren|组织一场活动', 'an einer Veranstaltung teilnehmen|参加一场活动'], family: ['veranstalten|举办', 'die Firma|公司'] }),
      C.n('die Beziehung|die Beziehungen|关系|Gute Beziehungen zu Kollegen sind wichtig.|与同事保持良好关系很重要。', { level: 'A2', topic: 'kommunikation', emoji: '🤝', collocations: ['gute Beziehungen haben|拥有良好关系', 'eine Beziehung aufbauen|建立关系'], family: ['sich beziehen|涉及；引用', 'bezogen|相关的'] }),
      C.a('notwendig|必要的|Eine Pause ist notwendig.|休息是必要的。', { level: 'A2', topic: 'allgemein', opposite: ['unnötig|不必要的'], family: ['nötig|必要的', 'die Notwendigkeit|必要性'] }),
      C.a('möglich|可能的|Ist das möglich?|这有可能吗？', { level: 'A2', topic: 'allgemein', opposite: ['unmöglich|不可能的'], family: ['die Möglichkeit|可能性', 'möglichst|尽可能'] }),
      C.a('gestresst|有压力的；疲惫紧张的|Nach der Arbeit bin ich oft gestresst.|下班后我常常压力很大。', { level: 'A2', topic: 'gesundheit', opposite: ['entspannt|放松的'], family: ['der Stress|压力', 'stressig|压力大的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“休息是必要的”最自然的是：', sentenceDe: 'Eine Pause ist ___ .', options: ['notwendig', 'Notwendigkeit', 'notwendige'], answer: 'notwendig', explain: '形容词作表语时不加词尾：Eine Pause ist notwendig.' },
      { type: 'choice', prompt: '“活动在办公室举行”应填：', sentenceDe: 'Die ___ findet im Büro statt.', options: ['Veranstaltung', 'Beziehung', 'Entscheidung'], answer: 'Veranstaltung', explain: 'die Veranstaltung 是活动；stattfinden 表示举行。' },
      { type: 'order', prompt: '把职场句子排好。', words: ['Ich', 'bewerbe', 'mich', 'um', 'die', 'Stelle', '.'], answer: 'Ich bewerbe mich um die Stelle.', explain: 'sich bewerben um + 第四格：Ich bewerbe mich um die Stelle.' }
    ]
  });
})();
