/* L0 · 发音与文字（20 课，首发全部可用） */
(function () {
  var C = window.PP_CONTENT;

  C.unit({
    id: 'L0', level: 'L0', index: 0,
    title: '声音与文字', titleDe: 'Laut und Schrift',
    theme: '字母、拼读与语调。学完能读出陌生的德语词，听懂最基本的音差别。',
    area: 'home',
    objectives: ['掌握德语字母名称与拼读规则', '区分长短元音与容易混淆的辅音', '能独立拼读 A1 生词']
  });

  /* ---------- 01 ---------- */
  C.lesson({
    id: 'L0.01', unit: 'L0', level: 'L0', index: 1, minutes: 8,
    title: '字母与名字', titleDe: 'Das Alphabet',
    objectives: ['说出德语字母的名称', '用 buchstabieren 拼出自己的名字', '认识 ä ö ü ß'],
    teach: [
      { h: '德语字母比汉语拼音多四个朋友', p: '德语有 26 个基本字母，外加 ä、ö、ü 三个变音字母和 ß（eszett）。字母名称和英语差别很大：a 读“阿”，e 读“诶”，i 读“衣”，u 读“乌”，ü 要先撮圆嘴唇再发“衣”。', de: 'A B C D E F G … ä ö ü ß', deZh: '字母名称会逐个出现在音频里' },
      { h: '拼写名字', p: '报到、订位、办手续时经常要拼名字。问句是 Wie buchstabiert man das?（这个怎么拼？）。回答时逐个念字母名称，例如 Bao：B-A-O。', de: 'Wie buchstabiert man das? — B-A-O.', deZh: '这个怎么拼？——B-A-O。' }
    ],
    words: [
      C.n('das Alphabet|die Alphabete|字母表|Das Alphabet hat 26 Buchstaben.|德语字母表有26个字母。', { level: 'L0', topic: 'lernen', emoji: '🔤' }),
      C.n('der Buchstabe|die Buchstaben|字母|Der Buchstabe B kommt nach A.|字母B在A后面。', { level: 'L0', topic: 'lernen', emoji: '🔠' }),
      C.v('buchstabieren|buchstabiert|hat buchstabiert|拼写（逐个字母念）|Bitte buchstabieren Sie Ihren Namen.|请您拼一下您的名字。', { level: 'L0', topic: 'lernen' }),
      C.n('der Name|die Namen|名字|Mein Name ist Bao.|我的名字叫Bao。', { level: 'L0', topic: 'person', emoji: '🪪' }),
      C.n('das Wort|die Wörter|单词|Das Wort ist lang.|这个单词很长。', { level: 'L0', topic: 'lernen', emoji: '💬' })
    ],
    exercises: [
      { type: 'listen', audio: 'B', prompt: '听字母名称，选出你听到的字母。', options: ['B', 'P', 'D'], answer: 'B', explain: 'B 读作 "be"，P 读作 "pe"，D 读作 "de"。德语 b 和 p 的区分在词尾特别重要。' },
      { type: 'listen', audio: 'Ü', prompt: '听变音字母，选出正确的一项。', options: ['Ü', 'U', 'Ö'], answer: 'Ü', explain: 'ü 的嘴唇撮圆，舌头位置像发 i；u 则是圆唇的“乌”。' },
      { type: 'choice', prompt: '你想请对方拼写名字，应该怎么说？', sentenceDe: 'Wie ___ man das?', options: ['buchstabiert', 'buchstabieren', 'schreibt'], answer: 'buchstabiert', explain: 'man 是第三人称单数，动词要变位：man buchstabiert。' }
    ]
  });

  /* ---------- 02 ---------- */
  C.lesson({
    id: 'L0.02', unit: 'L0', level: 'L0', index: 2, minutes: 8,
    title: '五个基本元音', titleDe: 'Die Grundvokale',
    objectives: ['发准 a e i o u 的短音', '认识元音长短会影响词义'],
    teach: [
      { h: '元音是德语发音的骨架', p: 'a、e、i、o、u 各有长短两读。短音短促、嘴部放松；长音持续更久、肌肉更紧张。汉语拼音的 a 接近德语短 a，但不是长 a。', de: 'a — e — i — o — u', deZh: '先逐个听，再跟读' },
      { h: '别用汉字谐音代替', p: '“伊”“乌”只能提示大致口型。请以示范音频的嘴形和时长为准，尤其注意 e 在词尾会弱化成轻轻的 [ə]。', de: 'Bitte — bitte', deZh: '两个词里的 i 长音与短音不同' }
    ],
    words: [
      C.n('der Tag|die Tage|白天；日子|Der Tag ist schön.|今天天气很好。', { level: 'L0', topic: 'zeit', emoji: '☀️' }),
      C.n('das Bad|die Bäder|浴室|Das Bad ist klein.|浴室很小。', { level: 'L0', topic: 'wohnen', emoji: '🛁' }),
      C.n('der See|die Seen|湖|Der See ist ruhig.|湖面很平静。', { level: 'L0', topic: 'stadt', art: 'see' }),
      C.n('das Bett|die Betten|床|Das Bett ist weich.|床很软。', { level: 'L0', topic: 'wohnen', art: 'bett' }),
      C.n('die Uhr|die Uhren|钟表|Die Uhr ist neu.|这块表是新的。', { level: 'L0', topic: 'zeit', emoji: '⏰' })
    ],
    exercises: [
      { type: 'listen', audio: 'Bett', prompt: '听单词，选出你听到的词。', options: ['Bett', 'Beet', 'Bott'], answer: 'Bett', explain: 'Bett 的 e 短而紧；Beet 是长音 e，意思是花坛。' },
      { type: 'listen', audio: 'Stadt', prompt: '听单词，选出你听到的词。', options: ['Stadt', 'Staat'], answer: 'Stadt', explain: 'Stadt（城市）的 a 短；Staat（国家）的 a 长。' }
    ]
  });

  /* ---------- 03 ---------- */
  C.lesson({
    id: 'L0.03', unit: 'L0', level: 'L0', index: 3, minutes: 8,
    title: '长短元音', titleDe: 'Lang oder kurz?',
    objectives: ['用拼写判断元音长短', '读准双写元音与双写辅音'],
    teach: [
      { h: '三条实用规则', p: '① 双写元音（aa, ee, oo）通常读长音；② 元音后跟 h 常读长音，h 本身不发音；③ 元音后紧跟两个相同辅音，元音通常读短音。这些是倾向，不是绝对规律。', de: 'Saal — Stadt — Beet — Bett', deZh: '长—短—长—短' },
      { h: '长短音会改变意思', p: 'Stadt 是城市，Staat 是国家；Bett 是床，Beet 是花坛。听辨时先听时长，再看上下文。', de: 'Wir wohnen in der Stadt.', deZh: '我们住在这座城市。' }
    ],
    words: [
      C.n('der Saal|die Säle|大厅|Der Saal ist groß.|大厅很大。', { level: 'L0', topic: 'stadt', emoji: '🏛️' }),
      C.n('die Stadt|die Städte|城市|Die Stadt ist alt.|这座城市很古老。', { level: 'L0', topic: 'stadt', art: 'stadt' }),
      C.n('das Beet|die Beete|花坛|Das Beet ist bunt.|花坛五彩缤纷。', { level: 'L0', topic: 'natur', emoji: '🌷' }),
      C.n('die Biene|die Bienen|蜜蜂|Die Biene fliegt.|蜜蜂在飞。', { level: 'L0', topic: 'natur', emoji: '🐝' }),
      C.n('die Bitte|die Bitten|请求|Eine Bitte: sprich langsam.|一个请求：请说慢一点。', { level: 'L0', topic: 'kommunikation', emoji: '🙏' })
    ],
    exercises: [
      { type: 'listen', audio: 'Beet', prompt: '听单词，选出你听到的词。', options: ['Beet', 'Bett'], answer: 'Beet', explain: 'Beet 的 e 是长音，Bett 的 e 是短音。' },
      { type: 'listen', audio: 'Staat', prompt: '听单词，选出你听到的词。', options: ['Stadt', 'Staat'], answer: 'Staat', explain: 'Staat 的 a 拉长，Stadt 的 a 短促。' }
    ]
  });

  /* ---------- 04 ---------- */
  C.lesson({
    id: 'L0.04', unit: 'L0', level: 'L0', index: 4, minutes: 8,
    title: 'a 与 ä', titleDe: 'a und ä',
    objectives: ['掌握 ä 的口型', '注意名词复数中的变音'],
    teach: [
      { h: 'ä 不是“挨”', p: 'ä 是 a 的变音，口型比 a 更扁、更靠前，接近英语 bed 里的元音。长音 ä 出现在 Häuser、Äpfel 等词里。', de: 'der Apfel — die Äpfel', deZh: '苹果（单数—复数）' }
    ],
    words: [
      C.n('der Apfel|Äpfel|苹果|Der Apfel schmeckt süß.|这个苹果很甜。', { level: 'L0', topic: 'essen', art: 'apfel' }),
      C.n('der Ball|Bälle|球|Der Ball ist rot.|球是红色的。', { level: 'L0', topic: 'freizeit', art: 'ball' }),
      C.n('das Haus|Häuser|房子|Das Haus ist alt.|这栋房子很旧。', { level: 'L0', topic: 'wohnen', art: 'haus' }),
      C.n('der Arzt|Ärzte|医生（男）|Der Arzt hilft mir.|这位医生帮助我。', { level: 'L0', topic: 'gesundheit', emoji: '🩺' }),
      C.a('schön|美丽的；好的|Das Haus ist schön.|这栋房子很漂亮。', { level: 'L0', topic: 'allgemein', emoji: '🌸' })
    ],
    exercises: [
      { type: 'listen', audio: 'Äpfel', prompt: '听复数形式，选出正确拼写。', options: ['Äpfel', 'Apfel', 'Apfeln'], answer: 'Äpfel', explain: 'Apfel 的复数是 Äpfel，a 变音为 ä，词尾加 -n。' },
      { type: 'listen', audio: 'Häuser', prompt: '听单词，选出你听到的词。', options: ['Häuser', 'Hauser', 'Haus'], answer: 'Häuser', explain: 'Haus 的复数是 Häuser，不仅有变音，词尾还有 -er。' }
    ]
  });

  /* ---------- 05 ---------- */
  C.lesson({
    id: 'L0.05', unit: 'L0', level: 'L0', index: 5, minutes: 8,
    title: 'o 与 ö', titleDe: 'o und ö',
    objectives: ['区分圆唇的 o 与 ö', '会读 ö 的长短音'],
    teach: [
      { h: 'ö 的关键是“嘴圆、舌前”', p: '先摆出 o 的圆唇，再把舌头往前抬，就得到 ö。不要读成“欧”。长短规则和 a 一样：Sohn 长，Sonne 短。', de: 'Sohn — Sonne — schön', deZh: '儿子—太阳—美' }
    ],
    words: [
      C.n('die Sonne|die Sonnen|太阳|Die Sonne scheint.|阳光灿烂。', { level: 'L0', topic: 'natur', art: 'sonne' }),
      C.n('das Ohr|die Ohren|耳朵|Mein Ohr tut weh.|我的耳朵疼。', { level: 'L0', topic: 'koerper', emoji: '👂' }),
      C.v('hören|hört|hat gehört|听|Ich höre Musik.|我在听音乐。', { level: 'L0', topic: 'kommunikation' }),
      C.n('der Kopf|die Köpfe|头|Der Kopf tut weh.|头疼。', { level: 'L0', topic: 'koerper', emoji: '🙂' }),
      C.v('können|kann|hat gekonnt|能，会|Ich kann Deutsch sprechen.|我会说德语。', { level: 'L0', topic: 'allgemein' })
    ],
    exercises: [
      { type: 'listen', audio: 'schön', prompt: '听单词，选出你听到的词。', options: ['schön', 'schon', 'Sohn'], answer: 'schön', explain: 'schön 里的 ö 圆唇靠前；schon 是“已经”，Sohn 是“儿子”。' },
      { type: 'listen', audio: 'Sonne', prompt: '听单词，选出你听到的词。', options: ['Sonne', 'Sohn'], answer: 'Sonne', explain: 'Sonne 的 o 短，Sohn 的 o 长。' }
    ]
  });

  /* ---------- 06 ---------- */
  C.lesson({
    id: 'L0.06', unit: 'L0', level: 'L0', index: 6, minutes: 8,
    title: 'u 与 ü', titleDe: 'u und ü',
    objectives: ['掌握 ü 的撮口音', '区分 Buch/Bücher 一类变音复数'],
    teach: [
      { h: 'ü 是中文“鱼”的元音，但要更圆', p: '汉语拼音 ü（如“女”）与德语 ü 很接近，这是中文母语者的优势。注意德语 ü 在长音时更紧张、更持久。', de: 'fünf — über — müde', deZh: '五—关于—累' }
    ],
    words: [
      C.n('die Mutter|Mütter|母亲|Meine Mutter wohnt in China.|我妈妈住在中国。', { level: 'L0', topic: 'familie', art: 'mutter' }),
      C.n('das Buch|Bücher|书|Das Buch ist interessant.|这本书很有趣。', { level: 'L0', topic: 'lernen', art: 'buch' }),
      C.n('die Tür|Türen|门|Die Tür ist offen.|门开着。', { level: 'L0', topic: 'wohnen', art: 'tuer' }),
      C.n('der Fuß|Füße|脚|Mein Fuß tut weh.|我的脚疼。', { level: 'L0', topic: 'koerper', emoji: '🦶' }),
      C.a('müde|累的|Ich bin müde.|我累了。', { level: 'L0', topic: 'allgemein', emoji: '😴' })
    ],
    exercises: [
      { type: 'listen', audio: 'Bücher', prompt: '听复数形式，选出正确拼写。', options: ['Bücher', 'Bucher', 'Bucher'], answer: 'Bücher', explain: 'Buch 的复数是 Bücher：u 变音为 ü，并加 -er。' },
      { type: 'listen', audio: 'Tür', prompt: '听单词，选出你听到的词。', options: ['Tür', 'Tier', 'Uhr'], answer: 'Tür', explain: 'Tür 是门；Tier 是动物；Uhr 是钟表。三个词的元音都不同。' }
    ]
  });

  /* ---------- 07 ---------- */
  C.lesson({
    id: 'L0.07', unit: 'L0', level: 'L0', index: 7, minutes: 8,
    title: '辅音与送气', titleDe: 'Konsonanten und Aspiration',
    objectives: ['区分 p/t/k 的送气', '读准 b/d/g 的不送气音'],
    teach: [
      { h: '德语清辅音通常送气', p: 'p、t、k 在重读音节开头常有明显送气，像汉语“怕、他、卡”的声母。b、d、g 则不送气，声带振动较弱。可以用一张纸放在嘴前：读 p/t/k 时纸会动，读 b/d/g 时几乎不动。', de: 'Papa — Tante — Kaffee', deZh: '爸爸—阿姨—咖啡' }
    ],
    words: [
      C.n('der Kaffee|die Kaffees|咖啡|Der Kaffee ist heiß.|咖啡很烫。', { level: 'L0', topic: 'essen', art: 'kaffee' }),
      C.n('der Tee|die Tees|茶|Ich trinke Tee.|我喝茶。', { level: 'L0', topic: 'essen', art: 'tee' }),
      C.n('das Papier|die Papiere|纸|Das Papier ist weiß.|纸是白色的。', { level: 'L0', topic: 'buero', emoji: '📄' }),
      C.n('der Kuchen|die Kuchen|蛋糕|Der Kuchen ist lecker.|蛋糕很好吃。', { level: 'L0', topic: 'essen', art: 'kuchen' }),
      C.n('die Tante|die Tanten|阿姨；姑妈|Meine Tante kommt.|我阿姨要来。', { level: 'L0', topic: 'familie', emoji: '👩' })
    ],
    exercises: [
      { type: 'listen', audio: 'Kaffee', prompt: '听单词，选出你听到的词。', options: ['Kaffee', 'Gaffee', 'Kafee'], answer: 'Kaffee', explain: 'Kaffee 开头的 k 要送气，中间是双写 f，元音 a 短。' },
      { type: 'listen', audio: 'Tee', prompt: '听单词，选出你听到的词。', options: ['Tee', 'De'], answer: 'Tee', explain: 'Tee 的 t 送气，D 不送气。' }
    ]
  });

  /* ---------- 08 ---------- */
  C.lesson({
    id: 'L0.08', unit: 'L0', level: 'L0', index: 8, minutes: 8,
    title: 'b/p · d/t · g/k', titleDe: 'Stimmlose und stimmhafte Paare',
    objectives: ['听辨三组爆破音', '注意到词尾清化现象'],
    teach: [
      { h: '同一张嘴型，两种声带状态', p: 'b–p、d–t、g–k 的口型相同，区别在送气与声带振动。德语词尾的 b、d、g 会清化，听起来接近 p、t、k：Tag 像“塔克”，Rad 像“拉特”。', de: 'Tag — Rad — Korb', deZh: '日子—车轮—篮子' }
    ],
    words: [
      C.n('das Rad|die Räder|车轮；自行车|Das Rad ist kaputt.|车轮坏了。', { level: 'L0', topic: 'verkehr', art: 'fahrrad' }),
      C.n('der Tag|die Tage|日子|Guten Tag!|你好！', { level: 'L0', topic: 'zeit', emoji: '📅', id: 'n.tag' }),
      C.n('der Berg|die Berge|山|Der Berg ist hoch.|这座山很高。', { level: 'L0', topic: 'natur', art: 'berg' }),
      C.n('der Korb|die Körbe|篮子|Der Korb ist voll.|篮子满了。', { level: 'L0', topic: 'alltag', emoji: '🧺' }),
      C.v('geben|gibt|hat gegeben|给|Gib mir bitte das Buch.|请把书给我。', { level: 'L0', topic: 'alltag' })
    ],
    exercises: [
      { type: 'listen', audio: 'Rad', prompt: '听单词，选出你听到的词。', options: ['Rad', 'Rat', 'Ratte'], answer: 'Rad', explain: 'Rad 词尾 d 清化，听起来接近 t；Rat 是“建议”，拼写不同。' },
      { type: 'listen', audio: 'Berg', prompt: '听单词，选出你听到的词。', options: ['Berg', 'Berk', 'Werk'], answer: 'Berg', explain: 'Berg 词尾 g 清化，接近 k，但拼写是 g。' }
    ]
  });

  /* ---------- 09 ---------- */
  C.lesson({
    id: 'L0.09', unit: 'L0', level: 'L0', index: 9, minutes: 8,
    title: '词尾清化', titleDe: 'Auslautverhärtung',
    objectives: ['理解词尾 b/d/g/s 的清化', '在拼写时保留原字母'],
    teach: [
      { h: '听起来变了，拼写不变', p: '词尾或音节尾的 b、d、g、s 会清化：Kind 听起来像 “Kint”，Hund 像 “Hunt”，Haus 的 s 像 “ss”。但拼写仍写 b/d/g/s，不能按读音改字母。', de: 'Kind — Kinder / Hund — Hunde', deZh: '孩子—孩子们 / 狗—狗（复数）' }
    ],
    words: [
      C.n('das Kind|die Kinder|孩子|Das Kind spielt.|孩子在玩。', { level: 'L0', topic: 'familie', art: 'kind' }),
      C.n('der Hund|die Hunde|狗|Der Hund ist freundlich.|这只狗很友善。', { level: 'L0', topic: 'tier', art: 'hund' }),
      C.n('der Weg|die Wege|路|Der Weg ist lang.|路很长。', { level: 'L0', topic: 'verkehr', emoji: '🛣️' }),
      C.n('das Haus|Häuser|房子|Das Haus ist grün.|这栋房子是绿色的。', { level: 'L0', topic: 'wohnen', art: 'haus', id: 'n.haus' }),
      C.n('der Freund|die Freunde|朋友（男）|Mein Freund wohnt hier.|我朋友住在这里。', { level: 'L0', topic: 'person', emoji: '🧑' })
    ],
    exercises: [
      { type: 'listen', audio: 'Kind', prompt: '听单词，选出正确拼写。', options: ['Kind', 'Kint', 'Kient'], answer: 'Kind', explain: '虽然词尾 d 听起来像 t，拼写仍然写 d。' },
      { type: 'listen', audio: 'Hund', prompt: '听单词，选出正确拼写。', options: ['Hund', 'Hunt', 'Hundt'], answer: 'Hund', explain: 'Hund 的词尾 d 清化，但拼写保持 d。' }
    ]
  });

  /* ---------- 10 ---------- */
  C.lesson({
    id: 'L0.10', unit: 'L0', level: 'L0', index: 10, minutes: 8,
    title: 's · z · ß', titleDe: 's, z und ß',
    objectives: ['区分清音 s 与浊音 z', '知道 ß 的使用场景'],
    teach: [
      { h: 's 可以读两种音', p: 's 在词首元音前通常读浊音 [z]，如 Sonne、sieben；在其他位置常读清音 [s]，如 Haus、was。ß 永远读清音 [s]，用在长元音或双元音之后：Straße、heißen、groß。', de: 'Sonne — Haus — Straße', deZh: '太阳—房子—街道' },
      { h: '瑞士没有 ß', p: '瑞士德语用 ss 代替 ß。看到 Strasse 不要以为是错拼，那是地区规范。', de: 'Straße (DE) — Strasse (CH)', deZh: '德国写法—瑞士写法' }
    ],
    words: [
      C.n('die Sonne|die Sonnen|太阳|Die Sonne ist warm.|太阳很暖。', { level: 'L0', topic: 'natur', art: 'sonne', id: 'n.sonne' }),
      C.n('die Rose|die Rosen|玫瑰|Die Rose ist rot.|玫瑰是红色的。', { level: 'L0', topic: 'natur', art: 'rose' }),
      C.n('die Straße|die Straßen|街道|Die Straße ist leer.|街上空无一人。', { level: 'L0', topic: 'stadt', art: 'strasse' }),
      C.a('groß|大的|Das Haus ist groß.|这房子很大。', { level: 'L0', topic: 'allgemein', emoji: '📏' }),
      C.v('heißen|heißt|hat geheißen|名叫|Ich heiße Bao.|我叫Bao。', { level: 'L0', topic: 'person' })
    ],
    exercises: [
      { type: 'listen', audio: 'Straße', prompt: '听单词，选出正确拼写。', options: ['Straße', 'Strasse', 'Schtraße'], answer: 'Straße', explain: '德国标准写法用 ß；瑞士写法可用 Strasse。' },
      { type: 'listen', audio: 'Sonne', prompt: '听词首的 s，选出你听到的词。', options: ['Sonne', 'Zonne', 'Sonnen'], answer: 'Sonne', explain: '词首 s 在元音前读浊音 [z]，但拼写是 s，不是 z。' }
    ]
  });

  /* ---------- 11 ---------- */
  C.lesson({
    id: 'L0.11', unit: 'L0', level: 'L0', index: 11, minutes: 9,
    title: 'ich-Laut 与 ach-Laut', titleDe: 'Ich-Laut und Ach-Laut',
    objectives: ['区分 [ç] 与 [x]', '知道它们由前面的元音决定'],
    teach: [
      { h: '一个 ch，两种读法', p: '在 i、e、ä、ö、ü、ei、eu 之后，ch 读软腭化的 [ç]（“希”的感觉），如 ich、nicht、Milch、Bücher；在 a、o、u、au 之后读 [x]（“赫”的感觉），如 Bach、Nacht、Buch、auch。', de: 'ich — Buch — Milch — Nacht', deZh: '我—书—牛奶—夜晚' },
      { h: '不要读成汉语的 x 或 h', p: '[ç] 不是汉语拼音 x，气流更宽；[x] 也不是汉语 h，摩擦位置更靠后。先慢速体会气流，再加速。', de: 'nicht — noch', deZh: '不—还' }
    ],
    words: [
      C.n('die Milch|die Milchsorten|牛奶|Die Milch ist kalt.|牛奶是凉的。', { level: 'L0', topic: 'essen', art: 'milch' }),
      C.n('die Nacht|die Nächte|夜晚|Die Nacht ist still.|夜晚很安静。', { level: 'L0', topic: 'zeit', art: 'nacht' }),
      C.n('das Buch|Bücher|书|Das Buch liegt auf dem Tisch.|书在桌上。', { level: 'L0', topic: 'lernen', art: 'buch', id: 'n.buch' }),
      C.n('der Bach|die Bäche|小溪|Der Bach ist kalt.|小溪很凉。', { level: 'L0', topic: 'natur', emoji: '🏞️' }),
      C.v('lachen|lacht|hat gelacht|笑|Wir lachen zusammen.|我们一起笑。', { level: 'L0', topic: 'kommunikation', emoji: '😄' })
    ],
    exercises: [
      { type: 'listen', audio: 'Buch', prompt: '听单词，判断 ch 的读法。', options: ['ach-Laut [x]', 'ich-Laut [ç]'], answer: 'ach-Laut [x]', explain: 'Buch 里 ch 前面是 u，所以读 [x]。' },
      { type: 'listen', audio: 'Milch', prompt: '听单词，判断 ch 的读法。', options: ['ich-Laut [ç]', 'ach-Laut [x]'], answer: 'ich-Laut [ç]', explain: 'Milch 里 ch 前面是 l，紧邻的前元音 i 决定读 [ç]。' },
      { type: 'listen', audio: 'Nacht', prompt: '听单词，选出你听到的词。', options: ['Nacht', 'Nicht', 'Nocht'], answer: 'Nacht', explain: 'Nacht 的 a 是短音，ch 读 [x]；nicht 是“不”。' }
    ]
  });

  /* ---------- 12 ---------- */
  C.lesson({
    id: 'L0.12', unit: 'L0', level: 'L0', index: 12, minutes: 8,
    title: 'sch · sp · st', titleDe: 'sch, sp und st',
    objectives: ['读准 sch [ʃ]', '掌握词首 sp/st 读 [ʃp]/[ʃt] 的规则'],
    teach: [
      { h: 'sch 是一个音', p: 'sch 读 [ʃ]，类似汉语“诗”但嘴唇更前。sp 在词首读 [ʃp]，st 在词首读 [ʃt]：Sport、Stadt、sprechen、Straße。词中或词尾则保持 [sp]/[st]：Fenster、Westen。', de: 'Sport — Stadt — Fenster', deZh: '运动—城市—窗户' }
    ],
    words: [
      C.n('die Schule|die Schulen|学校|Die Schule beginnt um acht.|学校八点开始上课。', { level: 'L0', topic: 'lernen', art: 'schule' }),
      C.n('der Sport|die Sportarten|运动|Sport ist gesund.|运动有益健康。', { level: 'L0', topic: 'freizeit', emoji: '🏃' }),
      C.n('die Stadt|die Städte|城市|Die Stadt ist laut.|这座城市很吵。', { level: 'L0', topic: 'stadt', art: 'stadt', id: 'n.stadt' }),
      C.n('der Stuhl|die Stühle|椅子|Der Stuhl ist bequem.|这把椅子很舒服。', { level: 'L0', topic: 'wohnen', art: 'stuhl' }),
      C.v('sprechen|spricht|hat gesprochen|说|Sprichst du Deutsch?|你说德语吗？', { level: 'L0', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'listen', audio: 'Stadt', prompt: '听词首，选出正确读音。', options: ['[ʃt]', '[st]'], answer: '[ʃt]', explain: '词首 st 读 [ʃt]；词中如 Fenster 才读 [st]。' },
      { type: 'listen', audio: 'sprechen', prompt: '听词首，选出正确读音。', options: ['[ʃp]', '[sp]'], answer: '[ʃp]', explain: '词首 sp 读 [ʃp]。' }
    ]
  });

  /* ---------- 13 ---------- */
  C.lesson({
    id: 'L0.13', unit: 'L0', level: 'L0', index: 13, minutes: 9,
    title: 'r 的常见读法', titleDe: 'Das R',
    objectives: ['认识小舌音与舌颤音两种标准', '掌握词尾 -er 的弱化'],
    teach: [
      { h: '没有唯一的“标准 r”', p: '德语 r 在音节开头常见两种标准实现：小舌擦音 [ʁ]（喉部轻微摩擦）和舌颤音 [r]（舌尖颤动）。德国北部更常见前者，南部、奥地利与瑞士更常见后者。两种都可接受，不必强迫自己换成某一种。', de: 'rot — Bruder — Straße', deZh: '红—兄弟—街道' },
      { h: '词尾 -er 弱化成 [ɐ]', p: '在词尾 -er 中，r 通常不发音，变成轻轻的低元音，如 Lehrer、Vater、Bäcker，听起来像“-a”。不要把词尾 r 读得很重。', de: 'Lehrer — Vater — Bäcker', deZh: '老师—父亲—面包师' }
    ],
    words: [
      C.n('der Lehrer|die Lehrer|老师（男）|Der Lehrer erklärt die Grammatik.|老师讲解语法。', { level: 'L0', topic: 'beruf', art: 'lehrer' }),
      C.n('der Bruder|die Brüder|兄弟|Mein Bruder ist Student.|我哥哥是大学生。', { level: 'L0', topic: 'familie', art: 'bruder' }),
      C.n('die Straße|die Straßen|街道|Die Straße ist breit.|这条街很宽。', { level: 'L0', topic: 'stadt', art: 'strasse', id: 'n.strasse' }),
      C.v('hören|hört|hat gehört|听|Hör bitte zu!|请听好！', { level: 'L0', topic: 'kommunikation', id: 'v.hoeren' }),
      C.a('rot|红色的|Die Tür ist rot.|门是红色的。', { level: 'L0', topic: 'farben', art: 'rot' })
    ],
    exercises: [
      { type: 'listen', audio: 'Lehrer', prompt: '听词尾，选出你听到的读法。', options: ['词尾 -er 弱化为 [ɐ]', '词尾 r 清楚颤动'], answer: '词尾 -er 弱化为 [ɐ]', explain: 'Lehrer 的 -er 词尾弱化，r 不单独发音。' },
      { type: 'listen', audio: 'rot', prompt: '听词首 r，选出你听到的类型（示例为小舌音）。', options: ['小舌擦音 [ʁ]', '舌尖颤音 [r]'], answer: '小舌擦音 [ʁ]', explain: '示范采用常见的小舌擦音；舌尖颤音同样标准。' }
    ]
  });

  /* ---------- 14 ---------- */
  C.lesson({
    id: 'L0.14', unit: 'L0', level: 'L0', index: 14, minutes: 8,
    title: 'ei 与 ie', titleDe: 'ei und ie',
    objectives: ['读准 ei [aɪ]', '读准 ie [iː]'],
    teach: [
      { h: '顺序决定读音', p: 'ei 读“爱”的音 [aɪ]：Wein、Zeit、eins。ie 读长音 i [iː]：Bier、Liebe、sieben。记法：先写 e 后写 i，就读 e 的音；先 i 后 e，读长 i。', de: 'Wein — Bier / Zeit — sieben', deZh: '葡萄酒—啤酒 / 时间—七' }
    ],
    words: [
      C.n('der Wein|die Weine|葡萄酒|Der Wein ist trocken.|这葡萄酒是干的。', { level: 'L0', topic: 'essen', art: 'wein' }),
      C.n('die Zeit|die Zeiten|时间|Ich habe keine Zeit.|我没有时间。', { level: 'L0', topic: 'zeit', emoji: '⏳' }),
      C.n('das Bier|die Biere|啤酒|Ein Bier, bitte.|请来一杯啤酒。', { level: 'L0', topic: 'essen', art: 'bier' }),
      C.n('die Liebe|die Lieben|爱|Liebe ist wichtig.|爱很重要。', { level: 'L0', topic: 'gefuehle', emoji: '❤️' }),
      C.num('eins|一|Ich habe eins.|我有一个。', { level: 'L0', topic: 'zahlen' }),
      C.num('sieben|七|Sieben Tage sind eine Woche.|七天是一周。', { level: 'L0', topic: 'zahlen' })
    ],
    exercises: [
      { type: 'listen', audio: 'Bier', prompt: '听单词，选出你听到的词。', options: ['Bier', 'Beer', 'Bür'], answer: 'Bier', explain: 'ie 读长音 [iː]。' },
      { type: 'listen', audio: 'Wein', prompt: '听单词，选出你听到的词。', options: ['Wein', 'Wien', 'Weihn'], answer: 'Wein', explain: 'Wein 是葡萄酒，Wien 是维也纳，读音相近但元音长度与拼写不同。' }
    ]
  });

  /* ---------- 15 ---------- */
  C.lesson({
    id: 'L0.15', unit: 'L0', level: 'L0', index: 15, minutes: 8,
    title: 'eu · äu · au', titleDe: 'eu, äu und au',
    objectives: ['读准双元音 au [aʊ]', '读准 eu/äu [ɔʏ]'],
    teach: [
      { h: '两个滑动双元音', p: 'au 从 a 滑向 u，像“奥”：Haus、Baum、auch。eu 和 äu 读音相同，从 o 滑向 ü，接近“欧”但更圆：heute、Leute、Häuser。', de: 'Haus — heute — Häuser', deZh: '房子—今天—房子（复数）' }
    ],
    words: [
      C.n('der Baum|die Bäume|树|Der Baum ist groß.|这棵树很大。', { level: 'L0', topic: 'natur', art: 'baum' }),
      C.n('die Maus|die Mäuse|老鼠|Die Maus ist klein.|老鼠很小。', { level: 'L0', topic: 'tier', emoji: '🐭' }),
      C.n('das Feuer|die Feuer|火|Das Feuer brennt.|火在燃烧。', { level: 'L0', topic: 'natur', emoji: '🔥' }),
      C.n('die Leute|die Leute|人们|Viele Leute warten.|很多人等着。', { level: 'L0', topic: 'gesellschaft', emoji: '👥' }),
      C.v('träumen|träumt|hat geträumt|做梦|Ich träume von Deutschland.|我梦想去德国。', { level: 'L0', topic: 'gefuehle' }),
      C.p('heute|今天|Heute ist Montag.|今天是星期一。', { level: 'L0', topic: 'zeit', emoji: '📆' })
    ],
    exercises: [
      { type: 'listen', audio: 'Häuser', prompt: '听单词，选出你听到的词。', options: ['Häuser', 'Hauser', 'Häuserin'], answer: 'Häuser', explain: 'Häuser 的 äu 读 [ɔʏ]，与 eu 同音。' },
      { type: 'listen', audio: 'Baum', prompt: '听单词，选出你听到的词。', options: ['Baum', 'Bamm', 'Beim'], answer: 'Baum', explain: 'Baum 的 au 是滑动双元音。' }
    ]
  });

  /* ---------- 16 ---------- */
  C.lesson({
    id: 'L0.16', unit: 'L0', level: 'L0', index: 16, minutes: 9,
    title: '辅音组合与音节', titleDe: 'Konsonantencluster',
    objectives: ['读出多辅音组合', '按音节拆分生词'],
    teach: [
      { h: '辅音群不要加元音', p: '德语允许音节开头有多个辅音：Schwein、Strand、Fisch、Tisch。读的时候不要把每个辅音都读成一个音节，也不要在中间加“呃”。先慢速连起来，再自然读出。', de: 'Fisch — Tisch — Schiff — Schwein', deZh: '鱼—桌子—船—猪' },
      { h: '分音节帮助拼读', p: '把生词按音节拆开：Schü-ler、Bru-der、Fens-ter。先读每个音节，再合成整词。', de: 'Schüler — Bruder — Fenster', deZh: '学生—兄弟—窗户' }
    ],
    words: [
      C.n('der Fisch|die Fische|鱼|Der Fisch schwimmt.|鱼在游。', { level: 'L0', topic: 'tier', art: 'fisch' }),
      C.n('der Tisch|die Tische|桌子|Das Buch liegt auf dem Tisch.|书在桌上。', { level: 'L0', topic: 'wohnen', art: 'tisch' }),
      C.n('das Schiff|die Schiffe|船|Das Schiff kommt an.|船靠岸了。', { level: 'L0', topic: 'verkehr', emoji: '🚢' }),
      C.n('der Schüler|die Schüler|学生（男）|Der Schüler lernt Deutsch.|这个学生在学德语。', { level: 'L0', topic: 'lernen', emoji: '🧑‍🎓' }),
      C.n('das Fenster|die Fenster|窗户|Das Fenster ist offen.|窗户开着。', { level: 'L0', topic: 'wohnen', art: 'fenster' })
    ],
    exercises: [
      { type: 'listen', audio: 'Fenster', prompt: '听单词，选出你听到的词。', options: ['Fenster', 'Fester', 'Fensterin'], answer: 'Fenster', explain: 'Fenster 中间是 nst 三个辅音，不要漏读 n。' },
      { type: 'listen', audio: 'Schüler', prompt: '听单词，选出正确拼写。', options: ['Schüler', 'Schuller', 'Schuhler'], answer: 'Schüler', explain: 'Schüler 的 ü 是变音，词尾 -er 弱化。' }
    ]
  });

  /* ---------- 17 ---------- */
  C.lesson({
    id: 'L0.17', unit: 'L0', level: 'L0', index: 17, minutes: 8,
    title: '弱读与词尾', titleDe: 'Schwache Endungen',
    objectives: ['读准词尾 -e / -en / -er', '避免把弱化元音读得太重'],
    teach: [
      { h: '词尾的 e 很轻', p: '词尾 -e 读轻声 [ə]，如 Blume、bitte；-en 读 [ən]，如 Blumen、haben；-er 读 [ɐ]，如 Lehrer。中文母语者容易把每个音节读得一样重，德语需要“重音在前、词尾收紧”。', de: 'Blume — Blumen — Lehrer', deZh: '花—花（复数）—老师' }
    ],
    words: [
      C.n('die Blume|die Blumen|花|Die Blume ist schön.|这朵花很美。', { level: 'L0', topic: 'natur', art: 'blume' }),
      C.n('die Lehrerin|die Lehrerinnen|老师（女）|Die Lehrerin ist freundlich.|这位女老师很友好。', { level: 'L0', topic: 'beruf', emoji: '👩‍🏫' }),
      C.v('haben|hat|hat gehabt|有|Ich habe ein Buch.|我有一本书。', { level: 'L0', topic: 'allgemein' }),
      C.v('machen|macht|hat gemacht|做|Was machst du?|你在做什么？', { level: 'L0', topic: 'allgemein' }),
      C.v('kommen|kommt|ist gekommen|来|Ich komme aus China.|我来自中国。', { level: 'L0', topic: 'person' })
    ],
    exercises: [
      { type: 'listen', audio: 'Blumen', prompt: '听单词，选出你听到的词。', options: ['Blumen', 'Blume', 'Blumenen'], answer: 'Blumen', explain: 'Blume 的复数是 Blumen，词尾 -en 很轻。' },
      { type: 'listen', audio: 'haben', prompt: '听单词，选出正确拼写。', options: ['haben', 'habben', 'hapen'], answer: 'haben', explain: 'haben 只有一个 b，词尾 -en 弱化。' }
    ]
  });

  /* ---------- 18 ---------- */
  C.lesson({
    id: 'L0.18', unit: 'L0', level: 'L0', index: 18, minutes: 9,
    title: '词重音', titleDe: 'Wortakzent',
    objectives: ['掌握德语本土词的重音规律', '识别外来词的重音位置'],
    teach: [
      { h: '本土词多在第一音节', p: '大多数德语本土词重读第一个音节：LEH-rer、TA-sche、MOR-gen。带不可分前缀（be-、ge-、ver-、ent-、er-）的动词重音在后：beSUchen、verSTEhen、erZÄHlen。', de: 'LEHRER — besuchen — verstehen', deZh: '老师—拜访—理解' },
      { h: '外来词常靠后', p: '来自法语、拉丁语、希腊语的词常在最后或倒数第二音节重读：BanaNE、HoTEL、MuSIK、TeleFON、UniversiTÄT。', de: 'Banane — Hotel — Musik — Universität', deZh: '香蕉—酒店—音乐—大学' }
    ],
    words: [
      C.n('die Banane|die Bananen|香蕉|Die Banane ist gelb.|香蕉是黄色的。', { level: 'L0', topic: 'essen', art: 'banane' }),
      C.n('das Hotel|die Hotels|酒店|Das Hotel ist zentral.|这家酒店在市中心。', { level: 'L0', topic: 'reise', art: 'hotel' }),
      C.n('die Musik|die Musiken|音乐|Ich höre Musik.|我在听音乐。', { level: 'L0', topic: 'freizeit', emoji: '🎵' }),
      C.n('das Telefon|die Telefone|电话|Das Telefon klingelt.|电话在响。', { level: 'L0', topic: 'kommunikation', emoji: '☎️' }),
      C.v('verstehen|versteht|hat verstanden|理解|Ich verstehe das nicht.|我不明白这个。', { level: 'L0', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'listen', audio: 'Banane', prompt: '听单词，重音落在哪个音节？', options: ['第二个音节 -na-', '第一个音节 Ba-'], answer: '第二个音节 -na-', explain: 'Banane 是外来词，重音在第二音节：ba-NA-ne。' },
      { type: 'listen', audio: 'verstehen', prompt: '听单词，重音落在哪里？', options: ['前缀 ver-', '词干 -steh-'], answer: '词干 -steh-', explain: '不可分前缀 ver- 不重读。' }
    ]
  });

  /* ---------- 19 ---------- */
  C.lesson({
    id: 'L0.19', unit: 'L0', level: 'L0', index: 19, minutes: 9,
    title: '句子语调', titleDe: 'Satzmelodie',
    objectives: ['用降调读陈述句', '用升调读一般疑问句'],
    teach: [
      { h: '三种最基本的语调', p: '陈述句通常末尾降调：Ich wohne in Berlin. ↘ 特殊疑问句（W-问句）也降调：Wo wohnst du? ↘ 一般疑问句（是/否问句）末尾升调：Sprichst du Deutsch? ↗ 语调错了，意思可能听起来像在质疑对方。', de: 'Ich wohne in Berlin. / Wo wohnst du? / Sprichst du Deutsch?', deZh: '陈述降调 / 特殊疑问降调 / 一般疑问升调' }
    ],
    words: [
      C.n('die Frage|die Fragen|问题|Ich habe eine Frage.|我有一个问题。', { level: 'L0', topic: 'kommunikation', emoji: '❓' }),
      C.n('die Antwort|die Antworten|回答|Die Antwort ist richtig.|答案正确。', { level: 'L0', topic: 'kommunikation', emoji: '💡' }),
      C.n('der Satz|die Sätze|句子|Der Satz ist lang.|这个句子很长。', { level: 'L0', topic: 'lernen', emoji: '📝' }),
      C.p('Wie bitte?|请再说一遍？|Wie bitte? Ich habe dich nicht verstanden.|请再说一遍？我没听懂。', { level: 'L0', topic: 'kommunikation' }),
      C.p('Sprichst du Deutsch?|你说德语吗？|Sprichst du Deutsch? — Ja, ein bisschen.|你说德语吗？——会一点。', { level: 'L0', topic: 'kommunikation' })
    ],
    exercises: [
      { type: 'listen', audio: 'Sprichst du Deutsch?', prompt: '听句子，判断语调。', options: ['一般疑问句，末尾升调', '陈述句，末尾降调'], answer: '一般疑问句，末尾升调', explain: '动词开头的是一般疑问句，通常用升调。' },
      { type: 'listen', audio: 'Ich wohne in Berlin.', prompt: '听句子，判断语调。', options: ['陈述句，末尾降调', '疑问句，末尾升调'], answer: '陈述句，末尾降调', explain: '陈述句以主语开头、动词第二位，末尾降调。' }
    ]
  });

  /* ---------- 20 ---------- */
  C.lesson({
    id: 'L0.20', unit: 'L0', level: 'L0', index: 20, minutes: 10,
    title: '综合拼读听辨', titleDe: 'Lesen und Hören',
    objectives: ['独立拼读 A1 生词', '在听辨中综合运用长短音与辅音规则'],
    teach: [
      { h: '把规则用起来', p: '看到生词先找元音：是长是短？再看辅音组合：sch、sp、st、ch 怎么读？最后确定重音。读完后用音频核对，不要依赖汉字谐音。', de: 'Schlüssel — Brötchen — Übung — Glück', deZh: '钥匙—小面包—练习—幸运' }
    ],
    words: [
      C.n('der Schlüssel|die Schlüssel|钥匙|Wo ist mein Schlüssel?|我的钥匙在哪儿？', { level: 'L0', topic: 'alltag', art: 'schluessel' }),
      C.n('das Brötchen|die Brötchen|小面包|Ich kaufe zwei Brötchen.|我买两个小面包。', { level: 'L0', topic: 'essen', art: 'broetchen' }),
      C.n('die Übung|die Übungen|练习|Die Übung ist leicht.|这个练习很简单。', { level: 'L0', topic: 'lernen', emoji: '✍️' }),
      C.n('das Glück|das Glück|幸运|Viel Glück!|祝你好运！', { level: 'L0', topic: 'gefuehle', emoji: '🍀' }),
      C.n('der Käse|die Käse|奶酪|Der Käse ist lecker.|奶酪很好吃。', { level: 'L0', topic: 'essen', art: 'kaese' }),
      C.n('der Fußball|die Fußbälle|足球|Fußball ist beliebt.|足球很受欢迎。', { level: 'L0', topic: 'freizeit', emoji: '⚽' })
    ],
    exercises: [
      { type: 'listen', audio: 'Schlüssel', prompt: '听单词，选出你听到的词。', options: ['Schlüssel', 'Schlussel', 'Schlüsser'], answer: 'Schlüssel', explain: 'Schlüssel 两个音节，重音在第一音节，ü 是短音变音。' },
      { type: 'listen', audio: 'Brötchen', prompt: '听单词，选出正确拼写。', options: ['Brötchen', 'Brotchen', 'Brötschen'], answer: 'Brötchen', explain: 'ö 是变音，-chen 是 diminutive 后缀，读 [ç]。' },
      { type: 'choice', prompt: '你想请对方再说慢一点，最自然的是：', sentenceDe: 'Können Sie bitte ___ sprechen?', options: ['langsamer', 'langsam', 'schneller'], answer: 'langsamer', explain: '比较级 langsamer 表示“更慢一点”，是礼貌请求。' }
    ]
  });
})();
