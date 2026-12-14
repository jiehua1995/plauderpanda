/* B1 · 单元 1（第 1–10 课）：表达经历——工作、旅行与解决问题 */
(function () {
  var C = window.PP_CONTENT;
  function order(prompt, answer, explain) { return { type: 'order', prompt: prompt, words: answer.split(' '), answer: answer, explain: explain }; }
  function choice(prompt, options, answer, explain) { return { type: 'choice', prompt: prompt, options: options, answer: answer, explain: explain }; }

  C.unit({
    id: 'B1-U01', level: 'B1', index: 1, title: '表达经历：工作、旅行与解决问题', titleDe: 'Erfahrungen erzählen: Arbeit, Reisen und Lösungen',
    theme: '职业经历与能力、会议协作、旅行与住宿、就医、官方信件、过去叙事与突发事件。',
    area: 'university',
    objectives: ['用过去时叙述个人经历与事件经过', '在职场、旅行、就医和办事场景中说明问题并寻求解决', '使用连接词让叙述更有条理', '读懂通知、账单、诊断与官方来信中的关键信息']
  });

  C.lesson({
    id: 'B1-U01-01', unit: 'B1-U01', level: 'B1', index: 1, minutes: 10,
    title: '职业经历与能力', titleDe: 'Berufserfahrung und Kompetenzen',
    objectives: ['谈论自己的专业能力与工作经历', '用 Schwerpunkt 和 Kompetenz 描述职业方向', '掌握 Laufbahn 等职场进阶词汇'],
    teach: [
      { h: 'Kompetenz 与 Fertigkeit', p: 'die Kompetenz 指综合能力、胜任力（如 fachliche Kompetenz）；die Fertigkeit 多指具体的技能、手艺。描述自己的强项时可以说：Meine Stärke ist ... / Ich habe gute Kenntnisse in ...', de: 'Meine Stärke ist die Kommunikation mit Kunden.', deZh: '我的强项是与客户沟通。' },
      { h: 'Schwerpunkt 与 Laufbahn', p: 'der Schwerpunkt 是重点、重心：einen Schwerpunkt setzen（确定重点）。die Laufbahn 是职业轨迹、生涯：eine internationale Laufbahn（国际化的职业生涯）。', de: 'In meiner Laufbahn liegt der Schwerpunkt auf Projektmanagement.', deZh: '在我的职业生涯中，重点是项目管理。' }
    ],
    words: [
      C.n('die Kompetenz|die Kompetenzen|能力；胜任力|Fachliche Kompetenz ist im Beruf sehr wichtig.|专业能力在工作中非常重要。', { level: 'B1', topic: 'beruf', emoji: '🎯', collocations: ['fachliche Kompetenz|专业能力', 'soziale Kompetenz|社交能力'], family: ['kompetent|有能力的'] }),
      C.n('die Fertigkeit|die Fertigkeiten|技能；手艺|Diese praktische Fertigkeit lernt man in der Ausbildung.|这项实用技能要在职业培训中学习。', { level: 'B1', topic: 'beruf', emoji: '🛠️', collocations: ['praktische Fertigkeiten|实用技能', 'eine Fertigkeit erwerben|习得一项技能'] }),
      C.n('der Schwerpunkt|die Schwerpunkte|重点；重心|Der Schwerpunkt meiner Arbeit liegt auf Beratung.|我的工作重点是咨询。', { level: 'B1', topic: 'beruf', emoji: '📌', collocations: ['einen Schwerpunkt setzen|确定重点', 'der Schwerpunkt liegt auf|重点在于'] }),
      C.n('das Engagement|—|投入；敬业精神|Ihr Engagement für das Team hat alle überzeugt.|她对团队的投入让所有人都很佩服。', { level: 'B1', topic: 'beruf', emoji: '🔥', collocations: ['großes Engagement zeigen|表现出很强的投入', 'sich engagieren|投入；参与'], family: ['engagiert|投入的；积极的'] }),
      C.n('die Laufbahn|die Laufbahnen|职业生涯；轨道|Er plant eine internationale Laufbahn in der Technik.|他计划在技术领域发展国际化的职业生涯。', { level: 'B1', topic: 'beruf', emoji: '🛤️', collocations: ['eine Laufbahn beginnen|开始职业生涯', 'berufliche Laufbahn|职业发展道路'] })
    ],
    exercises: [
      choice('“专业能力”用哪个词最合适？', ['fachliche Kompetenz', 'praktische Panne', 'internationale Sendung'], 'fachliche Kompetenz', 'Kompetenz 表示能力、胜任力；fachlich 表示专业的。'),
      order('把句子排好。', 'Der Schwerpunkt meiner Arbeit liegt auf Beratung.', '主语 + liegt auf + 第三格，表示“重点在于……”。')
    ]
  });

  C.lesson({
    id: 'B1-U01-02', unit: 'B1-U01', level: 'B1', index: 2, minutes: 10,
    title: '优势、短板与挑战', titleDe: 'Stärken, Schwächen und Herausforderungen',
    objectives: ['在面试中说出自己的优势与不足', '用 überzeugend 评价表达效果', '理解 Eignung 与 Herausforderung 的含义'],
    teach: [
      { h: 'Stärke 与 Schwäche', p: 'die Stärke 是强项、长处（反义 die Schwäche 是弱点、短处）。面试中常问：Was sind Ihre Stärken und Schwächen? 回答时用具体例子会更有说服力。', de: 'Meine größte Stärke ist meine Geduld.', deZh: '我最大的优点是有耐心。' },
      { h: 'Herausforderung 与 Eignung', p: 'die Herausforderung 是挑战：eine Herausforderung annehmen（接受挑战）。die Eignung 是适合性、资格：die Eignung für eine Stelle prüfen（审核是否适合某个职位）。', de: 'Die neue Aufgabe ist eine echte Herausforderung für mich.', deZh: '这项新任务对我来说是一个真正的挑战。' }
    ],
    words: [
      C.n('die Stärke|die Stärken|优点；长处|Meine Stärke ist, dass ich ruhig bleibe.|我的优点是遇事能保持冷静。', { level: 'B1', topic: 'beruf', emoji: '💪', opposite: ['die Schwäche|弱点；短处'], collocations: ['eine Stärke haben|有一个长处', 'Stärken und Schwächen|优点与不足'] }),
      C.n('die Schwäche|die Schwächen|弱点；短处|Ich arbeite an meinen Schwächen.|我在努力改进自己的不足。', { level: 'B1', topic: 'beruf', emoji: '🩹', opposite: ['die Stärke|优点；长处'], collocations: ['Schwächen zugeben|承认不足', 'an einer Schwäche arbeiten|改进某个弱点'] }),
      C.n('die Herausforderung|die Herausforderungen|挑战|Die neue Aufgabe ist eine echte Herausforderung.|这项新任务是一个真正的挑战。', { level: 'B1', topic: 'beruf', emoji: '⛰️', collocations: ['eine Herausforderung annehmen|接受挑战', 'vor einer Herausforderung stehen|面临挑战'], family: ['herausfordern|挑战；要求'] }),
      C.a('überzeugend|有说服力的；令人信服的|Seine Antwort war klar und überzeugend.|他的回答清晰而有说服力。', { level: 'B1', topic: 'beruf', emoji: '✨', opposite: ['schwach|虚弱的；不足的'], family: ['überzeugen|说服', 'die Überzeugung|信念'] }),
      C.n('die Eignung|—|适合性；资格|Der Test prüft die Eignung der Bewerber.|这项测试检查申请者的适合性。', { level: 'B1', topic: 'beruf', emoji: '✅', collocations: ['die Eignung prüfen|审核适合性', 'die Eignung für eine Stelle|适合某个职位'], family: ['geeignet|适合的', 'sich eignen|适合'] })
    ],
    exercises: [
      choice('面试中被问“你最大的优点是什么”，德语怎么说？', ['Was ist Ihre größte Stärke?', 'Was ist Ihr größter Schaden?', 'Was ist Ihre größte Panne?'], 'Was ist Ihre größte Stärke?', 'Stärke 是优点、长处；Schaden 是损失，Panne 是故障。'),
      order('把句子排好。', 'Die neue Aufgabe ist eine echte Herausforderung.', 'eine echte Herausforderung 作表语，表示“一个真正的挑战”。')
    ]
  });

  C.lesson({
    id: 'B1-U01-03', unit: 'B1-U01', level: 'B1', index: 3, minutes: 10,
    title: '会议与团队协作', titleDe: 'Sitzungen und Zusammenarbeit',
    objectives: ['用德语主持或参与一次会议', '掌握 Tagesordnung、Rückmeldung 等会议词汇', '用 delegieren 表达分配任务'],
    teach: [
      { h: 'Sitzung 与 Tagesordnung', p: 'die Sitzung 是会议（比 Besprechung 更正式）；die Tagesordnung 是议程。开会常用：einen Punkt auf die Tagesordnung setzen（把某项列入议程）。', de: 'Der erste Punkt auf der Tagesordnung ist der Zeitplan.', deZh: '议程上的第一项是时间表。' },
      { h: 'Zusammenarbeit 与 Rückmeldung', p: 'die Zusammenarbeit 是合作；die Rückmeldung 是反馈（口语也说 Feedback）。动词 delegieren 表示授权、分派任务，接第四格：Aufgaben an das Team delegieren。', de: 'Danke für Ihre schnelle Rückmeldung zur Zusammenarbeit.', deZh: '感谢您对合作事项的快速反馈。' }
    ],
    words: [
      C.n('die Sitzung|die Sitzungen|会议|Die Sitzung beginnt morgen um zehn Uhr.|会议明天十点开始。', { level: 'B1', topic: 'beruf', emoji: '🗓️', collocations: ['eine Sitzung leiten|主持会议', 'an einer Sitzung teilnehmen|参加会议'] }),
      C.n('die Tagesordnung|die Tagesordnungen|议程|Bitte lesen Sie die Tagesordnung vorher.|请提前阅读议程。', { level: 'B1', topic: 'beruf', emoji: '📋', collocations: ['auf der Tagesordnung stehen|列入议程', 'einen Punkt auf die Tagesordnung setzen|把一项列入议程'] }),
      C.n('die Zusammenarbeit|—|合作；协作|Eine gute Zusammenarbeit macht das Projekt leichter.|良好的合作让项目更轻松。', { level: 'B1', topic: 'beruf', emoji: '🤝', collocations: ['mit jemandem zusammenarbeiten|与某人合作', 'die Zusammenarbeit verbessern|改善合作'], family: ['zusammenarbeiten|合作'] }),
      C.n('die Rückmeldung|die Rückmeldungen|反馈|Die Rückmeldung der Kunden war sehr hilfreich.|客户的反馈非常有帮助。', { level: 'B1', topic: 'beruf', emoji: '💬', collocations: ['eine Rückmeldung geben|给出反馈', 'schnelle Rückmeldung|及时反馈'], family: ['zurückmelden|反馈'] }),
      C.v('delegieren|delegiert|hat delegiert|分派；授权|Die Chefin möchte einige Aufgaben delegieren.|女上司想分派一些任务。', { level: 'B1', topic: 'beruf', emoji: '📤', collocations: ['Aufgaben delegieren|分派任务', 'Verantwortung delegieren|下放责任'], family: ['die Delegation|代表团；委派'] })
    ],
    exercises: [
      choice('“议程”对应的德语是：', ['die Tagesordnung', 'die Rückerstattung', 'die Laufbahn'], 'die Tagesordnung', 'die Tagesordnung 是会议议程；Rückerstattung 是退款。'),
      order('把句子排好。', 'Die Rückmeldung der Kunden war sehr hilfreich.', '主语 + war + 形容词表语。')
    ]
  });

  C.lesson({
    id: 'B1-U01-04', unit: 'B1-U01', level: 'B1', index: 4, minutes: 10,
    title: '旅行计划与路上问题', titleDe: 'Reiseplanung und Probleme unterwegs',
    objectives: ['说明换乘与路线安排', '处理车次取消、改签与退款', '掌握 Anschluss、Panne 等出行词汇'],
    teach: [
      { h: 'Anschluss 与 Reiseroute', p: 'der Anschluss 是可衔接的下一班车/转乘：Den Anschluss verpassen（错过转乘）；die Reiseroute 是旅行路线。', de: 'Wegen der Verspätung habe ich meinen Anschluss verpasst.', deZh: '因为晚点，我错过了转乘。' },
      { h: 'Panne、umbuchen 与 Rückerstattung', p: 'die Panne 是故障、抛锚（多指车辆）；umbuchen 是不可分动词，意为改签：den Flug umbuchen。die Rückerstattung 是退款：eine Rückerstattung beantragen。', de: 'Der Zug hatte eine Panne, deshalb musste ich den Flug umbuchen.', deZh: '火车出了故障，所以我不得不改签航班。' }
    ],
    words: [
      C.n('der Anschluss|die Anschlüsse|转乘；衔接|Wegen der Verspätung habe ich meinen Anschluss verpasst.|因为晚点，我错过了转乘。', { level: 'B1', topic: 'reise', emoji: '🔁', collocations: ['den Anschluss verpassen|错过转乘', 'einen Anschluss erreichen|赶上转乘'] }),
      C.n('die Reiseroute|die Reiserouten|旅行路线|Auf unserer Reiseroute liegen drei Städte.|我们的旅行路线上有三座城市。', { level: 'B1', topic: 'reise', emoji: '🗺️', collocations: ['eine Reiseroute planen|规划旅行路线', 'auf der Reiseroute liegen|在旅行路线上'] }),
      C.n('die Panne|die Pannen|故障；抛锚|Der Zug hatte eine Panne und kam zu spät.|火车出了故障，晚点了。', { level: 'B1', topic: 'reise', emoji: '🚧', collocations: ['eine Panne haben|发生故障', 'eine Panne beheben|排除故障'], family: ['pannenanfällig|容易出故障的'] }),
      C.v('umbuchen|bucht um|hat umgebucht|改签|Wir müssen den Flug leider umbuchen.|很遗憾我们必须改签航班。', { level: 'B1', topic: 'reise', emoji: '🎫', separable: true, collocations: ['einen Flug umbuchen|改签航班', 'kostenlos umbuchen|免费改签'], family: ['die Umbuchung|改签'] }),
      C.n('die Rückerstattung|die Rückerstattungen|退款|Die Fluggesellschaft hat eine Rückerstattung angeboten.|航空公司提出了退款方案。', { level: 'B1', topic: 'reise', emoji: '💶', collocations: ['eine Rückerstattung beantragen|申请退款', 'Anspruch auf Rückerstattung|有权获得退款'], family: ['zurückerstatten|退还'] })
    ],
    exercises: [
      choice('“Den Anschluss verpassen”是什么意思？', ['错过转乘', '办理退款', '改变路线'], '错过转乘', 'Anschluss 指衔接的下一班车，verpassen 是错过。'),
      choice('“改签航班”最自然的说法是：', ['den Flug umbuchen', 'den Flug einreichen', 'den Flug beheben'], 'den Flug umbuchen', 'umbuchen 就是改签；einreichen 是提交，beheben 是修复。')
    ]
  });

  C.lesson({
    id: 'B1-U01-05', unit: 'B1-U01', level: 'B1', index: 5, minutes: 10,
    title: '住宿与投诉', titleDe: 'Unterkunft und Beschwerden',
    objectives: ['礼貌地提出投诉并说明问题', '描述损坏与缺陷的程度', '要求修复或赔偿'],
    teach: [
      { h: 'Beschwerde 与 Mangel', p: 'die Beschwerde 是投诉、抱怨：eine Beschwerde einreichen（提交投诉）。der Mangel 是缺陷、不足：Es gibt einen Mangel an der Heizung（暖气有问题）。', de: 'Ich möchte eine Beschwerde über das Zimmer einreichen.', deZh: '我想就这个房间提出投诉。' },
      { h: 'Schaden、beheben 与 Entschädigung', p: 'der Schaden 是损失、损坏（复数 die Schäden）；beheben 是修复、排除（不可分动词）：den Schaden beheben。die Entschädigung 是补偿、赔偿：eine Entschädigung verlangen。', de: 'Bitte beheben Sie den Schaden so schnell wie möglich.', deZh: '请尽快修复损坏。' }
    ],
    words: [
      C.n('die Beschwerde|die Beschwerden|投诉|Ich möchte eine Beschwerde über das Zimmer einreichen.|我想就这个房间提出投诉。', { level: 'B1', topic: 'wohnen', emoji: '📝', collocations: ['eine Beschwerde einreichen|提交投诉', 'eine Beschwerde bearbeiten|处理投诉'], family: ['sich beschweren|抱怨；投诉'] }),
      C.n('der Mangel|die Mängel|缺陷；不足|Es gibt einen Mangel an der Heizung.|暖气有一个缺陷。', { level: 'B1', topic: 'wohnen', emoji: '⚠️', collocations: ['einen Mangel beheben|修复缺陷', 'Mängel melden|报告缺陷'], family: ['mangelhaft|有缺陷的'] }),
      C.n('der Schaden|die Schäden|损坏；损失|Der Schaden an der Tür ist nicht groß.|门上的损坏不严重。', { level: 'B1', topic: 'wohnen', emoji: '🔧', collocations: ['einen Schaden melden|报告损坏', 'den Schaden beheben|修复损坏'] }),
      C.v('beheben|behebt|hat behoben|修复；排除|Der Mechaniker kann den Schaden schnell beheben.|机械师能很快修好这个损坏。', { level: 'B1', topic: 'wohnen', emoji: '🧰', collocations: ['einen Fehler beheben|排除故障', 'einen Mangel beheben|修复缺陷'] }),
      C.n('die Entschädigung|die Entschädigungen|补偿；赔偿|Der Vermieter hat eine Entschädigung angeboten.|房东提出了补偿。', { level: 'B1', topic: 'wohnen', emoji: '💰', collocations: ['eine Entschädigung verlangen|要求赔偿', 'eine Entschädigung erhalten|获得补偿'], family: ['entschädigen|补偿'] })
    ],
    exercises: [
      choice('“暖气有缺陷”应说：', ['Es gibt einen Mangel an der Heizung.', 'Es gibt eine Rückmeldung an der Heizung.', 'Es gibt eine Panne an der Heizung.'], 'Es gibt einen Mangel an der Heizung.', 'Mangel 表示缺陷；Rückmeldung 是反馈。'),
      order('把句子排好。', 'Bitte beheben Sie den Schaden so schnell wie möglich.', 'Bitte + 动词放句首构成礼貌请求。')
    ]
  });

  C.lesson({
    id: 'B1-U01-06', unit: 'B1-U01', level: 'B1', index: 6, minutes: 10,
    title: '健康与就医经历', titleDe: 'Gesundheit und Arztbesuch',
    objectives: ['向医生描述症状与病程', '听懂诊断、治疗与康复说明', '了解预防与慢性病的表达'],
    teach: [
      { h: 'Diagnose、Behandlung 与 Genesung', p: 'die Diagnose 是诊断；die Behandlung 是治疗；die Genesung 是康复。描述持续症状常用 seit：Ich habe seit einer Woche Kopfschmerzen.', de: 'Nach der Diagnose begann sofort die Behandlung.', deZh: '诊断之后立即开始了治疗。' },
      { h: 'chronisch 与 Vorsorge', p: 'chronisch 是慢性的：eine chronische Krankheit（慢性病）。die Vorsorge 是预防、体检：zur Vorsorge gehen（去做预防性检查）。', de: 'Bei chronischen Beschwerden ist Vorsorge besonders wichtig.', deZh: '对于慢性不适，预防尤其重要。' }
    ],
    words: [
      C.n('die Diagnose|die Diagnosen|诊断|Nach der Diagnose begann sofort die Behandlung.|诊断后立即开始了治疗。', { level: 'B1', topic: 'gesundheit', emoji: '🩺', collocations: ['eine Diagnose stellen|作出诊断', 'die Diagnose bestätigen|确认诊断'] }),
      C.n('die Behandlung|die Behandlungen|治疗|Die Behandlung hat drei Wochen gedauert.|治疗持续了三周。', { level: 'B1', topic: 'gesundheit', emoji: '💊', collocations: ['eine Behandlung beginnen|开始治疗', 'sich in Behandlung begeben|接受治疗'], family: ['behandeln|治疗；处理'] }),
      C.n('die Genesung|—|康复|Wir wünschen Ihnen eine schnelle Genesung.|祝您早日康复。', { level: 'B1', topic: 'gesundheit', emoji: '🌱', collocations: ['gute Genesung|早日康复', 'die Genesung unterstützen|促进康复'], family: ['genesen|康复'] }),
      C.a('chronisch|慢性的；长期的|Er leidet an chronischen Rückenschmerzen.|他患有慢性背痛。', { level: 'B1', topic: 'gesundheit', emoji: '♻️', collocations: ['chronische Krankheit|慢性病', 'chronische Beschwerden|慢性不适'] }),
      C.n('die Vorsorge|—|预防；预防性检查|Zur Vorsorge geht man einmal im Jahr zum Arzt.|人们每年做一次预防性检查。', { level: 'B1', topic: 'gesundheit', emoji: '🛡️', collocations: ['Vorsorge treffen|采取预防措施', 'zur Vorsorge gehen|去做体检'], family: ['vorsorgen|预先防范'] })
    ],
    exercises: [
      choice('“祝您早日康复”的常用德语是：', ['Gute Genesung!', 'Gute Rückerstattung!', 'Gute Tagesordnung!'], 'Gute Genesung!', 'Genesung 是康复；其他两个词分别是退款和议程。'),
      order('把句子排好。', 'Die Behandlung hat drei Wochen gedauert.', '完成时：hat + 过去分词 gedauert。')
    ]
  });

  C.lesson({
    id: 'B1-U01-07', unit: 'B1-U01', level: 'B1', index: 7, minutes: 10,
    title: '城市办事与官方信件', titleDe: 'Behörden und offizielle Briefe',
    objectives: ['看懂官方通知与期限要求', '提交材料并提出异议', '掌握 Bescheid、Frist、Widerspruch 等词'],
    teach: [
      { h: 'Bescheid 与 Frist', p: 'der Bescheid 是官方通知、决定书；die Frist 是期限：eine Frist einhalten（按期完成）。einreichen 是提交（不可分动词）：Unterlagen einreichen。', de: 'Bitte reichen Sie die Unterlagen innerhalb der Frist ein.', deZh: '请在期限内提交材料。' },
      { h: 'Widerspruch 与 Vollmacht', p: 'der Widerspruch 是异议、反对：Widerspruch einlegen（提出异议）。die Vollmacht 是授权书。die Auflage 是附加条件、要求。', de: 'Gegen den Bescheid kann man Widerspruch einlegen.', deZh: '对这份决定书可以提出异议。' }
    ],
    words: [
      C.n('der Bescheid|die Bescheide|通知；决定书|Der Bescheid kam heute per Post.|这份决定书今天寄到了。', { level: 'B1', topic: 'behoerde', emoji: '📨', collocations: ['einen Bescheid erhalten|收到通知', 'einen Bescheid prüfen|核对决定书'] }),
      C.n('die Vollmacht|die Vollmachten|授权书|Für die Abholung brauchen Sie eine Vollmacht.|领取时需要一份授权书。', { level: 'B1', topic: 'behoerde', emoji: '📜', collocations: ['eine Vollmacht erteilen|出具授权', 'mit Vollmacht handeln|凭授权办理'] }),
      C.v('einreichen|reicht ein|hat eingereicht|提交|Sie müssen den Antrag bis Freitag einreichen.|您必须在周五前提交申请。', { level: 'B1', topic: 'behoerde', emoji: '📥', separable: true, collocations: ['Unterlagen einreichen|提交材料', 'einen Antrag einreichen|提交申请'], family: ['die Einreichung|提交'] }),
      C.n('der Widerspruch|die Widersprüche|异议；矛盾|Gegen den Bescheid kann man Widerspruch einlegen.|对这份决定书可以提出异议。', { level: 'B1', topic: 'behoerde', emoji: '⚖️', collocations: ['Widerspruch einlegen|提出异议', 'im Widerspruch stehen|相矛盾'], family: ['widersprechen|反对；反驳'] }),
      C.n('die Auflage|die Auflagen|附加条件；印数|Der Bescheid enthält eine wichtige Auflage.|这份决定书包含一项重要要求。', { level: 'B1', topic: 'behoerde', emoji: '📋', collocations: ['eine Auflage erfüllen|满足附加条件', 'Auflagen beachten|遵守要求'] })
    ],
    exercises: [
      choice('“在期限内提交材料”最合适的说法是：', ['die Unterlagen innerhalb der Frist einreichen', 'die Unterlagen innerhalb der Frist umbuchen', 'die Unterlagen innerhalb der Frist beheben'], 'die Unterlagen innerhalb der Frist einreichen', 'einreichen 是提交；umbuchen 是改签；beheben 是修复。'),
      choice('对官方决定不满意，可以：', ['Widerspruch einlegen', 'eine Panne haben', 'eine Diagnose stellen'], 'Widerspruch einlegen', 'Widerspruch einlegen 是提出异议。')
    ]
  });

  C.lesson({
    id: 'B1-U01-08', unit: 'B1-U01', level: 'B1', index: 8, minutes: 10,
    title: '童年与学校回忆', titleDe: 'Kindheit und Schulzeit',
    objectives: ['用过去时讲述童年与学校经历', '用 damals 和 Erinnerung 组织叙述', '描述成长与毕业'],
    teach: [
      { h: 'Kindheit 与 Erinnerung', p: 'die Kindheit 是童年；die Erinnerung 是记忆、回忆：eine schöne Erinnerung an ...（关于……的美好回忆）。damals 是“那时候”，常与过去时连用。', de: 'An meine Kindheit habe ich viele schöne Erinnerungen.', deZh: '关于童年，我有很多美好的回忆。' },
      { h: 'Schulabschluss 与 aufwachsen', p: 'der Schulabschluss 是毕业证书、学业结业；aufwachsen 是成长、长大（可分动词，过去分词 aufgewachsen，助动词 sein）：Ich bin auf dem Land aufgewachsen.', de: 'Damals habe ich meinen Schulabschluss gemacht.', deZh: '那时候我拿到了中学毕业证书。' }
    ],
    words: [
      C.n('die Kindheit|—|童年|Meine Kindheit war ruhig und fröhlich.|我的童年平静而快乐。', { level: 'B1', topic: 'biografie', emoji: '🧸', collocations: ['eine schöne Kindheit|美好的童年', 'in der Kindheit|在童年时期'], family: ['das Kind|孩子', 'kindlich|孩子气的'] }),
      C.n('die Erinnerung|die Erinnerungen|记忆；回忆|An meine Kindheit habe ich viele schöne Erinnerungen.|关于童年，我有很多美好的回忆。', { level: 'B1', topic: 'biografie', emoji: '💭', collocations: ['eine Erinnerung an|关于……的回忆', 'Erinnerungen sammeln|收集回忆'], family: ['sich erinnern|想起；记得'] }),
      C.a('damals|那时候；当时|Damals wohnten wir in einem kleinen Dorf.|那时候我们住在一个小村庄。', { level: 'B1', topic: 'zeit', pos: 'adv', emoji: '🕰️', opposite: ['heute|今天；如今'] }),
      C.n('der Schulabschluss|die Schulabschlüsse|学校毕业证书|Damals habe ich meinen Schulabschluss gemacht.|那时候我拿到了中学毕业证书。', { level: 'B1', topic: 'bildung', emoji: '🎓', collocations: ['einen Schulabschluss machen|取得毕业证书', 'ohne Schulabschluss|没有毕业证书'] }),
      C.v('aufwachsen|wächst auf|ist aufgewachsen|成长；长大|Kinder sollen mit viel Natur aufwachsen.|孩子们应该在充满自然的环境中成长。', { level: 'B1', topic: 'biografie', emoji: '🌳', separable: true, collocations: ['auf dem Land aufwachsen|在乡下长大', 'mit Geschwistern aufwachsen|和兄弟姐妹一起长大'] })
    ],
    exercises: [
      choice('“关于童年我有许多美好的回忆”应说：', ['An meine Kindheit habe ich viele schöne Erinnerungen.', 'An meine Kindheit habe ich viele schöne Rückerstattungen.', 'An meine Kindheit habe ich viele schöne Auflagen.'], 'An meine Kindheit habe ich viele schöne Erinnerungen.', 'Erinnerung 是回忆；Rückerstattung 是退款；Auflage 是附加条件。'),
      order('把句子排好。', 'Damals wohnten wir in einem kleinen Dorf.', 'damals 放句首，动词 wohnten 保持在第二位。')
    ]
  });

  C.lesson({
    id: 'B1-U01-09', unit: 'B1-U01', level: 'B1', index: 9, minutes: 10,
    title: '意外与解决问题', titleDe: 'Vorfall, Ursache und Lösung',
    objectives: ['叙述一次意外或故障的经过', '分析原因与后果', '用 verhindern 表达预防'],
    teach: [
      { h: 'Vorfall、Ursache 与 Folge', p: 'der Vorfall 是事件、事故（复数 die Vorfälle）；die Ursache 是原因；die Folge 是后果。叙述时可用：Die Ursache war ... / Als Folge ...', de: 'Die Ursache für den Vorfall war ein technischer Fehler.', deZh: '这起事件的原因是一个技术故障。' },
      { h: 'Notfall 与 verhindern', p: 'der Notfall 是紧急情况、急症：im Notfall die 112 rufen。verhindern 是阻止、预防（不可分动词）：einen Unfall verhindern。', de: 'Mit klaren Regeln kann man viele Unfälle verhindern.', deZh: '有了明确的规则，可以预防很多事故。' }
    ],
    words: [
      C.n('der Vorfall|die Vorfälle|事件；事故|Die Ursache für den Vorfall war ein technischer Fehler.|这起事件的原因是一个技术故障。', { level: 'B1', topic: 'alltag', emoji: '❗', collocations: ['einen Vorfall melden|报告事件', 'die Ursache des Vorfalls|事件原因'] }),
      C.n('die Ursache|die Ursachen|原因|Die Ursache des Problems liegt im alten Kabel.|问题的原因在于旧电线。', { level: 'B1', topic: 'alltag', emoji: '🔍', collocations: ['die Ursache finden|找到原因', 'die Ursache für etwas sein|是某事的原因'], opposite: ['die Folge|后果'], family: ['verursachen|引起；造成'] }),
      C.n('die Folge|die Folgen|后果|Als Folge musste der Zug zwei Stunden warten.|结果火车不得不等了两小时。', { level: 'B1', topic: 'alltag', emoji: '➡️', collocations: ['als Folge|作为后果', 'die Folgen tragen|承担后果'], opposite: ['die Ursache|原因'], family: ['folgen|跟随；导致', 'folglich|因此'] }),
      C.n('der Notfall|die Notfälle|紧急情况；急症|Im Notfall rufen Sie bitte die 112 an.|紧急情况下请拨打 112。', { level: 'B1', topic: 'alltag', emoji: '🚨', collocations: ['im Notfall|在紧急情况下', 'einen Notfall melden|报告紧急情况'], family: ['notwendig|必要的'] }),
      C.v('verhindern|verhindert|hat verhindert|阻止；预防|Mit klaren Regeln kann man viele Unfälle verhindern.|明确的规则可以预防很多事故。', { level: 'B1', topic: 'alltag', emoji: '🛑', collocations: ['einen Unfall verhindern|预防事故', 'ein Problem verhindern|避免问题'], family: ['die Verhinderung|阻止'] })
    ],
    exercises: [
      choice('“Die Ursache für den Vorfall”是什么意思？', ['事件的原因', '事件的后果', '事件的补偿'], '事件的原因', 'Ursache 是原因，Vorfall 是事件。'),
      choice('“Im Notfall rufen Sie die 112 an.” 表示：', ['紧急情况下请拨打 112。', '改签时请拨打 112。', '投诉时请拨打 112。'], '紧急情况下请拨打 112。', 'Notfall 是紧急情况；anrufen 是可分动词，表示打电话。')
    ]
  });

  C.lesson({
    id: 'B1-U01-10', unit: 'B1-U01', level: 'B1', index: 10, minutes: 10,
    title: '综合挑战：讲述一次经历', titleDe: 'Abschluss: Ein Erlebnis erzählen',
    objectives: ['把事件的起因、经过、高潮和结果串成完整叙述', '运用本单元词汇与连接词', '用过去时表达感受与反思'],
    teach: [
      { h: 'Erlebnis、Höhepunkt 与 Schwierigkeit', p: 'das Erlebnis 是经历、见闻；der Höhepunkt 是高潮、顶点；die Schwierigkeit 是困难。讲故事时可以按“起因—经过—高点—结果”的顺序展开。', de: 'Der Höhepunkt des Erlebnisses war die Fahrt auf den Berg.', deZh: '这次经历的高潮是登山之行。' },
      { h: 'überwinden 与 schließlich', p: 'überwinden 是克服（不可分动词）：eine Schwierigkeit überwinden。schließlich 是“最终、终于”，用于叙述结果：Schließlich haben wir eine Lösung gefunden.', de: 'Schließlich haben wir die Schwierigkeit überwunden.', deZh: '最终我们克服了困难。' }
    ],
    words: [
      C.n('das Erlebnis|die Erlebnisse|经历；见闻|Der Höhepunkt des Erlebnisses war die Fahrt auf den Berg.|这次经历的高潮是登山之行。', { level: 'B1', topic: 'biografie', emoji: '🌟', collocations: ['ein unvergessliches Erlebnis|难忘的经历', 'ein Erlebnis schildern|描述一次经历'], family: ['erleben|经历；体验'] }),
      C.n('der Höhepunkt|die Höhepunkte|高潮；顶点|Der Höhepunkt der Reise war der Sonnenaufgang.|旅行的最高潮是日出。', { level: 'B1', topic: 'biografie', emoji: '⛰️', collocations: ['den Höhepunkt erreichen|达到高潮', 'der Höhepunkt einer Reise|旅行的高潮'] }),
      C.n('die Schwierigkeit|die Schwierigkeiten|困难|Am Anfang gab es einige Schwierigkeiten mit der Sprache.|一开始在语言上有些困难。', { level: 'B1', topic: 'alltag', emoji: '🧩', collocations: ['auf Schwierigkeiten stoßen|遇到困难', 'Schwierigkeiten überwinden|克服困难'], family: ['schwierig|困难的'] }),
      C.v('überwinden|überwindet|hat überwunden|克服|Schließlich haben wir die Schwierigkeit überwunden.|最终我们克服了困难。', { level: 'B1', topic: 'alltag', emoji: '🏔️', collocations: ['Angst überwinden|克服恐惧', 'eine Schwierigkeit überwinden|克服困难'] }),
      C.a('schließlich|最终；终于|Schließlich haben wir eine Lösung gefunden.|最终我们找到了解决办法。', { level: 'B1', topic: 'zeit', pos: 'adv', emoji: '🏁', collocations: ['schließlich und endlich|归根结底'] })
    ],
    exercises: [
      choice('“最终我们克服了困难”最自然的说法是：', ['Schließlich haben wir die Schwierigkeit überwunden.', 'Schließlich haben wir die Schwierigkeit umgebucht.', 'Schließlich haben wir die Schwierigkeit eingereicht.'], 'Schließlich haben wir die Schwierigkeit überwunden.', 'überwinden 是克服；umbuchen 是改签；einreichen 是提交。'),
      order('把句子排好。', 'Der Höhepunkt der Reise war der Sonnenaufgang.', '主语 der Höhepunkt + war + 表语 der Sonnenaufgang。')
    ]
  });
})();
