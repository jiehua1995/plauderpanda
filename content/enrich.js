/* 词卡搭配与联想记忆（原创内容）
 * 为高频词补充：常见搭配（collocations）、反义 / 易混（opposite）、词族联想（family）。
 * 在学习词卡的揭示阶段展示；语境题解析也会带出首条常见搭配。
 */
(function () {
  var C = window.PP_CONTENT;
  if (!C || !C.enrich) return;

  C.enrich('n.alphabet', {
    collocations: ['das Alphabet lernen|学习字母表', 'das Alphabet aufsagen|背诵字母表'],
    family: ['der Buchstabe|字母', 'buchstabieren|拼写（逐个字母念）', 'alphabetisch|按字母顺序的']
  });
  C.enrich('n.buchstabe', {
    collocations: ['einen Buchstaben schreiben|写一个字母', 'Groß- und Kleinbuchstaben|大小写字母'],
    family: ['das Alphabet|字母表', 'buchstabieren|拼写', 'der Großbuchstabe|大写字母']
  });
  C.enrich('v.buchstabieren', {
    collocations: ['den Namen buchstabieren|拼写名字', 'Buchstabieren Sie das bitte.|请您拼一下。'],
    family: ['der Buchstabe|字母', 'das Alphabet|字母表']
  });
  C.enrich('n.name', {
    collocations: ['Wie ist Ihr Name?|您叫什么名字？', 'mein Name ist ...|我的名字是……', 'den Namen buchstabieren|拼写名字'],
    family: ['der Familienname|姓', 'der Vorname|名', 'namens|名叫']
  });
  C.enrich('n.wort', {
    collocations: ['ein Wort buchstabieren|拼写一个词', 'ein Wort verstehen|理解一个词', 'mit anderen Worten|换句话说'],
    family: ['das Wörterbuch|词典', 'der Wortschatz|词汇量', 'wörtlich|字面上的']
  });
  C.enrich('n.termin', {
    collocations: ['einen Termin machen|预约一个时间', 'einen Termin vereinbaren|约定一个时间', 'einen Termin absagen|取消预约'],
    opposite: ['die Verspätung|迟到，延误'],
    family: ['vereinbaren|约定', 'die Vereinbarung|约定，协议']
  });
  C.enrich('n.zeit', {
    collocations: ['Zeit haben|有时间', 'sich Zeit nehmen|花时间', 'keine Zeit haben|没时间'],
    opposite: ['die Eile|匆忙'],
    family: ['zeitig|及时的', 'rechtzeitig|按时，及时']
  });
  C.enrich('n.geld', {
    collocations: ['Geld verdienen|挣钱', 'Geld sparen|存钱', 'Geld ausgeben|花钱', 'Geld abheben|取钱'],
    family: ['das Kleingeld|零钱', 'das Trinkgeld|小费', 'das Taschengeld|零花钱']
  });
  C.enrich('n.arzt', {
    collocations: ['zum Arzt gehen|去看医生', 'einen Termin beim Arzt machen|预约医生', 'einen Arzt aufsuchen|就医'],
    family: ['die Ärztin|女医生', 'die Praxis|诊所', 'der Hausarzt|家庭医生']
  });
  C.enrich('n.bahnhof', {
    collocations: ['am Bahnhof ankommen|到达火车站', 'zum Bahnhof gehen|去火车站', 'am Bahnhof warten|在火车站等'],
    family: ['der Zug|火车', 'die Bahn|铁路；列车', 'das Gleis|铁轨，站台']
  });
  C.enrich('n.zug', {
    collocations: ['den Zug nehmen|坐火车', 'in den Zug einsteigen|上火车', 'den Zug verpassen|错过火车'],
    opposite: ['der Bus|公共汽车'],
    family: ['abfahren|出发，开出', 'der Anzug|西装', 'anziehen|穿上；吸引']
  });
  C.enrich('n.flughafen', {
    collocations: ['am Flughafen ankommen|到达机场', 'zum Flughafen fahren|去机场', 'vom Flughafen abholen|去机场接'],
    family: ['das Flugzeug|飞机', 'der Flug|航班，飞行', 'fliegen|飞']
  });
  C.enrich('n.wohnung', {
    collocations: ['eine Wohnung mieten|租一套公寓', 'eine Wohnung suchen|找房子', 'die Miete bezahlen|付房租'],
    family: ['die Miete|房租', 'mieten|租用', 'der Mieter|租客', 'die Mietwohnung|出租公寓']
  });
  C.enrich('n.zimmer', {
    collocations: ['ein Zimmer reservieren|预订一个房间', 'ein Zimmer aufräumen|整理房间'],
    family: ['das Schlafzimmer|卧室', 'das Wohnzimmer|客厅', 'das Arbeitszimmer|书房']
  });
  C.enrich('n.kueche', {
    collocations: ['in der Küche kochen|在厨房做饭', 'die Küche putzen|打扫厨房'],
    family: ['der Kühlschrank|冰箱', 'der Herd|炉灶', 'kochen|做饭；煮']
  });
  C.enrich('n.haus', {
    collocations: ['nach Hause gehen|回家', 'zu Hause sein|在家', 'ein Haus bauen|盖房子'],
    family: ['die Hausaufgabe|家庭作业', 'der Hausarzt|家庭医生', 'die Hausnummer|门牌号']
  });
  C.enrich('n.tuer', {
    collocations: ['die Tür öffnen|开门', 'an die Tür klopfen|敲门', 'die Tür schließen|关门'],
    family: ['die Haustür|大门', 'der Türgriff|门把手']
  });
  C.enrich('n.tisch', {
    collocations: ['am Tisch sitzen|坐在桌旁', 'den Tisch decken|摆餐桌', 'den Tisch abräumen|收拾餐桌'],
    family: ['der Schreibtisch|书桌', 'das Tablett|托盘']
  });
  C.enrich('n.stuhl', {
    collocations: ['auf dem Stuhl sitzen|坐在椅子上', 'sich auf den Stuhl setzen|坐到椅子上'],
    family: ['der Sessel|扶手椅', 'die Bank|长椅']
  });
  C.enrich('n.handy', {
    collocations: ['das Handy laden|给手机充电', 'das Handy ausschalten|关手机', 'am Handy sein|在打电话；在玩手机'],
    family: ['der Akku|电池', 'die SIM-Karte|SIM 卡']
  });
  C.enrich('n.computer', {
    collocations: ['am Computer arbeiten|用电脑工作', 'den Computer einschalten|开电脑', 'den Computer ausschalten|关电脑'],
    family: ['die Tastatur|键盘', 'der Bildschirm|屏幕', 'die Datei|文件']
  });
  C.enrich('n.brot', {
    collocations: ['ein Stück Brot|一块面包', 'frisches Brot|新鲜面包', 'Brot backen|烤面包'],
    family: ['das Brötchen|小面包', 'die Bäckerei|面包店', 'backen|烘烤']
  });
  C.enrich('n.apfel', {
    collocations: ['einen Apfel essen|吃一个苹果', 'einen Apfel schälen|削苹果皮'],
    family: ['der Apfelkuchen|苹果蛋糕', 'der Apfelsaft|苹果汁']
  });
  C.enrich('n.buch', {
    collocations: ['ein Buch lesen|读一本书', 'ein Buch aufschlagen|翻开一本书'],
    family: ['die Bücherei|图书馆', 'das Bücherregal|书架', 'der Buchstabe|字母']
  });
  C.enrich('n.wasser', {
    collocations: ['Wasser trinken|喝水', 'ein Glas Wasser|一杯水', 'Wasser kochen|烧水'],
    family: ['das Mineralwasser|矿泉水', 'wässrig|水分多的']
  });
  C.enrich('n.kaffee', {
    collocations: ['einen Kaffee bestellen|点一杯咖啡', 'Kaffee mit Milch|加奶咖啡', 'Kaffee kochen|煮咖啡'],
    family: ['die Kaffeemaschine|咖啡机', 'die Kaffeetasse|咖啡杯']
  });
  C.enrich('n.krankenhaus', {
    collocations: ['ins Krankenhaus kommen|住院', 'im Krankenhaus arbeiten|在医院工作'],
    family: ['der Krankenwagen|救护车', 'krank|生病的', 'die Krankenversicherung|医疗保险']
  });
  C.enrich('n.krankenwagen', {
    collocations: ['den Krankenwagen rufen|叫救护车', 'mit dem Krankenwagen fahren|乘救护车'],
    family: ['krank|生病的', 'das Krankenhaus|医院']
  });
  C.enrich('n.gehalt', {
    collocations: ['das Gehalt bekommen|领工资', 'ein gutes Gehalt verdienen|挣一份好工资'],
    opposite: ['der Lohn|工资（按小时/计件）'],
    family: ['bezahlen|支付', 'die Bezahlung|报酬']
  });
  C.enrich('n.trinkgeld', {
    collocations: ['Trinkgeld geben|给小费', 'Trinkgeld in bar|现金小费'],
    family: ['das Trinkgeld = Geld für den Service|给服务员的小费', 'das Geld|钱']
  });
  C.enrich('n.alltag', {
    collocations: ['im Alltag|在日常生活中', 'den Alltag organisieren|安排日常生活'],
    family: ['täglich|每天的', 'alltäglich|日常的']
  });
  C.enrich('n.freizeit', {
    collocations: ['Freizeit haben|有空闲时间', 'in der Freizeit|在空闲时间', 'Freizeit gestalten|安排闲暇'],
    opposite: ['die Arbeitszeit|工作时间'],
    family: ['die freie Zeit|自由时间', 'frei|自由的；空闲的']
  });
  C.enrich('n.geburtstag', {
    collocations: ['Geburtstag haben|过生日', 'zum Geburtstag gratulieren|祝贺生日', 'Alles Gute zum Geburtstag!|生日快乐！'],
    family: ['die Geburt|出生', 'geboren|出生的', 'gratulieren|祝贺']
  });
  C.enrich('n.wochenende', {
    collocations: ['am Wochenende|在周末', 'schönes Wochenende!|周末愉快！'],
    family: ['die Woche|星期，周', 'das Ende|结束']
  });
  C.enrich('n.morgen', {
    collocations: ['am Morgen|在早上', 'Guten Morgen!|早上好', 'morgen früh|明天早上'],
    family: ['morgens|每天早上', 'der Vormittag|上午']
  });
  C.enrich('n.abend', {
    collocations: ['am Abend|在晚上', 'Guten Abend!|晚上好', 'heute Abend|今晚'],
    family: ['abends|每天晚上', 'der Feierabend|下班']
  });
  C.enrich('n.nacht', {
    collocations: ['in der Nacht|在夜里', 'Gute Nacht!|晚安', 'die ganze Nacht|整夜'],
    family: ['nachts|在夜里', 'die Nachtruhe|夜间安静']
  });
  C.enrich('n.tag', {
    collocations: ['am Tag|在白天', 'jeden Tag|每天', 'Guten Tag!|你好', 'eines Tages|有一天'],
    family: ['täglich|每天的', 'der Geburtstag|生日', 'der Feiertag|法定假日']
  });
  C.enrich('n.woche', {
    collocations: ['diese Woche|这周', 'nächste Woche|下周', 'pro Woche|每周'],
    family: ['wöchentlich|每周的', 'das Wochenende|周末']
  });
  C.enrich('n.monat', {
    collocations: ['pro Monat|每月', 'letzten Monat|上个月', 'im nächsten Monat|下个月'],
    family: ['monatlich|每月的']
  });
  C.enrich('n.jahr', {
    collocations: ['pro Jahr|每年', 'letztes Jahr|去年', 'im nächsten Jahr|明年', 'Ich bin ... Jahre alt.|我……岁。'],
    family: ['jährlich|每年的', 'das Jahresende|年末']
  });
  C.enrich('n.stunde', {
    collocations: ['eine Stunde dauern|持续一小时', 'pro Stunde|每小时', 'die Sprechstunde|接待时间'],
    family: ['stündlich|每小时的', 'die Uhr|钟表']
  });
  C.enrich('n.minute', {
    collocations: ['in einer Minute|一分钟后', 'pro Minute|每分钟', 'fünf Minuten zu Fuß|步行五分钟'],
    family: ['die Uhrzeit|钟点时间']
  });
  C.enrich('n.familie', {
    collocations: ['eine Familie gründen|组建家庭', 'mit der Familie essen|和家人吃饭'],
    family: ['der Familienstand|婚姻状况', 'das Familienfest|家庭聚会', 'familienfreundlich|适合家庭的']
  });
  C.enrich('n.freund', {
    collocations: ['ein guter Freund|好朋友', 'Freunde treffen|见朋友', 'enge Freunde|密友'],
    family: ['die Freundin|女性朋友', 'die Freundschaft|友谊', 'freundlich|友好的']
  });
  C.enrich('n.schule', {
    collocations: ['zur Schule gehen|上学', 'in die Schule gehen|去学校', 'die Schule besuchen|就读'],
    family: ['der Schüler|男学生', 'die Schülerin|女学生', 'die Schulaufgabe|学校作业']
  });
  C.enrich('n.lehrer', {
    collocations: ['Lehrer werden|成为老师', 'den Lehrer fragen|问老师'],
    family: ['die Lehrerin|女老师', 'lehren|教', 'der Unterricht|课程，授课']
  });
  C.enrich('n.wetter', {
    collocations: ['gutes Wetter|好天气', 'schlechtes Wetter|坏天气', 'Wie ist das Wetter?|天气怎么样？'],
    family: ['das Gewitter|雷雨', 'sonnig|晴朗的', 'regnerisch|多雨的']
  });
  C.enrich('n.sonne', {
    collocations: ['Die Sonne scheint.|阳光照耀。', 'in der Sonne sitzen|坐在阳光下'],
    family: ['sonnig|晴朗的', 'die Sonnenbrille|太阳镜', 'der Sonnenschein|阳光']
  });
  C.enrich('n.regen', {
    collocations: ['starker Regen|大雨', 'in den Regen kommen|淋雨'],
    family: ['regnen|下雨', 'regnerisch|多雨的', 'der Regenschirm|雨伞']
  });
  C.enrich('n.schnee', {
    collocations: ['Es schneit.|下雪了。', 'tiefer Schnee|厚厚的雪'],
    family: ['schneien|下雪', 'weiß wie Schnee|洁白如雪']
  });

  C.enrich('v.arbeiten', {
    collocations: ['als Lehrer arbeiten|当老师工作', 'bei einer Firma arbeiten|在一家公司工作', 'Überstunden machen|加班'],
    opposite: ['sich erholen|休息，恢复'],
    family: ['die Arbeit|工作', 'der Arbeitgeber|雇主', 'der Arbeitnehmer|雇员', 'arbeitslos|失业的']
  });
  C.enrich('v.wohnen', {
    collocations: ['in einer Wohnung wohnen|住在公寓里', 'zur Miete wohnen|租房住', 'allein wohnen|独居'],
    family: ['die Wohnung|公寓', 'der Wohnort|居住地', 'gewohnt|习惯了的']
  });
  C.enrich('v.trinken', {
    collocations: ['Wasser trinken|喝水', 'einen Kaffee trinken|喝杯咖啡', 'etwas trinken gehen|去喝一杯'],
    family: ['das Getränk|饮料', 'der Trank|饮品']
  });
  C.enrich('v.kaufen', {
    collocations: ['einkaufen gehen|去购物', 'ein Ticket kaufen|买票', 'günstig kaufen|便宜地买'],
    family: ['der Kauf|购买', 'einkaufen|购物', 'der Einkauf|购物，采购', 'verkaufen|卖']
  });
  C.enrich('v.bezahlen', {
    collocations: ['bar bezahlen|现金支付', 'mit Karte bezahlen|刷卡支付', 'die Rechnung bezahlen|付账单'],
    family: ['die Zahlung|支付', 'die Kasse|收银台', 'zahlen|付款']
  });
  C.enrich('v.fahren', {
    collocations: ['mit dem Zug fahren|坐火车', 'Auto fahren|开车', 'nach Berlin fahren|去柏林', 'zu schnell fahren|开太快'],
    family: ['die Fahrt|行程', 'der Fahrer|司机', 'die Fahrkarte|车票', 'abfahren|出发，开出']
  });
  C.enrich('v.gehen', {
    collocations: ['zum Arzt gehen|去看医生', 'einkaufen gehen|去购物', 'zu Fuß gehen|步行', 'es geht|可以，行'],
    family: ['der Eingang|入口', 'der Ausgang|出口', 'der Übergang|过街通道']
  });
  C.enrich('v.sprechen', {
    collocations: ['Deutsch sprechen|说德语', 'langsamer sprechen|说慢一点', 'mit jemandem sprechen|和某人谈话'],
    family: ['die Sprache|语言', 'das Gespräch|谈话', 'sprach|（过去式）说', 'gesprochen|（过去分词）说']
  });
  C.enrich('v.verstehen', {
    collocations: ['gut verstehen|理解得好', 'etwas nicht verstehen|听不懂某事', 'sich gut verstehen|相处融洽'],
    family: ['das Verständnis|理解', 'verständlich|可理解的', 'der Verstand|理智']
  });
  C.enrich('v.lesen', {
    collocations: ['ein Buch lesen|读书', 'die Zeitung lesen|看报纸', 'laut lesen|朗读'],
    family: ['lesbar|可读的', 'die Lesung|朗读会', 'der Leser|读者']
  });
  C.enrich('v.schreiben', {
    collocations: ['einen Brief schreiben|写信', 'eine E-Mail schreiben|写邮件', 'eine Prüfung schreiben|参加笔试'],
    family: ['die Schrift|文字；字体', 'schriftlich|书面的', 'die Unterschrift|签名']
  });
  C.enrich('v.hoeren', {
    collocations: ['Musik hören|听音乐', 'gut hören|听力好', 'sich etwas anhören|听一听'],
    family: ['das Ohr|耳朵', 'zuhören|倾听', 'der Hörer|听筒；听众']
  });
  C.enrich('v.sehen', {
    collocations: ['fernsehen|看电视', 'sich etwas ansehen|观看', 'gut aussehen|看起来不错'],
    family: ['die Sicht|视野', 'die Aussicht|风景，前景', 'sichtbar|可见的', 'die Sehenswürdigkeit|景点']
  });
  C.enrich('v.machen', {
    collocations: ['Hausaufgaben machen|做作业', 'einen Termin machen|预约', 'Sport machen|做运动', 'eine Pause machen|休息一下', 'Das macht nichts.|没关系。'],
    family: ['gemacht|做过（过去分词）', 'die Pause|休息']
  });
  C.enrich('v.spielen', {
    collocations: ['Fußball spielen|踢足球', 'Klavier spielen|弹钢琴', 'eine Rolle spielen|扮演角色；起作用'],
    family: ['das Spiel|游戏；比赛', 'der Spieler|玩家；球员', 'spielerisch|玩耍般的']
  });
  C.enrich('v.schlafen', {
    collocations: ['gut schlafen|睡得好', 'einschlafen|入睡', 'zu Bett gehen|上床睡觉'],
    family: ['der Schlaf|睡眠', 'das Schlafzimmer|卧室', 'müde|累的；困的']
  });
  C.enrich('v.aufstehen', {
    collocations: ['früh aufstehen|早起', 'vom Stuhl aufstehen|从椅子上站起来'],
    family: ['auf-|可分前缀：表示向上、打开', 'stehen|站', 'der Aufzug|电梯']
  });
  C.enrich('v.anfangen', {
    collocations: ['mit der Arbeit anfangen|开始工作', 'neu anfangen|重新开始', 'von vorne anfangen|从头开始'],
    opposite: ['aufhören|停止，结束'],
    family: ['der Anfang|开始', 'anfangs|起初', 'der Anfänger|初学者']
  });
  C.enrich('v.helfen', {
    collocations: ['jemandem helfen|帮助某人（第三格）', 'sich selbst helfen|自助', 'Hilfe brauchen|需要帮助'],
    family: ['die Hilfe|帮助', 'hilfreich|有帮助的', 'der Helfer|帮手']
  });
  C.enrich('v.brauchen', {
    collocations: ['etwas brauchen|需要某物', 'Hilfe brauchen|需要帮助', 'nicht brauchen zu ...|不必做……'],
    family: ['der Bedarf|需求', 'gebrauchen|使用']
  });
  C.enrich('v.moegen', {
    collocations: ['gern mögen|很喜欢', 'nicht mögen|不喜欢', 'Ich möchte ...|我想要……'],
    family: ['möchte|想要（mögen 的虚拟式）', 'gern|乐意地；喜欢地']
  });
  C.enrich('v.einkaufen', {
    collocations: ['Lebensmittel einkaufen|买食品', 'einkaufen gehen|去购物'],
    family: ['der Einkauf|购物，采购', 'kaufen|买', 'das Einkaufszentrum|购物中心']
  });

  C.enrich('a.gut', {
    collocations: ['Guten Tag!|你好（白天）', 'gut aussehen|好看', 'sich gut fühlen|感觉良好', 'gut schmecken|好吃'],
    opposite: ['schlecht|坏的，差的'],
    family: ['besser|更好的', 'am besten|最好']
  });
  C.enrich('a.gross', {
    collocations: ['ein großes Haus|一座大房子', 'groß schreiben|首字母大写', 'Wie groß bist du?|你多高？'],
    opposite: ['klein|小的'],
    family: ['die Größe|大小；尺码', 'größer|更大的']
  });
  C.enrich('a.klein', {
    collocations: ['ein kleines Kind|小孩', 'klein schreiben|小写'],
    opposite: ['groß|大的'],
    family: ['verkleinern|缩小', 'die Kleinigkeit|小东西，小事']
  });
  C.enrich('a.teuer', {
    collocations: ['sehr teuer sein|很贵', 'zu teuer|太贵了'],
    opposite: ['billig|便宜的', 'günstig|实惠的'],
    family: ['der Preis|价格', 'teuer bezahlen|付出高昂代价']
  });
  C.enrich('a.billig', {
    collocations: ['billig kaufen|买得便宜', 'günstig und gut|物美价廉'],
    opposite: ['teuer|贵的'],
    family: ['der Billigflug|廉价航班']
  });
  C.enrich('a.schnell', {
    collocations: ['schnell fahren|开得快', 'so schnell wie möglich|尽快'],
    opposite: ['langsam|慢的'],
    family: ['die Schnelligkeit|速度', 'beschleunigen|加速']
  });
  C.enrich('a.langsam', {
    collocations: ['langsamer sprechen|说慢一点', 'langsam fahren|慢速行驶'],
    opposite: ['schnell|快的'],
    family: ['verlangsamen|放慢']
  });
  C.enrich('a.alt', {
    collocations: ['Wie alt bist du?|你多大了？', 'alt aussehen|显老'],
    opposite: ['neu|新的', 'jung|年轻的'],
    family: ['das Alter|年龄', 'älter|更老的']
  });
  C.enrich('a.neu', {
    collocations: ['neu anfangen|重新开始', 'ein neues Handy|新手机', 'Was gibt es Neues?|有什么新鲜事？'],
    opposite: ['alt|旧的'],
    family: ['die Neuigkeit|新闻；新消息', 'erneuern|更新']
  });
  C.enrich('a.warm', {
    collocations: ['warmes Wetter|暖和的天气', 'sich warm anziehen|穿暖和点'],
    opposite: ['kalt|冷的'],
    family: ['die Wärme|温暖', 'aufwärmen|加热']
  });
  C.enrich('a.kalt', {
    collocations: ['kaltes Wasser|冷水', 'Es ist kalt.|天冷。'],
    opposite: ['warm|暖和的'],
    family: ['die Kälte|寒冷', 'der Kühlschrank|冰箱']
  });
  C.enrich('a.leicht', {
    collocations: ['leicht zu verstehen|容易理解', 'ein leichtes Frühstück|清淡的早餐'],
    opposite: ['schwer|重的；难的'],
    family: ['die Leichtigkeit|轻松', 'erleichtern|减轻，使容易']
  });
  C.enrich('a.schwer', {
    collocations: ['schwer zu verstehen|很难理解', 'schwer heben|费力地抬'],
    opposite: ['leicht|轻的；容易的'],
    family: ['die Schwierigkeit|困难', 'schwierig|困难的']
  });
  C.enrich('a.muede', {
    collocations: ['müde sein|累了', 'müde werden|变累', 'sich müde fühlen|感到疲倦'],
    opposite: ['wach|清醒的'],
    family: ['die Müdigkeit|疲劳', 'ermüden|使疲劳']
  });
  C.enrich('a.gluecklich', {
    collocations: ['glücklich sein|很幸福', 'glücklich aussehen|看起来很幸福'],
    opposite: ['traurig|伤心的'],
    family: ['das Glück|幸运；幸福', 'zum Glück|幸好']
  });
  C.enrich('a.traurig', {
    collocations: ['traurig sein|很伤心', 'traurig aussehen|看起来很伤心'],
    opposite: ['glücklich|幸福的，开心的'],
    family: ['die Trauer|悲伤']
  });
  C.enrich('a.schoen', {
    collocations: ['schönes Wetter|好天气', 'schöne Grüße|美好的问候', 'Schön, dass du da bist.|你能来真好。'],
    opposite: ['hässlich|丑的'],
    family: ['die Schönheit|美丽', 'verschönern|美化']
  });
  C.enrich('a.ruhig', {
    collocations: ['ruhig bleiben|保持冷静', 'Seid ruhig!|安静点！'],
    opposite: ['laut|大声的；吵闹的'],
    family: ['die Ruhe|安静；平静', 'beruhigen|使平静']
  });
  C.enrich('a.freundlich', {
    collocations: ['freundlich begrüßen|友好地问候', 'Mit freundlichen Grüßen|此致敬礼（邮件结尾）'],
    opposite: ['unfreundlich|不友好的'],
    family: ['der Freund|朋友', 'die Freundschaft|友谊']
  });
  C.enrich('a.richtig', {
    collocations: ['richtig verstehen|正确理解', 'alles richtig gemacht|全做对了'],
    opposite: ['falsch|错误的'],
    family: ['die Richtung|方向', 'berichtigen|纠正']
  });
  C.enrich('a.falsch', {
    collocations: ['falsch verstehen|误解', 'falsch liegen|判断错了'],
    opposite: ['richtig|正确的'],
    family: ['der Fehler|错误', 'sich irren|弄错']
  });
  C.enrich('a.krank', {
    collocations: ['krank werden|生病', 'krank sein|生病了', 'sich krank fühlen|感觉不舒服'],
    opposite: ['gesund|健康的'],
    family: ['die Krankheit|疾病', 'das Krankenhaus|医院', 'die Krankenversicherung|医疗保险']
  });
  C.enrich('a.gesund', {
    collocations: ['gesund leben|健康地生活', 'gesund bleiben|保持健康', 'gesund aussehen|看起来气色好'],
    opposite: ['krank|生病的'],
    family: ['die Gesundheit|健康', 'das Gesundheitsamt|卫生局']
  });

  /* 高频具体词的原创 SVG 插画（1.1.0 扩充，由 tools/gen-words.mjs 绘制） */
  [
    ['n.kopf', 'kopf'], ['n.auge', 'auge'], ['n.hand', 'hand'], ['n.fuss', 'fuss'], ['n.mund', 'mund'],
    ['n.nase', 'nase'], ['n.ohr', 'ohr'], ['n.zahn', 'zahn'], ['n.arm', 'arm'], ['n.bein', 'bein'],
    ['n.bauch', 'bauch'], ['n.haar', 'haar'], ['n.taxi', 'taxi'], ['n.schiff', 'schiff'], ['n.flugzeug', 'flugzeug'],
    ['n.tasse', 'tasse'], ['n.teller', 'teller'], ['n.loeffel', 'loeffel'], ['n.gabel', 'gabel'], ['n.messer', 'messer'],
    ['n.tomate', 'tomate'], ['n.kartoffel', 'kartoffel'], ['n.zwiebel', 'zwiebel'], ['n.butter', 'butter'],
    ['n.obst', 'obst'], ['n.kuehlschrank', 'kuehlschrank'], ['n.koffer', 'koffer'],
    ['n.strassenbahn', 'strassenbahn'], ['n.seife', 'seife'], ['n.zahnbuerste', 'zahnbuerste']
  ].forEach(function (pair) { C.enrich(pair[0], { art: pair[1] }); });
})();
