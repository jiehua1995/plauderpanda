/* B1 情景对话（面试、住宿投诉、就医、环保讨论） */
(function () {
  var C = window.PP_CONTENT;

  C.dialogue({
    id: 'd.b1_interview', title: '求职面试', titleDe: 'Beim Vorstellungsgespräch',
    scene: 'cityhall', npc: 'mitarbeiterin', level: 'B1', lesson: 'B1-U01-02',
    start: 'n1',
    nodes: {
      n1: { speaker: 'mitarbeiterin', de: 'Guten Tag! Erzählen Sie mir bitte kurz von Ihrer Berufserfahrung.', zh: '您好！请简短介绍一下您的工作经历。', choices: [
        { de: 'Gern. Ich habe drei Jahre in einem Büro gearbeitet und viel mit Kunden gesprochen.', zh: '好的。我在一家办公室工作了三年，经常和客户交流。', next: 'n2', ok: true, feedback: '用完成时讲过去经历，并给出了具体时间与内容，很自然。' },
        { de: 'Ich habe Erfahrung.', zh: '我有经验。', next: 'n_wrong', ok: false, feedback: '太笼统了；面试官希望听到具体的经历和例子。' }
      ] },
      n_wrong: { speaker: 'mitarbeiterin', de: 'Können Sie das bitte genauer erklären?', zh: '您能说得更具体一点吗？', choices: [
        { de: 'Ja. Ich habe drei Jahre als Assistentin gearbeitet und Termine organisiert.', zh: '好的。我做了三年助理，负责安排日程。', next: 'n2', ok: true, feedback: '具体说明职位与职责，信息完整。' }
      ] },
      n2: { speaker: 'mitarbeiterin', de: 'Was sind Ihre größten Stärken?', zh: '您最大的优点是什么？', choices: [
        { de: 'Meine Stärke ist, dass ich sehr zuverlässig arbeite.', zh: '我的优点是非常可靠。', next: 'n3', ok: true, feedback: '用 dass 从句说明优点，表达清楚。' },
        { de: 'Ich habe keine Schwächen und bin perfekt.', zh: '我没有缺点，我很完美。', next: 'n2b', ok: false, feedback: '过于绝对，不如说一个真实优点并举例。' }
      ] },
      n2b: { speaker: 'mitarbeiterin', de: 'Interessant. Und wie gehen Sie mit Herausforderungen um?', zh: '有意思。那您如何应对挑战？', choices: [
        { de: 'Bei Schwierigkeiten bleibe ich ruhig und suche zuerst die Ursache.', zh: '遇到困难我会保持冷静，先找原因。', next: 'n3', ok: true, feedback: '把面对挑战的方法说清楚，很有说服力。' }
      ] },
      n3: { speaker: 'mitarbeiterin', de: 'Die Stelle ist manchmal stressig. Wie stehen Sie dazu?', zh: '这个职位有时压力很大。您怎么看？', choices: [
        { de: 'Einerseits ist Stress eine Herausforderung, andererseits brauche ich eine gute Balance.', zh: '一方面压力是挑战，另一方面我也需要良好的平衡。', next: 'n4', ok: true, feedback: 'einerseits ... andererseits ... 让观点更全面。' },
        { de: 'Stress ist mir egal.', zh: '我不在乎压力。', next: 'n4', ok: false, feedback: '太随意且没有说明如何应对；面试中最好给出具体态度。' }
      ] },
      n4: { speaker: 'mitarbeiterin', de: 'Haben Sie noch Fragen an uns?', zh: '您还有什么问题要问我们吗？', choices: [
        { de: 'Ja. Könnten Sie mir sagen, welche Weiterbildungen das Unternehmen anbietet?', zh: '有的。您能告诉我公司提供哪些进修机会吗？', next: 'n5', ok: true, feedback: '用 Könnten Sie mir sagen ... 礼貌提问，还提到了进修，显得积极。' },
        { de: 'Nein, ich habe keine Fragen.', zh: '没有，我没有问题。', next: 'n5', ok: true, feedback: '可以接受，但提问会让面试官觉得你更投入。' }
      ] },
      n5: { speaker: 'mitarbeiterin', de: 'Vielen Dank! Wir melden uns in den nächsten Tagen bei Ihnen.', zh: '非常感谢！我们会在接下来几天联系您。', choices: [
        { de: 'Vielen Dank für das Gespräch. Ich freue mich auf Ihre Rückmeldung.', zh: '感谢您的面试。期待您的反馈。', next: 'done', ok: true, feedback: '得体的结束语，提到 Rückmeldung 很自然。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });

  C.dialogue({
    id: 'd.b1_hotel_problem', title: '住宿投诉', titleDe: 'Eine Beschwerde im Hotel',
    scene: 'apartment', npc: 'vermieter', level: 'B1', lesson: 'B1-U01-05',
    start: 'n1',
    nodes: {
      n1: { speaker: 'vermieter', de: 'Guten Abend. Wie kann ich Ihnen helfen?', zh: '晚上好。有什么可以帮您的吗？', choices: [
        { de: 'Guten Abend. Die Heizung in meinem Zimmer funktioniert nicht.', zh: '晚上好。我房间的暖气坏了。', next: 'n2', ok: true, feedback: '先说明具体问题，礼貌而清楚。' },
        { de: 'Ihr Hotel ist schrecklich.', zh: '你们的酒店太糟糕了。', next: 'n_wrong', ok: false, feedback: '抱怨情绪化容易激化矛盾；先说清问题更有效。' }
      ] },
      n_wrong: { speaker: 'vermieter', de: 'Das tut mir leid. Was genau ist das Problem?', zh: '很抱歉。具体是什么问题？', choices: [
        { de: 'Entschuldigung. Die Heizung funktioniert nicht.', zh: '对不起。暖气坏了。', next: 'n2', ok: true, feedback: '把问题说具体就对了。' }
      ] },
      n2: { speaker: 'vermieter', de: 'Das ist ein Mangel. Ich schicke sofort jemanden. Haben Sie einen Schaden bemerkt?', zh: '这是一个缺陷。我马上派人过去。您发现有损坏吗？', choices: [
        { de: 'Ja, an der Wand gibt es einen kleinen Schaden.', zh: '有的，墙上有一处小损坏。', next: 'n3', ok: true, feedback: '清楚说明损坏位置，方便对方评估。' },
        { de: 'Nein, nur die Heizung.', zh: '没有，只是暖气。', next: 'n3', ok: true, feedback: '回答简洁明确。' }
      ] },
      n3: { speaker: 'vermieter', de: 'Wir werden den Schaden morgen beheben. Ist das in Ordnung?', zh: '我们明天会修复损坏。可以吗？', choices: [
        { de: 'Morgen ist okay. Können Sie mir das schriftlich bestätigen?', zh: '明天可以。您能书面确认一下吗？', next: 'n4', ok: true, feedback: '要求书面确认是处理投诉时的合理做法。' },
        { de: 'Nein, sofort!', zh: '不行，马上！', next: 'n4', ok: false, feedback: '太强硬；说明自己的需求并保持礼貌更好。' }
      ] },
      n4: { speaker: 'vermieter', de: 'Natürlich. Für die Umstände bieten wir Ihnen eine Entschädigung an.', zh: '当然。对于给您带来的不便，我们提供补偿。', choices: [
        { de: 'Vielen Dank. Ich nehme die Entschädigung gern an.', zh: '非常感谢。我很乐意接受补偿。', next: 'done', ok: true, feedback: '礼貌接受解决方案，完成投诉沟通。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });

  C.dialogue({
    id: 'd.b1_doctor', title: '看医生：持续不适', titleDe: 'Beim Arzt: chronische Beschwerden',
    scene: 'clinic', npc: 'aerztin', level: 'B1', lesson: 'B1-U01-06',
    start: 'n1',
    nodes: {
      n1: { speaker: 'aerztin', de: 'Guten Tag. Was führt Sie zu mir?', zh: '您好。您哪里不舒服？', choices: [
        { de: 'Ich habe seit zwei Wochen Rückenschmerzen und schlafe schlecht.', zh: '我背痛两周了，而且睡不好。', next: 'n2', ok: true, feedback: '用 seit 说明持续时间，并补充睡眠情况，信息很完整。' },
        { de: 'Mir geht es nicht gut.', zh: '我不太舒服。', next: 'n_wrong', ok: false, feedback: '医生需要更具体的症状与持续时间。' }
      ] },
      n_wrong: { speaker: 'aerztin', de: 'Was genau tut Ihnen weh?', zh: '具体哪里疼？', choices: [
        { de: 'Mein Rücken tut weh, besonders abends.', zh: '我的背疼，尤其是晚上。', next: 'n2', ok: true, feedback: '说出部位和时间规律，医生更容易判断。' }
      ] },
      n2: { speaker: 'aerztin', de: 'Arbeiten Sie viel am Computer?', zh: '您经常在电脑前工作吗？', choices: [
        { de: 'Ja, täglich acht Stunden. Ich habe auch viel Stress.', zh: '是的，每天八小时。我压力也很大。', next: 'n3', ok: true, feedback: '补充工作习惯与压力，有助于找病因。' },
        { de: 'Nein, ich sitze nie.', zh: '不，我从不坐着。', next: 'n3', ok: false, feedback: '诚实回答很重要，医生会据此调整建议。' }
      ] },
      n3: { speaker: 'aerztin', de: 'Die Untersuchung zeigt eine chronische Verspannung. Wir beginnen eine Behandlung.', zh: '检查显示是慢性肌肉紧张。我们开始治疗。', choices: [
        { de: 'Wie lange dauert die Behandlung?', zh: '治疗要多久？', next: 'n4', ok: true, feedback: '主动询问疗程，是就医时的实用问题。' },
        { de: 'Kann ich etwas zur Vorsorge tun?', zh: '我能做些什么来预防吗？', next: 'n4', ok: true, feedback: '提到 Vorsorge（预防），表达积极态度。' }
      ] },
      n4: { speaker: 'aerztin', de: 'Etwa vier Wochen. Achten Sie auf ausgewogene Bewegung und genug Erholung.', zh: '大约四周。注意均衡运动和充足休息。', choices: [
        { de: 'Danke. Ich versuche, regelmäßig zu trainieren und mich zu erholen.', zh: '谢谢。我会尝试规律锻炼并好好休息。', next: 'done', ok: true, feedback: '用 versuchen ... zu 复述医生建议，完成沟通。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });

  C.dialogue({
    id: 'd.b1_debate', title: '关于环保的讨论', titleDe: 'Diskussion über Umweltschutz',
    scene: 'community', npc: 'nachbarin', level: 'B1', lesson: 'B1-U02-01',
    start: 'n1',
    nodes: {
      n1: { speaker: 'nachbarin', de: 'Sag mal, findest du, dass wir genug für die Umwelt tun?', zh: '你说，你觉得我们为环境做得够多吗？', choices: [
        { de: 'Meiner Meinung nach nicht. Wir verbrauchen noch zu viel Energie.', zh: '在我看来不够。我们仍然消耗太多能源。', next: 'n2', ok: true, feedback: '明确表达观点并用理由支撑。' },
        { de: 'Keine Ahnung.', zh: '不知道。', next: 'n_wrong', ok: false, feedback: '讨论时可以说自己还在思考，但最好给出一个看法或问题。' }
      ] },
      n_wrong: { speaker: 'nachbarin', de: 'Was denkst du zum Beispiel über Plastik?', zh: '比如你怎么看塑料？', choices: [
        { de: 'Ich versuche, auf Plastik zu verzichten, weil es der Umwelt schadet.', zh: '我尽量不用塑料，因为它有害环境。', next: 'n2', ok: true, feedback: '用 weil 给出理由，观点更完整。' }
      ] },
      n2: { speaker: 'nachbarin', de: 'Aber ist das nicht unbequem?', zh: '但那不是很麻烦吗？', choices: [
        { de: 'Einerseits ist es manchmal unbequem, andererseits lohnt es sich.', zh: '一方面有时确实不方便，另一方面它值得。', next: 'n3', ok: true, feedback: '用 einerseits/andererseits 平衡回应，非常自然。' },
        { de: 'Nein, du hast unrecht.', zh: '不，你错了。', next: 'n3', ok: false, feedback: '直接说对方错了显得不礼貌；可以先用 Ich verstehe deinen Standpunkt, aber ...' }
      ] },
      n3: { speaker: 'nachbarin', de: 'Und was sollten wir in der Stadt ändern?', zh: '那我们城市应该改变什么？', choices: [
        { de: 'Es wäre gut, wenn es mehr erneuerbare Energie und bessere Verkehrsmittel gäbe.', zh: '如果能有更多可再生能源和更好的交通工具就好了。', next: 'n4', ok: true, feedback: '用虚拟式 wäre 提出建议，语气委婉。' },
        { de: 'Die Stadt sollte alles verbieten.', zh: '城市应该禁止一切。', next: 'n4', ok: false, feedback: '过于极端；提出具体可行的建议更有说服力。' }
      ] },
      n4: { speaker: 'nachbarin', de: 'Gute Idee. Vielleicht können wir im Haus ein Projekt starten.', zh: '好主意。也许我们可以在楼里发起一个项目。', choices: [
        { de: 'Einverstanden. Ich bringe das Thema bei der nächsten Sitzung ein.', zh: '同意。我会在下次会议上提出这个话题。', next: 'done', ok: true, feedback: '用 einbringen 表示提出议题，讨论收尾自然。' }
      ] }
    },
    reward: { xp: 30, coins: 15 }
  });
})();
