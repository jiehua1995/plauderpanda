/* A1 · 单元 3–5（第 41–70 课） */
(function () {
  var C = window.PP_CONTENT;

  /* ===================== 单元 3 ===================== */
  C.unit({
    id: 'A1-U03', level: 'A1', index: 3, title: '吃喝', titleDe: 'Essen und Trinken',
    theme: '饮料、面包、水果、食物、价格、数量、点餐与结账。',
    area: 'shopping',
    objectives: ['在面包店或咖啡馆完成点餐', '说价格和数量', '理解第四格在点餐中的作用']
  });

  C.lesson({
    id: 'A1-U03-01', unit: 'A1-U03', level: 'A1', index: 1, minutes: 8,
    title: '饮料', titleDe: 'Getränke',
    objectives: ['说出常见饮料', '用 ich trinke 表达', '点一杯饮料'],
    teach: [
      { h: '饮料名词的冠词', p: 'das Wasser（通常无复数）、der Kaffee、der Tee、der Saft、die Milch、die Cola。点单时说 Ich möchte einen Kaffee, bitte.（第四格 einen）', de: 'Ich trinke gern Tee. Ich möchte ein Wasser, bitte.', deZh: '我喜欢喝茶。请给我一杯水。' }
    ],
    words: [
      C.n('das Wasser|—|水|Ein Wasser, bitte.|请来一杯水。', { level: 'A1', topic: 'essen', art: 'wasser' }),
      C.n('der Saft|die Säfte|果汁|Der Saft ist frisch.|果汁是新鲜的。', { level: 'A1', topic: 'essen', art: 'saft' }),
      C.n('die Cola|die Colas|可乐|Ich trinke keine Cola.|我不喝可乐。', { level: 'A1', topic: 'essen', emoji: '🥤' }),
      C.v('trinken|trinkt|hat getrunken|喝|Ich trinke viel Wasser.|我喝很多水。', { level: 'A1', topic: 'essen' }),
      C.a('kalt|冷的|Das Wasser ist kalt.|水是凉的。', { level: 'A1', topic: 'allgemein', emoji: '🧊' }),
      C.a('heiß|热的|Der Tee ist heiß.|茶很烫。', { level: 'A1', topic: 'allgemein', emoji: '♨️' })
    ],
    exercises: [
      { type: 'choice', prompt: '在咖啡馆礼貌点一杯咖啡：', sentenceDe: 'Ich möchte ___ Kaffee, bitte.', options: ['einen', 'ein', 'eine'], answer: 'einen', explain: 'der Kaffee 作 möchten 的宾语用第四格：einen Kaffee。' },
      { type: 'choice', prompt: '“我不喝可乐”正确的是：', sentenceDe: 'Ich trinke ___ Cola.', options: ['keine', 'nicht', 'kein'], answer: 'keine', explain: 'die Cola 用 keine 否定。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-02', unit: 'A1-U03', level: 'A1', index: 2, minutes: 8,
    title: '面包与早餐', titleDe: 'Brötchen und Frühstück',
    objectives: ['说出面包店常见商品', '用 Ich hätte gerne ... 点单', '理解 Brötchen 的复数不变'],
    teach: [
      { h: 'Ich hätte gerne ...', p: '这是德国面包店最常用的礼貌点单句型，字面是“我会有……”，实际等于“我想要……”。比 Ich will 礼貌得多。', de: 'Ich hätte gerne zwei Brötchen und ein Brot.', deZh: '我想要两个小面包和一条面包。' },
      { h: 'Brötchen 单复数同形', p: 'das Brötchen → die Brötchen，复数不加词尾。zwei Brötchen 中的 zwei 不显示格变化，所以不能拿它来证明冠词变格。', de: 'ein Brötchen — zwei Brötchen', deZh: '一个小面包—两个小面包' }
    ],
    words: [
      C.n('das Brot|die Brote|面包|Das Brot ist frisch.|面包很新鲜。', { level: 'A1', topic: 'essen', art: 'brot' }),
      C.n('die Butter|—|黄油|Die Butter ist im Kühlschrank.|黄油在冰箱里。', { level: 'A1', topic: 'essen', emoji: '🧈' }),
      C.n('die Marmelade|die Marmeladen|果酱|Ich esse Brot mit Marmelade.|我吃面包配果酱。', { level: 'A1', topic: 'essen', emoji: '🍓' }),
      C.v('frühstücken|frühstückt|hat gefrühstückt|吃早餐|Ich frühstücke um sieben.|我七点吃早餐。', { level: 'A1', topic: 'essen' }),
      C.p('Ich hätte gerne ...|我想要……（礼貌）|Ich hätte gerne ein Brot.|我想要一条面包。', { level: 'A1', topic: 'essen' }),
      C.n('die Bäckerei|die Bäckereien|面包店|Die Bäckerei öffnet um sechs.|面包店六点开门。', { level: 'A1', topic: 'einkaufen', art: 'baeckerei' })
    ],
    exercises: [
      { type: 'choice', prompt: '在面包店最礼貌的说法是：', sentenceDe: '___ zwei Brötchen, bitte.', options: ['Ich hätte gerne', 'Ich will', 'Ich nehme'], answer: 'Ich hätte gerne', explain: 'Ich hätte gerne 是最标准的礼貌点单方式。' },
      { type: 'choice', prompt: '“两个小面包”正确的是：', sentenceDe: '___ Brötchen, bitte.', options: ['Zwei', 'Zweie', 'Zwei Brötchens'], answer: 'Zwei', explain: 'Brötchen 复数同形，zwei 后不加名词词尾。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-03', unit: 'A1-U03', level: 'A1', index: 3, minutes: 8,
    title: '水果', titleDe: 'Obst',
    objectives: ['说出常见水果', '用复数描述数量', '在市场上询问价格'],
    teach: [
      { h: '水果的冠词多需单独记', p: 'der Apfel, die Banane, die Orange, die Birne, die Erdbeere, die Traube。复数常加 -n 或变音。买水果常说 ein Kilo Äpfel, bitte。', de: 'Ein Kilo Äpfel, bitte.', deZh: '请来一公斤苹果。' }
    ],
    words: [
      C.n('die Orange|die Orangen|橙子|Die Orange ist süß.|橙子很甜。', { level: 'A1', topic: 'essen', art: 'orange' }),
      C.n('die Birne|die Birnen|梨|Die Birne ist reif.|梨熟了。', { level: 'A1', topic: 'essen', art: 'birne' }),
      C.n('die Erdbeere|die Erdbeeren|草莓|Erdbeeren sind rot.|草莓是红色的。', { level: 'A1', topic: 'essen', art: 'erdbeere' }),
      C.n('die Traube|die Trauben|葡萄|Die Trauben sind süß.|葡萄很甜。', { level: 'A1', topic: 'essen', art: 'traube' }),
      C.n('das Obst|—|水果（总称）|Ich esse viel Obst.|我吃很多水果。', { level: 'A1', topic: 'essen', emoji: '🍎' }),
      C.n('das Kilo|die Kilos|公斤|Ein Kilo Tomaten, bitte.|请来一公斤西红柿。', { level: 'A1', topic: 'einkaufen', emoji: '⚖️' })
    ],
    exercises: [
      { type: 'choice', prompt: '“请来一公斤苹果”最自然的是：', sentenceDe: 'Ein Kilo ___, bitte.', options: ['Äpfel', 'Apfel', 'Äpfeln'], answer: 'Äpfel', explain: '数量 + 复数名词：ein Kilo Äpfel。' },
      { type: 'article', prompt: '选择正确冠词', headline: 'Banane', meaning: '香蕉', options: ['der', 'die', 'das'], answer: 'die', explain: 'die Banane，复数 die Bananen。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-04', unit: 'A1-U03', level: 'A1', index: 4, minutes: 8,
    title: '一日三餐', titleDe: 'Mahlzeiten',
    objectives: ['说出常见食物', '说三餐名称', '用 essen 表达喜好'],
    teach: [
      { h: 'essen 的变位', p: 'ich esse, du isst, er/sie/es isst, wir essen, ihr esst, sie essen。完成时用 hat gegessen。', de: 'Ich esse gern Fisch, aber ich esse kein Fleisch.', deZh: '我喜欢吃鱼，但我不吃肉。' }
    ],
    words: [
      C.n('das Ei|die Eier|鸡蛋|Ich esse ein Ei zum Frühstück.|我早餐吃一个鸡蛋。', { level: 'A1', topic: 'essen', art: 'ei' }),
      C.n('das Fleisch|—|肉|Ich esse kein Fleisch.|我不吃肉。', { level: 'A1', topic: 'essen', art: 'fleisch' }),
      C.n('der Reis|—|米饭|Der Reis ist fertig.|米饭好了。', { level: 'A1', topic: 'essen', art: 'reis' }),
      C.n('die Nudeln|die Nudeln|面条（复数）|Nudeln mit Tomatensauce, bitte.|请来番茄酱面条。', { level: 'A1', topic: 'essen', art: 'nudeln' }),
      C.n('die Suppe|die Suppen|汤|Die Suppe ist warm.|汤是热的。', { level: 'A1', topic: 'essen', art: 'suppe' }),
      C.n('das Frühstück|die Frühstücke|早餐|Das Frühstück ist um acht.|早餐八点。', { level: 'A1', topic: 'essen', emoji: '🥐' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: 'Du ___ gern Fisch.', options: ['isst', 'esst', 'esse'], answer: 'isst', explain: 'du isst（essen 的第二人称单数）。' },
      { type: 'choice', prompt: '“我不吃肉”正确的是：', sentenceDe: 'Ich esse ___ Fleisch.', options: ['kein', 'nicht', 'keine'], answer: 'kein', explain: 'das Fleisch 作第四格：kein Fleisch。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-05', unit: 'A1-U03', level: 'A1', index: 5, minutes: 8,
    title: '价格与付款', titleDe: 'Preise',
    objectives: ['说欧元与欧分', '问价格', '听懂 Was kostet das?'],
    teach: [
      { h: '价格读法', p: '1,50 € 读 ein Euro fünfzig。3,20 € 读 drei Euro zwanzig。问价：Was kostet das? / Wie viel kostet das? 回答：Das kostet zwei Euro fünfzig.', de: 'Was kostet das? — Zwei Euro fünfzig.', deZh: '这个多少钱？——2.50 欧元。' }
    ],
    words: [
      C.n('der Euro|die Euro|欧元|Das kostet fünf Euro.|这个五欧元。', { level: 'A1', topic: 'einkaufen', emoji: '💶' }),
      C.n('der Cent|die Cent|欧分|Das kostet fünfzig Cent.|这个五十欧分。', { level: 'A1', topic: 'einkaufen', emoji: '🪙' }),
      C.v('kosten|kostet|hat gekostet|花费；价格为|Was kostet der Kaffee?|咖啡多少钱？', { level: 'A1', topic: 'einkaufen' }),
      C.a('teuer|贵的|Das ist zu teuer.|这太贵了。', { level: 'A1', topic: 'einkaufen', emoji: '💸' }),
      C.a('billig|便宜的|Das ist sehr billig.|这很便宜。', { level: 'A1', topic: 'einkaufen', emoji: '🏷️' }),
      C.n('der Preis|die Preise|价格|Der Preis ist okay.|价格可以。', { level: 'A1', topic: 'einkaufen', emoji: '💰' })
    ],
    exercises: [
      { type: 'choice', prompt: '问价格最自然的是：', sentenceDe: '___ kostet das?', options: ['Was', 'Wer', 'Wo'], answer: 'Was', explain: 'Was kostet das? 是问价钱的标准问法。' },
      { type: 'choice', prompt: '2,50 € 应该读作：', sentenceDe: '2,50 € → ___', options: ['zwei Euro fünfzig', 'zwei Euro fünf', 'zwei fünfzig Euro'], answer: 'zwei Euro fünfzig', explain: '欧元金额先读整数欧元，再读欧分。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-06', unit: 'A1-U03', level: 'A1', index: 6, minutes: 8,
    title: '数量', titleDe: 'Mengen',
    objectives: ['使用 viel / wenig', '说 Liter / Gramm / Stück', '用 Wie viel 提问'],
    teach: [
      { h: '可数与不可数', p: 'Wie viel kostet das? 问价格或不可数数量；Wie viele Brötchen? 问可数名词复数。viel 修饰不可数，viele 修饰复数。A1 先掌握 wie viel + 价格。', de: 'Wie viel Milch brauchst du? — Ein Liter.', deZh: '你需要多少牛奶？——一升。' }
    ],
    words: [
      C.n('der Liter|die Liter|升|Ein Liter Milch, bitte.|请来一升牛奶。', { level: 'A1', topic: 'einkaufen', emoji: '🥛' }),
      C.n('das Gramm|die Gramm|克|Zweihundert Gramm Käse, bitte.|请来两百克奶酪。', { level: 'A1', topic: 'einkaufen', emoji: '⚖️' }),
      C.n('das Stück|die Stück|块；个（量词）|Ich nehme ein Stück Kuchen.|我要一块蛋糕。', { level: 'A1', topic: 'einkaufen', emoji: '🍰' }),
      C.a('viel|多的|Ich trinke viel Wasser.|我喝很多水。', { level: 'A1', topic: 'allgemein', emoji: '➕' }),
      C.a('wenig|少的|Ich habe wenig Zeit.|我时间不多。', { level: 'A1', topic: 'allgemein', emoji: '➖' }),
      C.p('Wie viel?|多少？|Wie viel kostet das?|这个多少钱？', { level: 'A1', topic: 'einkaufen' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: '___ Brötchen möchten Sie?', options: ['Wie viele', 'Wie viel', 'Wie sehr'], answer: 'Wie viele', explain: 'Brötchen 是可数名词复数，用 wie viele。' },
      { type: 'choice', prompt: '“请来两百克奶酪”正确的是：', sentenceDe: 'Zweihundert Gramm ___, bitte.', options: ['Käse', 'Käses', 'Käsen'], answer: 'Käse', explain: 'Gramm 后面的物质名词用原形。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-07', unit: 'A1-U03', level: 'A1', index: 7, minutes: 8,
    title: 'möchten 与 hätte gerne', titleDe: 'Wünsche ausdrücken',
    objectives: ['掌握 möchten 变位', '礼貌表达愿望', '区分 möchten 与 mögen'],
    teach: [
      { h: 'möchten 是礼貌的“想要”', p: 'ich möchte, du möchtest, er/sie/es möchte, wir möchten, ihr möchtet, sie möchten。mögen 表示“喜欢”，möchten 表示“想要”。', de: 'Ich möchte einen Tee. Ich mag Tee.', deZh: '我想要一杯茶。我喜欢茶。' }
    ],
    words: [
      C.v('möchten|möchte|hat gemocht|想要（礼貌）|Ich möchte einen Kaffee.|我想要一杯咖啡。', { level: 'A1', topic: 'essen', id: 'v.moechten' }),
      C.v('mögen|mag|hat gemocht|喜欢|Ich mag Schokolade.|我喜欢巧克力。', { level: 'A1', topic: 'essen' }),
      C.a('gern|乐意地；喜欢|Ich trinke gern Tee.|我喜欢喝茶。', { level: 'A1', topic: 'allgemein', emoji: '😊' }),
      C.n('die Bestellung|die Bestellungen|点单|Meine Bestellung ist komplett.|我点齐了。', { level: 'A1', topic: 'essen', emoji: '📝' }),
      C.p('Sonst noch etwas?|还要别的吗？|Sonst noch etwas? — Nein, danke.|还要别的吗？——不用了，谢谢。', { level: 'A1', topic: 'essen' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确变位：', sentenceDe: '___ du einen Kaffee?', options: ['Möchtest', 'Möchtet', 'Möchten'], answer: 'Möchtest', explain: 'du 的 möchten 变位是 möchtest。' },
      { type: 'choice', prompt: '“我喜欢喝茶”应该说：', sentenceDe: 'Ich trinke ___ Tee.', options: ['gern', 'möchte', 'gern möchte'], answer: 'gern', explain: '表达喜好用 gern；möchten 只表示当下的愿望。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-08', unit: 'A1-U03', level: 'A1', index: 8, minutes: 9,
    title: '第四格入门', titleDe: 'Der Akkusativ',
    objectives: ['认识阳性名词第四格变化', '区分 ein/einen', '在点餐与购物中使用第四格'],
    teach: [
      { h: '只有阳性明显变化', p: '第四格中 der → den，ein → einen，mein → meinen；die、das 和复数不变。所以 einen Kaffee 能看到变化，而 ein Brötchen、eine Cola 看不出。', de: 'Ich möchte einen Kaffee, eine Cola und ein Brötchen.', deZh: '我想要一杯咖啡、一杯可乐和一个小面包。' },
      { h: '哪些动词带第四格', p: 'haben, kaufen, nehmen, brauchen, sehen, möchten 等常带第四格宾语。不要把第四格等同于“直接宾语”就停下，介词和动词支配也会决定格。', de: 'Ich brauche einen Stift. Ich kaufe ein Buch.', deZh: '我需要一支笔。我买一本书。' }
    ],
    words: [
      C.v('kaufen|kauft|hat gekauft|买|Ich kaufe ein Brot.|我买一条面包。', { level: 'A1', topic: 'einkaufen' }),
      C.v('nehmen|nimmt|hat genommen|拿；选择|Ich nehme den Salat.|我要沙拉。', { level: 'A1', topic: 'essen' }),
      C.v('brauchen|braucht|hat gebraucht|需要|Ich brauche einen Stift.|我需要一支笔。', { level: 'A1', topic: 'allgemein' }),
      C.v('sehen|sieht|hat gesehen|看见|Ich sehe den Bus.|我看见公交车了。', { level: 'A1', topic: 'allgemein' }),
      C.n('der Salat|die Salate|沙拉|Der Salat ist frisch.|沙拉很新鲜。', { level: 'A1', topic: 'essen', art: 'salat' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich brauche ___ Stift.', options: ['einen', 'ein', 'eine'], answer: 'einen', explain: 'der Stift 是阳性，第四格用 einen。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich nehme ___ Salat.', options: ['den', 'der', 'dem'], answer: 'den', explain: 'der Salat 是阳性，第四格用 den。' },
      { type: 'choice', prompt: '哪一句没有冠词变化？', sentenceDe: '', options: ['Ich möchte eine Cola.', 'Ich möchte einen Tee.', 'Ich kaufe den Kaffee.'], answer: 'Ich möchte eine Cola.', explain: 'die Cola 的第四格仍是 eine，看不出变化。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-09', unit: 'A1-U03', level: 'A1', index: 9, minutes: 8,
    title: '结账', titleDe: 'Bezahlen',
    objectives: ['说结账用语', '区分 bar 与 Karte', '理解 zusammen 与 getrennt'],
    teach: [
      { h: '结账常用句', p: 'Ich möchte bezahlen, bitte. / Die Rechnung, bitte. 服务员可能问 Zusammen oder getrennt?（一起付还是分开付？）回答 Zusammen, bitte. 或 Getrennt, bitte.', de: 'Die Rechnung, bitte. — Zusammen oder getrennt? — Zusammen, bitte.', deZh: '请结账。——一起还是分开？——一起，谢谢。' }
    ],
    words: [
      C.n('die Rechnung|die Rechnungen|账单|Die Rechnung, bitte.|请结账。', { level: 'A1', topic: 'essen', emoji: '🧾' }),
      C.n('die Kasse|die Kassen|收银台|Bitte zur Kasse.|请到收银台。', { level: 'A1', topic: 'einkaufen', art: 'kasse' }),
      C.a('bar|现金的|Ich bezahle bar.|我付现金。', { level: 'A1', topic: 'einkaufen', emoji: '💵' }),
      C.n('die Karte|die Karten|卡；票|Ich bezahle mit Karte.|我刷卡。', { level: 'A1', topic: 'einkaufen', emoji: '💳' }),
      C.v('bezahlen|bezahlt|hat bezahlt|支付|Ich bezahle mit Karte.|我刷卡支付。', { level: 'A1', topic: 'einkaufen' }),
      C.w({ id: 'adv.zusammen', de: 'zusammen', pos: 'adv', zh: '一起', ex: 'Wir bezahlen zusammen.', exZh: '我们一起付。', level: 'A1', topic: 'allgemein', emoji: '🧑‍🤝‍🧑' })
    ],
    exercises: [
      { type: 'choice', prompt: '服务员问“一起付还是分开付”，你想一起付：', sentenceDe: 'Zusammen oder getrennt? — ___ , bitte.', options: ['Zusammen', 'Getrennt', 'Karte'], answer: 'Zusammen', explain: 'Zusammen 表示一起结账。' },
      { type: 'choice', prompt: '“我刷卡”正确的是：', sentenceDe: 'Ich bezahle ___ Karte.', options: ['mit', 'in', 'auf'], answer: 'mit', explain: 'mit Karte 表示用卡支付。' }
    ]
  });

  C.lesson({
    id: 'A1-U03-10', unit: 'A1-U03', level: 'A1', index: 10, minutes: 10,
    title: '综合：面包店点餐挑战', titleDe: 'Herausforderung: In der Bäckerei',
    objectives: ['完成完整点餐对话', '正确使用数量与礼貌句型', '处理“还要别的吗”'],
    teach: [
      { h: '点餐四步', p: '问候 → 点单 → 回应“还要别的吗” → 道谢告别。注意 zwei 和 zehn 的发音差别，说错数量会闹笑话。', de: 'Guten Morgen! Ich hätte gerne zwei Brötchen und einen Kaffee. — Sonst noch etwas? — Nein, danke. — Das macht drei Euro zwanzig. — Danke, auf Wiedersehen!', deZh: '早上好！我要两个小面包和一杯咖啡。——还要别的吗？——不用了，谢谢。——一共3.20欧。——谢谢，再见！' }
    ],
    words: [
      C.n('die Tüte|die Tüten|袋子|Eine Tüte, bitte.|请给一个袋子。', { level: 'A1', topic: 'einkaufen', emoji: '🛍️' }),
      C.v('bestellen|bestellt|hat bestellt|点单；订购|Ich bestelle einen Kaffee.|我点一杯咖啡。', { level: 'A1', topic: 'essen' }),
      C.p('Nein, danke|不用了，谢谢|Sonst noch etwas? — Nein, danke.|还要别的吗？——不用了，谢谢。', { level: 'A1', topic: 'essen' }),
      C.p('Das macht ...|一共……钱|Das macht drei Euro zwanzig.|一共3.20欧元。', { level: 'A1', topic: 'einkaufen' }),
      C.p('Zusammen oder getrennt?|一起付还是分开付？|Zusammen oder getrennt?|一起付还是分开付？', { level: 'A1', topic: 'einkaufen' })
    ],
    dialogue: 'd.bakery',
    exercises: [
      { type: 'order', prompt: '把点餐句子排好。', words: ['Ich', 'hätte', 'gerne', 'zwei', 'Brötchen', '.'], answer: 'Ich hätte gerne zwei Brötchen.', explain: 'Ich hätte gerne + 数量 + 商品。' },
      { type: 'translate', prompt: '翻译成德语：请给我一杯咖啡和一个面包。', accepted: ['Ich hätte gerne einen Kaffee und ein Brot.', 'Ich möchte einen Kaffee und ein Brot, bitte.', 'Einen Kaffee und ein Brot, bitte.'], explain: '注意 Kaffee 是阳性第四格 einen，Brot 是中性 ein。' },
      { type: 'listen', audio: 'Ich hätte gerne zwei Brötchen.', prompt: '听句子，选出你听到的数量。', options: ['2', '10', '12'], answer: '2', explain: 'zwei 是 2，zehn 是 10。这两个词在嘈杂环境里容易混淆，要听清元音长度与尾音。' },
      { type: 'speak', prompt: '对着音频模仿点餐：Ich hätte gerne zwei Brötchen und einen Kaffee, bitte.', de: 'Ich hätte gerne zwei Brötchen und einen Kaffee, bitte.', zh: '我想要两个小面包和一杯咖啡。', tips: '重音放在 hätte 与 Brötchen，句子末尾降调。' }
    ]
  });

  /* ===================== 单元 4 ===================== */
  C.unit({
    id: 'A1-U04', level: 'A1', index: 4, title: '时间与日程', titleDe: 'Zeit und Alltag',
    theme: '时钟、星期、月份、日常动作、可分动词、频率与约时间。',
    area: 'station',
    objectives: ['说时间和日期', '描述一天安排', '用可分动词与时间语序']
  });

  C.lesson({
    id: 'A1-U04-01', unit: 'A1-U04', level: 'A1', index: 1, minutes: 8,
    title: '现在几点？', titleDe: 'Wie viel Uhr ist es?',
    objectives: ['用两种方式说整点与半点', '理解 halb 的德语逻辑', '问时间'],
    teach: [
      { h: 'halb 指“半点”，方向与中文相反', p: 'Es ist halb acht. 是 7:30，不是 8:30。德语 halb 指向下一个整点。Viertel nach sieben 是 7:15，Viertel vor acht 是 7:45。', de: 'Es ist halb acht. / Es ist Viertel nach sieben.', deZh: '现在七点半。/ 现在七点一刻。' }
    ],
    words: [
      C.n('die Stunde|die Stunden|小时|Der Kurs dauert zwei Stunden.|课程持续两小时。', { level: 'A1', topic: 'zeit', emoji: '⏰' }),
      C.n('die Minute|die Minuten|分钟|Der Bus kommt in fünf Minuten.|公交五分钟后来。', { level: 'A1', topic: 'zeit', emoji: '⏱️' }),
      C.a('halb|半|Es ist halb neun.|现在八点半。', { level: 'A1', topic: 'zeit' }),
      C.n('das Viertel|die Viertel|四分之一；一刻钟|Es ist Viertel nach zehn.|现在十点一刻。', { level: 'A1', topic: 'zeit', emoji: '🕙' }),
      C.p('Wie viel Uhr ist es?|现在几点？|Wie viel Uhr ist es? — Halb drei.|现在几点？——两点半。', { level: 'A1', topic: 'zeit' }),
      C.p('um ... Uhr|在……点|Der Termin ist um neun Uhr.|预约在九点。', { level: 'A1', topic: 'zeit' })
    ],
    exercises: [
      { type: 'choice', prompt: 'Es ist halb acht. 是几点？', sentenceDe: '', options: ['7:30', '8:30', '8:00'], answer: '7:30', explain: '德语 halb acht 表示“到八点还差半小时”，即 7:30。' },
      { type: 'listen', audio: 'Es ist Viertel vor neun.', prompt: '听时间，选出正确的一项。', options: ['8:45', '9:15', '9:45'], answer: '8:45', explain: 'Viertel vor neun = 8:45（九点差一刻）。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-02', unit: 'A1-U04', level: 'A1', index: 2, minutes: 8,
    title: '星期', titleDe: 'Wochentage',
    objectives: ['背出七个星期名', '说 am Montag', '说这周与下周'],
    teach: [
      { h: '星期前用 am', p: 'am Montag, am Dienstag ... 表示“在星期几”。星期三在德语里叫 Mittwoch（一周中间），不是“星期三”的直译。', de: 'Am Montag habe ich Deutsch.', deZh: '星期一我有德语课。' }
    ],
    words: [
      C.n('der Montag|die Montage|星期一|Am Montag arbeite ich.|星期一我工作。', { level: 'A1', topic: 'zeit', emoji: '1️⃣' }),
      C.n('der Dienstag|die Dienstage|星期二|Dienstag ist mein Kurs.|星期二有我的课。', { level: 'A1', topic: 'zeit', emoji: '2️⃣' }),
      C.n('der Mittwoch|die Mittwoche|星期三|Am Mittwoch habe ich frei.|星期三我休息。', { level: 'A1', topic: 'zeit', emoji: '3️⃣' }),
      C.n('der Donnerstag|die Donnerstage|星期四|Donnerstag komme ich später.|星期四我晚点到。', { level: 'A1', topic: 'zeit', emoji: '4️⃣' }),
      C.n('der Freitag|die Freitage|星期五|Am Freitag feiern wir.|星期五我们庆祝。', { level: 'A1', topic: 'zeit', emoji: '5️⃣' }),
      C.n('der Samstag|die Samstage|星期六|Samstag gehe ich einkaufen.|星期六我去购物。', { level: 'A1', topic: 'zeit', emoji: '6️⃣' }),
      C.n('der Sonntag|die Sonntage|星期日|Sonntag ist Ruhetag.|星期日是休息日。', { level: 'A1', topic: 'zeit', emoji: '7️⃣' }),
      C.n('die Woche|die Wochen|星期；周|Die Woche hat sieben Tage.|一周有七天。', { level: 'A1', topic: 'zeit', emoji: '📅' })
    ],
    exercises: [
      { type: 'choice', prompt: '“星期三”是：', sentenceDe: '', options: ['Mittwoch', 'Mittenwoche', 'Drittag'], answer: 'Mittwoch', explain: 'Mittwoch 字面是“一周中间”。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: '___ Freitag habe ich Zeit.', options: ['Am', 'Im', 'Um'], answer: 'Am', explain: '星期前用 am：am Freitag。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-03', unit: 'A1-U04', level: 'A1', index: 3, minutes: 9,
    title: '月份与日期', titleDe: 'Monate und Datum',
    objectives: ['背出十二个月', '说 am 3. Mai', '写日期格式'],
    teach: [
      { h: '日期用序数词 + am', p: 'am 3. Mai（五月三日）。德语日期写作 03.05.2026，口语读 am dritten Mai。A1 先掌握月份与“am + 数字 + 月份”。', de: 'Mein Geburtstag ist am zwölften Juni.', deZh: '我的生日是六月十二日。' }
    ],
    words: [
      C.n('der Januar|—|一月|Im Januar ist es kalt.|一月很冷。', { level: 'A1', topic: 'zeit', emoji: '❄️' }),
      C.n('der Februar|—|二月|Der Februar ist kurz.|二月很短。', { level: 'A1', topic: 'zeit', emoji: '🌨️' }),
      C.n('der März|—|三月|Im März beginnt der Frühling.|三月春天开始。', { level: 'A1', topic: 'zeit', emoji: '🌱' }),
      C.n('der April|—|四月|Im April regnet es oft.|四月常下雨。', { level: 'A1', topic: 'zeit', emoji: '🌦️' }),
      C.n('der Mai|—|五月|Der Mai ist warm.|五月很暖。', { level: 'A1', topic: 'zeit', emoji: '🌷' }),
      C.n('der Juni|—|六月|Im Juni fahren wir weg.|六月我们出门。', { level: 'A1', topic: 'zeit', emoji: '🌞' }),
      C.n('der Juli|—|七月|Der Juli ist heiß.|七月很热。', { level: 'A1', topic: 'zeit', emoji: '🌻' }),
      C.n('der August|—|八月|Im August habe ich Urlaub.|八月我休假。', { level: 'A1', topic: 'zeit', emoji: '🏖️' }),
      C.n('der September|—|九月|Im September beginnt die Schule.|九月开学。', { level: 'A1', topic: 'zeit', emoji: '🍂' }),
      C.n('der Oktober|—|十月|Der Oktober ist bunt.|十月色彩斑斓。', { level: 'A1', topic: 'zeit', emoji: '🎃' }),
      C.n('der November|—|十一月|Im November ist es grau.|十一月天色灰暗。', { level: 'A1', topic: 'zeit', emoji: '🌫️' }),
      C.n('der Dezember|—|十二月|Im Dezember feiern wir Weihnachten.|十二月我们过圣诞。', { level: 'A1', topic: 'zeit', emoji: '🎄' }),
      C.n('der Monat|die Monate|月份|Das Jahr hat zwölf Monate.|一年有十二个月。', { level: 'A1', topic: 'zeit', emoji: '🗓️' }),
      C.n('das Datum|die Daten|日期|Welches Datum ist heute?|今天几号？', { level: 'A1', topic: 'zeit', emoji: '📆' })
    ],
    exercises: [
      { type: 'choice', prompt: '“五月”是：', sentenceDe: '', options: ['Mai', 'März', 'Juni'], answer: 'Mai', explain: 'Mai 是五月；März 是三月；Juni 是六月。' },
      { type: 'choice', prompt: '“我的生日是六月十二日”最自然的是：', sentenceDe: 'Mein Geburtstag ist ___ zwölften Juni.', options: ['am', 'im', 'um'], answer: 'am', explain: '具体日期用 am + 序数词 + 月份。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-04', unit: 'A1-U04', level: 'A1', index: 4, minutes: 8,
    title: '我的一天', titleDe: 'Mein Tagesablauf',
    objectives: ['说出日常动作', '用时间词连接句子', '描述起床到睡觉'],
    teach: [
      { h: '一天的动作', p: 'aufstehen（起床）、frühstücken（吃早餐）、arbeiten（工作）、essen（吃饭）、schlafen（睡觉）。用 um + 时间、dann（然后）把动作串起来。', de: 'Ich stehe um sieben auf. Dann frühstücke ich.', deZh: '我七点起床。然后吃早餐。' }
    ],
    words: [
      C.v('aufstehen|steht auf|ist aufgestanden|起床|Ich stehe um sechs auf.|我六点起床。', { level: 'A1', topic: 'alltag', separable: true }),
      C.v('schlafen|schläft|hat geschlafen|睡觉|Mein Kind schläft schon.|我的孩子已经睡了。', { level: 'A1', topic: 'alltag' }),
      C.v('duschen|duscht|hat geduscht|淋浴|Ich dusche morgens.|我早上洗澡。', { level: 'A1', topic: 'alltag' }),
      C.a('früh|早的|Ich stehe früh auf.|我起得早。', { level: 'A1', topic: 'zeit', emoji: '🌅' }),
      C.a('spät|晚的|Es ist schon spät.|已经很晚了。', { level: 'A1', topic: 'zeit', emoji: '🌙' }),
      C.n('die Pause|die Pausen|休息|Ich brauche eine Pause.|我需要休息。', { level: 'A1', topic: 'alltag', emoji: '☕' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich ___ um sieben ___.', options: ['stehe ... auf', 'aufstehe ... —', 'stehe ... an'], answer: 'stehe ... auf', explain: '可分动词 aufstehen 在主句中前缀放到句末：Ich stehe um sieben auf.' },
      { type: 'order', prompt: '排列成通顺的句子。', words: ['Ich', 'frühstücke', 'um', 'acht', 'und', 'gehe', 'dann', 'zur', 'Arbeit', '.'], answer: 'Ich frühstücke um acht und gehe dann zur Arbeit.', explain: 'und 连接两个并列分句，动词都在第二位。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-05', unit: 'A1-U04', level: 'A1', index: 5, minutes: 9,
    title: '可分动词', titleDe: 'Trennbare Verben',
    objectives: ['识别可分前缀', '把前缀放到句末', '在从句中保持不分开'],
    teach: [
      { h: '前缀去句末', p: 'aufstehen, einkaufen, anfangen, anrufen, fernsehen 都是可分动词。主句里前缀脱离动词，放到句末：Ich kaufe ein. / Ich rufe dich an. / Der Film fängt um acht an. 在带 zu 的不定式或从句里则合在一起：Ich habe vergessen anzurufen.', de: 'Ich stehe um sechs auf und kaufe danach ein.', deZh: '我六点起床，然后去购物。' }
    ],
    words: [
      C.v('einkaufen|kauft ein|hat eingekauft|购物|Ich kaufe samstags ein.|我星期六购物。', { level: 'A1', topic: 'einkaufen', separable: true, id: 'v.einkaufen' }),
      C.v('anfangen|fängt an|hat angefangen|开始|Der Kurs fängt um neun an.|课程九点开始。', { level: 'A1', topic: 'alltag', separable: true }),
      C.v('anrufen|ruft an|hat angerufen|打电话|Ich rufe dich später an.|我晚点给你打电话。', { level: 'A1', topic: 'kommunikation', separable: true }),
      C.v('fernsehen|sieht fern|hat ferngesehen|看电视|Abends sehe ich fern.|晚上我看电视。', { level: 'A1', topic: 'freizeit', separable: true }),
      C.n('der Film|die Filme|电影|Der Film ist gut.|这部电影不错。', { level: 'A1', topic: 'freizeit', emoji: '🎬' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Ich rufe dich morgen an.', 'Ich anrufe dich morgen.', 'Ich rufe an dich morgen.'], answer: 'Ich rufe dich morgen an.', explain: '可分前缀 an 放在句末。' },
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Der Kurs fängt um neun an.', 'Der Kurs anfängt um neun.', 'Der Kurs fängt an um neun.'], answer: 'Der Kurs fängt um neun an.', explain: 'anfangen 的前缀 an 位于句末。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-06', unit: 'A1-U04', level: 'A1', index: 6, minutes: 8,
    title: '频率', titleDe: 'Häufigkeit',
    objectives: ['使用 immer/oft/manchmal/selten/nie', '把频率词放在动词后', '描述习惯'],
    teach: [
      { h: '频率词的位置', p: '频率副词通常放在变位动词之后：Ich trinke oft Kaffee. 若句首有时间状语，则：Morgens trinke ich oft Kaffee.（动词仍在第二位）。nie 是“从不”，nicht 是“不”，不要混用。', de: 'Ich gehe oft schwimmen, aber ich spiele nie Tennis.', deZh: '我常去游泳，但从不打网球。' }
    ],
    words: [
      C.a('immer|总是|Ich bin immer müde.|我总是累。', { level: 'A1', topic: 'zeit', emoji: '🔁', pos: 'adv' }),
      C.a('oft|经常|Er kommt oft zu spät.|他经常迟到。', { level: 'A1', topic: 'zeit', emoji: '🔂', pos: 'adv' }),
      C.a('manchmal|有时|Manchmal koche ich.|有时我做饭。', { level: 'A1', topic: 'zeit', emoji: '🔀', pos: 'adv' }),
      C.a('selten|很少|Ich trinke selten Cola.|我很少喝可乐。', { level: 'A1', topic: 'zeit', emoji: '🔕', pos: 'adv' }),
      C.a('nie|从不|Ich esse nie Fleisch.|我从不吃肉。', { level: 'A1', topic: 'zeit', emoji: '🚫', pos: 'adv' }),
      C.v('kochen|kocht|hat gekocht|做饭；煮|Ich koche gern.|我喜欢做饭。', { level: 'A1', topic: 'essen' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Ich trinke oft Tee.', 'Ich oft trinke Tee.', 'Ich trinke Tee oft.'], answer: 'Ich trinke oft Tee.', explain: '频率词放在变位动词之后。' },
      { type: 'choice', prompt: '“我从不吃肉”正确的是：', sentenceDe: 'Ich esse ___ Fleisch.', options: ['nie', 'nicht', 'kein'], answer: 'nie', explain: 'nie 表示“从不”；nicht 只是一般否定。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-07', unit: 'A1-U04', level: 'A1', index: 7, minutes: 8,
    title: '约时间', titleDe: 'Einen Termin machen',
    objectives: ['问对方有没有时间', '提出与接受时间', '礼貌拒绝'],
    teach: [
      { h: 'Hast du Zeit? / Passt es dir?', p: 'Hast du am Freitag Zeit?（你周五有空吗？）Passt es dir um drei?（三点对你合适吗？）接受：Ja, das passt gut. 拒绝：Leider nicht, ich habe einen Termin.', de: 'Hast du am Freitag Zeit? — Ja, um drei passt es mir gut.', deZh: '你周五有空吗？——有空，三点对我合适。' }
    ],
    words: [
      C.n('der Termin|die Termine|预约|Ich habe einen Termin.|我有一个预约。', { level: 'A1', topic: 'zeit', emoji: '📌', id: 'n.termin' }),
      C.a('frei|空闲的；自由的|Bist du am Samstag frei?|你周六有空吗？', { level: 'A1', topic: 'zeit', emoji: '🕊️' }),
      C.v('passen|passt|hat gepasst|合适|Passt dir acht Uhr?|八点对你合适吗？', { level: 'A1', topic: 'zeit' }),
      C.p('Hast du Zeit?|你有时间吗？|Hast du am Montag Zeit?|你周一有时间吗？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Leider nicht|很遗憾不行|Leider nicht, ich arbeite.|很遗憾不行，我要工作。', { level: 'A1', topic: 'kommunikation' }),
      C.w({ id: 'adv.vielleicht', de: 'vielleicht', pos: 'adv', zh: '也许', ex: 'Vielleicht passt es am Abend.', exZh: '也许晚上合适。', level: 'A1', topic: 'allgemein', emoji: '🤔' })
    ],
    exercises: [
      { type: 'choice', prompt: '想确认对方周三是否有空：', sentenceDe: '___ du am Mittwoch Zeit?', options: ['Hast', 'Bist', 'Habe'], answer: 'Hast', explain: 'Hast du Zeit? 是固定说法，动词用 haben。' },
      { type: 'order', prompt: '排列成通顺的对话句。', words: ['Passt', 'es', 'dir', 'um', 'drei', '?'], answer: 'Passt es dir um drei?', explain: 'es 是形式主语，dir 是第三格“对你”。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-08', unit: 'A1-U04', level: 'A1', index: 8, minutes: 9,
    title: '时间语序', titleDe: 'Zeitangaben',
    objectives: ['掌握 um/am/von...bis', '使用 dann/danach', '安排一整天的顺序'],
    teach: [
      { h: '时间介词', p: 'um + 钟点：um acht；am + 星期/日期：am Montag；von ... bis：von neun bis fünf。表示先后用 dann（然后）和 danach（之后）。', de: 'Von neun bis fünf arbeite ich. Danach gehe ich einkaufen.', deZh: '我从九点工作到五点。之后我去购物。' },
      { h: '时间在前，动词仍第二位', p: 'Am Morgen trinke ich Kaffee. 时间状语放句首时，动词仍在第二位，主语后移。不要写成 Am Morgen ich trinke Kaffee.。', de: 'Am Abend sehe ich fern.', deZh: '晚上我看电视。' }
    ],
    words: [
      C.w({ id: 'prep.um', de: 'um', pos: 'prep', zh: '在（几点）', ex: 'Der Kurs beginnt um neun.', exZh: '课程九点开始。', level: 'A1', topic: 'zeit', emoji: '🕘' }),
      C.w({ id: 'prep.am', de: 'am', pos: 'prep', zh: '在（星期/日期）', ex: 'Am Montag habe ich frei.', exZh: '星期一我休息。', level: 'A1', topic: 'zeit', emoji: '📅' }),
      C.w({ id: 'prep.von', de: 'von', pos: 'prep', zh: '从', ex: 'Ich arbeite von acht bis vier.', exZh: '我从八点工作到四点。', level: 'A1', topic: 'zeit', emoji: '➡️' }),
      C.w({ id: 'prep.bis', de: 'bis', pos: 'prep', zh: '到', ex: 'Der Laden ist bis acht offen.', exZh: '商店开到八点。', level: 'A1', topic: 'zeit', emoji: '⬅️' }),
      C.w({ id: 'adv.dann', de: 'dann', pos: 'adv', zh: '然后', ex: 'Ich frühstücke, dann arbeite ich.', exZh: '我吃早餐，然后工作。', level: 'A1', topic: 'zeit', emoji: '⏭️' }),
      C.w({ id: 'adv.danach', de: 'danach', pos: 'adv', zh: '之后', ex: 'Danach gehe ich nach Hause.', exZh: '之后我回家。', level: 'A1', topic: 'zeit', emoji: '⏩' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Am Montag arbeite ich.', 'Am Montag ich arbeite.', 'Am Montag arbeiten ich.'], answer: 'Am Montag arbeite ich.', explain: '时间状语放句首，动词第二位，主语后移。' },
      { type: 'choice', prompt: '选择正确介词：', sentenceDe: 'Der Kurs geht ___ neun ___ elf.', options: ['von ... bis', 'um ... bis', 'am ... um'], answer: 'von ... bis', explain: '时间段用 von ... bis。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-09', unit: 'A1-U04', level: 'A1', index: 9, minutes: 8,
    title: '累与清醒', titleDe: 'Müde und wach',
    objectives: ['描述身体状态', '说早、晚、忙', '表达需要休息'],
    teach: [
      { h: '状态用 sein', p: 'Ich bin müde. / Ich bin wach. / Ich bin beschäftigt. 状态形容词放在 sein 后面，不变格。', de: 'Nach der Arbeit bin ich oft müde.', deZh: '下班后我常常很累。' }
    ],
    words: [
      C.a('müde|累的|Ich bin sehr müde.|我很累。', { level: 'A1', topic: 'gefuehle', emoji: '😴', id: 'a.muede' }),
      C.a('wach|清醒的|Ich bin noch wach.|我还醒着。', { level: 'A1', topic: 'gefuehle', emoji: '👀' }),
      C.a('beschäftigt|忙的|Ich bin heute beschäftigt.|我今天很忙。', { level: 'A1', topic: 'arbeit', emoji: '💼' }),
      C.a('fertig|完成的；累坏了|Ich bin fertig.|我累坏了。', { level: 'A1', topic: 'alltag', emoji: '🏁' }),
      C.v('brauchen|braucht|hat gebraucht|需要|Ich brauche eine Pause.|我需要休息。', { level: 'A1', topic: 'allgemein' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我累坏了”最口语的是：', sentenceDe: '', options: ['Ich bin fertig.', 'Ich habe fertig.', 'Ich bin müde sein.'], answer: 'Ich bin fertig.', explain: 'fertig 在口语中也可表示“精疲力尽”。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich ___ eine Pause.', options: ['brauche', 'brauchst', 'brauchen'], answer: 'brauche', explain: 'ich 的变位是 brauche。' }
    ]
  });

  C.lesson({
    id: 'A1-U04-10', unit: 'A1-U04', level: 'A1', index: 10, minutes: 10,
    title: '综合：安排一天', titleDe: 'Herausforderung: Den Tag planen',
    objectives: ['用完整句子安排一天', '协商时间并处理冲突', '写一条日程消息'],
    teach: [
      { h: '日程表达框架', p: 'Um ... stehe ich auf. Danach ... Von ... bis ... Am Abend ... 协商时用 Passt es dir ...? 冲突时说明原因并给替代时间。', de: 'Um sieben stehe ich auf. Von neun bis fünf arbeite ich. Am Abend habe ich Zeit.', deZh: '我七点起床。九点到五点工作。晚上我有时间。' }
    ],
    words: [
      C.n('die Verabredung|die Verabredungen|约会；约定|Ich habe eine Verabredung.|我有一个约会。', { level: 'A1', topic: 'kommunikation', emoji: '🤝' }),
      C.w({ id: 'adv.leider', de: 'leider', pos: 'adv', zh: '很遗憾', ex: 'Leider habe ich keine Zeit.', exZh: '很遗憾我没有时间。', level: 'A1', topic: 'allgemein', emoji: '😔' }),
      C.v('treffen|trifft|hat getroffen|见面|Wir treffen uns um sechs.|我们六点见面。', { level: 'A1', topic: 'kommunikation' }),
      C.p('Passt dir das?|这对你合适吗？|Passt dir das am Samstag?|周六对你合适吗？', { level: 'A1', topic: 'kommunikation' }),
      C.p('Bis später|待会儿见|Bis später, Bao!|待会儿见，宝！', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'translate', prompt: '翻译成德语：我星期一九点到五点工作。', accepted: ['Am Montag arbeite ich von neun bis fünf.', 'Ich arbeite am Montag von neun bis fünf.'], explain: '时间状语可放句首或句末，动词始终第二位。' },
      { type: 'order', prompt: '排列成通顺的约定句。', words: ['Hast', 'du', 'am', 'Samstag', 'Zeit', '?'], answer: 'Hast du am Samstag Zeit?', explain: '一般疑问句动词开头，am Samstag 是时间状语。' },
      { type: 'speak', prompt: '用德语说出你明天的一天（3 句）。', de: 'Morgen stehe ich um sieben auf. Dann frühstücke ich. Am Abend lerne ich Deutsch.', zh: '明天我七点起床。然后吃早餐。晚上学德语。', tips: '注意可分动词前缀在句末。' }
    ]
  });
})();
