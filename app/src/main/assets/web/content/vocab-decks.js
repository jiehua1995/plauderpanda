/* 独立背词模式 · 主题词库（A1 拓展，约 260 个新词义）
 * 词库不属于主线课程，可在“词汇专项”中按主题自由学习，进度与复习同样进入 FSRS。
 */
(function () {
  var C = window.PP_CONTENT;

  function D(o) { return C.deck(o); }

  /* ---------- 1 时间、季节与日常 ---------- */
  D({
    id: 'DECK.zeit', title: '时间、季节与日常', titleDe: 'Zeit und Jahreszeiten', topic: 'zeit', level: 'A1', emoji: '🗓️',
    desc: '从早晨到深夜、从春天到冬天，把一天和一年说清楚。',
    objectives: ['说出一天中的时段与三餐', '说出四季和法定假日', '用 Feierabend / Freizeit / Urlaub 聊工作与休息'],
    intro: [{ h: '时间表达的三个常用搭配', p: 'am Morgen / am Abend（在早上/晚上）、mittags（中午）、im Sommer（在夏天）。三餐名称：das Frühstück、das Mittagessen、das Abendessen。', de: 'Am Morgen trinke ich Kaffee. Im Winter ist es kalt.', deZh: '早上我喝咖啡。冬天很冷。' }],
    words: [
      C.n('der Morgen|die Morgen|早晨|Am Morgen trinke ich Kaffee.|早上我喝咖啡。', { level: 'A1', topic: 'zeit', emoji: '🌅' }),
      C.n('der Abend|die Abende|晚上|Am Abend sehe ich fern.|晚上我看电视。', { level: 'A1', topic: 'zeit', emoji: '🌆' }),
      C.n('der Mittag|die Mittage|中午|Zu Mittag esse ich Suppe.|中午我喝汤。', { level: 'A1', topic: 'zeit', emoji: '🌞' }),
      C.n('der Alltag|die Alltage|日常生活|Mein Alltag ist ruhig.|我的日常生活很平静。', { level: 'A1', topic: 'alltag', emoji: '🔁' }),
      C.n('der Kalender|die Kalender|日历|Der Kalender hängt an der Wand.|日历挂在墙上。', { level: 'A1', topic: 'zeit', emoji: '📅' }),
      C.n('der Anfang|die Anfänge|开始|Am Anfang ist Deutsch schwer.|刚开始德语很难。', { level: 'A1', topic: 'zeit', emoji: '🟢' }),
      C.n('das Ende|die Enden|结束|Am Ende der Stunde bin ich müde.|下课时我很累。', { level: 'A1', topic: 'zeit', emoji: '🔚' }),
      C.n('die Sekunde|die Sekunden|秒|Warte bitte eine Sekunde.|请等一下。', { level: 'A1', topic: 'zeit', emoji: '⏱️' }),
      C.n('der Moment|die Momente|片刻|Einen Moment, bitte.|请稍等。', { level: 'A1', topic: 'zeit', emoji: '⏸️' }),
      C.n('der Feierabend|die Feierabende|下班|Um fünf habe ich Feierabend.|五点我下班。', { level: 'A1', topic: 'arbeit', emoji: '🎉' }),
      C.n('die Freizeit|—|空闲时间|In meiner Freizeit lese ich.|空闲时间我读书。', { level: 'A1', topic: 'freizeit', emoji: '🚲' }),
      C.n('der Urlaub|die Urlaube|假期|Im August habe ich Urlaub.|八月我休假。', { level: 'A1', topic: 'reise', emoji: '🏖️' }),
      C.n('die Reise|die Reisen|旅行|Die Reise war schön.|这次旅行很美。', { level: 'A1', topic: 'reise', emoji: '🧳' }),
      C.n('das Mittagessen|die Mittagessen|午餐|Das Mittagessen ist fertig.|午餐做好了。', { level: 'A1', topic: 'essen', emoji: '🍽️' }),
      C.n('das Abendessen|die Abendessen|晚餐|Wir kochen das Abendessen zusammen.|我们一起做晚餐。', { level: 'A1', topic: 'essen', emoji: '🕯️' }),
      C.n('der Wecker|die Wecker|闹钟|Mein Wecker klingelt um sechs.|我的闹钟六点响。', { level: 'A1', topic: 'alltag', emoji: '⏰' }),
      C.n('der Feiertag|die Feiertage|法定假日|Am Feiertag sind die Läden zu.|假日商店关门。', { level: 'A1', topic: 'kultur', emoji: '🎊' }),
      C.n('die Jahreszeit|die Jahreszeiten|季节|Der Herbst ist meine liebste Jahreszeit.|秋天是我最喜欢的季节。', { level: 'A1', topic: 'natur', emoji: '🍂' }),
      C.n('der Frühling|die Frühlinge|春天|Im Frühling blühen die Blumen.|春天花开了。', { level: 'A1', topic: 'natur', emoji: '🌱' }),
      C.n('der Sommer|die Sommer|夏天|Der Sommer ist heiß.|夏天很热。', { level: 'A1', topic: 'natur', emoji: '🌻' }),
      C.n('der Herbst|die Herbste|秋天|Im Herbst regnet es oft.|秋天常下雨。', { level: 'A1', topic: 'natur', emoji: '🍁' }),
      C.n('der Winter|die Winter|冬天|Im Winter trinke ich Tee.|冬天我喝茶。', { level: 'A1', topic: 'natur', emoji: '❄️' })
    ]
  });

  /* ---------- 2 城市与公共服务 ---------- */
  D({
    id: 'DECK.stadt', title: '城市与公共服务', titleDe: 'Stadt und öffentliche Orte', topic: 'stadt', level: 'A1', emoji: '🏙️',
    desc: '市政厅、邮局、医院、图书馆——在城里办事时最常看到的地点名词。',
    objectives: ['说出城市里的公共建筑', '看懂地点招牌', '在问路时说出目标地点'],
    intro: [{ h: '地点名词的冠词要连同城市生活一起记', p: 'das Rathaus（市政厅）、das Krankenhaus（医院）、die Post（邮局）、die Bank（银行）。问去某地：Wie komme ich zum Rathaus? / zur Post?', de: 'Wo ist die Post? — Gleich um die Ecke.', deZh: '邮局在哪里？——就在拐角。' }],
    words: [
      C.n('das Rathaus|die Rathäuser|市政厅|Das Rathaus ist im Zentrum.|市政厅在市中心。', { level: 'A1', topic: 'stadt', emoji: '🏛️' }),
      C.n('das Amt|die Ämter|办事机构|Das Amt öffnet um acht.|办事机构八点开门。', { level: 'A1', topic: 'buero', emoji: '🏢' }),
      C.n('die Behörde|die Behörden|行政机关|Die Behörde schickt einen Brief.|行政机关寄来一封信。', { level: 'A1', topic: 'buero', emoji: '📮' }),
      C.n('das Bürgeramt|die Bürgerämter|市民服务中心|Im Bürgeramt kann man sich anmelden.|在市民服务中心可以登记。', { level: 'A1', topic: 'buero', emoji: '🪪' }),
      C.n('der Marktplatz|die Marktplätze|集市广场|Am Marktplatz ist ein Fest.|集市广场有庆典。', { level: 'A1', topic: 'stadt', emoji: '⛲' }),
      C.n('die Post|—|邮局|Die Post ist neben der Apotheke.|邮局在药店旁边。', { level: 'A1', topic: 'stadt', emoji: '📬' }),
      C.n('die Bank|die Banken|银行|Die Bank schließt um vier.|银行四点关门。', { level: 'A1', topic: 'stadt', emoji: '🏦' }),
      C.n('das Krankenhaus|die Krankenhäuser|医院|Das Krankenhaus ist groß.|这家医院很大。', { level: 'A1', topic: 'gesundheit', emoji: '🏥' }),
      C.n('die Bibliothek|die Bibliotheken|图书馆|In der Bibliothek ist es ruhig.|图书馆里很安静。', { level: 'A1', topic: 'lernen', emoji: '📚' }),
      C.n('das Theater|die Theater|剧院|Im Theater gibt es ein Stück.|剧院在上演一部戏。', { level: 'A1', topic: 'kultur', emoji: '🎭' }),
      C.n('das Schwimmbad|die Schwimmbäder|游泳馆|Das Schwimmbad ist am Montag zu.|游泳馆周一关门。', { level: 'A1', topic: 'freizeit', emoji: '🏊' }),
      C.n('das Fitnessstudio|die Fitnessstudios|健身房|Mein Fitnessstudio ist neu.|我的健身房是新的。', { level: 'A1', topic: 'freizeit', emoji: '💪' }),
      C.n('die Tankstelle|die Tankstellen|加油站|Die Tankstelle ist rund um die Uhr offen.|加油站二十四小时营业。', { level: 'A1', topic: 'verkehr', emoji: '⛽' }),
      C.n('die Metzgerei|die Metzgereien|肉店|Die Metzgerei ist am Samstag offen.|肉店周六开门。', { level: 'A1', topic: 'einkaufen', emoji: '🥩' }),
      C.n('der Kiosk|die Kioske|小卖亭|Am Kiosk gibt es Zeitungen.|小卖亭卖报纸。', { level: 'A1', topic: 'einkaufen', emoji: '🏪' }),
      C.n('der Flughafen|die Flughäfen|机场|Der Flughafen ist weit weg.|机场很远。', { level: 'A1', topic: 'verkehr', emoji: '✈️' }),
      C.n('der Platz|die Plätze|广场；座位|Ist dieser Platz frei?|这个座位空着吗？', { level: 'A1', topic: 'stadt', emoji: '🪑' }),
      C.n('das Gebäude|die Gebäude|建筑|Das Gebäude ist alt.|这栋建筑很旧。', { level: 'A1', topic: 'stadt', emoji: '🏬' }),
      C.n('die Brücke|die Brücken|桥|Die Brücke ist lang.|这座桥很长。', { level: 'A1', topic: 'stadt', emoji: '🌉' }),
      C.n('der Zoo|die Zoos|动物园|Der Zoo ist bei Kindern beliebt.|动物园很受孩子欢迎。', { level: 'A1', topic: 'freizeit', emoji: '🦁' }),
      C.n('das Restaurant|die Restaurants|餐馆|Das Restaurant ist heute voll.|餐馆今天客满。', { level: 'A1', topic: 'essen', emoji: '🍴' }),
      C.n('das Café|die Cafés|咖啡馆|Wir treffen uns im Café.|我们在咖啡馆见。', { level: 'A1', topic: 'essen', emoji: '☕' })
    ]
  });

  /* ---------- 3 购物与消费 ---------- */
  D({
    id: 'DECK.einkaufen', title: '购物与消费', titleDe: 'Einkaufen und Service', topic: 'einkaufen', level: 'A1', emoji: '🛍️',
    desc: '商店、折扣、退换货和客服——把购物时听到的高频词补齐。',
    objectives: ['听懂营业时间与折扣信息', '说出退换货与客服词汇', '表达对商品质量与品牌的看法'],
    intro: [{ h: '在店里最常听到的话', p: 'Die Öffnungszeiten（营业时间）、ein Sonderangebot（特价）、ein Rabatt（折扣）、der Umtausch（换货）。结账时：Möchten Sie eine Tüte? — Nein, danke, ich habe einen Beutel.', de: 'Heute gibt es 20 Prozent Rabatt auf alle Jacken.', deZh: '今天所有外套打八折。' }],
    words: [
      C.n('das Geschäft|die Geschäfte|商店|Das Geschäft ist heute geschlossen.|这家店今天关门。', { level: 'A1', topic: 'einkaufen', emoji: '🏬' }),
      C.n('der Laden|die Läden|小店|Der Laden an der Ecke verkauft Blumen.|街角的小店卖花。', { level: 'A1', topic: 'einkaufen', emoji: '🏪' }),
      C.n('das Einkaufszentrum|die Einkaufszentren|购物中心|Im Einkaufszentrum gibt es viele Läden.|购物中心里有很多店。', { level: 'A1', topic: 'einkaufen', emoji: '🛒' }),
      C.n('die Öffnungszeiten|die Öffnungszeiten|营业时间（复数）|Die Öffnungszeiten stehen an der Tür.|营业时间写在门上。', { level: 'A1', topic: 'einkaufen', emoji: '🕘' }),
      C.n('der Rabatt|die Rabatte|折扣|Studenten bekommen einen Rabatt.|学生有折扣。', { level: 'A1', topic: 'einkaufen', emoji: '💸' }),
      C.n('die Auswahl|die Auswahlen|选择；种类|Die Auswahl ist groß.|选择很多。', { level: 'A1', topic: 'einkaufen', emoji: '🎯' }),
      C.n('die Ware|die Waren|商品|Die Ware ist gut verpackt.|商品包装得很好。', { level: 'A1', topic: 'einkaufen', emoji: '📦' }),
      C.n('das Sonderangebot|die Sonderangebote|特价商品|Das Sonderangebot gilt nur heute.|这个特价只限今天。', { level: 'A1', topic: 'einkaufen', emoji: '🏷️' }),
      C.n('die Lieferung|die Lieferungen|配送|Die Lieferung dauert drei Tage.|配送需要三天。', { level: 'A1', topic: 'einkaufen', emoji: '🚚' }),
      C.n('der Umtausch|—|换货|Der Umtausch ist kostenlos.|换货免费。', { level: 'A1', topic: 'einkaufen', emoji: '🔄' }),
      C.n('die Rückgabe|die Rückgaben|退货|Die Rückgabe ist nur mit Kassenbon möglich.|退货需凭小票。', { level: 'A1', topic: 'einkaufen', emoji: '↩️' }),
      C.n('das Portemonnaie|die Portemonnaies|钱包|Mein Portemonnaie ist leer.|我的钱包空了。', { level: 'A1', topic: 'einkaufen', emoji: '👛' }),
      C.n('der Beutel|die Beutel|袋子|Ein Beutel kostet zwanzig Cent.|一个袋子二十欧分。', { level: 'A1', topic: 'einkaufen', emoji: '👝' }),
      C.n('die Marke|die Marken|品牌|Welche Marke magst du?|你喜欢哪个品牌？', { level: 'A1', topic: 'einkaufen', emoji: '🔖' }),
      C.n('die Qualität|die Qualitäten|质量|Die Qualität ist sehr gut.|质量非常好。', { level: 'A1', topic: 'einkaufen', emoji: '⭐' }),
      C.n('die Werbung|die Werbungen|广告|Die Werbung ist überall.|广告到处都是。', { level: 'A1', topic: 'einkaufen', emoji: '📺' }),
      C.n('der Service|die Services|服务|Der Service im Hotel war gut.|酒店的服务很好。', { level: 'A1', topic: 'einkaufen', emoji: '🛎️' }),
      C.n('das Schnäppchen|die Schnäppchen|便宜货|Das ist ein echtes Schnäppchen!|这真是个便宜货！', { level: 'A1', topic: 'einkaufen', emoji: '🎁' })
    ]
  });

  /* ---------- 4 饮食与餐桌 ---------- */
  D({
    id: 'DECK.essen', title: '饮食与餐桌', titleDe: 'Essen und gedeckter Tisch', topic: 'essen', level: 'A1', emoji: '🍽️',
    desc: '看菜单、点菜、评价味道、摆餐具——吃饭时最实用的一批词。',
    objectives: ['看懂菜单的分道结构', '说出餐桌上的餐具', '用形容词描述味道'],
    intro: [{ h: '在餐厅的两句话', p: 'Die Speisekarte, bitte.（请给菜单。）Das schmeckt lecker!（这真好吃！）schmecken 表示“尝起来……”。', de: 'Die Suppe schmeckt ein bisschen salzig.', deZh: '这汤尝起来有点咸。' }],
    words: [
      C.n('die Speisekarte|die Speisekarten|菜单|Die Speisekarte ist auf Deutsch.|菜单是德语的。', { level: 'A1', topic: 'essen', emoji: '📋' }),
      C.n('das Gericht|die Gerichte|菜肴|Dieses Gericht ist vegetarisch.|这道菜是素食的。', { level: 'A1', topic: 'essen', emoji: '🍲' }),
      C.n('die Vorspeise|die Vorspeisen|前菜|Als Vorspeise nehme ich Suppe.|前菜我要汤。', { level: 'A1', topic: 'essen', emoji: '🥗' }),
      C.n('das Hauptgericht|die Hauptgerichte|主菜|Das Hauptgericht kostet zwölf Euro.|主菜十二欧。', { level: 'A1', topic: 'essen', emoji: '🍖' }),
      C.n('die Nachspeise|die Nachspeisen|甜点|Möchten Sie eine Nachspeise?|您要甜点吗？', { level: 'A1', topic: 'essen', emoji: '🍰' }),
      C.n('das Trinkgeld|die Trinkgelder|小费|Das Trinkgeld ist freiwillig.|小费是自愿的。', { level: 'A1', topic: 'essen', emoji: '🪙' }),
      C.n('der Kellner|die Kellner|服务员（男）|Der Kellner bringt die Rechnung.|服务员拿来账单。', { level: 'A1', topic: 'essen', emoji: '🧑‍🍳' }),
      C.n('die Bedienung|die Bedienungen|服务；服务员|Die Bedienung war sehr freundlich.|服务非常友好。', { level: 'A1', topic: 'essen', emoji: '🙋' }),
      C.n('der Teller|die Teller|盘子|Der Teller ist warm.|盘子是热的。', { level: 'A1', topic: 'essen', emoji: '🍽️' }),
      C.n('die Gabel|die Gabeln|叉子|Ich brauche noch eine Gabel.|我还需要一把叉子。', { level: 'A1', topic: 'essen', emoji: '🍴' }),
      C.n('das Messer|die Messer|刀|Das Messer ist scharf.|刀很锋利。', { level: 'A1', topic: 'essen', emoji: '🔪' }),
      C.n('der Löffel|die Löffel|勺子|Mit dem Löffel essen wir Suppe.|我们用勺子喝汤。', { level: 'A1', topic: 'essen', emoji: '🥄' }),
      C.n('die Tasse|die Tassen|杯子（带柄）|Eine Tasse Tee, bitte.|请来一杯茶。', { level: 'A1', topic: 'essen', emoji: '☕' }),
      C.n('das Glas|die Gläser|玻璃杯|Ein Glas Wasser, bitte.|请来一杯水。', { level: 'A1', topic: 'essen', emoji: '🥛' }),
      C.n('die Mahlzeit|die Mahlzeiten|一餐|Guten Appetit bei der Mahlzeit!|祝用餐愉快！', { level: 'A1', topic: 'essen', emoji: '🍽️' }),
      C.n('der Hunger|—|饥饿|Ich habe großen Hunger.|我很饿。', { level: 'A1', topic: 'essen', emoji: '😋' }),
      C.n('der Durst|—|口渴|Hast du Durst?|你渴吗？', { level: 'A1', topic: 'essen', emoji: '🥤' }),
      C.a('lecker|好吃的|Der Kuchen ist lecker.|蛋糕很好吃。', { level: 'A1', topic: 'essen', emoji: '😋' }),
      C.a('süß|甜的|Die Schokolade ist süß.|巧克力很甜。', { level: 'A1', topic: 'essen', emoji: '🍬' }),
      C.a('salzig|咸的|Die Suppe ist zu salzig.|汤太咸了。', { level: 'A1', topic: 'essen', emoji: '🧂' }),
      C.a('scharf|辣的；锋利的|Das Essen ist mir zu scharf.|这菜对我来说太辣了。', { level: 'A1', topic: 'essen', emoji: '🌶️' }),
      C.a('frisch|新鲜的|Das Brot ist frisch.|面包很新鲜。', { level: 'A1', topic: 'essen', emoji: '🥬' }),
      C.a('vegetarisch|素食的|Gibt es ein vegetarisches Gericht?|有素食菜吗？', { level: 'A1', topic: 'essen', emoji: '🥦' }),
      C.v('schmecken|schmeckt|hat geschmeckt|尝起来；好吃|Wie schmeckt es dir?|你觉得味道怎么样？', { level: 'A1', topic: 'essen' }),
      C.n('die Schokolade|die Schokoladen|巧克力|Ich mag dunkle Schokolade.|我喜欢黑巧克力。', { level: 'A1', topic: 'essen', emoji: '🍫' })
    ]
  });

  /* ---------- 5 居家与家务 ---------- */
  D({
    id: 'DECK.wohnen', title: '居家与家务', titleDe: 'Wohnen und Haushalt', topic: 'wohnen', level: 'A1', emoji: '🏠',
    desc: '从地下室到阁楼、从冰箱到吸尘器，把公寓里里外外的词补全。',
    objectives: ['说出房间与住宅结构', '说出厨房与清洁用品', '在租房或报修时说清位置'],
    intro: [{ h: '公寓里的方位', p: 'der Keller（地下室）、die Treppe（楼梯）、der Aufzug（电梯）、der Flur（走廊）。报修时：Der Aufzug funktioniert nicht.', de: 'Der Briefkasten ist unten im Flur.', deZh: '信箱在楼下走廊里。' }],
    words: [
      C.n('das Dach|die Dächer|屋顶|Das Dach ist neu.|屋顶是新的。', { level: 'A1', topic: 'wohnen', emoji: '🏠' }),
      C.n('der Keller|die Keller|地下室|Die Fahrräder stehen im Keller.|自行车放在地下室。', { level: 'A1', topic: 'wohnen', emoji: '🪜' }),
      C.n('der Flur|die Flure|走廊|Der Flur ist hell.|走廊很亮。', { level: 'A1', topic: 'wohnen', emoji: '🚪' }),
      C.n('das Arbeitszimmer|die Arbeitszimmer|书房|Im Arbeitszimmer steht ein Schreibtisch.|书房里有一张书桌。', { level: 'A1', topic: 'wohnen', emoji: '💻' }),
      C.n('das Kinderzimmer|die Kinderzimmer|儿童房|Das Kinderzimmer ist bunt.|儿童房五颜六色。', { level: 'A1', topic: 'wohnen', emoji: '🧸' }),
      C.n('die Decke|die Decken|天花板；毯子|Die Decke ist weiß.|天花板是白色的。', { level: 'A1', topic: 'wohnen', emoji: '⬜' }),
      C.n('die Treppe|die Treppen|楼梯|Die Treppe ist steil.|楼梯很陡。', { level: 'A1', topic: 'wohnen', emoji: '🪜' }),
      C.n('der Aufzug|die Aufzüge|电梯|Der Aufzug ist kaputt.|电梯坏了。', { level: 'A1', topic: 'wohnen', emoji: '🛗' }),
      C.n('der Briefkasten|die Briefkästen|信箱|Der Brief ist im Briefkasten.|信在信箱里。', { level: 'A1', topic: 'wohnen', emoji: '📫' }),
      C.n('die Klingel|die Klingeln|门铃|Die Klingel ist defekt.|门铃坏了。', { level: 'A1', topic: 'wohnen', emoji: '🔔' }),
      C.n('der Müll|—|垃圾|Bitte bring den Müll raus.|请把垃圾拿出去。', { level: 'A1', topic: 'wohnen', emoji: '🗑️' }),
      C.n('die Mülltonne|die Mülltonnen|垃圾桶|Die Mülltonne steht draußen.|垃圾桶在外面。', { level: 'A1', topic: 'wohnen', emoji: '🛢️' }),
      C.n('die Wäsche|—|待洗衣物|Ich mache heute Wäsche.|我今天洗衣服。', { level: 'A1', topic: 'wohnen', emoji: '🧺' }),
      C.n('der Kühlschrank|die Kühlschränke|冰箱|Der Kühlschrank ist leer.|冰箱空了。', { level: 'A1', topic: 'wohnen', emoji: '🧊' }),
      C.n('der Herd|die Herde|灶台|Der Herd ist an.|灶台开着。', { level: 'A1', topic: 'wohnen', emoji: '🔥' }),
      C.n('der Ofen|die Öfen|烤箱；炉子|Der Kuchen ist im Ofen.|蛋糕在烤箱里。', { level: 'A1', topic: 'wohnen', emoji: '🥧' }),
      C.n('das Geschirr|—|餐具|Bitte spül das Geschirr.|请洗餐具。', { level: 'A1', topic: 'wohnen', emoji: '🍽️' }),
      C.n('der Staubsauger|die Staubsauger|吸尘器|Der Staubsauger ist laut.|吸尘器很吵。', { level: 'A1', topic: 'wohnen', emoji: '🧹' }),
      C.n('das Bügeleisen|die Bügeleisen|熨斗|Das Bügeleisen ist heiß.|熨斗很烫。', { level: 'A1', topic: 'wohnen', emoji: '👔' }),
      C.n('die Gardine|die Gardinen|窗帘|Die Gardine ist aus Baumwolle.|窗帘是棉的。', { level: 'A1', topic: 'wohnen', emoji: '🪟' }),
      C.n('die Matratze|die Matratzen|床垫|Die Matratze ist bequem.|床垫很舒服。', { level: 'A1', topic: 'wohnen', emoji: '🛏️' }),
      C.n('das Kissen|die Kissen|枕头|Das Kissen ist weich.|枕头很软。', { level: 'A1', topic: 'wohnen', emoji: '💤' })
    ]
  });

  /* ---------- 6 身体与健康 ---------- */
  D({
    id: 'DECK.koerper', title: '身体与健康', titleDe: 'Körper und Gesundheit', topic: 'gesundheit', level: 'A1', emoji: '🩺',
    desc: '从头到脚的身体部位，以及看病买药时会遇到的词。',
    objectives: ['说出主要身体部位', '说出常见疾病与医疗用品', '在诊所描述疼痛位置'],
    intro: [{ h: '哪里疼怎么说', p: '身体部位前用物主词或冠词：Mein Hals tut weh.（我喉咙疼。）Mir tut das Knie weh.（我膝盖疼。）复数用 tun：Mir tun die Füße weh.', de: 'Ich habe Halsschmerzen und mein Kopf tut weh.', deZh: '我喉咙疼，而且头疼。' }],
    words: [
      C.n('die Nase|die Nasen|鼻子|Meine Nase läuft.|我流鼻涕。', { level: 'A1', topic: 'koerper', emoji: '👃' }),
      C.n('der Mund|die Münder|嘴|Bitte öffnen Sie den Mund.|请张嘴。', { level: 'A1', topic: 'koerper', emoji: '👄' }),
      C.n('der Zahn|die Zähne|牙齿|Mein Zahn tut weh.|我牙疼。', { level: 'A1', topic: 'koerper', emoji: '🦷' }),
      C.n('der Hals|die Hälse|脖子；喉咙|Mir tut der Hals weh.|我喉咙疼。', { level: 'A1', topic: 'koerper', emoji: '🧣' }),
      C.n('die Hand|die Hände|手|Wasch dir bitte die Hände.|请洗手。', { level: 'A1', topic: 'koerper', emoji: '✋' }),
      C.n('der Finger|die Finger|手指|Der Finger ist rot.|手指红了。', { level: 'A1', topic: 'koerper', emoji: '👆' }),
      C.n('das Knie|die Knie|膝盖|Das Knie ist geschwollen.|膝盖肿了。', { level: 'A1', topic: 'koerper', emoji: '🦵' }),
      C.n('der Magen|die Mägen|胃|Mein Magen tut weh.|我胃疼。', { level: 'A1', topic: 'koerper', emoji: '😖' }),
      C.n('das Herz|die Herzen|心脏|Mein Herz klopft schnell.|我的心跳得很快。', { level: 'A1', topic: 'koerper', emoji: '❤️' }),
      C.n('die Haut|die Häute|皮肤|Die Haut ist trocken.|皮肤很干。', { level: 'A1', topic: 'koerper', emoji: '🧴' }),
      C.n('das Blut|—|血|Der Arzt nimmt Blut.|医生抽血。', { level: 'A1', topic: 'gesundheit', emoji: '🩸' }),
      C.n('der Körper|die Körper|身体|Der Körper braucht Wasser.|身体需要水。', { level: 'A1', topic: 'koerper', emoji: '🧍' }),
      C.n('die Gesundheit|—|健康|Gesundheit ist wichtig.|健康很重要。', { level: 'A1', topic: 'gesundheit', emoji: '💚' }),
      C.n('die Krankheit|die Krankheiten|疾病|Die Krankheit dauert eine Woche.|这病持续一周。', { level: 'A1', topic: 'gesundheit', emoji: '🤒' }),
      C.n('die Erkältung|die Erkältungen|感冒|Ich habe eine Erkältung.|我感冒了。', { level: 'A1', topic: 'gesundheit', emoji: '🤧' }),
      C.n('die Grippe|die Grippen|流感|Die Grippe ist ansteckend.|流感会传染。', { level: 'A1', topic: 'gesundheit', emoji: '😷' }),
      C.n('die Wunde|die Wunden|伤口|Die Wunde blutet.|伤口在流血。', { level: 'A1', topic: 'gesundheit', emoji: '🩹' }),
      C.n('die Spritze|die Spritzen|注射；针筒|Ich habe Angst vor Spritzen.|我怕打针。', { level: 'A1', topic: 'gesundheit', emoji: '💉' }),
      C.n('die Untersuchung|die Untersuchungen|检查|Die Untersuchung dauert zehn Minuten.|检查需要十分钟。', { level: 'A1', topic: 'gesundheit', emoji: '🔍' }),
      C.n('der Notdienst|die Notdienste|急诊服务；值班服务|Die Apotheke hat heute Notdienst.|这家药店今天值班。', { level: 'A1', topic: 'gesundheit', emoji: '🚨' }),
      C.n('das Pflaster|die Pflaster|创可贴|Kannst du mir ein Pflaster geben?|你能给我一张创可贴吗？', { level: 'A1', topic: 'gesundheit', emoji: '🩹' }),
      C.a('gesund|健康的|Obst ist gesund.|水果有益健康。', { level: 'A1', topic: 'gesundheit', emoji: '🍎' }),
      C.n('die Medizin|die Medizinen|医学；药|Die Medizin hilft schnell.|这药见效快。', { level: 'A1', topic: 'gesundheit', emoji: '💊' })
    ]
  });

  /* ---------- 7 旅行与交通 ---------- */
  D({
    id: 'DECK.reise', title: '旅行与交通', titleDe: 'Reisen und Verkehr', topic: 'reise', level: 'A1', emoji: '🧳',
    desc: '行李、车票、时刻表、路上的标志——出门在外听得懂的词。',
    objectives: ['说出旅行用品与住宿类型', '看懂时刻表与车站终到信息', '说出道路上的常见交通设施'],
    intro: [{ h: '出行必备句', p: 'Der Fahrplan（时刻表）、die Abfahrt（发车）、die Ankunft（到达）、die Sehenswürdigkeit（景点）。问路时：Wo ist die nächste Kreuzung?', de: 'Wann ist die Abfahrt des nächsten Zuges?', deZh: '下一班火车什么时候发车？' }],
    words: [
      C.n('das Gepäck|—|行李|Mein Gepäck ist schwer.|我的行李很重。', { level: 'A1', topic: 'reise', emoji: '🧳' }),
      C.n('der Koffer|die Koffer|行李箱|Der Koffer passt nicht ins Fach.|行李箱放不进架子。', { level: 'A1', topic: 'reise', emoji: '🧳' }),
      C.n('der Rucksack|die Rucksäcke|背包|Ich reise mit einem Rucksack.|我背着背包旅行。', { level: 'A1', topic: 'reise', emoji: '🎒' }),
      C.n('der Reisepass|die Reisepässe|护照|Bitte zeigen Sie Ihren Reisepass.|请出示护照。', { level: 'A1', topic: 'reise', emoji: '🛂' }),
      C.n('die Grenze|die Grenzen|边境|Die Grenze ist noch weit.|边境还远。', { level: 'A1', topic: 'reise', emoji: '🗺️' }),
      C.n('das Visum|die Visa|签证|Ich brauche ein Visum.|我需要签证。', { level: 'A1', topic: 'reise', emoji: '📄' }),
      C.n('die Unterkunft|die Unterkünfte|住宿|Die Unterkunft ist günstig.|住宿很实惠。', { level: 'A1', topic: 'reise', emoji: '🏨' }),
      C.n('die Jugendherberge|die Jugendherbergen|青年旅舍|Die Jugendherberge ist im Zentrum.|青年旅舍在市中心。', { level: 'A1', topic: 'reise', emoji: '🛏️' }),
      C.n('die Pension|die Pensionen|小旅馆|Die Pension hat fünf Zimmer.|这家小旅馆有五间房。', { level: 'A1', topic: 'reise', emoji: '🏡' }),
      C.n('die Ferienwohnung|die Ferienwohnungen|度假公寓|Wir mieten eine Ferienwohnung.|我们租了一套度假公寓。', { level: 'A1', topic: 'reise', emoji: '🏖️' }),
      C.n('die Sehenswürdigkeit|die Sehenswürdigkeiten|景点|Der Dom ist eine Sehenswürdigkeit.|大教堂是一个景点。', { level: 'A1', topic: 'reise', emoji: '📸' }),
      C.n('die Führung|die Führungen|导览|Die Führung beginnt um elf.|导览十一点开始。', { level: 'A1', topic: 'reise', emoji: '🗣️' }),
      C.n('der Fahrplan|die Fahrpläne|时刻表|Der Fahrplan hängt am Gleis.|时刻表贴在站台。', { level: 'A1', topic: 'verkehr', emoji: '🕘' }),
      C.n('die Abfahrt|die Abfahrten|发车；出发|Abfahrt um neun Uhr.|九点发车。', { level: 'A1', topic: 'verkehr', emoji: '🚏' }),
      C.n('der Schaffner|die Schaffner|列车员|Der Schaffner kontrolliert die Tickets.|列车员查票。', { level: 'A1', topic: 'verkehr', emoji: '🧑‍✈️' }),
      C.n('die Kontrolle|die Kontrollen|检查；查票|Es gibt eine Kontrolle im Zug.|火车上有查票。', { level: 'A1', topic: 'verkehr', emoji: '🔎' }),
      C.n('die Autobahn|die Autobahnen|高速公路|Auf der Autobahn ist viel Verkehr.|高速公路上车很多。', { level: 'A1', topic: 'verkehr', emoji: '🛣️' }),
      C.n('die Kreuzung|die Kreuzungen|十字路口|An der Kreuzung links abbiegen.|在路口左转。', { level: 'A1', topic: 'verkehr', emoji: '➕' }),
      C.n('die Ampel|die Ampeln|红绿灯|Die Ampel ist rot.|红灯亮着。', { level: 'A1', topic: 'verkehr', emoji: '🚦' }),
      C.n('der Führerschein|die Führerscheine|驾照|Ich mache den Führerschein.|我在考驾照。', { level: 'A1', topic: 'verkehr', emoji: '🪪' }),
      C.n('die Geschwindigkeit|die Geschwindigkeiten|速度|Die Geschwindigkeit ist zu hoch.|速度太快了。', { level: 'A1', topic: 'verkehr', emoji: '⏩' }),
      C.n('der Stau|die Staus|堵车|Wir stehen im Stau.|我们堵车了。', { level: 'A1', topic: 'verkehr', emoji: '🚗' }),
      C.n('der Parkplatz|die Parkplätze|停车位|Findest du einen Parkplatz?|你找到停车位了吗？', { level: 'A1', topic: 'verkehr', emoji: '🅿️' })
    ]
  });

  /* ---------- 8 工作与学习 ---------- */
  D({
    id: 'DECK.arbeit', title: '工作与学习', titleDe: 'Arbeit und Lernen', topic: 'arbeit', level: 'A1', emoji: '💼',
    desc: '职场与课堂里的高频名词：合同、面试、会议、成绩与课堂用词。',
    objectives: ['说出求职与合同相关词汇', '说出课堂与学习过程词汇', '在办公室或课堂上听懂指令'],
    intro: [{ h: '求职与课堂', p: 'die Bewerbung（申请）、der Lebenslauf（简历）、das Vorstellungsgespräch（面试）、die Besprechung（会议）。课堂上：Passt bitte gut auf!（请认真听！）', de: 'Ich schicke meine Bewerbung und meinen Lebenslauf per E-Mail.', deZh: '我用邮件发送申请和简历。' }],
    words: [
      C.n('die Firma|die Firmen|公司|Die Firma hat 50 Mitarbeiter.|这家公司有50名员工。', { level: 'A1', topic: 'arbeit', emoji: '🏢' }),
      C.n('der Chef|die Chefs|老板|Mein Chef ist freundlich.|我老板很友好。', { level: 'A1', topic: 'arbeit', emoji: '👔' }),
      C.n('die Chefin|die Chefinnen|女老板|Die Chefin führt das Gespräch.|女老板主持谈话。', { level: 'A1', topic: 'arbeit', emoji: '👩‍💼' }),
      C.n('der Kollege|die Kollegen|同事（男）|Mein Kollege hilft mir oft.|我同事常帮我。', { level: 'A1', topic: 'arbeit', emoji: '🧑‍💻' }),
      C.n('die Kollegin|die Kolleginnen|同事（女）|Die Kollegin sitzt neben mir.|女同事坐在我旁边。', { level: 'A1', topic: 'arbeit', emoji: '👩‍💻' }),
      C.n('das Gehalt|die Gehälter|工资|Das Gehalt wird am Monatsende bezahlt.|工资在月底发放。', { level: 'A1', topic: 'arbeit', emoji: '💶' }),
      C.n('der Vertrag|die Verträge|合同|Bitte lesen Sie den Vertrag.|请阅读合同。', { level: 'A1', topic: 'arbeit', emoji: '📄' }),
      C.n('die Stelle|die Stellen|职位；机构|Ich suche eine neue Stelle.|我在找新职位。', { level: 'A1', topic: 'arbeit', emoji: '📌' }),
      C.n('die Bewerbung|die Bewerbungen|求职申请|Meine Bewerbung ist fertig.|我的申请写好了。', { level: 'A1', topic: 'arbeit', emoji: '📨' }),
      C.n('der Lebenslauf|die Lebensläufe|简历|Der Lebenslauf ist zwei Seiten lang.|简历有两页。', { level: 'A1', topic: 'arbeit', emoji: '📑' }),
      C.n('das Vorstellungsgespräch|die Vorstellungsgespräche|面试|Das Vorstellungsgespräch ist morgen.|面试在明天。', { level: 'A1', topic: 'arbeit', emoji: '🗣️' }),
      C.n('die Erfahrung|die Erfahrungen|经验|Ich habe viel Erfahrung.|我有很多经验。', { level: 'A1', topic: 'arbeit', emoji: '🌟' }),
      C.n('die Ausbildung|die Ausbildungen|职业培训|Die Ausbildung dauert drei Jahre.|职业培训为期三年。', { level: 'A1', topic: 'beruf', emoji: '🎓' }),
      C.n('das Studium|die Studien|大学学习|Mein Studium beginnt im Oktober.|我的大学学习十月开始。', { level: 'A1', topic: 'lernen', emoji: '🎓' }),
      C.n('die Universität|die Universitäten|大学|Die Universität ist alt.|这所大学很古老。', { level: 'A1', topic: 'lernen', emoji: '🏛️' }),
      C.n('das Zeugnis|die Zeugnisse|证书；成绩单|Das Zeugnis liegt in der Mappe.|证书在文件夹里。', { level: 'A1', topic: 'lernen', emoji: '📜' }),
      C.n('die Besprechung|die Besprechungen|会议|Die Besprechung beginnt um zehn.|会议十点开始。', { level: 'A1', topic: 'arbeit', emoji: '👥' }),
      C.n('die Überstunde|die Überstunden|加班|Heute mache ich Überstunden.|今天我要加班。', { level: 'A1', topic: 'arbeit', emoji: '🌙' }),
      C.n('der Arbeitsplatz|die Arbeitsplätze|工作岗位|Mein Arbeitsplatz ist am Fenster.|我的工位在窗边。', { level: 'A1', topic: 'arbeit', emoji: '🖥️' }),
      C.n('der Unterricht|die Unterrichte|课程；授课|Der Unterricht beginnt um neun.|课程九点开始。', { level: 'A1', topic: 'lernen', emoji: '🏫' }),
      C.n('das Thema|die Themen|主题|Das Thema ist schwer.|这个主题很难。', { level: 'A1', topic: 'lernen', emoji: '💡' }),
      C.n('die Klasse|die Klassen|班级|Unsere Klasse hat zwanzig Schüler.|我们班有二十名学生。', { level: 'A1', topic: 'lernen', emoji: '👨‍👩‍👧‍👦' }),
      C.n('das Beispiel|die Beispiele|例子|Gib mir bitte ein Beispiel.|请给我一个例子。', { level: 'A1', topic: 'lernen', emoji: '🧩' }),
      C.n('der Fehler|die Fehler|错误|Fehler sind nicht schlimm.|犯错没关系。', { level: 'A1', topic: 'lernen', emoji: '✏️' }),
      C.n('das Ziel|die Ziele|目标|Mein Ziel ist die A1-Prüfung.|我的目标是A1考试。', { level: 'A1', topic: 'lernen', emoji: '🎯' }),
      C.n('die Note|die Noten|分数；音符|Ich habe eine gute Note bekommen.|我得到了一个好分数。', { level: 'A1', topic: 'lernen', emoji: '💯' })
    ]
  });

  /* ---------- 9 情绪与性格 ---------- */
  D({
    id: 'DECK.gefuehle', title: '情绪与性格', titleDe: 'Gefühle und Charakter', topic: 'gefuehle', level: 'A1', emoji: '💛',
    desc: '描述心情、性格与人际关系的形容词和抽象名词——聊自己、也理解朋友。',
    objectives: ['用形容词描述情绪与性格', '说出常见情绪名词', '用 Das ist nett von dir. 等句型回应他人'],
    intro: [{ h: '说心情的两种方式', p: 'Ich bin glücklich.（我很开心。）形容词作表语不变格。名词前要加冠词：die Freude, die Angst, die Hoffnung。', de: 'Ich bin ein bisschen nervös, aber auch neugierig.', deZh: '我有点紧张，但也很好奇。' }],
    words: [
      C.a('glücklich|幸福的，开心的|Ich bin glücklich.|我很开心。', { level: 'A1', topic: 'gefuehle', emoji: '😊' }),
      C.a('traurig|伤心的|Warum bist du traurig?|你为什么伤心？', { level: 'A1', topic: 'gefuehle', emoji: '😢' }),
      C.a('nervös|紧张的|Vor der Prüfung bin ich nervös.|考试前我很紧张。', { level: 'A1', topic: 'gefuehle', emoji: '😰' }),
      C.a('ruhig|安静的；冷静的|Bleiben Sie ruhig.|请保持冷静。', { level: 'A1', topic: 'gefuehle', emoji: '😌' }),
      C.a('aufgeregt|激动的；紧张的|Die Kinder sind aufgeregt.|孩子们很兴奋。', { level: 'A1', topic: 'gefuehle', emoji: '🤩' }),
      C.a('zufrieden|满意的|Ich bin mit meiner Wohnung zufrieden.|我对我的公寓很满意。', { level: 'A1', topic: 'gefuehle', emoji: '😌' }),
      C.a('überrascht|惊讶的|Ich bin überrascht!|我很惊讶！', { level: 'A1', topic: 'gefuehle', emoji: '😲' }),
      C.a('neugierig|好奇的|Ich bin neugierig auf die Stadt.|我对这座城市很好奇。', { level: 'A1', topic: 'gefuehle', emoji: '🧐' }),
      C.a('freundlich|友好的|Die Nachbarn sind freundlich.|邻居们很友好。', { level: 'A1', topic: 'gefuehle', emoji: '🙂' }),
      C.a('höflich|礼貌的|Der Verkäufer ist höflich.|售货员很有礼貌。', { level: 'A1', topic: 'gefuehle', emoji: '🙇' }),
      C.a('ehrlich|诚实的|Danke für die ehrliche Antwort.|谢谢你的诚实回答。', { level: 'A1', topic: 'gefuehle', emoji: '🤝' }),
      C.a('geduldig|有耐心的|Mein Lehrer ist sehr geduldig.|我的老师很有耐心。', { level: 'A1', topic: 'gefuehle', emoji: '🧘' }),
      C.a('hilfsbereit|乐于助人的|Die Kollegin ist hilfsbereit.|这位同事乐于助人。', { level: 'A1', topic: 'gefuehle', emoji: '🫶' }),
      C.a('zuverlässig|可靠的|Der Bus ist nie zuverlässig.|公交车从来不可靠。', { level: 'A1', topic: 'gefuehle', emoji: '🛡️' }),
      C.a('selbstständig|独立的|Ich möchte selbstständig sein.|我想独立。', { level: 'A1', topic: 'gefuehle', emoji: '🧍' }),
      C.n('die Freude|die Freuden|快乐|Die Freude ist groß.|快乐很大。', { level: 'A1', topic: 'gefuehle', emoji: '🥳' }),
      C.n('die Angst|die Ängste|害怕|Ich habe Angst vor Hunden.|我怕狗。', { level: 'A1', topic: 'gefuehle', emoji: '😨' }),
      C.n('die Sorge|die Sorgen|担忧|Mach dir keine Sorgen!|别担心！', { level: 'A1', topic: 'gefuehle', emoji: '😟' }),
      C.n('die Hoffnung|die Hoffnungen|希望|Die Hoffnung stirbt zuletzt.|希望永不消逝。', { level: 'A1', topic: 'gefuehle', emoji: '🌅' }),
      C.n('das Vertrauen|—|信任|Vertrauen ist wichtig.|信任很重要。', { level: 'A1', topic: 'gefuehle', emoji: '🤞' }),
      C.n('der Streit|die Streite|争吵|Wir haben einen kleinen Streit.|我们小吵了一架。', { level: 'A1', topic: 'gefuehle', emoji: '⚡' }),
      C.n('das Kompliment|die Komplimente|赞美|Danke für das Kompliment!|谢谢夸奖！', { level: 'A1', topic: 'gefuehle', emoji: '🌸' }),
      C.n('die Meinung|die Meinungen|意见|Meiner Meinung nach ist das gut.|我认为这很好。', { level: 'A1', topic: 'gefuehle', emoji: '💭' }),
      C.n('das Gespräch|die Gespräche|谈话|Wir hatten ein gutes Gespräch.|我们谈得很好。', { level: 'A1', topic: 'kommunikation', emoji: '💬' })
    ]
  });

  /* ---------- 10 自然与动物 ---------- */
  D({
    id: 'DECK.natur', title: '自然与动物', titleDe: 'Natur und Tiere', topic: 'natur', level: 'A1', emoji: '🌳',
    desc: '天空、海洋、森林与常见动物——在大自然里开口说话。',
    objectives: ['说出自然景观与天气现象', '说出常见动物', '描述户外的感受'],
    intro: [{ h: '天气与自然', p: 'die Luft（空气）、die Erde（土地）、das Meer（大海）、der Wald（森林）。天气动词：Es regnet. Es schneit. Die Sonne scheint.', de: 'Im Wald ist die Luft frisch.', deZh: '森林里的空气很清新。' }],
    words: [
      C.n('die Luft|—|空气|Die Luft ist frisch.|空气很清新。', { level: 'A1', topic: 'natur', emoji: '💨' }),
      C.n('die Erde|die Erden|地球；土地|Die Erde ist rund.|地球是圆的。', { level: 'A1', topic: 'natur', emoji: '🌍' }),
      C.n('das Meer|die Meere|大海|Das Meer ist blau.|大海是蓝色的。', { level: 'A1', topic: 'natur', emoji: '🌊' }),
      C.n('der Strand|die Strände|海滩|Am Strand ist es schön.|海滩上很美。', { level: 'A1', topic: 'natur', emoji: '🏖️' }),
      C.n('der Wald|die Wälder|森林|Im Wald ist es still.|森林里很安静。', { level: 'A1', topic: 'natur', emoji: '🌲' }),
      C.n('die Wiese|die Wiesen|草地|Auf der Wiese stehen Kühe.|草地上站着牛。', { level: 'A1', topic: 'natur', emoji: '🌾' }),
      C.n('der Himmel|die Himmel|天空|Der Himmel ist blau.|天空是蓝色的。', { level: 'A1', topic: 'natur', emoji: '☁️' }),
      C.n('die Wolke|die Wolken|云|Die Wolke ist groß.|这朵云很大。', { level: 'A1', topic: 'natur', emoji: '☁️' }),
      C.n('der Regen|—|雨|Der Regen ist kalt.|雨很凉。', { level: 'A1', topic: 'natur', emoji: '🌧️' }),
      C.n('der Schnee|—|雪|Der Schnee ist weiß.|雪是白色的。', { level: 'A1', topic: 'natur', emoji: '❄️' }),
      C.n('das Gewitter|die Gewitter|雷阵雨|Heute Abend gibt es ein Gewitter.|今晚有雷阵雨。', { level: 'A1', topic: 'natur', emoji: '⛈️' }),
      C.n('der Nebel|—|雾|Im Herbst gibt es oft Nebel.|秋天常有雾。', { level: 'A1', topic: 'natur', emoji: '🌫️' }),
      C.n('die Temperatur|die Temperaturen|温度|Die Temperatur sinkt.|气温下降了。', { level: 'A1', topic: 'natur', emoji: '🌡️' }),
      C.n('die Pflanze|die Pflanzen|植物|Die Pflanze braucht Wasser.|植物需要水。', { level: 'A1', topic: 'natur', emoji: '🪴' }),
      C.n('das Tier|die Tiere|动物|Im Zoo gibt es viele Tiere.|动物园里有很多动物。', { level: 'A1', topic: 'tier', emoji: '🦊' }),
      C.n('der Vogel|die Vögel|鸟|Der Vogel singt.|鸟儿在唱歌。', { level: 'A1', topic: 'tier', emoji: '🐦' }),
      C.n('die Katze|die Katzen|猫|Die Katze schläft.|猫在睡觉。', { level: 'A1', topic: 'tier', emoji: '🐈' }),
      C.n('das Pferd|die Pferde|马|Das Pferd läuft schnell.|马跑得很快。', { level: 'A1', topic: 'tier', emoji: '🐴' }),
      C.n('die Kuh|die Kühe|牛|Die Kuh gibt Milch.|牛产奶。', { level: 'A1', topic: 'tier', emoji: '🐄' }),
      C.n('das Schaf|die Schafe|羊|Das Schaf ist weiß.|羊是白色的。', { level: 'A1', topic: 'tier', emoji: '🐑' }),
      C.n('der Schmetterling|die Schmetterlinge|蝴蝶|Der Schmetterling ist bunt.|蝴蝶五彩斑斓。', { level: 'A1', topic: 'tier', emoji: '🦋' }),
      C.n('die Landschaft|die Landschaften|风景|Die Landschaft ist wunderschön.|风景美极了。', { level: 'A1', topic: 'natur', emoji: '🏞️' }),
      C.n('der Regenbogen|die Regenbögen|彩虹|Schau, ein Regenbogen!|看，彩虹！', { level: 'A1', topic: 'natur', emoji: '🌈' }),
      C.n('der Sturm|die Stürme|风暴|Der Sturm ist stark.|风暴很大。', { level: 'A1', topic: 'natur', emoji: '🌪️' }),
      C.v('schneien|schneit|hat geschneit|下雪|Im Winter schneit es oft.|冬天常下雪。', { level: 'A1', topic: 'natur', emoji: '🌨️' }),
      C.v('scheinen|scheint|hat geschienen|照耀；似乎|Die Sonne scheint.|阳光灿烂。', { level: 'A1', topic: 'natur', emoji: '☀️' })
    ]
  });

  /* ---------- 11 衣物与外观 ---------- */
  D({
    id: 'DECK.kleidung', title: '衣物与外观', titleDe: 'Kleidung und Aussehen', topic: 'kleidung', level: 'A1', emoji: '👕',
    desc: '袜子、大衣、领带、花纹与材质——描述穿着打扮时不再卡壳。',
    objectives: ['说出更多衣物与配饰', '描述颜色花纹与合身程度', '在服装店表达偏好'],
    intro: [{ h: '描述穿着', p: 'Sie trägt einen Mantel und eine Mütze.（她穿着大衣、戴着帽子。）形容词作表语：Die Hose ist bequem. 花纹：gestreift（条纹）、kariert（格子）、bunt（彩色）。', de: 'Das Hemd ist gestreift und die Hose ist bequem.', deZh: '衬衫是条纹的，裤子很舒服。' }],
    words: [
      C.n('die Socke|die Socken|袜子|Die Socken sind nass.|袜子湿了。', { level: 'A1', topic: 'kleidung', emoji: '🧦' }),
      C.n('der Mantel|die Mäntel|大衣|Im Winter trage ich einen Mantel.|冬天我穿大衣。', { level: 'A1', topic: 'kleidung', emoji: '🧥' }),
      C.n('die Mütze|die Mützen|帽子（无檐）|Die Mütze hält warm.|帽子很保暖。', { level: 'A1', topic: 'kleidung', emoji: '🧢' }),
      C.n('der Gürtel|die Gürtel|腰带|Der Gürtel ist aus Leder.|腰带是皮质的。', { level: 'A1', topic: 'kleidung', emoji: '🩳' }),
      C.n('die Krawatte|die Krawatten|领带|Zur Arbeit trägt er eine Krawatte.|他上班打领带。', { level: 'A1', topic: 'kleidung', emoji: '👔' }),
      C.n('die Shorts|die Shorts|短裤|Im Sommer trage ich Shorts.|夏天我穿短裤。', { level: 'A1', topic: 'kleidung', emoji: '🩳' }),
      C.n('die Jeans|die Jeans|牛仔裤|Die Jeans passt gut.|这条牛仔裤很合身。', { level: 'A1', topic: 'kleidung', emoji: '👖' }),
      C.n('der Anzug|die Anzüge|西装|Er trägt einen dunklen Anzug.|他穿着深色西装。', { level: 'A1', topic: 'kleidung', emoji: '🤵' }),
      C.n('die Bluse|die Blusen|女式衬衫|Die Bluse ist aus Seide.|这件女衬衫是真丝的。', { level: 'A1', topic: 'kleidung', emoji: '👚' }),
      C.n('die Weste|die Westen|背心|Die Weste ist warm.|背心很暖和。', { level: 'A1', topic: 'kleidung', emoji: '🦺' }),
      C.n('der Rock|die Röcke|半身裙|Der Rock ist zu lang.|裙子太长了。', { level: 'A1', topic: 'kleidung', emoji: '👗' }),
      C.n('der Handschuh|die Handschuhe|手套|Die Handschuhe sind warm.|手套很暖和。', { level: 'A1', topic: 'kleidung', emoji: '🧤' }),
      C.n('die Mode|—|时尚|Die Mode ändert sich schnell.|时尚变化很快。', { level: 'A1', topic: 'kleidung', emoji: '👠' }),
      C.n('das Muster|die Muster|图案|Das Muster gefällt mir.|我喜欢这个图案。', { level: 'A1', topic: 'kleidung', emoji: '🔷' }),
      C.a('gestreift|条纹的|Das Hemd ist gestreift.|衬衫是条纹的。', { level: 'A1', topic: 'kleidung', emoji: '📏' }),
      C.a('kariert|格子花纹的|Die Jacke ist kariert.|外套是格子花纹的。', { level: 'A1', topic: 'kleidung', emoji: '🏁' }),
      C.a('bunt|彩色的|Der Schal ist bunt.|围巾是彩色的。', { level: 'A1', topic: 'kleidung', emoji: '🎨' }),
      C.a('eng|紧的|Die Hose ist zu eng.|裤子太紧了。', { level: 'A1', topic: 'kleidung', emoji: '🤏' }),
      C.a('bequem|舒服的|Die Schuhe sind bequem.|鞋子很舒服。', { level: 'A1', topic: 'kleidung', emoji: '😌' }),
      C.a('elegant|优雅的|Das Kleid ist elegant.|这条裙子很优雅。', { level: 'A1', topic: 'kleidung', emoji: '✨' }),
      C.a('sportlich|运动风格的|Die Jacke ist sportlich.|这件外套很有运动风。', { level: 'A1', topic: 'kleidung', emoji: '🏃' }),
      C.a('modern|现代的；时髦的|Die Wohnung ist modern.|公寓很现代。', { level: 'A1', topic: 'allgemein', emoji: '🆕' })
    ]
  });

  /* ---------- 12 数字生活与设备 ---------- */
  D({
    id: 'DECK.digital', title: '数字生活与设备', titleDe: 'Computer und Alltagstechnik', topic: 'technik', level: 'A1', emoji: '💻',
    desc: '电脑、手机、文件、密码与设置——在数字化的德国办事和沟通。',
    objectives: ['说出常见电子设备与部件', '说出网络与账户相关词汇', '在设备出问题时求助'],
    intro: [{ h: '求助常用句', p: 'Ich habe mein Passwort vergessen.（我忘了密码。）Können Sie mir zeigen, wie das funktioniert?（您能教我怎么用吗？）', de: 'Das WLAN funktioniert nicht. Können Sie mir helfen?', deZh: '无线网不能用。您能帮我吗？' }],
    words: [
      C.n('der Computer|die Computer|电脑|Der Computer ist langsam.|电脑很慢。', { level: 'A1', topic: 'technik', emoji: '🖥️' }),
      C.n('der Laptop|die Laptops|笔记本电脑|Ich arbeite mit dem Laptop.|我用笔记本电脑工作。', { level: 'A1', topic: 'technik', emoji: '💻' }),
      C.n('der Bildschirm|die Bildschirme|屏幕|Der Bildschirm ist schwarz.|屏幕黑了。', { level: 'A1', topic: 'technik', emoji: '🖥️' }),
      C.n('die Tastatur|die Tastaturen|键盘|Die Tastatur ist kaputt.|键盘坏了。', { level: 'A1', topic: 'technik', emoji: '⌨️' }),
      C.n('das Internet|—|互联网|Ohne Internet kann ich nicht arbeiten.|没有网络我无法工作。', { level: 'A1', topic: 'technik', emoji: '🌐' }),
      C.n('die Webseite|die Webseiten|网页|Die Webseite ist auf Deutsch.|这个网页是德语的。', { level: 'A1', topic: 'technik', emoji: '📄' }),
      C.n('die App|die Apps|应用程序|Die App ist kostenlos.|这个应用是免费的。', { level: 'A1', topic: 'technik', emoji: '📱' }),
      C.n('das Passwort|die Passwörter|密码|Ich habe mein Passwort vergessen.|我忘了密码。', { level: 'A1', topic: 'technik', emoji: '🔑' }),
      C.n('die Datei|die Dateien|文件|Die Datei ist zu groß.|文件太大了。', { level: 'A1', topic: 'technik', emoji: '📁' }),
      C.n('der Drucker|die Drucker|打印机|Der Drucker hat kein Papier.|打印机没纸了。', { level: 'A1', topic: 'technik', emoji: '🖨️' }),
      C.n('das Wörterbuch|die Wörterbücher|词典|Ich benutze ein Wörterbuch.|我用词典。', { level: 'A1', topic: 'lernen', emoji: '📖' }),
      C.n('das Gerät|die Geräte|设备|Das Gerät ist neu.|这台设备是新的。', { level: 'A1', topic: 'technik', emoji: '🔌' }),
      C.n('der Akku|die Akkus|电池|Mein Akku ist leer.|我的电池没电了。', { level: 'A1', topic: 'technik', emoji: '🔋' }),
      C.n('das Kabel|die Kabel|线缆|Wo ist das Kabel?|线缆在哪里？', { level: 'A1', topic: 'technik', emoji: '🔌' }),
      C.n('die Kamera|die Kameras|相机|Die Kamera ist sehr gut.|这台相机很好。', { level: 'A1', topic: 'technik', emoji: '📷' }),
      C.n('die Funktion|die Funktionen|功能|Diese Funktion ist neu.|这个功能是新的。', { level: 'A1', topic: 'technik', emoji: '⚙️' }),
      C.n('die Einstellung|die Einstellungen|设置|In den Einstellungen kann man die Sprache ändern.|在设置里可以改语言。', { level: 'A1', topic: 'technik', emoji: '🛠️' }),
      C.n('das Wissen|—|知识|Wissen ist Macht.|知识就是力量。', { level: 'A1', topic: 'lernen', emoji: '🧠' })
    ]
  });
})();
