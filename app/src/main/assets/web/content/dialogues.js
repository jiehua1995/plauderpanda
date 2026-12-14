/* 剧情对话与 NPC 任务
 * 节点结构：{ speaker, de, zh, audio?, choices:[{de,zh,next,ok,feedback}], next, end, reward }
 */
(function () {
  var C = window.PP_CONTENT;

  /* ---------- 角色 ---------- */
  C.npc({
    id: 'bruno', name: '布鲁诺', nameDe: 'Bruno', species: '棕熊',
    role: '发音与语法老师', location: 'station',
    bio: '在德国住了二十年的棕熊，中文说得很溜。耐心，但会一本正经地纠正你的长短音。',
    greeting: 'Guten Tag! Bereit für ein bisschen Aussprache?',
    quest: 'd.bruno_quiz', color: '#8B6B4A'
  });
  C.npc({
    id: 'gisela', name: '吉塞拉', nameDe: 'Gisela', species: '大鹅',
    role: '社会规则导师', location: 'cityhall',
    bio: '市政厅的常客，熟悉表格、垃圾分类和一切“应该这样做”的事情。严格，但心不坏。',
    greeting: 'Ordnung ist das halbe Leben. 秩序是生活的一半。',
    quest: 'd.gisela_rules', color: '#D9D2C3'
  });
  C.npc({
    id: 'felix', name: '费利克斯', nameDe: 'Felix', species: '狐狸',
    role: '朋友与口语搭子', location: 'shopping',
    bio: '开咖啡馆的狐狸，爱聊天，语速快。他会教你课本里没有、但生活中天天用的说法。',
    greeting: 'Hey Bao! Alles klar bei dir?',
    quest: 'd.felix_cafe', color: '#D98A4A'
  });
  C.npc({
    id: 'momo', name: '莫莫', nameDe: 'Momo', species: '小鼠',
    role: '听力小游戏向导', location: 'apartment',
    bio: '住在墙洞里的小鼠，耳朵极灵。她收集各种声音，也收集你的进步。',
    greeting: 'Pssst! Hör mal genau hin!',
    quest: 'd.momo_listen', color: '#B9A7C9'
  });

  /* ---------- 面包店 ---------- */
  C.dialogue({
    id: 'd.bakery', title: '面包店点餐', titleDe: 'In der Bäckerei',
    scene: 'bakery', npc: 'verkäuferin', level: 'A1', lesson: 'A1-U03-10',
    start: 'n1',
    nodes: {
      n1: { speaker: 'verkäuferin', de: 'Guten Morgen! Was darf es sein?', zh: '早上好！您要点什么？', choices: [
        { de: 'Guten Morgen! Ich hätte gerne zwei Brötchen.', zh: '早上好！我想要两个小面包。', next: 'n2', ok: true, feedback: '很棒：先问候，再用 Ich hätte gerne 礼貌点单。' },
        { de: 'Ich will zehn Brötchen.', zh: '我要十个面包。', next: 'n_wrong', ok: false, feedback: 'Ich will 太生硬；而且 zehn 是十，不是二。' },
        { de: 'Brötchen. Zwei.', zh: '面包。两个。', next: 'n2', ok: false, feedback: '店员能懂，但缺动词和礼貌词。试试完整句：Ich hätte gerne zwei Brötchen.' }
      ] },
      n_wrong: { speaker: 'verkäuferin', de: 'Zehn? Das sind aber viele. Wirklich zehn?', zh: '十个？这可不少。真的要十个吗？', choices: [
        { de: 'Oh, Entschuldigung. Ich meine zwei.', zh: '哦，对不起。我是说两个。', next: 'n2', ok: true, feedback: '及时自我纠正，非常实用。Ich meine ... 是“我的意思是……”。' },
        { de: 'Ja, zehn. Ich habe großen Hunger.', zh: '是的，十个。我很饿。', next: 'n_ten', ok: true, feedback: '句子没错，只是任务要求两个。' }
      ] },
      n_ten: { speaker: 'verkäuferin', de: 'Bitte schön, zehn Brötchen. Das macht fünf Euro.', zh: '给您，十个面包。一共五欧。', choices: [
        { de: 'Danke. Aber ich wollte eigentlich zwei.', zh: '谢谢。不过我其实想要两个。', next: 'n2', ok: true, feedback: '用 eigentlich 委婉说明真实意图。' },
        { de: 'Danke, ich nehme alle.', zh: '谢谢，我全要了。', next: 'n2', ok: false, feedback: '这会让任务数量不对，不过语言本身可以。' }
      ] },
      n2: { speaker: 'verkäuferin', de: 'Sonst noch etwas?', zh: '还要别的吗？', choices: [
        { de: 'Ja, einen Kaffee, bitte.', zh: '是的，请来一杯咖啡。', next: 'n3', ok: true, feedback: 'Kaffee 是阳性，第四格 einen Kaffee。' },
        { de: 'Nein, danke. Das ist alles.', zh: '不用了，谢谢。就这些。', next: 'n4', ok: true, feedback: 'Das ist alles 是结账前最自然的结束语。' }
      ] },
      n3: { speaker: 'verkäuferin', de: 'Mit Milch oder ohne?', zh: '加牛奶还是不加？', choices: [
        { de: 'Mit Milch, bitte.', zh: '请加牛奶。', next: 'n4', ok: true, feedback: 'mit/ohne + 第三格：mit Milch。' },
        { de: 'Ohne Milch, danke.', zh: '不加牛奶，谢谢。', next: 'n4', ok: true, feedback: 'ohne 后面也用第三格。' }
      ] },
      n4: { speaker: 'verkäuferin', de: 'Das macht drei Euro zwanzig.', zh: '一共三欧二十分。', choices: [
        { de: 'Hier bitte. Stimmt so.', zh: '给您。不用找了。', next: 'n5', ok: true, feedback: 'Stimmt so. 是给小费时的常用语。' },
        { de: 'Kann ich mit Karte bezahlen?', zh: '我可以刷卡吗？', next: 'n5b', ok: true, feedback: 'Kann ich mit Karte bezahlen? 很实用。' }
      ] },
      n5: { speaker: 'verkäuferin', de: 'Danke! Hier ist Ihre Tüte. Schönen Tag noch!', zh: '谢谢！这是您的袋子。祝您今天愉快！', choices: [
        { de: 'Danke, Ihnen auch!', zh: '谢谢，您也是！', next: 'done', ok: true, feedback: 'Ihnen auch 是正式回应祝福的方式。' }
      ] },
      n5b: { speaker: 'verkäuferin', de: 'Natürlich. Bitte stecken Sie die Karte ein.', zh: '当然。请插卡。', choices: [
        { de: 'Danke. Hier ist Ihre Tüte?', zh: '谢谢。这是您的袋子吗？', next: 'n5c', ok: false, feedback: '“这是您的袋子吗”应该问 Ist das Ihre Tüte?，注意语序。' },
        { de: 'Danke schön! Schönen Tag noch!', zh: '谢谢！祝您今天愉快！', next: 'done', ok: true, feedback: '结账后礼貌道别即可。' }
      ] },
      n5c: { speaker: 'verkäuferin', de: 'Ja, die Tüte gehört Ihnen. Schönen Tag!', zh: '是的，袋子是您的。祝您愉快！', choices: [
        { de: 'Danke, Ihnen auch!', zh: '谢谢，您也是！', next: 'done', ok: true, feedback: '很好。' }
      ] }
    },
    reward: { xp: 25, coins: 12 }
  });

  /* ---------- 车站 ---------- */
  C.dialogue({
    id: 'd.station', title: '买票与问站台', titleDe: 'Am Bahnhof',
    scene: 'station', npc: 'mitarbeiter', level: 'A1', lesson: 'A1-U05-10',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiter', de: 'Guten Tag! Wohin möchten Sie fahren?', zh: '您好！您想去哪里？', choices: [
        { de: 'Ich möchte nach Hamburg fahren.', zh: '我想去汉堡。', next: 'n2', ok: true, feedback: 'nach + 城市名，很自然。' },
        { de: 'Ich fahre nach Hamburg, bitte.', zh: '我去汉堡，谢谢。', next: 'n2', ok: true, feedback: '可以，但售票窗口更常说 Ich möchte ...。' }
      ] },
      n2: { speaker: 'mitarbeiter', de: 'Einfach oder hin und zurück?', zh: '单程还是往返？', choices: [
        { de: 'Hin und zurück, bitte.', zh: '往返，谢谢。', next: 'n3', ok: true, feedback: 'hin und zurück = 往返。' },
        { de: 'Einfach, bitte.', zh: '单程，谢谢。', next: 'n3', ok: true, feedback: 'einfach = 单程。' }
      ] },
      n3: { speaker: 'mitarbeiter', de: 'Das kostet 49 Euro. Der Zug fährt von Gleis 7.', zh: '一共49欧。列车从7号站台出发。', choices: [
        { de: 'Wann fährt der Zug ab?', zh: '列车什么时候出发？', next: 'n4', ok: true, feedback: 'abfahren 是可分动词，前缀 ab 在句末。' },
        { de: 'Danke. Wo ist Gleis 7?', zh: '谢谢。7号站台在哪里？', next: 'n5', ok: true, feedback: '直接问位置，效率很高。' }
      ] },
      n4: { speaker: 'mitarbeiter', de: 'In zehn Minuten, um 14:20 Uhr.', zh: '十分钟后，14:20。', choices: [
        { de: 'Danke. Wo ist Gleis 7?', zh: '谢谢。7号站台在哪里？', next: 'n5', ok: true, feedback: '继续问路，很好。' }
      ] },
      n5: { speaker: 'mitarbeiter', de: 'Gehen Sie hier geradeaus, dann die Treppe hinunter.', zh: '您从这里直走，然后下楼梯。', choices: [
        { de: 'Also geradeaus und dann die Treppe hinunter?', zh: '也就是直走，然后下楼梯？', next: 'n6', ok: true, feedback: '重复确认是很好的沟通习惯。' },
        { de: 'Wie bitte? Können Sie das wiederholen?', zh: '什么？您能再说一遍吗？', next: 'n5b', ok: true, feedback: '听不懂就明确说，不要假装听懂。' }
      ] },
      n5b: { speaker: 'mitarbeiter', de: 'Geradeaus, dann die Treppe hinunter. Gleis 7 ist unten.', zh: '直走，然后下楼梯。7号站台在下面。', choices: [
        { de: 'Jetzt verstehe ich. Danke!', zh: '现在我明白了。谢谢！', next: 'n6', ok: true, feedback: '确认理解后道谢，完成。' }
      ] },
      n6: { speaker: 'mitarbeiter', de: 'Gute Reise!', zh: '旅途愉快！', choices: [
        { de: 'Danke, Ihnen auch einen schönen Tag!', zh: '谢谢，也祝您愉快！', next: 'done', ok: true, feedback: '礼貌收尾。' }
      ] }
    },
    reward: { xp: 25, coins: 12 }
  });

  /* ---------- 超市 ---------- */
  C.dialogue({
    id: 'd.supermarket', title: '超市采购', titleDe: 'Im Supermarkt',
    scene: 'market', npc: 'mitarbeiterin', level: 'A1', lesson: 'A1-U06-10',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiterin', de: 'Kann ich Ihnen helfen?', zh: '需要帮忙吗？', choices: [
        { de: 'Ja, wo finde ich die Milch?', zh: '是的，牛奶在哪里？', next: 'n2', ok: true, feedback: 'Wo finde ich ...? 是超市里最实用的问法。' },
        { de: 'Nein danke, ich schaue nur.', zh: '不用，谢谢，我只是看看。', next: 'n3', ok: true, feedback: '礼貌拒绝帮助，也很好。' }
      ] },
      n2: { speaker: 'mitarbeiterin', de: 'Die Milch ist im Kühlregal, hinten links.', zh: '牛奶在冷藏架，后面左边。', choices: [
        { de: 'Danke. Haben Sie auch Bio-Milch?', zh: '谢谢。你们也有有机牛奶吗？', next: 'n2b', ok: true, feedback: 'Haben Sie auch ...? 追问很自然。' },
        { de: 'Danke schön!', zh: '谢谢！', next: 'n3', ok: true, feedback: '简洁道谢也可以。' }
      ] },
      n2b: { speaker: 'mitarbeiterin', de: 'Ja, im gleichen Regal, oben rechts.', zh: '有的，就在同一货架，上面右边。', choices: [
        { de: 'Perfekt, danke!', zh: '太好了，谢谢！', next: 'n3', ok: true, feedback: '很好。' }
      ] },
      n3: { speaker: 'kassiererin', de: 'Zusammen oder getrennt?', zh: '一起结账还是分开？', choices: [
        { de: 'Zusammen, bitte.', zh: '一起，谢谢。', next: 'n4', ok: true, feedback: 'Zusammen 表示一起付。' },
        { de: 'Getrennt, bitte.', zh: '分开，谢谢。', next: 'n4', ok: true, feedback: 'Getrennt 表示分开付。' }
      ] },
      n4: { speaker: 'kassiererin', de: 'Das macht 18,40 Euro. Haben Sie Pfandflaschen?', zh: '一共18.40欧。您有押金瓶吗？', choices: [
        { de: 'Ja, ich bringe sie zum Pfandautomaten.', zh: '有，我把它们放到退瓶机。', next: 'n5', ok: true, feedback: 'Pfandautomat 是退瓶机。' },
        { de: 'Nein, ich habe keine.', zh: '没有。', next: 'n5', ok: true, feedback: '直接回答即可。' }
      ] },
      n5: { speaker: 'kassiererin', de: 'Möchten Sie einen Kassenbon?', zh: '您要小票吗？', choices: [
        { de: 'Ja, bitte. Ich brauche ihn für den Umtausch.', zh: '要，谢谢。退换货需要。', next: 'done', ok: true, feedback: 'Kassenbon 对退换货很重要。' },
        { de: 'Nein, danke. Schönen Tag!', zh: '不用，谢谢。祝您愉快！', next: 'done', ok: true, feedback: '可以。' }
      ] }
    },
    reward: { xp: 25, coins: 12 }
  });

  /* ---------- 房东 ---------- */
  C.dialogue({
    id: 'd.landlord', title: '暖气坏了', titleDe: 'Die Heizung ist kaputt',
    scene: 'apartment', npc: 'vermieter', level: 'A1', lesson: 'A1-U07-10',
    start: 'n1',
    nodes: {
      n1: { speaker: 'vermieter', de: 'Hallo? Herr Wang?', zh: '喂？王先生？', choices: [
        { de: 'Guten Tag, hier spricht Bao Wang.', zh: '您好，我是王宝。', next: 'n2', ok: true, feedback: '打电话自报姓名：hier spricht ...。' },
        { de: 'Ja, ich bin es.', zh: '是我。', next: 'n2', ok: true, feedback: '简洁，但正式电话最好报姓名。' }
      ] },
      n2: { speaker: 'vermieter', de: 'Was ist das Problem?', zh: '出了什么问题？', choices: [
        { de: 'Die Heizung funktioniert nicht. Es ist kalt in der Wohnung.', zh: '暖气不工作。公寓里很冷。', next: 'n3', ok: true, feedback: '说明问题 + 影响，信息完整。' },
        { de: 'Alles ist kaputt.', zh: '全都坏了。', next: 'n3b', ok: false, feedback: '太笼统，房东无法判断要派哪种维修。' }
      ] },
      n3b: { speaker: 'vermieter', de: 'Was genau ist kaputt?', zh: '具体是什么坏了？', choices: [
        { de: 'Die Heizung. Sie wird nicht warm.', zh: '暖气。它不热。', next: 'n3', ok: true, feedback: '具体说明后，沟通才有效。' }
      ] },
      n3: { speaker: 'vermieter', de: 'Seit wann ist das so?', zh: '这样多久了？', choices: [
        { de: 'Seit gestern Abend.', zh: '从昨晚开始。', next: 'n4', ok: true, feedback: 'seit + 时间点表示持续。' },
        { de: 'Vor gestern Abend.', zh: '昨晚之前。', next: 'n4', ok: false, feedback: 'vor 表示“在……之前/以前”，这里应说 seit gestern Abend。' }
      ] },
      n4: { speaker: 'vermieter', de: 'Ich kann einen Techniker schicken. Wann passt es Ihnen?', zh: '我可以派一位技师。您什么时候方便？', choices: [
        { de: 'Morgen vormittags, bitte.', zh: '明天上午，谢谢。', next: 'n5', ok: true, feedback: '时间表达清楚。' },
        { de: 'Ich habe Zeit.', zh: '我有时间。', next: 'n5b', ok: false, feedback: '缺少具体时间，技师无法安排。' }
      ] },
      n5b: { speaker: 'vermieter', de: 'Wann genau?', zh: '具体什么时候？', choices: [
        { de: 'Morgen zwischen neun und elf.', zh: '明天九点到十一点之间。', next: 'n5', ok: true, feedback: '给出时间段最实用。' }
      ] },
      n5: { speaker: 'vermieter', de: 'Gut, der Techniker kommt morgen um zehn. Bitte lassen Sie ihn rein.', zh: '好，技师明天十点来。请让他进门。', choices: [
        { de: 'In Ordnung. Vielen Dank!', zh: '好的。非常感谢！', next: 'n6', ok: true, feedback: '确认安排。' },
        { de: 'Können Sie mir das per E-Mail schreiben?', zh: '您能发邮件确认吗？', next: 'n6b', ok: true, feedback: '书面确认很聪明。' }
      ] },
      n6b: { speaker: 'vermieter', de: 'Ja, natürlich. Ich schicke Ihnen eine E-Mail.', zh: '当然。我给您发邮件。', choices: [
        { de: 'Danke. Auf Wiederhören!', zh: '谢谢。再见（电话）！', next: 'done', ok: true, feedback: '电话告别用 Auf Wiederhören。' }
      ] },
      n6: { speaker: 'vermieter', de: 'Bis morgen. Auf Wiederhören!', zh: '明天见。再见！', choices: [
        { de: 'Auf Wiederhören!', zh: '再见！', next: 'done', ok: true, feedback: '完成报修沟通。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });

  /* ---------- 医生 ---------- */
  C.dialogue({
    id: 'd.doctor', title: '看医生', titleDe: 'Beim Arzt',
    scene: 'clinic', npc: 'aerztin', level: 'A1', lesson: 'A1-U08-10',
    start: 'n1',
    nodes: {
      n1: { speaker: 'aerztin', de: 'Guten Tag. Was fehlt Ihnen?', zh: '您好。您哪里不舒服？', choices: [
        { de: 'Ich habe seit drei Tagen Kopfschmerzen und Fieber.', zh: '我头疼发烧三天了。', next: 'n2', ok: true, feedback: '症状 + 持续时间，信息完整。' },
        { de: 'Ich bin krank.', zh: '我病了。', next: 'n2b', ok: false, feedback: '太笼统。医生需要知道症状。' }
      ] },
      n2b: { speaker: 'aerztin', de: 'Was genau haben Sie?', zh: '具体有什么症状？', choices: [
        { de: 'Kopfschmerzen und Fieber.', zh: '头疼和发烧。', next: 'n2', ok: true, feedback: '补充具体症状。' }
      ] },
      n2: { speaker: 'aerztin', de: 'Haben Sie auch Husten?', zh: '您也咳嗽吗？', choices: [
        { de: 'Ja, ein bisschen. Und meine Nase läuft.', zh: '有一点。还流鼻涕。', next: 'n3', ok: true, feedback: '补充其他症状。' },
        { de: 'Nein, nur Kopfschmerzen.', zh: '不，只是头疼。', next: 'n3', ok: true, feedback: '清楚否定。' }
      ] },
      n3: { speaker: 'aerztin', de: 'Bitte öffnen Sie den Mund. — Danke. Sie haben eine Erkältung.', zh: '请张嘴。——谢谢。您感冒了。', choices: [
        { de: 'Muss ich Antibiotika nehmen?', zh: '我需要吃抗生素吗？', next: 'n4', ok: true, feedback: '主动询问用药，很好。' },
        { de: 'Ist es etwas Schlimmes?', zh: '严重吗？', next: 'n4b', ok: true, feedback: '表达担忧也很自然。' }
      ] },
      n4b: { speaker: 'aerztin', de: 'Nein, es ist nur eine Erkältung. Sie brauchen Ruhe.', zh: '不，只是感冒。您需要休息。', choices: [
        { de: 'Gut. Was soll ich nehmen?', zh: '好。我该吃什么药？', next: 'n4', ok: true, feedback: '继续确认治疗方案。' }
      ] },
      n4: { speaker: 'aerztin', de: 'Nein, Antibiotika helfen bei einer Erkältung nicht. Nehmen Sie diese Tabletten zweimal täglich.', zh: '不，抗生素对感冒没用。这些药每天两次。', choices: [
        { de: 'Vor oder nach dem Essen?', zh: '饭前还是饭后？', next: 'n5', ok: true, feedback: '用药细节一定要问清楚。' },
        { de: 'Wie oft? Zweimal täglich?', zh: '多久一次？每天两次？', next: 'n5', ok: true, feedback: '重复确认剂量，很好。' }
      ] },
      n5: { speaker: 'aerztin', de: 'Nach dem Essen. Und trinken Sie viel Wasser.', zh: '饭后。还要多喝水。', choices: [
        { de: 'Können Sie das bitte aufschreiben?', zh: '您能写下来吗？', next: 'n6', ok: true, feedback: '请医生写下医嘱，减少误解。' },
        { de: 'Alles klar. Danke, Frau Doktor.', zh: '明白了。谢谢医生。', next: 'n6', ok: true, feedback: '可以。' }
      ] },
      n6: { speaker: 'aerztin', de: 'Hier ist Ihr Rezept. Gute Besserung!', zh: '这是您的处方。祝您早日康复！', choices: [
        { de: 'Vielen Dank. Auf Wiedersehen!', zh: '非常感谢。再见！', next: 'done', ok: true, feedback: '完成看诊。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });

  /* ---------- 登记 ---------- */
  C.dialogue({
    id: 'd.registration', title: '市政厅登记', titleDe: 'Anmeldung im Bürgeramt',
    scene: 'cityhall', npc: 'mitarbeiterin', level: 'A1', lesson: 'A1-U10-06',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiterin', de: 'Guten Tag. Was kann ich für Sie tun?', zh: '您好。有什么可以帮您？', choices: [
        { de: 'Guten Tag. Ich möchte mich anmelden.', zh: '您好。我想办理登记。', next: 'n2', ok: true, feedback: '说明来意，清楚直接。' },
        { de: 'Ich bin neu hier.', zh: '我是新来的。', next: 'n2', ok: false, feedback: '信息不足。工作人员不知道你要办什么。' }
      ] },
      n2: { speaker: 'mitarbeiterin', de: 'Haben Sie einen Termin?', zh: '您有预约吗？', choices: [
        { de: 'Ja, um zehn Uhr. Mein Name ist Wang.', zh: '有，十点。我姓王。', next: 'n3', ok: true, feedback: '报时间和姓名，效率最高。' },
        { de: 'Nein, muss ich einen Termin machen?', zh: '没有，我需要预约吗？', next: 'n2b', ok: true, feedback: '不确定时直接问，避免白跑。' }
      ] },
      n2b: { speaker: 'mitarbeiterin', de: 'Ja, bitte vereinbaren Sie online einen Termin.', zh: '是的，请在网上预约。', choices: [
        { de: 'Danke für die Information.', zh: '谢谢您的信息。', next: 'done', ok: true, feedback: '获得信息并礼貌结束。下次记得先预约。' }
      ] },
      n3: { speaker: 'mitarbeiterin', de: 'Ihre Dokumente, bitte.', zh: '请出示您的证件。', choices: [
        { de: 'Hier sind mein Pass und die Wohnungsgeberbestätigung.', zh: '这是我的护照和房东确认。', next: 'n4', ok: true, feedback: '常见材料：护照 + 房东确认。' },
        { de: 'Ich habe nur meinen Pass.', zh: '我只有护照。', next: 'n3b', ok: true, feedback: '材料不全也没关系，诚实说明即可。' }
      ] },
      n3b: { speaker: 'mitarbeiterin', de: 'Wir brauchen auch die Wohnungsgeberbestätigung.', zh: '我们还需要房东确认。', choices: [
        { de: 'Verstehe. Kann ich sie später nachreichen?', zh: '明白。我可以之后补交吗？', next: 'n4', ok: true, feedback: 'nachreichen 表示补交，很实用。' }
      ] },
      n4: { speaker: 'mitarbeiterin', de: 'Bitte füllen Sie dieses Formular aus.', zh: '请填写这份表格。', choices: [
        { de: 'Entschuldigung, was bedeutet „Familienstand“?', zh: '不好意思，“婚姻状况”是什么意思？', next: 'n4b', ok: true, feedback: '不懂就问，别猜着填。' },
        { de: 'Okay, ich fülle es aus.', zh: '好的，我来填。', next: 'n5', ok: true, feedback: '可以。' }
      ] },
      n4b: { speaker: 'mitarbeiterin', de: 'Das heißt: ledig, verheiratet oder geschieden.', zh: '意思是：未婚、已婚或离异。', choices: [
        { de: 'Danke. Ich bin ledig.', zh: '谢谢。我未婚。', next: 'n5', ok: true, feedback: '准确回答。' }
      ] },
      n5: { speaker: 'mitarbeiterin', de: 'Danke. Hier ist Ihre Meldebescheinigung.', zh: '谢谢。这是您的登记证明。', choices: [
        { de: 'Vielen Dank. Schönen Tag noch!', zh: '非常感谢。祝您愉快！', next: 'done', ok: true, feedback: '完成登记。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });

  /* ---------- 聚会 ---------- */
  C.dialogue({
    id: 'd.party', title: '朋友聚会', titleDe: 'Auf der Party',
    scene: 'party', npc: 'felix', level: 'A1', lesson: 'A1-U09-10',
    start: 'n1',
    nodes: {
      n1: { speaker: 'felix', de: 'Hey Bao! Schön, dass du gekommen bist!', zh: '嘿 Bao！你能来真好！', choices: [
        { de: 'Danke für die Einladung! Ich freue mich.', zh: '谢谢邀请！我很开心。', next: 'n2', ok: true, feedback: 'sich freuen 表达高兴，很自然。' },
        { de: 'Ja, ich bin gekommen.', zh: '是的，我来了。', next: 'n2', ok: false, feedback: '有点干巴巴。可以加一句感谢或感受。' }
      ] },
      n2: { speaker: 'felix', de: 'Was möchtest du trinken?', zh: '你想喝什么？', choices: [
        { de: 'Ein Wasser, bitte.', zh: '请给我一杯水。', next: 'n3', ok: true, feedback: '简单自然。' },
        { de: 'Ich nehme ein Bier. Danke!', zh: '我要一杯啤酒。谢谢！', next: 'n3', ok: true, feedback: 'nehmen 点饮料很常用。' }
      ] },
      n3: { speaker: 'felix', de: 'Wie war dein Wochenende?', zh: '你周末过得怎么样？', choices: [
        { de: 'Gut! Ich habe einen Ausflug gemacht.', zh: '很好！我去郊游了。', next: 'n4', ok: true, feedback: '完成时描述过去，正确。' },
        { de: 'Ich war zu Hause und habe gelesen.', zh: '我在家读书。', next: 'n4', ok: true, feedback: '也很自然。' }
      ] },
      n4: { speaker: 'felix', de: 'Klingt gut! Möchtest du etwas essen?', zh: '听起来不错！你想吃点什么吗？', choices: [
        { de: 'Ja, gerne. Was gibt es?', zh: '好啊。有什么吃的？', next: 'n5', ok: true, feedback: 'Es gibt ... 问“有什么”。' },
        { de: 'Nein, danke. Ich habe schon gegessen.', zh: '不用，谢谢。我已经吃过了。', next: 'n5b', ok: true, feedback: '完成时否定，表达清楚。' }
      ] },
      n5: { speaker: 'felix', de: 'Es gibt Salat, Brot und Käse.', zh: '有沙拉、面包和奶酪。', choices: [
        { de: 'Ich nehme den Salat. Der sieht lecker aus.', zh: '我要沙拉。看起来很好吃。', next: 'n6', ok: true, feedback: 'aussehen 是“看起来”，很实用。' }
      ] },
      n5b: { speaker: 'felix', de: 'Alles klar. Möchtest du später einen Kaffee?', zh: '好的。你一会儿要咖啡吗？', choices: [
        { de: 'Gerne, später. Danke!', zh: '好呀，一会儿。谢谢！', next: 'n6', ok: true, feedback: '很好。' }
      ] },
      n6: { speaker: 'felix', de: 'Übrigens, dein Deutsch wird immer besser!', zh: '顺便说一句，你的德语越来越好了！', choices: [
        { de: 'Danke! Ich übe jeden Tag.', zh: '谢谢！我每天练习。', next: 'n7', ok: true, feedback: '自然回应夸奖。' },
        { de: 'Nein, mein Deutsch ist schlecht.', zh: '不，我的德语很差。', next: 'n7', ok: false, feedback: '过度自谦会让对话尴尬。可以感谢并说还在学。' }
      ] },
      n7: { speaker: 'felix', de: 'Weiter so! Noch ein Wasser?', zh: '继续加油！再来一杯水？', choices: [
        { de: 'Ja, gerne. Danke!', zh: '好呀。谢谢！', next: 'done', ok: true, feedback: '完成聚会对话。' },
        { de: 'Nein, danke. Ich muss langsam gehen.', zh: '不用了，谢谢。我该走了。', next: 'done', ok: true, feedback: '礼貌结束社交。' }
      ] }
    },
    reward: { xp: 20, coins: 10 }
  });

  /* ---------- NPC：布鲁诺发音小测 ---------- */
  C.dialogue({
    id: 'd.bruno_quiz', title: '布鲁诺的长短音小测', titleDe: 'Brunos Aussprache-Quiz',
    scene: 'station', npc: 'bruno', level: 'L0', quest: 'quest.bruno',
    start: 'q1',
    nodes: {
      q1: { speaker: 'bruno', de: 'Hör gut zu: Ich sage ein Wort. Ist es „Stadt“ oder „Staat“?', zh: '仔细听：我说一个词。是 Stadt 还是 Staat？', audio: 'Stadt', choices: [
        { de: 'Stadt', zh: '城市（短音）', next: 'q2', ok: true, feedback: '对。Stadt 的 a 短促。' },
        { de: 'Staat', zh: '国家（长音）', next: 'q1b', ok: false, feedback: '再听一次：短促的是 Stadt。' }
      ] },
      q1b: { speaker: 'bruno', de: 'Noch einmal, langsam: Stadt — Staat. Welches Wort war kurz?', zh: '再来一次，慢速：Stadt — Staat。哪个词是短音？', audio: 'Stadt', choices: [
        { de: 'Stadt', zh: '城市', next: 'q2', ok: true, feedback: '对了。' }
      ] },
      q2: { speaker: 'bruno', de: 'Gut! Jetzt: „Buch“ oder „Buch“? Nein, Scherz. Hör zu: Buch.', zh: '很好！现在：Buch。注意 ch 的读音。', audio: 'Buch', choices: [
        { de: 'ach-Laut [x]', zh: '喉部摩擦音', next: 'q3', ok: true, feedback: '正确，u 后面读 [x]。' },
        { de: 'ich-Laut [ç]', zh: '前部摩擦音', next: 'q2b', ok: false, feedback: 'Buch 的 ch 前面是 u，读 [x]。' }
      ] },
      q2b: { speaker: 'bruno', de: 'Das ch nach a, o, u klingt hinten im Mund. Noch einmal: Buch.', zh: 'a、o、u 后面的 ch 在口腔后部摩擦。再听：Buch。', audio: 'Buch', choices: [
        { de: 'ach-Laut [x]', zh: '喉部摩擦音', next: 'q3', ok: true, feedback: '这次对了。' }
      ] },
      q3: { speaker: 'bruno', de: 'Letzte Frage: „sieben“ oder „siebzehn“?', zh: '最后一个问题：sieben 还是 siebzehn？', audio: 'siebzehn', choices: [
        { de: 'siebzehn', zh: '十七', next: 'q4', ok: true, feedback: '对，-zehn 结尾是十几。' },
        { de: 'sieben', zh: '七', next: 'q3b', ok: false, feedback: '注意词尾 zehn。' }
      ] },
      q3b: { speaker: 'bruno', de: 'Hör den Unterschied: sieben — siebzehn.', zh: '听区别：sieben —— siebzehn。', audio: 'siebzehn', choices: [
        { de: 'siebzehn', zh: '十七', next: 'q4', ok: true, feedback: '没错。' }
      ] },
      q4: { speaker: 'bruno', de: 'Sehr gut, Bao! Deine Ohren arbeiten besser als deine Aussprache. Das ist ein Kompliment!', zh: '很好，Bao！你的耳朵比你的发音更努力。这是夸奖！', choices: [
        { de: 'Danke, Bruno. Ich übe weiter.', zh: '谢谢，布鲁诺。我会继续练。', next: 'done', ok: true, feedback: '完成发音小测。' }
      ] }
    },
    reward: { xp: 40, coins: 20, item: 'item.bookmark' }
  });

  /* ---------- NPC：吉塞拉的规则课 ---------- */
  C.dialogue({
    id: 'd.gisela_rules', title: '吉塞拉的垃圾分类课', titleDe: 'Giselas Mülltrennung',
    scene: 'cityhall', npc: 'gisela', level: 'A1', quest: 'quest.gisela',
    start: 'g1',
    nodes: {
      g1: { speaker: 'gisela', de: 'Bao! Wo kommt eine leere Glasflasche hin?', zh: 'Bao！空玻璃瓶该扔到哪里？', choices: [
        { de: 'In den Glascontainer.', zh: '玻璃回收箱。', next: 'g2', ok: true, feedback: '对。玻璃通常按颜色分投。' },
        { de: 'In den Restmüll.', zh: '其他垃圾。', next: 'g1b', ok: false, feedback: '玻璃应投玻璃回收箱，不是 Restmüll。' }
      ] },
      g1b: { speaker: 'gisela', de: 'Nein. Glas kommt in den Glascontainer, nach Farben getrennt.', zh: '不对。玻璃要按颜色分投玻璃回收箱。', choices: [
        { de: 'Verstanden. Danke!', zh: '明白了。谢谢！', next: 'g2', ok: true, feedback: '记住这个规则。' }
      ] },
      g2: { speaker: 'gisela', de: 'Und wohin kommt der Joghurtbecher?', zh: '酸奶杯扔到哪里？', choices: [
        { de: 'In den Gelben Sack oder die Gelbe Tonne.', zh: '黄色垃圾袋或黄色垃圾桶。', next: 'g3', ok: true, feedback: '对，包装类通常投黄袋/黄桶。' },
        { de: 'In den Biomüll.', zh: '生物垃圾。', next: 'g2b', ok: false, feedback: '酸奶杯是包装，通常投黄袋。' }
      ] },
      g2b: { speaker: 'gisela', de: 'Der Becher ist Verpackung. Verpackungen kommen in den Gelben Sack.', zh: '这个杯子是包装。包装投黄色垃圾袋。', choices: [
        { de: 'Okay, jetzt weiß ich es.', zh: '好，现在我知道了。', next: 'g3', ok: true, feedback: '很好。' }
      ] },
      g3: { speaker: 'gisela', de: 'Letzte Frage: Darf man am Sonntag Rasen mähen?', zh: '最后一个问题：周日可以剪草坪吗？', choices: [
        { de: 'Nein, sonntags ist Ruhetag.', zh: '不可以，周日是安静日。', next: 'g4', ok: true, feedback: '多数地区周日有噪音限制，具体以当地规定为准。' },
        { de: 'Ja, natürlich.', zh: '当然可以。', next: 'g3b', ok: false, feedback: '德国多数地区周日禁止使用吵闹的园艺机械。' }
      ] },
      g3b: { speaker: 'gisela', de: 'Sonntags ist Ruhetag. Laute Gartengeräte sind meistens verboten.', zh: '周日是安静日。吵闹的园艺工具多数地方禁止。', choices: [
        { de: 'Gut zu wissen. Danke!', zh: '知道了。谢谢！', next: 'g4', ok: true, feedback: '具体规定各州/城市不同，办事前查当地官网。' }
      ] },
      g4: { speaker: 'gisela', de: 'Sehr gut. Ordnung ist wichtig, aber Freundlichkeit auch.', zh: '很好。秩序重要，友善也重要。', choices: [
        { de: 'Danke für die Lektion, Gisela.', zh: '谢谢你的课，吉塞拉。', next: 'done', ok: true, feedback: '完成规则课。' }
      ] }
    },
    reward: { xp: 40, coins: 20, item: 'item.sign' }
  });

  /* ---------- NPC：费利克斯的咖啡馆 ---------- */
  C.dialogue({
    id: 'd.felix_cafe', title: '费利克斯的咖啡馆', titleDe: 'In Felix’ Café',
    scene: 'market', npc: 'felix', level: 'A1', quest: 'quest.felix',
    start: 'f1',
    nodes: {
      f1: { speaker: 'felix', de: 'Hey! Was darf ich dir bringen?', zh: '嘿！给你拿点什么？', choices: [
        { de: 'Was empfehlen Sie?', zh: '您推荐什么？', next: 'f2', ok: true, feedback: 'Was empfehlen Sie? 很自然。' },
        { de: 'Einen Kaffee, bitte.', zh: '一杯咖啡，谢谢。', next: 'f3', ok: true, feedback: '直接点单也没问题。' }
      ] },
      f2: { speaker: 'felix', de: 'Unsere heiße Schokolade ist sehr gut. Aber sie ist süß.', zh: '我们的热巧克力很好。不过很甜。', choices: [
        { de: 'Dann nehme ich lieber einen Tee.', zh: '那我还是喝茶吧。', next: 'f3', ok: true, feedback: 'lieber 表示“更愿意”，很自然。' },
        { de: 'Ich nehme die heiße Schokolade.', zh: '我要热巧克力。', next: 'f3', ok: true, feedback: '很好。' }
      ] },
      f3: { speaker: 'felix', de: 'Kommt sofort. Übrigens, du wohnst jetzt hier in der Nähe?', zh: '马上来。顺便问一下，你现在住这附近？', choices: [
        { de: 'Ja, in der Lindenstraße. Seit zwei Wochen.', zh: '是的，在菩提树街。已经两周了。', next: 'f4', ok: true, feedback: '地址 + seit 持续时间，信息完整。' },
        { de: 'Ja, hier um die Ecke.', zh: '是的，就在拐角。', next: 'f4', ok: true, feedback: 'um die Ecke 很地道。' }
      ] },
      f4: { speaker: 'felix', de: 'Wie findest du die Stadt?', zh: '你觉得这座城市怎么样？', choices: [
        { de: 'Sie ist schön, aber ein bisschen laut.', zh: '很漂亮，但有点吵。', next: 'f5', ok: true, feedback: '评价用形容词 + aber，自然。' },
        { de: 'Ich kenne sie noch nicht gut.', zh: '我还不太了解。', next: 'f5', ok: true, feedback: '诚实也很好。' }
      ] },
      f5: { speaker: 'felix', de: 'Am Samstag ist ein Fest am Marktplatz. Kommst du mit?', zh: '周六集市广场有活动。你一起来吗？', choices: [
        { de: 'Gerne! Wann treffen wir uns?', zh: '好呀！我们什么时候见？', next: 'f6', ok: true, feedback: '接受邀请并问细节。' },
        { de: 'Leider nicht, ich arbeite am Samstag.', zh: '很遗憾不行，我周六工作。', next: 'f6b', ok: true, feedback: '礼貌拒绝。' }
      ] },
      f6b: { speaker: 'felix', de: 'Schade! Dann vielleicht am Sonntag?', zh: '可惜！那周日呢？', choices: [
        { de: 'Sonntag passt gut.', zh: '周日可以。', next: 'f6', ok: true, feedback: '给出替代时间。' },
        { de: 'Sonntag muss ich lernen. Beim nächsten Mal!', zh: '周日我得学习。下次吧！', next: 'f7', ok: true, feedback: '礼貌结束。' }
      ] },
      f6: { speaker: 'felix', de: 'Um sechs am Brunnen. Bring einen Freund mit!', zh: '六点，在喷泉边。带个朋友来！', choices: [
        { de: 'Alles klar. Bis Samstag!', zh: '好的。周六见！', next: 'f7', ok: true, feedback: '完成社交约约。' }
      ] },
      f7: { speaker: 'felix', de: 'Perfekt. Der Kaffee geht auf mich.', zh: '完美。这杯咖啡我请。', choices: [
        { de: 'Danke, Felix! Das ist nett.', zh: '谢谢，费利克斯！你真好。', next: 'done', ok: true, feedback: '完成咖啡馆任务。' }
      ] }
    },
    reward: { xp: 35, coins: 18, item: 'item.cup' }
  });

  /* ---------- NPC：莫莫的听力游戏 ---------- */
  C.dialogue({
    id: 'd.momo_listen', title: '莫莫的听力游戏', titleDe: 'Momos Hörspiel',
    scene: 'apartment', npc: 'momo', level: 'A1', quest: 'quest.momo',
    start: 'm1',
    nodes: {
      m1: { speaker: 'momo', de: 'Pssst! Ich habe drei Geräusche aufgenommen. Hörst du die Zahlen?', zh: '嘘！我录了三个声音。你听到数字了吗？', audio: 'zweiundzwanzig', choices: [
        { de: '22', zh: '二十二', next: 'm2', ok: true, feedback: 'zweiundzwanzig 是 22。' },
        { de: '2', zh: '二', next: 'm1b', ok: false, feedback: '注意后面的 -und-zwanzig。' }
      ] },
      m1b: { speaker: 'momo', de: 'Noch einmal: zwei-und-zwanzig.', zh: '再听一次：二和二十。', audio: 'zweiundzwanzig', choices: [
        { de: '22', zh: '二十二', next: 'm2', ok: true, feedback: '答对了。' }
      ] },
      m2: { speaker: 'momo', de: 'Gut! Und jetzt?', zh: '很好！那这个呢？', audio: 'Montag', choices: [
        { de: 'Montag', zh: '星期一', next: 'm3', ok: true, feedback: '对，Montag。' },
        { de: 'Mittwoch', zh: '星期三', next: 'm2b', ok: false, feedback: 'Montag 开头是 Mon-。' }
      ] },
      m2b: { speaker: 'momo', de: 'Hör auf den Anfang: Mon-tag.', zh: '听开头：Mon-tag。', audio: 'Montag', choices: [
        { de: 'Montag', zh: '星期一', next: 'm3', ok: true, feedback: '对了。' }
      ] },
      m3: { speaker: 'momo', de: 'Letztes Geräusch. Achtung, es ist ein ganzer Satz!', zh: '最后一个声音。注意，是一整句话！', audio: 'Ich hätte gerne zwei Brötchen.', choices: [
        { de: 'Ich hätte gerne zwei Brötchen.', zh: '我想要两个小面包。', next: 'm4', ok: true, feedback: '听得很准！' },
        { de: 'Ich habe zwei Brötchen.', zh: '我有两个小面包。', next: 'm3b', ok: false, feedback: '注意 hätte gerne，不是 habe。' }
      ] },
      m3b: { speaker: 'momo', de: 'Fast! Es war: Ich hätte gerne zwei Brötchen.', zh: '差一点！是：我想要两个小面包。', audio: 'Ich hätte gerne zwei Brötchen.', choices: [
        { de: 'Jetzt höre ich es.', zh: '现在我听出来了。', next: 'm4', ok: true, feedback: '多听几遍是正常的。' }
      ] },
      m4: { speaker: 'momo', de: 'Super! Dein Ohr wird immer besser. Hier ist ein kleines Geschenk für dich.', zh: '太棒了！你的耳朵越来越好。送你一个小礼物。', choices: [
        { de: 'Danke, Momo!', zh: '谢谢你，莫莫！', next: 'done', ok: true, feedback: '完成听力游戏。' }
      ] }
    },
    reward: { xp: 35, coins: 18, item: 'item.acorn' }
  });

  /* ---------- 邻居噪音（非任务） ---------- */
  C.dialogue({
    id: 'd.neighbor', title: '楼上的音乐', titleDe: 'Die Musik von oben',
    scene: 'apartment', npc: 'nachbarin', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'nachbarin', de: 'Hallo? Kann ich Ihnen helfen?', zh: '您好？有什么事吗？', choices: [
        { de: 'Guten Abend. Die Musik ist gerade ziemlich laut.', zh: '晚上好。音乐现在挺吵的。', next: 'n2', ok: true, feedback: '陈述事实而不指责，语气更好。' },
        { de: 'Ihre Musik ist zu laut! Hören Sie sofort auf!', zh: '你的音乐太吵了！马上停下！', next: 'n1b', ok: false, feedback: '命令式容易激化矛盾。' }
      ] },
      n1b: { speaker: 'nachbarin', de: 'Wie bitte? Das ist aber unfreundlich.', zh: '什么？这也太不客气了。', choices: [
        { de: 'Entschuldigung. Es ist nur sehr laut bei mir.', zh: '对不起。只是我这边真的很吵。', next: 'n2', ok: true, feedback: '及时缓和，很好。' }
      ] },
      n2: { speaker: 'nachbarin', de: 'Oh, Entschuldigung. Ich wusste das nicht.', zh: '哦，抱歉，我没注意到。', choices: [
        { de: 'Kein Problem. Könnten Sie die Musik leiser machen?', zh: '没关系。您能把音乐调小一点吗？', next: 'n3', ok: true, feedback: 'Könnten Sie ...? 是最礼貌的请求。' },
        { de: 'Sie müssen leiser machen.', zh: '您必须调小。', next: 'n3', ok: false, feedback: '语气偏硬，用 Könnten Sie 更好。' }
      ] },
      n3: { speaker: 'nachbarin', de: 'Natürlich. Danke für den Hinweis.', zh: '当然。谢谢提醒。', choices: [
        { de: 'Danke, schönen Abend noch!', zh: '谢谢，晚上愉快！', next: 'done', ok: true, feedback: '友善收尾。' }
      ] }
    },
    reward: { xp: 15, coins: 5 }
  });

  /* ---------- 服装店退换货 ---------- */
  C.dialogue({
    id: 'd.umtausch', title: '退换一件外套', titleDe: 'Die Jacke umtauschen',
    scene: 'market', npc: 'verkäuferin', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'verkäuferin', de: 'Guten Tag! Kann ich Ihnen helfen?', zh: '您好！需要帮忙吗？', choices: [
        { de: 'Guten Tag. Ich möchte diese Jacke umtauschen.', zh: '您好。我想换这件外套。', next: 'n2', ok: true, feedback: '直接说明来意，很高效。' },
        { de: 'Die Jacke ist schlecht.', zh: '这件外套很差。', next: 'n1b', ok: false, feedback: 'schlecht 太笼统，也不够礼貌。说明具体问题更好。' }
      ] },
      n1b: { speaker: 'verkäuferin', de: 'Was ist denn das Problem?', zh: '那是什么问题呢？', choices: [
        { de: 'Der Reißverschluss ist kaputt.', zh: '拉链坏了。', next: 'n2', ok: true, feedback: '具体说明问题，店员才能处理。' }
      ] },
      n2: { speaker: 'verkäuferin', de: 'Haben Sie den Kassenbon?', zh: '您有小票吗？', choices: [
        { de: 'Ja, hier bitte.', zh: '有，给您。', next: 'n3', ok: true, feedback: '保留小票让退换顺利很多。' },
        { de: 'Nein, den habe ich verloren.', zh: '没有，我弄丢了。', next: 'n2b', ok: true, feedback: '诚实说明，店员可能会查购买记录或提供其他方案。' }
      ] },
      n2b: { speaker: 'verkäuferin', de: 'Schade. Vielleicht können wir es anders lösen. Möchten Sie es umtauschen oder zurückgeben?', zh: '可惜。也许我们可以换个办法。您想换货还是退货？', choices: [
        { de: 'Ich möchte es umtauschen.', zh: '我想换货。', next: 'n3', ok: true, feedback: '说清诉求即可。' }
      ] },
      n3: { speaker: 'verkäuferin', de: 'Möchten Sie eine andere Größe oder eine andere Farbe?', zh: '您想要别的尺码还是别的颜色？', choices: [
        { de: 'Eine Nummer größer, bitte. In Blau, wenn möglich.', zh: '请大一号。如果可以，要蓝色的。', next: 'n4', ok: true, feedback: '尺码 + 颜色，说得很完整。' },
        { de: 'Ich möchte mein Geld zurück.', zh: '我想退款。', next: 'n4b', ok: true, feedback: '也可以，但要先确认商家的退货政策。' }
      ] },
      n4b: { speaker: 'verkäuferin', de: 'Das ist leider nur bei defekter Ware möglich. Aber ich kann Ihnen ein anderes Modell zeigen.', zh: '很遗憾，只有商品有质量问题时才能退款。不过我可以给您看另一个款式。', choices: [
        { de: 'Okay, dann schaue ich mir ein anderes Modell an.', zh: '好的，那我看看另一个款式。', next: 'n4', ok: true, feedback: '灵活处理，沟通很自然。' }
      ] },
      n4: { speaker: 'verkäuferin', de: 'Hier ist die blaue Jacke in Größe 40. Die Umkleidekabine ist dort drüben.', zh: '这是40码的蓝色外套。试衣间在那边。', choices: [
        { de: 'Danke schön!', zh: '谢谢！', next: 'done', ok: true, feedback: '完成退换货沟通。' }
      ] }
    },
    reward: { xp: 25, coins: 12 }
  });

  /* ---------- 电话预约与改期 ---------- */
  C.dialogue({
    id: 'd.termin_telefon', title: '打电话预约医生', titleDe: 'Termin am Telefon',
    scene: 'clinic', npc: 'mitarbeiterin', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiterin', de: 'Praxis Doktor Lang. Guten Tag!', zh: '朗医生诊所。您好！', choices: [
        { de: 'Guten Tag. Ich möchte einen Termin machen.', zh: '您好。我想预约。', next: 'n2', ok: true, feedback: '开门见山，礼貌清楚。' },
        { de: 'Hallo. Ich bin krank. Termin!', zh: '你好。我病了。预约！', next: 'n1b', ok: false, feedback: '太生硬。用完整句和礼貌语气更好。' }
      ] },
      n1b: { speaker: 'mitarbeiterin', de: 'Entschuldigung, wie bitte?', zh: '不好意思，您说什么？', choices: [
        { de: 'Entschuldigung. Ich möchte einen Termin machen, bitte.', zh: '对不起。我想预约，谢谢。', next: 'n2', ok: true, feedback: '及时修正语气，很好。' }
      ] },
      n2: { speaker: 'mitarbeiterin', de: 'Natürlich. Sind Sie schon bei uns Patient?', zh: '当然。您是我们的老病人吗？', choices: [
        { de: 'Nein, ich bin neu hier.', zh: '不是，我是新来的。', next: 'n3', ok: true, feedback: '新病人通常需要带保险卡。' },
        { de: 'Ja, seit letztem Jahr.', zh: '是的，从去年开始。', next: 'n3b', ok: true, feedback: '很好。' }
      ] },
      n3b: { speaker: 'mitarbeiterin', de: 'Danke. Wie ist Ihr Name?', zh: '谢谢。请问您叫什么名字？', choices: [
        { de: 'Bao Wang, W-A-N-G.', zh: '王宝，W-A-N-G。', next: 'n4', ok: true, feedback: '拼出姓氏，信息更准确。' }
      ] },
      n3: { speaker: 'mitarbeiterin', de: 'Kein Problem. Bringen Sie bitte Ihre Versicherungskarte mit. Wie ist Ihr Name?', zh: '没问题。请带上您的保险卡。请问您叫什么名字？', choices: [
        { de: 'Bao Wang. Bitte buchstabieren: W-A-N-G.', zh: '王宝。拼一下：W-A-N-G。', next: 'n4', ok: true, feedback: '拼写清楚。' }
      ] },
      n4: { speaker: 'mitarbeiterin', de: 'Haben Sie am Dienstagvormittag Zeit?', zh: '您周二上午有空吗？', choices: [
        { de: 'Leider nicht. Geht es auch am Mittwoch?', zh: '很遗憾不行。周三也可以吗？', next: 'n5', ok: true, feedback: '礼貌拒绝并提出替代时间。' },
        { de: 'Ja, das passt gut.', zh: '有的，很合适。', next: 'n5b', ok: true, feedback: '接受即可。' }
      ] },
      n5: { speaker: 'mitarbeiterin', de: 'Am Mittwoch um zehn Uhr wäre frei.', zh: '周三十点有空。', choices: [
        { de: 'Das passt mir gut. Vielen Dank!', zh: '我很合适。非常感谢！', next: 'n6', ok: true, feedback: '确认预约。' }
      ] },
      n5b: { speaker: 'mitarbeiterin', de: 'Dann hätten wir Dienstag um halb neun.', zh: '那我们安排周二八点半。', choices: [
        { de: 'Halb neun? In Ordnung, danke.', zh: '八点半？好的，谢谢。', next: 'n6', ok: true, feedback: '复述时间确认，避免听错。' }
      ] },
      n6: { speaker: 'mitarbeiterin', de: 'Und wenn Sie krank sind, sagen Sie bitte rechtzeitig ab.', zh: '如果您生病来不了，请提前取消预约。', choices: [
        { de: 'Natürlich. Bis Mittwoch. Auf Wiederhören!', zh: '当然。周三见。再见！', next: 'done', ok: true, feedback: '完成电话预约。' }
      ] }
    },
    reward: { xp: 25, coins: 12 }
  });

  /* ---------- 邮局寄信与包裹 ---------- */
  C.dialogue({
    id: 'd.post', title: '在邮局寄包裹', titleDe: 'Ein Paket aufgeben',
    scene: 'cityhall', npc: 'mitarbeiter', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiter', de: 'Guten Morgen! Was kann ich für Sie tun?', zh: '早上好！有什么可以帮您？', choices: [
        { de: 'Ich möchte ein Paket nach China schicken.', zh: '我想往中国寄一个包裹。', next: 'n2', ok: true, feedback: '目标 + 动作，一句说明需求。' },
        { de: 'Paket China.', zh: '包裹 中国。', next: 'n1b', ok: false, feedback: '关键词能懂，但缺少动词和礼貌表达。' }
      ] },
      n1b: { speaker: 'mitarbeiter', de: 'Wie bitte? Was möchten Sie genau?', zh: '什么？您具体想做什么？', choices: [
        { de: 'Ich möchte ein Paket nach China schicken.', zh: '我想往中国寄一个包裹。', next: 'n2', ok: true, feedback: '完整表达就清楚了。' }
      ] },
      n2: { speaker: 'mitarbeiter', de: 'Wie schwer ist das Paket?', zh: '包裹有多重？', choices: [
        { de: 'Etwa zwei Kilo.', zh: '大约两公斤。', next: 'n3', ok: true, feedback: 'Etwa = 大约，很自然。' },
        { de: 'Ich weiß nicht. Können Sie es wiegen?', zh: '我不知道。您能称一下吗？', next: 'n3', ok: true, feedback: '不确定时的实用表达。' }
      ] },
      n3: { speaker: 'mitarbeiter', de: 'Das kostet 18 Euro. Möchten Sie mit Sendungsverfolgung?', zh: '一共18欧。您要带物流追踪吗？', choices: [
        { de: 'Ja, bitte mit Sendungsverfolgung.', zh: '要，请带物流追踪。', next: 'n4', ok: true, feedback: 'Sendungsverfolgung 是“物流追踪”。' },
        { de: 'Nein, das ist nicht nötig.', zh: '不用，没必要。', next: 'n4', ok: true, feedback: '也可以。' }
      ] },
      n4: { speaker: 'mitarbeiter', de: 'Bitte füllen Sie diesen Schein aus. Und was ist im Paket?', zh: '请填写这张单子。包裹里是什么？', choices: [
        { de: 'Kleidung und ein Buch.', zh: '衣服和一本书。', next: 'n5', ok: true, feedback: '如实申报内容物。' },
        { de: 'Nur Geschenke.', zh: '只是礼物。', next: 'n5', ok: true, feedback: '也可以，但要如实填写。' }
      ] },
      n5: { speaker: 'mitarbeiter', de: 'Alles klar. Hier ist Ihre Quittung.', zh: '好的。这是您的收据。', choices: [
        { de: 'Vielen Dank. Wie lange dauert die Lieferung?', zh: '非常感谢。配送要多久？', next: 'n6', ok: true, feedback: '追问时效，很实用。' }
      ] },
      n6: { speaker: 'mitarbeiter', de: 'Etwa zwei bis drei Wochen.', zh: '大约两到三周。', choices: [
        { de: 'Danke, schönen Tag noch!', zh: '谢谢，祝您愉快！', next: 'done', ok: true, feedback: '完成邮局沟通。' }
      ] }
    },
    reward: { xp: 20, coins: 10 }
  });

  /* ---------- 银行开户（1.0.6 新增） ---------- */
  C.dialogue({
    id: 'd.bank', title: '在银行开户', titleDe: 'Ein Konto eröffnen',
    scene: 'cityhall', npc: 'mitarbeiterin', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiterin', de: 'Guten Tag! Was kann ich für Sie tun?', zh: '您好！有什么可以帮您？', choices: [
        { de: 'Guten Tag. Ich möchte ein Konto eröffnen.', zh: '您好。我想开一个账户。', next: 'n2', ok: true, feedback: '开门见山说明需求，Konto eröffnen 是固定搭配。' },
        { de: 'Konto. Schnell.', zh: '账户。快点。', next: 'n1b', ok: false, feedback: '太生硬了，缺少问候和完整动词。' }
      ] },
      n1b: { speaker: 'mitarbeiterin', de: 'Wie bitte? Möchten Sie ein Konto eröffnen?', zh: '什么？您是想开一个账户吗？', choices: [
        { de: 'Ja, ich möchte ein Konto eröffnen.', zh: '是的，我想开一个账户。', next: 'n2', ok: true, feedback: '完整句就清楚了。' }
      ] },
      n2: { speaker: 'mitarbeiterin', de: 'Gern. Haben Sie Ihren Pass und Ihre Anmeldung dabei?', zh: '好的。您带护照和登记证明了吗？', choices: [
        { de: 'Ja, hier sind mein Pass und meine Meldebescheinigung.', zh: '带了，这是我的护照和登记证明。', next: 'n3', ok: true, feedback: '办理银行业务通常需要护照和住址登记证明。' },
        { de: 'Ja, ich habe alles.', zh: '是的，我都带了。', next: 'n3', ok: true, feedback: '可以，但直接说证件名称更清楚。' }
      ] },
      n3: { speaker: 'mitarbeiterin', de: 'Möchten Sie auch eine Bankkarte?', zh: '您也需要一张银行卡吗？', choices: [
        { de: 'Ja, bitte. Kann ich mit Karte bezahlen?', zh: '要的。我可以刷卡支付吗？', next: 'n4', ok: true, feedback: '用 mit Karte bezahlen 问刷卡，很实用。' },
        { de: 'Nein, danke. Ich brauche nur das Konto.', zh: '不用了。我只需要账户。', next: 'n4', ok: true, feedback: '也可以，按自己的需要选择。' }
      ] },
      n4: { speaker: 'mitarbeiterin', de: 'Die Karte kommt per Post. Brauchen Sie Online-Banking?', zh: '银行卡会邮寄给您。您需要网上银行吗？', choices: [
        { de: 'Ja, bitte. Ich möchte Geld überweisen.', zh: '需要。我想转账。', next: 'n5', ok: true, feedback: 'überweisen 是转账，开户时常问。' },
        { de: 'Vielleicht später. Zuerst möchte ich Geld abheben.', zh: '也许以后吧。我先想取钱。', next: 'n5', ok: true, feedback: 'abheben 是取钱。' }
      ] },
      n5: { speaker: 'mitarbeiterin', de: 'Der Automat ist draußen links. Brauchen Sie Hilfe?', zh: '取款机在外面左边。您需要帮忙吗？', choices: [
        { de: 'Ja, bitte zeigen Sie mir, wie es geht.', zh: '需要，请告诉我怎么操作。', next: 'n6', ok: true, feedback: '请人演示用 zeigen Sie mir, wie es geht。' },
        { de: 'Nein, danke. Ich probiere es selbst.', zh: '不用，谢谢。我自己试试。', next: 'n6', ok: true, feedback: 'selbst probieren 很自然。' }
      ] },
      n6: { speaker: 'mitarbeiterin', de: 'Hier ist Ihre Karte. Bitte unterschreiben Sie unten.', zh: '这是您的银行卡。请在下面签名。', choices: [
        { de: 'Natürlich. Ist das so richtig?', zh: '当然。这样对吗？', next: 'n7', ok: true, feedback: '不确定时可以礼貌确认。' },
        { de: 'Wo muss ich unterschreiben?', zh: '我该在哪里签名？', next: 'n7', ok: true, feedback: 'unterschreiben 是签名。' }
      ] },
      n7: { speaker: 'mitarbeiterin', de: 'Perfekt. Ihr Konto ist ab morgen aktiv.', zh: '很好。您的账户从明天起生效。', choices: [
        { de: 'Vielen Dank für Ihre Hilfe!', zh: '非常感谢您的帮助！', next: 'done', ok: true, feedback: '完成银行开户沟通。' }
      ] }
    },
    reward: { xp: 20, coins: 10 }
  });

  /* ---------- 旅馆入住（1.0.6 新增） ---------- */
  C.dialogue({
    id: 'd.hotel', title: '旅馆入住', titleDe: 'Im Hotel einchecken',
    scene: 'station', npc: 'mitarbeiter', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiter', de: 'Guten Abend! Haben Sie reserviert?', zh: '晚上好！您预订了吗？', choices: [
        { de: 'Guten Abend. Ja, ich habe ein Zimmer reserviert. Auf den Namen Wang.', zh: '晚上好。是的，我订了一间房，姓王。', next: 'n2', ok: true, feedback: '预订信息说清姓名，前台很快能找到。' },
        { de: 'Guten Abend. Ich brauche ein Zimmer.', zh: '晚上好。我需要一间房。', next: 'n2', ok: true, feedback: '可以，但前台会先查有没有空房。' }
      ] },
      n2: { speaker: 'mitarbeiter', de: 'Einen Moment bitte... Ja, ein Einzelzimmer für zwei Nächte?', zh: '请稍等……是的，一间单人房住两晚？', choices: [
        { de: 'Genau, zwei Nächte.', zh: '对，两晚。', next: 'n3', ok: true, feedback: 'Genau 表示“正是、没错”。' },
        { de: 'Nein, ich bleibe drei Nächte.', zh: '不，我住三晚。', next: 'n2b', ok: true, feedback: '需要改预订，前台会处理。' }
      ] },
      n2b: { speaker: 'mitarbeiter', de: 'Kein Problem. Ich ändere die Buchung auf drei Nächte.', zh: '没问题。我把预订改成三晚。', choices: [
        { de: 'Vielen Dank. Was kostet die Nacht?', zh: '非常感谢。一晚多少钱？', next: 'n3', ok: true, feedback: '更改后确认价格是好习惯。' }
      ] },
      n3: { speaker: 'mitarbeiter', de: 'Darf ich bitte Ihren Ausweis sehen?', zh: '可以看一下您的证件吗？', choices: [
        { de: 'Natürlich, hier ist mein Pass.', zh: '当然，这是我的护照。', next: 'n4', ok: true, feedback: '入住登记通常需要护照或身份证。' },
        { de: 'Ich habe leider nur eine Kopie.', zh: '很遗憾我只有复印件。', next: 'n3b', ok: true, feedback: '遇到问题如实说明，再看能否补交。' }
      ] },
      n3b: { speaker: 'mitarbeiter', de: 'Eine Kopie ist okay. Bitte füllen Sie dieses Formular aus.', zh: '复印件可以。请填写这张表格。', choices: [
        { de: 'Gern. Brauche ich auch eine Unterschrift?', zh: '好的。我还需要签名吗？', next: 'n4', ok: true, feedback: '表单常需要签名 Unterschrift。' }
      ] },
      n4: { speaker: 'mitarbeiter', de: 'Frühstück ist von sieben bis zehn Uhr. Ist das in Ordnung?', zh: '早餐是七点到十点。可以吗？', choices: [
        { de: 'Ja, danke. Wo ist das Frühstückszimmer?', zh: '好的，谢谢。早餐室在哪里？', next: 'n5', ok: true, feedback: '顺势问地点，很自然。' },
        { de: 'Gibt es auch vegetarisches Frühstück?', zh: '有素食早餐吗？', next: 'n5', ok: true, feedback: 'vegetarisch 是素食的。' }
      ] },
      n5: { speaker: 'mitarbeiter', de: 'Ihr Zimmer ist Nummer 204. Der Aufzug ist rechts.', zh: '您的房间是 204。电梯在右边。', choices: [
        { de: 'Danke. Hat das Zimmer WLAN?', zh: '谢谢。房间有无线网络吗？', next: 'n6', ok: true, feedback: 'WLAN 是 Wi-Fi。' },
        { de: 'Danke. Wann muss ich auschecken?', zh: '谢谢。我什么时候必须退房？', next: 'n6', ok: true, feedback: 'auschecken 是退房。' }
      ] },
      n6: { speaker: 'mitarbeiter', de: 'Check-out ist um elf Uhr. WLAN ist kostenlos.', zh: '退房时间是十一点。无线网络免费。', choices: [
        { de: 'Alles klar, vielen Dank!', zh: '明白了，非常感谢！', next: 'done', ok: true, feedback: '完成旅馆入住沟通。' }
      ] }
    },
    reward: { xp: 20, coins: 10 }
  });

  /* ---------- 看房与租房（1.0.6 新增） ---------- */
  C.dialogue({
    id: 'd.wohnung', title: '看房与租房', titleDe: 'Eine Wohnung besichtigen',
    scene: 'apartment', npc: 'vermieter', level: 'A1',
    start: 'n1',
    nodes: {
      n1: { speaker: 'vermieter', de: 'Willkommen! Das ist die Wohnung. Sie hat zwei Zimmer.', zh: '欢迎！这就是公寓。它有两个房间。', choices: [
        { de: 'Die Wohnung ist schön und hell.', zh: '这套公寓很漂亮，也很明亮。', next: 'n2', ok: true, feedback: '先表达感受，再看细节。' },
        { de: 'Wie hoch ist die Miete?', zh: '租金是多少？', next: 'n2', ok: true, feedback: '直接问价格也是常见问题。' }
      ] },
      n2: { speaker: 'vermieter', de: 'Die Miete beträgt 650 Euro warm.', zh: '暖租是 650 欧。', choices: [
        { de: 'Sind die Nebenkosten darin enthalten?', zh: '附加费用包含在里面吗？', next: 'n3', ok: true, feedback: 'warm 通常表示含附加费，确认一下更稳妥。' },
        { de: '650 Euro ist mir zu teuer.', zh: '650 欧对我来说太贵了。', next: 'n3', ok: false, feedback: '语法可以，但看房时这样说会显得很直接；可以问清包含哪些费用。' }
      ] },
      n3: { speaker: 'vermieter', de: 'Ja, warm heißt inklusive Nebenkosten.', zh: '是的，暖租表示包含附加费用。', choices: [
        { de: 'Wie groß ist die Wohnung?', zh: '公寓有多大？', next: 'n4', ok: true, feedback: '问面积用 Wie groß。' },
        { de: 'Gibt es einen Balkon?', zh: '有阳台吗？', next: 'n4', ok: true, feedback: 'Gibt es ...? 是常用的“有……吗？”。' }
      ] },
      n4: { speaker: 'vermieter', de: '55 Quadratmeter, mit einem kleinen Balkon.', zh: '55 平方米，带一个小阳台。', choices: [
        { de: 'Wann kann ich einziehen?', zh: '我什么时候可以搬进来？', next: 'n5', ok: true, feedback: 'einziehen 是搬入。' },
        { de: 'Ist die Küche neu?', zh: '厨房是新的吗？', next: 'n5', ok: true, feedback: '继续问房屋细节，很自然。' }
      ] },
      n5: { speaker: 'vermieter', de: 'Ab dem ersten Juli. Die Küche ist neu.', zh: '七月一日起可以入住。厨房是新的。', choices: [
        { de: 'Wie hoch ist die Kaution?', zh: '押金是多少？', next: 'n6', ok: true, feedback: 'Kaution 是押金。' },
        { de: 'Gibt es einen Keller?', zh: '有地下室吗？', next: 'n6', ok: true, feedback: 'Keller 是地下室/储藏间。' }
      ] },
      n6: { speaker: 'vermieter', de: 'Die Kaution sind zwei Monatsmieten. Der Keller ist dabei.', zh: '押金是两个月的房租。地下室也包含在内。', choices: [
        { de: 'Alles klar. Ich interessiere mich sehr für die Wohnung.', zh: '明白了。我对这套公寓很感兴趣。', next: 'n7', ok: true, feedback: '表达兴趣用 sich interessieren für + 第四格。' },
        { de: 'Ich muss noch überlegen.', zh: '我还得考虑一下。', next: 'n7', ok: true, feedback: '需要时间考虑也可以诚实表达。' }
      ] },
      n7: { speaker: 'vermieter', de: 'Schön! Dann schicken Sie mir bitte Ihre Unterlagen.', zh: '好的！那请把您的材料发给我。', choices: [
        { de: 'Mache ich. Vielen Dank für die Besichtigung!', zh: '我会的。非常感谢您带我看房！', next: 'done', ok: true, feedback: '完成看房沟通。Besichtigung 是看房。' }
      ] }
    },
    reward: { xp: 25, coins: 12 }
  });
})();
