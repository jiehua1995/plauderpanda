/* 语法工坊：中文讲解 + 德语句型 + 对应课程 */
(function () {
  var C = window.PP_CONTENT;

  C.grammar({ id: 'g.artikel', level: 'A1', title: '名词与冠词：der / die / das', lessons: ['A1-U02-01'], body: [
    { p: '德语名词都有语法性别，冠词随性别变化。语法性别与中文思维无关，必须和名词一起记。不定冠词是 ein（阳/中）和 eine（阴）。' },
    { de: 'der Tisch · die Lampe · das Fenster', zh: '桌子 · 灯 · 窗户' },
    { p: '复数冠词统一为 die。记忆时建议连复数一起背：der Tisch, die Tische。', tip: '不要用颜色或“常识”猜性别。词典和词卡上的冠词才是依据。' }
  ] });

  C.grammar({ id: 'g.plural', level: 'A1', title: '名词复数', lessons: ['A1-U02-05'], body: [
    { p: '复数冠词永远是 die。常见词尾：-e、-er、-n/-en、-s；有些名词变音（a→ä, o→ö, u→ü），少数单复数同形。' },
    { table: { head: ['单数', '复数', '类型'], rows: [['der Tisch', 'die Tische', '-e'], ['das Kind', 'die Kinder', '-er'], ['die Lampe', 'die Lampen', '-n'], ['das Sofa', 'die Sofas', '-s'], ['der Apfel', 'die Äpfel', '变音'], ['das Brötchen', 'die Brötchen', '同形']] } }
  ] });

  C.grammar({ id: 'g.pronomen', level: 'A1', title: '人称代词', lessons: ['A1-U02-08'], body: [
    { p: '主格人称代词用于句子主语。du 是非正式“你”，Sie 是正式“您”，两者动词变位不同。' },
    { table: { head: ['人称', '代词', 'sein'], rows: [['第一人称单数', 'ich', 'bin'], ['第二人称单数（非正式）', 'du', 'bist'], ['第三人称单数', 'er / sie / es', 'ist'], ['第一人称复数', 'wir', 'sind'], ['第二人称复数', 'ihr', 'seid'], ['第三人称/敬称复数', 'sie / Sie', 'sind']] } }
  ] });

  C.grammar({ id: 'g.sein-haben', level: 'A1', title: 'sein 与 haben', lessons: ['A1-U02-08'], body: [
    { p: 'sein（是）和 haben（有）是德语最高频的两个动词，变位不规则，必须背熟。' },
    { table: { head: ['', 'sein', 'haben'], rows: [['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er/sie/es', 'ist', 'hat'], ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie/Sie', 'sind', 'haben']] } },
    { de: 'Ich bin Student. Ich habe ein Zimmer.', zh: '我是学生。我有一个房间。' }
  ] });

  C.grammar({ id: 'g.praesens', level: 'A1', title: '现在时变位', lessons: ['A1-U01-04'], body: [
    { p: '规则动词去掉词尾 -en，再加人称词尾：-e, -st, -t, -en, -t, -en。词干以 -t/-d 结尾时常加 e（arbeitest）。部分强变化动词在 du/er 时变音或换音。' },
    { table: { head: ['', 'wohnen', 'arbeiten', 'sprechen'], rows: [['ich', 'wohne', 'arbeite', 'spreche'], ['du', 'wohnst', 'arbeitest', 'sprichst'], ['er/sie/es', 'wohnt', 'arbeitet', 'spricht'], ['wir', 'wohnen', 'arbeiten', 'sprechen']] } }
  ] });

  C.grammar({ id: 'g.v2', level: 'A1', title: '陈述句语序：动词第二位', lessons: ['A1-U04-08'], body: [
    { p: '德语陈述句中，变位动词固定在第二个句法成分的位置。第一个位置可以是主语、时间、地点等。若时间状语提前，主语就移到动词后面。' },
    { de: 'Ich arbeite heute. → Heute arbeite ich.', zh: '我今天工作。→ 今天我工作。' },
    { p: '注意：“第二位”指第二个成分，不是第二个单词。Am Montag 是一个成分。', tip: '常见错误：Heute ich arbeite. 动词必须在 ich 之前。' }
  ] });

  C.grammar({ id: 'g.frage', level: 'A1', title: '疑问句', lessons: ['A1-U01-02', 'A1-U04-07'], body: [
    { p: '一般疑问句（是/否问句）把变位动词放句首：Sprichst du Deutsch? 特殊疑问句以 W-词开头，动词紧随其后：Wo wohnst du?' },
    { de: 'Kommst du morgen? / Wann kommst du?', zh: '你明天来吗？/ 你什么时候来？' }
  ] });

  C.grammar({ id: 'g.negation', level: 'A1', title: '否定：nicht 与 kein', lessons: ['A1-U02-09'], body: [
    { p: '否定带不定冠词或零冠词的名词用 kein：Ich habe kein Geld. / Das ist keine Lampe. 否定动词、形容词、专有名词或整句用 nicht：Ich verstehe das nicht. / Ich bin nicht müde.' },
    { p: 'kein 有格变化：keinen Stuhl（阳性第四格）、keine Zeit（阴性）、kein Brot（中性）。' }
  ] });

  C.grammar({ id: 'g.akkusativ', level: 'A1', title: '第四格 Akkusativ', lessons: ['A1-U03-08'], body: [
    { p: '第四格主要用于许多动词的直接宾语。阳性冠词变化最明显：der → den，ein → einen，mein → meinen；die、das、复数不变。' },
    { table: { head: ['', '阳性', '阴性', '中性', '复数'], rows: [['定冠词', 'den', 'die', 'das', 'die'], ['不定冠词', 'einen', 'eine', 'ein', '—'], ['物主词', 'meinen', 'meine', 'mein', 'meine']] } },
    { de: 'Ich möchte einen Kaffee und ein Brötchen.', zh: '我想要一杯咖啡和一个小面包。' },
    { p: '不是所有第四格都能“看出”变化，例如 eine Cola 与主格同形。不要把 zwei Brötchen 当成冠词变格的证据。' }
  ] });

  C.grammar({ id: 'g.dativ', level: 'A1', title: '第三格 Dativ', lessons: ['A1-U07-06'], body: [
    { p: '第三格出现在某些动词后（helfen, danken, gefallen, gehören）、某些介词后（mit, nach, aus, zu, bei, seit, von）以及表示接受者时。' },
    { table: { head: ['', '阳性', '阴性', '中性', '复数'], rows: [['定冠词', 'dem', 'der', 'dem', 'den (+n)'], ['不定冠词', 'einem', 'einer', 'einem', '—'], ['人称代词', 'mir / dir / ihm', 'mir / dir / ihr', 'mir / dir / ihm', 'uns / euch / ihnen']] } },
    { p: '不要把第三格简单等同于“给谁”。格由动词和介词支配，也会出现在固定表达中。' }
  ] });

  C.grammar({ id: 'g.possessiv', level: 'A1', title: '物主词', lessons: ['A1-U02-07'], body: [
    { p: '物主词的词尾跟着后面的名词变化，而不是跟着拥有者。mein Tisch, meine Lampe, mein Buch, meine Bücher。' },
    { table: { head: ['', '阳性', '阴性', '中性', '复数'], rows: [['我的', 'mein', 'meine', 'mein', 'meine'], ['你的', 'dein', 'deine', 'dein', 'deine'], ['他的', 'sein', 'seine', 'sein', 'seine'], ['她的', 'ihr', 'ihre', 'ihr', 'ihre']] } }
  ] });

  C.grammar({ id: 'g.modal', level: 'A1', title: '情态动词', lessons: ['A1-U05-06'], body: [
    { p: '情态动词（können, müssen, dürfen, wollen, möchten）在句中占第二位并按人称变位，实义动词用原形放句末。' },
    { de: 'Ich muss heute umsteigen. / Hier darf man nicht rauchen.', zh: '我今天必须换乘。/ 这里禁止吸烟。' },
    { table: { head: ['', 'können', 'müssen', 'dürfen', 'wollen'], rows: [['ich', 'kann', 'muss', 'darf', 'will'], ['du', 'kannst', 'musst', 'darfst', 'willst'], ['er/sie/es', 'kann', 'muss', 'darf', 'will']] } }
  ] });

  C.grammar({ id: 'g.trennbar', level: 'A1', title: '可分动词', lessons: ['A1-U04-05'], body: [
    { p: 'aufstehen, einkaufen, anrufen, fernsehen 等动词由前缀 + 动词构成。主句中前缀放句末：Ich stehe um sechs auf. 在情态动词或 zu 不定式后保持完整：Ich muss früh aufstehen.' },
    { de: 'Ich rufe dich morgen an.', zh: '我明天给你打电话。' }
  ] });

  C.grammar({ id: 'g.perfekt', level: 'A1', title: '完成时 Perfekt', lessons: ['A1-U09-07'], body: [
    { p: '完成时 = haben/sein 的现在时 + 过去分词（句末）。多数动词用 haben；表示移动、状态变化的动词常用 sein。' },
    { table: { head: ['原形', '过去分词', '助动词'], rows: [['machen', 'gemacht', 'haben'], ['essen', 'gegessen', 'haben'], ['trinken', 'getrunken', 'haben'], ['fahren', 'gefahren', 'sein'], ['gehen', 'gegangen', 'sein'], ['ankommen', 'angekommen', 'sein']] } },
    { de: 'Ich habe gegessen. Ich bin nach Berlin gefahren.', zh: '我吃过了。我去了柏林。' }
  ] });

  C.grammar({ id: 'g.zeit', level: 'A1', title: '时间介词', lessons: ['A1-U04-08'], body: [
    { p: 'um + 钟点，am + 星期/日期，im + 月份/季节，von ... bis 表示时间段。' },
    { de: 'um acht · am Montag · im Mai · von neun bis fünf', zh: '八点 · 周一 · 五月 · 九点到五点' }
  ] });

  C.grammar({ id: 'g.ort', level: 'A1', title: '地点与方向介词', lessons: ['A1-U07-05'], body: [
    { p: '位置（Wo?）用第三格：auf dem Tisch, in der Küche, neben dem Bett。方向（Wohin?）用第四格：auf den Tisch, in die Küche, neben das Bett。' },
    { de: 'Das Buch liegt auf dem Tisch. Ich lege das Buch auf den Tisch.', zh: '书在桌上。我把书放到桌上。' },
    { p: 'stehen/liegen 描述位置，stellen/legen 描述放置动作。' }
  ] });

  C.grammar({ id: 'g.komparativ', level: 'A1', title: '比较级', lessons: ['A1-U06-06'], body: [
    { p: '比较级加 -er，常伴变音；比较对象用 als。最高级用 am ...-sten。' },
    { de: 'billig → billiger → am billigsten / teuer → teurer → am teuersten', zh: '便宜 → 更便宜 → 最便宜' },
    { de: 'Der Tee ist billiger als der Kaffee.', zh: '茶比咖啡便宜。' }
  ] });

  C.grammar({ id: 'g.weil', level: 'A2', title: '原因与从句：weil / dass / wenn', lessons: ['A1-U08-09'], body: [
    { p: 'weil 引导原因从句，dass 引导宾语/主语从句，wenn 引导条件或时间从句。从句中变位动词放句末。' },
    { de: 'Ich muss absagen, weil ich krank bin.', zh: '我必须取消，因为我病了。' },
    { p: '主句 + 从句时，主句动词仍在第二位；从句整体算一个成分。', level: 'A2' }
  ] });

  C.grammar({ id: 'g.laute', level: 'L0', title: '发音规则速查', lessons: ['L0.03', 'L0.11', 'L0.12'], body: [
    { p: '长短音：双写元音或元音后加 h 常读长音；元音后双写辅音常读短音。' },
    { p: 'ch：i/e/ä/ö/ü/ei/eu 之后读 [ç]（ich-Laut）；a/o/u/au 之后读 [x]（ach-Laut）。' },
    { p: 'sp/st 在词首读 [ʃp]/[ʃt]；词中、词尾仍读 [sp]/[st]。' },
    { p: '词尾 b/d/g 清化，但拼写不变。ß 永远读清音 [s]，用于长元音或双元音后。' },
    { p: 'r 有两种标准实现：小舌擦音与舌尖颤音；词尾 -er 弱化为 [ɐ]。', tip: '不要用汉字谐音代替德语发音。' }
  ] });

  C.grammar({ id: 'g.du-sie', level: 'A1', title: 'Du 与 Sie：语用规则', lessons: ['A1-U01-09'], body: [
    { p: '对陌生人、官方人员、年长者、上级默认用 Sie。对朋友、同学、孩子用 du。职场中同事间常用 du，但初次见面用 Sie 更稳妥。' },
    { de: 'Können Sie mir helfen? / Kannst du mir helfen?', zh: '您能帮我吗？/ 你能帮我吗？' },
    { p: '正式称呼用 Frau/Herr + 姓，不用名。' }
  ] });

  C.grammar({ id: 'g.modalpartikel', level: 'A2', title: '语气词：doch, mal, eigentlich', lessons: [], body: [
    { p: 'doch、mal、eigentlich 等语气词能软化或微调语气，没有一一对应的中文词。Kommst du mal vorbei?（有空过来一下？）Das ist doch gut.（这挺好啊。）' },
    { p: '先学会听懂，再模仿使用；不要逐字翻译。', level: 'A2' }
  ] });

  C.grammar({ id: 'g.starke-verben', level: 'A1', title: '强变化动词与变音', lessons: ['A1-U01-04', 'A1-U03-04'], body: [
    { p: '部分动词在 du 和 er/sie/es 时词干元音变化：a→ä（fahren → du fährst, er fährt；schlafen → er schläft）、e→i/ie（sprechen → er spricht；essen → er isst；lesen → er liest；sehen → er sieht）。wir 和 sie/Sie 保持不变。' },
    { table: { head: ['', 'fahren', 'sprechen', 'essen', 'lesen'], rows: [['ich', 'fahre', 'spreche', 'esse', 'lese'], ['du', 'fährst', 'sprichst', 'isst', 'liest'], ['er/sie/es', 'fährt', 'spricht', 'isst', 'liest'], ['wir', 'fahren', 'sprechen', 'essen', 'lesen']] } },
    { de: 'Er fährt mit dem Zug. Sie spricht gut Englisch.', zh: '他坐火车。她英语说得很好。' }
  ] });

  C.grammar({ id: 'g.verben-dativ', level: 'A1', title: '带第三格和第四格的动词', lessons: ['A1-U07-06'], body: [
    { p: '有些动词同时带一个“人”（第三格）和一个“物”（第四格）：geben（给）、bringen（带来）、zeigen（展示）、schenken（赠送）、erklären（解释）、schicken（寄送）。人用第三格，物用第四格。' },
    { de: 'Der Vater gibt dem Kind ein Buch. Ich zeige Ihnen den Weg.', zh: '爸爸给孩子一本书。我给您指路。' },
    { p: '如果“物”改用代词，语序可变为：Ich gebe es dem Kind. 代词 es 通常紧跟在动词后。', tip: '先记“人第三格、物第四格”的典型模式，再注意代词位置。' }
  ] });

  C.grammar({ id: 'g.adjektiv', level: 'A2', title: '形容词作定语与变格入门', lessons: ['A1-U02-04'], body: [
    { p: '形容词放在表语位置不变格：Die Lampe ist neu. 放在名词前作定语时要加词尾，词尾取决于冠词类型、格和名词性别。' },
    { table: { head: ['', '阳性', '阴性', '中性', '复数'], rows: [['定冠词后', 'der neue Tisch', 'die neue Lampe', 'das neue Buch', 'die neuen Bücher'], ['不定冠词后', 'ein neuer Tisch', 'eine neue Lampe', 'ein neues Buch', 'keine neuen Bücher'], ['无冠词', 'neuer Tisch', 'neue Lampe', 'neues Buch', 'neue Bücher']] } },
    { p: '颜色、大小、新旧等高频形容词优先练熟：groß, klein, neu, alt, gut, schön, teuer, billig。', level: 'A2' }
  ] });

  C.grammar({ id: 'g.reflexiv', level: 'A2', title: '反身动词', lessons: [], body: [
    { p: '反身动词需要反身代词，通常与主语一致：sich freuen（高兴）、sich treffen（见面）、sich setzen（坐下）、sich anmelden（登记）、sich interessieren für（对……感兴趣）。' },
    { table: { head: ['', '反身代词'], rows: [['ich', 'mich'], ['du', 'dich'], ['er/sie/es', 'sich'], ['wir', 'uns'], ['ihr', 'euch'], ['sie/Sie', 'sich']] } },
    { de: 'Ich freue mich auf das Wochenende. Wir treffen uns um sechs.', zh: '我期待周末。我们六点见面。' },
    { p: '有些动词既可反身也可不反身，意思不同：Ich wasche mich.（我洗澡）— Ich wasche die Wäsche.（我洗衣服）。', level: 'A2' }
  ] });

  C.grammar({ id: 'g.praepositionen-verben', level: 'A2', title: '介词支配动词', lessons: [], body: [
    { p: '许多动词与固定介词搭配，介词又决定后面的格。要整块背：warten auf + 第四格（等待）、sich freuen auf + 第四格（期待）、denken an + 第四格（想起）、sprechen mit + 第三格（与……交谈）、helfen bei + 第三格（帮忙做……）。' },
    { de: 'Ich warte auf den Bus. Ich spreche mit meinem Lehrer.', zh: '我在等公交。我和老师交谈。' },
    { p: '介词宾语若是人，常可用代词：Ich warte auf ihn. / Ich denke an dich.', level: 'A2', tip: '不要按汉语直译猜介词；遇到新动词时把“动词 + 介词 + 格”一起记。' }
  ] });

  C.grammar({ id: 'g.modal-praeteritum', level: 'A2', title: '情态动词过去时', lessons: [], body: [
    { p: '情态动词的过去时（Präteritum）在口语和书面语中都很常用，尤其是 haben/sein/情态动词：können → konnte, müssen → musste, dürfen → durfte, wollen → wollte, mögen → mochte, sollen → sollte。' },
    { table: { head: ['', 'können', 'müssen', 'wollen'], rows: [['ich', 'konnte', 'musste', 'wollte'], ['du', 'konntest', 'musstest', 'wolltest'], ['er/sie/es', 'konnte', 'musste', 'wollte'], ['wir', 'konnten', 'mussten', 'wollten']] } },
    { de: 'Gestern konnte ich nicht kommen. Wir mussten lange warten.', zh: '昨天我来不了。我们不得不等了很久。' },
    { p: '过去时的实义动词仍放句末原形：Ich konnte nicht schlafen.', level: 'A2' }
  ] });

  C.grammar({ id: 'g.passiv', level: 'B1', title: '被动语态入门（Prozesspassiv）', lessons: [], body: [
    { p: '过程被动 = werden 的现在时/过去时 + 过去分词（句末），强调动作本身或过程。执行者用 von + 第三格，手段用 mit + 第三格。' },
    { de: 'Das Haus wird gebaut. Die Rechnung wurde bezahlt.', zh: '房子正在建造。账单已支付。' },
    { p: '不及物动词也可构成无人称被动：Hier wird nicht geraucht.（这里禁止吸烟。）', level: 'B1', tip: 'A1–A2 阶段先能看懂即可，B1 再系统练习。' }
  ] });

  C.grammar({ id: 'g.konjunktiv2', level: 'B1', title: '虚拟式 II：礼貌请求与假设', lessons: [], body: [
    { p: '虚拟式 II 常用于礼貌请求和假设。常见形式：Könnten Sie mir helfen?（您能帮我吗？）Ich hätte gerne ...（我想要……）Wäre es möglich, ...?（是否可能……？）Wenn ich Zeit hätte, würde ich mitkommen.（如果我有时间，我会一起来。）' },
    { table: { head: ['', 'haben', 'sein', 'werden', 'können'], rows: [['ich', 'hätte', 'wäre', 'würde', 'könnte'], ['du', 'hättest', 'wärst', 'würdest', 'könntest'], ['er/sie/es', 'hätte', 'wäre', 'würde', 'könnte']] } },
    { p: '礼貌程度：Können Sie ...? < Könnten Sie ...? 在正式邮件中 Ich würde mich freuen ... 比 Ich freue mich ... 更委婉。', level: 'B1' }
  ] });

  /* ---------- A1 补充条目（1.0.6） ---------- */
  C.grammar({ id: 'g.imperativ', level: 'A1', title: '命令式：请求与指示', lessons: [], body: [
    { p: '日常请求、点餐、问路常用命令式。对 du 去掉词干 -st（部分强变化动词换音消失）：Mach das Fenster zu! / Sprich langsamer!；对 ihr 用动词原形：Macht das Buch auf!；对 Sie 用 “动词原形 + Sie”：Öffnen Sie bitte das Fenster.' },
    { table: { head: ['形式', 'wohnen', 'sprechen', 'sein'], rows: [['du', 'wohn!', 'sprich!', 'sei!'], ['ihr', 'wohnt!', 'sprecht!', 'seid!'], ['Sie', 'wohnen Sie!', 'sprechen Sie!', 'seien Sie!']] } },
    { de: 'Entschuldigen Sie, können Sie mir helfen? — Können Sie das bitte wiederholen?', zh: '对不起，您能帮我吗？——您能再说一遍吗？' },
    { p: '命令式的礼貌程度：加 bitte 会自然很多。Bitte warten Sie einen Moment. 比单纯 Warten Sie! 更柔和。', tip: '对陌生人或长辈优先用 Sie 形式；对朋友、孩子用 du 形式。' }
  ] });

  C.grammar({ id: 'g.futur', level: 'A1', title: '将来时：werden + 动词原形', lessons: [], body: [
    { p: '德语口语中常用现在时 + 时间副词表达将来：Morgen fahre ich nach Berlin. 需要强调计划、预测或承诺时，用 werden（变位）+ 动词原形（句末）：Ich werde morgen nach Berlin fahren.' },
    { table: { head: ['', 'werden'], rows: [['ich', 'werde'], ['du', 'wirst'], ['er/sie/es', 'wird'], ['wir', 'werden'], ['ihr', 'werdet'], ['sie/Sie', 'werden']] } },
    { de: 'Am Samstag werden wir unsere Freunde besuchen.', zh: '周六我们会去拜访朋友。' },
    { p: 'werden 也可以表示“变成”：Es wird kalt.（天气变冷了。）注意区分表将来的 werden + 原形 与表变化的 werden + 形容词。', level: 'A1' }
  ] });

  C.grammar({ id: 'g.praeteritum', level: 'A1', title: '过去时：war / hatte / konnte', lessons: [], body: [
    { p: '口语叙述过去多用完成时（Perfekt），但 sein、haben 和情态动词常直接用过去时（Präteritum）：war（是）、hatte（有）、konnte（能）、musste（必须）、wollte（想）。' },
    { table: { head: ['', 'sein', 'haben', 'können'], rows: [['ich', 'war', 'hatte', 'konnte'], ['du', 'warst', 'hattest', 'konntest'], ['er/sie/es', 'war', 'hatte', 'konnte'], ['wir', 'waren', 'hatten', 'konnten'], ['sie/Sie', 'waren', 'hatten', 'konnten']] } },
    { de: 'Gestern war ich krank. Ich hatte keine Zeit. Ich konnte nicht kommen.', zh: '昨天我病了。我没有时间。我来不了。' },
    { p: '注意：表示“是/有”的过去时通常不用 habe gehabt / bin gewesen 来讲故事，而用 hatte / war。', level: 'A1' }
  ] });

  C.grammar({ id: 'g.perfekt-hilfsverben', level: 'A1', title: '完成时：haben 还是 sein？', lessons: [], body: [
    { p: '完成时 = haben/sein（第二位，已变位）+ 过去分词（句末）。大多数动词用 haben；表示位置移动或状态变化的动词（gehen, fahren, kommen, aufstehen, einziehen, einschlafen）以及 sein、bleiben、passieren 用 sein。' },
    { table: { head: ['助动词', '常见动词', '例句'], rows: [['haben', 'essen, machen, trinken, kaufen', 'Ich habe einen Kaffee getrunken.'], ['sein', 'gehen, fahren, kommen, bleiben, passieren', 'Ich bin nach Hause gefahren.']] } },
    { p: '可分动词的过去分词把 ge- 放在前缀与原词干之间：auf + ge + standen → aufgestanden；不可分动词（be-, emp-, ent-, er-, ver-, zer-）不加 ge-：verstehen → verstanden。' },
    { de: 'Ich bin um sieben aufgestanden und habe gefrühstückt.', zh: '我七点起床，然后吃了早饭。', tip: '判断助动词时想：动词是否发生了“位置移动”或“状态改变”？' }
  ] });

  C.grammar({ id: 'g.personalpronomen', level: 'A1', title: '人称代词：第三格与第四格', lessons: [], body: [
    { p: '代词也会随格变化。第四格（直接宾语）常见：mich, dich, ihn, sie, es, uns, euch, sie/Sie；第三格（间接宾语）常见：mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen。' },
    { table: { head: ['人称', '主格', '第三格 Dativ', '第四格 Akkusativ'], rows: [['ich', 'ich', 'mir', 'mich'], ['du', 'du', 'dir', 'dich'], ['er', 'er', 'ihm', 'ihn'], ['sie', 'sie', 'ihr', 'sie'], ['wir', 'wir', 'uns', 'uns'], ['sie/Sie', 'sie/Sie', 'ihnen/Ihnen', 'sie/Sie']] } },
    { de: 'Kannst du mir bitte helfen? Ich rufe dich später an.', zh: '你能帮我一下吗？我晚点给你打电话。' },
    { p: 'helfen、danken、gefallen 等动词要求第三格：Das gefällt mir.（我喜欢这个。）', level: 'A1' }
  ] });

  C.grammar({ id: 'g.adverbien-zeit', level: 'A1', title: '时间副词与频率', lessons: [], body: [
    { p: '频率副词按程度排列：immer（总是）> oft（经常）> manchmal（有时）> selten（很少）> nie（从不）。时间副词：heute（今天）、gestern（昨天）、morgen（明天）、jetzt（现在）、bald（很快）。' },
    { de: 'Ich trinke immer Wasser. Manchmal koche ich zu Hause. Gestern war ich sehr müde.', zh: '我总是喝水。我有时在家做饭。昨天我非常累。' },
    { p: '时间副词放在句首时占第一位，动词仍在第二位：Heute lerne ich Deutsch. / 时间副词也可放在动词后：Ich lerne heute Deutsch.', tip: '多用时间词让句子更具体，比堆砌复杂语法更重要。' }
  ] });

  C.grammar({ id: 'g.konjunktionen', level: 'A1', title: '并列连词：und / aber / oder / denn', lessons: [], body: [
    { p: 'und（和）、aber（但是）、oder（或者）、denn（因为）连接两个主句，不改变后面句子的语序：前半句 + 逗号 + 连词 + 主语 + 变位动词……' },
    { table: { head: ['连词', '意思', '例句'], rows: [['und', '和；而且', 'Ich wohne in Berlin und ich lerne Deutsch.'], ['aber', '但是', 'Das Zimmer ist klein, aber es ist schön.'], ['oder', '或者', 'Möchtest du Tee oder trinkst du Kaffee?'], ['denn', '因为', 'Ich bleibe zu Hause, denn ich bin krank.']] } },
    { de: 'Ich wohne in Berlin, aber ich arbeite in Potsdam. Ich bleibe heute zu Hause, denn ich bin müde.', zh: '我住在柏林，但在波茨坦工作。我今天待在家里，因为我累了。' },
    { p: '注意区分 weil（从句，动词放句末）与 denn（并列连词，动词仍在第二位）：Ich bleibe zu Hause, weil ich krank bin. = Ich bleibe zu Hause, denn ich bin krank.', tip: '说理由时两种都对：denn + 正常语序；weil + 动词句末。' }
  ] });

  C.grammar({ id: 'g.ordinalzahlen', level: 'A1', title: '序数词与日期表达', lessons: [], body: [
    { p: '序数词用于日期、楼层、顺序：der erste（第一）、zweite、dritte、vierte、fünfte、sechste、siebte、achte、neunte、zehnte。1–19 多数加 -te，20 以上加 -ste：zwanzigste。' },
    { de: 'Am ersten Mai ist Tag der Arbeit. Ich wohne im dritten Stock.', zh: '五月一日是劳动节。我住在三楼（德国的 dritter Stock 相当于实际第四层）。' },
    { p: '书面日期：am 1. Mai 读作 am ersten Mai；问生日：Wann hast du Geburtstag? — Am zwölften Mai.', tip: '日期介词用 am：am Montag, am 3. Mai；年份用 im：im Jahr 2026。' }
  ] });
})();
