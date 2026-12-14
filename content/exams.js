/* A1 原创模拟考试（3 套）
 * 题型参考 CEFR A1 与公开考试说明，题目与文本均为本项目原创，非官方试题。
 */
(function () {
  var C = window.PP_CONTENT;

  var RUBRIC_W = [
    { id: 'task', label: '任务完成：是否写到了题目要求的全部信息' },
    { id: 'understand', label: '可理解性：读者能否顺畅读懂' },
    { id: 'vocab', label: '词汇：使用了本阶段学过的词汇' },
    { id: 'grammar', label: '语法：动词位置、冠词、时态基本正确' },
    { id: 'form', label: '格式：称呼、结尾、署名是否得体' }
  ];

  var RUBRIC_S = [
    { id: 'task', label: '任务完成：是否完成了要求的交际任务' },
    { id: 'flow', label: '流利度：能否连续说完，停顿不妨碍理解' },
    { id: 'pron', label: '发音：关键词可被听懂（长短音、ch、r 等）' },
    { id: 'grammar', label: '语法：句子结构与变位基本正确' },
    { id: 'interaction', label: '互动：能否回应、追问、修复沟通' }
  ];

  C.exam({
    id: 'exam.a1.a', level: 'A1', title: 'A1 模拟卷 A', minutes: 60,
    note: '原创模拟题，题型参考 CEFR A1 能力描述与公开考试说明，非官方试题，也不代表 Goethe/telc 授权。写作与口语为自评。',
    sections: [
      {
        id: 'lesen', kind: 'auto', title: '阅读 Lesen', minutes: 25,
        intro: '阅读 10 段短文或告示，选择正确答案。',
        items: [
          { type: 'choice', text: 'Hallo Bao, der Deutschkurs beginnt am Montag um 9 Uhr in Raum 204. Bis bald! Anna', prompt: 'Wann beginnt der Deutschkurs?', options: ['Am Montag um 9 Uhr', 'Am Montag um 19 Uhr', 'Am Dienstag um 9 Uhr'], answer: 'Am Montag um 9 Uhr', explain: '原文：am Montag um 9 Uhr。' },
          { type: 'choice', text: 'Apotheke: Samstag 9–14 Uhr geöffnet. Sonntag geschlossen.', prompt: 'Wann ist die Apotheke geschlossen?', options: ['Am Sonntag', 'Am Samstag', 'Am Montag'], answer: 'Am Sonntag', explain: 'Sonntag geschlossen 表示周日关门。' },
          { type: 'choice', text: 'Zimmer in WG, 18 qm, 420 Euro warm, ab 1. Juni frei. Tel. 0176 1234567', prompt: 'Was kostet das Zimmer?', options: ['420 Euro', '18 Euro', '1 Euro'], answer: '420 Euro', explain: '420 Euro warm = 含附加费 420 欧。' },
          { type: 'choice', text: 'Guten Tag, leider kann ich am Freitag nicht zum Arzt kommen. Ich bin krank. Können wir einen neuen Termin machen? M. Weber', prompt: 'Warum kann Frau Weber nicht kommen?', options: ['Sie ist krank.', 'Sie hat keine Zeit.', 'Sie ist im Urlaub.'], answer: 'Sie ist krank.', explain: '原文：Ich bin krank.' },
          { type: 'choice', text: 'Schild: Rauchen im Gebäude verboten.', prompt: 'Was ist im Gebäude verboten?', options: ['Rauchen', 'Essen', 'Fotografieren'], answer: 'Rauchen', explain: 'verboten = 禁止；Rauchen = 吸烟。' },
          { type: 'choice', text: 'Café Sonne: Kaffee 2,80 € · Tee 2,40 € · Kuchen 3,20 €', prompt: 'Was kostet ein Kuchen?', options: ['3,20 Euro', '2,80 Euro', '2,40 Euro'], answer: '3,20 Euro', explain: 'Kuchen 3,20 €。' },
          { type: 'choice', text: 'Der Zug nach Hamburg fährt heute von Gleis 7.', prompt: 'Von welchem Gleis fährt der Zug?', options: ['Gleis 7', 'Gleis 17', 'Gleis 3'], answer: 'Gleis 7', explain: 'von Gleis 7。' },
          { type: 'choice', text: 'Klingelschild: Familie Weber, 2. Etage', prompt: 'Wo wohnt Familie Weber?', options: ['In der zweiten Etage', 'Im Erdgeschoss', 'Im Keller'], answer: 'In der zweiten Etage', explain: '2. Etage = 第三层（德国底层为 Erdgeschoss）。' },
          { type: 'choice', text: 'Bürgeramt: Anmeldung nur mit Termin. Termine online.', prompt: 'Was braucht man für die Anmeldung?', options: ['Einen Termin', 'Ein Fahrrad', 'Ein Hotelzimmer'], answer: 'Einen Termin', explain: 'nur mit Termin = 必须预约。' },
          { type: 'choice', text: 'Am 3. Mai ist kein Unterricht. Der Kurs beginnt wieder am 5. Mai.', prompt: 'Wann ist wieder Unterricht?', options: ['Am 5. Mai', 'Am 3. Mai', 'Am 4. Mai'], answer: 'Am 5. Mai', explain: 'beginnt wieder am 5. Mai。' }
        ]
      },
      {
        id: 'hoeren', kind: 'auto', title: '听力 Hören', minutes: 15,
        intro: '每题可播放两次。先听关键词，再作答。',
        items: [
          { type: 'listen', audio: 'Guten Tag, ich möchte einen Termin bei Doktor Weber.', prompt: 'Was möchte die Person?', options: ['Einen Termin', 'Eine Fahrkarte', 'Ein Zimmer'], answer: 'Einen Termin', explain: 'einen Termin bei Doktor Weber = 预约韦伯医生。' },
          { type: 'listen', audio: 'Der Zug hat fünfzehn Minuten Verspätung.', prompt: 'Wie viel Verspätung hat der Zug?', options: ['15 Minuten', '50 Minuten', '5 Minuten'], answer: '15 Minuten', explain: 'fünfzehn = 15；fünfzig = 50。' },
          { type: 'listen', audio: 'Ich hätte gerne zwei Brötchen und einen Kaffee.', prompt: 'Was möchte die Person trinken?', options: ['Kaffee', 'Tee', 'Wasser'], answer: 'Kaffee', explain: 'einen Kaffee = 一杯咖啡。' },
          { type: 'listen', audio: 'Die Wohnung kostet sechshundertfünfzig Euro warm.', prompt: 'Was kostet die Wohnung?', options: ['650 Euro', '615 Euro', '560 Euro'], answer: '650 Euro', explain: 'sechshundertfünfzig = 650。' },
          { type: 'listen', audio: 'Mein Geburtstag ist am zwölften Mai.', prompt: 'Wann ist der Geburtstag?', options: ['Am 12. Mai', 'Am 2. Mai', 'Am 20. Mai'], answer: 'Am 12. Mai', explain: 'zwölften = 12.。' },
          { type: 'listen', audio: 'Bitte steigen Sie am Hauptbahnhof um.', prompt: 'Wo soll man umsteigen?', options: ['Am Hauptbahnhof', 'Am Marktplatz', 'Am Flughafen'], answer: 'Am Hauptbahnhof', explain: 'am Hauptbahnhof umsteigen = 在中央车站换乘。' },
          { type: 'listen', audio: 'Ich habe seit zwei Tagen Halsschmerzen.', prompt: 'Was hat die Person?', options: ['Halsschmerzen', 'Zahnschmerzen', 'Bauchschmerzen'], answer: 'Halsschmerzen', explain: 'Halsschmerzen = 喉咙痛。' },
          { type: 'listen', audio: 'Das Bad ist im Erdgeschoss, links.', prompt: 'Wo ist das Bad?', options: ['Erdgeschoss links', 'Erste Etage rechts', 'Keller'], answer: 'Erdgeschoss links', explain: 'Erdgeschoss = 底层。' },
          { type: 'listen', audio: 'Der Kurs fängt um halb neun an.', prompt: 'Wann beginnt der Kurs?', options: ['8:30', '9:30', '9:00'], answer: '8:30', explain: 'halb neun = 8:30。' },
          { type: 'listen', audio: 'Ich bezahle mit Karte.', prompt: 'Wie bezahlt die Person?', options: ['Mit Karte', 'Bar', 'Mit Pfand'], answer: 'Mit Karte', explain: 'mit Karte = 刷卡。' }
        ]
      },
      {
        id: 'schreiben', kind: 'rubric', title: '写作 Schreiben', minutes: 15,
        intro: '写作不自动判分。写完后对照评分量规自评，并查看参考范文。',
        tasks: [
          {
            prompt: '写一条短信给你的德语老师：你生病了，今天不能来上课，问作业是什么。',
            zh: '30–40 词。需要包含：称呼、原因、请求、结尾。',
            minWords: 25,
            sample: 'Guten Morgen Frau Weber, ich bin krank und kann heute nicht in den Kurs kommen. Können Sie mir bitte sagen, welche Hausaufgaben wir haben? Vielen Dank! Viele Grüße, Bao Wang',
            criteria: RUBRIC_W
          },
          {
            prompt: '写一封短邮件给房东：暖气不工作，房间很冷，请安排维修时间。',
            zh: '30–50 词。需要包含：问题、影响、时间请求、礼貌结尾。',
            minWords: 30,
            sample: 'Sehr geehrter Herr Klein, die Heizung in meiner Wohnung funktioniert nicht. Es ist sehr kalt im Zimmer. Können Sie bitte einen Termin für die Reparatur machen? Vielen Dank. Mit freundlichen Grüßen, Bao Wang',
            criteria: RUBRIC_W
          }
        ]
      },
      {
        id: 'sprechen', kind: 'rubric', title: '口语 Sprechen', minutes: 10,
        intro: '口语为自评。先听示范，再自己说并录音（使用手机录音机），对照量规评分。',
        tasks: [
          { prompt: '自我介绍：姓名、来源、住处、职业或学习、爱好。', zh: '说 4–6 句。', sample: 'Guten Tag. Ich heiße Bao Wang. Ich komme aus China und wohne in Berlin. Ich bin Student und lerne Deutsch. In meiner Freizeit lese ich gern.', criteria: RUBRIC_S },
          { prompt: '在面包店点两个小面包和一杯咖啡，并问价格。', zh: '与店员完成 4 轮对话。', sample: 'Guten Morgen! Ich hätte gerne zwei Brötchen und einen Kaffee, bitte. — Sonst noch etwas? — Nein, danke. Was kostet das?', criteria: RUBRIC_S },
          { prompt: '打电话改约：你周五不能去看医生，问下周一是否有空。', zh: '注意礼貌与时间表达。', sample: 'Guten Tag, hier spricht Bao Wang. Ich habe am Freitag einen Termin, aber ich kann leider nicht kommen. Geht es auch am Montag?', criteria: RUBRIC_S }
        ]
      }
    ]
  });

  C.exam({
    id: 'exam.a1.b', level: 'A1', title: 'A1 模拟卷 B', minutes: 60,
    note: '原创模拟题，非官方试题。写作与口语为自评。',
    sections: [
      {
        id: 'lesen', kind: 'auto', title: '阅读 Lesen', minutes: 25,
        intro: '阅读 10 段短文或告示，选择正确答案。',
        items: [
          { type: 'choice', text: 'Liebe Anna, ich warte um 18 Uhr vor dem Kino. Komm bitte pünktlich! Bao', prompt: 'Wo treffen sich Bao und Anna?', options: ['Vor dem Kino', 'Im Kino', 'Am Bahnhof'], answer: 'Vor dem Kino', explain: 'vor dem Kino = 电影院门口。' },
          { type: 'choice', text: 'Supermarkt: Montag bis Samstag 8–20 Uhr. Sonntag geschlossen.', prompt: 'Wann ist der Supermarkt offen?', options: ['Montag bis Samstag', 'Nur am Sonntag', 'Jeden Tag'], answer: 'Montag bis Samstag', explain: '周一至周六营业。' },
          { type: 'choice', text: 'Wohnung: 2 Zimmer, Küche, Bad, 55 qm, 700 Euro kalt. Ab 1. Juli.', prompt: 'Wie viele Zimmer hat die Wohnung?', options: ['Zwei', 'Drei', 'Eine'], answer: 'Zwei', explain: '2 Zimmer = 两间房。' },
          { type: 'choice', text: 'Hallo Herr Wang, Ihr Termin am Dienstag um 14 Uhr muss leider verschoben werden. Geht es auch am Donnerstag um 10 Uhr? Praxis Dr. Lang', prompt: 'Wann ist der neue Termin?', options: ['Donnerstag um 10 Uhr', 'Dienstag um 14 Uhr', 'Freitag um 10 Uhr'], answer: 'Donnerstag um 10 Uhr', explain: 'Donnerstag um 10 Uhr 是提议的新时间。' },
          { type: 'choice', text: 'Aushang: Bitte die Fahrkarte am Automaten entwerten.', prompt: 'Was soll man mit der Fahrkarte machen?', options: ['Entwerten', 'Verkaufen', 'Vergessen'], answer: 'Entwerten', explain: 'entwerten = 打票验证。' },
          { type: 'choice', text: 'Bäckerei: Brot 3,50 € · Brötchen 0,60 € · Kuchen 2,90 €', prompt: 'Was kostet ein Brötchen?', options: ['0,60 Euro', '3,50 Euro', '2,90 Euro'], answer: '0,60 Euro', explain: 'Brötchen 0,60 €。' },
          { type: 'choice', text: 'Der Bus Linie 5 fährt zum Hauptbahnhof. Nächste Haltestelle: Marktplatz.', prompt: 'Wohin fährt der Bus?', options: ['Zum Hauptbahnhof', 'Zum Flughafen', 'Zur Schule'], answer: 'Zum Hauptbahnhof', explain: 'zum Hauptbahnhof = 去中央车站。' },
          { type: 'choice', text: 'Wohnungsanzeige: Bitte keine Haustiere. Danke.', prompt: 'Was ist in der Wohnung nicht erlaubt?', options: ['Haustiere', 'Musik', 'Blumen'], answer: 'Haustiere', explain: 'keine Haustiere = 不允许养宠物。' },
          { type: 'choice', text: 'Bürgeramt: Termine nur online. Das Büro ist dienstags geschlossen.', prompt: 'Wie bekommt man einen Termin?', options: ['Online', 'Telefonisch', 'Im Büro'], answer: 'Online', explain: 'Termine nur online = 只能网上预约。' },
          { type: 'choice', text: 'Kurs: Am Freitag findet der Unterricht im Raum 105 statt, nicht im Raum 204.', prompt: 'Wo ist der Unterricht am Freitag?', options: ['Raum 105', 'Raum 204', 'Raum 5'], answer: 'Raum 105', explain: 'im Raum 105 statt = 在105教室举行。' }
        ]
      },
      {
        id: 'hoeren', kind: 'auto', title: '听力 Hören', minutes: 15,
        intro: '每题可播放两次。',
        items: [
          { type: 'listen', audio: 'Guten Abend, ich möchte ein Zimmer reservieren.', prompt: 'Was möchte die Person?', options: ['Ein Zimmer reservieren', 'Ein Ticket kaufen', 'Ein Auto mieten'], answer: 'Ein Zimmer reservieren', explain: 'ein Zimmer reservieren = 预订房间。' },
          { type: 'listen', audio: 'Der Bus kommt in zehn Minuten.', prompt: 'Wann kommt der Bus?', options: ['In 10 Minuten', 'In 2 Minuten', 'In 30 Minuten'], answer: 'In 10 Minuten', explain: 'zehn = 10。' },
          { type: 'listen', audio: 'Ich nehme einen Tee und ein Stück Kuchen.', prompt: 'Was möchte die Person essen?', options: ['Kuchen', 'Suppe', 'Salat'], answer: 'Kuchen', explain: 'ein Stück Kuchen = 一块蛋糕。' },
          { type: 'listen', audio: 'Die Miete beträgt siebenhundert Euro.', prompt: 'Wie hoch ist die Miete?', options: ['700 Euro', '770 Euro', '170 Euro'], answer: '700 Euro', explain: 'siebenhundert = 700。' },
          { type: 'listen', audio: 'Der Termin ist am dritten Juni.', prompt: 'Wann ist der Termin?', options: ['Am 3. Juni', 'Am 13. Juni', 'Am 30. Juni'], answer: 'Am 3. Juni', explain: 'am dritten Juni = 6月3日。' },
          { type: 'listen', audio: 'Bitte fahren Sie bis zur Endhaltestelle.', prompt: 'Wo soll man aussteigen?', options: ['An der Endhaltestelle', 'Am Marktplatz', 'Am Bahnhof'], answer: 'An der Endhaltestelle', explain: 'Endhaltestelle = 终点站。' },
          { type: 'listen', audio: 'Ich habe Zahnschmerzen. Können Sie mir etwas geben?', prompt: 'Was hat die Person?', options: ['Zahnschmerzen', 'Halsschmerzen', 'Fieber'], answer: 'Zahnschmerzen', explain: 'Zahnschmerzen = 牙疼。' },
          { type: 'listen', audio: 'Der Aufzug ist kaputt. Bitte nehmen Sie die Treppe.', prompt: 'Was soll man nehmen?', options: ['Die Treppe', 'Den Aufzug', 'Den Bus'], answer: 'Die Treppe', explain: 'Aufzug 坏了，请走楼梯 Treppe。' },
          { type: 'listen', audio: 'Das Meeting beginnt um Viertel nach drei.', prompt: 'Wann beginnt das Meeting?', options: ['15:15', '15:45', '3:00'], answer: '15:15', explain: 'Viertel nach drei = 3:15。' },
          { type: 'listen', audio: 'Ich möchte bar bezahlen.', prompt: 'Wie möchte die Person bezahlen?', options: ['Bar', 'Mit Karte', 'Mit Pfand'], answer: 'Bar', explain: 'bar bezahlen = 现金支付。' }
        ]
      },
      {
        id: 'schreiben', kind: 'rubric', title: '写作 Schreiben', minutes: 15,
        intro: '写完后对照量规自评。',
        tasks: [
          {
            prompt: '写一条消息给朋友：邀请他周六去博物馆，约定时间和地点。',
            zh: '30–40 词。需要包含：邀请、活动、时间、地点、询问是否来。',
            minWords: 25,
            sample: 'Hallo Felix, hast du am Samstag Zeit? Wir können ins Museum gehen. Treffen wir uns um elf vor dem Eingang? Schreib mir bitte! Liebe Grüße, Bao',
            criteria: RUBRIC_W
          },
          {
            prompt: '写一封短邮件给语言学校：询问 A1 课程的时间、价格和报名方式。',
            zh: '30–50 词。需要包含：称呼、三个问题、礼貌结尾。',
            minWords: 30,
            sample: 'Sehr geehrte Damen und Herren, ich interessiere mich für einen A1-Kurs. Wann ist der Kurs? Was kostet er? Wie kann ich mich anmelden? Vielen Dank im Voraus. Mit freundlichen Grüßen, Bao Wang',
            criteria: RUBRIC_W
          }
        ]
      },
      {
        id: 'sprechen', kind: 'rubric', title: '口语 Sprechen', minutes: 10,
        intro: '口语为自评。先听示范，再自己说并录音对照。',
        tasks: [
          { prompt: '描述你的一天：起床、上班/上课、吃饭、晚上。', zh: '说 5–7 句，注意时间表达与可分动词。', sample: 'Ich stehe um sieben auf. Dann frühstücke ich. Um neun gehe ich zur Arbeit. Am Abend koche ich und lerne Deutsch.', criteria: RUBRIC_S },
          { prompt: '在超市问路：牛奶在哪里？有没有有机牛奶？', zh: '至少 3 轮对话。', sample: 'Entschuldigung, wo finde ich die Milch? — Im Kühlregal hinten links. — Danke. Haben Sie auch Bio-Milch?', criteria: RUBRIC_S },
          { prompt: '向房东说明：窗户坏了，约时间维修。', zh: '说明问题、影响，并提出两个可选时间。', sample: 'Guten Tag, das Fenster ist kaputt. Es ist kalt im Zimmer. Können Sie am Montag oder Dienstag kommen?', criteria: RUBRIC_S }
        ]
      }
    ]
  });

  C.exam({
    id: 'exam.a1.c', level: 'A1', title: 'A1 模拟卷 C', minutes: 60,
    note: '原创模拟题，非官方试题。写作与口语为自评，不构成官方成绩。',
    sections: [
      {
        id: 'lesen', kind: 'auto', title: '阅读 Lesen', minutes: 25,
        intro: '阅读 10 段短文或告示，选择正确答案。',
        items: [
          { type: 'choice', text: 'Liebe Nachbarn, am Samstag feiern wir Geburtstag. Es wird laut, bis etwa 22 Uhr. Bitte entschuldigen Sie die Störung. Familie Koch', prompt: 'Warum schreibt Familie Koch?', options: ['Sie feiern Geburtstag', 'Sie ziehen um', 'Sie sind im Urlaub'], answer: 'Sie feiern Geburtstag', explain: '原文：am Samstag feiern wir Geburtstag。' },
          { type: 'choice', text: 'Ab Montag bleibt unsere Bäckerei wegen Renovierung für drei Tage geschlossen.', prompt: 'Wie lange ist die Bäckerei geschlossen?', options: ['Drei Tage', 'Eine Woche', 'Einen Monat'], answer: 'Drei Tage', explain: 'für drei Tage geschlossen = 关门三天。' },
          { type: 'choice', text: 'Ihr Termin bei Dr. Braun: Dienstag, 10. Juni, 15:30 Uhr. Bitte bringen Sie Ihre Versichertenkarte mit.', prompt: 'Was soll man mitbringen?', options: ['Versichertenkarte', 'Fahrkarte', 'Bankkarte'], answer: 'Versichertenkarte', explain: 'Versichertenkarte = 医保卡。' },
          { type: 'choice', text: 'Am Wochenende wird es sonnig, aber am Sonntagabend gibt es Regen. Die Temperatur liegt bei 18 Grad.', prompt: 'Wie wird das Wetter am Sonntagabend?', options: ['Regen', 'Sonnig', 'Schnee'], answer: 'Regen', explain: 'am Sonntagabend gibt es Regen = 周日晚上有雨。' },
          { type: 'choice', text: 'Zimmer in WG frei! 15 qm, 380 Euro warm, ab 1. August. Keine Tiere.', prompt: 'Was ist in der WG nicht erlaubt?', options: ['Tiere', 'Musik', 'Gäste'], answer: 'Tiere', explain: 'Keine Tiere = 不允许养宠物。' },
          { type: 'choice', text: 'Bücherei: Dienstag bis Freitag 10–18 Uhr, Samstag 10–14 Uhr. Montag geschlossen.', prompt: 'Wann ist die Bücherei geschlossen?', options: ['Montag', 'Samstag', 'Freitag'], answer: 'Montag', explain: 'Montag geschlossen = 周一关门。' },
          { type: 'choice', text: 'Der ICE 574 nach München fährt heute von Gleis 9 statt Gleis 4.', prompt: 'Von welchem Gleis fährt der Zug?', options: ['Gleis 9', 'Gleis 4', 'Gleis 5'], answer: 'Gleis 9', explain: 'von Gleis 9 statt Gleis 4 = 在 9 站台而不是 4 站台。' },
          { type: 'choice', text: 'Hallo Bao, können wir uns um 17 Uhr am Eingang vom Museum treffen? Ich habe zwei Karten. Liebe Grüße, Lena', prompt: 'Wo treffen sie sich?', options: ['Am Eingang vom Museum', 'Im Café', 'Am Bahnhof'], answer: 'Am Eingang vom Museum', explain: 'am Eingang vom Museum = 在博物馆入口。' },
          { type: 'choice', text: 'Nehmen Sie die Tablette dreimal täglich nach dem Essen. Wenn es nicht besser wird, kommen Sie bitte wieder.', prompt: 'Wann soll man die Tablette nehmen?', options: ['Nach dem Essen', 'Vor dem Schlafen', 'Ohne Wasser'], answer: 'Nach dem Essen', explain: 'nach dem Essen = 饭后。' },
          { type: 'choice', text: 'Der Deutschkurs am Freitag findet online statt. Den Link bekommen Sie per E-Mail.', prompt: 'Wo ist der Kurs am Freitag?', options: ['Online', 'Im Raum 12', 'Im Café'], answer: 'Online', explain: 'findet online statt = 在线举行。' }
        ]
      },
      {
        id: 'hoeren', kind: 'auto', title: '听力 Hören', minutes: 15,
        intro: '每题可播放两次，也可以慢速重播。',
        items: [
          { type: 'listen', audio: 'Ich möchte zwei Fahrkarten nach Köln, bitte.', prompt: 'Was kauft die Person?', options: ['Zwei Fahrkarten', 'Ein Zimmer', 'Zwei Bücher'], answer: 'Zwei Fahrkarten', explain: 'zwei Fahrkarten nach Köln = 两张去科隆的车票。' },
          { type: 'listen', audio: 'Der Arzttermin ist leider erst am Donnerstag frei.', prompt: 'Wann ist der Termin?', options: ['Am Donnerstag', 'Am Dienstag', 'Am Freitag'], answer: 'Am Donnerstag', explain: 'am Donnerstag = 周四。' },
          { type: 'listen', audio: 'Das Zimmer kostet 420 Euro warm.', prompt: 'Wie viel kostet das Zimmer?', options: ['420 Euro', '240 Euro', '402 Euro'], answer: '420 Euro', explain: 'vierhundertzwanzig = 420。' },
          { type: 'listen', audio: 'Es ist heute sehr kalt, nur fünf Grad.', prompt: 'Wie ist das Wetter?', options: ['Kalt', 'Warm', 'Sonnig'], answer: 'Kalt', explain: 'sehr kalt = 很冷。' },
          { type: 'listen', audio: 'Bitte steigen Sie am Marktplatz in die Linie 3 um.', prompt: 'Wo soll man umsteigen?', options: ['Am Marktplatz', 'Am Bahnhof', 'Am Flughafen'], answer: 'Am Marktplatz', explain: 'am Marktplatz umsteigen = 在集市广场换乘。' },
          { type: 'listen', audio: 'Ich hätte gern ein Glas Apfelsaft und eine Suppe.', prompt: 'Was möchte die Person trinken?', options: ['Apfelsaft', 'Kaffee', 'Milch'], answer: 'Apfelsaft', explain: 'Apfelsaft = 苹果汁。' },
          { type: 'listen', audio: 'Der Supermarkt schließt heute um 20 Uhr.', prompt: 'Wann schließt der Supermarkt?', options: ['Um 20 Uhr', 'Um 18 Uhr', 'Um 22 Uhr'], answer: 'Um 20 Uhr', explain: 'um 20 Uhr = 20 点。' },
          { type: 'listen', audio: 'Meine Schwester hat morgen Geburtstag.', prompt: 'Wer hat morgen Geburtstag?', options: ['Die Schwester', 'Der Bruder', 'Die Mutter'], answer: 'Die Schwester', explain: 'Meine Schwester = 我的姐姐/妹妹。' },
          { type: 'listen', audio: 'Können Sie mir bitte helfen? Ich finde den Bahnhof nicht.', prompt: 'Was sucht die Person?', options: ['Den Bahnhof', 'Den Park', 'Die Apotheke'], answer: 'Den Bahnhof', explain: 'den Bahnhof finden = 找到火车站。' },
          { type: 'listen', audio: 'Wir treffen uns um halb sieben vor dem Kino.', prompt: 'Wann treffen sie sich?', options: ['18:30', '6:00', '19:30'], answer: '18:30', explain: 'halb sieben = 6:30（18:30）。' }
        ]
      },
      {
        id: 'schreiben', kind: 'rubric', title: '写作 Schreiben', minutes: 15,
        intro: '写作不自动判分；输入时会给出规则提示，写完后对照量规自评并查看参考范文。',
        tasks: [
          {
            prompt: '写一条消息给朋友：你搬家了，邀请他周日下午来新家喝咖啡，并告诉他怎么坐车。',
            zh: '30–50 词。需要包含：新地址或地点、时间、邀请、乘车方式、结尾。',
            minWords: 30,
            sample: 'Hallo Felix, ich bin umgezogen! Meine neue Wohnung ist in der Gartenstraße 8. Hast du am Sonntag um 15 Uhr Zeit? Wir können Kaffee trinken. Du nimmst die U-Bahn bis Marktplatz. Liebe Grüße, Bao',
            criteria: RUBRIC_W
          },
          {
            prompt: '写一封短邮件给房东：洗衣机坏了，你已经试过重启，请尽快安排维修，并说明周一到周三上午你在家。',
            zh: '30–50 词。需要包含：称呼、问题、已尝试、可在家时间、礼貌结尾。',
            minWords: 30,
            sample: 'Sehr geehrter Herr Klein, leider ist die Waschmaschine in meiner Wohnung kaputt. Ich habe sie schon neu gestartet, aber sie funktioniert nicht. Ich bin am Montag bis Mittwoch vormittags zu Hause. Bitte kommen Sie bald. Mit freundlichen Grüßen, Bao Wang',
            criteria: RUBRIC_W
          }
        ]
      },
      {
        id: 'sprechen', kind: 'rubric', title: '口语 Sprechen', minutes: 10,
        intro: '口语为自评。先听参考朗读，再自己说并对照量规。',
        tasks: [
          { prompt: '描述你的住所：房间、家具、附近设施。', zh: '说 5–6 句。', sample: 'Meine Wohnung ist klein und hell. Sie hat ein Schlafzimmer, ein Wohnzimmer und eine Küche. Im Wohnzimmer stehen ein Sofa und ein Tisch. Neben dem Haus ist ein Supermarkt. Ich wohne gern hier.', criteria: RUBRIC_S },
          { prompt: '在火车站问路：去汉堡的火车几点开？在哪个站台？需不需要换乘？', zh: '用礼貌疑问句完成 3 个问题。', sample: 'Entschuldigung, wann fährt der nächste Zug nach Hamburg? Von welchem Gleis fährt er? Muss ich umsteigen?', criteria: RUBRIC_S },
          { prompt: '打电话给理发店改约：你周三不能来，问周四下午有没有时间。', zh: '注意问候、说明原因、提出新时间。', sample: 'Guten Tag, hier spricht Bao Wang. Ich habe am Mittwoch einen Termin, aber ich kann leider nicht kommen. Geht es auch am Donnerstag nachmittags?', criteria: RUBRIC_S }
        ]
      }
    ]
  });
})();
