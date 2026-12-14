/* B1 原创模拟考试（1 套）
 * 题型参考 CEFR B1 能力描述与公开考试说明，题目与文本均为本项目原创，非官方试题。
 */
(function () {
  var C = window.PP_CONTENT;

  var RUBRIC_W = [
    { id: 'task', label: '任务完成：是否写到了题目要求的全部要点' },
    { id: 'understand', label: '可理解性：读者能否顺畅读懂并抓住重点' },
    { id: 'vocab', label: '词汇：使用了 B1 层次较丰富的表达' },
    { id: 'grammar', label: '语法：从句、时态与连接词使用较准确' },
    { id: 'form', label: '格式：称呼、分段、结尾与署名是否得体' }
  ];
  var RUBRIC_S = [
    { id: 'task', label: '任务完成：是否完成了要求的交际任务并给出理由' },
    { id: 'flow', label: '流利度：能否较连贯地表达，停顿不妨碍理解' },
    { id: 'pron', label: '发音：重音、语调与关键词清晰可懂' },
    { id: 'grammar', label: '语法：从句、连接词与过去时使用基本正确' },
    { id: 'interaction', label: '互动：能否回应对方、提出异议或追问' }
  ];

  C.exam({
    id: 'exam.b1.a', level: 'B1', title: 'B1 模拟卷 A', minutes: 80,
    note: '原创模拟题，题型参考 CEFR B1 能力描述与公开考试说明，非官方试题，也不代表 Goethe/telc 授权。写作与口语为自评。',
    sections: [
      {
        id: 'lesen', kind: 'auto', title: '阅读 Lesen', minutes: 35,
        intro: '阅读 10 段短文、通知或观点片段，选择正确答案。',
        items: [
          { type: 'choice', text: 'Liebe Kolleginnen und Kollegen, die Sitzung am Donnerstag muss leider auf Freitag, 10 Uhr, verschoben werden. Die Tagesordnung bleibt gleich. Bitte gebt bis Mittwoch eure Rückmeldung. Viele Grüße, Frau Klein', prompt: 'Warum schreibt Frau Klein?', options: ['Weil die Sitzung verschoben wurde.', 'Weil die Tagesordnung gestrichen wurde.', 'Weil sie krank ist.'], answer: 'Weil die Sitzung verschoben wurde.', explain: '原文：die Sitzung ... muss leider auf Freitag ... verschoben werden。' },
          { type: 'choice', text: 'Wegen einer Baustelle fährt die Straßenbahn Linie 4 in dieser Woche nicht zwischen Marktplatz und Hauptbahnhof. Fahrgäste sollen die Buslinie 12 nutzen.', prompt: 'Was sollen Fahrgäste tun?', options: ['Die Buslinie 12 nutzen.', 'Am Marktplatz warten.', 'Mit dem Taxi fahren.'], answer: 'Die Buslinie 12 nutzen.', explain: '原文建议 Fahrgäste sollen die Buslinie 12 nutzen。' },
          { type: 'choice', text: 'Unsere Firma sucht eine zuverlässige Mitarbeiterin für die Kundenberatung. Sie sollten gut mit Menschen sprechen können und Bereitschaft zeigen, sich weiterzubilden. Berufserfahrung ist von Vorteil, aber nicht zwingend.', prompt: 'Was ist für die Stelle wichtig?', options: ['Gute Kommunikation und Bereitschaft zur Weiterbildung.', 'Ein abgeschlossenes Studium in Medizin.', 'Berufserfahrung von mindestens zehn Jahren.'], answer: 'Gute Kommunikation und Bereitschaft zur Weiterbildung.', explain: '原文强调 gut mit Menschen sprechen 与 Bereitschaft zur Weiterbildung。' },
          { type: 'choice', text: 'Ich habe das neue Angebot verglichen und finde, dass der Preisvergleich wichtig ist. Viele Produkte sind fast gleich, aber die Verpackung macht einen großen Unterschied. Deshalb kaufe ich lieber unverpackt.', prompt: 'Warum kauft die Person lieber unverpackt?', options: ['Weil sie Verpackung vermeiden möchte.', 'Weil sie keine Preise vergleichen kann.', 'Weil die Produkte teurer sind.'], answer: 'Weil sie Verpackung vermeiden möchte.', explain: '原文：Deshalb kaufe ich lieber unverpackt，原因是对包装的考虑。' },
          { type: 'choice', text: 'Aushang im Haus: Am Freitag wird die Heizung von 8 bis 14 Uhr abgestellt. In dieser Zeit kann es in den Wohnungen kühler werden. Bitte melden Sie Schäden sofort im Büro.', prompt: 'Was passiert am Freitag?', options: ['Die Heizung ist zeitweise aus.', 'Das Büro ist geschlossen.', 'Alle Wohnungen werden renoviert.'], answer: 'Die Heizung ist zeitweise aus.', explain: '原文：die Heizung ... wird ... abgestellt。' },
          { type: 'choice', text: 'Ein Kollege schreibt: „Danke für deine schnelle Rückmeldung. Deine Argumente haben mich überzeugt. Wir sollten den Standpunkt der Kunden aber noch genauer prüfen.“', prompt: 'Wie reagiert der Kollege auf die Argumente?', options: ['Er stimmt zu, möchte aber weiter prüfen.', 'Er lehnt die Argumente komplett ab.', 'Er hat die Nachricht nicht verstanden.'], answer: 'Er stimmt zu, möchte aber weiter prüfen.', explain: 'überzeugt = 被说服；aber noch genauer prüfen = 还要再核对。' },
          { type: 'choice', text: 'Anzeige: Wir bieten eine Umschulung im Bereich Büroorganisation an. Die Kurse dauern neun Monate und werden teilweise von der Arbeitsagentur gefördert. Beratungstermine telefonisch.', prompt: 'Was wird in der Anzeige angeboten?', options: ['Eine geförderte Umschulung.', 'Ein Hotelzimmer.', 'Eine Rückerstattung für Flüge.'], answer: 'Eine geförderte Umschulung.', explain: '原文：eine Umschulung ... teilweise von der Arbeitsagentur gefördert。' },
          { type: 'choice', text: 'Liebe Nachbarin, ich habe bemerkt, dass die Mülltrennung im Haus nicht immer klappt. Vielleicht können wir bei der nächsten Sitzung darüber sprechen. Ich wäre auch bereit, einen kurzen Plan aufzuhängen.', prompt: 'Was schlägt der Nachbar vor?', options: ['Bei der nächsten Sitzung über Mülltrennung zu sprechen.', 'Sofort die Miete zu erhöhen.', 'Die Heizung abzustellen.'], answer: 'Bei der nächsten Sitzung über Mülltrennung zu sprechen.', explain: '原文：bei der nächsten Sitzung darüber zu sprechen。' },
          { type: 'choice', text: 'Nach der Diagnose empfahl die Ärztin mehr Bewegung und ausgewogene Ernährung. Außerdem solle ich lernen, mit Stress besser umzugehen, weil chronischer Stress den Schlaf stört.', prompt: 'Was empfiehlt die Ärztin außerdem?', options: ['Stress besser zu bewältigen.', 'Mehr Kaffee zu trinken.', 'Die Arbeit sofort zu kündigen.'], answer: 'Stress besser zu bewältigen.', explain: '原文：lernen, mit Stress besser umzugehen。' },
          { type: 'choice', text: 'Die Zeitung berichtet über ein Projekt in der Innenstadt: Mehr Fußgänger, weniger Autos und neue Radwege. Einige Geschäftsleute äußern Einwände, weil sie Angst vor weniger Kunden haben.', prompt: 'Warum äußern einige Geschäftsleute Einwände?', options: ['Sie befürchten weniger Kunden.', 'Sie wollen mehr Parkplätze bauen.', 'Sie finden Radwege zu teuer.'], answer: 'Sie befürchten weniger Kunden.', explain: '原文：weil sie Angst vor weniger Kunden haben。' }
        ]
      },
      {
        id: 'hoeren', kind: 'auto', title: '听力 Hören', minutes: 15,
        intro: '每题可播放两次。先听大意与关键词，再作答。',
        items: [
          { type: 'listen', audio: 'Der Zug nach München hat heute zwanzig Minuten Verspätung. Reisende mit Anschluss bitte am Service-Punkt melden.', prompt: 'Was sollen Reisende mit Anschluss tun?', options: ['Sich am Service-Punkt melden.', 'Sofort den Zug verlassen.', 'Ein neues Ticket kaufen.'], answer: 'Sich am Service-Punkt melden.', explain: '原文：bitte am Service-Punkt melden。' },
          { type: 'listen', audio: 'Guten Tag, ich rufe wegen meiner Rechnung an. Die Heizung wurde repariert, aber die Rechnung ist doppelt so hoch.', prompt: 'Warum ruft die Person an?', options: ['Wegen einer zu hohen Rechnung.', 'Wegen eines neuen Termins.', 'Wegen einer Bestellung.'], answer: 'Wegen einer zu hohen Rechnung.', explain: '原文：die Rechnung ist doppelt so hoch。' },
          { type: 'listen', audio: 'Meine Bewerbung war erfolgreich! Ich beginne die Stelle nächsten Monat und habe eine dreimonatige Probezeit.', prompt: 'Was beginnt die Person nächsten Monat?', options: ['Eine neue Stelle mit Probezeit.', 'Eine Ausbildung in der Berufsschule.', 'Einen Deutschkurs.'], answer: 'Eine neue Stelle mit Probezeit.', explain: '原文：Ich beginne die Stelle ... dreimonatige Probezeit。' },
          { type: 'listen', audio: 'Bitte beachten Sie: Wegen einer Baustelle hält der Bus 12 heute nicht am Marktplatz, sondern am Hauptbahnhof.', prompt: 'Wo hält der Bus 12 heute?', options: ['Am Hauptbahnhof.', 'Am Marktplatz.', 'Am Flughafen.'], answer: 'Am Hauptbahnhof.', explain: '原文：hält ... heute nicht am Marktplatz, sondern am Hauptbahnhof。' },
          { type: 'listen', audio: 'Könnten Sie mir sagen, ob ich die Unterlagen auch per E-Mail einreichen darf?', prompt: 'Was möchte die Person wissen?', options: ['Ob sie die Unterlagen per E-Mail einreichen darf.', 'Wann das Amt schließt.', 'Wie hoch die Gebühr ist.'], answer: 'Ob sie die Unterlagen per E-Mail einreichen darf.', explain: '间接问句 ob ... einreichen darf。' },
          { type: 'listen', audio: 'Leider muss ich unseren Termin am Freitag absagen, weil ich krank bin. Können wir ihn auf nächste Woche verschieben?', prompt: 'Warum wird der Termin verschoben?', options: ['Weil die Person krank ist.', 'Weil die Person im Urlaub ist.', 'Weil das Büro geschlossen ist.'], answer: 'Weil die Person krank ist.', explain: '原文：weil ich krank bin。' },
          { type: 'listen', audio: 'Meine Nachbarin hat einen Einwand gegen den neuen Fahrradkeller. Sie sagt, dass wir zuerst die Kosten prüfen müssen.', prompt: 'Was ist der Einwand der Nachbarin?', options: ['Zuerst die Kosten prüfen.', 'Sofort den Keller bauen.', 'Weniger Fahrräder kaufen.'], answer: 'Zuerst die Kosten prüfen.', explain: '原文：zuerst die Kosten prüfen müssen。' },
          { type: 'listen', audio: 'Die Sendung heute Abend beschäftigt sich mit der Frage, wie Städte mit Verkehr und Umwelt besser umgehen können.', prompt: 'Worum geht es in der Sendung?', options: ['Wie Städte mit Verkehr und Umwelt umgehen.', 'Wie man ein Hotel bucht.', 'Wie man sich bewirbt.'], answer: 'Wie Städte mit Verkehr und Umwelt umgehen.', explain: '原文：wie Städte mit Verkehr und Umwelt besser umgehen können。' },
          { type: 'listen', audio: 'Ich habe mich drei Wochen von meiner Operation erholt. Jetzt geht es mir wieder gut.', prompt: 'Wie geht es der Person jetzt?', options: ['Sie hat sich erholt und es geht ihr gut.', 'Sie ist noch im Krankenhaus.', 'Sie hat immer noch starke Schmerzen.'], answer: 'Sie hat sich erholt und es geht ihr gut.', explain: '原文：Jetzt geht es mir wieder gut。' },
          { type: 'listen', audio: 'Achtung: Wegen einer technischen Störung fährt der Aufzug heute nicht. Bitte nutzen Sie die Treppe.', prompt: 'Was funktioniert heute nicht?', options: ['Der Aufzug.', 'Die Treppe.', 'Die Heizung.'], answer: 'Der Aufzug.', explain: '原文：der Aufzug fährt heute nicht。' }
        ]
      },
      {
        id: 'schreiben', kind: 'rubric', title: '写作 Schreiben', minutes: 20,
        intro: '写作不自动判分。写完后对照评分量规自评，并查看参考范文。',
        tasks: [
          {
            prompt: '你在一次住宿中遇到了问题（例如暖气不工作或房间有损坏），写一封投诉邮件给酒店或房东：说明问题、造成的影响，并提出解决要求。',
            zh: '60–80 词。需要包含：称呼、问题描述、影响、解决要求与礼貌结尾。',
            minWords: 55,
            sample: 'Sehr geehrte Damen und Herren, leider funktioniert die Heizung in meinem Zimmer nicht. Es ist sehr kalt, und ich kann abends nicht richtig schlafen. Ich habe bereits an der Rezeption Bescheid gesagt. Könnten Sie bitte so schnell wie möglich jemanden schicken und mir eine Entschädigung anbieten? Vielen Dank im Voraus. Mit freundlichen Grüßen, Bao Wang',
            criteria: RUBRIC_W
          },
          {
            prompt: '在德语学习论坛或同事讨论中表达你对城市交通的观点：你认为城市应该怎样改善交通与环境？给出两个理由。',
            zh: '70–90 词。需要包含：明确立场、至少两个论据、一个让步或补充、结尾总结。',
            minWords: 65,
            sample: 'Meiner Meinung nach sollte unsere Stadt den öffentlichen Verkehr stärker fördern. Einerseits kann man dadurch Staus im Berufsverkehr reduzieren. Andererseits ist das besser für die Umwelt, weil weniger Autos unterwegs sind. Natürlich müssen zuerst die Kosten geprüft werden, aber langfristig lohnt sich die Investition. Deshalb unterstütze ich mehr Busse und sichere Radwege.',
            criteria: RUBRIC_W
          }
        ]
      },
      {
        id: 'sprechen', kind: 'rubric', title: '口语 Sprechen', minutes: 10,
        intro: '口语为自评。先听示范，再自己说并录音（使用手机录音机），对照量规评分。',
        tasks: [
          { prompt: '介绍一次让你印象深刻的经历：发生了什么、遇到什么困难、如何解决、结果如何。', zh: '说 6–8 句，使用过去时与连接词。', sample: 'Letztes Jahr bin ich nach Berlin gefahren. Als ich am Bahnhof ankam, hatte mein Zug Verspätung und ich habe meinen Anschluss verpasst. Schließlich habe ich am Service-Punkt einen neuen Platz bekommen. Am Ende war die Reise trotzdem schön.', criteria: RUBRIC_S },
          { prompt: '和同事讨论远程办公的优缺点，至少说出一个优点和一个缺点，并给出理由。', zh: '与搭档进行 4–6 轮对话。', sample: 'Ich finde, dass Homeoffice viele Vorteile hat. Einerseits spare ich Zeit, weil ich nicht pendeln muss. Andererseits fehlt mir manchmal der direkte Kontakt zu den Kollegen.', criteria: RUBRIC_S },
          { prompt: '向邻居或房东投诉一个问题并提出解决方案。', zh: '注意礼貌、说明问题与提出要求。', sample: 'Guten Tag, entschuldigen Sie die Störung. Mir ist aufgefallen, dass die Mülltrennung im Haus nicht immer klappt. Könnten wir das bei der nächsten Sitzung besprechen und einen Plan aufhängen?', criteria: RUBRIC_S }
        ]
      }
    ]
  });
})();
