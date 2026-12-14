/* B1 语法条目与随堂小测 */
(function () {
  var C = window.PP_CONTENT;

  C.grammar({ id: 'g.relativsatz', level: 'B1', title: '关系从句：der / die / das', lessons: ['B1-U01-01'], body: [
    { p: '关系从句用关系代词把两个句子连接起来，描述一个名词。关系代词由先行词的性和格决定：der（阳性）、die（阴性）、das（中性）、die（复数）。变位动词放在从句末尾。' },
    { table: { head: ['先行词', '关系代词', '例句'], rows: [['der Mann', 'der', 'Der Mann, der dort steht, ist mein Lehrer.'], ['die Frau', 'die', 'Die Frau, die ich sehe, heißt Anna.'], ['das Kind', 'das', 'Das Kind, das spielt, ist müde.'], ['die Kinder', 'die', 'Die Kinder, die ich kenne, sind nett.']] } },
    { de: 'Das ist die Firma, in der ich arbeite.', zh: '这就是我工作的那家公司。', tip: '介词 + 关系代词：in der、mit dem、über die 等。' }
  ] });

  C.grammar({ id: 'g.praeteritum-erzaehlen', level: 'B1', title: '过去时 Präteritum：讲述经历', lessons: ['B1-U01-08'], body: [
    { p: '叙述过去的事件、故事和经历时常用过去时（Präteritum）。规则动词加 -te：wohnen → wohnte, arbeiten → arbeitete。常用不规则动词必须背熟：sein → war, haben → hatte, können → konnte, müssen → musste, wollen → wollte.' },
    { table: { head: ['', 'sein', 'haben', 'können', 'wohnen'], rows: [['ich', 'war', 'hatte', 'konnte', 'wohnte'], ['du', 'warst', 'hattest', 'konntest', 'wohntest'], ['er/sie/es', 'war', 'hatte', 'konnte', 'wohnte'], ['wir', 'waren', 'hatten', 'konnten', 'wohnten']] } },
    { de: 'Damals wohnten wir in einem Dorf und hatten viele Freunde.', zh: '那时候我们住在一个村子里，有很多朋友。', tip: '口语里完成时更常用，但书面叙述和 sein/haben/情态动词用过去时更自然。' }
  ] });

  C.grammar({ id: 'g.passiv-prozess', level: 'B1', title: '被动语态：werden + 第二分词', lessons: ['B1-U01-05'], body: [
    { p: '被动语态强调动作本身或结果，不强调谁做的。结构：werden 的变位 + 第二分词（Partizip II）。现在时：Das Zimmer wird gereinigt. 过去时：Das Zimmer wurde gereinigt.' },
    { table: { head: ['时态', '形式', '例句'], rows: [['现在时', 'wird + Partizip II', 'Die Rechnung wird geprüft.'], ['过去时', 'wurde + Partizip II', 'Die Rechnung wurde geprüft.'], ['完成时', 'ist + Partizip II + worden', 'Die Rechnung ist geprüft worden.']] } },
    { de: 'Der Schaden wurde sofort behoben.', zh: '损坏立即被修复了。', tip: '施动者用 von + 第三格：Der Brief wurde von der Chefin unterschrieben.' }
  ] });

  C.grammar({ id: 'g.konjunktionen2', level: 'B1', title: '连接副词：deshalb / trotzdem / außerdem', lessons: ['B1-U01-09'], body: [
    { p: 'deshalb（因此）、trotzdem（尽管如此）、außerdem（此外）是连接副词，占句子第一位，变位动词紧随其后（第二位）。它们连接两个独立句子，不改变句子语序结构。' },
    { de: 'Der Zug hatte eine Panne. Deshalb kam ich zu spät.', zh: '火车出了故障。因此我迟到了。' },
    { de: 'Es war kalt. Trotzdem sind wir spazieren gegangen.', zh: '天很冷。尽管如此我们还是去散步了。', tip: 'deshalb 表结果；trotzdem 表让步；außerdem 表补充。' }
  ] });

  C.grammar({ id: 'g.konjunktiv2-gebrauch', level: 'B1', title: '虚拟式 II：hätte / wäre / würde', lessons: ['B1-U02-10'], body: [
    { p: '虚拟式 II（Konjunktiv II）用于表达愿望、假设、礼貌请求或不太可能的情况。常用形式：hätte（有）、wäre（是）、würde + 动词原形（会/将）、könnte（能）、müsste（必须）。' },
    { table: { head: ['原形', '虚拟式 II', '例句'], rows: [['haben', 'hätte', 'Ich hätte gern einen Kaffee.'], ['sein', 'wäre', 'Es wäre schön, wenn du kommst.'], ['werden', 'würde', 'Ich würde gern mitmachen.'], ['können', 'könnte', 'Könnten Sie mir helfen?']] } },
    { de: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.', zh: '如果我有更多时间，我会多读书。', tip: '礼貌请求用 Könnten Sie ...? / Würden Sie ...? 非常自然。' }
  ] });

  C.grammar({ id: 'g.indirekte-frage', level: 'B1', title: '间接问句：ob 与 W-词', lessons: ['B1-U01-07'], body: [
    { p: '把问句变成间接问句时，变位动词移到从句末尾。一般疑问句用 ob（是否）：Kommst du? → Ich frage, ob du kommst. 特殊问句保留 W-词：Wo wohnst du? → Ich weiß nicht, wo du wohnst.' },
    { table: { head: ['直接问句', '间接问句'], rows: [['Ist das richtig?', 'Ich frage, ob das richtig ist.'], ['Wann beginnt der Kurs?', 'Können Sie mir sagen, wann der Kurs beginnt?'], ['Wo ist die Haltestelle?', 'Ich weiß nicht, wo die Haltestelle ist.']] } },
    { de: 'Könnten Sie mir sagen, ob der Antrag vollständig ist?', zh: '您能告诉我申请是否完整吗？', tip: '从句中动词永远在最后：... ob der Antrag vollständig ist.' }
  ] });

  C.grammar({ id: 'g.adjektivdeklination', level: 'B1', title: '形容词变格入门（弱变化与混合变化）', lessons: ['B1-U02-05'], body: [
    { p: '形容词在名词前要加词尾，取决于冠词类型、名词的性和格。定冠词后（弱变化）：阳性/中性 -e（der gute Wein / das gute Brot），阴性/复数 -en（die gute Idee / die guten Freunde）；第四格阳性 -en（den guten Wein）。' },
    { table: { head: ['', '阳性', '阴性', '中性', '复数'], rows: [['定冠词 + 形容词', 'der gute Wein', 'die gute Idee', 'das gute Brot', 'die guten Freunde'], ['不定冠词 + 形容词', 'ein guter Wein', 'eine gute Idee', 'ein gutes Brot', 'gute Freunde'], ['第四格（阳）', 'den guten Wein', 'die gute Idee', 'das gute Brot', 'die guten Freunde']] } },
    { de: 'Eine ausgewogene Ernährung und gute Erholung sind wichtig.', zh: '均衡的饮食和良好的休息很重要。', tip: '先记住定冠词后的 -e/-en 规律，再记不定冠词后的 -er/-e/-es。' }
  ] });

  C.grammar({ id: 'g.verb-praepositionen2', level: 'B1', title: '动词 + 介词固定搭配', lessons: ['B1-U01-01'], body: [
    { p: '很多德语动词有固定介词搭配，必须连同介词和格一起记：warten auf + 第四格（等待）、sich interessieren für + 第四格（对……感兴趣）、denken an + 第四格（想到）、teilnehmen an + 第三格（参加）、sich erholen von + 第三格（从……恢复）。' },
    { table: { head: ['搭配', '例句'], rows: [['warten auf + A', 'Ich warte auf den Bus.'], ['sich interessieren für + A', 'Sie interessiert sich für Technik.'], ['denken an + A', 'Ich denke oft an meine Kindheit.'], ['teilnehmen an + D', 'Wir nehmen an der Sitzung teil.']] } },
    { de: 'Er möchte an der Fortbildung teilnehmen.', zh: '他想参加这次进修。', tip: '介词决定格；把整个搭配当作一个词块来背。' }
  ] });

  C.grammar({ id: 'g.temporale-nebensaetze', level: 'B1', title: '时间从句：als / während / nachdem / bevor', lessons: ['B1-U01-08'], body: [
    { p: '时间从句的连词放在从句句首，变位动词放在从句末尾。als 用于过去一次性的事件（Als ich Kind war, ...）；wenn 用于现在/将来或反复发生；während 表示“在……期间”；nachdem 表示“在……之后”；bevor 表示“在……之前”。' },
    { de: 'Als ich in Berlin wohnte, habe ich viele Museen besucht.', zh: '我住在柏林的时候参观了很多博物馆。' },
    { de: 'Nachdem wir die Unterlagen eingereicht hatten, bekamen wir den Bescheid.', zh: '提交材料之后，我们收到了决定书。', tip: 'als 只用于过去的一次性事件；反复发生用 wenn。' }
  ] });

  C.grammar({ id: 'g.infinitiv-zu', level: 'B1', title: '带 zu 的不定式句', lessons: ['B1-U02-01'], body: [
    { p: '在尝试、计划、希望等动词或形容词后常用带 zu 的不定式：versuchen zu（尝试）、vorhaben zu（打算）、hoffen zu（希望）、es ist wichtig zu（做……很重要）。可分动词的 zu 插在中间：aufzuhören、einzureichen。' },
    { table: { head: ['结构', '例句'], rows: [['versuchen zu', 'Wir versuchen, auf Plastik zu verzichten.'], ['vorhaben zu', 'Ich habe vor, den Antrag morgen einzureichen.'], ['es ist wichtig zu', 'Es ist wichtig, die Frist einzuhalten.']] } },
    { de: 'Es ist wichtig, eine gute Balance zu finden.', zh: '找到良好的平衡很重要。', tip: '可分动词：einreichen → einzureichen；aufstehen → aufzustehen。' }
  ] });

  C.grammarDrills['g.relativsatz'] = [
    { q: 'Das ist die Firma, ___ ich arbeite.', options: ['in der', 'in die', 'in dem'], answer: 'in der', explain: 'die Firma 是阴性，介词 in 表地点用第三格 → in der。' },
    { q: 'Der Mann, ___ dort steht, ist mein Lehrer.', options: ['der', 'die', 'das'], answer: 'der', explain: '先行词 der Mann 阳性，关系代词作主语用 der。' },
    { q: 'Die Kinder, ___ ich kenne, sind nett.', options: ['die', 'der', 'das'], answer: 'die', explain: '复数先行词的关系代词统一用 die。' }
  ];
  C.grammarDrills['g.praeteritum-erzaehlen'] = [
    { q: 'Damals ___ wir in einem Dorf.', options: ['wohnten', 'wohnen', 'wohnen wir'], answer: 'wohnten', explain: '叙述过去的经历用过去时：wohnen → wohnten。' },
    { q: 'Ich ___ gestern keine Zeit.', options: ['hatte', 'habe', 'hätte'], answer: 'hatte', explain: 'haben 的过去时第一人称是 hatte。' },
    { q: 'Als Kind ___ ich nicht schwimmen.', options: ['konnte', 'kann', 'könnte'], answer: 'konnte', explain: 'können 的过去时第三人称单数是 konnte。' }
  ];
  C.grammarDrills['g.passiv-prozess'] = [
    { q: 'Das Zimmer ___ jeden Tag gereinigt.', options: ['wird', 'werden', 'ist'], answer: 'wird', explain: '被动语态现在时：werden 变位 + 第二分词；单数主语用 wird。' },
    { q: 'Die Rechnung ___ gestern geprüft.', options: ['wurde', 'wird', 'hat'], answer: 'wurde', explain: '过去时被动：wurde + 第二分词。' },
    { q: 'Der Schaden ___ sofort behoben.', options: ['wurde', 'werden', 'wurde zu'], answer: 'wurde', explain: 'beheben 的第二分词是 behoben；过去时被动用 wurde。' }
  ];
  C.grammarDrills['g.konjunktionen2'] = [
    { q: 'Der Zug hatte eine Panne. ___ kam ich zu spät.', options: ['Deshalb', 'Trotzdem', 'Außerdem'], answer: 'Deshalb', explain: '故障导致迟到，表示结果用 Deshalb。' },
    { q: 'Es war kalt. ___ sind wir spazieren gegangen.', options: ['Trotzdem', 'Deshalb', 'Außerdem'], answer: 'Trotzdem', explain: '天冷但仍然散步，表让步用 Trotzdem。' },
    { q: 'Die Wohnung ist klein. ___ ist sie sehr hell.', options: ['Trotzdem', 'Deshalb', 'Damit'], answer: 'Trotzdem', explain: '“小”与“明亮”形成让步，用 Trotzdem；Damit 表目的。' }
  ];
  C.grammarDrills['g.konjunktiv2-gebrauch'] = [
    { q: '___ Sie mir bitte helfen?', options: ['Könnten', 'Konnten', 'Können Sie'], answer: 'Könnten', explain: '礼貌请求用 Könnten Sie ...?（虚拟式 II）。' },
    { q: 'Wenn ich mehr Zeit ___, würde ich mehr lesen.', options: ['hätte', 'habe', 'hatte'], answer: 'hätte', explain: '非现实条件句用虚拟式 II：hätte。' },
    { q: 'Es ___ schön, wenn du kommst.', options: ['wäre', 'war', 'ist'], answer: 'wäre', explain: 'wäre 是 sein 的虚拟式 II。' }
  ];
  C.grammarDrills['g.indirekte-frage'] = [
    { q: 'Ich frage, ___ das richtig ist.', options: ['ob', 'wenn', 'dass'], answer: 'ob', explain: '一般疑问句变间接问句用 ob（是否）。' },
    { q: 'Können Sie mir sagen, ___ der Kurs beginnt?', options: ['wann', 'wenn', 'ob'], answer: 'wann', explain: '原问句 Wann beginnt der Kurs? 保留 W-词 wann。' },
    { q: 'Ich weiß nicht, wo die Haltestelle ___.', options: ['ist', 'ist sie', 'sie ist'], answer: 'ist', explain: '间接问句是从句，变位动词放句末。' }
  ];
  C.grammarDrills['g.adjektivdeklination'] = [
    { q: 'Das ist ein ___ Wein.', options: ['guter', 'gute', 'gutes'], answer: 'guter', explain: '阳性第四格不定冠词 einen 后，形容词词尾 -er（ein guter Wein 作表语时阳性主格也 -er）。' },
    { q: 'Eine ___ Ernährung ist wichtig.', options: ['ausgewogene', 'ausgewogener', 'ausgewogenes'], answer: 'ausgewogene', explain: '阴性不定冠词 eine 后形容词词尾 -e。' },
    { q: 'Die ___ Freunde kommen morgen.', options: ['guten', 'gute', 'guter'], answer: 'guten', explain: '定冠词 die + 复数形容词词尾 -en。' }
  ];
  C.grammarDrills['g.verb-praepositionen2'] = [
    { q: 'Ich warte ___ den Bus.', options: ['auf', 'für', 'an'], answer: 'auf', explain: 'warten auf + 第四格是固定搭配。' },
    { q: 'Sie interessiert sich ___ Technik.', options: ['für', 'an', 'mit'], answer: 'für', explain: 'sich interessieren für + 第四格。' },
    { q: 'Wir nehmen ___ der Sitzung teil.', options: ['an', 'auf', 'bei'], answer: 'an', explain: 'teilnehmen an + 第三格：an der Sitzung。' }
  ];
  C.grammarDrills['g.temporale-nebensaetze'] = [
    { q: '___ ich Kind war, wohnten wir auf dem Land.', options: ['Als', 'Wenn', 'Während'], answer: 'Als', explain: '过去一次性事件用 als。' },
    { q: '___ wir die Unterlagen eingereicht hatten, bekamen wir den Bescheid.', options: ['Nachdem', 'Bevor', 'Während'], answer: 'Nachdem', explain: '先提交再收到决定书，用 nachdem（之后）。' },
    { q: 'Bitte waschen Sie die Hände, ___ Sie essen.', options: ['bevor', 'nachdem', 'seitdem'], answer: 'bevor', explain: '“吃饭之前”用 bevor。' }
  ];
  C.grammarDrills['g.infinitiv-zu'] = [
    { q: 'Wir versuchen, auf Plastik ___ verzichten.', options: ['zu', '—', 'um'], answer: 'zu', explain: 'versuchen + zu + 动词原形。' },
    { q: 'Ich habe vor, den Antrag morgen ___.', options: ['einzureichen', 'einreichen', 'zu einreichen'], answer: 'einzureichen', explain: '可分动词 einreichen 的 zu 插在中间：einzureichen。' },
    { q: 'Es ist wichtig, die Frist ___.', options: ['einzuhalten', 'einzuhalten zu', 'halten'], answer: 'einzuhalten', explain: '可分动词 einhalten → einzuhalten。' }
  ];
})();
