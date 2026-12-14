/* A1 · 单元 5–7（第 71–100 课） */
(function () {
  var C = window.PP_CONTENT;

  /* ===================== 单元 5 ===================== */
  C.unit({
    id: 'A1-U05', level: 'A1', index: 5, title: '城市交通', titleDe: 'Stadt und Verkehr',
    theme: '地点、方向、交通工具、车站标识、问路、购票与延误。',
    area: 'station',
    objectives: ['问路并听懂方向', '买一张车票', '处理换乘与延误']
  });

  C.lesson({
    id: 'A1-U05-01', unit: 'A1-U05', level: 'A1', index: 1, minutes: 8,
    title: '城里的地点', titleDe: 'Orte in der Stadt',
    objectives: ['说出常见城市地点', '用 Wo ist ...? 询问', '理解地点名词的冠词'],
    teach: [
      { h: '地点名词', p: 'der Bahnhof, die Schule, die Apotheke, der Supermarkt, der Park, das Kino。问位置：Wo ist der Bahnhof? 回答：Er ist gleich dort. / Am Marktplatz.', de: 'Wo ist die Apotheke? — Sie ist neben dem Supermarkt.', deZh: '药店在哪里？——在超市旁边。' }
    ],
    words: [
      C.n('der Bahnhof|die Bahnhöfe|火车站|Der Bahnhof ist groß.|火车站很大。', { level: 'A1', topic: 'stadt', art: 'bahnhof' }),
      C.n('die Schule|die Schulen|学校|Die Schule ist neben dem Park.|学校在公园旁边。', { level: 'A1', topic: 'stadt', art: 'schule' }),
      C.n('die Apotheke|die Apotheken|药店|Die Apotheke ist heute offen.|药店今天开门。', { level: 'A1', topic: 'stadt', art: 'apotheke' }),
      C.n('der Supermarkt|die Supermärkte|超市|Der Supermarkt schließt um acht.|超市八点关门。', { level: 'A1', topic: 'stadt', art: 'supermarkt' }),
      C.n('der Park|die Parks|公园|Der Park ist grün.|公园绿意盎然。', { level: 'A1', topic: 'stadt', art: 'park' }),
      C.n('das Kino|die Kinos|电影院|Das Kino ist im Zentrum.|电影院在市中心。', { level: 'A1', topic: 'stadt', emoji: '🎬' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确冠词：', sentenceDe: '___ Apotheke ist dort.', options: ['Die', 'Der', 'Das'], answer: 'Die', explain: 'die Apotheke 是阴性。' },
      { type: 'choice', prompt: '“超市在火车站旁边”正确的是：', sentenceDe: 'Der Supermarkt ist ___ Bahnhof.', options: ['neben dem', 'neben den', 'neben der'], answer: 'neben dem', explain: '位置用第三格：der Bahnhof → dem Bahnhof。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-02', unit: 'A1-U05', level: 'A1', index: 2, minutes: 8,
    title: '方向', titleDe: 'Richtungen',
    objectives: ['说出左、右、直走', '描述距离远近', '听懂简单指路'],
    teach: [
      { h: '指路三件套', p: 'links（左）、rechts（右）、geradeaus（直走）。问路：Wie komme ich zum Bahnhof? 指路：Gehen Sie hier geradeaus, dann links.', de: 'Gehen Sie geradeaus, dann die erste Straße rechts.', deZh: '一直走，然后第一条街右转。' }
    ],
    words: [
      C.a('links|左边|Die Apotheke ist links.|药店在左边。', { level: 'A1', topic: 'verkehr', emoji: '⬅️', pos: 'adv' }),
      C.a('rechts|右边|Gehen Sie rechts.|请向右走。', { level: 'A1', topic: 'verkehr', emoji: '➡️', pos: 'adv' }),
      C.a('geradeaus|直走|Gehen Sie geradeaus.|请一直走。', { level: 'A1', topic: 'verkehr', emoji: '⬆️', pos: 'adv' }),
      C.n('die Ecke|die Ecken|角落；街角|An der Ecke ist ein Café.|街角有一家咖啡馆。', { level: 'A1', topic: 'stadt', emoji: '📐' }),
      C.a('weit|远的|Das ist zu weit.|那太远了。', { level: 'A1', topic: 'verkehr', emoji: '📏' }),
      C.a('nah|近的|Der Bahnhof ist nah.|火车站很近。', { level: 'A1', topic: 'verkehr', emoji: '📍' })
    ],
    exercises: [
      { type: 'listen', audio: 'Gehen Sie geradeaus, dann links.', prompt: '听指路，选出正确的路线。', options: ['直走，然后左转', '左转，然后直走', '右转，然后直走'], answer: '直走，然后左转', explain: 'geradeaus 直走；links 左。' },
      { type: 'choice', prompt: '“最近的药店在哪里？”最自然的是：', sentenceDe: 'Wo ist die ___ Apotheke?', options: ['nächste', 'nahe', 'nächsten'], answer: 'nächste', explain: 'die Apotheke 是阴性，形容词定语：die nächste Apotheke。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-03', unit: 'A1-U05', level: 'A1', index: 3, minutes: 8,
    title: '交通工具', titleDe: 'Verkehrsmittel',
    objectives: ['说出交通工具', '用 mit + 第三格', '说骑车、坐车'],
    teach: [
      { h: 'mit dem / mit der', p: '表示乘坐交通工具用 mit + 第三格：mit dem Bus, mit dem Zug, mit dem Fahrrad, mit der Bahn。步行说 zu Fuß。', de: 'Ich fahre mit dem Bus. Ich gehe zu Fuß.', deZh: '我坐公交。我步行。' }
    ],
    words: [
      C.n('der Bus|die Busse|公交车|Der Bus kommt gleich.|公交马上来。', { level: 'A1', topic: 'verkehr', art: 'bus' }),
      C.n('die Bahn|die Bahnen|铁路；火车|Die Bahn ist pünktlich.|火车准点。', { level: 'A1', topic: 'verkehr', art: 'bahn' }),
      C.n('der Zug|die Züge|火车|Der Zug fährt um acht.|火车八点开。', { level: 'A1', topic: 'verkehr', art: 'zug' }),
      C.n('das Fahrrad|die Fahrräder|自行车|Ich fahre mit dem Fahrrad.|我骑自行车。', { level: 'A1', topic: 'verkehr', art: 'fahrrad', id: 'n.fahrrad' }),
      C.n('das Auto|die Autos|汽车|Das Auto ist neu.|这辆车是新的。', { level: 'A1', topic: 'verkehr', art: 'auto' }),
      C.n('das Flugzeug|die Flugzeuge|飞机|Das Flugzeug landet.|飞机降落了。', { level: 'A1', topic: 'verkehr', emoji: '✈️' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich fahre mit ___ Bus.', options: ['dem', 'den', 'der'], answer: 'dem', explain: 'mit 后面用第三格：der Bus → dem Bus。' },
      { type: 'choice', prompt: '“我步行”正确的是：', sentenceDe: 'Ich gehe ___ .', options: ['zu Fuß', 'mit Fuß', 'auf Fuß'], answer: 'zu Fuß', explain: '步行是固定表达 zu Fuß gehen。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-04', unit: 'A1-U05', level: 'A1', index: 4, minutes: 8,
    title: '车站标识', titleDe: 'Am Bahnhof',
    objectives: ['看懂车站指示牌', '问站台与出口', '理解 Ankunft / Abfahrt'],
    teach: [
      { h: '车站高频词', p: 'das Gleis（站台轨道）、der Ausgang（出口）、der Eingang（入口）、die Fahrkarte（车票）、der Schalter（柜台）、die Ankunft（到达）。标识常省略冠词：Ausgang → 出口。', de: 'Der Zug fährt von Gleis drei ab.', deZh: '火车从3号站台出发。' }
    ],
    words: [
      C.n('das Gleis|die Gleise|站台轨道|Der Zug steht auf Gleis fünf.|火车在5号轨道。', { level: 'A1', topic: 'verkehr', emoji: '🛤️' }),
      C.n('der Ausgang|die Ausgänge|出口|Der Ausgang ist rechts.|出口在右边。', { level: 'A1', topic: 'verkehr', emoji: '🚪' }),
      C.n('der Eingang|die Eingänge|入口|Der Eingang ist vorne.|入口在前面。', { level: 'A1', topic: 'verkehr', emoji: '🚪' }),
      C.n('die Fahrkarte|die Fahrkarten|车票|Ich kaufe eine Fahrkarte.|我买一张车票。', { level: 'A1', topic: 'verkehr', emoji: '🎫' }),
      C.n('der Schalter|die Schalter|柜台|Der Schalter ist geschlossen.|柜台关着。', { level: 'A1', topic: 'verkehr', emoji: '🪟' }),
      C.n('die Ankunft|die Ankünfte|到达|Ankunft um neun Uhr.|九点到达。', { level: 'A1', topic: 'verkehr', emoji: '🛬' })
    ],
    exercises: [
      { type: 'choice', prompt: '“出口”的德语是：', sentenceDe: '', options: ['Ausgang', 'Eingang', 'Ankunft'], answer: 'Ausgang', explain: 'Ausgang 出口；Eingang 入口。' },
      { type: 'listen', audio: 'Der Zug fährt von Gleis drei ab.', prompt: '听广播，火车从几号站台出发？', options: ['3', '13', '30'], answer: '3', explain: 'Gleis drei 是3号站台。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-05', unit: 'A1-U05', level: 'A1', index: 5, minutes: 8,
    title: '问路', titleDe: 'Nach dem Weg fragen',
    objectives: ['礼貌地打断路人', '问怎么去某地', '重复确认方向'],
    teach: [
      { h: '问路礼貌三句', p: 'Entschuldigung, wie komme ich zum Bahnhof?（不好意思，去火车站怎么走？）Wo ist hier die nächste Apotheke?（这附近最近的药店在哪里？）Können Sie das wiederholen?（您能再说一遍吗？）', de: 'Entschuldigung, wie komme ich zum Zentrum?', deZh: '不好意思，去市中心怎么走？' },
      { h: 'zum / zur', p: 'zu + dem = zum（阳/中），zu + der = zur（阴）。zum Bahnhof、zum Kino、zur Schule、zur Apotheke。', de: 'zum Bahnhof — zur Apotheke', deZh: '去火车站—去药店' }
    ],
    words: [
      C.p('Wie komme ich ...?|我怎么去……？|Wie komme ich zum Bahnhof?|去火车站怎么走？', { level: 'A1', topic: 'verkehr' }),
      C.p('zu Fuß|步行|Ich gehe zu Fuß.|我步行去。', { level: 'A1', topic: 'verkehr', emoji: '🚶' }),
      C.n('der Weg|die Wege|路；路线|Der Weg ist kurz.|路很近。', { level: 'A1', topic: 'verkehr', emoji: '🛤️' }),
      C.p('Können Sie das wiederholen?|您能再说一遍吗？|Können Sie das bitte wiederholen?|您能再说一遍吗？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Ich suche ...|我在找……|Ich suche die Apotheke.|我在找药店。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Wie komme ich ___ Apotheke?', options: ['zur', 'zum', 'zu'], answer: 'zur', explain: 'die Apotheke 是阴性，zu + der = zur。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Wie komme ich ___ Bahnhof?', options: ['zum', 'zur', 'zu'], answer: 'zum', explain: 'der Bahnhof 是阳性，zu + dem = zum。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-06', unit: 'A1-U05', level: 'A1', index: 6, minutes: 9,
    title: '情态动词', titleDe: 'Modalverben',
    objectives: ['掌握 können/müssen/dürfen/wollen', '把动词不定式放句末', '表达许可与必要'],
    teach: [
      { h: '情态动词占第二位，实义动词去句末', p: 'Ich kann heute nicht kommen. / Du musst umsteigen. / Hier darf man nicht rauchen. / Ich will nach Berlin fahren. 情态动词按人称变位，后面的动词用原形放句末。', de: 'Ich muss umsteigen. Du kannst hier warten.', deZh: '我必须换乘。你可以在这里等。' },
      { h: '变位表', p: '', table: { head: ['', 'können', 'müssen', 'dürfen', 'wollen'], rows: [['ich', 'kann', 'muss', 'darf', 'will'], ['du', 'kannst', 'musst', 'darfst', 'willst'], ['er/sie/es', 'kann', 'muss', 'darf', 'will'], ['wir', 'können', 'müssen', 'dürfen', 'wollen']] } }
    ],
    words: [
      C.v('müssen|muss|hat gemusst|必须|Ich muss arbeiten.|我必须工作。', { level: 'A1', topic: 'allgemein' }),
      C.v('dürfen|darf|hat gedurft|被允许|Hier darf man nicht rauchen.|这里禁止吸烟。', { level: 'A1', topic: 'allgemein' }),
      C.v('wollen|will|hat gewollt|想要|Ich will nach Berlin fahren.|我想去柏林。', { level: 'A1', topic: 'allgemein' }),
      C.v('fahren|fährt|ist gefahren|乘车；开车|Ich fahre mit dem Zug.|我坐火车。', { level: 'A1', topic: 'verkehr' }),
      C.v('gehen|geht|ist gegangen|走；去|Wir gehen zu Fuß.|我们步行。', { level: 'A1', topic: 'allgemein' }),
      C.v('rauchen|raucht|hat geraucht|吸烟|Bitte nicht rauchen.|请勿吸烟。', { level: 'A1', topic: 'alltag', emoji: '🚭' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Ich muss heute arbeiten.', 'Ich muss arbeiten heute.', 'Ich heute muss arbeiten.'], answer: 'Ich muss heute arbeiten.', explain: '情态动词第二位，实义动词原形放句末。' },
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: 'Du ___ hier nicht rauchen.', options: ['darfst', 'dürfst', 'darf'], answer: 'darfst', explain: 'du 的 dürfen 变位是 darfst。' },
      { type: 'choice', prompt: '“我必须换乘”正确的是：', sentenceDe: 'Ich ___ umsteigen.', options: ['muss', 'müsst', 'müssen'], answer: 'muss', explain: 'ich 的 müssen 变位是 muss。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-07', unit: 'A1-U05', level: 'A1', index: 7, minutes: 8,
    title: '买票', titleDe: 'Fahrkarten kaufen',
    objectives: ['买单程或往返票', '问票价与有效期', '在售票机前表达'],
    teach: [
      { h: '售票窗口常用句', p: 'Ich möchte eine Fahrkarte nach Berlin, bitte. Einfach oder hin und zurück?（单程还是往返？）Was kostet das? Gilt die Karte den ganzen Tag?（这张票全天有效吗？）', de: 'Einmal nach Hamburg, bitte. — Einfach oder hin und zurück? — Hin und zurück.', deZh: '请给我一张去汉堡的票。——单程还是往返？——往返。' }
    ],
    words: [
      C.a('einfach|简单的；单程的|Einfach nach Köln, bitte.|请给我单程去科隆。', { level: 'A1', topic: 'verkehr', emoji: '1️⃣' }),
      C.p('hin und zurück|往返|Hin und zurück nach Berlin, bitte.|请给我往返柏林的票。', { level: 'A1', topic: 'verkehr' }),
      C.n('der Automat|die Automaten|自动售票机|Der Automat nimmt Karte.|售票机可以刷卡。', { level: 'A1', topic: 'verkehr', emoji: '🤖' }),
      C.p('Gilt die Karte ...?|这张票有效吗？|Gilt die Karte den ganzen Tag?|这张票全天有效吗？', { level: 'A1', topic: 'verkehr' }),
      C.n('die Verbindung|die Verbindungen|交通连接；班次|Die Verbindung ist gut.|这个班次不错。', { level: 'A1', topic: 'verkehr', emoji: '🔗' })
    ],
    exercises: [
      { type: 'choice', prompt: '你想买往返票，应该说：', sentenceDe: '___ nach München, bitte.', options: ['Hin und zurück', 'Einfach', 'Nur zurück'], answer: 'Hin und zurück', explain: 'hin und zurück 表示往返。' },
      { type: 'choice', prompt: '“这张票全天有效吗？”正确的是：', sentenceDe: 'Gilt die Karte ___ ?', options: ['den ganzen Tag', 'der ganze Tag', 'dem ganzen Tag'], answer: 'den ganzen Tag', explain: 'gilt 后面接第四格时间状语：den ganzen Tag。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-08', unit: 'A1-U05', level: 'A1', index: 8, minutes: 8,
    title: '换乘', titleDe: 'Umsteigen',
    objectives: ['问在哪换乘', '理解线路与方向', '说下一站'],
    teach: [
      { h: '换乘表达', p: 'Wo muss ich umsteigen?（我该在哪里换乘？）Sie müssen am Hauptbahnhof in die Linie 5 umsteigen.（您得在中央车站换5号线。）Nächste Haltestelle: Marktplatz.（下一站：集市广场。）', de: 'Steigen Sie am Hauptbahnhof um?', deZh: '您在中央车站换乘吗？' }
    ],
    words: [
      C.v('umsteigen|steigt um|ist umgestiegen|换乘|Ich steige in Hamburg um.|我在汉堡换乘。', { level: 'A1', topic: 'verkehr', separable: true }),
      C.n('die Linie|die Linien|线路|Die Linie 5 fährt zum Zentrum.|5号线开往市中心。', { level: 'A1', topic: 'verkehr', emoji: '🚇' }),
      C.n('die Haltestelle|die Haltestellen|公交站|Die Haltestelle ist dort.|车站在那边。', { level: 'A1', topic: 'verkehr', emoji: '🚏' }),
      C.a('nächste|下一个的|Die nächste Haltestelle ist Marktplatz.|下一站是集市广场。', { level: 'A1', topic: 'verkehr', emoji: '⏭️' }),
      C.n('die Richtung|die Richtungen|方向|In Richtung Zentrum.|往市中心方向。', { level: 'A1', topic: 'verkehr', emoji: '🧭' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我必须在哪里换乘？”正确的是：', sentenceDe: 'Wo ___ ich umsteigen?', options: ['muss', 'musst', 'müssen'], answer: 'muss', explain: 'ich 的 müssen 变位是 muss，umsteigen 放句末。' },
      { type: 'listen', audio: 'Nächste Haltestelle: Marktplatz.', prompt: '听报站，下一站是？', options: ['Marktplatz', 'Hauptbahnhof', 'Rathaus'], answer: 'Marktplatz', explain: 'Marktplatz 是集市广场。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-09', unit: 'A1-U05', level: 'A1', index: 9, minutes: 8,
    title: '延误', titleDe: 'Verspätung',
    objectives: ['听懂延误广播', '问替代班次', '表达等待'],
    teach: [
      { h: '延误广播', p: 'Der Zug nach Berlin hat 20 Minuten Verspätung.（开往柏林的火车晚点20分钟。）Der Zug fällt aus.（列车取消。）问工作人员：Gibt es eine andere Verbindung?（有别的班次吗？）', de: 'Der ICE nach Frankfurt hat 15 Minuten Verspätung.', deZh: '开往法兰克福的ICE晚点15分钟。' }
    ],
    words: [
      C.n('die Verspätung|die Verspätungen|晚点|Der Zug hat Verspätung.|火车晚点了。', { level: 'A1', topic: 'verkehr', emoji: '⏰' }),
      C.v('warten|wartet|hat gewartet|等待|Ich warte auf den Bus.|我等公交。', { level: 'A1', topic: 'allgemein' }),
      C.a('pünktlich|准时的|Der Zug ist pünktlich.|火车准点。', { level: 'A1', topic: 'verkehr', emoji: '✅' }),
      C.v('ändern|ändert|hat geändert|更改|Wir müssen die Verbindung ändern.|我们得改班次。', { level: 'A1', topic: 'allgemein' }),
      C.p('Gibt es eine andere Verbindung?|有别的班次吗？|Gibt es eine andere Verbindung?|有别的班次吗？', { level: 'A1', topic: 'verkehr' })
    ],
    exercises: [
      { type: 'listen', audio: 'Der Zug hat zwanzig Minuten Verspätung.', prompt: '听广播，晚点多久？', options: ['20 分钟', '12 分钟', '2 分钟'], answer: '20 分钟', explain: 'zwanzig 是 20，zwölf 是 12。' },
      { type: 'choice', prompt: '“有别的班次吗？”正确的是：', sentenceDe: 'Gibt es eine ___ Verbindung?', options: ['andere', 'ander', 'anderen'], answer: 'andere', explain: 'die Verbindung 是阴性，eine andere Verbindung。' }
    ]
  });

  C.lesson({
    id: 'A1-U05-10', unit: 'A1-U05', level: 'A1', index: 10, minutes: 10,
    title: '综合：抵达目的地', titleDe: 'Herausforderung: Ankommen',
    objectives: ['完成从问路到抵达的完整任务', '听懂车站广播', '礼貌处理沟通失败'],
    teach: [
      { h: '抵达流程', p: '买票 → 看站台 → 上车 → 换乘 → 看出口 → 到达。遇到听不懂时用 Können Sie langsamer sprechen? 或 Wie bitte?，不要假装听懂。', de: 'Entschuldigung, können Sie langsamer sprechen? Ich verstehe Sie nicht.', deZh: '不好意思，您能说慢一点吗？我听不懂。' }
    ],
    words: [
      C.v('ankommen|kommt an|ist angekommen|到达|Wann kommen wir an?|我们什么时候到？', { level: 'A1', topic: 'verkehr', separable: true }),
      C.w({ id: 'adv.endlich', de: 'endlich', pos: 'adv', zh: '终于', ex: 'Endlich sind wir da!', exZh: '我们终于到了！', level: 'A1', topic: 'allgemein', emoji: '🎉' }),
      C.v('dauern|dauert|hat gedauert|持续；花费时间|Die Fahrt dauert eine Stunde.|车程一小时。', { level: 'A1', topic: 'zeit' }),
      C.p('Können Sie langsamer sprechen?|您能说慢一点吗？|Können Sie bitte langsamer sprechen?|您能说慢一点吗？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Ich verstehe nicht|我不明白|Ich verstehe das nicht.|我不明白这个。', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Wann kommt der Zug an?', 'Wann der Zug kommt an?', 'Wann kommt an der Zug?'], answer: 'Wann kommt der Zug an?', explain: '可分动词 ankommen 的前缀 an 放句末。' },
      { type: 'order', prompt: '排列成礼貌的求助句。', words: ['Entschuldigung', ',', 'können', 'Sie', 'bitte', 'langsamer', 'sprechen', '?'], answer: 'Entschuldigung, können Sie bitte langsamer sprechen?', explain: '情态动词第二位，动词原形句末。' },
      { type: 'listen', audio: 'Der Zug nach Hamburg fährt von Gleis sieben ab.', prompt: '听广播，去汉堡的火车在几号站台？', options: ['7', '17', '3'], answer: '7', explain: 'sieben 是 7；siebzehn 是 17。' }
    ]
  });

  /* ===================== 单元 6 ===================== */
  C.unit({
    id: 'A1-U06', level: 'A1', index: 6, title: '购物', titleDe: 'Einkaufen',
    theme: '衣物、尺码、超市、标签、付款、退换货与押瓶。',
    area: 'shopping',
    objectives: ['买衣服并试穿', '看懂价格与标签', '在超市结账与退瓶']
  });

  C.lesson({
    id: 'A1-U06-01', unit: 'A1-U06', level: 'A1', index: 1, minutes: 8,
    title: '衣物', titleDe: 'Kleidung',
    objectives: ['说出常见衣物', '用 ich suche 表达', '给衣物配冠词'],
    teach: [
      { h: '衣物名词', p: 'das Hemd, die Hose, die Jacke, der Schuh（常复数 die Schuhe）, das Kleid, der Pullover。买衣服说 Ich suche eine Jacke. 或 Ich möchte das Hemd anprobieren.', de: 'Ich suche eine Jacke in Blau.', deZh: '我在找一件蓝色的外套。' }
    ],
    words: [
      C.n('das Hemd|die Hemden|衬衫|Das Hemd ist weiß.|衬衫是白色的。', { level: 'A1', topic: 'kleidung', art: 'hemd' }),
      C.n('die Hose|die Hosen|裤子|Die Hose passt gut.|裤子很合身。', { level: 'A1', topic: 'kleidung', art: 'hose' }),
      C.n('die Jacke|die Jacken|外套|Die Jacke ist warm.|外套很暖和。', { level: 'A1', topic: 'kleidung', art: 'jacke' }),
      C.n('der Schuh|die Schuhe|鞋|Die Schuhe sind neu.|鞋是新的。', { level: 'A1', topic: 'kleidung', art: 'schuh' }),
      C.n('das Kleid|die Kleider|连衣裙|Das Kleid ist schön.|这条裙子很漂亮。', { level: 'A1', topic: 'kleidung', art: 'kleid' }),
      C.n('der Pullover|die Pullover|毛衣|Der Pullover ist zu groß.|毛衣太大了。', { level: 'A1', topic: 'kleidung', art: 'pullover' })
    ],
    exercises: [
      { type: 'article', prompt: '选择正确冠词', headline: 'Hose', meaning: '裤子', options: ['der', 'die', 'das'], answer: 'die', explain: 'die Hose，复数 die Hosen。' },
      { type: 'choice', prompt: '“我找一件外套”最自然的是：', sentenceDe: 'Ich ___ eine Jacke.', options: ['suche', 'finde', 'möchte suchen'], answer: 'suche', explain: '购物时常用 Ich suche ... 表示想找某物。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-02', unit: 'A1-U06', level: 'A1', index: 2, minutes: 8,
    title: '尺码与试穿', titleDe: 'Größe und Anprobieren',
    objectives: ['问尺码', '说太大或太小', '请求试穿'],
    teach: [
      { h: '尺寸表达', p: 'Welche Größe haben Sie? — Größe 38. Das ist mir zu groß / zu klein. Kann ich das anprobieren?（我可以试穿吗？）Wo ist die Umkleidekabine?（试衣间在哪里？）', de: 'Das ist mir zu klein. Haben Sie eine Nummer größer?', deZh: '这个我穿太小。您有大一号的吗？' }
    ],
    words: [
      C.n('die Größe|die Größen|尺码；大小|Welche Größe brauchen Sie?|您要哪个尺码？', { level: 'A1', topic: 'kleidung', emoji: '📏' }),
      C.a('klein|小的|Das Hemd ist zu klein.|衬衫太小。', { level: 'A1', topic: 'allgemein', emoji: '🔽' }),
      C.v('anprobieren|probiert an|hat anprobiert|试穿|Ich möchte das Kleid anprobieren.|我想试穿这条裙子。', { level: 'A1', topic: 'kleidung', separable: true }),
      C.w({ id: 'adv.zu', de: 'zu', pos: 'adv', zh: '太（用于形容词前）', ex: 'Die Jacke ist zu teuer.', exZh: '外套太贵了。', level: 'A1', topic: 'allgemein', emoji: '❗' }),
      C.n('die Umkleidekabine|die Umkleidekabinen|试衣间|Die Umkleidekabine ist dort.|试衣间在那边。', { level: 'A1', topic: 'kleidung', emoji: '🚪' }),
      C.p('Haben Sie eine Nummer größer?|您有大一号的吗？|Haben Sie eine Nummer größer?|您有大一号的吗？', { level: 'A1', topic: 'kleidung' })
    ],
    exercises: [
      { type: 'choice', prompt: '“这个我穿太大”正确的是：', sentenceDe: 'Das ist ___ zu groß.', options: ['mir', 'mich', 'ich'], answer: 'mir', explain: 'jemandem zu groß sein 用第三格：mir zu groß。' },
      { type: 'choice', prompt: '想试穿这条裤子：', sentenceDe: 'Kann ich die Hose ___ ?', options: ['anprobieren', 'probieren an', 'anprobiere'], answer: 'anprobieren', explain: '情态动词 kann 后面接动词原形 anprobieren，前缀不分开。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-03', unit: 'A1-U06', level: 'A1', index: 3, minutes: 8,
    title: '在超市', titleDe: 'Im Supermarkt',
    objectives: ['问商品在哪', '使用购物车与货架', '理解特价'],
    teach: [
      { h: '超市里', p: 'Wo finde ich die Milch?（牛奶在哪里？）Im Kühlregal.（在冷藏架。）Was ist im Angebot?（什么在特价？）Ich brauche noch ...（我还需要……）', de: 'Wo finde ich den Reis? — Im Regal drei.', deZh: '米饭在哪里？——在3号货架。' }
    ],
    words: [
      C.n('der Einkaufswagen|die Einkaufswagen|购物车|Ich brauche einen Einkaufswagen.|我需要一辆购物车。', { level: 'A1', topic: 'einkaufen', art: 'einkaufswagen' }),
      C.n('das Regal|die Regale|货架|Das Regal ist leer.|货架空了。', { level: 'A1', topic: 'einkaufen', art: 'regal' }),
      C.n('das Angebot|die Angebote|特价；报价|Heute ist Milch im Angebot.|今天牛奶特价。', { level: 'A1', topic: 'einkaufen', emoji: '🏷️' }),
      C.v('finden|findet|hat gefunden|找到；认为|Ich finde die Milch nicht.|我找不到牛奶。', { level: 'A1', topic: 'allgemein' }),
      C.n('das Kühlregal|die Kühlregale|冷藏架|Die Butter ist im Kühlregal.|黄油在冷藏架。', { level: 'A1', topic: 'einkaufen', emoji: '🧊' })
    ],
    exercises: [
      { type: 'choice', prompt: '问牛奶在哪里：', sentenceDe: 'Wo ___ ich die Milch?', options: ['finde', 'findet', 'finden'], answer: 'finde', explain: 'ich 的 finden 变位是 finde。' },
      { type: 'choice', prompt: '“今天牛奶特价”正确的是：', sentenceDe: 'Heute ist Milch ___ Angebot.', options: ['im', 'in der', 'am'], answer: 'im', explain: 'im Angebot sein 是固定表达。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-04', unit: 'A1-U06', level: 'A1', index: 4, minutes: 8,
    title: '商品标签', titleDe: 'Etiketten lesen',
    objectives: ['看懂成分与重量', '识别 Bio 标识', '读懂保质期'],
    teach: [
      { h: '标签高频词', p: 'die Zutaten（成分）、das Gewicht（重量）、der Inhalt（内容量）、bio（有机）、haltbar bis（保质至）。注意“Bio”是受监管的有机标识，不等于“更健康”的广告词。', de: 'Zutaten: Wasser, Zucker, Zitronensaft.', deZh: '成分：水、糖、柠檬汁。' }
    ],
    words: [
      C.n('die Zutat|die Zutaten|成分|Die Zutaten stehen auf dem Etikett.|成分写在标签上。', { level: 'A1', topic: 'einkaufen', emoji: '🧾' }),
      C.n('das Gewicht|die Gewichte|重量|Das Gewicht ist 500 Gramm.|重量是500克。', { level: 'A1', topic: 'einkaufen', emoji: '⚖️' }),
      C.a('bio|有机的|Das ist Bio-Milch.|这是有机牛奶。', { level: 'A1', topic: 'einkaufen', emoji: '🌱' }),
      C.n('der Inhalt|die Inhalte|内容物；内容量|Der Inhalt ist ein Liter.|内容量是一升。', { level: 'A1', topic: 'einkaufen', emoji: '🥫' }),
      C.a('haltbar|可保存的|Der Käse ist lange haltbar.|这种奶酪保质期长。', { level: 'A1', topic: 'einkaufen', emoji: '📅' }),
      C.n('das Etikett|die Etiketten|标签|Das Etikett ist klein.|标签很小。', { level: 'A1', topic: 'einkaufen', emoji: '🏷️' })
    ],
    exercises: [
      { type: 'choice', prompt: '“保质期到2027年3月”最可能写作：', sentenceDe: '', options: ['haltbar bis 03.2027', 'Zutaten 03.2027', 'Inhalt 03.2027'], answer: 'haltbar bis 03.2027', explain: 'haltbar bis 表示保质至。' },
      { type: 'choice', prompt: 'Bio 标识表示：', sentenceDe: '', options: ['有机生产', '无糖', '进口'], answer: '有机生产', explain: 'Bio 是受监管的有机农业标识，不直接等于无糖或进口。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-05', unit: 'A1-U06', level: 'A1', index: 5, minutes: 8,
    title: '付款与小票', titleDe: 'An der Kasse',
    objectives: ['说付款方式', '要小票', '理解总额'],
    teach: [
      { h: '收银台对话', p: 'Zahlen Sie bar oder mit Karte?（现金还是刷卡？）Bar, bitte. / Mit Karte, bitte. Möchten Sie einen Kassenbon?（要小票吗？）Ja, bitte. Das macht 12,40 Euro.', de: 'Zahlen Sie bar oder mit Karte? — Mit Karte, bitte.', deZh: '现金还是刷卡？——刷卡，谢谢。' }
    ],
    words: [
      C.n('die Quittung|die Quittungen|收据|Kann ich eine Quittung bekommen?|我能要一张收据吗？', { level: 'A1', topic: 'einkaufen', emoji: '🧾' }),
      C.n('die Summe|die Summen|总额|Die Summe ist zwölf Euro.|总额是十二欧。', { level: 'A1', topic: 'einkaufen', emoji: '➕' }),
      C.n('der Kassenbon|die Kassenbons|收银小票|Der Kassenbon ist wichtig für den Umtausch.|小票对退换很重要。', { level: 'A1', topic: 'einkaufen', emoji: '🧾' }),
      C.p('Mit Karte, bitte|请刷卡|Mit Karte, bitte.|请刷卡。', { level: 'A1', topic: 'einkaufen' }),
      C.p('Bar, bitte|请收现金|Bar, bitte.|现金，谢谢。', { level: 'A1', topic: 'einkaufen' })
    ],
    exercises: [
      { type: 'choice', prompt: '想保留小票以便退换：', sentenceDe: 'Ich möchte den ___ behalten.', options: ['Kassenbon', 'Kassenbonen', 'Bon'], answer: 'Kassenbon', explain: 'den Kassenbon behalten 是“保留小票”。' },
      { type: 'choice', prompt: '收银员问 Zahlungsart，你想刷卡：', sentenceDe: '___ , bitte.', options: ['Mit Karte', 'Bar', 'Zusammen'], answer: 'Mit Karte', explain: 'Mit Karte, bitte. 表示刷卡支付。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-06', unit: 'A1-U06', level: 'A1', index: 6, minutes: 9,
    title: '比较价格', titleDe: 'Preise vergleichen',
    objectives: ['使用 billiger / teurer', '用 als 比较', '选择更实惠的商品'],
    teach: [
      { h: '比较级 + als', p: 'billig → billiger, teuer → teurer, günstig → günstiger。比较句：Der Saft ist billiger als die Cola.（果汁比可乐便宜。）最高级：am günstigsten。', de: 'Der Kaffee ist teurer als der Tee.', deZh: '咖啡比茶贵。' }
    ],
    words: [
      C.a('günstig|实惠的|Das ist günstig.|这很实惠。', { level: 'A1', topic: 'einkaufen', emoji: '💚' }),
      C.w({ id: 'conj.als', de: 'als', pos: 'conj', zh: '比（用于比较级）', ex: 'Der Tee ist billiger als der Kaffee.', exZh: '茶比咖啡便宜。', level: 'A1', topic: 'allgemein', emoji: '⚖️' }),
      C.v('vergleichen|vergleicht|hat verglichen|比较|Wir vergleichen die Preise.|我们比较价格。', { level: 'A1', topic: 'einkaufen' }),
      C.n('der Unterschied|die Unterschiede|区别|Der Unterschied ist klein.|区别很小。', { level: 'A1', topic: 'allgemein', emoji: '↔️' }),
      C.p('Das ist preiswert|这很划算|Das ist wirklich preiswert.|这真的很划算。', { level: 'A1', topic: 'einkaufen' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Der Saft ist ___ als die Cola.', options: ['billiger', 'billig', 'am billigsten'], answer: 'billiger', explain: '比较句用比较级 + als。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Das Brot ist ___ als der Kuchen.', options: ['günstiger', 'günstig', 'günstigsten'], answer: 'günstiger', explain: 'günstig 的比较级是 günstiger。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-07', unit: 'A1-U06', level: 'A1', index: 7, minutes: 8,
    title: '购物询问', titleDe: 'Im Geschäft fragen',
    objectives: ['问颜色和尺码', '请店员帮忙', '礼貌结束对话'],
    teach: [
      { h: '请求帮助', p: 'Können Sie mir helfen?（您能帮我吗？）Haben Sie das in Blau?（这个有蓝色的吗？）Welche Farbe möchten Sie?（您想要什么颜色？）Ich schaue nur.（我只是看看。）', de: 'Haben Sie das Hemd auch in Blau?', deZh: '这件衬衫也有蓝色的吗？' }
    ],
    words: [
      C.v('suchen|sucht|hat gesucht|寻找|Ich suche eine Jacke.|我在找一件外套。', { level: 'A1', topic: 'einkaufen' }),
      C.v('helfen|hilft|hat geholfen|帮助|Können Sie mir helfen?|您能帮我吗？', { level: 'A1', topic: 'kommunikation' }),
      C.n('die Farbe|die Farben|颜色|Welche Farbe gefällt dir?|你喜欢什么颜色？', { level: 'A1', topic: 'kleidung', emoji: '🎨' }),
      C.p('Haben Sie ...?|您有……吗？|Haben Sie das in Größe 38?|这个有38码吗？', { level: 'A1', topic: 'einkaufen' }),
      C.p('Ich schaue nur|我只是看看|Danke, ich schaue nur.|谢谢，我只是看看。', { level: 'A1', topic: 'einkaufen' })
    ],
    exercises: [
      { type: 'choice', prompt: '礼貌地请店员帮忙：', sentenceDe: '___ Sie mir helfen?', options: ['Können', 'Kannst', 'Könnt'], answer: 'Können', explain: '正式称呼 Sie 对应 können。' },
      { type: 'choice', prompt: '“这个有蓝色的吗？”正确的是：', sentenceDe: 'Haben Sie das ___ Blau?', options: ['in', 'auf', 'mit'], answer: 'in', explain: '颜色前用 in：in Blau, in Rot。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-08', unit: 'A1-U06', level: 'A1', index: 8, minutes: 8,
    title: '退换货', titleDe: 'Umtausch und Reklamation',
    objectives: ['说明商品有问题', '要求退换', '使用 Kassenbon 与 Garantie'],
    teach: [
      { h: '退换表达', p: 'Das ist defekt.（这是坏的。）Ich möchte das umtauschen.（我想换货。）Ich möchte mein Geld zurück.（我想退款。）Haben Sie den Kassenbon?（您有小票吗？）', de: 'Die Jacke ist defekt. Ich möchte sie umtauschen.', deZh: '外套有质量问题。我想换。' }
    ],
    words: [
      C.v('umtauschen|tauscht um|hat umgetauscht|换货|Ich möchte die Hose umtauschen.|我想换这条裤子。', { level: 'A1', topic: 'einkaufen', separable: true }),
      C.v('zurückgeben|gibt zurück|hat zurückgegeben|退还|Ich möchte das Buch zurückgeben.|我想退这本书。', { level: 'A1', topic: 'einkaufen', separable: true }),
      C.n('die Garantie|die Garantien|保修|Die Garantie gilt zwei Jahre.|保修两年。', { level: 'A1', topic: 'einkaufen', emoji: '🛡️' }),
      C.a('defekt|损坏的|Das Handy ist defekt.|手机坏了。', { level: 'A1', topic: 'einkaufen', emoji: '💥' }),
      C.p('Ich möchte mein Geld zurück|我想退款|Ich möchte mein Geld zurück, bitte.|我想退款。', { level: 'A1', topic: 'einkaufen' })
    ],
    exercises: [
      { type: 'choice', prompt: '商品坏了，你想换货：', sentenceDe: 'Das ist defekt. Ich möchte es ___ .', options: ['umtauschen', 'zurückgeben', 'anprobieren'], answer: 'umtauschen', explain: 'umtauschen 是换货；zurückgeben 是退货。' },
      { type: 'choice', prompt: '“保修两年”正确的是：', sentenceDe: 'Die Garantie ___ zwei Jahre.', options: ['gilt', 'gibt', 'hat'], answer: 'gilt', explain: 'Die Garantie gilt zwei Jahre. 是固定表达。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-09', unit: 'A1-U06', level: 'A1', index: 9, minutes: 8,
    title: '押瓶制度', titleDe: 'Das Pfand',
    objectives: ['理解 Pfand 制度', '在退瓶机操作', '区分一次性与可回收瓶'],
    teach: [
      { h: 'Pfand 是押金，不是垃圾费', p: '德国多数饮料瓶有押金（Pfand）：可重复使用的玻璃瓶和部分塑料瓶通常 0.08–0.15 欧，一次性塑料瓶通常 0.25 欧。把空瓶放进超市的 Pfandautomat，机器打印一张凭证，结账时抵扣。', de: 'Bitte geben Sie die Flaschen am Pfandautomaten zurück.', deZh: '请在退瓶机退回瓶子。' },
      { h: '不是所有瓶子都有押金', p: '果汁、牛奶的纸盒或某些瓶子可能没有 Pfand。看瓶身或标签上的 Pfand 标识，不要假设所有包装都能退。', de: 'Nicht jede Flasche hat Pfand.', deZh: '不是每个瓶子都有押金。' }
    ],
    words: [
      C.n('das Pfand|die Pfänder|押金|Das Pfand beträgt 25 Cent.|押金是25欧分。', { level: 'A1', topic: 'einkaufen', emoji: '🪙' }),
      C.n('die Flasche|die Flaschen|瓶子|Die Flasche ist leer.|瓶子空了。', { level: 'A1', topic: 'einkaufen', art: 'flasche' }),
      C.w({ id: 'adv.zurueck', de: 'zurück', pos: 'adv', zh: '回去；归还', ex: 'Ich bringe die Flaschen zurück.', exZh: '我把瓶子退回去。', level: 'A1', topic: 'alltag', emoji: '↩️' }),
      C.n('der Pfandautomat|die Pfandautomaten|退瓶机|Der Pfandautomat ist am Eingang.|退瓶机在入口处。', { level: 'A1', topic: 'einkaufen', emoji: '🤖' }),
      C.n('das Leergut|—|空瓶回收物|Das Leergut kommt in den Automaten.|空瓶放进机器。', { level: 'A1', topic: 'einkaufen', emoji: '♻️' })
    ],
    exercises: [
      { type: 'choice', prompt: '一次性塑料瓶的常见押金是：', sentenceDe: '', options: ['25 Cent', '8 Cent', '1 Euro'], answer: '25 Cent', explain: '一次性塑料瓶通常 0.25 欧；可重复使用瓶常见 0.08–0.15 欧。' },
      { type: 'choice', prompt: '“我把瓶子退回”正确的是：', sentenceDe: 'Ich bringe die Flaschen ___ .', options: ['zurück', 'zurücke', 'zurückgeben'], answer: 'zurück', explain: 'zurückbringen 是可分动词：bringen ... zurück。' }
    ]
  });

  C.lesson({
    id: 'A1-U06-10', unit: 'A1-U06', level: 'A1', index: 10, minutes: 10,
    title: '综合：采购挑战', titleDe: 'Herausforderung: Einkaufen',
    objectives: ['按清单完成采购', '处理缺货与替代品', '结账并退瓶'],
    teach: [
      { h: '购物清单', p: '先列清单：Ich brauche Milch, Brot und Äpfel. 缺货时问：Haben Sie noch ...? 替代：Dann nehme ich ... 结账：Das ist alles, danke.', de: 'Ich brauche noch Milch und Brot. Haben Sie noch Äpfel?', deZh: '我还需要牛奶和面包。你们还有苹果吗？' }
    ],
    words: [
      C.n('die Liste|die Listen|清单|Ich schreibe eine Liste.|我写一张清单。', { level: 'A1', topic: 'einkaufen', emoji: '📝' }),
      C.w({ id: 'adv.noch', de: 'noch', pos: 'adv', zh: '还；仍然', ex: 'Ich brauche noch Milch.', exZh: '我还需要牛奶。', level: 'A1', topic: 'allgemein', emoji: '➕' }),
      C.a('genug|足够的|Das ist genug.|够了。', { level: 'A1', topic: 'allgemein', emoji: '✅' }),
      C.p('Das ist alles|就这些|Das ist alles, danke.|就这些，谢谢。', { level: 'A1', topic: 'einkaufen' }),
      C.p('Haben Sie noch ...?|你们还有……吗？|Haben Sie noch Brot?|你们还有面包吗？', { level: 'A1', topic: 'einkaufen' })
    ],
    exercises: [
      { type: 'order', prompt: '排列成购物对话中的句子。', words: ['Ich', 'brauche', 'noch', 'Milch', 'und', 'Brot', '.'], answer: 'Ich brauche noch Milch und Brot.', explain: 'noch 放在宾语前表示“还需要”。' },
      { type: 'translate', prompt: '翻译：你们还有苹果吗？', accepted: ['Haben Sie noch Äpfel?', 'Haben Sie noch Äpfel'], explain: 'Haben Sie noch ...? 是询问是否还有货的固定句型。' },
      { type: 'choice', prompt: '结账时说“就这些，谢谢”：', sentenceDe: '', options: ['Das ist alles, danke.', 'Das ist genug, danke.', 'Ich bin fertig, danke.'], answer: 'Das ist alles, danke.', explain: 'Das ist alles 是收银台最常用的结束语。' }
    ]
  });
})();
