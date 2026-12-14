/* A2 · 单元 2（第 11–20 课）：城市生活与绿色日常 */
(function () {
  var C = window.PP_CONTENT;

  C.unit({
    id: 'A2-U02', level: 'A2', index: 2, title: '城市生活与绿色日常', titleDe: 'Stadtleben und Umwelt',
    theme: '搬家合租、银行转账、环保节能、健康生活、城市文化、科技发明、教育研究、职场规则与综合挑战。',
    area: 'community',
    objectives: ['在搬家、转账、垃圾分类等城市场景中完成沟通', '谈论环保、健康、文化与科技话题', '用频率副词与形容词表达日常习惯', '读懂通知、规则与说明中的关键信息']
  });

  C.lesson({
    id: 'A2-U02-01', unit: 'A2-U02', level: 'A2', index: 1, minutes: 9,
    title: '搬家与合租', titleDe: 'Umzug und Wohngemeinschaft',
    objectives: ['说清搬家安排', '认识室友与中介相关词汇', '用 beantragen 说申请事项'],
    teach: [
      { h: 'Umzug 与 Mitbewohner', p: 'der Umzug 是搬家（动词 umziehen）；der Mitbewohner 是合租室友，常缩写为 Mitbewohner/in。找房时可以用 der Makler 指房产中介。', de: 'Der Umzug in die neue Wohnung ist nächste Woche.', deZh: '下周搬到新公寓。' },
      { h: 'beantragen 的用法', p: 'beantragen 表示“正式申请”，接第四格：einen Ausweis beantragen（申请证件）、einen Termin beantragen。注意它不可分：Ich beantrage ...。', de: 'Ich beantrage einen neuen Ausweis.', deZh: '我申请一张新证件。' }
    ],
    words: [
      C.n('der Umzug|die Umzüge|搬家|Der Umzug in die neue Wohnung ist nächste Woche.|下周搬到新公寓。', { level: 'A2', topic: 'wohnen', emoji: '📦', collocations: ['einen Umzug planen|计划搬家', 'beim Umzug helfen|帮忙搬家'], family: ['umziehen|搬家', 'die Umzugskiste|搬家纸箱'] }),
      C.n('der Mitbewohner|die Mitbewohner|室友|Mein Mitbewohner kocht gern.|我的室友喜欢做饭。', { level: 'A2', topic: 'wohnen', emoji: '🧑‍🤝‍🧑', family: ['mit|一起', 'der Bewohner|住户'] }),
      C.n('der Makler|die Makler|房产中介|Der Makler zeigt uns die Wohnung.|中介带我们看房子。', { level: 'A2', topic: 'wohnen', emoji: '🏠', family: ['vermitteln|介绍；中介', 'die Vermittlung|中介服务'] }),
      C.n('die Gebühr|die Gebühren|费用；手续费|Die Gebühr für das Konto beträgt fünf Euro.|这个账户的手续费是五欧元。', { level: 'A2', topic: 'finanzen', emoji: '🧾', collocations: ['eine Gebühr zahlen|支付手续费', 'ohne Gebühr|免费，无手续费'], family: ['gebührenfrei|免手续费的'] }),
      C.v('beantragen|beantragt|hat beantragt|申请|Ich beantrage einen neuen Ausweis.|我申请一张新证件。', { level: 'A2', topic: 'behoerde', family: ['der Antrag|申请', 'die Beantragung|申请办理'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我的室友”德语是：', options: ['der Mitbewohner', 'der Umzug', 'der Makler'], answer: 'der Mitbewohner', explain: 'der Mitbewohner 是合租室友；der Umzug 是搬家；der Makler 是中介。' },
      { type: 'order', prompt: '把搬家句子排好。', words: ['Der', 'Umzug', 'ist', 'nächste', 'Woche', '.'], answer: 'Der Umzug ist nächste Woche.', explain: '主语 Der Umzug + 动词 ist + 时间状语 nächste Woche。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-02', unit: 'A2-U02', level: 'A2', index: 2, minutes: 9,
    title: '银行与转账', titleDe: 'Bank und Überweisung',
    objectives: ['说出账户与转账词汇', '用 überweisen 说转账', '区分 sparen 与 ausgeben'],
    teach: [
      { h: 'Konto、Überweisung 与 überweisen', p: 'das Konto 是账户；die Überweisung 是转账（名词）；动词是 überweisen：Ich überweise die Miete. 过去分词 überwiesen。', de: 'Bitte überweisen Sie die Miete bis Montag.', deZh: '请在周一前转账房租。' },
      { h: 'sparen 与 ausgeben', p: 'sparen 是存钱、节省：Wir sparen Geld. ausgeben 是花钱、支出，可分动词：Ich gebe zu viel Geld aus（gibt aus, hat ausgegeben）。', de: 'Ich gebe zu viel Geld aus und muss mehr sparen.', deZh: '我花钱太多，必须多存点钱。' }
    ],
    words: [
      C.n('das Konto|die Konten|账户|Ich eröffne ein neues Konto bei der Bank.|我在银行开一个新账户。', { level: 'A2', topic: 'finanzen', emoji: '🏦', collocations: ['ein Konto eröffnen|开账户', 'ein Konto kündigen|注销账户'], family: ['die Kontonummer|账号', 'die Bank|银行'], note: '复数不是 Kontos，而是 Konten。' }),
      C.n('die Überweisung|die Überweisungen|转账|Die Überweisung dauert zwei Tage.|转账需要两天。', { level: 'A2', topic: 'finanzen', emoji: '💸', collocations: ['eine Überweisung machen|进行转账', 'per Überweisung bezahlen|通过转账付款'], family: ['überweisen|转账'] }),
      C.v('überweisen|überweist|hat überwiesen|转账|Bitte überweisen Sie die Miete bis Montag.|请在周一前转账房租。', { level: 'A2', topic: 'finanzen', family: ['die Überweisung|转账', 'die Bank|银行'] }),
      C.v('sparen|spart|hat gespart|储蓄；节省|Wir sparen jeden Monat Geld für den Urlaub.|我们每个月存钱去度假。', { level: 'A2', topic: 'finanzen', opposite: ['ausgeben|花费；支出'], family: ['die Sparkasse|储蓄银行', 'sparsam|节俭的'] }),
      C.v('ausgeben|gibt aus|hat ausgegeben|花费；支出|Ich gebe zu viel Geld aus.|我花钱太多。', { level: 'A2', topic: 'finanzen', opposite: ['sparen|储蓄；节省'], family: ['die Ausgabe|支出；版本', 'ausgiebig|充分的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“转账”的名词形式是：', options: ['die Überweisung', 'das Konto', 'die Gebühr'], answer: 'die Überweisung', explain: 'die Überweisung 是转账；动词是 überweisen。' },
      { type: 'choice', prompt: '“我花钱太多”应填：', sentenceDe: 'Ich ___ zu viel Geld ___.', options: ['gebe ... aus', 'gebe ... auf', 'ausgebe ... —'], answer: 'gebe ... aus', explain: 'ausgeben 是可分动词：Ich gebe zu viel Geld aus.' }
    ]
  });

  C.lesson({
    id: 'A2-U02-03', unit: 'A2-U02', level: 'A2', index: 3, minutes: 9,
    title: '环保与垃圾分类', titleDe: 'Umwelt und Mülltrennung',
    objectives: ['谈论环境、能源与气候', '理解德国垃圾分类', '用 vermeiden 表达避免'],
    teach: [
      { h: 'Umwelt、Energie 与 Klima', p: 'die Umwelt 环境（常与 schützen 搭配：die Umwelt schützen）；die Energie 能源；das Klima 气候。三个词都常用单数。', de: 'Wir müssen die Umwelt schützen und Energie sparen.', deZh: '我们必须保护环境并节约能源。' },
      { h: 'Mülltrennung 与 vermeiden', p: 'die Mülltrennung 是垃圾分类，在德国是日常习惯；vermeiden 是“避免、防止”，过去分词 vermieden：Plastik vermeiden（避免塑料）。', de: 'In Deutschland ist Mülltrennung sehr wichtig.', deZh: '在德国垃圾分类非常重要。' }
    ],
    words: [
      C.n('die Umwelt|—|环境|Wir müssen die Umwelt schützen.|我们必须保护环境。', { level: 'A2', topic: 'umwelt', emoji: '🌍', collocations: ['die Umwelt schützen|保护环境', 'die Umwelt belasten|污染环境'], family: ['umweltfreundlich|环保的', 'der Umweltschutz|环境保护'] }),
      C.n('die Energie|die Energien|能源|Wir sparen Energie im Haushalt.|我们在家里节约能源。', { level: 'A2', topic: 'umwelt', emoji: '⚡', collocations: ['Energie sparen|节约能源', 'erneuerbare Energie|可再生能源'], family: ['energiesparend|节能的', 'die Solaranlage|太阳能设备'] }),
      C.n('das Klima|die Klimas|气候|Das Klima verändert sich weltweit.|全球气候正在变化。', { level: 'A2', topic: 'umwelt', emoji: '🌡️', collocations: ['das Klima schützen|保护气候', 'der Klimawandel|气候变化'], family: ['klimatisch|气候上的', 'das Klimaziel|气候目标'] }),
      C.n('die Mülltrennung|—|垃圾分类|In Deutschland ist Mülltrennung sehr wichtig.|在德国垃圾分类非常重要。', { level: 'A2', topic: 'umwelt', emoji: '🗑️', family: ['der Müll|垃圾', 'trennen|分开'] }),
      C.v('vermeiden|vermeidet|hat vermieden|避免；防止|Wir vermeiden Plastik, wo es geht.|我们尽可能避免使用塑料。', { level: 'A2', topic: 'umwelt', family: ['vermeidbar|可避免的', 'die Vermeidung|避免'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“保护环境”德语是：', options: ['die Umwelt schützen', 'die Umwelt sparen', 'das Klima trennen'], answer: 'die Umwelt schützen', explain: 'schützen = 保护；sparen 用于能源/钱，不用于环境。' },
      { type: 'choice', prompt: '“在德国垃圾分类很重要”应填：', sentenceDe: 'In Deutschland ist ___ sehr wichtig.', options: ['Mülltrennung', 'Gebühr', 'Aufführung'], answer: 'Mülltrennung', explain: 'die Mülltrennung 是垃圾分类；Aufführung 是演出。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-04', unit: 'A2-U02', level: 'A2', index: 4, minutes: 9,
    title: '健康生活', titleDe: 'Gesund leben',
    objectives: ['谈论饮食、运动与安全', '用 regelmäßig 表达规律习惯', '描述意外与受伤'],
    teach: [
      { h: 'Ernährung 与 Bewegung', p: 'die Ernährung 是饮食、营养：gesunde Ernährung；die Bewegung 是运动、活动：Bewegung an der frischen Luft。', de: 'Gesunde Ernährung und viel Bewegung halten uns fit.', deZh: '健康饮食和充足运动让我们保持健康。' },
      { h: 'Unfall 与 Verletzung', p: 'der Unfall 是意外事故（复数 die Unfälle）；die Verletzung 是伤处、受伤。regelmäßig 是“定期的、规律的”。', de: 'Bei dem Unfall gab es zum Glück nur eine kleine Verletzung.', deZh: '这次事故幸运地只造成了一点轻伤。' }
    ],
    words: [
      C.n('die Ernährung|—|饮食；营养|Gesunde Ernährung ist wichtig für den Körper.|健康的饮食对身体很重要。', { level: 'A2', topic: 'gesundheit', emoji: '🥗', collocations: ['gesunde Ernährung|健康饮食', 'sich gesund ernähren|吃得健康'], family: ['ernähren|喂养；供养', 'die Nahrung|食物'] }),
      C.n('die Bewegung|die Bewegungen|运动；活动|Bewegung an der frischen Luft tut gut.|在户外活动对身体有好处。', { level: 'A2', topic: 'gesundheit', emoji: '🏃', collocations: ['in Bewegung bleiben|保持活动', 'sich viel bewegen|多活动'], family: ['sich bewegen|活动；移动', 'beweglich|灵活的'] }),
      C.n('der Unfall|die Unfälle|事故|Mein Nachbar hatte einen kleinen Unfall.|我的邻居出了个小事故。', { level: 'A2', topic: 'gesundheit', emoji: '🚧', collocations: ['einen Unfall haben|发生事故', 'einen Unfall vermeiden|避免事故'], family: ['verunglücken|出事故', 'die Unfallversicherung|意外保险'] }),
      C.n('die Verletzung|die Verletzungen|伤；受伤|Die Verletzung am Knie tut weh.|膝盖的伤很疼。', { level: 'A2', topic: 'gesundheit', emoji: '🩹', family: ['sich verletzen|受伤', 'verletzt|受伤的'] }),
      C.a('regelmäßig|定期的；规律的|Man sollte regelmäßig Pausen machen.|人应该定期休息。', { level: 'A2', topic: 'zeit', opposite: ['selten|很少'], family: ['die Regel|规则', 'regeln|调节'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“健康饮食”德语是：', options: ['gesunde Ernährung', 'kleine Verletzung', 'starke Bewegung'], answer: 'gesunde Ernährung', explain: 'die Ernährung 是饮食；gesund 作定语加词尾 -e。' },
      { type: 'choice', prompt: '“事故”对应的德语名词是：', options: ['der Unfall', 'die Bewegung', 'die Ernährung'], answer: 'der Unfall', explain: 'der Unfall 是事故；die Bewegung 是运动。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-05', unit: 'A2-U02', level: 'A2', index: 5, minutes: 9,
    title: '城市与文化', titleDe: 'Stadt und Kultur',
    objectives: ['谈论展览、演出与俱乐部', '用 verschieden 表达不同', '看懂演出与门票信息'],
    teach: [
      { h: 'Ausstellung、Aufführung 与 Eintrittskarte', p: 'die Ausstellung 是展览；die Aufführung 是演出；die Eintrittskarte 是门票。看展或看演出常用动词 besuchen：eine Ausstellung besuchen。', de: 'Für die Ausstellung brauchen wir eine Eintrittskarte.', deZh: '看这个展览我们需要门票。' },
      { h: 'Verein 与 verschieden', p: 'der Verein 是协会、俱乐部（如 Sportverein 体育俱乐部）。verschieden 是“不同的”：Die beiden sind sehr verschieden.', de: 'Er spielt Fußball in einem Verein.', deZh: '他在一个俱乐部踢足球。' }
    ],
    words: [
      C.n('die Ausstellung|die Ausstellungen|展览|Die Ausstellung im Museum beginnt morgen.|博物馆的展览明天开始。', { level: 'A2', topic: 'kultur', emoji: '🖼️', collocations: ['eine Ausstellung besuchen|参观展览', 'eine Ausstellung eröffnen|举办展览'], family: ['ausstellen|展出', 'der Aussteller|参展商'] }),
      C.n('die Eintrittskarte|die Eintrittskarten|门票|Eine Eintrittskarte kostet zehn Euro.|一张门票十欧元。', { level: 'A2', topic: 'kultur', emoji: '🎫', collocations: ['eine Eintrittskarte kaufen|买门票', 'die Eintrittskarte vorzeigen|出示门票'], family: ['der Eintritt|入场；门票', 'eintreten|进入'] }),
      C.n('der Verein|die Vereine|协会；俱乐部|Er spielt Fußball in einem Verein.|他在一个俱乐部踢足球。', { level: 'A2', topic: 'kultur', emoji: '⚽', collocations: ['einem Verein beitreten|加入一个俱乐部', 'Mitglied in einem Verein sein|是俱乐部成员'], family: ['vereinigen|联合', 'die Vereinigung|联合；协会'] }),
      C.n('die Aufführung|die Aufführungen|演出|Die Aufführung im Theater war wunderbar.|剧院的演出非常精彩。', { level: 'A2', topic: 'kultur', emoji: '🎭', collocations: ['eine Aufführung sehen|看一场演出', 'die Aufführung beginnt um acht Uhr|演出八点开始'], family: ['aufführen|上演', 'die Aufführung|演出'] }),
      C.a('verschieden|不同的|Die beiden Brüder sind sehr verschieden.|兄弟俩非常不同。', { level: 'A2', topic: 'allgemein', opposite: ['gleich|相同的'], family: ['die Verschiedenheit|差异', 'sich unterscheiden|有区别'] })
    ],
    exercises: [
      { type: 'choice', prompt: '看展览需要什么？', sentenceDe: 'Für die Ausstellung brauchen wir eine ___.', options: ['Eintrittskarte', 'Gebühr', 'Mülltrennung'], answer: 'Eintrittskarte', explain: 'die Eintrittskarte 是门票；Gebühr 是费用/手续费。' },
      { type: 'order', prompt: '把句子排好。', words: ['Die', 'Aufführung', 'war', 'wunderbar', '.'], answer: 'Die Aufführung war wunderbar.', explain: '主语 + 动词过去时 war + 表语 wunderbar。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-06', unit: 'A2-U02', level: 'A2', index: 6, minutes: 9,
    title: '科技与发明', titleDe: 'Technik und Erfindungen',
    objectives: ['谈论技术、机器与发明', '用 erfinden 说发明', '区分 benutzen 与 erfinden'],
    teach: [
      { h: 'Technik、Maschine 与 Erfindung', p: 'die Technik 是技术；die Maschine 是机器；die Erfindung 是发明（动词 erfinden：erfindet, hat erfunden）。', de: 'Das Rad war eine wichtige Erfindung.', deZh: '轮子是一项重要的发明。' },
      { h: 'benutzen 的用法', p: 'benutzen 表示“使用”，接第四格：Darf ich deinen Stift benutzen?（我可以用你的笔吗？）也可用 verwenden，但 benutzen 更口语。', de: 'Darf ich deinen Stift benutzen?', deZh: '我可以用你的笔吗？' }
    ],
    words: [
      C.n('die Technik|die Techniken|技术|Moderne Technik macht das Leben leichter.|现代技术让生活更轻松。', { level: 'A2', topic: 'technik', emoji: '⚙️', collocations: ['moderne Technik|现代技术', 'mit Technik umgehen|使用技术设备'], family: ['technisch|技术的', 'der Techniker|技术员'] }),
      C.n('die Erfindung|die Erfindungen|发明|Das Rad war eine wichtige Erfindung.|轮子是一项重要发明。', { level: 'A2', topic: 'technik', emoji: '💡', collocations: ['eine Erfindung machen|做出发明', 'eine wichtige Erfindung|一项重要发明'], family: ['erfinden|发明', 'der Erfinder|发明家'] }),
      C.n('die Maschine|die Maschinen|机器|Die Maschine in der Fabrik läuft rund um die Uhr.|工厂里的机器昼夜运转。', { level: 'A2', topic: 'technik', emoji: '🏭', collocations: ['eine Maschine bedienen|操作机器', 'die Maschine läuft|机器运转'], family: ['maschinell|机械的', 'die Waschmaschine|洗衣机'] }),
      C.v('erfinden|erfindet|hat erfunden|发明|Die Firma will ein neues Gerät erfinden.|这家公司想发明一种新设备。', { level: 'A2', topic: 'technik', family: ['die Erfindung|发明', 'der Erfinder|发明家'] }),
      C.v('benutzen|benutzt|hat benutzt|使用|Darf ich deinen Stift benutzen?|我可以用你的笔吗？', { level: 'A2', topic: 'allgemein', family: ['die Benutzung|使用', 'benutzbar|可用的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我可以用你的笔吗？”应填：', sentenceDe: 'Darf ich deinen Stift ___?', options: ['benutzen', 'erfinden', 'vermeiden'], answer: 'benutzen', explain: 'benutzen 是使用；erfinden 是发明；vermeiden 是避免。' },
      { type: 'choice', prompt: 'Das Rad war eine wichtige ___. 填哪个词最合适？', sentenceDe: 'Das Rad war eine wichtige ___.', options: ['Erfindung', 'Maschine', 'Bewegung'], answer: 'Erfindung', explain: '轮子是一项发明（Erfindung）。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-07', unit: 'A2-U02', level: 'A2', index: 7, minutes: 9,
    title: '教育与研究', titleDe: 'Bildung und Forschung',
    objectives: ['谈论教育、科研与大学课堂', '用 erlauben 与 verbieten 说允许和禁止', '理解规则告示'],
    teach: [
      { h: 'Bildung、Forschung 与 Vorlesung', p: 'die Bildung 是教育；die Forschung 是研究；die Vorlesung 是大学里的大课、讲座。', de: 'Die Vorlesung beginnt um neun Uhr.', deZh: '大课九点开始。' },
      { h: 'erlauben 与 verbieten', p: 'erlauben 是允许：Meine Eltern erlauben mir den Ausflug（第三格 + 第四格）；verbieten 是禁止：Hier ist es verboten, zu rauchen.', de: 'Hier ist es verboten, zu rauchen.', deZh: '这里禁止吸烟。' }
    ],
    words: [
      C.n('die Bildung|—|教育|Bildung öffnet viele Türen.|教育打开许多扇门。', { level: 'A2', topic: 'bildung', emoji: '🎓', collocations: ['gute Bildung|良好的教育', 'Bildung und Forschung|教育与研究'], family: ['bilden|教育；形成', 'gebildet|有教养的'] }),
      C.n('die Forschung|die Forschungen|研究|Die Forschung an neuen Medikamenten dauert lange.|新药的研究耗时很久。', { level: 'A2', topic: 'bildung', emoji: '🔬', collocations: ['Forschung betreiben|从事研究', 'die medizinische Forschung|医学研究'], family: ['forschen|研究', 'der Forscher|研究人员'] }),
      C.n('die Vorlesung|die Vorlesungen|大学讲座；大课|Die Vorlesung beginnt um neun Uhr.|大课九点开始。', { level: 'A2', topic: 'bildung', emoji: '📚', collocations: ['eine Vorlesung besuchen|去听讲座', 'eine Vorlesung halten|讲授一门课'], family: ['vorlesen|朗读', 'der Professor|教授'] }),
      C.v('erlauben|erlaubt|hat erlaubt|允许|Meine Eltern erlauben mir den Ausflug.|我的父母允许我去郊游。', { level: 'A2', topic: 'kommunikation', opposite: ['verbieten|禁止'], family: ['die Erlaubnis|许可', 'erlaubt|允许的'] }),
      C.v('verbieten|verbietet|hat verboten|禁止|Hier ist es verboten, zu rauchen.|这里禁止吸烟。', { level: 'A2', topic: 'kommunikation', opposite: ['erlauben|允许'], family: ['das Verbot|禁令', 'verboten|被禁止的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“这里禁止吸烟”最自然的是：', sentenceDe: 'Hier ist es ___, zu rauchen.', options: ['verboten', 'erlaubt', 'regular'], answer: 'verboten', explain: 'verboten 是“被禁止的”；erlaubt 是“被允许的”。' },
      { type: 'choice', prompt: '“大学大课/讲座”是：', options: ['die Vorlesung', 'die Forschung', 'die Bildung'], answer: 'die Vorlesung', explain: 'die Vorlesung 指大学里的讲座课；Forschung 是研究。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-08', unit: 'A2-U02', level: 'A2', index: 8, minutes: 9,
    title: '求职与职场规则', titleDe: 'Arbeit und Regeln',
    objectives: ['谈论失业、工资与辞职', '用 empfehlen 给出推荐', '用 vorbereiten 说准备'],
    teach: [
      { h: 'Arbeitslosigkeit 与 Lohn', p: 'die Arbeitslosigkeit 是失业（形容词 arbeitslos）；der Lohn 是工资，常指按小时或计件支付的报酬（固定月薪常用 das Gehalt）。', de: 'Der Lohn wird am Monatsende ausgezahlt.', deZh: '工资在月底发放。' },
      { h: 'empfehlen、vorbereiten 与 kündigen', p: 'empfehlen 是推荐（empfiehlt, hat empfohlen）；vorbereiten 是准备（bereitet vor, hat vorbereitet）；kündigen 是辞职或解约。', de: 'Ich muss mich auf die Prüfung vorbereiten.', deZh: '我必须为考试做准备。' }
    ],
    words: [
      C.n('die Arbeitslosigkeit|—|失业|Arbeitslosigkeit ist für viele Familien schwer.|失业对许多家庭来说很难。', { level: 'A2', topic: 'beruf', emoji: '📉', opposite: ['die Beschäftigung|就业'], family: ['arbeitslos|失业的', 'der Arbeitslose|失业者'] }),
      C.n('der Lohn|die Löhne|工资（计时/计件）|Der Lohn wird am Monatsende ausgezahlt.|工资在月底发放。', { level: 'A2', topic: 'beruf', emoji: '💵', opposite: ['das Gehalt|固定月薪'], collocations: ['den Lohn auszahlen|发放工资', 'ein fairer Lohn|公平的工资'], family: ['belohnen|奖励', 'die Belohnung|奖励'] }),
      C.v('kündigen|kündigt|hat gekündigt|辞职；解约|Sie möchte ihren alten Job kündigen.|她想辞掉原来的工作。', { level: 'A2', topic: 'beruf', family: ['die Kündigung|解约通知', 'die Kündigungsfrist|解约期限'] }),
      C.v('empfehlen|empfiehlt|hat empfohlen|推荐|Können Sie mir ein gutes Buch empfehlen?|您能推荐一本好书吗？', { level: 'A2', topic: 'kommunikation', family: ['die Empfehlung|推荐', 'empfehlenswert|值得推荐的'] }),
      C.v('vorbereiten|bereitet vor|hat vorbereitet|准备|Ich muss mich auf die Prüfung vorbereiten.|我必须为考试做准备。', { level: 'A2', topic: 'beruf', family: ['die Vorbereitung|准备', 'vorbereitet|准备好的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“为考试做准备”应填：', sentenceDe: 'Ich muss mich auf die Prüfung ___.', options: ['vorbereiten', 'empfehlen', 'kündigen'], answer: 'vorbereiten', explain: 'sich auf + 第四格 vorbereiten 表示为……做准备。' },
      { type: 'choice', prompt: '“失业”对应的德语名词是：', options: ['die Arbeitslosigkeit', 'der Lohn', 'die Vorlesung'], answer: 'die Arbeitslosigkeit', explain: 'die Arbeitslosigkeit 是失业；arbeitslos 是失业的。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-09', unit: 'A2-U02', level: 'A2', index: 9, minutes: 9,
    title: '友谊与日常', titleDe: 'Freundschaft und Alltag',
    objectives: ['谈论友谊、回忆与活动', '用 sich erinnern 说记得', '用 teilnehmen 与 organisieren 说参与'],
    teach: [
      { h: 'Freundschaft 与 sich erinnern', p: 'die Freundschaft 是友谊；sich erinnern an + 第四格表示“想起、记得”：Ich erinnere mich an meine Schulzeit.', de: 'Ich erinnere mich an meine Schulzeit.', deZh: '我记得我的学生时代。' },
      { h: 'teilnehmen 与 organisieren', p: 'teilnehmen an + 第三格（参加某项活动）：Möchtest du an dem Kurs teilnehmen? 可分动词：nimmt teil, hat teilgenommen。organisieren 是组织。', de: 'Wir organisieren ein Fest für die Nachbarn.', deZh: '我们为邻居组织一场节日活动。' }
    ],
    words: [
      C.n('die Freundschaft|die Freundschaften|友谊|Eine gute Freundschaft hält ein Leben lang.|真挚的友谊能持续一生。', { level: 'A2', topic: 'kommunikation', emoji: '🤝', collocations: ['eine Freundschaft schließen|结下友谊', 'eine gute Freundschaft|一段美好的友谊'], family: ['der Freund|朋友', 'befreundet|友好的'] }),
      C.v('sich erinnern|erinnert sich|hat sich erinnert|想起；记得|Ich erinnere mich an meine Schulzeit.|我记得我的学生时代。', { level: 'A2', topic: 'kommunikation', family: ['die Erinnerung|回忆', 'erinnern|提醒'] }),
      C.v('bemerken|bemerkt|hat bemerkt|注意到|Ich bemerke, dass du müde bist.|我注意到你累了。', { level: 'A2', topic: 'kommunikation', family: ['bemerkenswert|值得注意的', 'die Bemerkung|评论'] }),
      C.v('teilnehmen|nimmt teil|hat teilgenommen|参加|Möchtest du an dem Kurs teilnehmen?|你想参加这个课程吗？', { level: 'A2', topic: 'kommunikation', family: ['der Teilnehmer|参加者', 'die Teilnahme|参与'] }),
      C.v('organisieren|organisiert|hat organisiert|组织|Wir organisieren ein Fest für die Nachbarn.|我们为邻居组织一场庆祝活动。', { level: 'A2', topic: 'kommunikation', family: ['die Organisation|组织', 'organisiert|有组织的'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我记得我的学生时代”应填：', sentenceDe: 'Ich erinnere ___ an meine Schulzeit.', options: ['mich', 'mir', 'dir'], answer: 'mich', explain: 'sich erinnern 是反身动词：Ich erinnere mich an ...。' },
      { type: 'choice', prompt: '“参加课程”最自然的是：', sentenceDe: 'Möchtest du an dem Kurs ___?', options: ['teilnehmen', 'organisieren', 'bemerken'], answer: 'teilnehmen', explain: 'teilnehmen an + 第三格 表示参加某项活动。' }
    ]
  });

  C.lesson({
    id: 'A2-U02-10', unit: 'A2-U02', level: 'A2', index: 10, minutes: 11,
    title: '综合：城市生活挑战', titleDe: 'Herausforderung: Stadtleben',
    objectives: ['综合运用搬家、环保、健康与文化词汇', '用频率副词描述日常节奏', '表达“突然”“不可能”等感受'],
    teach: [
      { h: '频率副词与日常节奏', p: 'täglich（每天）、wöchentlich（每周）、monatlich（每月）可作副词直接修饰动词：Ich fahre täglich Fahrrad. / Die Miete wird monatlich überwiesen.', de: 'Ich fahre täglich mit dem Fahrrad zur Arbeit.', deZh: '我每天骑自行车上班。' },
      { h: 'plötzlich 与 unmöglich', p: 'plötzlich 是“突然地”：Plötzlich begann es zu regnen. unmöglich 是“不可能的”：Das ist leider unmöglich.', de: 'Plötzlich begann es stark zu regnen.', deZh: '突然下起了大雨。' }
    ],
    words: [
      C.a('plötzlich|突然的；突然地|Plötzlich begann es stark zu regnen.|突然下起了大雨。', { level: 'A2', topic: 'allgemein', opposite: ['allmählich|逐渐地'], family: ['der Augenblick|瞬间'] }),
      C.a('täglich|每天的；每天|Ich fahre täglich mit dem Fahrrad zur Arbeit.|我每天骑自行车上班。', { level: 'A2', topic: 'zeit', family: ['der Tag|天', 'die Tageszeitung|日报'] }),
      C.a('wöchentlich|每周的；每周|Wir treffen uns wöchentlich im Café.|我们每周在咖啡馆见面。', { level: 'A2', topic: 'zeit', family: ['die Woche|周', 'das Wochenende|周末'] }),
      C.a('monatlich|每月的；每月|Die Miete wird monatlich überwiesen.|房租每月转账。', { level: 'A2', topic: 'zeit', family: ['der Monat|月', 'der Monatslohn|月薪'] }),
      C.a('unmöglich|不可能的|Das ist leider unmöglich.|可惜这是不可能的。', { level: 'A2', topic: 'allgemein', opposite: ['möglich|可能的'], family: ['die Möglichkeit|可能性', 'ermöglichen|使成为可能'] })
    ],
    exercises: [
      { type: 'choice', prompt: '“我每天骑自行车”中“每天”应填：', sentenceDe: 'Ich fahre ___ mit dem Fahrrad.', options: ['täglich', 'monatlich', 'plötzlich'], answer: 'täglich', explain: 'täglich = 每天；monatlich = 每月；plötzlich = 突然。' },
      { type: 'choice', prompt: '“这是不可能的”应填：', sentenceDe: 'Das ist leider ___.', options: ['unmöglich', 'wöchentlich', 'ähnlich'], answer: 'unmöglich', explain: 'unmöglich = 不可能的；möglich 是可能的。' },
      { type: 'order', prompt: '把句子排好。', words: ['Die', 'Miete', 'wird', 'monatlich', 'überwiesen', '.'], answer: 'Die Miete wird monatlich überwiesen.', explain: '被动语态：Die Miete wird monatlich überwiesen.' }
    ]
  });
})();
