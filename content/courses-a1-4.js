/* A1 · 单元 7–8（第 101–120 课） */
(function () {
  var C = window.PP_CONTENT;

  /* ===================== 单元 7 ===================== */
  C.unit({
    id: 'A1-U07', level: 'A1', index: 7, title: '家庭与居住', titleDe: 'Familie und Wohnen',
    theme: '家人、房间、租房广告、地址、位置、第三格、邻居、家务与入住。',
    area: 'apartment',
    objectives: ['介绍家庭成员', '看懂简单租房广告', '用第三格表达接受者', '完成入住沟通']
  });

  C.lesson({
    id: 'A1-U07-01', unit: 'A1-U07', level: 'A1', index: 1, minutes: 8,
    title: '家人', titleDe: 'Meine Familie',
    objectives: ['说出家庭成员', '用 mein/meine 介绍家人', '说几口人'],
    teach: [
      { h: '家属名词与物主词', p: 'der Vater, die Mutter, die Eltern（复数）、der Bruder, die Schwester, das Kind。介绍时物主词随名词变化：mein Vater, meine Mutter, meine Eltern。', de: 'Das ist meine Mutter. Sie heißt Li.', deZh: '这是我妈妈。她叫李。' }
    ],
    words: [
      C.n('der Vater|die Väter|父亲|Mein Vater ist Lehrer.|我爸爸是老师。', { level: 'A1', topic: 'familie', art: 'vater' }),
      C.n('die Eltern|die Eltern|父母（复数）|Meine Eltern wohnen in China.|我父母住在中国。', { level: 'A1', topic: 'familie', art: 'eltern' }),
      C.n('die Schwester|die Schwestern|姐妹|Meine Schwester studiert.|我姐姐在上大学。', { level: 'A1', topic: 'familie', art: 'schwester' }),
      C.n('der Bruder|die Brüder|兄弟|Mein Bruder ist zehn.|我弟弟十岁。', { level: 'A1', topic: 'familie', art: 'bruder' }),
      C.n('die Familie|die Familien|家庭|Meine Familie ist klein.|我家人口少。', { level: 'A1', topic: 'familie', emoji: '👨‍👩‍👧' }),
      C.p('Wie viele Personen?|几口人？|Wie viele Personen sind in Ihrer Familie?|您家有几口人？', { level: 'A1', topic: 'familie' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Das sind ___ Eltern.', options: ['meine', 'mein', 'meinen'], answer: 'meine', explain: 'die Eltern 是复数，物主词用 meine。' },
      { type: 'choice', prompt: '“我姐姐”正确的是：', sentenceDe: '', options: ['meine Schwester', 'mein Schwester', 'meiner Schwester'], answer: 'meine Schwester', explain: 'die Schwester 是阴性，用 meine。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-02', unit: 'A1-U07', level: 'A1', index: 2, minutes: 8,
    title: '房间与公寓', titleDe: 'Wohnung und Zimmer',
    objectives: ['说出房间名', '描述公寓大小', '用 es gibt 说房间配置'],
    teach: [
      { h: '公寓描述', p: 'Die Wohnung hat drei Zimmer, eine Küche und ein Bad.（这套公寓有三间房、一个厨房和一个浴室。）Es gibt auch einen Balkon.（还有一个阳台。）', de: 'Die Wohnung ist klein, aber gemütlich.', deZh: '这套公寓不大，但很温馨。' }
    ],
    words: [
      C.n('die Wohnung|die Wohnungen|公寓|Die Wohnung ist frei.|这套公寓空着。', { level: 'A1', topic: 'wohnen', art: 'wohnung' }),
      C.n('das Zimmer|die Zimmer|房间|Das Zimmer ist hell.|房间很亮。', { level: 'A1', topic: 'wohnen', art: 'zimmer' }),
      C.n('der Balkon|die Balkone|阳台|Der Balkon ist klein.|阳台很小。', { level: 'A1', topic: 'wohnen', art: 'balkon' }),
      C.n('das Wohnzimmer|die Wohnzimmer|客厅|Das Wohnzimmer ist groß.|客厅很大。', { level: 'A1', topic: 'wohnen', art: 'wohnzimmer' }),
      C.a('gemütlich|舒适的；温馨的|Die Wohnung ist gemütlich.|公寓很温馨。', { level: 'A1', topic: 'wohnen', emoji: '🛋️' }),
      C.a('hell|明亮的|Das Zimmer ist hell.|房间很明亮。', { level: 'A1', topic: 'wohnen', emoji: '💡' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Es gibt ___ Balkon.', options: ['einen', 'ein', 'eine'], answer: 'einen', explain: 'der Balkon 第四格：einen Balkon。' },
      { type: 'article', prompt: '选择正确冠词', headline: 'Wohnung', meaning: '公寓', options: ['der', 'die', 'das'], answer: 'die', explain: 'die Wohnung，复数 die Wohnungen。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-03', unit: 'A1-U07', level: 'A1', index: 3, minutes: 8,
    title: '租房广告', titleDe: 'Wohnungsanzeige',
    objectives: ['看懂 Miete 与面积', '理解 ab 与 Kaution', '打电话询问房源'],
    teach: [
      { h: '租房广告缩写', p: '3-Zi.-Whg.（三室公寓）、QM（平方数）、Miete（租金）、NK（附加费）、Kaution（押金）、ab sof. frei（即刻空出）。打电话：Ich rufe wegen der Wohnung an.（我打电话问公寓的事。）', de: '3-Zimmer-Wohnung, 65 qm, 750 Euro Miete, ab 1. Mai frei.', deZh: '三室公寓，65平米，月租750欧，5月1日起空出。' }
    ],
    words: [
      C.n('die Miete|die Mieten|租金|Die Miete ist hoch.|租金很高。', { level: 'A1', topic: 'wohnen', emoji: '💰' }),
      C.n('der Quadratmeter|die Quadratmeter|平方米|Die Wohnung hat 60 Quadratmeter.|公寓有60平米。', { level: 'A1', topic: 'wohnen', emoji: '📐' }),
      C.w({ id: 'prep.ab', de: 'ab', pos: 'prep', zh: '从……起', ex: 'Die Wohnung ist ab Mai frei.', exZh: '公寓从五月起空出。', level: 'A1', topic: 'zeit', emoji: '📅' }),
      C.n('die Kaution|die Kautionen|押金|Die Kaution beträgt drei Mieten.|押金是三个月租金。', { level: 'A1', topic: 'wohnen', emoji: '🔐' }),
      C.n('die Nebenkosten|die Nebenkosten|附加费用|Die Nebenkosten sind im Preis enthalten.|附加费已含在价格里。', { level: 'A1', topic: 'wohnen', emoji: '🧾' })
    ],
    exercises: [
      { type: 'choice', prompt: '广告写 “ab 1. Mai frei”，意思是：', sentenceDe: '', options: ['5月1日起可入住', '5月1日必须搬走', '5月1日看房'], answer: '5月1日起可入住', explain: 'ab ... frei 表示从该日起空出可租。' },
      { type: 'choice', prompt: '打电话问房源，最自然的是：', sentenceDe: 'Ich rufe ___ der Wohnung an.', options: ['wegen', 'für', 'über'], answer: 'wegen', explain: 'wegen + 第三格表示“因为、关于某事”。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-04', unit: 'A1-U07', level: 'A1', index: 4, minutes: 8,
    title: '地址与门铃', titleDe: 'Adresse und Klingel',
    objectives: ['说完整地址', '理解楼层与邮编', '按门铃与自报姓名'],
    teach: [
      { h: '地址顺序', p: '街道名 + 门牌号，邮编 + 城市，例如 Lindenstraße 12, 80331 München。楼层：Erdgeschoss（0层）、erste Etage（1层）、zweite Etage。按门铃：Ich klingle bei Wang.', de: 'Ich wohne in der Lindenstraße 12, dritte Etage.', deZh: '我住在菩提树街12号，三层。' }
    ],
    words: [
      C.n('die Adresse|die Adressen|地址|Wie ist Ihre Adresse?|您的地址是什么？', { level: 'A1', topic: 'wohnen', emoji: '📍' }),
      C.n('die Hausnummer|die Hausnummern|门牌号|Die Hausnummer ist 12.|门牌号是12。', { level: 'A1', topic: 'wohnen', emoji: '🔢' }),
      C.n('die Postleitzahl|die Postleitzahlen|邮政编码|Die Postleitzahl ist 80331.|邮编是80331。', { level: 'A1', topic: 'wohnen', emoji: '✉️' }),
      C.n('die Etage|die Etagen|楼层|Wir wohnen in der dritten Etage.|我们住在三层。', { level: 'A1', topic: 'wohnen', emoji: '🏢' }),
      C.v('klingeln|klingelt|hat geklingelt|按门铃|Bitte klingeln Sie bei Wang.|请按王的门铃。', { level: 'A1', topic: 'wohnen' }),
      C.n('das Erdgeschoss|die Erdgeschosse|底层|Die Wohnung ist im Erdgeschoss.|公寓在底层。', { level: 'A1', topic: 'wohnen', emoji: '🏠' })
    ],
    exercises: [
      { type: 'choice', prompt: '德语地址中邮编放在：', sentenceDe: '', options: ['城市名前', '门牌号前', '街道名前'], answer: '城市名前', explain: '德国地址格式：街道+门牌，邮编+城市。' },
      { type: 'choice', prompt: '“请按王的门铃”正确的是：', sentenceDe: 'Bitte klingeln Sie ___ Wang.', options: ['bei', 'an', 'zu'], answer: 'bei', explain: 'bei jemandem klingeln 表示按某人的门铃。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-05', unit: 'A1-U07', level: 'A1', index: 5, minutes: 8,
    title: '家具位置', titleDe: 'Wo steht was?',
    objectives: ['区分 stehen 与 liegen', '用 zwischen/über 描述', '说房间布局'],
    teach: [
      { h: 'stehen 与 liegen', p: '立着、竖放的物体用 stehen（Der Schrank steht an der Wand.），平放的物体用 liegen（Das Buch liegt auf dem Bett.）。位置介词后接第三格。', de: 'Das Bild hängt über dem Sofa. Die Katze liegt unter dem Tisch.', deZh: '画挂在沙发上方。猫躺在桌子下面。' }
    ],
    words: [
      C.v('stehen|steht|hat gestanden|站立；竖放|Der Schrank steht im Flur.|柜子在走廊。', { level: 'A1', topic: 'wohnen' }),
      C.v('liegen|liegt|hat gelegen|躺着；平放|Das Buch liegt auf dem Tisch.|书在桌上。', { level: 'A1', topic: 'wohnen' }),
      C.w({ id: 'prep.zwischen', de: 'zwischen', pos: 'prep', zh: '在……之间', ex: 'Der Stuhl steht zwischen dem Tisch und dem Bett.', exZh: '椅子在桌子和床之间。', level: 'A1', topic: 'allgemein', emoji: '↔️' }),
      C.w({ id: 'prep.ueber', de: 'über', pos: 'prep', zh: '在……上方', ex: 'Die Lampe hängt über dem Tisch.', exZh: '灯挂在桌子上方。', level: 'A1', topic: 'allgemein', emoji: '⬆️' }),
      C.n('der Teppich|die Teppiche|地毯|Der Teppich liegt im Wohnzimmer.|地毯在客厅。', { level: 'A1', topic: 'wohnen', art: 'teppich' }),
      C.n('das Bild|die Bilder|画；图片|Das Bild hängt an der Wand.|画挂在墙上。', { level: 'A1', topic: 'wohnen', emoji: '🖼️' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确动词：', sentenceDe: 'Das Buch ___ auf dem Tisch.', options: ['liegt', 'steht', 'hängt'], answer: 'liegt', explain: '平放的书用 liegen。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Die Lampe hängt ___ Tisch.', options: ['über dem', 'über den', 'über der'], answer: 'über dem', explain: '位置用第三格：der Tisch → dem Tisch。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-06', unit: 'A1-U07', level: 'A1', index: 6, minutes: 9,
    title: '第三格入门', titleDe: 'Der Dativ',
    objectives: ['认识第三格冠词变化', '使用 helfen / gefallen / gehören', '理解第三格不只表示“给谁”'],
    teach: [
      { h: '第三格的变化', p: 'der → dem，die → der，das → dem，复数 → den（名词加 -n）。第三格常见于某些动词后：helfen（帮助）、danken（感谢）、gefallen（喜欢）、gehören（属于），以及介词 mit、nach、aus、zu、bei、seit、von 之后。', de: 'Ich helfe dem Nachbarn. Das Buch gehört der Lehrerin.', deZh: '我帮邻居。这本书属于那位女老师。' },
      { h: '不要把它简单等同于“给谁”', p: '第三格也出现在被动句的施事、某些形容词后（mir ist kalt）和固定搭配中。先按动词和介词成块记忆，再逐步归纳。', de: 'Mir ist kalt. Wie geht es dir?', deZh: '我冷。你好吗？' }
    ],
    words: [
      C.v('gefallen|gefällt|hat gefallen|使喜欢|Die Wohnung gefällt mir.|我喜欢这套公寓。', { level: 'A1', topic: 'gefuehle' }),
      C.v('gehören|gehört|hat gehört|属于|Das Buch gehört mir.|这本书是我的。', { level: 'A1', topic: 'allgemein' }),
      C.w({ id: 'pron.mir', de: 'mir', pos: 'pron', zh: '我（第三格）', ex: 'Kannst du mir helfen?', exZh: '你能帮我吗？', level: 'A1', topic: 'allgemein', emoji: '🤲' }),
      C.w({ id: 'pron.dir', de: 'dir', pos: 'pron', zh: '你（第三格）', ex: 'Wie geht es dir?', exZh: '你好吗？', level: 'A1', topic: 'allgemein', emoji: '💁' }),
      C.w({ id: 'prep.mit', de: 'mit', pos: 'prep', zh: '和……一起；用', ex: 'Ich fahre mit dem Bus.', exZh: '我坐公交。', level: 'A1', topic: 'allgemein', emoji: '🤝' }),
      C.n('der Nachbar|die Nachbarn|邻居（男）|Mein Nachbar ist freundlich.|我邻居很友好。', { level: 'A1', topic: 'wohnen', art: 'nachbar' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Ich helfe ___ Nachbarn.', options: ['dem', 'den', 'der'], answer: 'dem', explain: 'helfen 后接第三格：der Nachbar → dem Nachbarn。' },
      { type: 'choice', prompt: '选择正确形式：', sentenceDe: 'Das Buch gehört ___ Lehrerin.', options: ['der', 'die', 'dem'], answer: 'der', explain: 'gehören 后接第三格：die Lehrerin → der Lehrerin。' },
      { type: 'choice', prompt: '“我喜欢这套公寓”正确的是：', sentenceDe: 'Die Wohnung gefällt ___ .', options: ['mir', 'mich', 'ich'], answer: 'mir', explain: 'gefallen 的接受者用第三格 mir。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-07', unit: 'A1-U07', level: 'A1', index: 7, minutes: 8,
    title: '邻居', titleDe: 'Nachbarn',
    objectives: ['礼貌拜访邻居', '表达安静与噪音', '提出请求'],
    teach: [
      { h: '邻里沟通', p: 'Guten Tag, ich bin neu hier.（您好，我是新搬来的。）Es ist etwas laut.（有点吵。）Könnten Sie bitte leiser sein?（您能小声一点吗？）礼貌但直接，比忍着不说更好。', de: 'Entschuldigung, es ist nach 22 Uhr. Könnten Sie bitte leiser sein?', deZh: '不好意思，已经过22点了。您能小声一点吗？' }
    ],
    words: [
      C.n('die Nachbarin|die Nachbarinnen|邻居（女）|Meine Nachbarin hilft mir oft.|我邻居常帮我。', { level: 'A1', topic: 'wohnen', art: 'nachbarin' }),
      C.v('grüßen|grüßt|hat gegrüßt|问候|Ich grüße meine Nachbarn.|我和邻居打招呼。', { level: 'A1', topic: 'kommunikation' }),
      C.a('laut|吵的；大声的|Die Musik ist zu laut.|音乐太吵。', { level: 'A1', topic: 'allgemein', emoji: '🔊' }),
      C.a('leise|安静的；小声的|Bitte sprich leise.|请小声说。', { level: 'A1', topic: 'allgemein', emoji: '🔈' }),
      C.v('stören|stört|hat gestört|打扰|Störe ich Sie?|我打扰您了吗？', { level: 'A1', topic: 'kommunikation' }),
      C.n('die Ruhe|—|安静|Ich brauche Ruhe.|我需要安静。', { level: 'A1', topic: 'allgemein', emoji: '🤫' })
    ],
    exercises: [
      { type: 'choice', prompt: '晚上十点后请邻居小声一点，最礼貌的是：', sentenceDe: 'Könnten Sie bitte ___ sein?', options: ['leiser', 'leise', 'lauter'], answer: 'leiser', explain: '用比较级 leiser 表示“更小声一点”，语气更委婉。' },
      { type: 'choice', prompt: '“我打扰您了吗？”正确的是：', sentenceDe: '___ ich Sie?', options: ['Störe', 'Stört', 'Stören'], answer: 'Störe', explain: 'ich 的 stören 变位是 störe。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-08', unit: 'A1-U07', level: 'A1', index: 8, minutes: 8,
    title: '家务', titleDe: 'Hausarbeit',
    objectives: ['说出家务动词', '分配家务', '说多久做一次'],
    teach: [
      { h: '家务动词', p: 'putzen（打扫）、spülen（洗碗）、waschen（洗）、aufräumen（收拾）、staubsaugen（吸尘）、bügeln（熨）。Ich putze das Bad. Wer spült heute?（今天谁洗碗？）', de: 'Am Samstag putze ich die Wohnung und wasche die Wäsche.', deZh: '周六我打扫公寓和洗衣服。' }
    ],
    words: [
      C.v('putzen|putzt|hat geputzt|打扫|Ich putze das Bad.|我打扫浴室。', { level: 'A1', topic: 'wohnen' }),
      C.v('spülen|spült|hat gespült|洗碗；冲洗|Wer spült heute?|今天谁洗碗？', { level: 'A1', topic: 'wohnen' }),
      C.v('waschen|wäscht|hat gewaschen|洗|Ich wasche die Wäsche.|我洗衣服。', { level: 'A1', topic: 'wohnen' }),
      C.v('aufräumen|räumt auf|hat aufgeräumt|收拾|Ich räume mein Zimmer auf.|我收拾房间。', { level: 'A1', topic: 'wohnen', separable: true }),
      C.v('staubsaugen|saugt staub|hat staubgesaugt|吸尘|Ich sauge samstags staub.|我周六吸尘。', { level: 'A1', topic: 'wohnen', separable: true }),
      C.v('bügeln|bügelt|hat gebügelt|熨烫|Ich bügle die Hemden.|我熨衬衫。', { level: 'A1', topic: 'wohnen' })
    ],
    exercises: [
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Ich räume heute auf.', 'Ich aufräume heute.', 'Ich räume auf heute.'], answer: 'Ich räume heute auf.', explain: '可分动词 aufräumen 的前缀放句末。' },
      { type: 'choice', prompt: '“今天谁洗碗？”正确的是：', sentenceDe: 'Wer ___ heute?', options: ['spült', 'spülen', 'spülst'], answer: 'spült', explain: 'wer 作主语时动词用第三人称单数。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-09', unit: 'A1-U07', level: 'A1', index: 9, minutes: 9,
    title: '入住', titleDe: 'Einziehen',
    objectives: ['理解租房合同关键词', '说交接钥匙', '完成入住检查'],
    teach: [
      { h: '入住流程', p: 'der Mietvertrag（租赁合同）、unterschreiben（签字）、die Schlüssel übergeben（交钥匙）、die Wohnung übernehmen（接收公寓）。入住时检查：Die Heizung funktioniert nicht.（暖气不工作。）Das Fenster ist kaputt.（窗户坏了。）', de: 'Hier sind die Schlüssel. Bitte unterschreiben Sie den Mietvertrag.', deZh: '这是钥匙。请在租赁合同上签字。' }
    ],
    words: [
      C.v('einziehen|zieht ein|ist eingezogen|搬入|Wir ziehen am Freitag ein.|我们周五搬入。', { level: 'A1', topic: 'wohnen', separable: true }),
      C.n('der Mietvertrag|die Mietverträge|租赁合同|Der Mietvertrag ist lang.|租赁合同很长。', { level: 'A1', topic: 'wohnen', emoji: '📄' }),
      C.v('unterschreiben|unterschreibt|hat unterschrieben|签字|Bitte unterschreiben Sie hier.|请在这里签字。', { level: 'A1', topic: 'buero' }),
      C.v('übergeben|übergibt|hat übergeben|移交|Der Vermieter übergibt die Schlüssel.|房东交钥匙。', { level: 'A1', topic: 'wohnen' }),
      C.n('der Vermieter|die Vermieter|房东|Der Vermieter kommt um zehn.|房东十点来。', { level: 'A1', topic: 'wohnen', emoji: '🔑' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我们周五搬入”正确的是：', sentenceDe: 'Wir ___ am Freitag ___ .', options: ['ziehen ... ein', 'einziehen ... —', 'ziehen ein ... —'], answer: 'ziehen ... ein', explain: '可分动词 einziehen：Wir ziehen am Freitag ein.。' },
      { type: 'choice', prompt: '签约时说“请在这里签字”：', sentenceDe: 'Bitte unterschreiben Sie ___ .', options: ['hier', 'hierhin', 'daher'], answer: 'hier', explain: 'hier 表示在这里。' }
    ]
  });

  C.lesson({
    id: 'A1-U07-10', unit: 'A1-U07', level: 'A1', index: 10, minutes: 10,
    title: '综合：入住任务', titleDe: 'Herausforderung: Einziehen',
    objectives: ['向房东报告问题', '约维修时间', '用礼貌语气坚持诉求'],
    teach: [
      { h: '报修三步', p: '说明问题 → 说明影响 → 请求处理。Die Heizung funktioniert nicht. Es ist kalt im Zimmer. Können Sie einen Termin machen?（暖气不工作。房间很冷。您能安排一个时间吗？）', de: 'Die Heizung funktioniert nicht. Können Sie bitte einen Termin machen?', deZh: '暖气不工作。您能安排一个预约吗？' }
    ],
    words: [
      C.v('melden|meldet|hat gemeldet|报告；登记|Ich melde den Schaden.|我报告损坏。', { level: 'A1', topic: 'wohnen' }),
      C.v('reparieren|repariert|hat repariert|修理|Können Sie das reparieren?|您能修这个吗？', { level: 'A1', topic: 'alltag' }),
      C.n('das Problem|die Probleme|问题|Wir haben ein Problem.|我们有个问题。', { level: 'A1', topic: 'allgemein', emoji: '⚠️' }),
      C.n('die Heizung|die Heizungen|暖气|Die Heizung ist kaputt.|暖气坏了。', { level: 'A1', topic: 'wohnen', art: 'heizung' }),
      C.p('Es funktioniert nicht|它不工作|Der Aufzug funktioniert nicht.|电梯不工作。', { level: 'A1', topic: 'alltag' }),
      C.p('Wann können Sie kommen?|您什么时候能来？|Wann können Sie kommen?|您什么时候能来？', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'order', prompt: '排列成报修句子。', words: ['Die', 'Heizung', 'funktioniert', 'nicht', '.'], answer: 'Die Heizung funktioniert nicht.', explain: '否定整句用 nicht，放句末。' },
      { type: 'translate', prompt: '翻译：您能安排一个预约吗？', accepted: ['Können Sie einen Termin machen?', 'Können Sie bitte einen Termin machen?'], explain: 'Termin 是阳性，第四格 einen Termin。' },
      { type: 'speak', prompt: '模拟向房东报修：说明暖气坏了、房间冷、请求预约。', de: 'Guten Tag, die Heizung funktioniert nicht. Es ist kalt im Zimmer. Können Sie einen Termin machen?', zh: '您好，暖气不工作。房间里很冷。您能安排一个预约吗？', tips: '语气礼貌但明确，不要只说“有问题”而不说具体是什么。' }
    ]
  });

  /* ===================== 单元 8 ===================== */
  C.unit({
    id: 'A1-U08', level: 'A1', index: 8, title: '健康与预约', titleDe: 'Gesundheit und Termine',
    theme: '身体、症状、医生、药店、预约电话、紧急求助与取消改约。',
    area: 'clinic',
    objectives: ['描述身体不适', '打电话预约医生', '在药店买药', '处理紧急情况']
  });

  C.lesson({
    id: 'A1-U08-01', unit: 'A1-U08', level: 'A1', index: 1, minutes: 8,
    title: '身体部位', titleDe: 'Der Körper',
    objectives: ['说出主要身体部位', '说某处疼', '使用 mir tut ... weh'],
    teach: [
      { h: '表达疼痛', p: 'Mir tut der Kopf weh.（我头疼。）Mein Kopf tut weh. 两种都自然。复数部位：Mir tun die Beine weh. 看病时说清楚位置：Hier, im Rücken.（这里，背部。）', de: 'Mir tut der Bauch weh. Mir tun die Beine weh.', deZh: '我肚子疼。我腿疼。' }
    ],
    words: [
      C.n('das Auge|die Augen|眼睛|Mein Auge ist rot.|我的眼睛红了。', { level: 'A1', topic: 'koerper', emoji: '👁️' }),
      C.n('der Arm|die Arme|手臂|Mein Arm tut weh.|我胳膊疼。', { level: 'A1', topic: 'koerper', emoji: '💪' }),
      C.n('das Bein|die Beine|腿|Das Bein ist gebrochen.|腿骨折了。', { level: 'A1', topic: 'koerper', emoji: '🦵' }),
      C.n('der Bauch|die Bäuche|肚子|Mir tut der Bauch weh.|我肚子疼。', { level: 'A1', topic: 'koerper', emoji: '🫃' }),
      C.n('der Rücken|die Rücken|背|Mein Rücken tut weh.|我背疼。', { level: 'A1', topic: 'koerper', emoji: '🔙' }),
      C.p('Mir tut ... weh|我……疼|Mir tut der Kopf weh.|我头疼。', { level: 'A1', topic: 'gesundheit' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我腿疼”正确的是：', sentenceDe: 'Mir ___ die Beine weh.', options: ['tun', 'tut', 'hat'], answer: 'tun', explain: '复数 die Beine 对应 tun。' },
      { type: 'choice', prompt: '“我头疼”最自然的是：', sentenceDe: '', options: ['Mir tut der Kopf weh.', 'Ich habe Kopf weh.', 'Mein Kopf ist weh.'], answer: 'Mir tut der Kopf weh.', explain: '固定句型：Mir tut der Kopf weh.。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-02', unit: 'A1-U08', level: 'A1', index: 2, minutes: 8,
    title: '症状', titleDe: 'Beschwerden',
    objectives: ['说出感冒症状', '说发烧与咳嗽', '向医生描述持续时间'],
    teach: [
      { h: '常见症状', p: 'Ich habe Fieber.（我发烧。）Ich huste.（我咳嗽。）Meine Nase läuft.（我流鼻涕。）Ich habe Halsschmerzen.（我喉咙痛。）Seit wann?（从什么时候开始？）Seit zwei Tagen.（两天了。）', de: 'Ich habe Husten und Fieber. Seit gestern.', deZh: '我咳嗽发烧。从昨天开始。' }
    ],
    words: [
      C.n('die Schmerzen|die Schmerzen|疼痛（复数）|Ich habe Schmerzen.|我疼。', { level: 'A1', topic: 'gesundheit', emoji: '😣' }),
      C.a('krank|生病的|Ich bin krank.|我病了。', { level: 'A1', topic: 'gesundheit', emoji: '🤒' }),
      C.n('das Fieber|—|发烧|Ich habe Fieber.|我发烧了。', { level: 'A1', topic: 'gesundheit', emoji: '🌡️' }),
      C.n('der Husten|—|咳嗽|Der Husten ist schlimm.|咳嗽很严重。', { level: 'A1', topic: 'gesundheit', emoji: '😷' }),
      C.n('der Schnupfen|—|流鼻涕|Ich habe Schnupfen.|我流鼻涕。', { level: 'A1', topic: 'gesundheit', emoji: '🤧' }),
      C.n('die Halsschmerzen|die Halsschmerzen|喉咙痛（复数）|Ich habe Halsschmerzen.|我喉咙痛。', { level: 'A1', topic: 'gesundheit', emoji: '🗣️' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我发烧了”正确的是：', sentenceDe: 'Ich habe ___ .', options: ['Fieber', 'Fieber haben', 'ein Fieber'], answer: 'Fieber', explain: 'Fieber 在此不可数，不加冠词：Ich habe Fieber.' },
      { type: 'choice', prompt: '医生问 “Seit wann?” 是问：', sentenceDe: '', options: ['从什么时候开始', '在哪里疼', '有没有保险'], answer: '从什么时候开始', explain: 'seit wann 询问持续时间起点。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-03', unit: 'A1-U08', level: 'A1', index: 3, minutes: 8,
    title: '看医生', titleDe: 'Beim Arzt',
    objectives: ['预约并进入诊室', '描述症状', '理解处方'],
    teach: [
      { h: '诊室对话', p: 'Was fehlt Ihnen?（您哪里不舒服？）Ich habe seit drei Tagen Kopfschmerzen.（我头疼三天了。）Der Arzt untersucht mich.（医生给我检查。）Ich bekomme ein Rezept.（我拿到处方。）', de: 'Was fehlt Ihnen? — Ich habe Husten und Fieber.', deZh: '您哪里不舒服？——我咳嗽发烧。' }
    ],
    words: [
      C.n('die Ärztin|die Ärztinnen|女医生|Die Ärztin untersucht mich.|女医生给我检查。', { level: 'A1', topic: 'gesundheit', emoji: '👩‍⚕️' }),
      C.n('die Praxis|die Praxen|诊所|Die Praxis öffnet um acht.|诊所八点开门。', { level: 'A1', topic: 'gesundheit', emoji: '🏥' }),
      C.v('untersuchen|untersucht|hat untersucht|检查|Der Arzt untersucht den Bauch.|医生检查腹部。', { level: 'A1', topic: 'gesundheit' }),
      C.n('das Rezept|die Rezepte|处方；食谱|Ich bekomme ein Rezept.|我拿到一张处方。', { level: 'A1', topic: 'gesundheit', emoji: '📋' }),
      C.p('Was fehlt Ihnen?|您哪里不舒服？|Was fehlt Ihnen? — Ich habe Fieber.|您哪里不舒服？——我发烧。', { level: 'A1', topic: 'gesundheit' }),
      C.p('Ich habe Kopfschmerzen|我头疼|Ich habe Kopfschmerzen.|我头疼。', { level: 'A1', topic: 'gesundheit' })
    ],
    exercises: [
      { type: 'choice', prompt: '医生说 “Was fehlt Ihnen?” 意思是：', sentenceDe: '', options: ['您哪里不舒服？', '您缺什么？', '您预约了吗？'], answer: '您哪里不舒服？', explain: '这是医生问诊的固定表达，不是问你缺什么东西。' },
      { type: 'choice', prompt: '“医生给我检查”正确的是：', sentenceDe: 'Der Arzt ___ mich.', options: ['untersucht', 'untersuchen', 'untersuche'], answer: 'untersucht', explain: '第三人称单数 untersucht。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-04', unit: 'A1-U08', level: 'A1', index: 4, minutes: 8,
    title: '药店', titleDe: 'In der Apotheke',
    objectives: ['买非处方药', '说剂量与用法', '区分处方药'],
    teach: [
      { h: '药店对话', p: 'Ich brauche etwas gegen Kopfschmerzen.（我需要治头疼的药。）Ist das rezeptfrei?（这是非处方药吗？）Wie oft nehme ich die Tablette?（这药多久吃一次？）Dreimal täglich nach dem Essen.（每天三次，饭后。）', de: 'Haben Sie etwas gegen Husten? — Ja, diesen Sirup.', deZh: '有治咳嗽的药吗？——有，这种糖浆。' }
    ],
    words: [
      C.n('das Medikament|die Medikamente|药物|Das Medikament hilft schnell.|这药见效快。', { level: 'A1', topic: 'gesundheit', emoji: '💊' }),
      C.n('die Tablette|die Tabletten|药片|Nehmen Sie eine Tablette.|吃一片药。', { level: 'A1', topic: 'gesundheit', emoji: '💊' }),
      C.n('die Salbe|die Salben|药膏|Die Salbe ist für die Haut.|这药膏是抹皮肤的。', { level: 'A1', topic: 'gesundheit', emoji: '🧴' }),
      C.a('rezeptfrei|非处方的|Das ist rezeptfrei.|这是非处方药。', { level: 'A1', topic: 'gesundheit', emoji: '🆓' }),
      C.v('einnehmen|nimmt ein|hat eingenommen|服用|Nehmen Sie die Tablette nach dem Essen ein.|饭后服药。', { level: 'A1', topic: 'gesundheit', separable: true }),
      C.p('Gute Besserung!|早日康复！|Gute Besserung!|祝您早日康复！', { level: 'A1', topic: 'gesundheit' })
    ],
    exercises: [
      { type: 'choice', prompt: '“每天三次”正确的是：', sentenceDe: '', options: ['dreimal täglich', 'drei täglich', 'dreimal Tag'], answer: 'dreimal täglich', explain: '频率表达：dreimal täglich。' },
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Nehmen Sie die Tablette nach dem Essen ein.', 'Nehmen Sie ein die Tablette nach dem Essen.', 'Sie nehmen die Tablette nach dem Essen ein.'], answer: 'Nehmen Sie die Tablette nach dem Essen ein.', explain: '祈使句以动词开头，可分前缀 ein 在句末。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-05', unit: 'A1-U08', level: 'A1', index: 5, minutes: 8,
    title: '预约电话', titleDe: 'Termin am Telefon',
    objectives: ['打电话预约', '说上午或下午', '确认姓名与保险'],
    teach: [
      { h: '电话预约', p: 'Guten Tag, ich möchte einen Termin machen.（您好，我想预约。）Haben Sie morgen vormittags Zeit?（您明天上午有空吗？）Wie ist Ihr Name? — Bao Wang. Sind Sie gesetzlich versichert?（您是法定保险吗？）', de: 'Ich möchte einen Termin bei Dr. Weber machen.', deZh: '我想预约韦伯医生。' }
    ],
    words: [
      C.a('vormittags|上午（地）|Ich habe vormittags Zeit.|我上午有时间。', { level: 'A1', topic: 'zeit', emoji: '🌤️', pos: 'adv' }),
      C.a('nachmittags|下午（地）|Nachmittags arbeite ich.|我下午工作。', { level: 'A1', topic: 'zeit', emoji: '🌇', pos: 'adv' }),
      C.v('vereinbaren|vereinbart|hat vereinbart|约定|Wir vereinbaren einen Termin.|我们约一个时间。', { level: 'A1', topic: 'zeit' }),
      C.a('gesetzlich|法定的|Ich bin gesetzlich versichert.|我有法定保险。', { level: 'A1', topic: 'gesundheit', emoji: '🛡️' }),
      C.p('Ich möchte einen Termin|我想预约|Ich möchte einen Termin machen.|我想预约。', { level: 'A1', topic: 'gesundheit' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我想预约”最自然的是：', sentenceDe: 'Ich möchte einen Termin ___ .', options: ['machen', 'nehmen', 'geben'], answer: 'machen', explain: 'einen Termin machen 是固定搭配。' },
      { type: 'choice', prompt: '“您明天上午有空吗？”正确的是：', sentenceDe: 'Haben Sie morgen ___ Zeit?', options: ['vormittags', 'Vormittag', 'am Vormittags'], answer: 'vormittags', explain: 'vormittags 是副词，表示“在上午”。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-06', unit: 'A1-U08', level: 'A1', index: 6, minutes: 8,
    title: '确认与改时间', titleDe: 'Termin bestätigen',
    objectives: ['确认预约', '礼貌改期', '听懂时间变更'],
    teach: [
      { h: '改约表达', p: 'Ich möchte den Termin verschieben.（我想改期。）Geht es auch am Freitag?（周五也可以吗？）Ich muss den Termin leider absagen.（很遗憾我得取消预约。）', de: 'Können wir den Termin auf Freitag verschieben?', deZh: '我们能把预约改到周五吗？' }
    ],
    words: [
      C.v('bestätigen|bestätigt|hat bestätigt|确认|Ich bestätige den Termin.|我确认预约。', { level: 'A1', topic: 'kommunikation' }),
      C.v('verschieben|verschiebt|hat verschoben|推迟；改期|Wir verschieben den Termin.|我们改期。', { level: 'A1', topic: 'zeit' }),
      C.v('absagen|sagt ab|hat abgesagt|取消|Ich muss den Termin absagen.|我必须取消预约。', { level: 'A1', topic: 'zeit', separable: true }),
      C.n('die Uhrzeit|die Uhrzeiten|钟点时间|Welche Uhrzeit passt Ihnen?|哪个时间对您合适？', { level: 'A1', topic: 'zeit', emoji: '🕐' }),
      C.w({ id: 'adv.natuerlich', de: 'natürlich', pos: 'adv', zh: '当然', ex: 'Natürlich können wir das ändern.', exZh: '我们当然可以改。', level: 'A1', topic: 'allgemein', emoji: '👍' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我想把预约改到周五”最自然的是：', sentenceDe: 'Können wir den Termin ___ Freitag verschieben?', options: ['auf', 'in', 'an'], answer: 'auf', explain: 'verschieben auf + 第四格表示改到某时间。' },
      { type: 'choice', prompt: '选择正确语序：', sentenceDe: '', options: ['Ich muss den Termin leider absagen.', 'Ich muss leider absagen den Termin.', 'Ich absagen muss den Termin leider.'], answer: 'Ich muss den Termin leider absagen.', explain: '情态动词第二位，可分动词 absagen 在句末保持原形。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-07', unit: 'A1-U08', level: 'A1', index: 7, minutes: 8,
    title: '求助', titleDe: 'Um Hilfe bitten',
    objectives: ['说身体很难受', '请求叫医生', '请别人重复'],
    teach: [
      { h: '求助表达', p: 'Mir geht es nicht gut.（我不舒服。）Ich brauche einen Arzt.（我需要医生。）Können Sie einen Krankenwagen rufen?（您能叫救护车吗？）Bitte sprechen Sie langsam.（请说慢一点。）', de: 'Mir geht es schlecht. Ich brauche Hilfe.', deZh: '我很不舒服。我需要帮助。' }
    ],
    words: [
      C.n('der Notruf|die Notrufe|紧急呼叫|Der Notruf ist 112.|紧急电话是112。', { level: 'A1', topic: 'gesundheit', emoji: '🚨' }),
      C.n('der Krankenwagen|die Krankenwagen|救护车|Der Krankenwagen kommt gleich.|救护车马上到。', { level: 'A1', topic: 'gesundheit', emoji: '🚑' }),
      C.p('Mir geht es schlecht|我很不舒服|Mir geht es schlecht.|我很不舒服。', { level: 'A1', topic: 'gesundheit' }),
      C.p('Ich brauche einen Arzt|我需要医生|Ich brauche einen Arzt.|我需要医生。', { level: 'A1', topic: 'gesundheit' }),
      C.p('Können Sie mir helfen?|您能帮我吗？|Können Sie mir bitte helfen?|您能帮我吗？', { level: 'A1', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'choice', prompt: '在德国紧急医疗电话是：', sentenceDe: '', options: ['112', '110', '911'], answer: '112', explain: '112 是欧洲通用急救电话；110 是德国报警电话。' },
      { type: 'choice', prompt: '“您能叫救护车吗？”正确的是：', sentenceDe: 'Können Sie einen Krankenwagen ___ ?', options: ['rufen', 'anrufen', 'holen'], answer: 'rufen', explain: 'einen Krankenwagen rufen 是“叫救护车”的常用说法。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-08', unit: 'A1-U08', level: 'A1', index: 8, minutes: 8,
    title: '紧急情况', titleDe: 'Notfall',
    objectives: ['描述紧急状况', '说头晕与呼吸困难', '在急诊说明情况'],
    teach: [
      { h: '急诊对话', p: 'Ich habe starke Schmerzen.（我疼得厉害。）Mir ist schwindelig.（我头晕。）Ich kann nicht gut atmen.（我呼吸不畅。）Es ist ein Notfall.（这是紧急情况。）', de: 'Es ist ein Notfall. Bitte rufen Sie einen Arzt!', deZh: '这是紧急情况。请叫医生！' }
    ],
    words: [
      C.n('die Notaufnahme|die Notaufnahmen|急诊室|Die Notaufnahme ist im Erdgeschoss.|急诊室在底层。', { level: 'A1', topic: 'gesundheit', emoji: '🏥' }),
      C.n('der Schwindel|—|头晕|Ich habe Schwindel.|我头晕。', { level: 'A1', topic: 'gesundheit', emoji: '💫' }),
      C.v('atmen|atmet|hat geatmet|呼吸|Ich kann nicht gut atmen.|我呼吸不畅。', { level: 'A1', topic: 'gesundheit' }),
      C.a('stark|强烈的；严重的|Ich habe starke Schmerzen.|我疼得厉害。', { level: 'A1', topic: 'gesundheit', emoji: '💥' }),
      C.p('Es ist ein Notfall|这是紧急情况|Es ist ein Notfall!|这是紧急情况！', { level: 'A1', topic: 'gesundheit' })
    ],
    exercises: [
      { type: 'choice', prompt: '“我头晕”正确的是：', sentenceDe: 'Mir ist ___ .', options: ['schwindelig', 'Schwindel', 'schwindeln'], answer: 'schwindelig', explain: 'Mir ist schwindelig. 是固定表达。' },
      { type: 'choice', prompt: '在急诊说明“我疼得厉害”：', sentenceDe: 'Ich habe ___ Schmerzen.', options: ['starke', 'stark', 'starken'], answer: 'starke', explain: '复数第四格形容词强变化：starke Schmerzen。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-09', unit: 'A1-U08', level: 'A1', index: 9, minutes: 8,
    title: '取消改约', titleDe: 'Termin absagen',
    objectives: ['礼貌取消预约', '说明原因', '提出替代时间'],
    teach: [
      { h: '取消预约', p: 'Guten Tag, ich muss meinen Termin leider absagen.（您好，很遗憾我得取消预约。）Ich bin krank.（我病了。）Können wir einen neuen Termin machen?（我们能重新约吗？）', de: 'Ich muss den Termin leider absagen, weil ich krank bin.', deZh: '很遗憾我得取消预约，因为我病了。' }
    ],
    words: [
      C.n('die Entschuldigung|die Entschuldigungen|道歉；借口|Vielen Dank für Ihr Verständnis und Entschuldigung.|感谢理解，抱歉。', { level: 'A1', topic: 'kommunikation', emoji: '🙇' }),
      C.n('der Grund|die Gründe|原因|Der Grund ist meine Krankheit.|原因是我生病了。', { level: 'A1', topic: 'allgemein', emoji: '❓' }),
      C.a('ander|另一个的|Ich brauche einen anderen Termin.|我需要另一个预约。', { level: 'A1', topic: 'allgemein', emoji: '🔄', note: '词形变化：andere/anderen/anderem' }),
      C.p('Es tut mir leid|很抱歉|Es tut mir leid, ich kann nicht kommen.|很抱歉，我来不了。', { level: 'A1', topic: 'kommunikation' }),
      C.p('Können wir einen neuen Termin machen?|我们能重新约吗？|Können wir einen neuen Termin machen?|我们能重新约吗？', { level: 'A1', topic: 'gesundheit' })
    ],
    exercises: [
      { type: 'choice', prompt: '“很抱歉，我得取消预约”最得体的是：', sentenceDe: 'Es tut mir leid, ich muss den Termin ___ .', options: ['absagen', 'abgesagt', 'absage'], answer: 'absagen', explain: '情态动词 muss 后接不定式 absagen。' },
      { type: 'choice', prompt: '说明原因时用：', sentenceDe: 'Ich muss absagen, ___ ich krank bin.', options: ['weil', 'dass', 'wenn'], answer: 'weil', explain: 'weil 引导原因从句，动词放句末。' }
    ]
  });

  C.lesson({
    id: 'A1-U08-10', unit: 'A1-U08', level: 'A1', index: 10, minutes: 10,
    title: '综合：看诊角色扮演', titleDe: 'Herausforderung: Beim Arzt',
    objectives: ['完整完成一次看诊', '准确描述症状与时间', '听懂医嘱并复述'],
    teach: [
      { h: '看诊流程', p: '挂号 → 描述症状（seit wann, wo, wie stark）→ 检查 → 诊断 → 处方 → 医嘱。听不懂时请医生写下来：Können Sie das bitte aufschreiben?', de: 'Seit wann haben Sie die Schmerzen? — Seit drei Tagen. — Nehmen Sie die Tabletten zweimal täglich.', deZh: '您疼了多久？——三天了。——每天吃两次药。' }
    ],
    words: [
      C.n('die Beschwerden|die Beschwerden|不适症状（复数）|Welche Beschwerden haben Sie?|您有哪些不适？', { level: 'A1', topic: 'gesundheit', emoji: '🩺' }),
      C.w({ id: 'prep.seit', de: 'seit', pos: 'prep', zh: '自从（持续到现在）', ex: 'Ich habe seit gestern Fieber.', exZh: '我从昨天开始发烧。', level: 'A1', topic: 'zeit', emoji: '⏳' }),
      C.a('schlimmer|更严重的|Der Husten ist schlimmer geworden.|咳嗽加重了。', { level: 'A1', topic: 'gesundheit', emoji: '⬆️' }),
      C.a('besser|更好的|Mir geht es besser.|我好些了。', { level: 'A1', topic: 'gesundheit', emoji: '⬇️' }),
      C.p('Können Sie das aufschreiben?|您能写下来吗？|Können Sie das bitte aufschreiben?|您能写下来吗？', { level: 'A1', topic: 'kommunikation' })
    ],
    dialogue: 'd.doctor',
    exercises: [
      { type: 'choice', prompt: '“我从昨天开始发烧”正确的是：', sentenceDe: 'Ich habe ___ gestern Fieber.', options: ['seit', 'vor', 'für'], answer: 'seit', explain: 'seit + 第三格表示从过去持续到现在；vor 表示过去的某个时间点。' },
      { type: 'order', prompt: '排列成医生的问题。', words: ['Seit', 'wann', 'haben', 'Sie', 'die', 'Schmerzen', '?'], answer: 'Seit wann haben Sie die Schmerzen?', explain: '疑问词开头，动词第二位。' },
      { type: 'speak', prompt: '扮演病人：说明你头疼三天、有点发烧、需要预约。', de: 'Guten Tag. Ich habe seit drei Tagen Kopfschmerzen und etwas Fieber. Ich brauche einen Termin.', zh: '您好。我头疼三天了，还有点发烧。我需要预约。', tips: 'seit drei Tagen 是“持续三天”，不要说 vor drei Tagen。' }
    ]
  });
})();
