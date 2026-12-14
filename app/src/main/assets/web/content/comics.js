/* 原创熊猫漫画（用角色 SVG 组合成分镜，文字不烘焙进图片） */
(function () {
  var C = window.PP_CONTENT;

  C.comic('comic.arrival', [
    { bg: 'sky', left: 'bao-think', right: null, de: '', zh: '飞机落地。Bao 拖着一个比他还大的行李箱。', scene: 'plane' },
    { bg: 'cream', left: 'bao-wow', right: 'bruno-happy', de: 'Guten Tag! Sind Sie neu hier?', zh: '您好！您是新来的吗？', scene: 'station' },
    { bg: 'bamboo', left: 'bao-happy', right: 'bruno-happy', de: 'Ja! Ich heiße Bao. Ich komme aus China.', zh: '是的！我叫 Bao，来自中国。', scene: 'station' }
  ]);

  C.comic('comic.bakery', [
    { bg: 'cream', left: 'bao-happy', right: 'gisela-neutral', de: 'Guten Morgen! Ich hätte gerne zwei Brötchen.', zh: '早上好！我想要两个小面包。', scene: 'bakery' },
    { bg: 'cream', left: 'bao-wow', right: 'gisela-wow', de: 'Zehn? So viele?', zh: '十个？这么多？', scene: 'bakery' },
    { bg: 'cream', left: 'bao-think', right: 'gisela-happy', de: 'Äh … zwei. Z-W-E-I. Zwei!', zh: '呃……两个。Z-W-E-I，两个！', scene: 'bakery' }
  ]);

  C.comic('comic.apartment', [
    { bg: 'cream', left: 'bao-think', right: 'momo-happy', de: 'Wo ist der Schlüssel?', zh: '钥匙在哪儿？', scene: 'room' },
    { bg: 'cream', left: 'bao-wow', right: 'momo-happy', de: 'Auf dem Tisch! Unter dem Buch!', zh: '在桌上！在书下面！', scene: 'room' },
    { bg: 'cream', left: 'bao-happy', right: 'momo-happy', de: 'Danke, Momo! Du hast gute Augen.', zh: '谢谢莫莫！你的眼睛真尖。', scene: 'room' }
  ]);

  C.comic('comic.cityhall', [
    { bg: 'blue', left: 'bao-think', right: 'gisela-neutral', de: 'Guten Tag. Ich möchte mich anmelden.', zh: '您好。我想办理登记。', scene: 'cityhall' },
    { bg: 'blue', left: 'bao-wow', right: 'gisela-neutral', de: 'Haben Sie einen Termin?', zh: '您有预约吗？', scene: 'cityhall' },
    { bg: 'blue', left: 'bao-happy', right: 'gisela-happy', de: 'Ja, um zehn. Hier sind meine Dokumente.', zh: '有，十点。这是我的证件。', scene: 'cityhall' }
  ]);

  C.comic('comic.weekend', [
    { bg: 'bamboo', left: 'bao-happy', right: 'felix-happy', de: 'Kommst du am Samstag mit?', zh: '你周六一起来吗？', scene: 'park' },
    { bg: 'bamboo', left: 'bao-think', right: 'felix-happy', de: 'Gerne! Was machen wir?', zh: '好呀！我们做什么？', scene: 'park' },
    { bg: 'bamboo', left: 'bao-happy', right: 'felix-wow', de: 'Wir gehen auf das Fest am Marktplatz!', zh: '我们去集市广场的节日活动！', scene: 'park' }
  ]);

  C.comic('comic.doctor', [
    { bg: 'clinic', left: 'bao-sad', right: 'gisela-neutral', de: 'Was fehlt Ihnen?', zh: '您哪里不舒服？', scene: 'clinic' },
    { bg: 'clinic', left: 'bao-sad', right: 'gisela-neutral', de: 'Ich habe seit drei Tagen Kopfschmerzen.', zh: '我头疼三天了。', scene: 'clinic' },
    { bg: 'clinic', left: 'bao-think', right: 'gisela-happy', de: 'Nehmen Sie die Tabletten nach dem Essen.', zh: '请饭后服药。', scene: 'clinic' }
  ]);
})();
