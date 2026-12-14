/* B1 · 单元 2（第 11–20 课）：表达观点——社会、媒体与环境 */
(function () {
  var C = window.PP_CONTENT;
  function order(prompt, answer, explain) { return { type: 'order', prompt: prompt, words: answer.split(' '), answer: answer, explain: explain }; }
  function choice(prompt, options, answer, explain) { return { type: 'choice', prompt: prompt, options: options, answer: answer, explain: explain }; }

  C.unit({
    id: 'B1-U02', level: 'B1', index: 2, title: '表达观点：社会、媒体与环境', titleDe: 'Meinungen äußern: Gesellschaft, Medien und Umwelt',
    theme: '环境与气候、数字生活、媒体新闻、教育、健康、交通、消费、社会与文化、工作观点与辩论。',
    area: 'university',
    objectives: ['就社会、环境、媒体与工作话题表达并支撑个人观点', '用连接词与论证结构组织观点', '理解新闻报道、广告、统计与讨论中的关键信息', '能以礼貌的方式提出异议、回应与总结']
  });

  C.lesson({
    id: 'B1-U02-01', unit: 'B1-U02', level: 'B1', index: 1, minutes: 10,
    title: '环境与气候讨论', titleDe: 'Umwelt und Klima diskutieren',
    objectives: ['讨论气候变化与可持续生活', '用 Verbrauch、Nachhaltigkeit 等词表达观点', '用 verzichten 说明个人选择'],
    teach: [
      { h: 'Klimawandel 与 Nachhaltigkeit', p: 'der Klimawandel 是气候变化；die Nachhaltigkeit 是可持续性。提出观点时可用：Meiner Meinung nach ... / Ich finde, dass ...', de: 'Meiner Meinung nach ist Nachhaltigkeit eine Aufgabe für alle.', deZh: '在我看来，可持续性是所有人的任务。' },
      { h: 'Verbrauch 与 verzichten', p: 'der Verbrauch 是消耗量：Der Verbrauch von Strom steigt. verzichten 常与 auf + 第四格 连用，表示放弃：auf Plastik verzichten（放弃使用塑料）。', de: 'Wir versuchen, auf unnötigen Verbrauch zu verzichten.', deZh: '我们尽量放弃不必要的消耗。' }
    ],
    words: [
      C.n('der Klimawandel|—|气候变化|Der Klimawandel ist eine globale Herausforderung.|气候变化是一个全球性挑战。', { level: 'B1', topic: 'umwelt', emoji: '🌡️', collocations: ['den Klimawandel stoppen|遏制气候变化', 'Folgen des Klimawandels|气候变化的后果'], family: ['das Klima|气候'] }),
      C.n('die Nachhaltigkeit|—|可持续性|Meiner Meinung nach ist Nachhaltigkeit eine Aufgabe für alle.|在我看来，可持续性是所有人的任务。', { level: 'B1', topic: 'umwelt', emoji: '♻️', collocations: ['Nachhaltigkeit fördern|促进可持续性', 'in Sachen Nachhaltigkeit|在可持续方面'], family: ['nachhaltig|可持续的'] }),
      C.n('der Verbrauch|—|消耗；消耗量|Der Verbrauch von Strom ist im Winter höher.|冬天用电量更高。', { level: 'B1', topic: 'umwelt', emoji: '📉', collocations: ['Energieverbrauch senken|降低能耗', 'der Verbrauch von Wasser|水的消耗'], family: ['verbrauchen|消耗'] }),
      C.v('verzichten|verzichtet|hat verzichtet|放弃；不使用|Wir möchten im Alltag auf Plastik verzichten.|我们希望日常生活中不使用塑料。', { level: 'B1', topic: 'umwelt', emoji: '🙅', collocations: ['auf etwas verzichten|放弃某物', 'nicht auf etwas verzichten wollen|不愿放弃某物'], family: ['der Verzicht|放弃'] }),
      C.a('erneuerbar|可再生的|Immer mehr Haushalte nutzen erneuerbare Energie.|越来越多家庭使用可再生能源。', { level: 'B1', topic: 'umwelt', emoji: '🌞', collocations: ['erneuerbare Energie|可再生能源', 'erneuerbare Rohstoffe|可再生原料'] })
    ],
    exercises: [
      choice('“放弃使用塑料”最自然的是：', ['auf Plastik verzichten', 'Plastik einreichen', 'Plastik umbuchen'], 'auf Plastik verzichten', 'auf etwas verzichten = 放弃某物。'),
      order('把句子排好。', 'Der Verbrauch von Strom ist im Winter höher.', '主语 der Verbrauch + ist + 比较级表语 höher。')
    ]
  });

  C.lesson({
    id: 'B1-U02-02', unit: 'B1-U02', level: 'B1', index: 2, minutes: 10,
    title: '科技与数字生活', titleDe: 'Technik und digitaler Alltag',
    objectives: ['讨论数字化与数据保护', '说明科技带来的便利与风险', '掌握 Datenschutz、Algorithmus 等词'],
    teach: [
      { h: 'Digitalisierung 与 Datenschutz', p: 'die Digitalisierung 是数字化；der Datenschutz 是数据保护。讨论科技时常用利弊结构：Ein Vorteil ist ... / Ein Nachteil ist ...', de: 'Die Digitalisierung bringt Vorteile, aber der Datenschutz bleibt wichtig.', deZh: '数字化带来便利，但数据保护仍然重要。' },
      { h: 'speichern 与 Algorithmus', p: 'speichern 是保存、存储：Daten sicher speichern。der Algorithmus 是算法（复数 die Algorithmen）。die Sicherheit 是安全、安全性。', de: 'Der Algorithmus entscheidet, welche Nachrichten wir sehen.', deZh: '算法决定我们看到哪些新闻。' }
    ],
    words: [
      C.n('die Digitalisierung|—|数字化|Die Digitalisierung verändert viele Berufe.|数字化正在改变许多职业。', { level: 'B1', topic: 'technik', emoji: '💻', collocations: ['die Digitalisierung vorantreiben|推进数字化', 'Folgen der Digitalisierung|数字化的影响'], family: ['digital|数字的'] }),
      C.n('der Datenschutz|—|数据保护|Der Datenschutz ist in Europa ein wichtiges Thema.|数据保护在欧洲是一个重要话题。', { level: 'B1', topic: 'technik', emoji: '🔒', collocations: ['Datenschutz beachten|注意数据保护', 'Datenschutz garantieren|保障数据保护'] }),
      C.n('die Sicherheit|die Sicherheiten|安全；安全性|Die Sicherheit der Daten muss garantiert sein.|数据的安全性必须得到保障。', { level: 'B1', topic: 'technik', emoji: '🛡️', collocations: ['Sicherheit gewährleisten|保障安全', 'öffentliche Sicherheit|公共安全'], family: ['sicher|安全的'] }),
      C.v('speichern|speichert|hat gespeichert|保存；存储|Bitte speichern Sie die Datei vor dem Schließen.|关闭前请保存文件。', { level: 'B1', topic: 'technik', emoji: '💾', collocations: ['Daten speichern|保存数据', 'eine Datei speichern|保存文件'], family: ['der Speicher|存储器'] }),
      C.n('der Algorithmus|die Algorithmen|算法|Der Algorithmus schlägt passende Angebote vor.|算法推荐合适的商品。', { level: 'B1', topic: 'technik', emoji: '🧠', collocations: ['ein Algorithmus berechnet|算法计算', 'der Algorithmus entscheidet|算法决定'] })
    ],
    exercises: [
      choice('“关闭前请保存文件”应说：', ['Bitte speichern Sie die Datei vor dem Schließen.', 'Bitte beheben Sie die Datei vor dem Schließen.', 'Bitte umbuchen Sie die Datei vor dem Schließen.'], 'Bitte speichern Sie die Datei vor dem Schließen.', 'speichern 是保存；beheben 是修复；umbuchen 是改签。'),
      order('把句子排好。', 'Der Datenschutz ist in Europa ein wichtiges Thema.', 'in Europa 是地点状语，wichtiges Thema 带形容词词尾 -es。')
    ]
  });

  C.lesson({
    id: 'B1-U02-03', unit: 'B1-U02', level: 'B1', index: 3, minutes: 10,
    title: '媒体与新闻', titleDe: 'Medien und Nachrichten',
    objectives: ['谈论新闻来源与可信度', '用 Schlagzeile、Quelle 等词分析报道', '区分事实与观点'],
    teach: [
      { h: 'Schlagzeile 与 Quelle', p: 'die Schlagzeile 是新闻标题；die Quelle 是来源、消息源。判断报道时可以问：Woher kommt die Information? / Ist die Quelle glaubwürdig?', de: 'Ist diese Nachricht aus einer glaubwürdigen Quelle?', deZh: '这条消息来自可信的来源吗？' },
      { h: 'berichten 与 Sendung', p: 'berichten 是报道（不可分动词），常与 über + 第四格 连用：Die Zeitung berichtet über das Projekt. die Sendung 是节目、播出。', de: 'Die Sendung berichtet über die Lage in der Stadt.', deZh: '这个节目报道了城市里的情况。' }
    ],
    words: [
      C.n('die Schlagzeile|die Schlagzeilen|新闻标题|Die Schlagzeile stand auf der ersten Seite.|这条标题登在第一页。', { level: 'B1', topic: 'medien', emoji: '📰', collocations: ['eine Schlagzeile lesen|读标题', 'in den Schlagzeilen stehen|登上头条'] }),
      C.n('die Quelle|die Quellen|来源；消息源|Eine gute Quelle macht den Text verlässlich.|好的来源让文章更可靠。', { level: 'B1', topic: 'medien', emoji: '🔎', collocations: ['eine Quelle nennen|注明来源', 'aus einer Quelle zitiert werden|引自某一来源'] }),
      C.v('berichten|berichtet|hat berichtet|报道|Die Zeitung berichtet über das Projekt.|报纸报道了这个项目。', { level: 'B1', topic: 'medien', emoji: '📣', collocations: ['über etwas berichten|报道某事', 'ausführlich berichten|详细报道'], family: ['der Bericht|报告；报道'] }),
      C.a('glaubwürdig|可信的；可靠的|Ist diese Nachricht glaubwürdig?|这条消息可信吗？', { level: 'B1', topic: 'medien', emoji: '✅', opposite: ['unglaubwürdig|不可信的'], family: ['die Glaubwürdigkeit|可信度'] }),
      C.n('die Sendung|die Sendungen|节目；播出|Die Sendung beginnt heute Abend um zwanzig Uhr.|节目今晚八点开始。', { level: 'B1', topic: 'medien', emoji: '📺', collocations: ['eine Sendung sehen|看节目', 'im Fernsehen läuft eine Sendung|电视上播出一个节目'] })
    ],
    exercises: [
      choice('“这条消息可信吗？”德语是：', ['Ist diese Nachricht glaubwürdig?', 'Ist diese Nachricht einreichbar?', 'Ist diese Nachricht chronisch?'], 'Ist diese Nachricht glaubwürdig?', 'glaubwürdig = 可信的；einreichbar 是可提交的。'),
      order('把句子排好。', 'Die Zeitung berichtet über das Projekt.', 'berichten über + 第四格，动词在第二位。')
    ]
  });

  C.lesson({
    id: 'B1-U02-04', unit: 'B1-U02', level: 'B1', index: 4, minutes: 10,
    title: '教育与职业培训', titleDe: 'Bildung und Berufsbildung',
    objectives: ['谈论职业培训与教育路径', '比较理论学习和实践培训', '掌握 Qualifikation、Umschulung 等词'],
    teach: [
      { h: 'Lehre 与 Berufsschule', p: 'die Lehre 是学徒培训、职业学习（尤其在手工业、技术领域）；die Berufsschule 是职业学校。德国的双元制培训把企业实践和学校课程结合起来。', de: 'In der Berufsschule lernt man Theorie, im Betrieb die Praxis.', deZh: '在职业学校学理论，在企业学实践。' },
      { h: 'Qualifikation 与 Umschulung', p: 'die Qualifikation 是资历、资格；qualifiziert 是合格的、有资质的。die Umschulung 是转岗培训、再培训：eine Umschulung machen。', de: 'Mit einer Umschulung kann man in einen neuen Beruf wechseln.', deZh: '通过转岗培训可以转入新的职业。' }
    ],
    words: [
      C.n('die Lehre|die Lehren|学徒培训；学说|Nach der Schule begann er eine handwerkliche Lehre.|中学毕业后他开始了手工业学徒培训。', { level: 'B1', topic: 'bildung', emoji: '🔨', collocations: ['eine Lehre machen|做学徒培训', 'in der Lehre sein|在学徒期间'] }),
      C.n('die Qualifikation|die Qualifikationen|资历；资格|Für die Stelle braucht man eine gute Qualifikation.|这个职位需要良好的资历。', { level: 'B1', topic: 'bildung', emoji: '📜', collocations: ['eine Qualifikation erwerben|获得资格', 'berufliche Qualifikation|职业资格'], family: ['qualifiziert|有资质的'] }),
      C.a('qualifiziert|合格的；有资质的|Sie ist für die Aufgabe gut qualifiziert.|她完全胜任这项任务。', { level: 'B1', topic: 'bildung', emoji: '🎓', collocations: ['qualifizierte Mitarbeiter|合格的员工', 'gut qualifiziert sein|有良好资质'] }),
      C.n('die Berufsschule|die Berufsschulen|职业学校|In der Berufsschule lernt man Theorie und Praxis.|在职业学校学习理论与实践。', { level: 'B1', topic: 'bildung', emoji: '🏫', collocations: ['in die Berufsschule gehen|上职业学校', 'die Berufsschule besuchen|就读职业学校'] }),
      C.n('die Umschulung|die Umschulungen|转岗培训；再培训|Mit einer Umschulung kann man in einen neuen Beruf wechseln.|通过转岗培训可以进入新的职业。', { level: 'B1', topic: 'bildung', emoji: '🔄', collocations: ['eine Umschulung machen|参加转岗培训', 'sich umschulen lassen|接受转岗培训'], family: ['umschulen|转岗培训'] })
    ],
    exercises: [
      choice('“职业学校”德语是：', ['die Berufsschule', 'die Rückerstattung', 'die Schlagzeile'], 'die Berufsschule', 'Berufsschule 是职业学校；Schlagzeile 是新闻标题。'),
      order('把句子排好。', 'Für die Stelle braucht man eine gute Qualifikation.', 'für + 第四格；man braucht + 第四格宾语。')
    ]
  });

  C.lesson({
    id: 'B1-U02-05', unit: 'B1-U02', level: 'B1', index: 5, minutes: 10,
    title: '健康与生活方式', titleDe: 'Gesundheit und Lebensstil',
    objectives: ['讨论压力、睡眠与休息的重要性', '用 ausgewogen 描述均衡的生活方式', '表达健康建议'],
    teach: [
      { h: 'Stress 与 Schlafmangel', p: 'der Stress 是压力（口语常说 Ich habe Stress）；der Schlafmangel 是睡眠不足。长期的压力和缺觉会影响健康。', de: 'Zu viel Stress und Schlafmangel führen zu Problemen.', deZh: '过多压力和睡眠不足会导致问题。' },
      { h: 'ausgewogen 与 sich erholen', p: 'ausgewogen 是均衡的、平衡的：eine ausgewogene Ernährung（均衡饮食）。sich erholen 是恢复、休息（反身动词）：Nach der Arbeit muss ich mich erholen. die Erholung 是休息、康复。', de: 'Eine ausgewogene Ernährung und genug Erholung halten gesund.', deZh: '均衡饮食和充足休息让人保持健康。' }
    ],
    words: [
      C.n('der Stress|—|压力|Zu viel Stress kann krank machen.|过多压力会让人生病。', { level: 'B1', topic: 'gesundheit', emoji: '😰', collocations: ['Stress haben|有压力', 'Stress abbauen|缓解压力'], family: ['stressig|有压力的'] }),
      C.n('der Schlafmangel|—|睡眠不足|Schlafmangel führt zu Konzentrationsproblemen.|睡眠不足会导致注意力问题。', { level: 'B1', topic: 'gesundheit', emoji: '🥱', collocations: ['unter Schlafmangel leiden|受睡眠不足困扰', 'Schlafmangel vermeiden|避免睡眠不足'], family: ['der Schlaf|睡眠'] }),
      C.a('ausgewogen|均衡的；平衡的|Eine ausgewogene Ernährung hält gesund.|均衡饮食保持健康。', { level: 'B1', topic: 'gesundheit', emoji: '⚖️', collocations: ['ausgewogene Ernährung|均衡饮食', 'ausgewogene Balance|均衡的平衡'], family: ['sich ausgleichen|平衡'] }),
      C.v('sich erholen|erholt sich|hat sich erholt|恢复；休息|Nach dem Sport muss ich mich erholen.|运动后我必须休息恢复。', { level: 'B1', topic: 'gesundheit', emoji: '😌', collocations: ['sich gut erholen|好好恢复', 'sich von der Arbeit erholen|从工作中恢复'], family: ['die Erholung|休息；康复'] }),
      C.n('die Erholung|—|休息；恢复|Im Urlaub steht die Erholung im Vordergrund.|度假时休息最重要。', { level: 'B1', topic: 'gesundheit', emoji: '🏖️', collocations: ['Erholung brauchen|需要休息', 'zur Erholung fahren|去休养'] })
    ],
    exercises: [
      choice('“均衡饮食”德语是：', ['ausgewogene Ernährung', 'chronische Diagnose', 'gute Rückmeldung'], 'ausgewogene Ernährung', 'ausgewogen 是均衡的；Ernährung 是饮食。'),
      choice('“Zu viel Stress”是什么意思？', ['过多压力', '太多睡眠', '过多补偿'], '过多压力', 'Stress 是压力；Schlaf 才是睡眠。')
    ]
  });

  C.lesson({
    id: 'B1-U02-06', unit: 'B1-U02', level: 'B1', index: 6, minutes: 10,
    title: '城市与交通', titleDe: 'Stadt und Verkehr',
    objectives: ['讨论城市交通与环境的关系', '描述堵车、施工与出行方式', '为交通话题提出建议'],
    teach: [
      { h: 'Verkehr 与 Stau', p: 'der Verkehr 是交通、车流；der Stau 是堵车（在堵车里：im Stau stehen）。der Berufsverkehr 是上下班高峰交通。', de: 'Im Berufsverkehr steht man oft im Stau.', deZh: '上下班高峰期常常堵车。' },
      { h: 'Baustelle、Fußgänger 与 Verkehrsmittel', p: 'die Baustelle 是工地、施工路段；der Fußgänger 是行人（复数 die Fußgänger）；das Verkehrsmittel 是交通工具。描述建议时可用：Man sollte mehr ... nutzen.', de: 'Wegen einer Baustelle müssen Fußgänger einen Umweg gehen.', deZh: '因为施工，行人必须绕路。' }
    ],
    words: [
      C.n('der Verkehr|—|交通；车流|Der Verkehr in der Innenstadt ist heute dicht.|今天市中心的交通很拥挤。', { level: 'B1', topic: 'verkehr', emoji: '🚦', collocations: ['den Verkehr entlasten|缓解交通', 'öffentlicher Verkehr|公共交通'], family: ['verkehren|来往；行驶'] }),
      C.n('die Baustelle|die Baustellen|工地；施工路段|Wegen einer Baustelle ist die Straße gesperrt.|由于施工，这条路被封了。', { level: 'B1', topic: 'verkehr', emoji: '🚧', collocations: ['wegen einer Baustelle|由于施工', 'eine Baustelle einrichten|设置工地'] }),
      C.n('der Berufsverkehr|—|上下班高峰交通|Im Berufsverkehr braucht der Bus viel länger.|上下班高峰期公交车要开很久。', { level: 'B1', topic: 'verkehr', emoji: '🚌', collocations: ['im Berufsverkehr|在上下班高峰', 'Berufsverkehr vermeiden|避开高峰交通'] }),
      C.n('der Fußgänger|die Fußgänger|行人|Fußgänger sollten den Zebrastreifen benutzen.|行人应该使用斑马线。', { level: 'B1', topic: 'verkehr', emoji: '🚶', collocations: ['Fußgängerzone|步行街', 'als Fußgänger unterwegs sein|作为行人出行'] }),
      C.n('das Verkehrsmittel|die Verkehrsmittel|交通工具|Das Fahrrad ist ein umweltfreundliches Verkehrsmittel.|自行车是一种环保的交通工具。', { level: 'B1', topic: 'verkehr', emoji: '🚲', collocations: ['öffentliche Verkehrsmittel|公共交通工具', 'ein Verkehrsmittel nutzen|使用交通工具'] })
    ],
    exercises: [
      choice('“Im Berufsverkehr steht man oft im Stau.” 的意思最接近：', ['上下班高峰期常常堵车。', '上下班高峰期地铁很空。', '施工时行人要绕路。'], '上下班高峰期常常堵车。', 'Berufsverkehr 是通勤高峰；im Stau stehen 是堵车。'),
      order('把句子排好。', 'Das Fahrrad ist ein umweltfreundliches Verkehrsmittel.', 'ein umweltfreundliches Verkehrsmittel 作表语，形容词词尾 -es。')
    ]
  });

  C.lesson({
    id: 'B1-U02-07', unit: 'B1-U02', level: 'B1', index: 7, minutes: 10,
    title: '消费与广告', titleDe: 'Konsum und Werbung',
    objectives: ['分析广告与购买决定', '用 Preisvergleich、Verpackung 等词谈购物', '表达理性消费的建议'],
    teach: [
      { h: 'Kaufentscheidung 与 Konsum', p: 'die Kaufentscheidung 是购买决定；der Konsum 是消费。广告会影响购买决定：Werbung beeinflusst unsere Kaufentscheidung.', de: 'Werbung beeinflusst unsere Kaufentscheidung stärker als wir denken.', deZh: '广告对我们购买决定的影响比我们想的更大。' },
      { h: 'Preisvergleich 与 Retoure', p: 'der Preisvergleich 是比价；die Verpackung 是包装；die Retoure 是退货（常指网购退回商品）：eine Retoure schicken。', de: 'Ein Preisvergleich hilft, bevor man online bestellt.', deZh: '下单前比价很有帮助。' }
    ],
    words: [
      C.n('die Kaufentscheidung|die Kaufentscheidungen|购买决定|Werbung beeinflusst unsere Kaufentscheidung stärker als wir denken.|广告对我们购买决定的影响比我们想的更大。', { level: 'B1', topic: 'konsum', emoji: '🛍️', collocations: ['eine Kaufentscheidung treffen|做出购买决定', 'die Kaufentscheidung beeinflussen|影响购买决定'], family: ['kaufen|购买', 'die Entscheidung|决定'] }),
      C.n('der Konsum|—|消费|Der Konsum von Zucker ist gestiegen.|糖的消费量上升了。', { level: 'B1', topic: 'konsum', emoji: '🛒', collocations: ['Konsum steigern|增加消费', 'bewusster Konsum|理性消费'], family: ['konsumieren|消费'] }),
      C.n('der Preisvergleich|die Preisvergleiche|比价|Ein Preisvergleich hilft beim Sparen.|比价有助于省钱。', { level: 'B1', topic: 'konsum', emoji: '🔍', collocations: ['einen Preisvergleich machen|进行比价', 'Preisvergleich nutzen|使用比价'] }),
      C.n('die Verpackung|die Verpackungen|包装|Die Verpackung kann man im Supermarkt zurückgeben.|包装可以在超市退还。', { level: 'B1', topic: 'konsum', emoji: '📦', collocations: ['die Verpackung öffnen|打开包装', 'ohne Verpackung kaufen|散装购买'] }),
      C.n('die Retoure|die Retouren|退货|Bei einer Retoure schickt man die Ware zurück.|退货时把商品寄回去。', { level: 'B1', topic: 'konsum', emoji: '↩️', collocations: ['eine Retoure schicken|寄回退货', 'die Retoure kostenlos machen|免费退货'] })
    ],
    exercises: [
      choice('网购前“比价”德语是：', ['einen Preisvergleich machen', 'eine Retoure schicken', 'eine Diagnose stellen'], 'einen Preisvergleich machen', 'Preisvergleich 是比价；Retoure 是退货。'),
      order('把句子排好。', 'Die Verpackung kann man im Supermarkt zurückgeben.', '情态动词 kann + 第二位，动词原形 zurückgeben 放句末。')
    ]
  });

  C.lesson({
    id: 'B1-U02-08', unit: 'B1-U02', level: 'B1', index: 8, minutes: 10,
    title: '文化与社会', titleDe: 'Kultur und Gesellschaft',
    objectives: ['讨论社会多元与融合', '用 Vielfalt、Toleranz 等词表达观点', '理解社会凝聚力相关表达'],
    teach: [
      { h: 'Gesellschaft 与 Vielfalt', p: 'die Gesellschaft 是社会；die Vielfalt 是多样性。谈社会时可以提出例子：In einer vielfältigen Gesellschaft leben Menschen mit verschiedenen Hintergründen zusammen.', de: 'Vielfalt bereichert unser Zusammenleben.', deZh: '多样性丰富了我们的共同生活。' },
      { h: 'Toleranz、Integration 与 Zusammenhalt', p: 'die Toleranz 是宽容；die Integration 是融合、融入：Integration beginnt mit Sprache und Arbeit。der Zusammenhalt 是凝聚力、团结。', de: 'In schwierigen Zeiten ist der Zusammenhalt besonders wichtig.', deZh: '困难时期团结尤其重要。' }
    ],
    words: [
      C.n('die Gesellschaft|die Gesellschaften|社会|Die Gesellschaft wird immer bunter.|社会变得越来越多元。', { level: 'B1', topic: 'gesellschaft', emoji: '🌍', collocations: ['in der Gesellschaft|在社会中', 'die moderne Gesellschaft|现代社会'], family: ['gesellschaftlich|社会的'] }),
      C.n('die Vielfalt|—|多样性|Vielfalt bereichert unser Zusammenleben.|多样性丰富了我们的共同生活。', { level: 'B1', topic: 'gesellschaft', emoji: '🌈', collocations: ['kulturelle Vielfalt|文化多样性', 'Vielfalt fördern|促进多样性'], family: ['vielfältig|多样的'] }),
      C.n('die Toleranz|—|宽容|Toleranz ist die Grundlage des Zusammenlebens.|宽容是共同生活的基础。', { level: 'B1', topic: 'gesellschaft', emoji: '🤲', collocations: ['Toleranz zeigen|表现出宽容', 'Toleranz gegenüber anderen|对他人的宽容'], family: ['tolerant|宽容的', 'tolerieren|容忍'] }),
      C.n('die Integration|die Integrationen|融合；融入|Integration beginnt mit Sprache und Arbeit.|融合从语言和工作开始。', { level: 'B1', topic: 'gesellschaft', emoji: '🧩', collocations: ['Integration fördern|促进融合', 'gelungene Integration|成功的融入'], family: ['integrieren|整合；融入'] }),
      C.n('der Zusammenhalt|—|凝聚力；团结|In schwierigen Zeiten ist Zusammenhalt wichtig.|困难时期团结很重要。', { level: 'B1', topic: 'gesellschaft', emoji: '🤝', collocations: ['sozialer Zusammenhalt|社会凝聚力', 'Zusammenhalt stärken|增强团结'], family: ['zusammenhalten|团结在一起'] })
    ],
    exercises: [
      choice('“多样性丰富了我们的共同生活”应说：', ['Vielfalt bereichert unser Zusammenleben.', 'Vielfalt verhindert unser Zusammenleben.', 'Vielfalt speichert unser Zusammenleben.'], 'Vielfalt bereichert unser Zusammenleben.', 'bereichern 是丰富；verhindern 是阻止；speichern 是保存。'),
      choice('“Zusammenhalt”是什么意思？', ['凝聚力；团结', '退货', '诊断'], '凝聚力；团结', 'Zusammenhalt 来自 zusammenhalten，表示团结、凝聚力。')
    ]
  });

  C.lesson({
    id: 'B1-U02-09', unit: 'B1-U02', level: 'B1', index: 9, minutes: 10,
    title: '工作与个人观点', titleDe: 'Arbeit und Meinung',
    objectives: ['讨论工作条件、薪酬与发展机会', '用 Betrieb、Gewerkschaft 等词描述职场', '表达对工作与生活平衡的看法'],
    teach: [
      { h: 'Betrieb 与 Arbeitsbedingungen', p: 'der Betrieb 是企业、工厂（也指运营中的单位）；die Arbeitsbedingungen（复数）是工作条件。die Gewerkschaft 是工会，代表雇员与雇主谈判。', de: 'Die Arbeitsbedingungen in dem Betrieb haben sich verbessert.', deZh: '这家企业的工作条件改善了。' },
      { h: 'Aufstieg 与 Balance', p: 'der Aufstieg 是晋升、上升：Chancen auf einen Aufstieg haben。die Balance 是平衡：eine gute Balance zwischen Arbeit und Freizeit（工作与休闲之间的良好平衡）。', de: 'Eine gute Balance zwischen Arbeit und Freizeit ist wichtig.', deZh: '工作与休闲之间良好的平衡很重要。' }
    ],
    words: [
      C.n('der Betrieb|die Betriebe|企业；工厂|Der Betrieb hat über hundert Mitarbeiter.|这家企业有一百多名员工。', { level: 'B1', topic: 'beruf', emoji: '🏭', collocations: ['in einem Betrieb arbeiten|在一家企业工作', 'der Betrieb läuft gut|企业运营良好'], family: ['betreiben|经营；运营'] }),
      C.n('die Arbeitsbedingungen|die Arbeitsbedingungen|工作条件|Die Arbeitsbedingungen in dem Betrieb sind gut.|这家企业的工作条件很好。', { level: 'B1', topic: 'beruf', emoji: '📊', collocations: ['gute Arbeitsbedingungen|良好的工作条件', 'Arbeitsbedingungen verbessern|改善工作条件'], family: ['die Arbeit|工作', 'die Bedingung|条件'] }),
      C.n('die Gewerkschaft|die Gewerkschaften|工会|Die Gewerkschaft verhandelt über höhere Löhne.|工会就提高工资进行谈判。', { level: 'B1', topic: 'beruf', emoji: '✊', collocations: ['Mitglied einer Gewerkschaft|工会成员', 'die Gewerkschaft vertritt die Arbeitnehmer|工会代表雇员'] }),
      C.n('der Aufstieg|die Aufstiege|晋升；上升|Mit Weiterbildung steigen die Chancen auf einen Aufstieg.|通过进修，晋升机会会增加。', { level: 'B1', topic: 'beruf', emoji: '📈', collocations: ['Chancen auf einen Aufstieg|晋升机会', 'der berufliche Aufstieg|职业晋升'], family: ['aufsteigen|上升；晋升'] }),
      C.n('die Balance|—|平衡|Eine gute Balance zwischen Arbeit und Freizeit ist wichtig.|工作与休闲之间良好的平衡很重要。', { level: 'B1', topic: 'beruf', emoji: '⚖️', collocations: ['die Balance halten|保持平衡', 'Balance zwischen Arbeit und Familie|工作与家庭的平衡'] })
    ],
    exercises: [
      choice('“工会”对应的德语是：', ['die Gewerkschaft', 'die Gesellschaft', 'die Vollmacht'], 'die Gewerkschaft', 'Gewerkschaft 是工会；Vollmacht 是授权书。'),
      order('把句子排好。', 'Die Arbeitsbedingungen in dem Betrieb sind gut.', '主语 + sind + 形容词表语 gut。')
    ]
  });

  C.lesson({
    id: 'B1-U02-10', unit: 'B1-U02', level: 'B1', index: 10, minutes: 10,
    title: '综合挑战：表达并论证观点', titleDe: 'Abschluss: Meinung begründen und diskutieren',
    objectives: ['清楚陈述立场并给出理由', '用 Einwand、Standpunkt 等进行讨论', '用 einerseits/andererseits 平衡论证'],
    teach: [
      { h: 'Standpunkt 与 Argument', p: 'der Standpunkt 是立场、观点；das Argument 是论据、理由。表达观点时可以：Ich stehe auf dem Standpunkt, dass ... / Ein wichtiges Argument dafür ist ...', de: 'Dieses Argument überzeugt mich nicht.', deZh: '这个论据说服不了我。' },
      { h: 'überzeugen 与 Einwand', p: 'überzeugen 是说服（不可分动词）：Seine Argumente können mich überzeugen。der Einwand 是异议、反驳：Gegen den Vorschlag gibt es einen Einwand。einerseits ... andererseits ... 表示“一方面……另一方面……”。', de: 'Einerseits ist die Arbeit interessant, andererseits sehr stressig.', deZh: '一方面这份工作很有趣，另一方面压力很大。' }
    ],
    words: [
      C.n('der Standpunkt|die Standpunkte|立场；观点|Ich verstehe Ihren Standpunkt, sehe es aber anders.|我理解您的立场，但看法不同。', { level: 'B1', topic: 'diskussion', emoji: '🧭', collocations: ['auf dem Standpunkt stehen|持某种立场', 'den Standpunkt vertreten|坚持立场'] }),
      C.n('das Argument|die Argumente|论据；理由|Dieses Argument überzeugt mich nicht.|这个论据说服不了我。', { level: 'B1', topic: 'diskussion', emoji: '💡', collocations: ['ein starkes Argument|有力的论据', 'Argumente sammeln|收集论据'], family: ['argumentieren|论证'] }),
      C.v('überzeugen|überzeugt|hat überzeugt|说服；使信服|Seine Argumente können mich überzeugen.|他的论据能说服我。', { level: 'B1', topic: 'diskussion', emoji: '🎯', collocations: ['jemanden überzeugen|说服某人', 'überzeugt sein|确信'], family: ['überzeugend|有说服力的'] }),
      C.n('der Einwand|die Einwände|异议；反驳|Gegen diesen Vorschlag gibt es einen Einwand.|对这个建议有一条异议。', { level: 'B1', topic: 'diskussion', emoji: '✋', collocations: ['einen Einwand erheben|提出异议', 'einen Einwand akzeptieren|接受异议'], family: ['einwenden|提出异议'] }),
      C.a('einerseits|一方面|Einerseits ist die Arbeit interessant, andererseits sehr stressig.|一方面这份工作很有趣，另一方面压力很大。', { level: 'B1', topic: 'diskussion', pos: 'adv', emoji: '⇄', collocations: ['einerseits ... andererseits ...|一方面……另一方面……'] })
    ],
    exercises: [
      choice('“Gegen diesen Vorschlag gibt es einen Einwand.” 的意思是：', ['对这个建议有一条异议。', '这个建议得到了补偿。', '这个建议被保存下来了。'], '对这个建议有一条异议。', 'Einwand 是异议；gegen + 第四格 表示“反对、针对”。'),
      order('把句子排好。', 'Einerseits ist die Arbeit interessant, andererseits sehr stressig.', 'einerseits ... andererseits ... 是对比结构，动词在第一位后保持第二位。')
    ]
  });
})();
