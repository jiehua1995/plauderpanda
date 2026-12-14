/* A1 · 单元 1–4（第 1–40 课） */
(function () {
  var C = window.PP_CONTENT;

  /* ===================== 单元 1 ===================== */
  C.unit({
    id: 'A1-U01', level: 'A1', index: 1, title: '认识彼此', titleDe: 'Sich kennenlernen',
    theme: '第一次见面：问候、姓名、国家、语言、住处、职业和数字。',
    area: 'station',
    objectives: ['完成 30 秒自我介绍', '听懂并说出电话号码', '区分 du 与 Sie 的基本场景']
  });

  C.lesson({
    id: 'A1-U01-01', unit: 'A1-U01', level: 'A1', index: 1, minutes: 8,
    title: '问候与告别', titleDe: 'Begrüßung und Abschied',
    objectives: ['按时间选择问候语', '用 du 和 Sie 分别问候', '自然地说再见'],
    teach: [
      { h: '问候语看时间，也看关系', p: 'Guten Morgen 用于早晨（约到 10 点），Guten Tag 用于白天，Guten Abend 用于傍晚以后。朋友之间常说 Hallo；告别时说 Tschüss（随意）或 Auf Wiedersehen（正式）。', de: 'Guten Morgen, Frau Weber! — Guten Tag, Herr Klein! — Tschüss, bis morgen!', deZh: '早上好，韦伯女士！——您好，克莱因先生！——再见，明天见！' },
      { h: 'Wie geht es dir? 还是 Ihnen?', p: '对朋友用 Wie geht\'s dir?，对陌生人或正式场合用 Wie geht es Ihnen?。回答可以简单说 Gut, danke. 或 Es geht.，不要机械背诵。', de: 'Wie geht es Ihnen? — Gut, danke. Und Ihnen?', deZh: '您好吗？——很好，谢谢。您呢？' }
    ],
    words: [
      C.p('Guten Morgen|早上好|Guten Morgen, Frau Weber!|早上好，韦伯女士！', { level: 'A1', topic: 'kommunikation', emoji: '🌅' }),
      C.p('Guten Tag|你好（白天）|Guten Tag, Herr Klein!|您好，克莱因先生！', { level: 'A1', topic: 'kommunikation', emoji: '☀️' }),
      C.p('Guten Abend|晚上好|Guten Abend, Frau Lang!|晚上好，朗女士！', { level: 'A1', topic: 'kommunikation', emoji: '🌆' }),
      C.p('Tschüss|再见（随意）|Tschüss, bis morgen!|再见，明天见！', { level: 'A1', topic: 'kommunikation', emoji: '👋' }),
      C.p('Auf Wiedersehen|再见（正式）|Auf Wiedersehen, Herr Doktor!|再见，医生先生！', { level: 'A1', topic: 'kommunikation', emoji: '🙇' }),
      C.p('Wie geht es Ihnen?|您好吗？（正式）|Wie geht es Ihnen? — Gut, danke.|您好吗？——很好，谢谢。', { level: 'A1', topic: 'kommunikation', emoji: '🙂' })
    ],
    exercises: [
      { type: 'choice', prompt: '晚上八点，你走进一家餐馆，最合适的问候是：', sentenceDe: '___!', options: ['Guten Abend', 'Guten Morgen', 'Gute Nacht'], answer: 'Guten Abend', explain: 'Guten Abend 用于傍晚和晚上；Gute Nacht 是睡前道别，不是问候。' },
      { type: 'choice', prompt: '对方是银行职员，你第一次见面，应该问：', sentenceDe: 'Wie geht es ___?', options: ['Ihnen', 'dir', 'mir'], answer: 'Ihnen', explain: '正式场合用 Ihnen（第三格敬称）；dir 用于熟人或朋友。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-02', unit: 'A1-U01', level: 'A1', index: 2, minutes: 8,
    title: '名字与自我介绍', titleDe: 'Name und Vorstellung',
    objectives: ['问对方姓名', '区分 Vorname 与 Nachname', '说 Freut mich'],
    teach: [
      { h: 'heißt 与 bin', p: '问名字：Wie heißt du? / Wie heißen Sie? 回答：Ich heiße Bao. 或 Ich bin Bao. 两种都自然。德语正式场合常先说姓：Mein Nachname ist Wang.', de: 'Wie heißen Sie? — Ich heiße Bao Wang. Freut mich!', deZh: '您叫什么名字？——我叫王宝。很高兴认识您！' },
      { h: 'Vorname 在前，Nachname 在后', p: 'Vorname 是名，Nachname 是姓。表格里经常分成两栏。称呼正式对象时用 Frau/Herr + Nachname，例如 Frau Wang。', de: 'Vorname: Bao · Nachname: Wang', deZh: '名：宝 · 姓：王' }
    ],
    words: [
      C.n('der Vorname|die Vornamen|名字（名）|Mein Vorname ist Bao.|我的名字叫宝。', { level: 'A1', topic: 'person', emoji: '🪪' }),
      C.n('der Nachname|die Nachnamen|姓|Mein Nachname ist Wang.|我姓王。', { level: 'A1', topic: 'person', emoji: '📛' }),
      C.p('Freut mich!|很高兴认识你/您！|Freut mich, Sie kennenzulernen!|很高兴认识您！', { level: 'A1', topic: 'kommunikation', emoji: '🤝' }),
      C.p('Wie heißen Sie?|您叫什么名字？|Wie heißen Sie? — Ich heiße Anna Weber.|您怎么称呼？——我叫安娜·韦伯。', { level: 'A1', topic: 'kommunikation' }),
      C.p('Ich bin ...|我是……|Ich bin Bao aus China.|我是来自中国的宝。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '在正式表格里，“姓”这一栏应该填：', sentenceDe: 'Nachname: ___', options: ['Wang', 'Bao', 'Frau'], answer: 'Wang', explain: 'Nachname 是姓；Bao 是 Vorname。' },
      { type: 'order', prompt: '把词排成一句自然的自我介绍。', words: ['Ich', 'heiße', 'Bao', '.'], answer: 'Ich heiße Bao.', explain: '陈述句动词在第二位：Ich heiße Bao.' }
    ]
  });

  C.lesson({
    id: 'A1-U01-03', unit: 'A1-U01', level: 'A1', index: 3, minutes: 8,
    title: '来自哪个国家', titleDe: 'Woher kommst du?',
    objectives: ['用 kommen aus 说来源', '说出常见国家名', '区分 woher / wo'],
    teach: [
      { h: 'Woher kommst du? — Ich komme aus China.', p: 'woher 问“从哪里来”，回答用 aus + 国家。国家名大多不带冠词：aus China, aus Deutschland, aus Österreich。只有少数带冠词，如 aus der Schweiz, aus der Türkei。', de: 'Woher kommen Sie? — Ich komme aus der Schweiz.', deZh: '您来自哪里？——我来自瑞士。' },
      { h: '国家名与语言名大写', p: '国家、语言、城市名在德语中一律大写：China, Deutsch, Berlin。形容词形式小写：chinesisch, deutsch。', de: 'Ich spreche chinesisch und ein bisschen deutsch.', deZh: '我说中文和一点德语。' }
    ],
    words: [
      C.w({ id: 'n.china', de: 'China', pos: 'noun', g: '', pl: '—', zh: '中国', ex: 'Ich komme aus China.', exZh: '我来自中国。', level: 'A1', topic: 'land', emoji: '🇨🇳', note: '国家名不带冠词' }),
      C.w({ id: 'n.deutschland', de: 'Deutschland', pos: 'noun', g: '', pl: '—', zh: '德国', ex: 'Deutschland liegt in Europa.', exZh: '德国在欧洲。', level: 'A1', topic: 'land', emoji: '🇩🇪' }),
      C.w({ id: 'n.oesterreich', de: 'Österreich', pos: 'noun', g: '', pl: '—', zh: '奥地利', ex: 'Österreich ist ein Nachbarland.', exZh: '奥地利是邻国。', level: 'A1', topic: 'land', emoji: '🇦🇹' }),
      C.w({ id: 'n.schweiz', de: 'Schweiz', pos: 'noun', g: 'die', pl: '—', zh: '瑞士', ex: 'Die Schweiz hat vier Amtssprachen.', exZh: '瑞士有四种官方语言。', level: 'A1', topic: 'land', emoji: '🇨🇭', note: '少数带冠词的国家名：aus der Schweiz' }),
      C.n('das Land|die Länder|国家；乡村|Das Land ist groß.|这个国家很大。', { level: 'A1', topic: 'land', emoji: '🗺️' }),
      C.w({ id: 'prep.aus', de: 'aus', pos: 'prep', zh: '来自；从……出来', ex: 'Ich komme aus China.', exZh: '我来自中国。', level: 'A1', topic: 'allgemein', emoji: '↩️' }),
      C.w({ id: 'adv.woher', de: 'woher', pos: 'adv', zh: '从哪里', ex: 'Woher kommst du?', exZh: '你从哪里来？', level: 'A1', topic: 'allgemein', emoji: '❓' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的一句：', sentenceDe: 'Ich komme ___ Schweiz.', options: ['aus der', 'aus', 'von der'], answer: 'aus der', explain: 'die Schweiz 是少数带冠词的国家名，第三格变为 der。' },
      { type: 'choice', prompt: '问“你从哪里来？”应该用：', sentenceDe: '___ kommst du?', options: ['Woher', 'Wohin', 'Wo'], answer: 'Woher', explain: 'woher 问来源，wohin 问方向，wo 问位置。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-04', unit: 'A1-U01', level: 'A1', index: 4, minutes: 8,
    title: '会说什么语言', titleDe: 'Welche Sprache sprichst du?',
    objectives: ['说会说的语言', '用 ein bisschen 表示程度', '掌握 sprechen 的变位'],
    teach: [
      { h: 'sprechen 是不规则动词', p: 'ich spreche, du sprichst, er/sie/es spricht, wir sprechen, ihr sprecht, sie sprechen。注意 du 和 er 的词干变音 e→i。', de: 'Sprichst du Deutsch? — Ja, ein bisschen.', deZh: '你说德语吗？——会一点。' },
      { h: '语言名可作副词', p: 'Ich spreche Deutsch. 中 Deutsch 是语言名。也可以说 Ich spreche gut Deutsch. / Ich spreche kein Englisch. 程度词放语言前。', de: 'Ich spreche gut Chinesisch und ein bisschen Englisch.', deZh: '我中文说得好，会一点英语。' }
    ],
    words: [
      C.w({ id: 'n.deutsch', de: 'Deutsch', pos: 'noun', g: '', pl: '—', zh: '德语', ex: 'Ich lerne Deutsch.', exZh: '我在学德语。', level: 'A1', topic: 'sprache', emoji: '🇩🇪' }),
      C.w({ id: 'n.chinesisch', de: 'Chinesisch', pos: 'noun', g: '', pl: '—', zh: '中文', ex: 'Chinesisch ist meine Muttersprache.', exZh: '中文是我的母语。', level: 'A1', topic: 'sprache', emoji: '🇨🇳' }),
      C.w({ id: 'n.englisch', de: 'Englisch', pos: 'noun', g: '', pl: '—', zh: '英语', ex: 'Ich spreche Englisch.', exZh: '我说英语。', level: 'A1', topic: 'sprache', emoji: '🇬🇧' }),
      C.n('die Sprache|die Sprachen|语言|Deutsch ist eine Sprache.|德语是一门语言。', { level: 'A1', topic: 'sprache', emoji: '🗣️' }),
      C.p('ein bisschen|一点|Ich spreche ein bisschen Deutsch.|我会一点德语。', { level: 'A1', topic: 'kommunikation', emoji: '🤏' }),
      C.a('gut|好的；好地|Mein Deutsch ist gut.|我的德语不错。', { level: 'A1', topic: 'allgemein', emoji: '👍' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: 'Er ___ Deutsch und Englisch.', options: ['spricht', 'sprechst', 'sprechen'], answer: 'spricht', explain: '第三人称单数 sprechen → spricht，词干 e 变 i。' },
      { type: 'choice', prompt: '“我会一点德语”最自然的是：', sentenceDe: 'Ich spreche ___ Deutsch.', options: ['ein bisschen', 'ein', 'viel'], answer: 'ein bisschen', explain: 'ein bisschen 表示“一点点”，修饰不可数或抽象程度。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-05', unit: 'A1-U01', level: 'A1', index: 5, minutes: 8,
    title: '住在哪里', titleDe: 'Wo wohnst du?',
    objectives: ['用 wohnen in 说住处', '说出德国主要城市', '区分 in 与 aus'],
    teach: [
      { h: '住在一个城市用 in', p: 'Ich wohne in Berlin. 城市名不带冠词。问句 Wo wohnst du? 答句主语 + wohnen + in + 城市。aus 表示来源，in 表示现居地。', de: 'Ich komme aus Shanghai, aber ich wohne in München.', deZh: '我来自上海，但住在慕尼黑。' },
      { h: 'München 的 ü 要读准', p: 'München [ˈmʏnçn]，ch 读 [ç]。不要读成“慕尼黑”的汉语发音。Berlin 重音在第二音节。', de: 'Berlin — München — Hamburg — Köln', deZh: '柏林—慕尼黑—汉堡—科隆' }
    ],
    words: [
      C.v('wohnen|wohnt|hat gewohnt|居住|Ich wohne in Berlin.|我住在柏林。', { level: 'A1', topic: 'wohnen' }),
      C.w({ id: 'n.berlin', de: 'Berlin', pos: 'noun', g: '', pl: '—', zh: '柏林', ex: 'Berlin ist die Hauptstadt.', exZh: '柏林是首都。', level: 'A1', topic: 'stadt', emoji: '🏙️' }),
      C.w({ id: 'n.muenchen', de: 'München', pos: 'noun', g: '', pl: '—', zh: '慕尼黑', ex: 'München liegt in Bayern.', exZh: '慕尼黑在巴伐利亚。', level: 'A1', topic: 'stadt', emoji: '🍺' }),
      C.w({ id: 'n.hamburg', de: 'Hamburg', pos: 'noun', g: '', pl: '—', zh: '汉堡', ex: 'Hamburg hat einen Hafen.', exZh: '汉堡有港口。', level: 'A1', topic: 'stadt', emoji: '⚓' }),
      C.w({ id: 'prep.in', de: 'in', pos: 'prep', zh: '在……里；到……里', ex: 'Ich wohne in Hamburg.', exZh: '我住在汉堡。', level: 'A1', topic: 'allgemein', emoji: '📍' }),
      C.w({ id: 'adv.hier', de: 'hier', pos: 'adv', zh: '这里', ex: 'Ich wohne hier.', exZh: '我住在这里。', level: 'A1', topic: 'allgemein', emoji: '📌' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的介词：', sentenceDe: 'Ich wohne ___ Berlin.', options: ['in', 'aus', 'bei'], answer: 'in', explain: '居住地使用 in + 城市；aus 表示来源。' },
      { type: 'order', prompt: '排列成正确的句子。', words: ['Ich', 'wohne', 'in', 'München', '.'], answer: 'Ich wohne in München.', explain: '主语 + 变位动词 + 地点。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-06', unit: 'A1-U01', level: 'A1', index: 6, minutes: 8,
    title: '职业', titleDe: 'Beruf',
    objectives: ['说出常见职业', '问对方的职业', '注意职业名词的阴阳性'],
    teach: [
      { h: 'Was bist du von Beruf?', p: '问职业：Was bist du von Beruf? / Was sind Sie von Beruf? 回答用 sein，不加冠词：Ich bin Lehrer. / Ich bin Lehrerin. 女性职业常加 -in。', de: 'Was sind Sie von Beruf? — Ich bin Ingenieurin.', deZh: '您的职业是什么？——我是工程师。' },
      { h: 'Arzt / Ärztin 的变音与词尾', p: 'der Arzt → die Ärztin；der Lehrer → die Lehrerin；der Student → die Studentin。复数：die Ärzte, die Lehrer, die Studenten。', de: 'der Arzt — die Ärztin — die Ärzte', deZh: '男医生—女医生—医生们' }
    ],
    words: [
      C.n('der Beruf|die Berufe|职业|Was ist dein Beruf?|你的职业是什么？', { level: 'A1', topic: 'beruf', emoji: '💼' }),
      C.n('der Lehrer|die Lehrer|老师（男）|Er ist Lehrer.|他是老师。', { level: 'A1', topic: 'beruf', emoji: '🧑‍🏫', id: 'n.lehrer' }),
      C.n('der Student|die Studenten|大学生（男）|Ich bin Student.|我是大学生。', { level: 'A1', topic: 'beruf', emoji: '🧑‍🎓' }),
      C.n('der Ingenieur|die Ingenieure|工程师（男）|Mein Vater ist Ingenieur.|我爸爸是工程师。', { level: 'A1', topic: 'beruf', emoji: '👷' }),
      C.v('arbeiten|arbeitet|hat gearbeitet|工作|Ich arbeite bei Siemens.|我在西门子工作。', { level: 'A1', topic: 'beruf' }),
      C.w({ id: 'prep.bei', de: 'bei', pos: 'prep', zh: '在……（公司/人）处', ex: 'Ich arbeite bei BMW.', exZh: '我在宝马工作。', level: 'A1', topic: 'beruf', emoji: '🏢' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的句子：', sentenceDe: 'Sie ist ___ .', options: ['Ärztin', 'Arzt', 'Ärztin sein'], answer: 'Ärztin', explain: '女性职业用 -in 形式；职业名词前不加冠词。' },
      { type: 'choice', prompt: '“我在一家德国公司工作”最自然的是：', sentenceDe: 'Ich arbeite ___ einer deutschen Firma.', options: ['bei', 'aus', 'in'], answer: 'bei', explain: 'bei + 公司表示受雇于某机构；in einer Firma 也可说，但 A1 更常用 bei。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-07', unit: 'A1-U01', level: 'A1', index: 7, minutes: 9,
    title: '数字 0–20', titleDe: 'Zahlen von null bis zwanzig',
    objectives: ['听写 0–20', '理解 13–19 的构成', '说出电话号码中的数字'],
    teach: [
      { h: '13–19 是“数字 + zehn”', p: 'dreizehn (3+10), vierzehn, fünfzehn, sechzehn（注意不是 sechzehn 的 ch 发音）, siebzehn（不是 siebenzehn）, achtzehn, neunzehn。16 和 17 有缩略。', de: 'sechzehn — siebzehn — achtzehn — neunzehn', deZh: '16—17—18—19' },
      { h: '21 起先说个位，再说十位', p: '21 = einundzwanzig（一和二十），22 = zweiundzwanzig。德语顺序与中文相反。A1 阶段先掌握 0–20，21 以后在数字单元继续。', de: 'einundzwanzig, zweiundzwanzig, dreißig', deZh: '21，22，30' }
    ],
    words: [
      C.num('null|零|Heute sind es null Grad.|今天气温是零度。'), C.num('eins|一'), C.num('zwei|二|Ich hätte gerne zwei Brötchen.|我想要两个小面包。'), C.num('drei|三|Ich nehme drei Äpfel.|我拿三个苹果。'),
      C.num('vier|四|Der Tisch hat vier Beine.|这张桌子有四条腿。'), C.num('fünf|五|Ich arbeite fünf Tage pro Woche.|我每周工作五天。'), C.num('sechs|六|Der Kurs beginnt um sechs Uhr.|课程六点开始。'), C.num('sieben|七', { id: 'num.sieben' }),
      C.num('acht|八|Ich schlafe acht Stunden.|我睡八个小时。'), C.num('neun|九|Die Bank öffnet um neun Uhr.|银行九点开门。'), C.num('zehn|十|Wir treffen uns um zehn Uhr.|我们十点见。'), C.num('elf|十一|Mein Bruder ist elf Jahre alt.|我弟弟十一岁。'), C.num('zwölf|十二|Ein Jahr hat zwölf Monate.|一年有十二个月。'),
      C.num('dreizehn|十三|Meine Cousine ist dreizehn Jahre alt.|我表姐十三岁。'), C.num('vierzehn|十四|Der Bus fährt um vierzehn Uhr.|公交车十四点发车。'), C.num('fünfzehn|十五|Ich warte fünfzehn Minuten.|我等十五分钟。'), C.num('sechzehn|十六|Mein Nachbar ist sechzehn Jahre alt.|我的邻居十六岁。'),
      C.num('siebzehn|十七|Das Kapitel beginnt auf Seite siebzehn.|这一章从第十七页开始。'), C.num('achtzehn|十八|Meine Schwester wird achtzehn.|我姐姐要满十八岁了。'), C.num('neunzehn|十九|Im Regal stehen neunzehn Bücher.|架子上有十九本书。'), C.num('zwanzig|二十|Ich habe zwanzig Euro dabei.|我带了二十欧元。')
    ],
    exercises: [
      { type: 'listen', audio: 'siebzehn', prompt: '听数字，选出你听到的。', options: ['17', '7', '70'], answer: '17', explain: 'siebzehn 是 17；sieben 是 7。注意 sieben 中的 -en 在 17 里省略。' },
      { type: 'listen', audio: 'zwölf', prompt: '听数字，选出你听到的。', options: ['12', '2', '20'], answer: '12', explain: 'zwölf 是 12；zwei 是 2；zwanzig 是 20。' },
      { type: 'choice', prompt: '电话号码 0 会读作：', sentenceDe: '0176 ... → ___', options: ['null eins sieben sechs', 'null ein sieben sechs', 'null eins sieben sechser'], answer: 'null eins sieben sechs', explain: '数字逐个念，eins 单独念作 eins，不省略 s。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-08', unit: 'A1-U01', level: 'A1', index: 8, minutes: 8,
    title: '电话与邮箱', titleDe: 'Telefon und E-Mail',
    objectives: ['问电话号码', '说出 @ 的读法', '听懂慢速数字'],
    teach: [
      { h: '电话号码分组读', p: '德国号码常两位一组：0176 12 34 56 78。0 读 null。问句：Wie ist deine Nummer? 正式：Wie ist Ihre Telefonnummer?', de: 'Wie ist deine Handynummer? — Null eins sieben sechs, eins zwei drei ...', deZh: '你的手机号是多少？——0176 123……' },
      { h: '@ 读作 at', p: 'E-Mail 地址中的 @ 读 [ɛt]（英语 at），点读 Punkt。例如 bao.wang@example.de → bao Punkt wang at example Punkt de。', de: 'bao.wang@example.de', deZh: 'bao 点 wang at example 点 de' }
    ],
    words: [
      C.n('das Telefon|die Telefone|电话|Das Telefon klingelt.|电话在响。', { level: 'A1', topic: 'kommunikation', emoji: '☎️', id: 'n.telefon' }),
      C.n('die Nummer|die Nummern|号码|Meine Nummer ist neu.|我的号码是新的。', { level: 'A1', topic: 'kommunikation', emoji: '🔢' }),
      C.n('das Handy|die Handys|手机|Mein Handy ist leer.|我手机没电了。', { level: 'A1', topic: 'kommunikation', emoji: '📱' }),
      C.n('die E-Mail|die E-Mails|电子邮件|Ich schreibe eine E-Mail.|我在写邮件。', { level: 'A1', topic: 'kommunikation', emoji: '📧' }),
      C.p('Wie ist deine Nummer?|你的号码是多少？|Wie ist deine Nummer? — 0176 ...|你的号码是多少？——0176……', { level: 'A1', topic: 'kommunikation' }),
      C.w({ id: 'n.anschrift', de: 'Anschrift', pos: 'noun', g: 'die', pl: 'Anschriften', zh: '地址（书面）', ex: 'Bitte schreiben Sie Ihre Anschrift.', exZh: '请写下您的地址。', level: 'A1', topic: 'buero', emoji: '🏠' })
    ],
    exercises: [
      { type: 'listen', audio: 'Null eins sieben sechs eins zwei drei', prompt: '听号码，选出正确的数字序列。', options: ['0176 123', '0176 132', '017 6123'], answer: '0176 123', explain: 'zwei 是 2，drei 是 3；注意 eins 在号码中读 eins。' },
      { type: 'choice', prompt: 'E-Mail 中的 @ 怎么读？', sentenceDe: 'bao ___ example.de', options: ['at', 'und', 'punkt'], answer: 'at', explain: '@ 在德语邮件地址中读英语 at；点读 Punkt。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-09', unit: 'A1-U01', level: 'A1', index: 9, minutes: 8,
    title: '你，还是您？', titleDe: 'Du oder Sie?',
    objectives: ['判断何时用 du / Sie', '使用 Frau / Herr + 姓', '礼貌地引起注意'],
    teach: [
      { h: 'Sie 是安全的选择', p: '对陌生人、年长者、上级、官方人员用 Sie，动词按 sie（他们）变位：Wie heißen Sie? Kommen Sie aus China? 对朋友、同学、孩子用 du。德国职场中同事之间也常见 du，但不熟时先用 Sie 更稳妥。', de: 'Entschuldigung, können Sie mir helfen?', deZh: '不好意思，您能帮我一下吗？' },
      { h: '称呼：Frau / Herr + 姓', p: '正式称呼用 Frau Weber、Herr Klein，不加名字。Dr. 头衔放在姓前：Frau Dr. Lang。不要用“Frau Anna”这种说法称呼正式对象。', de: 'Guten Tag, Frau Dr. Lang.', deZh: '您好，朗博士。' }
    ],
    words: [
      C.w({ id: 'pron.du', de: 'du', pos: 'pron', zh: '你（非正式）', ex: 'Wie heißt du?', exZh: '你叫什么？', level: 'A1', topic: 'kommunikation', emoji: '👉' }),
      C.w({ id: 'pron.Sie', de: 'Sie', pos: 'pron', zh: '您（正式）', ex: 'Wie heißen Sie?', exZh: '您怎么称呼？', level: 'A1', topic: 'kommunikation', emoji: '🙇' }),
      C.n('die Frau|die Frauen|女士；妻子|Frau Weber ist Lehrerin.|韦伯女士是老师。', { level: 'A1', topic: 'person', emoji: '👩' }),
      C.n('der Herr|die Herren|先生|Herr Klein kommt später.|克莱因先生晚点到。', { level: 'A1', topic: 'person', emoji: '👨' }),
      C.v('entschuldigen|entschuldigt|hat entschuldigt|抱歉；原谅|Entschuldigen Sie bitte!|不好意思！', { level: 'A1', topic: 'kommunikation' }),
      C.p('Bitte|请；不客气|Bitte sprechen Sie langsamer.|请说慢一点。', { level: 'A1', topic: 'kommunikation', emoji: '🙏' })
    ],
    exercises: [
      { type: 'choice', prompt: '在市政厅对工作人员说话，应该用：', sentenceDe: 'Können ___ mir helfen?', options: ['Sie', 'du', 'ihr'], answer: 'Sie', explain: '正式场合用 Sie，动词随 Sie 变位。' },
      { type: 'choice', prompt: '哪一句称呼最得体？', sentenceDe: 'Guten Tag, ___ .', options: ['Frau Weber', 'Frau Anna', 'du Weber'], answer: 'Frau Weber', explain: '正式称呼用 Frau + 姓，不加名。' }
    ]
  });

  C.lesson({
    id: 'A1-U01-10', unit: 'A1-U01', level: 'A1', index: 10, minutes: 10,
    title: '综合：自我介绍挑战', titleDe: 'Herausforderung: Sich vorstellen',
    objectives: ['独立完成 30 秒自我介绍', '在真实语境中组合本单元知识'],
    teach: [
      { h: '自我介绍的骨架', p: '问候 → 姓名 → 来源 → 住处 → 语言 → 职业 → 礼貌结尾。先说最重要的信息，不必每句都用完整长句。', de: 'Guten Tag! Ich heiße Bao Wang. Ich komme aus China und wohne jetzt in München. Ich spreche Chinesisch und ein bisschen Deutsch. Ich bin Student. Freut mich!', deZh: '您好！我叫王宝。我来自中国，现在住在慕尼黑。我说中文和一点德语。我是学生。很高兴认识您！' }
    ],
    words: [
      C.v('sich vorstellen|stellt sich vor|hat sich vorgestellt|自我介绍|Darf ich mich vorstellen?|我可以自我介绍一下吗？', { level: 'A1', topic: 'kommunikation' }),
      C.n('das Alter|das Alter|年龄|Mein Alter steht im Formular.|年龄写在表格里。', { level: 'A1', topic: 'person', emoji: '🎂' }),
      C.n('das Jahr|die Jahre|年；岁|Ich bin dreißig Jahre alt.|我三十岁。', { level: 'A1', topic: 'zeit', emoji: '📅' }),
      C.a('alt|老的；……岁|Wie alt bist du?|你多大了？', { level: 'A1', topic: 'person', emoji: '👴' }),
      C.p('Sehr angenehm|很荣幸（正式）|Sehr angenehm, Herr Klein.|很荣幸，克莱因先生。', { level: 'A1', topic: 'kommunikation' }),
      C.p('Woher kommen Sie?|您来自哪里？|Woher kommen Sie? — Aus China.|您来自哪里？——中国。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'order', prompt: '把自我介绍排成通顺的一段。', words: ['Guten Tag', ',', 'ich', 'heiße', 'Bao', 'und', 'komme', 'aus', 'China', '.'], answer: 'Guten Tag, ich heiße Bao und komme aus China.', explain: '并列句用 und 连接，动词保持在各自分句的第二位。' },
      { type: 'choice', prompt: '“我三十岁”正确的说法是：', sentenceDe: 'Ich bin ___ .', options: ['dreißig Jahre alt', 'dreißig Jahr alt', 'alt dreißig Jahre'], answer: 'dreißig Jahre alt', explain: '年龄用 Jahre（复数）+ alt。' },
      { type: 'translate', prompt: '把这句话说成德语：我住在柏林，会说一点德语。', accepted: ['Ich wohne in Berlin und spreche ein bisschen Deutsch.', 'Ich wohne in Berlin und ich spreche ein bisschen Deutsch.'], explain: '两个并列分句：Ich wohne in Berlin und spreche ein bisschen Deutsch.' }
    ]
  });

  /* ===================== 单元 2 ===================== */
  C.unit({
    id: 'A1-U02', level: 'A1', index: 2, title: '身边物品', titleDe: 'Dinge um mich herum',
    theme: '冠词、家具、日用品、颜色、复数、指示与所有格、sein/haben、否定。',
    area: 'apartment',
    objectives: ['给常见名词配上 der/die/das', '描述物品位置与颜色', '用 nicht/kein 否定']
  });

  C.lesson({
    id: 'A1-U02-01', unit: 'A1-U02', level: 'A1', index: 1, minutes: 8,
    title: '冠词：der / die / das', titleDe: 'Der, die oder das?',
    objectives: ['理解语法性别与自然性别无关', '为常见家具配冠词', '用 Was ist das? 提问'],
    teach: [
      { h: '语法性别不是“有没有生命”', p: '德语每个名词都有语法性别：der Tisch（桌子，阳性）、die Lampe（灯，阴性）、das Fenster（窗户，中性）。它和中文思维无关，必须和名词一起记。', de: 'der Tisch — die Lampe — das Fenster', deZh: '桌子—灯—窗户' },
      { h: '记名词时连冠词一起记', p: '不要只背 Tisch，要背 der Tisch；学复数时再记 die Tische。颜色只能辅助记忆，不能替代冠词。', de: 'der Stuhl, die Stühle', deZh: '椅子（单数—复数）' }
    ],
    words: [
      C.n('der Tisch|die Tische|桌子|Der Tisch ist aus Holz.|这张桌子是木头的。', { level: 'A1', topic: 'wohnen', art: 'tisch' }),
      C.n('der Stuhl|die Stühle|椅子|Der Stuhl steht am Tisch.|椅子放在桌旁。', { level: 'A1', topic: 'wohnen', art: 'stuhl' }),
      C.n('die Lampe|die Lampen|灯|Die Lampe ist an.|灯开着。', { level: 'A1', topic: 'wohnen', art: 'lampe' }),
      C.n('die Tür|die Türen|门|Die Tür ist zu.|门关着。', { level: 'A1', topic: 'wohnen', art: 'tuer' }),
      C.n('das Fenster|die Fenster|窗户|Das Fenster ist groß.|窗户很大。', { level: 'A1', topic: 'wohnen', art: 'fenster' }),
      C.p('Was ist das?|这是什么？|Was ist das? — Das ist eine Lampe.|这是什么？——这是一盏灯。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'article', prompt: '选择正确冠词', headline: 'Buch', meaning: '书', options: ['der', 'die', 'das'], answer: 'das', explain: 'das Buch，复数是 die Bücher。' },
      { type: 'choice', prompt: '回答“这是什么？”最自然的是：', sentenceDe: 'Was ist das? — ___ eine Lampe.', options: ['Das ist', 'Es hat', 'Er ist'], answer: 'Das ist', explain: '指认物品用 Das ist ...，不依赖物品本身的语法性别。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-02', unit: 'A1-U02', level: 'A1', index: 2, minutes: 8,
    title: '家具与房间', titleDe: 'Möbel und Zimmer',
    objectives: ['说出主要家具', '说出公寓房间名', '用 im / in der 说位置'],
    teach: [
      { h: '房间名与介词缩合', p: 'in + dem = im：im Wohnzimmer, im Bad。in + der = in der：in der Küche。A1 先记高频缩合形式。', de: 'Das Sofa steht im Wohnzimmer.', deZh: '沙发在客厅里。' }
    ],
    words: [
      C.n('das Sofa|die Sofas|沙发|Das Sofa ist bequem.|沙发很舒服。', { level: 'A1', topic: 'wohnen', art: 'sofa' }),
      C.n('das Bett|die Betten|床|Das Bett ist neu.|床是新的。', { level: 'A1', topic: 'wohnen', art: 'bett' }),
      C.n('der Schrank|die Schränke|柜子|Der Schrank ist voll.|柜子满了。', { level: 'A1', topic: 'wohnen', art: 'schrank' }),
      C.n('das Regal|die Regale|架子|Das Regal hängt an der Wand.|架子挂在墙上。', { level: 'A1', topic: 'wohnen', art: 'regal' }),
      C.n('die Küche|die Küchen|厨房|Die Küche ist klein.|厨房很小。', { level: 'A1', topic: 'wohnen', art: 'kueche' }),
      C.n('das Bad|die Bäder|浴室|Das Bad hat ein Fenster.|浴室有窗户。', { level: 'A1', topic: 'wohnen', art: 'bad' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的形式：', sentenceDe: 'Das Sofa steht ___ Wohnzimmer.', options: ['im', 'in der', 'am'], answer: 'im', explain: 'das Wohnzimmer → in dem = im。' },
      { type: 'choice', prompt: '“厨房里有一张桌子”最自然的是：', sentenceDe: 'In der Küche ___ ein Tisch.', options: ['steht', 'stehen', 'ist'], answer: 'steht', explain: '家具位置常用 stehen；主语 ein Tisch 是单数。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-03', unit: 'A1-U02', level: 'A1', index: 3, minutes: 8,
    title: '日常用品', titleDe: 'Dinge im Alltag',
    objectives: ['说出随身物品', '用 Das ist mein ... 指认', '注意名词复数'],
    teach: [
      { h: '指认物品', p: 'Das ist mein Schlüssel.（这是我的钥匙）Das sind meine Bücher.（这些是我的书）名词复数时用 Das sind ...，物主词也要变成 meine。', de: 'Das ist meine Tasche. Das sind meine Schlüssel.', deZh: '这是我的包。这些是我的钥匙。' }
    ],
    words: [
      C.n('das Buch|die Bücher|书|Das Buch ist spannend.|这本书很精彩。', { level: 'A1', topic: 'lernen', art: 'buch' }),
      C.n('der Schlüssel|die Schlüssel|钥匙|Der Schlüssel liegt auf dem Tisch.|钥匙在桌上。', { level: 'A1', topic: 'alltag', art: 'schluessel' }),
      C.n('die Tasche|die Taschen|包|Die Tasche ist schwer.|包很重。', { level: 'A1', topic: 'alltag', art: 'tasche' }),
      C.n('der Stift|die Stifte|笔|Hast du einen Stift?|你有笔吗？', { level: 'A1', topic: 'buero', art: 'stift' }),
      C.n('die Brille|die Brillen|眼镜|Meine Brille ist neu.|我的眼镜是新的。', { level: 'A1', topic: 'alltag', art: 'brille' }),
      C.p('Das ist mein ...|这是我的……|Das ist mein Handy.|这是我的手机。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的句子：', sentenceDe: 'Das ___ meine Bücher.', options: ['sind', 'ist', 'haben'], answer: 'sind', explain: '复数主语 meine Bücher 用 sind。' },
      { type: 'article', prompt: '选择正确冠词', headline: 'Schlüssel', meaning: '钥匙', options: ['der', 'die', 'das'], answer: 'der', explain: 'der Schlüssel，复数 die Schlüssel。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-04', unit: 'A1-U02', level: 'A1', index: 4, minutes: 8,
    title: '颜色', titleDe: 'Farben',
    objectives: ['说出六种基本颜色', '用 ... ist rot 描述物品', '注意颜色作定语时要变格'],
    teach: [
      { h: '颜色作表语不变格', p: 'Die Tasche ist rot. 这里 rot 在句末，不变格。若放在名词前就要变格：die rote Tasche。A1 先熟练使用表语形式。', de: 'Die Lampe ist gelb. Der Stuhl ist blau.', deZh: '灯是黄色的。椅子是蓝色的。' }
    ],
    words: [
      C.a('rot|红色的|Die Rose ist rot.|玫瑰是红色的。', { level: 'A1', topic: 'farben', art: 'rot', id: 'a.rot' }),
      C.a('blau|蓝色的|Der Himmel ist blau.|天空是蓝色的。', { level: 'A1', topic: 'farben', art: 'blau' }),
      C.a('grün|绿色的|Das Gras ist grün.|草是绿色的。', { level: 'A1', topic: 'farben', art: 'gruen' }),
      C.a('gelb|黄色的|Die Banane ist gelb.|香蕉是黄色的。', { level: 'A1', topic: 'farben', art: 'gelb' }),
      C.a('schwarz|黑色的|Mein Handy ist schwarz.|我的手机是黑色的。', { level: 'A1', topic: 'farben', art: 'schwarz' }),
      C.a('weiß|白色的|Das Papier ist weiß.|纸是白色的。', { level: 'A1', topic: 'farben', art: 'weiss' })
    ],
    exercises: [
      { type: 'choice', prompt: '“这把椅子是蓝色的”正确的说法是：', sentenceDe: 'Der Stuhl ist ___ .', options: ['blau', 'blaue', 'blauen'], answer: 'blau', explain: '颜色在句末作表语，不变格。' },
      { type: 'choice', prompt: '德国国旗从左到右的颜色是：', sentenceDe: 'Schwarz, ___ und Gold.', options: ['Rot', 'Blau', 'Grün'], answer: 'Rot', explain: '德国国旗是黑、红、金三色。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-05', unit: 'A1-U02', level: 'A1', index: 5, minutes: 9,
    title: '复数', titleDe: 'Der Plural',
    objectives: ['识别常见复数词尾', '正确使用 die 作复数冠词', '记住高频不规则复数'],
    teach: [
      { h: '复数冠词永远是 die', p: '不管单数是 der、die 还是 das，复数冠词都是 die。复数变化常见：-e（Tische）、-er（Kinder）、-n/-en（Lampen）、-s（Sofas），有些加变音（Stühle, Bücher, Häuser）。', de: 'der Tisch → die Tische / das Kind → die Kinder / die Lampe → die Lampen', deZh: '桌子→桌子们 / 孩子→孩子们 / 灯→灯们' },
      { h: '词典要连复数一起记', p: '德语词典通常标注复数形式。记忆时把 die Tische 整块背下来，比单记规则可靠。', de: 'der Apfel → die Äpfel', deZh: '苹果→苹果们' }
    ],
    words: [
      C.n('das Kind|die Kinder|孩子|Die Kinder spielen.|孩子们在玩。', { level: 'A1', topic: 'familie', art: 'kind' }),
      C.n('die Blume|die Blumen|花|Die Blumen sind schön.|花很美。', { level: 'A1', topic: 'natur', art: 'blume' }),
      C.n('der Freund|die Freunde|朋友（男）|Meine Freunde kommen.|我的朋友们来。', { level: 'A1', topic: 'person', emoji: '🧑' }),
      C.n('das Jahr|die Jahre|年|Das Jahr hat zwölf Monate.|一年有十二个月。', { level: 'A1', topic: 'zeit', emoji: '📅' }),
      C.n('die Stadt|die Städte|城市|Die Städte sind groß.|这些城市很大。', { level: 'A1', topic: 'stadt', art: 'stadt' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确复数：', sentenceDe: 'Das sind zwei ___ .', options: ['Brötchen', 'Brötchens', 'Brötchene'], answer: 'Brötchen', explain: 'das Brötchen 复数不变：die Brötchen。' },
      { type: 'choice', prompt: '选择正确复数：', sentenceDe: 'Ich sehe viele ___ .', options: ['Kinder', 'Kinds', 'Kinden'], answer: 'Kinder', explain: 'das Kind → die Kinder。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-06', unit: 'A1-U02', level: 'A1', index: 6, minutes: 8,
    title: '指示：这个和那个', titleDe: 'dieser, diese, dieses',
    objectives: ['用 dieser/diese/dieses 指认', '区分 hier 与 dort', '在句中使用指示词'],
    teach: [
      { h: '指示词跟着名词变', p: 'dieser Tisch（阳性）、diese Lampe（阴性）、dieses Buch（中性）、diese Stühle（复数）。指示词像冠词一样占第一位，后面名词大写。', de: 'Dieser Stuhl ist neu. Diese Lampe ist alt.', deZh: '这把椅子是新的。这盏灯是旧的。' },
      { h: 'hier 与 dort', p: 'hier 指近处“这里”，dort 指远处“那里”。问句：Was ist das dort? 回答：Das ist ein Regal. 注意 dort 在口语中也可用 da。', de: 'Hier ist mein Platz. Dort ist die Tür.', deZh: '这里是我的位置。那边是门。' }
    ],
    words: [
      C.w({ id: 'det.dieser', de: 'dieser / diese / dieses', pos: 'pron', zh: '这个', ex: 'Dieses Buch ist interessant.', exZh: '这本书很有趣。', level: 'A1', topic: 'allgemein', emoji: '👇' }),
      C.w({ id: 'adv.dort', de: 'dort', pos: 'adv', zh: '那里', ex: 'Dort steht ein Schrank.', exZh: '那里有一个柜子。', level: 'A1', topic: 'allgemein', emoji: '👉' }),
      C.w({ id: 'n.wand', de: 'Wand', pos: 'noun', g: 'die', pl: 'Wände', zh: '墙', ex: 'Das Regal hängt an der Wand.', exZh: '架子挂在墙上。', level: 'A1', topic: 'wohnen', emoji: '🧱' }),
      C.w({ id: 'n.boden', de: 'Boden', pos: 'noun', g: 'der', pl: 'Böden', zh: '地板；地面', ex: 'Der Boden ist sauber.', exZh: '地板很干净。', level: 'A1', topic: 'wohnen', emoji: '🟫' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确的指示词：', sentenceDe: '___ Lampe ist neu.', options: ['Diese', 'Dieser', 'Dieses'], answer: 'Diese', explain: 'die Lampe 是阴性，用 diese。' },
      { type: 'choice', prompt: '选择正确的指示词：', sentenceDe: '___ Buch gehört mir.', options: ['Dieses', 'Diese', 'Dieser'], answer: 'Dieses', explain: 'das Buch 是中性，用 dieses。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-07', unit: 'A1-U02', level: 'A1', index: 7, minutes: 8,
    title: '我的、你的', titleDe: 'mein und dein',
    objectives: ['使用 mein/dein 的四种形式', '区分 mein 与 meine', '描述自己的物品'],
    teach: [
      { h: '物主词跟着名词的性别走', p: 'mein Tisch（阳）、meine Lampe（阴）、mein Buch（中）、meine Bücher（复）。dein 同理：dein Stuhl, deine Tasche。物主词的词尾看后面的名词，不看拥有者。', de: 'mein Schlüssel — meine Tasche — mein Handy', deZh: '我的钥匙—我的包—我的手机' }
    ],
    words: [
      C.w({ id: 'det.mein', de: 'mein / meine', pos: 'pron', zh: '我的', ex: 'Das ist meine Tasche.', exZh: '这是我的包。', level: 'A1', topic: 'allgemein', emoji: '🫵' }),
      C.w({ id: 'det.dein', de: 'dein / deine', pos: 'pron', zh: '你的', ex: 'Ist das dein Stift?', exZh: '这是你的笔吗？', level: 'A1', topic: 'allgemein', emoji: '👉' }),
      C.w({ id: 'det.sein', de: 'sein / seine', pos: 'pron', zh: '他的', ex: 'Sein Hund ist klein.', exZh: '他的狗很小。', level: 'A1', topic: 'allgemein', emoji: '👨' }),
      C.w({ id: 'det.ihr', de: 'ihr / ihre', pos: 'pron', zh: '她的', ex: 'Ihre Tasche ist rot.', exZh: '她的包是红色的。', level: 'A1', topic: 'allgemein', emoji: '👩' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Das ist ___ Lampe.', options: ['meine', 'mein', 'meinen'], answer: 'meine', explain: 'die Lampe 是阴性，物主词加 -e：meine Lampe。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ist das ___ Schlüssel?', options: ['dein', 'deine', 'deinen'], answer: 'dein', explain: 'der Schlüssel 是阳性主格，用 dein。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-08', unit: 'A1-U02', level: 'A1', index: 8, minutes: 9,
    title: 'sein 与 haben', titleDe: 'sein und haben',
    objectives: ['背熟 sein/haben 的变位', '用它们描述人与物', '区分 es gibt 与 haben'],
    teach: [
      { h: '两个最重要的动词', p: 'sein：ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind。haben：ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben。', de: 'Ich bin Student. Ich habe ein Zimmer.', deZh: '我是学生。我有一个房间。' },
      { h: 'es gibt + 第四格', p: '表示“某处存在某物”用 es gibt：Es gibt einen Tisch. 这里 einen 是第四格。A1 先整体记住这个句型。', de: 'In der Küche gibt es einen Tisch.', deZh: '厨房里有一张桌子。' }
    ],
    words: [
      C.v('sein|ist|ist gewesen|是|Ich bin müde.|我累了。', { level: 'A1', topic: 'allgemein', id: 'v.sein' }),
      C.v('haben|hat|hat gehabt|有|Ich habe eine Frage.|我有一个问题。', { level: 'A1', topic: 'allgemein', id: 'v.haben' }),
      C.w({ id: 'pron.ich', de: 'ich', pos: 'pron', zh: '我', ex: 'Ich bin Bao.', exZh: '我是宝。', level: 'A1', topic: 'allgemein', emoji: '🙋' }),
      C.w({ id: 'pron.er', de: 'er', pos: 'pron', zh: '他', ex: 'Er ist Lehrer.', exZh: '他是老师。', level: 'A1', topic: 'allgemein', emoji: '👨' }),
      C.w({ id: 'pron.sie', de: 'sie', pos: 'pron', zh: '她；他们', ex: 'Sie sind Studenten.', exZh: '他们是大学生。', level: 'A1', topic: 'allgemein', emoji: '👩' }),
      C.w({ id: 'pron.wir', de: 'wir', pos: 'pron', zh: '我们', ex: 'Wir wohnen hier.', exZh: '我们住在这里。', level: 'A1', topic: 'allgemein', emoji: '👥' }),
      C.w({ id: 'pron.ihr', de: 'ihr', pos: 'pron', zh: '你们', ex: 'Ihr seid spät.', exZh: '你们迟到了。', level: 'A1', topic: 'allgemein', emoji: '👫' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: '___ du ein Handy?', options: ['Hast', 'Habst', 'Haben'], answer: 'Hast', explain: 'du 的 haben 变位是 hast。' },
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: 'Wir ___ Studenten.', options: ['sind', 'seid', 'ist'], answer: 'sind', explain: 'wir 的 sein 变位是 sind。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Es gibt ___ Tisch in der Küche.', options: ['einen', 'ein', 'eine'], answer: 'einen', explain: 'es gibt 后面接第四格：der Tisch → einen Tisch。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-09', unit: 'A1-U02', level: 'A1', index: 9, minutes: 8,
    title: '否定：nicht 与 kein', titleDe: 'nicht und kein',
    objectives: ['选择 nicht 或 kein', '否定名词与否定动词', '正确放置 nicht'],
    teach: [
      { h: 'kein 否定带不定冠词的名词', p: 'Ich habe einen Stuhl. → Ich habe keinen Stuhl. 否定 ein/eine 或零冠词的普通名词用 kein：kein Tisch, keine Lampe, kein Buch, keine Bücher。', de: 'Ich habe kein Buch. Das ist keine Lampe.', deZh: '我没有书。这不是灯。' },
      { h: 'nicht 否定其余成分', p: '否定动词、形容词、专有名词或整句用 nicht：Ich bin nicht müde. Das ist nicht mein Schlüssel. nicht 通常放在句末，或放在被否定的成分前。', de: 'Ich verstehe das nicht.', deZh: '我不明白这个。' }
    ],
    words: [
      C.w({ id: 'adv.nicht', de: 'nicht', pos: 'adv', zh: '不；没有', ex: 'Das ist nicht mein Buch.', exZh: '这不是我的书。', level: 'A1', topic: 'allgemein', emoji: '🚫' }),
      C.w({ id: 'det.kein', de: 'kein / keine', pos: 'pron', zh: '没有；不是某个', ex: 'Ich habe keine Zeit.', exZh: '我没有时间。', level: 'A1', topic: 'allgemein', emoji: '❌' }),
      C.w({ id: 'n.zeit', de: 'Zeit', pos: 'noun', g: 'die', pl: 'Zeiten', zh: '时间', ex: 'Ich habe heute keine Zeit.', exZh: '我今天没有时间。', level: 'A1', topic: 'zeit', emoji: '⏳' }),
      C.w({ id: 'n.geld', de: 'Geld', pos: 'noun', g: 'das', pl: '—', zh: '钱', ex: 'Ich habe kein Geld dabei.', exZh: '我没带钱。', level: 'A1', topic: 'alltag', emoji: '💶' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich habe ___ Stuhl.', options: ['keinen', 'kein', 'keine'], answer: 'keinen', explain: 'der Stuhl 作 haben 的宾语用第四格：keinen Stuhl。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Das ist ___ Lampe.', options: ['keine', 'kein', 'nicht'], answer: 'keine', explain: '否定带不定冠词的名词用 kein，die Lampe → keine Lampe。' },
      { type: 'choice', prompt: '“我不累”应该说：', sentenceDe: 'Ich bin ___ müde.', options: ['nicht', 'kein', 'keine'], answer: 'nicht', explain: 'müde 是形容词，用 nicht 否定。' }
    ]
  });

  C.lesson({
    id: 'A1-U02-10', unit: 'A1-U02', level: 'A1', index: 10, minutes: 10,
    title: '综合：寻找物品', titleDe: 'Herausforderung: Dinge finden',
    objectives: ['用 Wo ist ...? 问位置', '用 auf/unter/neben 描述位置', '完成寻找任务'],
    teach: [
      { h: '位置介词配第三格', p: 'Wo ist der Schlüssel? — Er liegt auf dem Tisch / unter dem Stuhl / neben dem Bett. 这些介词表示位置时后面用第三格：dem（阳/中）、der（阴）。', de: 'Die Brille liegt neben dem Buch.', deZh: '眼镜在书旁边。' }
    ],
    words: [
      C.w({ id: 'adv.da', de: 'da', pos: 'adv', zh: '那里；这儿', ex: 'Da ist mein Schlüssel!', exZh: '我的钥匙在这儿！', level: 'A1', topic: 'allgemein', emoji: '👇' }),
      C.w({ id: 'prep.auf', de: 'auf', pos: 'prep', zh: '在……上面', ex: 'Das Buch liegt auf dem Tisch.', exZh: '书在桌上。', level: 'A1', topic: 'allgemein', emoji: '⬆️' }),
      C.w({ id: 'prep.unter', de: 'unter', pos: 'prep', zh: '在……下面', ex: 'Die Tasche steht unter dem Tisch.', exZh: '包在桌子下面。', level: 'A1', topic: 'allgemein', emoji: '⬇️' }),
      C.w({ id: 'prep.neben', de: 'neben', pos: 'prep', zh: '在……旁边', ex: 'Der Stuhl steht neben dem Bett.', exZh: '椅子在床边。', level: 'A1', topic: 'allgemein', emoji: '↔️' }),
      C.p('Wo ist ...?|……在哪里？|Wo ist mein Handy?|我的手机在哪里？', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Der Schlüssel liegt ___ Tisch.', options: ['auf dem', 'auf den', 'auf der'], answer: 'auf dem', explain: '位置（Wo?）用第三格：der Tisch → dem Tisch。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Die Tasche steht ___ Bett.', options: ['neben dem', 'neben den', 'neben die'], answer: 'neben dem', explain: 'das Bett 第三格是 dem Bett。' },
      { type: 'order', prompt: '排列成礼貌的问句。', words: ['Entschuldigung', ',', 'wo', 'ist', 'der', 'Schlüssel', '?'], answer: 'Entschuldigung, wo ist der Schlüssel?', explain: '疑问词 wo 开头，动词 ist 在第二位。' },
      { type: 'speak', prompt: '大声说出你的房间：说出三件物品和它们的位置。', de: 'In meinem Zimmer steht ein Bett. Auf dem Tisch liegt ein Buch.', zh: '我的房间里有一张床。桌上有一本书。', tips: '注意 auf dem Tisch 的第三格。' }
    ]
  });
})();
