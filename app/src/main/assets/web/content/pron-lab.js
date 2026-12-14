/* 发音教室：最小对立词、嘴形/舌位示意图与跟读句库（原创教材） */
(function () {
  var C = window.PP_CONTENT = window.PP_CONTENT || {};

  C.pron = {
    version: '1.0',
    groups: [
      {
        id: 'vowel-length',
        title: '长短元音',
        titleDe: 'Lange und kurze Vokale',
        desc: '长音要拉长、短音要收短；很多词只靠长短音区分意思。',
        diagram: 'art/pron/open.svg',
        tips: [
          '长元音：口腔放松、声音延长，如 Staat [ʃtaːt]。',
          '短元音：发音短促有力，如 Stadt [ʃtat]。',
          '先听两个音的差别，再点“慢速”跟读。'
        ],
        pairs: [
          {
            a: { de: 'Staat', zh: '国家', ipa: '[ʃtaːt]', ex: 'Der Staat hilft den Bürgern.', exZh: '国家帮助公民。' },
            b: { de: 'Stadt', zh: '城市', ipa: '[ʃtat]', ex: 'Die Stadt ist ruhig.', exZh: '这座城市很安静。' },
            note: '长音 aː ↔ 短音 a'
          },
          {
            a: { de: 'Beet', zh: '花坛', ipa: '[beːt]', ex: 'Das Beet ist voller Blumen.', exZh: '花坛里开满了花。' },
            b: { de: 'Bett', zh: '床', ipa: '[bɛt]', ex: 'Das Bett ist weich.', exZh: '这张床很软。' },
            note: '长音 eː ↔ 短音 ɛ'
          },
          {
            a: { de: 'Miete', zh: '房租', ipa: '[ˈmiːtə]', ex: 'Die Miete ist nicht billig.', exZh: '房租不便宜。' },
            b: { de: 'Mitte', zh: '中间', ipa: '[ˈmɪtə]', ex: 'Setz dich in die Mitte!', exZh: '坐到中间来！' },
            note: '长音 iː ↔ 短音 ɪ'
          },
          {
            a: { de: 'Ofen', zh: '烤箱', ipa: '[ˈoːfn̩]', ex: 'Der Ofen ist noch warm.', exZh: '烤箱还是温的。' },
            b: { de: 'offen', zh: '开着的', ipa: '[ˈɔfn̩]', ex: 'Das Fenster ist offen.', exZh: '窗户开着。' },
            note: '长音 oː ↔ 短音 ɔ'
          },
          {
            a: { de: 'Bahn', zh: '铁路', ipa: '[baːn]', ex: 'Wir fahren mit der Bahn.', exZh: '我们坐火车去。' },
            b: { de: 'Bann', zh: '禁令', ipa: '[ban]', ex: 'Der Bann ist gebrochen.', exZh: '禁令解除了。' },
            note: '长音 aː ↔ 短音 a（常见词对比）'
          },
          {
            a: { de: 'bieten', zh: '提供', ipa: '[ˈbiːtn̩]', ex: 'Wir bieten Deutschkurse an.', exZh: '我们提供德语课程。' },
            b: { de: 'bitten', zh: '请求', ipa: '[ˈbɪtn̩]', ex: 'Ich möchte Sie um Hilfe bitten.', exZh: '我想请您帮忙。' },
            note: '长音 iː ↔ 短音 ɪ'
          }
        ]
      },
      {
        id: 'rounded',
        title: '圆唇元音 ü / ö',
        titleDe: 'Rundlippenvokale ü und ö',
        desc: '先撮圆嘴唇，再把舌前部抬起；不要读成 u 或 i。',
        diagram: 'art/pron/round.svg',
        tips: [
          'ü：嘴唇像吹口哨一样撮圆，舌位像发 i。',
          'ö：嘴唇撮圆，舌位像发 e。',
          '交替读 Bruder / Brüder，感受嘴唇始终圆拢。'
        ],
        pairs: [
          {
            a: { de: 'Hüte', zh: '帽子（复数）', ipa: '[ˈhyːtə]', ex: 'Die Hüte sind neu.', exZh: '这些帽子是新的。' },
            b: { de: 'Hütte', zh: '小屋', ipa: '[ˈhʏtə]', ex: 'Die Hütte liegt im Wald.', exZh: '小屋在森林里。' },
            note: '长音 yː ↔ 短音 ʏ'
          },
          {
            a: { de: 'Bruder', zh: '兄弟', ipa: '[ˈbʁuːdɐ]', ex: 'Mein Bruder wohnt in Berlin.', exZh: '我兄弟住在柏林。' },
            b: { de: 'Brüder', zh: '兄弟们', ipa: '[ˈbʁyːdɐ]', ex: 'Die Brüder spielen Fußball.', exZh: '兄弟们在踢足球。' },
            note: 'u ↔ ü：嘴唇由自然圆到更撮圆'
          },
          {
            a: { de: 'Mutter', zh: '母亲', ipa: '[ˈmʊtɐ]', ex: 'Meine Mutter kocht gern.', exZh: '我妈妈喜欢做饭。' },
            b: { de: 'Mütter', zh: '母亲们', ipa: '[ˈmʏtɐ]', ex: 'Die Mütter treffen sich im Park.', exZh: '妈妈们在公园见面。' },
            note: '短 u ↔ 短 ü'
          },
          {
            a: { de: 'schon', zh: '已经', ipa: '[ʃoːn]', ex: 'Ich bin schon fertig.', exZh: '我已经完成了。' },
            b: { de: 'schön', zh: '美；好', ipa: '[ʃøːn]', ex: 'Das Wetter ist schön.', exZh: '天气很好。' },
            note: 'oː ↔ øː'
          },
          {
            a: { de: 'Höhle', zh: '洞穴', ipa: '[ˈhøːlə]', ex: 'Die Höhle ist dunkel.', exZh: '洞穴很黑。' },
            b: { de: 'Hölle', zh: '地狱', ipa: '[ˈhœlə]', ex: 'Das war die Hölle.', exZh: '那简直是地狱。' },
            note: '长音 øː ↔ 短音 œ'
          },
          {
            a: { de: 'fühlen', zh: '感觉', ipa: '[ˈfyːlən]', ex: 'Ich fühle mich gut.', exZh: '我感觉很好。' },
            b: { de: 'füllen', zh: '填写；装满', ipa: '[ˈfʏlən]', ex: 'Bitte füllen Sie das Formular aus.', exZh: '请填写表格。' },
            note: '长音 yː ↔ 短音 ʏ'
          }
        ]
      },
      {
        id: 'ich-ach',
        title: 'ich 音与 ach 音',
        titleDe: 'ich-Laut und ach-Laut',
        desc: '字母 ch 有两种常见发音：在 e / i 后像“希”，在 a / o / u / au 后像“喝”。',
        diagram: 'art/pron/ich.svg',
        tips: [
          'ich-Laut [ç]：舌前部抬向上腭，气流从窄缝擦出（ich、nicht、Milch）。',
          'ach-Laut [x]：舌后部抬起，气流在软腭附近摩擦（ach、Nacht、Buch）。',
          '交替读：ich – ach – euch – auch，感受舌位前后。'
        ],
        pairs: [
          {
            a: { de: 'ich', zh: '我', ipa: '[ɪç]', ex: 'Ich heiße Bao.', exZh: '我叫 Bao。' },
            b: { de: 'ach', zh: '啊', ipa: '[ax]', ex: 'Ach so!', exZh: '原来如此！' },
            note: 'ich 音在前，ach 音在后'
          },
          {
            a: { de: 'nicht', zh: '不', ipa: '[nɪçt]', ex: 'Das ist nicht schwer.', exZh: '这不难。' },
            b: { de: 'Nacht', zh: '夜晚', ipa: '[naxt]', ex: 'Gute Nacht!', exZh: '晚安！' },
            note: 'i 后 ich 音 ↔ a 后 ach 音'
          },
          {
            a: { de: 'Milch', zh: '牛奶', ipa: '[mɪlç]', ex: 'Ich trinke Milch.', exZh: '我喝牛奶。' },
            b: { de: 'Buch', zh: '书', ipa: '[buːx]', ex: 'Das Buch ist spannend.', exZh: '这本书很有趣。' },
            note: 'i 后 ich 音 ↔ u 后 ach 音'
          },
          {
            a: { de: 'sicher', zh: '安全的；确定的', ipa: '[ˈzɪçɐ]', ex: 'Bist du sicher?', exZh: '你确定吗？' },
            b: { de: 'Sache', zh: '事情；东西', ipa: '[ˈzaxə]', ex: 'Das ist eine andere Sache.', exZh: '这是另一回事。' },
            note: 'i 后 ich 音 ↔ a 后 ach 音'
          },
          {
            a: { de: 'euch', zh: '你们（与格/宾格）', ipa: '[ɔɪ̯ç]', ex: 'Ich sehe euch morgen.', exZh: '我明天见你们。' },
            b: { de: 'auch', zh: '也', ipa: '[aʊ̯x]', ex: 'Ich komme auch.', exZh: '我也来。' },
            note: 'eu 后 ich 音 ↔ au 后 ach 音'
          },
          {
            a: { de: 'Kirche', zh: '教堂', ipa: '[ˈkɪʁçə]', ex: 'Die Kirche ist alt.', exZh: '这座教堂很古老。' },
            b: { de: 'Kuchen', zh: '蛋糕', ipa: '[ˈkuːxn̩]', ex: 'Der Kuchen schmeckt gut.', exZh: '蛋糕很好吃。' },
            note: '不是严格最小对立，但 ch 的舌位对比明显'
          }
        ]
      },
      {
        id: 'diphthongs',
        title: '双元音 ei / ie / au / eu',
        titleDe: 'ei, ie, au und eu',
        desc: 'ei 读 [aɪ̯]、au 读 [aʊ̯]、eu/äu 读 [ɔɪ̯]；ie 是长音 iː，不是双元音。',
        diagram: 'art/pron/diphthong.svg',
        tips: [
          'ei：从 a 滑向 i，如 Wein [vaɪ̯n]。',
          'ie：只读长音 iː，如 Wien [viːn]。',
          'au [aʊ̯] 与 eu [ɔɪ̯] 都有滑动过程，不要读成单元音。'
        ],
        pairs: [
          {
            a: { de: 'Wein', zh: '葡萄酒', ipa: '[vaɪ̯n]', ex: 'Der Wein schmeckt gut.', exZh: '这葡萄酒很好喝。' },
            b: { de: 'Wien', zh: '维也纳', ipa: '[viːn]', ex: 'Wien ist eine schöne Stadt.', exZh: '维也纳是一座美丽的城市。' },
            note: 'ei [aɪ̯] ↔ ie [iː]'
          },
          {
            a: { de: 'heiß', zh: '热', ipa: '[haɪ̯s]', ex: 'Der Tee ist heiß.', exZh: '茶很烫。' },
            b: { de: 'hieß', zh: '叫做（过去时）', ipa: '[hiːs]', ex: 'Er hieß früher anders.', exZh: '他以前叫别的名字。' },
            note: 'ei ↔ ie'
          },
          {
            a: { de: 'reisen', zh: '旅行', ipa: '[ˈʁaɪ̯zn̩]', ex: 'Wir reisen im Sommer.', exZh: '我们夏天去旅行。' },
            b: { de: 'Riesen', zh: '巨人（复数/弱变化）', ipa: '[ˈʁiːzn̩]', ex: 'Im Märchen gibt es Riesen.', exZh: '童话里有巨人。' },
            note: 'ei ↔ ie'
          },
          {
            a: { de: 'Bein', zh: '腿', ipa: '[baɪ̯n]', ex: 'Mein Bein tut weh.', exZh: '我的腿疼。' },
            b: { de: 'Biene', zh: '蜜蜂', ipa: '[ˈbiːnə]', ex: 'Die Biene fliegt zur Blume.', exZh: '蜜蜂飞向花朵。' },
            note: '不是严格最小对立，但 ei 与长 ie 对比明显'
          },
          {
            a: { de: 'Haus', zh: '房子', ipa: '[haʊ̯s]', ex: 'Das Haus ist groß.', exZh: '这房子很大。' },
            b: { de: 'Häuser', zh: '房子（复数）', ipa: '[ˈhɔɪ̯zɐ]', ex: 'Die Häuser sind neu.', exZh: '这些房子是新的。' },
            note: 'au [aʊ̯] ↔ äu [ɔɪ̯]（复数变音）'
          }
        ]
      },
      {
        id: 'final',
        title: '词尾清化',
        titleDe: 'Auslautverhärtung',
        desc: 'b / d / g 在词尾读成 p / t / k；加上元音词尾后浊音又回来。',
        diagram: 'art/pron/final.svg',
        tips: [
          'Dieb [diːp]：词尾 b 读得像 p。',
          'Diebe [ˈdiːbə]：后面有元音时，b 恢复浊音。',
          'Hund [hʊnt] ↔ Hunde [ˈhʊndə]；Tag [taːk] ↔ Tage [ˈtaːɡə]。'
        ],
        pairs: [
          {
            a: { de: 'Dieb', zh: '小偷', ipa: '[diːp]', ex: 'Der Dieb ist weg.', exZh: '小偷跑了。' },
            b: { de: 'Diebe', zh: '小偷们', ipa: '[ˈdiːbə]', ex: 'Die Diebe wurden gefasst.', exZh: '小偷们被抓住了。' },
            note: '词尾 b → p，加 -e 恢复 b'
          },
          {
            a: { de: 'Hund', zh: '狗', ipa: '[hʊnt]', ex: 'Der Hund spielt im Garten.', exZh: '狗在花园里玩。' },
            b: { de: 'Hunde', zh: '狗（复数）', ipa: '[ˈhʊndə]', ex: 'Die Hunde bellen.', exZh: '狗在叫。' },
            note: '词尾 d → t，加 -e 恢复 d'
          },
          {
            a: { de: 'Tag', zh: '天；日子', ipa: '[taːk]', ex: 'Der Tag war lang.', exZh: '这一天很长。' },
            b: { de: 'Tage', zh: '天（复数）', ipa: '[ˈtaːɡə]', ex: 'Die Tage werden kürzer.', exZh: '白天变短了。' },
            note: '词尾 g → k，加 -e 恢复 g'
          },
          {
            a: { de: 'Korb', zh: '篮子', ipa: '[kɔʁp]', ex: 'Der Korb ist voll.', exZh: '篮子满了。' },
            b: { de: 'Körbe', zh: '篮子（复数）', ipa: '[ˈkœʁbə]', ex: 'Die Körbe stehen draußen.', exZh: '篮子放在外面。' },
            note: 'b/p 清化 + ö 变音'
          },
          {
            a: { de: 'Kind', zh: '孩子', ipa: '[kɪnt]', ex: 'Das Kind spielt.', exZh: '孩子在玩。' },
            b: { de: 'Kinder', zh: '孩子们', ipa: '[ˈkɪndɐ]', ex: 'Die Kinder lachen.', exZh: '孩子们在笑。' },
            note: '词尾 d → t，加 -er 恢复 d'
          }
        ]
      },
      {
        id: 'melody',
        title: '重音与句调',
        titleDe: 'Wortakzent und Satzmelodie',
        desc: '德语靠重音和语调表达意思和态度。先听旋律，再跟读并录音对比。',
        diagram: 'art/pron/melody.svg',
        practiceOnly: true,
        tips: [
          '陈述句句尾自然下降；一般疑问句句尾轻轻上扬。',
          '特殊疑问句：疑问词重读，句尾下降。',
          '跟读时先慢速模仿，再正常语速录音回放对比。'
        ],
        drills: [
          { de: 'Guten Morgen!', zh: '早上好！', tip: '重音在 Gu- 和 Mor-，句尾轻降。' },
          { de: 'Du kommst aus China.', zh: '你来自中国。', tip: '陈述句：句尾自然下降。' },
          { de: 'Du kommst aus China?', zh: '你来自中国吗？', tip: '一般疑问句：句尾轻轻上扬。' },
          { de: 'Woher kommst du?', zh: '你从哪里来？', tip: '特殊疑问句：Woher 重读，句尾下降。' },
          { de: 'Entschuldigung, sprechen Sie bitte langsamer?', zh: '不好意思，您能说慢一点吗？', tip: '长句在 Entschuldigung 后稍作停顿，结尾上扬。' }
        ]
      }
    ]
  };
})();
