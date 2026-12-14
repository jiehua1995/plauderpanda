/* A1 · 单元 9–10（第 121–140 课） */
(function () {
  var C = window.PP_CONTENT;

  /* ===================== 单元 9 ===================== */
  C.unit({
    id: 'A1-U09', level: 'A1', index: 9, title: '朋友与生活', titleDe: 'Freunde und Freizeit',
    theme: '兴趣、邀请、天气、节日、周末、完成时入门与消息。',
    area: 'community',
    objectives: ['邀请朋友并接受/拒绝', '聊天气与周末', '用完成时描述昨天']
  });

  C.lesson({
    id: 'A1-U09-01', unit: 'A1-U09', level: 'A1', index: 1, minutes: 8,
    title: '兴趣爱好', titleDe: 'Hobbys',
    objectives: ['说出兴趣爱好', '用 gern 表达喜好', '问对方的爱好'],
    teach: [
      { h: '爱好 + gern', p: 'Was machst du gern?（你喜欢做什么？）Ich lese gern, ich schwimme gern und ich spiele gern Fußball. gern 放在动词后。', de: 'Mein Hobby ist Musik. Ich höre gern Musik.', deZh: '我的爱好是音乐。我喜欢听音乐。' }
    ],
    words: [
      C.n('das Hobby|die Hobbys|爱好|Mein Hobby ist Lesen.|我的爱好是阅读。', { level: 'A1', topic: 'freizeit', emoji: '🎨' }),
      C.v('lesen|liest|hat gelesen|阅读|Ich lese gern Romane.|我喜欢读小说。', { level: 'A1', topic: 'freizeit' }),
      C.v('schwimmen|schwimmt|ist geschwommen|游泳|Ich schwimme jeden Sonntag.|我每周日游泳。', { level: 'A1', topic: 'freizeit', emoji: '🏊' }),
      C.v('spielen|spielt|hat gespielt|玩；演奏|Wir spielen Fußball.|我们踢足球。', { level: 'A1', topic: 'freizeit' }),
      C.n('das Konzert|die Konzerte|音乐会|Das Konzert ist am Samstag.|音乐会周六举行。', { level: 'A1', topic: 'freizeit', emoji: '🎵' }),
      C.p('Was machst du gern?|你喜欢做什么？|Was machst du gern in deiner Freizeit?|你空闲时喜欢做什么？', { level: 'A1', topic: 'freizeit' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Ich lese gern Bücher.', 'Ich gern lese Bücher.', 'Ich lese Bücher gern.'], answer: 'Ich lese gern Bücher.', explain: 'gern 通常紧跟在变位动词后。' },
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: 'Er ___ gern Fußball.', options: ['spielt', 'spielst', 'spielen'], answer: 'spielt', explain: '第三人称单数 spielt。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-02', unit: 'A1-U09', level: 'A1', index: 2, minutes: 8,
    title: '邀请', titleDe: 'Einladung',
    objectives: ['发出邀请', '说带什么', '确认时间地点'],
    teach: [
      { h: '邀请表达', p: 'Hast du Lust, am Samstag ins Kino zu gehen?（周六想去看电影吗？）Ich lade dich zu meiner Party ein.（我邀请你参加我的聚会。）Bring bitte einen Salat mit.（请带一份沙拉。）', de: 'Ich möchte dich zum Essen einladen.', deZh: '我想请你吃饭。' }
    ],
    words: [
      C.v('einladen|lädt ein|hat eingeladen|邀请|Ich lade dich ein.|我邀请你。', { level: 'A1', topic: 'kommunikation', separable: true }),
      C.n('die Einladung|die Einladungen|邀请|Danke für die Einladung!|谢谢邀请！', { level: 'A1', topic: 'kommunikation', emoji: '💌' }),
      C.v('mitbringen|bringt mit|hat mitgebracht|带来|Bring bitte einen Salat mit.|请带一份沙拉。', { level: 'A1', topic: 'kommunikation', separable: true }),
      C.n('die Lust|—|兴趣；兴致|Hast du Lust?|你有兴趣吗？', { level: 'A1', topic: 'gefuehle', emoji: '😃' }),
      C.p('Hast du Lust?|你想去吗？|Hast du Lust auf einen Kaffee?|想喝杯咖啡吗？', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我邀请你参加我的聚会”最自然的是：', sentenceDe: 'Ich lade dich zu meiner Party ___ .', options: ['ein', 'an', 'auf'], answer: 'ein', explain: '可分动词 einladen 的前缀 ein 放句末。' },
      { type: 'choice', prompt: '“请带一份沙拉”正确的是：', sentenceDe: '___ bitte einen Salat ___ .', options: ['Bring ... mit', 'Bring mit ... —', 'Mitbring ... —'], answer: 'Bring ... mit', explain: 'mitbringen 是可分动词：Bring bitte einen Salat mit.' }
    ]
  });

  C.lesson({
    id: 'A1-U09-03', unit: 'A1-U09', level: 'A1', index: 3, minutes: 8,
    title: '接受与拒绝', titleDe: 'Zusagen und absagen',
    objectives: ['礼貌接受邀请', '委婉拒绝', '给出替代方案'],
    teach: [
      { h: '接受与拒绝', p: 'Ja, gerne!（好呀！）Das ist eine gute Idee.（好主意。）Leider kann ich nicht, ich habe schon etwas vor.（很遗憾不行，我已经有安排了。）Schade! Vielleicht beim nächsten Mal.（真可惜！下次吧。）', de: 'Ja, gerne. Wann treffen wir uns?', deZh: '好啊。我们什么时候见？' }
    ],
    words: [
      C.p('Ja, gerne!|好呀！|Ja, gerne! Wann denn?|好呀！什么时候？', { level: 'A1', topic: 'kommunikation', emoji: '🙌' }),
      C.p('Schade!|真可惜！|Schade, dass du nicht kommen kannst.|你不能来真可惜。', { level: 'A1', topic: 'kommunikation', emoji: '😢' }),
      C.p('Ich habe schon etwas vor|我已经有安排了|Leider nicht, ich habe schon etwas vor.|很遗憾不行，我已经有安排了。', { level: 'A1', topic: 'kommunikation' }),
      C.p('Das ist eine gute Idee|这是个好主意|Das ist eine gute Idee!|这是个好主意！', { level: 'A1', topic: 'kommunikation' }),
      C.p('Beim nächsten Mal|下次吧|Schade! Beim nächsten Mal.|可惜！下次吧。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '朋友邀请你，你欣然同意：', sentenceDe: '___ , ich komme gern!', options: ['Ja, gerne', 'Leider nicht', 'Schade'], answer: 'Ja, gerne', explain: 'Ja, gerne 表示愉快接受。' },
      { type: 'choice', prompt: '礼貌拒绝并说明已有安排：', sentenceDe: 'Leider nicht, ich habe ___ etwas vor.', options: ['schon', 'noch', 'erst'], answer: 'schon', explain: 'schon etwas vorhaben 表示已经有安排。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-04', unit: 'A1-U09', level: 'A1', index: 4, minutes: 8,
    title: '天气', titleDe: 'Wetter',
    objectives: ['说出天气状况', '用 es ist / es regnet', '聊周末天气'],
    teach: [
      { h: '天气表达', p: 'Wie ist das Wetter? — Es ist sonnig / kalt / warm. Es regnet. Es schneit. Der Wind ist stark. 天气句常用 es 作形式主语。', de: 'Wie ist das Wetter morgen? — Es regnet und es ist kalt.', deZh: '明天天气如何？——下雨，而且很冷。' }
    ],
    words: [
      C.n('das Wetter|—|天气|Das Wetter ist schön.|天气很好。', { level: 'A1', topic: 'natur', emoji: '🌤️' }),
      C.a('sonnig|晴朗的|Es ist sonnig.|天气晴朗。', { level: 'A1', topic: 'natur', emoji: '☀️' }),
      C.v('regnen|regnet|hat geregnet|下雨|Es regnet heute.|今天下雨。', { level: 'A1', topic: 'natur', emoji: '🌧️' }),
      C.a('warm|暖和的|Es ist warm.|天气暖和。', { level: 'A1', topic: 'natur', emoji: '🌡️' }),
      C.a('kalt|冷的|Es ist kalt.|天气冷。', { level: 'A1', topic: 'natur', emoji: '🥶' }),
      C.n('der Wind|die Winde|风|Der Wind ist stark.|风很大。', { level: 'A1', topic: 'natur', emoji: '💨' })
    ],
    exercises: [
      { type: 'choice', prompt: '“下雨了”正确的是：', sentenceDe: '', options: ['Es regnet.', 'Es ist regnen.', 'Der Regen ist.'], answer: 'Es regnet.', explain: '天气动词用 es：Es regnet.' },
      { type: 'listen', audio: 'Morgen ist es sonnig und warm.', prompt: '听天气，明天天气如何？', options: ['晴且暖', '下雨且冷', '有风且冷'], answer: '晴且暖', explain: 'sonnig 晴朗，warm 暖和。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-05', unit: 'A1-U09', level: 'A1', index: 5, minutes: 8,
    title: '节日与庆祝', titleDe: 'Feste',
    objectives: ['说出德国常见节日', '送生日祝福', '聊庆祝方式'],
    teach: [
      { h: '节日与祝福', p: 'Weihnachten（圣诞节）、Ostern（复活节）、der Geburtstag（生日）。祝福：Frohe Weihnachten! Frohe Ostern! Herzlichen Glückwunsch zum Geburtstag!（生日快乐！）', de: 'Herzlichen Glückwunsch zum Geburtstag!', deZh: '生日快乐！' }
    ],
    words: [
      C.w({ id: 'n.weihnachten', de: 'Weihnachten', pos: 'noun', g: '', pl: '—', zh: '圣诞节', ex: 'Weihnachten ist im Dezember.', exZh: '圣诞节在十二月。', level: 'A1', topic: 'kultur', emoji: '🎄' }),
      C.w({ id: 'n.ostern', de: 'Ostern', pos: 'noun', g: '', pl: '—', zh: '复活节', ex: 'Ostern ist im Frühling.', exZh: '复活节在春天。', level: 'A1', topic: 'kultur', emoji: '🐰' }),
      C.n('der Geburtstag|die Geburtstage|生日|Mein Geburtstag ist im Mai.|我的生日在五月。', { level: 'A1', topic: 'kultur', emoji: '🎂' }),
      C.v('feiern|feiert|hat gefeiert|庆祝|Wir feiern heute.|我们今天庆祝。', { level: 'A1', topic: 'kultur' }),
      C.n('das Geschenk|die Geschenke|礼物|Das Geschenk ist für dich.|这是给你的礼物。', { level: 'A1', topic: 'kultur', emoji: '🎁' }),
      C.n('die Tradition|die Traditionen|传统|Das ist eine deutsche Tradition.|这是德国的传统。', { level: 'A1', topic: 'kultur', emoji: '🕯️' })
    ],
    exercises: [
      { type: 'choice', prompt: '“生日快乐！”正确的是：', sentenceDe: '', options: ['Herzlichen Glückwunsch zum Geburtstag!', 'Frohe Geburtstag!', 'Guten Geburtstag!'], answer: 'Herzlichen Glückwunsch zum Geburtstag!', explain: '这是德语标准生日祝福。' },
      { type: 'choice', prompt: '圣诞节是：', sentenceDe: '___ ist im Dezember.', options: ['Weihnachten', 'Ostern', 'Silvester'], answer: 'Weihnachten', explain: 'Weihnachten 在十二月；Ostern 在春季。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-06', unit: 'A1-U09', level: 'A1', index: 6, minutes: 8,
    title: '周末活动', titleDe: 'Am Wochenende',
    objectives: ['说出周末活动', '提出建议', '约朋友见面'],
    teach: [
      { h: '周末建议', p: 'Was machst du am Wochenende?（你周末做什么？）Wir machen einen Ausflug.（我们去郊游。）Wir gehen ins Museum.（我们去博物馆。）Treffen wir uns um zehn?（我们十点见？）', de: 'Am Wochenende gehen wir ins Museum.', deZh: '周末我们去博物馆。' }
    ],
    words: [
      C.n('das Wochenende|die Wochenenden|周末|Das Wochenende ist frei.|周末有空。', { level: 'A1', topic: 'freizeit', emoji: '🗓️' }),
      C.n('der Ausflug|die Ausflüge|郊游|Wir machen einen Ausflug.|我们去郊游。', { level: 'A1', topic: 'freizeit', emoji: '🚶' }),
      C.n('das Museum|die Museen|博物馆|Das Museum ist interessant.|博物馆很有趣。', { level: 'A1', topic: 'freizeit', emoji: '🏛️' }),
      C.n('die Freundin|die Freundinnen|朋友（女）|Meine Freundin kommt mit.|我女性朋友一起来。', { level: 'A1', topic: 'person', emoji: '👩' }),
      C.p('Treffen wir uns?|我们见面吗？|Treffen wir uns um zehn?|我们十点见吗？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Was machst du am Wochenende?|你周末做什么？|Was machst du am Wochenende?|你周末做什么？', { level: 'A1', topic: 'freizeit' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我们去博物馆”正确的是：', sentenceDe: 'Wir gehen ___ Museum.', options: ['ins', 'im', 'zum'], answer: 'ins', explain: '表示方向用 in + das = ins Museum。' },
      { type: 'order', prompt: '排列成邀约句。', words: ['Treffen', 'wir', 'uns', 'um', 'zehn', '?'], answer: 'Treffen wir uns um zehn?', explain: '一般疑问句动词开头。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-07', unit: 'A1-U09', level: 'A1', index: 7, minutes: 9,
    title: '完成时入门', titleDe: 'Das Perfekt',
    objectives: ['理解 haben/sein + 过去分词', '说做过的事', '区分运动动词用 sein'],
    teach: [
      { h: 'Perfekt 的结构', p: 'haben 或 sein 的现在时 + 过去分词（放句末）。多数动词用 haben：Ich habe gekocht. 表示位置移动或状态变化的动词常用 sein：Ich bin gefahren. / Ich bin gegangen.', de: 'Ich habe gegessen. Ich bin nach Berlin gefahren.', deZh: '我吃过了。我去了柏林。' },
      { h: '常见过去分词', p: '', table: { head: ['原形', '过去分词'], rows: [['machen', 'gemacht'], ['kaufen', 'gekauft'], ['essen', 'gegessen'], ['trinken', 'getrunken'], ['fahren', 'gefahren'], ['gehen', 'gegangen'], ['sehen', 'gesehen']] } }
    ],
    words: [
      C.v('besuchen|besucht|hat besucht|拜访；参观|Ich habe meine Freundin besucht.|我去看望了我朋友。', { level: 'A1', topic: 'freizeit' }),
      C.p('Ich habe ... gemacht|我做了……|Ich habe meine Hausaufgaben gemacht.|我做了作业。', { level: 'A1', topic: 'allgemein' }),
      C.p('Ich bin ... gefahren|我去了……（乘车）|Ich bin nach Köln gefahren.|我去了科隆。', { level: 'A1', topic: 'verkehr' }),
      C.n('die Hausaufgabe|die Hausaufgaben|家庭作业|Ich mache meine Hausaufgaben.|我做作业。', { level: 'A1', topic: 'lernen', emoji: '📚' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的助动词：', sentenceDe: 'Ich ___ nach Berlin gefahren.', options: ['bin', 'habe', 'ist'], answer: 'bin', explain: 'fahren 表示移动，完成时用 sein：ich bin gefahren。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Wir haben Tee ___ .', options: ['getrunken', 'getrinkt', 'trinken'], answer: 'getrunken', explain: 'trinken 的过去分词是 getrunken。' },
      { type: 'order', prompt: '排列成完成时句子。', words: ['Ich', 'habe', 'gestern', 'einen', 'Film', 'gesehen', '.'], answer: 'Ich habe gestern einen Film gesehen.', explain: '过去分词 gesehen 放句末。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-08', unit: 'A1-U09', level: 'A1', index: 8, minutes: 8,
    title: '描述昨天', titleDe: 'Gestern',
    objectives: ['使用 gestern / letzte Woche', '用 war / hatte 描述过去', '按时间顺序讲故事'],
    teach: [
      { h: 'war 与 hatte', p: 'sein 的过去时：ich war, du warst, er war, wir waren。haben 的过去时：ich hatte, du hattest, er hatte。Gestern war ich müde. Ich hatte keine Zeit.', de: 'Gestern war ich zu Hause. Ich hatte viel Arbeit.', deZh: '昨天我在家。我工作很多。' }
    ],
    words: [
      C.w({ id: 'adv.gestern', de: 'gestern', pos: 'adv', zh: '昨天', ex: 'Gestern war ich krank.', exZh: '昨天我病了。', level: 'A1', topic: 'zeit', emoji: '🕰️' }),
      C.w({ id: 'adj.letzte', de: 'letzte', pos: 'adj', zh: '上一个的；最近的', ex: 'Letzte Woche war ich krank.', exZh: '上周我病了。', level: 'A1', topic: 'zeit', emoji: '⏮️' }),
      C.w({ id: 'adv.zuerst', de: 'zuerst', pos: 'adv', zh: '首先', ex: 'Zuerst habe ich gefrühstückt.', exZh: '我先吃了早餐。', level: 'A1', topic: 'zeit', emoji: '1️⃣' }),
      C.w({ id: 'adv.spaeter', de: 'später', pos: 'adv', zh: '之后；稍后', ex: 'Später bin ich einkaufen gegangen.', exZh: '之后我去购物了。', level: 'A1', topic: 'zeit', emoji: '⏭️' }),
      C.n('die Geschichte|die Geschichten|故事；历史|Erzähl mir eine Geschichte.|给我讲个故事。', { level: 'A1', topic: 'kommunikation', emoji: '📖' })
    ],
    exercises: [
      { type: 'choice', prompt: '“昨天我很累”正确的是：', sentenceDe: 'Gestern ___ ich müde.', options: ['war', 'hatte', 'bin'], answer: 'war', explain: 'sein 的过去时第一人称是 war。' },
      { type: 'choice', prompt: '“上周”正确的是：', sentenceDe: '___ Woche', options: ['letzte', 'letzter', 'letzten'], answer: 'letzte', explain: 'die Woche 是阴性，用 letzte Woche。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-09', unit: 'A1-U09', level: 'A1', index: 9, minutes: 8,
    title: '发消息', titleDe: 'Nachrichten',
    objectives: ['读懂简单消息', '回复朋友', '使用缩写'],
    teach: [
      { h: '德语聊天缩写', p: 'lg = liebe Grüße（问候）、vllt = vielleicht、u. = und、bis später（待会儿见）。正式邮件不要用这些缩写。', de: 'Hallo Bao, hast du morgen Zeit? LG Anna', deZh: '嗨 Bao，你明天有空吗？祝好，Anna' }
    ],
    words: [
      C.n('die Nachricht|die Nachrichten|消息|Ich habe eine Nachricht bekommen.|我收到一条消息。', { level: 'A1', topic: 'kommunikation', emoji: '💬' }),
      C.v('schreiben|schreibt|hat geschrieben|写|Ich schreibe eine Nachricht.|我写一条消息。', { level: 'A1', topic: 'kommunikation' }),
      C.v('antworten|antwortet|hat geantwortet|回答|Bitte antworte mir heute.|请今天回复我。', { level: 'A1', topic: 'kommunikation' }),
      C.a('kurz|短的|Die Nachricht ist kurz.|消息很短。', { level: 'A1', topic: 'allgemein', emoji: '✂️' }),
      C.p('Bis später|待会儿见|Bis später!|待会儿见！', { level: 'A1', topic: 'kommunikation' }),
      C.p('Liebe Grüße|祝好（信件结尾）|Liebe Grüße, Anna|祝好，安娜', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '朋友问 “Hast du morgen Zeit?”，你想答应：', sentenceDe: '', options: ['Ja, morgen passt es mir gut.', 'Nein, danke.', 'Ich bin ein Student.'], answer: 'Ja, morgen passt es mir gut.', explain: '用 passen 回答时间是否合适，自然且具体。' },
      { type: 'choice', prompt: '正式邮件结尾应使用：', sentenceDe: '', options: ['Mit freundlichen Grüßen', 'LG', 'Tschüss'], answer: 'Mit freundlichen Grüßen', explain: 'LG 和 Tschüss 太随意，不适合正式邮件。' }
    ]
  });

  C.lesson({
    id: 'A1-U09-10', unit: 'A1-U09', level: 'A1', index: 10, minutes: 10,
    title: '综合：朋友聚会', titleDe: 'Herausforderung: Party',
    objectives: ['组织一次小型聚会', '邀请并协调分工', '用完成时分享经历'],
    teach: [
      { h: '聚会组织', p: 'Ich mache am Samstag eine Party. Kommst du? Bring bitte etwas zu trinken mit. Wir essen zusammen und hören Musik. Es wird lustig!（我周六办聚会。你来吗？请带点喝的。我们一起吃饭听音乐。会很好玩！）', de: 'Die Party beginnt um sieben. Bring bitte einen Salat mit.', deZh: '聚会七点开始。请带一份沙拉。' }
    ],
    words: [
      C.n('die Party|die Partys|聚会|Die Party ist bei mir.|聚会在我的住处。', { level: 'A1', topic: 'freizeit', emoji: '🎉' }),
      C.n('der Salat|die Salate|沙拉|Ich mache einen Salat.|我做一份沙拉。', { level: 'A1', topic: 'essen', art: 'salat' }),
      C.n('das Getränk|die Getränke|饮料|Bring bitte Getränke mit.|请带饮料。', { level: 'A1', topic: 'essen', art: 'getraenk' }),
      C.n('der Spaß|—|乐趣|Das macht Spaß.|这很有趣。', { level: 'A1', topic: 'freizeit', emoji: '😄' }),
      C.p('Viel Spaß!|玩得开心！|Viel Spaß auf der Party!|聚会玩得开心！', { level: 'A1', topic: 'freizeit' }),
      C.p('Es wird lustig|会很好玩|Es wird lustig!|会很好玩！', { level: 'A1', topic: 'freizeit' })
    ],
    dialogue: 'd.party',
    exercises: [
      { type: 'order', prompt: '排列成邀请句。', words: ['Ich', 'mache', 'am', 'Samstag', 'eine', 'Party', '.'], answer: 'Ich mache am Samstag eine Party.', explain: '时间状语 am Samstag 放在动词后。' },
      { type: 'translate', prompt: '翻译：请带点喝的东西来。', accepted: ['Bring bitte etwas zu trinken mit.', 'Bring bitte Getränke mit.'], explain: 'mitbringen 可分：Bring ... mit。' },
      { type: 'speak', prompt: '邀请朋友参加你的聚会，说出时间、地点和要带的东西。', de: 'Am Samstag mache ich eine Party. Kommst du? Bring bitte einen Salat mit.', zh: '周六我办聚会。你来吗？请带一份沙拉。', tips: '用问句邀请比命令更自然。' }
    ]
  });

  /* ===================== 单元 10 ===================== */
  C.unit({
    id: 'A1-U10', level: 'A1', index: 10, title: '办事与综合', titleDe: 'Behörden und Prüfung',
    theme: '表格、证件、办公室、信件、询问、登记、广播、告示、邮件与 A1 综合。',
    area: 'cityhall',
    objectives: ['填写常见表格', '在办公室说明来意', '读懂告示与广播', '写一封简单正式邮件']
  });

  C.lesson({
    id: 'A1-U10-01', unit: 'A1-U10', level: 'A1', index: 1, minutes: 8,
    title: '个人信息表', titleDe: 'Persönliche Daten',
    objectives: ['读懂表格栏目', '说出出生日期与国籍', '签字确认'],
    teach: [
      { h: '表格关键词', p: 'Name, Vorname, Geburtsdatum（出生日期）、Geburtsort（出生地）、Staatsangehörigkeit（国籍）、Familienstand（婚姻状况）、Unterschrift（签名）。日期在表格中写作 TT.MM.JJJJ。', de: 'Geburtsdatum: 12.06.1995 · Staatsangehörigkeit: chinesisch', deZh: '出生日期：1995年6月12日 · 国籍：中国' }
    ],
    words: [
      C.n('das Formular|die Formulare|表格|Bitte füllen Sie das Formular aus.|请填写表格。', { level: 'A1', topic: 'buero', emoji: '📄' }),
      C.n('das Geburtsdatum|die Geburtsdaten|出生日期|Mein Geburtsdatum ist der 12. Juni.|我的出生日期是6月12日。', { level: 'A1', topic: 'buero', emoji: '🎂' }),
      C.n('die Staatsangehörigkeit|die Staatsangehörigkeiten|国籍|Meine Staatsangehörigkeit ist chinesisch.|我的国籍是中国。', { level: 'A1', topic: 'buero', emoji: '🌏' }),
      C.n('der Familienstand|—|婚姻状况|Familienstand: ledig.|婚姻状况：未婚。', { level: 'A1', topic: 'buero', emoji: '💍' }),
      C.v('ausfüllen|füllt aus|hat ausgefüllt|填写|Bitte füllen Sie das Formular aus.|请填写表格。', { level: 'A1', topic: 'buero', separable: true }),
      C.n('die Unterschrift|die Unterschriften|签名|Hier fehlt Ihre Unterschrift.|这里缺少您的签名。', { level: 'A1', topic: 'buero', emoji: '✍️' })
    ],
    exercises: [
      { type: 'choice', prompt: '德国表格中的日期格式通常是：', sentenceDe: '', options: ['TT.MM.JJJJ', 'MM/TT/JJJJ', 'JJJJ-MM-TT'], answer: 'TT.MM.JJJJ', explain: '德国日常日期格式是日.月.年。' },
      { type: 'choice', prompt: '“请填写表格”正确的是：', sentenceDe: 'Bitte füllen Sie das Formular ___ .', options: ['aus', 'ein', 'an'], answer: 'aus', explain: 'ausfüllen 是可分动词，前缀 aus 放句末。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-02', unit: 'A1-U10', level: 'A1', index: 2, minutes: 8,
    title: '证件', titleDe: 'Dokumente',
    objectives: ['说出常见证件', '问需要带什么', '理解复印件要求'],
    teach: [
      { h: '办事证件', p: 'der Ausweis（身份证件）、der Pass（护照）、der Aufenthaltstitel（居留许可）、die Anmeldung（登记）、die Bescheinigung（证明）、die Kopie（复印件）。Bringen Sie bitte eine Kopie mit.（请带一份复印件。）', de: 'Bitte bringen Sie Ihren Pass und eine Kopie mit.', deZh: '请携带您的护照和一份复印件。' }
    ],
    words: [
      C.n('der Ausweis|die Ausweise|身份证件|Zeigen Sie bitte Ihren Ausweis.|请出示您的证件。', { level: 'A1', topic: 'buero', emoji: '🪪' }),
      C.n('der Pass|die Pässe|护照|Mein Pass ist neu.|我的护照是新的。', { level: 'A1', topic: 'buero', emoji: '🛂' }),
      C.n('der Aufenthaltstitel|die Aufenthaltstitel|居留许可|Der Aufenthaltstitel ist gültig.|居留许可有效。', { level: 'A1', topic: 'buero', emoji: '📗' }),
      C.n('die Anmeldung|die Anmeldungen|登记|Die Anmeldung ist wichtig.|登记很重要。', { level: 'A1', topic: 'buero', emoji: '📋' }),
      C.n('die Bescheinigung|die Bescheinigungen|证明|Ich brauche eine Bescheinigung.|我需要一份证明。', { level: 'A1', topic: 'buero', emoji: '📃' }),
      C.n('die Kopie|die Kopien|复印件|Bitte eine Kopie machen.|请复印一份。', { level: 'A1', topic: 'buero', emoji: '🖨️' })
    ],
    exercises: [
      { type: 'choice', prompt: '“请带护照和复印件”正确的是：', sentenceDe: 'Bitte bringen Sie den Pass und eine ___ mit.', options: ['Kopie', 'Kopieren', 'Kopies'], answer: 'Kopie', explain: 'die Kopie，复数 die Kopien。' },
      { type: 'article', prompt: '选择正确冠词', headline: 'Pass', meaning: '护照', options: ['der', 'die', 'das'], answer: 'der', explain: 'der Pass，复数 die Pässe。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-03', unit: 'A1-U10', level: 'A1', index: 3, minutes: 8,
    title: '在办公室', titleDe: 'Im Büro',
    objectives: ['说明来意', '问办公时间', '等待叫号'],
    teach: [
      { h: '办事对话', p: 'Guten Tag, ich habe einen Termin um zehn Uhr.（您好，我十点有预约。）Ich möchte mich anmelden.（我想登记。）Wo muss ich warten?（我该在哪里等？）Bitte warten Sie, bis Ihre Nummer aufgerufen wird.（请等到叫您的号。）', de: 'Ich habe einen Termin. Mein Name ist Wang.', deZh: '我有一个预约。我姓王。' }
    ],
    words: [
      C.n('das Büro|die Büros|办公室|Das Büro ist im ersten Stock.|办公室在二层。', { level: 'A1', topic: 'buero', emoji: '🏢' }),
      C.n('die Sprechstunde|die Sprechstunden|办公接待时间|Die Sprechstunde ist dienstags.|接待时间是周二。', { level: 'A1', topic: 'buero', emoji: '🕘' }),
      C.v('aufrufen|ruft auf|hat aufgerufen|叫号；呼吁|Ihre Nummer wird aufgerufen.|您的号会被叫到。', { level: 'A1', topic: 'buero', separable: true }),
      C.n('die Wartemarke|die Wartemarken|排队号|Ziehen Sie eine Wartemarke.|请取一个排队号。', { level: 'A1', topic: 'buero', emoji: '🎫' }),
      C.p('Ich habe einen Termin|我有预约|Ich habe einen Termin um zehn Uhr.|我十点有预约。', { level: 'A1', topic: 'buero' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我十点有预约”正确的是：', sentenceDe: 'Ich habe einen Termin ___ zehn Uhr.', options: ['um', 'am', 'in'], answer: 'um', explain: '钟点前用 um。' },
      { type: 'choice', prompt: '在办公室取号：', sentenceDe: 'Ziehen Sie eine ___ .', options: ['Wartemarke', 'Fahrkarte', 'Rechnung'], answer: 'Wartemarke', explain: 'Wartemarke 是排队号票。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-04', unit: 'A1-U10', level: 'A1', index: 4, minutes: 8,
    title: '信件', titleDe: 'Briefe',
    objectives: ['读懂信件结构', '识别发件人与收件人', '理解附件'],
    teach: [
      { h: '正式信件结构', p: 'Absender（寄件人）、Empfänger（收件人）、Betreff（事由）、Anlage（附件）、Gruß（问候）。德语正式信件开头常写 Sehr geehrte Damen und Herren,，结尾 Mit freundlichen Grüßen。', de: 'Betreff: Anmeldung — Anlage: Kopie des Passes', deZh: '事由：登记——附件：护照复印件' }
    ],
    words: [
      C.n('der Brief|die Briefe|信|Der Brief ist heute gekommen.|信今天到了。', { level: 'A1', topic: 'buero', emoji: '✉️' }),
      C.n('der Absender|die Absender|寄件人|Der Absender steht oben.|寄件人在上面。', { level: 'A1', topic: 'buero', emoji: '⬆️' }),
      C.n('der Empfänger|die Empfänger|收件人|Der Empfänger ist die Stadtverwaltung.|收件人是市政管理处。', { level: 'A1', topic: 'buero', emoji: '⬇️' }),
      C.n('der Betreff|die Betreffe|事由；主题|Der Betreff ist wichtig.|事由很重要。', { level: 'A1', topic: 'buero', emoji: '📌' }),
      C.n('die Anlage|die Anlagen|附件|Die Anlage fehlt.|附件缺失。', { level: 'A1', topic: 'buero', emoji: '📎' }),
      C.n('der Gruß|die Grüße|问候|Mit freundlichen Grüßen|此致敬礼', { level: 'A1', topic: 'buero', emoji: '👋' })
    ],
    exercises: [
      { type: 'choice', prompt: '正式信件的收件人是：', sentenceDe: '', options: ['Empfänger', 'Absender', 'Anlage'], answer: 'Empfänger', explain: 'Empfänger 收件人；Absender 寄件人。' },
      { type: 'choice', prompt: '德语正式邮件结尾通常是：', sentenceDe: '', options: ['Mit freundlichen Grüßen', 'Tschüss', 'Bis später'], answer: 'Mit freundlichen Grüßen', explain: '这是标准正式结尾。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-05', unit: 'A1-U10', level: 'A1', index: 5, minutes: 8,
    title: '听不懂时怎么办', titleDe: 'Nachfragen',
    objectives: ['礼貌请对方重复', '请对方拼写', '确认自己理解正确'],
    teach: [
      { h: '沟通修复句', p: 'Wie bitte?（什么？）Können Sie das wiederholen?（您能重复一遍吗？）Bitte buchstabieren Sie das.（请拼一下。）Habe ich das richtig verstanden?（我理解得对吗？）这些句子比沉默或点头更有用。', de: 'Können Sie das bitte wiederholen? Ich habe es nicht verstanden.', deZh: '您能再说一遍吗？我没听懂。' }
    ],
    words: [
      C.v('wiederholen|wiederholt|hat wiederholt|重复|Können Sie das wiederholen?|您能重复一遍吗？', { level: 'A1', topic: 'kommunikation' }),
      C.a('langsam|慢的|Bitte sprechen Sie langsam.|请说慢一点。', { level: 'A1', topic: 'kommunikation', emoji: '🐢' }),
      C.v('bedeuten|bedeutet|hat bedeutet|意思是|Was bedeutet das?|这是什么意思？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Wie bitte?|什么？请再说一遍？|Wie bitte?|什么？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Habe ich das richtig verstanden?|我理解得对吗？|Habe ich das richtig verstanden?|我理解得对吗？', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '请对方拼写一个名字：', sentenceDe: 'Bitte ___ Sie das.', options: ['buchstabieren', 'schreiben', 'lesen'], answer: 'buchstabieren', explain: 'buchstabieren 表示逐字母拼写。' },
      { type: 'choice', prompt: '确认理解时最自然的是：', sentenceDe: 'Habe ich das richtig ___ ?', options: ['verstanden', 'verstehen', 'versteht'], answer: 'verstanden', explain: '完成时用过去分词 verstanden。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-06', unit: 'A1-U10', level: 'A1', index: 6, minutes: 9,
    title: '登记', titleDe: 'Anmeldung',
    objectives: ['说明要办理登记', '准备所需材料', '听懂办理结果'],
    teach: [
      { h: '市政厅登记', p: '在德国搬家后通常要在居民登记处（Bürgeramt）办理 Anmeldung。需要带：护照、房东确认（Wohnungsgeberbestätigung）、预约确认。办理后拿到登记证明（Meldebescheinigung）。', de: 'Ich möchte mich anmelden. Hier sind meine Dokumente.', deZh: '我想登记。这是我的证件。' },
      { h: '注意具体规定会变化', p: '各地市政厅要求的材料与预约方式不同，部分城市要求网上预约。办事前请以当地政府官网为准；本课只训练语言表达。', de: 'Bitte prüfen Sie die aktuellen Informationen online.', deZh: '请在网上核对最新信息。' }
    ],
    words: [
      C.v('anmelden|meldet an|hat angemeldet|登记；报名|Ich möchte mich anmelden.|我想登记。', { level: 'A1', topic: 'buero', separable: true }),
      C.n('die Bestätigung|die Bestätigungen|确认；证明|Die Bestätigung ist per E-Mail gekommen.|确认邮件到了。', { level: 'A1', topic: 'buero', emoji: '✅' }),
      C.n('die Meldebescheinigung|die Meldebescheinigungen|登记证明|Hier ist Ihre Meldebescheinigung.|这是您的登记证明。', { level: 'A1', topic: 'buero', emoji: '📄' }),
      C.n('der Termin|die Termine|预约|Ich brauche einen Termin.|我需要预约。', { level: 'A1', topic: 'buero', emoji: '📌' }),
      C.p('Welche Dokumente brauche ich?|我需要哪些材料？|Welche Dokumente brauche ich dafür?|办这个需要哪些材料？', { level: 'A1', topic: 'buero' })
    ],
    dialogue: 'd.registration',
    exercises: [
      { type: 'choice', prompt: '“我想登记”正确的是：', sentenceDe: 'Ich möchte mich ___ .', options: ['anmelden', 'melden an', 'anmeldet'], answer: 'anmelden', explain: '情态动词后接不定式 anmelden，前缀不分开。' },
      { type: 'choice', prompt: '问需要哪些材料：', sentenceDe: 'Welche Dokumente ___ ich?', options: ['brauche', 'brauchst', 'brauchen'], answer: 'brauche', explain: 'ich 的 brauchen 变位是 brauche。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-07', unit: 'A1-U10', level: 'A1', index: 7, minutes: 8,
    title: '听广播', titleDe: 'Ansagen verstehen',
    objectives: ['听懂车站/机场广播', '抓住关键信息', '处理取消信息'],
    teach: [
      { h: '广播结构', p: '广播通常先说车次/目的地，再说变化，最后说原因或替代方案。关键信息：Gleis（站台）、Verspätung（晚点）、fällt aus（取消）、Ausgang（出口）。', de: 'Achtung, eine Durchsage: Der Zug nach Köln fällt heute aus.', deZh: '注意，一则通知：今天开往科隆的列车取消。' }
    ],
    words: [
      C.n('die Ansage|die Ansagen|广播通知|Die Ansage war schwer zu verstehen.|广播很难听懂。', { level: 'A1', topic: 'verkehr', emoji: '📢' }),
      C.n('die Durchsage|die Durchsagen|广播（车站）|Eine Durchsage für alle Reisenden.|给所有旅客的广播。', { level: 'A1', topic: 'verkehr', emoji: '📣' }),
      C.p('Der Zug fällt aus|列车取消|Der Zug um acht fällt aus.|八点的列车取消。', { level: 'A1', topic: 'verkehr' }),
      C.p('Bitte einsteigen|请上车|Bitte einsteigen und Türen schließen.|请上车并关门。', { level: 'A1', topic: 'verkehr' }),
      C.p('Achtung|注意|Achtung, eine Durchsage!|注意，一则通知！', { level: 'A1', topic: 'verkehr' })
    ],
    exercises: [
      { type: 'listen', audio: 'Achtung, der Zug nach Köln fällt heute aus.', prompt: '听广播，发生了什么？', options: ['去科隆的列车取消', '去科隆的列车晚点', '去科隆的列车换站台'], answer: '去科隆的列车取消', explain: 'fällt aus 表示取消。' },
      { type: 'listen', audio: 'Der Zug nach Berlin fährt von Gleis neun.', prompt: '听广播，去柏林的列车在几号站台？', options: ['9', '19', '5'], answer: '9', explain: 'neun 是 9。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-08', unit: 'A1-U10', level: 'A1', index: 8, minutes: 8,
    title: '阅读告示', titleDe: 'Aushänge lesen',
    objectives: ['读懂开放与关闭时间', '理解禁止事项', '理解门票信息'],
    teach: [
      { h: '告示高频词', p: 'geöffnet（开放）、geschlossen（关闭）、verboten（禁止）、der Eintritt（入场）、frei（免费）、nur für Mitglieder（仅限会员）。告示常用名词或短语，不需要完整句。', de: 'Geöffnet: Mo–Fr 9–18 Uhr. Sonntag geschlossen.', deZh: '开放：周一至周五 9–18 点。周日关闭。' }
    ],
    words: [
      C.n('der Aushang|die Aushänge|告示|Der Aushang hängt am Eingang.|告示贴在入口。', { level: 'A1', topic: 'stadt', emoji: '📋' }),
      C.a('geöffnet|开放的|Der Laden ist bis acht geöffnet.|商店开到八点。', { level: 'A1', topic: 'stadt', emoji: '🟢' }),
      C.a('geschlossen|关闭的|Am Sonntag ist alles geschlossen.|周日都关门。', { level: 'A1', topic: 'stadt', emoji: '🔴' }),
      C.a('verboten|禁止的|Rauchen ist hier verboten.|这里禁止吸烟。', { level: 'A1', topic: 'stadt', emoji: '⛔' }),
      C.n('der Eintritt|die Eintritte|入场；门票|Der Eintritt ist frei.|免费入场。', { level: 'A1', topic: 'stadt', emoji: '🎟️' })
    ],
    exercises: [
      { type: 'choice', prompt: '告示 “Sonntag geschlossen” 意思是：', sentenceDe: '', options: ['周日关闭', '周日营业', '周日免费'], answer: '周日关闭', explain: 'geschlossen 是关闭。' },
      { type: 'choice', prompt: '“免费入场”正确的是：', sentenceDe: 'Der Eintritt ist ___ .', options: ['frei', 'offen', 'gratis frei'], answer: 'frei', explain: 'Der Eintritt ist frei. 是固定说法。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-09', unit: 'A1-U10', level: 'A1', index: 9, minutes: 9,
    title: '写一封邮件', titleDe: 'E-Mail schreiben',
    objectives: ['写正式邮件开头结尾', '说明目的', '附上文件'],
    teach: [
      { h: '正式邮件模板', p: 'Betreff: Terminanfrage — Sehr geehrte Damen und Herren, ich möchte einen Termin vereinbaren. Könnten Sie mir bitte einen Termin anbieten? Mit freundlichen Grüßen, Bao Wang', de: 'Sehr geehrte Damen und Herren, ich habe eine Frage zu meiner Anmeldung.', deZh: '尊敬的女士们、先生们，我有一个关于登记的问题。' },
      { h: '称呼与结尾要一致', p: '知道对方姓名时：Sehr geehrte Frau Weber, / Sehr geehrter Herr Klein,。不知道姓名时用 Sehr geehrte Damen und Herren,。结尾用 Mit freundlichen Grüßen。', de: 'Sehr geehrte Frau Weber, ... Mit freundlichen Grüßen', deZh: '尊敬的韦伯女士，……此致敬礼' }
    ],
    words: [
      C.p('Sehr geehrte Damen und Herren|尊敬的女士们、先生们|Sehr geehrte Damen und Herren,|尊敬的女士们、先生们，', { level: 'A1', topic: 'buero' }),
      C.n('der Anhang|die Anhänge|附件|Im Anhang finden Sie meinen Pass.|附件中有我的护照。', { level: 'A1', topic: 'buero', emoji: '📎' }),
      C.p('Mit freundlichen Grüßen|此致敬礼|Mit freundlichen Grüßen, Bao Wang|此致敬礼，王宝', { level: 'A1', topic: 'buero' }),
      C.n('die Anfrage|die Anfragen|询问；请求|Ich habe eine Anfrage.|我有一个询问。', { level: 'A1', topic: 'buero', emoji: '❓' }),
      C.p('Könnten Sie mir bitte ...?|您能否请您……？|Könnten Sie mir bitte helfen?|您能否帮我一下？', { level: 'A1', topic: 'buero' })
    ],
    exercises: [
      { type: 'choice', prompt: '不知道收件人姓名时，正式称呼用：', sentenceDe: '', options: ['Sehr geehrte Damen und Herren', 'Hallo zusammen', 'Liebe Leute'], answer: 'Sehr geehrte Damen und Herren', explain: '这是不知道姓名时的标准正式称呼。' },
      { type: 'order', prompt: '排列成邮件结尾。', words: ['Mit', 'freundlichen', 'Grüßen', ',', 'Bao', 'Wang'], answer: 'Mit freundlichen Grüßen, Bao Wang', explain: '正式结尾后加逗号和姓名。' },
      { type: 'translate', prompt: '写一句：我想预约一个时间。', accepted: ['Ich möchte einen Termin vereinbaren.', 'Ich möchte einen Termin machen.'], explain: 'einen Termin vereinbaren/machen 都可以。' }
    ]
  });

  C.lesson({
    id: 'A1-U10-10', unit: 'A1-U10', level: 'A1', index: 10, minutes: 12,
    title: '综合：A1 挑战', titleDe: 'Herausforderung: A1',
    objectives: ['综合运用 A1 听说读写', '识别薄弱知识点', '完成一次模拟考试'],
    teach: [
      { h: 'A1 能做什么', p: '能介绍自己、点餐购物、问路乘车、预约看病、描述日常、写简单消息和表格。还不能流畅讨论抽象话题。完成本课后，建议进入考试中心做一套原创 A1 模拟卷，检查阅读、听力、写作与口语。', de: 'Ich kann mich vorstellen, einkaufen, nach dem Weg fragen und einen Termin machen.', deZh: '我能自我介绍、购物、问路和预约。' }
    ],
    words: [
      C.n('die Wiederholung|die Wiederholungen|复习|Heute machen wir eine Wiederholung.|今天我们复习。', { level: 'A1', topic: 'lernen', emoji: '🔁' }),
      C.n('die Prüfung|die Prüfungen|考试|Die Prüfung ist im Juni.|考试在六月。', { level: 'A1', topic: 'lernen', emoji: '📝' }),
      C.v('schaffen|schafft|hat geschafft|完成；做到|Du schaffst das!|你能做到！', { level: 'A1', topic: 'lernen', emoji: '💪' }),
      C.v('üben|übt|hat geübt|练习|Ich übe jeden Tag.|我每天练习。', { level: 'A1', topic: 'lernen' }),
      C.n('der Erfolg|die Erfolge|成功|Das ist ein großer Erfolg.|这是一个很大的成功。', { level: 'A1', topic: 'lernen', emoji: '🏆' })
    ],
    exercises: [
      { type: 'choice', prompt: '“这是给你的礼物”正确的是：', sentenceDe: 'Das Geschenk ist ___ dich.', options: ['für', 'zu', 'mit'], answer: 'für', explain: 'für + 第四格表示“给……”。' },
      { type: 'order', prompt: '排列成完整句子。', words: ['Ich', 'habe', 'gestern', 'einen', 'Termin', 'gemacht', '.'], answer: 'Ich habe gestern einen Termin gemacht.', explain: '完成时：haben + 过去分词 gemacht 放句末。' },
      { type: 'translate', prompt: '翻译：我住在柏林，在语言学校学德语。', accepted: ['Ich wohne in Berlin und lerne Deutsch an einer Sprachschule.', 'Ich wohne in Berlin und ich lerne Deutsch in einer Sprachschule.'], explain: '并列句用 und；在学校学习用 an/in einer Sprachschule。' },
      { type: 'speak', prompt: '完成一段 45 秒自我介绍：姓名、来源、住处、职业/学习、爱好、学习目标。', de: 'Guten Tag! Ich heiße Bao Wang. Ich komme aus China und wohne in Berlin. Ich bin Student und lerne Deutsch. In meiner Freizeit lese ich gern. Ich möchte die A1-Prüfung machen.', zh: '您好！我叫王宝。我来自中国，住在柏林。我是学生，在学德语。空闲时我喜欢阅读。我想参加A1考试。', tips: '先保证句子完整和动词位置正确，再追求流利。' }
    ]
  });
})();
