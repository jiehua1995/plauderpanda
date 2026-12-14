/* 城市地图、公寓与商店、成就定义 */
(function () {
  var C = window.PP_CONTENT;

  /* ---------- 城市区域 ---------- */
  C.areas = [
    {
      id: 'home', name: '出发前的小屋', nameDe: 'Das kleine Haus', emoji: '🏡',
      x: 18, y: 78, lessonUnit: 'L0',
      theme: '字母、发音与第一批词。Bao 在这里收拾行李，学会开口说第一句德语。',
      requires: null,
      npcs: []
    },
    {
      id: 'station', name: '机场与车站', nameDe: 'Flughafen & Bahnhof', emoji: '🚉',
      x: 34, y: 36, lessonUnit: 'A1-U05',
      theme: '问候、方向、车票与换乘。Bruno 在这里等你，他会先纠正你的长短音。',
      requires: { lesson: 'L0.10' },
      npcs: ['bruno']
    },
    {
      id: 'shopping', name: '商业街', nameDe: 'Einkaufsstraße', emoji: '🥨',
      x: 55, y: 62, lessonUnit: 'A1-U06',
      theme: '面包店、超市、衣物与价格。Felix 的咖啡馆在街角。',
      requires: { unit: 'A1-U01' },
      npcs: ['felix']
    },
    {
      id: 'apartment', name: '熊猫公寓', nameDe: 'Bambus-Wohnung', emoji: '🛋️',
      x: 70, y: 80, lessonUnit: 'A1-U07',
      theme: '家具、家务、邻居与入住。Momo 住在墙洞里，随时准备听力小游戏。',
      requires: { unit: 'A1-U02' },
      npcs: ['momo']
    },
    {
      id: 'clinic', name: '医疗与运动区', nameDe: 'Gesundheit & Sport', emoji: '🏥',
      x: 42, y: 70, lessonUnit: 'A1-U08',
      theme: '身体、症状、预约与药店。',
      requires: { unit: 'A1-U03' },
      npcs: []
    },
    {
      id: 'cityhall', name: '市政中心', nameDe: 'Rathaus', emoji: '🏛️',
      x: 72, y: 43, lessonUnit: 'A1-U10',
      theme: '表格、证件、登记与信件。Gisela 对秩序有强烈意见。',
      requires: { unit: 'A1-U05' },
      npcs: ['gisela']
    },
    {
      id: 'school', name: '学校与工作区', nameDe: 'Schule & Arbeit', emoji: '🏫',
      x: 25, y: 55, lessonUnit: 'A1-U04',
      theme: '时间、日程、邮件与职场表达。',
      requires: { unit: 'A1-U06' },
      npcs: []
    },
    {
      id: 'community', name: '社区与文化区', nameDe: 'Viertel & Kultur', emoji: '🎪',
      x: 62, y: 24, lessonUnit: 'A1-U09',
      theme: '邀请、节日、天气与朋友。周末的集市广场很热闹。',
      requires: { unit: 'A1-U08' },
      npcs: []
    },
    {
      id: 'university', name: '大学与公共论坛', nameDe: 'Universität', emoji: '🎓',
      x: 88, y: 18, lessonUnit: 'B1-U01',
      theme: 'B1 阶段的经历叙述、观点表达、新闻阅读与社会讨论；学完 A2 后开放。',
      requires: { unit: 'A2-U02' },
      npcs: []
    }
  ];

  /* ---------- 房间与物品 ---------- */
  C.rooms = [
    { id: 'default', name: '竹影小屋', bg: 'room', desc: 'Bao 的第一间公寓，窗外有一小片竹林。' }
  ];

  C.items = [
    { id: 'item.plant', name: '竹子盆栽', price: 80, category: 'room', slot: 'plant', x: 84, y: 86, art: 'plant', desc: '一盆安静的竹子，让房间有点生气。' },
    { id: 'item.rug', name: '竹编地毯', price: 120, category: 'room', slot: 'rug', x: 50, y: 90, art: 'rug', desc: '手工编织，踩上去不会吱呀响。' },
    { id: 'item.lamp', name: '暖光落地灯', price: 100, category: 'room', slot: 'lamp', x: 12, y: 66, art: 'lamp', desc: '晚上学德语时最合适的光线。' },
    { id: 'item.sofa', name: '云朵沙发', price: 220, category: 'room', slot: 'sofa', x: 52, y: 76, art: 'sofa', desc: '坐下去会陷进去一点，适合复习。' },
    { id: 'item.shelf', name: '竹制书架', price: 160, category: 'room', slot: 'shelf', x: 76, y: 52, art: 'shelf', desc: '可以放书和纪念品。' },
    { id: 'item.poster', name: '熊猫海报', price: 90, category: 'room', slot: 'wall', x: 33, y: 30, art: 'poster', desc: 'Bao 自己画的，题字是“慢慢来”。' },
    { id: 'item.tea', name: '熊猫茶具', price: 70, category: 'room', slot: 'table', x: 52, y: 68, art: 'tea', desc: '一壶茶，两只杯子。' },
    { id: 'item.hat', name: '竹叶帽', price: 150, category: 'wear', slot: 'hat', art: 'hat', desc: '戴上它，Bao 会显得很有精神。' },
    { id: 'item.scarf', name: '橘色围巾', price: 110, category: 'wear', slot: 'scarf', art: 'scarf', desc: '柏林冬天很冷，围巾很重要。' },
    { id: 'item.bookmark', name: '布鲁诺的书签', category: 'keepsake', art: 'bookmark', desc: '通过布鲁诺的发音小测获得。' },
    { id: 'item.sign', name: '秩序徽章', category: 'keepsake', art: 'sign', desc: '吉塞拉颁发的垃圾分类认证。' },
    { id: 'item.cup', name: '费利克斯的咖啡杯', category: 'keepsake', art: 'cup', desc: '咖啡馆常客的证明。' },
    { id: 'item.acorn', name: '莫莫的橡果', category: 'keepsake', art: 'acorn', desc: '听力游戏的奖品，摇起来有声音。' }
  ];

  /* ---------- 成就 ---------- */
  C.achievement({ id: 'ach.first-step', title: '第一步', desc: '完成第一节课', icon: 'first-step', xp: 20, coins: 10, condition: { type: 'lessons', count: 1 } });
  C.achievement({ id: 'ach.pronunciation', title: '耳朵开了', desc: '完成 L0 全部发音课', icon: 'pronunciation', xp: 60, coins: 30, condition: { type: 'unit', id: 'L0' } });
  C.achievement({ id: 'ach.words-50', title: '五十个词', desc: '掌握 50 个词义（至少两个技能方向达到复习阶段）', icon: 'words-50', xp: 50, coins: 25, condition: { type: 'words', count: 50 } });
  C.achievement({ id: 'ach.words-150', title: '词汇小竹林', desc: '掌握 150 个词义', icon: 'words-150', xp: 100, coins: 50, condition: { type: 'words', count: 150 } });
  C.achievement({ id: 'ach.streak-3', title: '三天不断', desc: '连续学习 3 天', icon: 'streak-3', xp: 30, coins: 15, condition: { type: 'streak', count: 3 } });
  C.achievement({ id: 'ach.streak-7', title: '一周节奏', desc: '连续学习 7 天', icon: 'streak-7', xp: 70, coins: 35, condition: { type: 'streak', count: 7 } });
  C.achievement({ id: 'ach.reviews-100', title: '复习一百次', desc: '累计完成 100 次复习评分', icon: 'reviews-100', xp: 60, coins: 30, condition: { type: 'reviews', count: 100 } });
  C.achievement({ id: 'ach.xp-1000', title: '千点经验', desc: '累计获得 1000 XP', icon: 'xp-1000', xp: 50, coins: 20, condition: { type: 'xp', count: 1000 } });
  C.achievement({ id: 'ach.exam-a1', title: '考场初体验', desc: '完成一套 A1 模拟卷并达到 60%', icon: 'exam', xp: 80, coins: 40, condition: { type: 'exam', minScore: 60 } });
  C.achievement({ id: 'ach.bruno', title: '长短音分辨者', desc: '通过布鲁诺的发音小测', icon: 'bruno', xp: 40, coins: 20, condition: { type: 'quest', id: 'quest.bruno' } });
  C.achievement({ id: 'ach.gisela', title: '秩序学徒', desc: '通过吉塞拉的垃圾分类课', icon: 'gisela', xp: 40, coins: 20, condition: { type: 'quest', id: 'quest.gisela' } });
  C.achievement({ id: 'ach.felix', title: '街角熟人', desc: '完成费利克斯的咖啡馆任务', icon: 'felix', xp: 40, coins: 20, condition: { type: 'quest', id: 'quest.felix' } });
  C.achievement({ id: 'ach.momo', title: '听力小鼠', desc: '完成莫莫的听力游戏', icon: 'momo', xp: 40, coins: 20, condition: { type: 'quest', id: 'quest.momo' } });
  C.achievement({ id: 'ach.unit-01', title: '认识彼此', desc: '完成 A1 第一单元', icon: 'unit', xp: 50, coins: 25, condition: { type: 'unit', id: 'A1-U01' } });
  C.achievement({ id: 'ach.a1', title: 'A1 通关', desc: '完成 A1 全部十个单元', icon: 'a1', xp: 150, coins: 80, condition: { type: 'unit', id: 'A1-U10' } });
  C.achievement({ id: 'ach.b1', title: '能说会道', desc: '完成 B1 全部两个单元', icon: 'unit', xp: 180, coins: 90, condition: { type: 'unit', id: 'B1-U02' } });
  C.achievement({ id: 'ach.dialogue-bakery', title: '两个不是十个', desc: '完成面包店情景对话', icon: 'bakery', xp: 30, coins: 15, condition: { type: 'dialogue', id: 'd.bakery' } });
  C.achievement({ id: 'ach.dialogue-doctor', title: '说清楚哪里疼', desc: '完成看医生对话', icon: 'doctor', xp: 30, coins: 15, condition: { type: 'dialogue', id: 'd.doctor' } });

  /* ---------- 应急词典（无需解锁） ---------- */
  C.emergency = [
    { group: '沟通求助', emoji: '🙋', items: [
      { de: 'Entschuldigung!', zh: '不好意思！' },
      { de: 'Können Sie mir helfen?', zh: '您能帮我吗？' },
      { de: 'Können Sie bitte langsamer sprechen?', zh: '您能说慢一点吗？' },
      { de: 'Ich verstehe das nicht.', zh: '我不明白。' },
      { de: 'Sprechen Sie Englisch?', zh: '您说英语吗？' },
      { de: 'Wie bitte?', zh: '什么？请再说一遍？' },
      { de: 'Können Sie das bitte aufschreiben?', zh: '您能写下来吗？' },
      { de: 'Ich spreche nur ein bisschen Deutsch.', zh: '我只会说一点德语。' }
    ] },
    { group: '问路与交通', emoji: '🧭', items: [
      { de: 'Wo ist der Bahnhof?', zh: '火车站在哪里？' },
      { de: 'Wie komme ich zum Zentrum?', zh: '去市中心怎么走？' },
      { de: 'Ich habe mich verlaufen.', zh: '我迷路了。' },
      { de: 'Wo ist die nächste Haltestelle?', zh: '最近的公交站在哪里？' },
      { de: 'Eine Fahrkarte nach Berlin, bitte.', zh: '请给我一张去柏林的车票。' },
      { de: 'Muss ich umsteigen?', zh: '我需要换乘吗？' },
      { de: 'Wann fährt der nächste Zug?', zh: '下一班火车什么时候开？' }
    ] },
    { group: '看病与药店', emoji: '🩺', items: [
      { de: 'Ich brauche einen Arzt.', zh: '我需要医生。' },
      { de: 'Mir geht es schlecht.', zh: '我很不舒服。' },
      { de: 'Ich habe Kopfschmerzen.', zh: '我头疼。' },
      { de: 'Ich habe Fieber.', zh: '我发烧。' },
      { de: 'Mir ist schwindelig.', zh: '我头晕。' },
      { de: 'Ich brauche einen Krankenwagen.', zh: '我需要救护车。' },
      { de: 'Hier ist meine Adresse.', zh: '这是我的地址。' },
      { de: 'Haben Sie etwas gegen Husten?', zh: '有治咳嗽的药吗？' }
    ] },
    { group: '紧急报警', emoji: '🚨', items: [
      { de: 'Hilfe!', zh: '救命！' },
      { de: 'Rufen Sie 112!', zh: '请拨打112！' },
      { de: 'Es ist ein Notfall.', zh: '这是紧急情况。' },
      { de: 'Es gab einen Unfall.', zh: '发生了事故。' },
      { de: 'Mein Handy wurde gestohlen.', zh: '我的手机被偷了。' },
      { de: 'Ich brauche die Polizei.', zh: '我需要警察（110）。' }
    ] },
    { group: '预约与办事', emoji: '📅', items: [
      { de: 'Ich möchte einen Termin machen.', zh: '我想预约。' },
      { de: 'Ich habe einen Termin um zehn Uhr.', zh: '我十点有预约。' },
      { de: 'Ich muss den Termin leider absagen.', zh: '很遗憾我得取消预约。' },
      { de: 'Ich möchte mich anmelden.', zh: '我想登记。' },
      { de: 'Welche Dokumente brauche ich?', zh: '我需要哪些材料？' },
      { de: 'Ich habe eine Frage.', zh: '我有一个问题。' }
    ] },
    { group: '住宿与账单', emoji: '🏠', items: [
      { de: 'Die Heizung funktioniert nicht.', zh: '暖气不工作。' },
      { de: 'Es ist kalt im Zimmer.', zh: '房间里很冷。' },
      { de: 'Wann können Sie kommen?', zh: '您什么时候能来？' },
      { de: 'Wo ist mein Schlüssel?', zh: '我的钥匙在哪儿？' },
      { de: 'Die Rechnung, bitte.', zh: '请结账。' },
      { de: 'Kann ich mit Karte bezahlen?', zh: '我可以刷卡吗？' }
    ] }
  ];

  /* ---------- 数据来源（课程与内容） ---------- */
  C.source({ id: 'src.cefr', name: 'Common European Framework of Reference for Languages (CEFR)', url: 'https://www.coe.int/en/web/common-european-framework-reference-languages', license: '© Council of Europe；本应用仅参考能力描述，不复制原文', checked_at: '2026-12-14' });
  C.source({ id: 'src.goethe', name: 'Goethe-Institut 考试与课程信息', url: 'https://www.goethe.de/', license: '参考考试结构与公开说明；未使用官方试题', checked_at: '2026-12-14' });
  C.source({ id: 'src.bamf', name: 'BAMF 融入课程与德国生活信息', url: 'https://www.bamf.de/', license: '参考公开信息，不复制受保护文本', checked_at: '2026-12-14' });
  C.source({ id: 'src.uba', name: 'Umweltbundesamt 垃圾分类与包装信息', url: 'https://www.umweltbundesamt.de/', license: '参考公开信息', checked_at: '2026-12-14' });
  C.source({ id: 'src.fsrs', name: 'py-fsrs 5.1.0 — FSRS-5 参考实现', url: 'https://github.com/open-spaced-repetition/py-fsrs', license: 'MIT', checked_at: '2026-12-14' });
  C.source({ id: 'src.original', name: 'Plauderpanda 原创课程、例句、对话与插画', url: 'local', license: '© 2026 Plauderpanda / Pocket Universe；随项目分发', checked_at: '2026-12-14' });
})();
