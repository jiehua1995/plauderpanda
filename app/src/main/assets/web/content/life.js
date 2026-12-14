/* 德国生活指南（与语言任务结合；信息标注来源与复查日期） */
(function () {
  var C = window.PP_CONTENT;
  var CHECKED = '2026-12-14';
  var REVIEW = '2027-06-30';

  function topic(o) {
    o.jurisdiction = o.jurisdiction || 'DE（联邦层面；各州/城市可能不同）';
    o.source_url = o.source_url;
    o.checked_at = CHECKED;
    o.review_due = REVIEW;
    o.disclaimer = '本文只用于语言学习与文化说明，不构成法律、税务或医疗建议。具体规定请以当地官方最新信息为准。';
    C.life(o);
  }

  topic({
    id: 'life.anmeldung', title: '搬家后的登记（Anmeldung）', emoji: '🏠',
    summary: '搬入新住处后通常要在居民登记处登记，登记证明在办银行、签证等事务时常用。',
    source_url: 'https://www.bamf.de/',
    sections: [
      { h: '要做什么', p: '到当地 Bürgeramt / Meldeamt 预约办理 Anmeldung。通常需要护照、房东出具的入住确认（Wohnungsgeberbestätigung）和预约确认。办理完成后会拿到 Meldebescheinigung。' },
      { h: '注意时效与地区差异', p: '登记期限、所需材料和预约方式因城市而异，很多城市要求网上预约。搬家前先查当地市政厅官网，避免白跑。' },
      { h: '语言任务', p: '练习说：Ich möchte mich anmelden. / Welche Dokumente brauche ich? / Ich habe einen Termin um zehn Uhr.' }
    ],
    phrases: [
      { de: 'Ich möchte mich anmelden.', zh: '我想办理登记。' },
      { de: 'Welche Dokumente brauche ich?', zh: '我需要哪些材料？' },
      { de: 'Haben Sie einen Termin frei?', zh: '您还有空余的预约吗？' }
    ]
  });

  topic({
    id: 'life.krankenversicherung', title: '医疗保险', emoji: '🩺',
    summary: '在德国长期居住通常必须有医疗保险；法定保险与私人保险适用人群不同。',
    source_url: 'https://www.bundesgesundheitsministerium.de/',
    sections: [
      { h: '基本概念', p: 'gesetzliche Krankenversicherung（法定医疗保险，GKV）与 private Krankenversicherung（私人保险，PKV）。雇员、学生等通常适用法定保险；具体资格与费用请咨询保险公司或官方机构。' },
      { h: '看病流程', p: '一般先找 Hausarzt（家庭医生）预约。急诊或危及生命时拨打 112。非紧急但需要下班后帮助，可联系 116117（ärztlicher Bereitschaftsdienst）。' },
      { h: '语言任务', p: '练习：Ich bin gesetzlich versichert. / Ich brauche einen Termin. / Können Sie das bitte aufschreiben?' }
    ],
    phrases: [
      { de: 'Ich bin gesetzlich versichert.', zh: '我有法定保险。' },
      { de: 'Ich brauche einen Termin bei einem Hausarzt.', zh: '我需要预约一位家庭医生。' },
      { de: 'Ist das ein Notfall?', zh: '这是紧急情况吗？' }
    ]
  });

  topic({
    id: 'life.notruf', title: '紧急电话 112 与 110', emoji: '🚨',
    summary: '欧洲通用急救电话是 112；德国报警电话是 110。紧急时先说地点，再说发生了什么。',
    source_url: 'https://www.bundesregierung.de/',
    sections: [
      { h: '怎么打', p: '112 用于救护车、消防等危及生命的情况；110 用于报警。接通后先报地点（Straße, Hausnummer, Ort），再说明发生了什么、有多少人受伤、你的姓名和回拨号码。' },
      { h: '语言准备', p: '即使德语不流利，也要先说出关键词：Unfall（事故）、Feuer（火灾）、krank（生病）、Hilfe（帮助）、Adresse（地址）。可以请求英语帮助：Sprechen Sie Englisch?' },
      { h: '不要做的事', p: '不要因为担心德语不好而延误呼救。紧急情况下可以请旁人代为报警。' }
    ],
    phrases: [
      { de: 'Es ist ein Notfall. Bitte kommen Sie schnell.', zh: '这是紧急情况，请快来。' },
      { de: 'Ich brauche einen Krankenwagen.', zh: '我需要救护车。' },
      { de: 'Meine Adresse ist …', zh: '我的地址是……' }
    ]
  });

  topic({
    id: 'life.pfand', title: '押瓶制度 Pfand', emoji: '♻️',
    summary: '多数饮料瓶有押金，空瓶退回超市机器可抵扣。不是所有包装都有押金。',
    source_url: 'https://www.umweltbundesamt.de/',
    sections: [
      { h: '怎么运作', p: '带 Pfand 标识的瓶子在购买时多付押金，退回 Pfandautomat 后打印凭证，结账时抵扣。一次性塑料瓶常见 0.25 欧；可重复使用瓶的押金因地区和包装而异。' },
      { h: '注意', p: '果汁纸盒、牛奶盒等可能没有押金。不要把所有垃圾都塞进退瓶机。瓶子通常不需要清洗得很干净，但不要压扁到机器无法识别。' }
    ],
    phrases: [
      { de: 'Kann ich die Flaschen hier zurückgeben?', zh: '我可以在这里退瓶吗？' },
      { de: 'Der Automat nimmt die Flasche nicht.', zh: '机器不收这个瓶子。' }
    ]
  });

  topic({
    id: 'life.muell', title: '垃圾分类', emoji: '🗑️',
    summary: '德国垃圾分类通常分为残余垃圾、生物垃圾、纸张、包装、玻璃和特殊垃圾。',
    source_url: 'https://www.umweltbundesamt.de/',
    sections: [
      { h: '常见类别', p: 'Restmüll（残余垃圾）、Biomüll（生物垃圾）、Papier（纸张）、Verpackungen（包装，常投 Gelber Sack/Gelbe Tonne）、Glas（玻璃，按颜色分投）、Sondermüll（特殊垃圾，如电池、油漆）。' },
      { h: '地区差异', p: '具体分类和收运日期由各城市/县决定，可能不同。租房时通常会收到垃圾分类说明。拿不准时查市政官网的 Abfall ABC。' },
      { h: '语言任务', p: 'Wo kommt das hin? / In welche Tonne gehört das?（这个该扔哪个桶？）' }
    ],
    phrases: [
      { de: 'In welche Tonne gehört das?', zh: '这个属于哪个垃圾桶？' },
      { de: 'Wann wird der Müll abgeholt?', zh: '什么时候收垃圾？' }
    ]
  });

  topic({
    id: 'life.verkehr', title: '公共交通与车票', emoji: '🚌',
    summary: '上车前买票或验证票，逃票罚款较高；各城市票种和规则不同。',
    source_url: 'https://www.bahn.de/',
    sections: [
      { h: '基本规则', p: '许多城市需要在站台机器或 App 上买票，部分纸质票上车前要在打票机（Entwerter）上打时间。具体规则看当地交通联盟（Verkehrsverbund）。' },
      { h: ' Deutschlandticket', p: '德国有全国范围的月票产品，适用范围和条件以官方说明为准。购买前确认是否覆盖你所在城市及需要的交通工具。' },
      { h: '语言任务', p: 'Eine Fahrkarte nach …, bitte. / Muss ich die Karte entwerten?（需要打票吗？）' }
    ],
    phrases: [
      { de: 'Eine Fahrkarte nach Berlin, bitte.', zh: '请给我一张去柏林的车票。' },
      { de: 'Muss ich umsteigen?', zh: '我需要换乘吗？' },
      { de: 'Wo ist Gleis sieben?', zh: '7号站台在哪里？' }
    ]
  });

  topic({
    id: 'life.sonntag', title: '周日与营业时间', emoji: '🛍️',
    summary: '德国多数商店周日关门，法律上属于休息日；火车站、加油站等有例外。',
    source_url: 'https://www.bundesregierung.de/',
    sections: [
      { h: '为什么周日关门', p: 'Ladenschlussgesetz 规定周日和公共假日原则上不营业，具体例外（火车站、机场、加油站、部分便利店）因州而异。' },
      { h: '生活建议', p: '把采购安排在周六之前。周日适合散步、做饭、休息；餐厅、博物馆和交通通常照常运营，但也有例外。' }
    ],
    phrases: [
      { de: 'Ist der Laden am Sonntag geöffnet?', zh: '这家店周日开门吗？' },
      { de: 'Am Sonntag ist alles geschlossen.', zh: '周日都关门。' }
    ]
  });

  topic({
    id: 'life.termin', title: '预约文化', emoji: '📅',
    summary: '看病、办事、看房、维修通常需要预约；准时到达是基本礼貌。',
    source_url: 'https://www.make-it-in-germany.com/',
    sections: [
      { h: '怎么做', p: '提前打电话或在线预约，记下时间、地点和联系人。不能赴约要尽早取消（absagen），不要直接不出现（no-show）。' },
      { h: '语言任务', p: 'Ich möchte einen Termin vereinbaren. / Ich muss den Termin leider absagen. / Können wir den Termin verschieben?' }
    ],
    phrases: [
      { de: 'Ich habe einen Termin um zehn Uhr.', zh: '我十点有预约。' },
      { de: 'Ich muss den Termin leider absagen.', zh: '很遗憾我得取消预约。' },
      { de: 'Können wir den Termin verschieben?', zh: '我们能改期吗？' }
    ]
  });

  topic({
    id: 'life.apotheke', title: '药店与处方', emoji: '💊',
    summary: '药店（Apotheke）与日用品店不同；处方药需要医生处方。',
    source_url: 'https://www.bundesgesundheitsministerium.de/',
    sections: [
      { h: '买药', p: '处方药通常凭医生处方（Rezept）在 Apotheke 取药；非处方药可直接购买。药剂师会说明剂量与服用方式：dreimal täglich nach dem Essen。' },
      { h: '注意', p: '药店夜间和周日有值班安排（Notdienst），可在药店门口或网上查询。不要自行把成人药减量给孩子服用，先咨询医生或药剂师。' }
    ],
    phrases: [
      { de: 'Haben Sie etwas gegen Kopfschmerzen?', zh: '有治头疼的药吗？' },
      { de: 'Ist das rezeptfrei?', zh: '这是非处方药吗？' },
      { de: 'Wie oft soll ich das nehmen?', zh: '我应该多久吃一次？' }
    ]
  });

  topic({
    id: 'life.wohnen', title: '租房与押金', emoji: '🔑',
    summary: '租房通常需要合同、押金和入住确认；押金有法律上限，具体以合同与法律为准。',
    source_url: 'https://www.bmwsb.bundesregierung.de/',
    sections: [
      { h: '看房与合同', p: '常见信息：Miete（冷租/暖租）、Nebenkosten（附加费）、Kaution（押金）、Wohnungsgeberbestätigung（房东确认）。签约前仔细读合同，确认是否带家具、是否允许养宠物。' },
      { h: '押金', p: '德国法律规定押金一般不超过三个月冷租（§ 551 BGB），可分三期支付。具体条款仍以合同和法律文本为准。' },
      { h: '语言任务', p: 'Ist die Wohnung noch frei? / Sind die Nebenkosten in der Miete enthalten? / Wann kann ich einziehen?' }
    ],
    phrases: [
      { de: 'Ist die Wohnung noch frei?', zh: '这套公寓还空着吗？' },
      { de: 'Wie hoch ist die Kaution?', zh: '押金是多少？' },
      { de: 'Die Heizung funktioniert nicht.', zh: '暖气不工作。' }
    ]
  });

  topic({
    id: 'life.arbeit', title: '工作与合同', emoji: '💼',
    summary: '工作合同包含试用期、工作时间、休假和解除期限；不懂的条款要问清楚。',
    source_url: 'https://www.arbeitsagentur.de/',
    sections: [
      { h: '合同关键词', p: 'Arbeitsvertrag（劳动合同）、Probezeit（试用期）、Arbeitszeit（工作时间）、Urlaub（休假）、Kündigungsfrist（解除通知期）、Brutto/Netto（税前/税后）。' },
      { h: '求职支持', p: '德国劳动局（Agentur für Arbeit）提供求职信息与部分语言/职业培训项目。资格和申请方式因个人情况而异，需咨询官方。' },
      { h: '语言任务', p: 'Ich habe eine Frage zum Vertrag. / Können Sie das erklären? / Wie viele Urlaubstage habe ich?' }
    ],
    phrases: [
      { de: 'Ich habe eine Frage zum Arbeitsvertrag.', zh: '我有一个关于劳动合同的问题。' },
      { de: 'Wie viele Urlaubstage habe ich?', zh: '我有多少天年假？' },
      { de: 'Wann beginnt die Probezeit?', zh: '试用期什么时候开始？' }
    ]
  });

  topic({
    id: 'life.brief', title: '官方信件与期限', emoji: '✉️',
    summary: '官方信件常带期限（Frist），逾期可能产生费用或影响权利；看不懂要及时求助。',
    source_url: 'https://www.bundesregierung.de/',
    sections: [
      { h: '常见词', p: 'Bescheid（决定/通知）、Frist（期限）、Widerspruch（异议）、Zahlung（付款）、Unterlagen（材料）、Termin（预约）。' },
      { h: '处理建议', p: '收到信件先看日期和期限，拍照存档。看不懂可以请语言伙伴、咨询处或律师帮助；在期限前书面回复，保留副本。本应用不提供法律意见。' }
    ],
    phrases: [
      { de: 'Ich habe einen Brief bekommen.', zh: '我收到一封信。' },
      { de: 'Was bedeutet dieses Wort?', zh: '这个词是什么意思？' },
      { de: 'Bis wann muss ich antworten?', zh: '我最晚什么时候要回复？' }
    ]
  });

  topic({
    id: 'life.nachbar', title: '邻里与安静时间', emoji: '🏘️',
    summary: '多数住宅有安静时间（Ruhezeit），通常包括夜间和周日；具体由合同与地方规定决定。',
    source_url: 'https://www.bmwsb.bundesregierung.de/',
    sections: [
      { h: '常见做法', p: '很多楼规规定 22:00 至 6:00 以及周日为安静时间，禁止大声音乐、钻孔等。具体时间可能不同，入住时看 Hausordnung。' },
      { h: '沟通', p: '遇到噪音先友善说明事实与影响，再提出具体请求：Könnten Sie die Musik bitte leiser machen? 避免一上来就指责。' }
    ],
    phrases: [
      { de: 'Es ist etwas laut. Könnten Sie bitte leiser sein?', zh: '有点吵。您能小声一点吗？' },
      { de: 'Danke für Ihr Verständnis.', zh: '感谢您的理解。' }
    ]
  });

  topic({
    id: 'life.feste', title: '节日与地区差异', emoji: '🎄',
    summary: '圣诞节、复活节、狂欢节等节日习俗因地区而异，不宜把一种做法当成全德国的统一规则。',
    source_url: 'https://www.deutschland.de/',
    sections: [
      { h: '常见节日', p: 'Weihnachten（圣诞节，12月）、Ostern（复活节，春季）、Silvester（跨年夜，12月31日）。Karneval/Fasching 在莱茵地区和巴伐利亚很热闹，其他地区不一定。' },
      { h: '邀请与礼物', p: '受邀去家里做客可以带小礼物（花、酒、甜点）。是否脱鞋、是否带酒，观察主人或直接问一句 Ist das okay? 更稳妥。' }
    ],
    phrases: [
      { de: 'Frohe Weihnachten!', zh: '圣诞快乐！' },
      { de: 'Herzlichen Glückwunsch zum Geburtstag!', zh: '生日快乐！' },
      { de: 'Soll ich etwas mitbringen?', zh: '我需要带点什么吗？' }
    ]
  });

  topic({
    id: 'life.rundfunk', title: '广播电视费（Rundfunkbeitrag）', emoji: '📺',
    summary: '德国按户收取广播电视费，即使没有电视也可能需要缴纳；减免需申请。',
    source_url: 'https://www.rundfunkbeitrag.de/',
    sections: [
      { h: '基本规则', p: 'Rundfunkbeitrag 按 Wohnung（住户）收取，而不是按设备数量。金额与减免条件由官方规定，符合条件者可申请减免（如部分学生、残障人士）。' },
      { h: '注意', p: '搬家后要及时登记地址变更。具体金额与减免资格以官方页面为准。' }
    ],
    phrases: [
      { de: 'Ich habe eine Frage zum Rundfunkbeitrag.', zh: '我有一个关于广播电视费的问题。' },
      { de: 'Kann ich eine Ermäßigung beantragen?', zh: '我可以申请减免吗？' }
    ]
  });

  topic({
    id: 'life.trinkgeld', title: '小费与结账', emoji: '💶',
    summary: '餐厅小费通常不是强制，常见做法是凑整或给约 5–10%；刷卡时可直接说金额。',
    source_url: 'https://www.deutschland.de/',
    sections: [
      { h: '怎么做', p: '结账时说 Die Rechnung, bitte. 服务员报金额后，可以说 Stimmt so.（不用找了）或直接说出含小费的总金额。小费不是法律义务，服务满意时给即可。' },
      { h: '语言任务', p: 'Zusammen oder getrennt? / Mit Karte, bitte. / Stimmt so.' }
    ],
    phrases: [
      { de: 'Die Rechnung, bitte.', zh: '请结账。' },
      { de: 'Stimmt so.', zh: '不用找了。' },
      { de: 'Kann ich mit Karte bezahlen?', zh: '我可以刷卡吗？' }
    ]
  });

  topic({
    id: 'life.kurs', title: '德语课程与融入课程', emoji: '📚',
    summary: '德国提供融入课程与各类语言班；资格、费用和补贴因身份与地区而异。',
    source_url: 'https://www.bamf.de/',
    sections: [
      { h: '哪里学', p: 'Volkshochschule（VHS，社区成人学校）、私立语言学校、大学语言中心等。符合条件的移民可申请 Integrationskurs，具体资格与费用请咨询 BAMF 或当地咨询处。' },
      { h: '学习建议', p: '把课堂学习和日常输入结合：每天 10–20 分钟复习、听慢速德语、在真实场景中开口。不要只背单词表。' }
    ],
    phrases: [
      { de: 'Ich möchte einen Deutschkurs machen.', zh: '我想上德语课。' },
      { de: 'Welches Niveau hat der Kurs?', zh: '这个课程是什么水平？' },
      { de: 'Kann ich eine Beratung bekommen?', zh: '我可以获得咨询吗？' }
    ]
  });

  topic({
    id: 'life.bank', title: '银行开户与转账', emoji: '🏦',
    summary: '在德国长期生活通常需要一个银行账户来收工资、交房租和转账。开户需要身份证明和地址登记。',
    source_url: 'https://www.bundesfinanzministerium.de/',
    sections: [
      { h: '开户常见流程', p: '多数银行支持线上开户或预约到网点办理。通常需要：有效护照/身份证件、住址证明（很多银行接受 Anmeldung 的登记证明）、有时需要税号（Steuer-ID）。不同银行要求不同，以银行官网为准。' },
      { h: '账户与转账', p: '常见词：das Konto（账户）、die IBAN（国际账号）、die Überweisung（转账）、die Karte（银行卡）、das Online-Banking（网银）。转账常说：Ich möchte Geld überweisen.（我想转账。）' },
      { h: '安全提示', p: '不要把网银密码、验证码告诉任何人，包括自称“银行客服”的来电。银行不会在电话里索要完整密码或 TAN。' }
    ],
    phrases: [
      { de: 'Ich möchte ein Konto eröffnen.', zh: '我想开一个账户。' },
      { de: 'Welche Dokumente brauche ich dafür?', zh: '我需要哪些材料？' },
      { de: 'Ich möchte Geld überweisen.', zh: '我想转账。' },
      { de: 'Wie hoch sind die Gebühren?', zh: '手续费是多少？' }
    ]
  });

  topic({
    id: 'life.mobilfunk', title: '手机卡与网络', emoji: '📱',
    summary: '德国手机卡有预付卡（Prepaid）和合约（Vertrag）两类；部分预付卡需要实名登记。',
    source_url: 'https://www.bundesnetzagentur.de/',
    sections: [
      { h: '类型与选择', p: 'Prepaid（预付费）无需长期合约、灵活；Vertrag（合约）通常有 12 或 24 个月期限，需要信用审核。具体资费与规则以运营商为准。' },
      { h: '常见词', p: 'die SIM-Karte、das Datenvolumen（流量）、der Tarif（套餐）、die Aufladung（充值）、die Hotline（客服热线）、das WLAN（无线网络）。' },
      { h: '实名登记', p: '根据德国法律，部分预付卡激活时需要身份验证（视频认证或在门店出示证件）。准备护照或居留证件，按运营商指引操作。' }
    ],
    phrases: [
      { de: 'Ich möchte eine SIM-Karte kaufen.', zh: '我想买一张手机卡。' },
      { de: 'Welchen Tarif empfehlen Sie?', zh: '您推荐哪个套餐？' },
      { de: 'Wie kann ich mein Guthaben aufladen?', zh: '我怎样充值余额？' }
    ]
  });

  topic({
    id: 'life.bereitschaft', title: '下班后看病：116117', emoji: '☎️',
    summary: '诊所关门后需要非紧急医疗帮助，可以联系医生的值班服务（ärztlicher Bereitschaftsdienst）116117；危及生命拨打 112。',
    source_url: 'https://www.116117.de/',
    sections: [
      { h: '什么时候打 116117', p: '非危及生命、但需要尽快看医生的情况（例如高烧不退、剧烈疼痛无法等到第二天），可拨打 116117 获取值班诊所或上门帮助。危及生命、胸痛、严重外伤、呼吸困难请立即拨打 112。' },
      { h: '打电话前准备', p: '准备好：姓名、年龄、住址、症状、是否发烧、保险类型、回拨号码。电话中说不清时可以简单说关键词。' },
      { h: '语言提示', p: '这是官方医疗咨询服务，具体服务范围和语言支持因地区而异；不确定时请以官方页面为准。' }
    ],
    phrases: [
      { de: 'Ich brauche heute noch einen Arzttermin.', zh: '我今天还需要看医生。' },
      { de: 'Ich habe seit heute Morgen starke Schmerzen.', zh: '我从今天早上开始剧烈疼痛。' },
      { de: 'Meine Adresse ist …', zh: '我的地址是……' }
    ]
  });

  topic({
    id: 'life.fahrrad', title: '自行车与出行规则', emoji: '🚲',
    summary: '自行车在德国很常见，夜间照明、刹车和推行规则都有要求；具体以当地规定为准。',
    source_url: 'https://bmdv.bund.de/',
    sections: [
      { h: '车辆条件', p: '自行车通常需要：两个有效刹车、车灯（前白后红，夜间常亮或常备）、反光片、车铃。日常通勤建议戴头盔（法律上并非所有成年人都强制，但被强烈推荐）。' },
      { h: '路上怎么骑', p: '许多城市有自行车道（Radweg）或保护性自行车道；在自行车道逆行通常不允许。转弯用手势示意：左转伸左手，右转伸右手。禁止在人行道骑行（具体看当地标识），人行道区域通常需要推行。' },
      { h: '语言任务', p: 'Ist hier ein Radweg? / Darf ich hier mit dem Fahrrad fahren? / Wo kann ich mein Fahrrad abstellen?' }
    ],
    phrases: [
      { de: 'Ist hier ein Radweg?', zh: '这里有自行车道吗？' },
      { de: 'Wo kann ich mein Fahrrad abstellen?', zh: '我在哪里可以停自行车？' },
      { de: 'Mein Fahrradlicht ist kaputt.', zh: '我的自行车灯坏了。' }
    ]
  });

  topic({
    id: 'life.steuer', title: '工资单、税号与税卡', emoji: '🧾',
    summary: '工资会扣除税费和社会保险；理解 Brutto/Netto 与工资单的基本结构，有疑问找官方咨询。',
    source_url: 'https://www.bundesfinanzministerium.de/',
    sections: [
      { h: 'Brutto 与 Netto', p: 'Brutto（税前工资）扣除工资税、社会保险等后得到 Netto（到手工资）。工资单（Gehaltsabrechnung）会列出各项扣除。' },
      { h: '税号与税级', p: '每个人有 Steuer-Identifikationsnummer（税号）；税级（Steuerklasse）影响工资税预扣。婚姻、分居等情况变化时要及时告知税务局或通过官方渠道更新。' },
      { h: '年度申报', p: '部分人需要或可以选择做纳税申报（Steuererklärung），例如有额外支出或税级为 3/5 等情况。具体义务和截止日期以税务局官方信息为准。本应用不提供税务建议。' }
    ],
    phrases: [
      { de: 'Können Sie mir die Gehaltsabrechnung erklären?', zh: '您能给我解释工资单吗？' },
      { de: 'Was bedeutet „Brutto“ und „Netto“?', zh: '“税前”和“税后”是什么意思？' },
      { de: 'Wo finde ich meine Steuer-ID?', zh: '我在哪里找到我的税号？' }
    ]
  });

  topic({
    id: 'life.schule', title: '幼儿园与学校', emoji: '🎒',
    summary: '德国教育由各州管理，幼儿园（Kita）与学校的入学、费用和假期安排地区差异大，以州和市教育主管机构为准。',
    source_url: 'https://www.kmk.org/',
    sections: [
      { h: '幼儿园 Kita', p: 'Kita（Kindertagesstätte）接收学龄前儿童，名额常需提前申请；费用因城市和家庭收入而异，部分城市有免费时段或补贴。具体可咨询当地 Jugendamt 或市政官网。' },
      { h: '学校', p: '德国实行义务教育（Schulpflicht）；孩子入学前通常要进行入学体检（Schuleingangsuntersuchung）。小学之后按各州制度分流到不同类型中学。家长会（Elternabend）是常见交流场合。' },
      { h: '与老师沟通', p: '常用句：Ich möchte einen Termin mit der Lehrerin machen.（我想和老师约个时间。）Wie kann ich mein Kind unterstützen?（我怎样帮助孩子？）' }
    ],
    phrases: [
      { de: 'Ich möchte mein Kind in der Kita anmelden.', zh: '我想给孩子登记幼儿园。' },
      { de: 'Wie hoch ist der Beitrag?', zh: '费用是多少？' },
      { de: 'Ich möchte einen Termin mit der Lehrerin.', zh: '我想和老师约个时间。' }
    ]
  });

  topic({
    id: 'life.kindergeld', title: '儿童金（Kindergeld）', emoji: '👶',
    summary: '在德国居住并有子女的家庭可能有权领取儿童金；金额、领取条件和申请材料会调整，请以联邦劳动局家庭金库（Familienkasse）最新规定为准。',
    source_url: 'https://www.arbeitsagentur.de/',
    sections: [
      { h: '谁可以申请', p: '通常需要孩子在德国有户籍登记（或符合欧盟/国际规定的情形），并由有资格的父母一方或双方提出申请。具体资格涉及居留类型、工作状态与孩子年龄，办理前请查 Familienkasse 官方说明或咨询当地家庭金库。' },
      { h: '需要准备什么', p: '常见材料包括申请表、孩子的税号或身份证明、父母的身份/居留文件以及银行账户信息。很多家庭金库支持在线提交部分材料，审核进度和补件通知以官方信件为准。' },
      { h: '语言任务', p: '练习说：Ich möchte Kindergeld beantragen. / Welche Unterlagen brauche ich? / Können Sie mir bitte helfen, das Formular auszufüllen?' }
    ],
    phrases: [
      { de: 'Ich möchte Kindergeld beantragen.', zh: '我想申请儿童金。' },
      { de: 'Welche Unterlagen brauche ich?', zh: '我需要哪些材料？' },
      { de: 'Wo finde ich die Familienkasse?', zh: '家庭金库在哪里？' }
    ]
  });

  topic({
    id: 'life.buergergeld', title: '求职者基本保障（Bürgergeld）', emoji: '🤝',
    summary: 'Bürgergeld 是面向有工作能力但暂时难以靠收入或资产维持生活者的基本保障，由 Jobcenter 负责；具体金额、条件和义务以官方最新规定为准。',
    source_url: 'https://www.arbeitsagentur.de/',
    sections: [
      { h: '在哪里办理', p: '一般向居住地的 Jobcenter 申请。可以先通过联邦劳动局网站或电话了解预约与在线申请方式；紧急情况及时联系 Jobcenter 说明困难。' },
      { h: '常见材料与义务', p: '通常需要身份证明、收入与资产证明、租房合同与附加费账单、银行流水等。申请期间可能涉及合作义务、求职记录与定期面谈；具体要求和减免规则以 Jobcenter 书面通知及官方说明为准。' },
      { h: '语言任务', p: '练习说：Ich möchte Bürgergeld beantragen. / Ich habe einen Termin beim Jobcenter. / Welche Dokumente soll ich mitbringen?' }
    ],
    phrases: [
      { de: 'Ich möchte einen Termin beim Jobcenter machen.', zh: '我想预约 Jobcenter 的时间。' },
      { de: 'Welche Dokumente soll ich mitbringen?', zh: '我应该带哪些材料？' },
      { de: 'Ich kann meine Miete nicht bezahlen.', zh: '我付不起房租了。' }
    ]
  });

  topic({
    id: 'life.fuehrerschein', title: '外国驾照与德国驾照', emoji: '🚗',
    summary: '外国驾照在德国的使用期限与换领要求取决于签发国家和居留情况；请在搬家后尽快向当地 Führerscheinstelle 咨询，避免过期无证驾驶。',
    source_url: 'https://www.bmdv.bund.de/',
    sections: [
      { h: '欧盟/欧洲经济区驾照', p: '欧盟/欧洲经济区（EU/EEA）签发的驾照通常可在德国使用，符合条件时也可以换领德国驾照。具体办理流程和是否需体检等要求以当地驾照管理机构为准。' },
      { h: '非欧盟驾照', p: '部分非欧盟国家的驾照可在德国短期使用并换领，但通常需要在登记居住后的一定期限内提出申请；是否需要理论/路考、翻译件要求以及期限因国家和驾照类型而异。不要依赖旧经验，请查当地 Führerscheinstelle 的官方清单。' },
      { h: '语言任务', p: '练习说：Ich möchte meinen ausländischen Führerschein umschreiben lassen. / Welche Frist gilt für mich? / Brauche ich eine Übersetzung?' }
    ],
    phrases: [
      { de: 'Ich möchte meinen Führerschein umschreiben lassen.', zh: '我想换领德国驾照。' },
      { de: 'Welche Frist gilt für meinen Führerschein?', zh: '我的驾照适用什么期限？' },
      { de: 'Wo ist die Führerscheinstelle?', zh: '驾照管理机构在哪里？' }
    ]
  });
})();
