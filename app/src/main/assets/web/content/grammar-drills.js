/* 语法随堂小测（原创题目，配合语法工坊使用；按语法条目 id 索引） */
(function () {
  var C = window.PP_CONTENT;
  C.grammarDrills = C.grammarDrills || {};

  C.grammarDrills['g.artikel'] = [
    { q: '___ Apfel ist rot.', options: ['Der', 'Die', 'Das'], answer: 'Der', explain: 'Apfel 是阳性名词：der Apfel。' },
    { q: '___ Schule ist groß.', options: ['Der', 'Die', 'Das'], answer: 'Die', explain: 'Schule 是阴性名词：die Schule。' },
    { q: '___ Buch liegt auf dem Tisch.', options: ['Der', 'Die', 'Das'], answer: 'Das', explain: 'Buch 是中性名词：das Buch。' }
  ];
  C.grammarDrills['g.plural'] = [
    { q: 'der Tisch → die ___', options: ['Tische', 'Tischen', 'Tischer'], answer: 'Tische', explain: '很多阳性/中性名词复数加 -e：die Tische。' },
    { q: 'die Frau → die ___', options: ['Frauen', 'Fraue', 'Fraus'], answer: 'Frauen', explain: 'die Frau 的复数是 die Frauen。' },
    { q: 'das Buch → die ___', options: ['Bücher', 'Buchs', 'Buchen'], answer: 'Bücher', explain: 'das Buch 变音加 -er：die Bücher。' }
  ];
  C.grammarDrills['g.sein-haben'] = [
    { q: 'Ich ___ Studentin.', options: ['bin', 'bist', 'ist'], answer: 'bin', explain: 'sein 的第一人称单数是 bin。' },
    { q: 'Er ___ einen Bruder.', options: ['hat', 'habe', 'hast'], answer: 'hat', explain: 'haben 的第三人称单数是 hat。' },
    { q: 'Wir ___ aus China.', options: ['sind', 'seid', 'ist'], answer: 'sind', explain: 'sein 的第一人称复数是 sind。' }
  ];
  C.grammarDrills['g.praesens'] = [
    { q: 'Du ___ Deutsch.', options: ['sprichst', 'spreche', 'spricht'], answer: 'sprichst', explain: 'sprechen 的 du 形式是 sprichst（e→i）。' },
    { q: 'Er ___ gern Fußball.', options: ['spielt', 'spielst', 'spielen'], answer: 'spielt', explain: '规则动词第三人称单数加 -t：spielt。' },
    { q: 'Ihr ___ in Berlin.', options: ['wohnt', 'wohne', 'wohnen'], answer: 'wohnt', explain: 'wohnen 的 ihr 形式是 wohnt。' }
  ];
  C.grammarDrills['g.v2'] = [
    { q: '选择正确语序：', options: ['Ich gehe heute ins Kino.', 'Ich heute gehe ins Kino.', 'Heute ich gehe ins Kino.'], answer: 'Ich gehe heute ins Kino.', explain: '陈述句中变位动词永远在第二位。' },
    { q: '选择正确语序：', options: ['Heute gehe ich ins Kino.', 'Heute ich gehe ins Kino.', 'Heute gehe ins Kino ich.'], answer: 'Heute gehe ich ins Kino.', explain: '时间状语放句首时，动词仍在第二位，主语在其后。' },
    { q: '选择正确语序：', options: ['Morgen arbeitet er nicht.', 'Morgen er arbeitet nicht.', 'Morgen arbeitet nicht er.'], answer: 'Morgen arbeitet er nicht.', explain: '变位动词第二位，否定词 nicht 靠后。' }
  ];
  C.grammarDrills['g.frage'] = [
    { q: '___ heißt du?', options: ['Wie', 'Was', 'Wo'], answer: 'Wie', explain: '问名字用 Wie heißt du?。' },
    { q: '___ kommst du? — Aus China.', options: ['Woher', 'Wohin', 'Wo'], answer: 'Woher', explain: 'woher 问来源；wohin 问去向；wo 问地点。' },
    { q: '___ Sie Kaffee? — Ja, gern.', options: ['Möchten', 'Möchtet', 'Möchte'], answer: 'Möchten', explain: '对 Sie 的变位是 möchten。' }
  ];
  C.grammarDrills['g.negation'] = [
    { q: 'Ich habe ___ Zeit.', options: ['keine', 'nicht', 'kein'], answer: 'keine', explain: 'Zeit 是阴性名词，第四格否定用 keine。' },
    { q: 'Das ist ___ mein Buch.', options: ['nicht', 'kein', 'keine'], answer: 'nicht', explain: '否定整个“是我的书”用 nicht。' },
    { q: 'Er trinkt ___ Kaffee.', options: ['keinen', 'keine', 'nicht'], answer: 'keinen', explain: 'der Kaffee 第四格用 keinen。' }
  ];
  C.grammarDrills['g.akkusativ'] = [
    { q: 'Ich sehe ___ Mann.', options: ['den', 'der', 'dem'], answer: 'den', explain: '阳性名词第四格冠词是 den。' },
    { q: 'Sie kauft ___ Tasche.', options: ['eine', 'ein', 'einen'], answer: 'eine', explain: 'die Tasche 第四格用 eine。' },
    { q: 'Wir haben ___ Hund.', options: ['einen', 'ein', 'eine'], answer: 'einen', explain: 'der Hund 第四格用 einen。' }
  ];
  C.grammarDrills['g.dativ'] = [
    { q: 'Ich helfe ___ Mann.', options: ['dem', 'den', 'der'], answer: 'dem', explain: 'helfen 接第三格；der Mann 的第三格是 dem。' },
    { q: 'Das Buch gehört ___ Frau.', options: ['der', 'die', 'das'], answer: 'der', explain: 'gehören 接第三格；die Frau 的第三格是 der。' },
    { q: 'Ich fahre mit ___ Bus.', options: ['dem', 'den', 'der'], answer: 'dem', explain: 'mit 后接第三格；der Bus 的第三格是 dem。' }
  ];
  C.grammarDrills['g.modal'] = [
    { q: 'Ich ___ Deutsch sprechen.', options: ['kann', 'kannst', 'können'], answer: 'kann', explain: 'können 的 ich 形式是 kann。' },
    { q: 'Du ___ zu Hause bleiben.', options: ['musst', 'muss', 'müssen'], answer: 'musst', explain: 'müssen 的 du 形式是 musst。' },
    { q: 'Wir ___ ins Kino gehen.', options: ['wollen', 'will', 'willst'], answer: 'wollen', explain: 'wollen 的 wir 形式是 wollen。' }
  ];
  C.grammarDrills['g.trennbar'] = [
    { q: 'Ich stehe um sieben Uhr ___.', options: ['auf', 'an', 'aus'], answer: 'auf', explain: 'aufstehen 是可分动词，前缀 auf 放句末。' },
    { q: 'Er ruft mich morgen ___.', options: ['an', 'auf', 'mit'], answer: 'an', explain: 'anrufen 是可分动词：ruft ... an。' },
    { q: '选择正确句子：', options: ['Ich kaufe im Supermarkt ein.', 'Ich einkaufe im Supermarkt.', 'Ich kaufe ein im Supermarkt.'], answer: 'Ich kaufe im Supermarkt ein.', explain: 'einkaufen 可分，前缀 ein 放在句末。' }
  ];
  C.grammarDrills['g.perfekt'] = [
    { q: 'Ich ___ gestern gearbeitet.', options: ['habe', 'bin', 'hat'], answer: 'habe', explain: 'arbeiten 用 haben 作助动词：ich habe gearbeitet。' },
    { q: 'Er ___ nach Berlin gefahren.', options: ['ist', 'hat', 'bin'], answer: 'ist', explain: 'fahren 表示位移，完成时用 sein。' },
    { q: 'Wir ___ einen Film gesehen.', options: ['haben', 'sind', 'habt'], answer: 'haben', explain: 'sehen 用 haben 作助动词。' }
  ];
  C.grammarDrills['g.komparativ'] = [
    { q: 'Berlin ist ___ als München.', options: ['größer', 'groß', 'am größten'], answer: 'größer', explain: '比较级用 -er + als：größer als。' },
    { q: 'Das ist das ___ Restaurant in der Stadt.', options: ['beste', 'gut', 'besser'], answer: 'beste', explain: '最高级前加 am 或定冠词 + -ste：das beste。' },
    { q: 'Der Zug ist ___ als der Bus.', options: ['schneller', 'schnell', 'schnellste'], answer: 'schneller', explain: 'schnell 的比较级是 schneller。' }
  ];
  C.grammarDrills['g.weil'] = [
    { q: 'Ich bleibe zu Hause, ___ ich krank bin.', options: ['weil', 'dass', 'wenn'], answer: 'weil', explain: 'weil 表示原因，从句动词移到句末。' },
    { q: 'Ich weiß, ___ du Recht hast.', options: ['dass', 'weil', 'wenn'], answer: 'dass', explain: 'dass 引导宾语从句，动词在句末。' },
    { q: '___ es regnet, nehme ich einen Schirm mit.', options: ['Wenn', 'Weil', 'Dass'], answer: 'Wenn', explain: 'wenn 表示“如果/当……时”。' }
  ];
  C.grammarDrills['g.adjektiv'] = [
    { q: 'ein ___ Haus', options: ['großes', 'groß', 'große'], answer: 'großes', explain: '中性单数不定冠词后形容词加 -es：ein großes Haus。' },
    { q: 'die ___ Frau', options: ['junge', 'junger', 'junges'], answer: 'junge', explain: '阴性单数定冠词后形容词加 -e：die junge Frau。' },
    { q: 'der ___ Mann', options: ['alte', 'alter', 'altes'], answer: 'alte', explain: '阳性单数定冠词后形容词加 -e：der alte Mann。' }
  ];
  C.grammarDrills['g.reflexiv'] = [
    { q: 'Ich freue ___ auf den Urlaub.', options: ['mich', 'mir', 'dich'], answer: 'mich', explain: 'sich freuen 是反身动词，第一人称用 mich。' },
    { q: 'Er interessiert ___ für Musik.', options: ['sich', 'ihm', 'ihn'], answer: 'sich', explain: 'sich interessieren für 中的反身代词第三人称是 sich。' },
    { q: 'Wir treffen ___ um acht Uhr.', options: ['uns', 'euch', 'sich'], answer: 'uns', explain: 'sich treffen 第一人称复数用 uns。' }
  ];
  C.grammarDrills['g.imperativ'] = [
    { q: '___ Sie bitte langsam!', options: ['Sprechen', 'Sprich', 'Spricht'], answer: 'Sprechen', explain: '对 Sie 的命令式用动词原形 + Sie：Sprechen Sie ...。' },
    { q: '___ mir bitte! (du)', options: ['Hilf', 'Hilfst', 'Hilft'], answer: 'Hilf', explain: 'helfen 的 du 命令式去掉词尾 -st：Hilf mir!。' },
    { q: '___ das Fenster! (du)', options: ['Öffne', 'Öffnest', 'Öffnet'], answer: 'Öffne', explain: '规则动词 du 命令式可加 -e：Öffne das Fenster!。' }
  ];
  C.grammarDrills['g.praeteritum'] = [
    { q: 'Gestern ___ ich zu Hause.', options: ['war', 'bin', 'hatte'], answer: 'war', explain: 'sein 的过去时第一人称是 war。' },
    { q: 'Als Kind ___ er viele Bücher.', options: ['hatte', 'war', 'hat'], answer: 'hatte', explain: 'haben 的过去时第三人称是 hatte。' },
    { q: 'Früher ___ sie nicht schwimmen.', options: ['konnte', 'kann', 'könnte'], answer: 'konnte', explain: 'können 的过去时第三人称是 konnte。' }
  ];
  C.grammarDrills['g.perfekt-hilfsverben'] = [
    { q: 'Ich ___ nach Hause gegangen.', options: ['bin', 'habe', 'ist'], answer: 'bin', explain: 'gehen 表示方向移动，完成时用 sein。' },
    { q: 'Sie ___ einen Kuchen gebacken.', options: ['hat', 'ist', 'haben'], answer: 'hat', explain: 'backen 用 haben 作助动词。' },
    { q: 'Wir ___ in Berlin geblieben.', options: ['sind', 'haben', 'seid'], answer: 'sind', explain: 'bleiben 表示位置持续，完成时用 sein。' }
  ];
  C.grammarDrills['g.konjunktionen'] = [
    { q: 'Ich möchte Tee ___ Kaffee.', options: ['oder', 'aber', 'denn'], answer: 'oder', explain: 'oder 表示“或者”。' },
    { q: 'Er ist müde, ___ er arbeitet weiter.', options: ['aber', 'und', 'oder'], answer: 'aber', explain: 'aber 表示转折“但是”。' },
    { q: 'Ich nehme den Bus, ___ es regnet.', options: ['denn', 'aber', 'oder'], answer: 'denn', explain: 'denn 连接原因，但后面仍是正常语序。' }
  ];
  C.grammarDrills['g.ordinalzahlen'] = [
    { q: 'Heute ist der ___ (1.) Mai.', options: ['erste', 'ein', 'erst'], answer: 'erste', explain: '第一的序数词是 erste。' },
    { q: 'Am ___ (3.) Tag fahre ich ab.', options: ['dritten', 'drei', 'dritter'], answer: 'dritten', explain: 'am + 第三格：am dritten Tag。' },
    { q: 'Der ___ (5.) Stock ist oben.', options: ['fünfte', 'fünf', 'fünften'], answer: 'fünfte', explain: 'der fünfte Stock 表示五楼。' }
  ];
  C.grammarDrills['g.adverbien-zeit'] = [
    { q: 'Ich fahre ___ mit dem Bus. (每天)', options: ['täglich', 'plötzlich', 'selten'], answer: 'täglich', explain: 'täglich = 每天。' },
    { q: 'Er kommt ___ (经常) zu spät.', options: ['oft', 'selten', 'nie'], answer: 'oft', explain: 'oft = 经常；selten = 很少；nie = 从不。' },
    { q: '___ esse ich Frühstück. (早上)', options: ['Morgens', 'Morgen', 'Abends'], answer: 'Morgens', explain: 'morgens 作副词表示“每天早上/在早晨”。' }
  ];
})();
