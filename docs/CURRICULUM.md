# CURRICULUM · 课程大纲、覆盖率与知识点清单

> 本文件由 `tools/gen-docs.mjs` 根据内容包自动生成，反映当前实际内容（内容版本 1.7.0，生成于 2026-12-14）。
> 课程、例句、讲解与题目均为本项目原创编写，并通过 `tools/build-content.mjs` 的自动校验；内容以**来源可追溯 + 自动校验**为准（不依赖人工逐条审校），不应标称为官方教材或官方考试试题。

## 1. 等级框架与当前覆盖率

CEFR 等级在图谱上按 `等级 → 单元 → 课 → 知识点 → 任务` 组织，先修关系由单元顺序与课程内容决定。A2 已开放 2 个单元（20 课），B1 已开放 2 个单元（20 课）；B2–C2 已在架构与界面中预留框架，但**当前不含已编写课程**，界面中明确标注“筹备中”，不提供空课程。

| 等级 | 主题 | 状态 | 课程数 |
|---|---|---|---|
| L0 | 声音与文字（字母、拼读、语调） | ✅ 已交付 | 20 |
| L1 | 身边世界（并入 A1 第 2 单元） | ✅ 并入 A1-U02 | — |
| A1.1 | 初到德国（U01–U05） | ✅ 已交付 | 50 |
| A1.2 | 安顿生活（U06–U10） | ✅ 已交付 | 50 |
| A2 | 独立生活 / 职场社交 | 🟡 阶段交付：U01–U02 已上线，其余单元扩展中 | 20 |
| B1 | 表达经历 / 观点 | 🟡 阶段交付：U01–U02 已上线，其余单元扩展中 | 20 |
| B2 | 专业沟通 / 深入交流 | 🚧 框架预留，课程未编写 | 0 |
| C1 | 高级语言 | 🚧 框架预留，课程未编写 | 0 |
| C2 | 精细表达 | 🚧 框架预留，课程未编写 | 0 |

## 2. 首发目标 vs 实际交付（明确统计口径）

| 项目 | 计划目标 | 实际交付 | 覆盖率 | 说明 |
|---|---|---|---|---|
| L0 发音课 | 20 | 20 | 100% | 每课含目标、讲解、词卡、听辨/拼读练习 |
| A1 课程 | 100（10 单元×10 课） | 100 | 100% | 每单元第 10 课为综合挑战 |
| A2 课程 | 分批扩展（先交付 U01–U02） | 20（2 个单元，每单元 10 课） | — | U01 职场与求职进阶、U02 城市生活与绿色日常；每单元第 10 课为综合挑战；后续单元按版本更新继续扩展 |
| B1 课程 | 分批扩展（先交付 U01–U02） | 20（2 个单元，每单元 10 课） | — | U01 表达经历：工作、旅行与解决问题、U02 表达观点：社会、媒体与环境；每单元第 10 课为综合挑战；后续单元按版本更新继续扩展 |
| 核心词汇（词义口径） | 1000–1500 | 1182（含 271 个词库拓展词） | 79–118% | 名词 738、动词 155、形容词/副词 118、其他 171；每个词条含冠词/复数/词性/中文/例句/来源；另设 12 个主题词库支持独立背词 |
| 例句 | 约 5000 | 1182（词条例句）+ 对话与练习内句子 | 约 24% | 词条例句 1182 条，另有 22 段情景对话与 347 道手写练习中的句子 |
| 语法点 | 60–80 | 47 | 59–78% | 覆盖 L0 发音规则、A1 核心语法，并含 A2/B1 预习条目（形容词变格、反身动词、情态动词过去时、被动、虚拟式 II 等） |
| 原创情景故事/对话 | 50 | 22 段（156 个节点，含分支） + 6 篇漫画（18 格） | 44% | 每段对话有多个可选回答与错误恢复反馈；4 段为 NPC 任务 |
| 社会知识条目 | 100 | 29 个主题 | 29% | 每条含适用范围、来源、核查日期、复查日期、免责声明与配套句型 |
| 模拟卷 | 5 套（A1） | 4 套（3 套 A1 + 1 套 B1） | 80% | 每套含阅读 10 题、听力 10 题、写作 2 任务、口语 3 任务；全部原创，非官方试题 |
| 成就 | — | 18 | — | 均基于可验证学习行为，只发放一次 |
| 城市区域 | 9 | 9 | 100% | 全部 9 个区域均有对应课程与解锁条件；“大学与公共论坛”需完成 A2-U02 后开放，对应 B1 课程 |
| NPC | 4 | 4 | 100% | 布鲁诺、吉塞拉、费利克斯、莫莫，各 1 个可完成分支任务 |
| 发音教室 | 发音专项（路线图 P1） | 6 组 / 28 组最小对立词 / 5 句跟读 | — | 6 张原创嘴形/舌位 SVG、A/B 听辨即时反馈、正常/0.65 倍速慢读；Android 内可选本地录音回放（按需申请麦克风权限，拒绝仍可学；录音不导出、不进入备份、不做自动评分） |
| 内容来源与校验 | 全部条目可追溯 | 已自动校验 1468 条 / 来源复核 0 条 / 已退役 0 条 | — | 每条课程/词汇/语法/对话/生活指南/模拟卷/词库/漫画/发音组均带来源与校验状态（auto / reviewed / retired）；语言内容为原创编写并通过结构/答案/引用自动校验，生活指南逐条附官方来源与核查日期；界面如实标注 |
| 词卡搭配与联想 | 高频词辅助记忆 | 235 个词（535 条常见搭配 / 60 个反义或易混 / 250 个词族联想） | — | 展示在词卡揭示阶段；语境题解析会带出首条常见搭配 |
| 词义插画 | 高频具体词 | 124 个矢量词义图 | — | 其余抽象/功能词使用主题 emoji 作为图义提示，不为抽象词强配无意义图 |
| 应急德语 | 独立入口 | 41 句 | — | 无需解锁、离线可用 |

> 说明：数量未达标的部分不虚报为完成；扩展接口已保留（在 `content/` 下新增数据文件并在 `tools/build-content.mjs` 的 ORDER 中登记即可）。

## 3. L0 · 发音与文字（20 课）

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| L0.01 | 字母与名字 | Das Alphabet | 说出德语字母的名称；用 buchstabieren 拼出自己的名字；认识 ä ö ü ß | 5 | 8 分钟 | 3 |
| L0.02 | 五个基本元音 | Die Grundvokale | 发准 a e i o u 的短音；认识元音长短会影响词义 | 5 | 8 分钟 | 2 |
| L0.03 | 长短元音 | Lang oder kurz? | 用拼写判断元音长短；读准双写元音与双写辅音 | 5 | 8 分钟 | 2 |
| L0.04 | a 与 ä | a und ä | 掌握 ä 的口型；注意名词复数中的变音 | 5 | 8 分钟 | 2 |
| L0.05 | o 与 ö | o und ö | 区分圆唇的 o 与 ö；会读 ö 的长短音 | 5 | 8 分钟 | 2 |
| L0.06 | u 与 ü | u und ü | 掌握 ü 的撮口音；区分 Buch/Bücher 一类变音复数 | 5 | 8 分钟 | 2 |
| L0.07 | 辅音与送气 | Konsonanten und Aspiration | 区分 p/t/k 的送气；读准 b/d/g 的不送气音 | 5 | 8 分钟 | 2 |
| L0.08 | b/p · d/t · g/k | Stimmlose und stimmhafte Paare | 听辨三组爆破音；注意到词尾清化现象 | 5 | 8 分钟 | 2 |
| L0.09 | 词尾清化 | Auslautverhärtung | 理解词尾 b/d/g/s 的清化；在拼写时保留原字母 | 5 | 8 分钟 | 2 |
| L0.10 | s · z · ß | s, z und ß | 区分清音 s 与浊音 z；知道 ß 的使用场景 | 5 | 8 分钟 | 2 |
| L0.11 | ich-Laut 与 ach-Laut | Ich-Laut und Ach-Laut | 区分 [ç] 与 [x]；知道它们由前面的元音决定 | 5 | 9 分钟 | 3 |
| L0.12 | sch · sp · st | sch, sp und st | 读准 sch [ʃ]；掌握词首 sp/st 读 [ʃp]/[ʃt] 的规则 | 5 | 8 分钟 | 2 |
| L0.13 | r 的常见读法 | Das R | 认识小舌音与舌颤音两种标准；掌握词尾 -er 的弱化 | 5 | 9 分钟 | 2 |
| L0.14 | ei 与 ie | ei und ie | 读准 ei [aɪ]；读准 ie [iː] | 6 | 8 分钟 | 2 |
| L0.15 | eu · äu · au | eu, äu und au | 读准双元音 au [aʊ]；读准 eu/äu [ɔʏ] | 6 | 8 分钟 | 2 |
| L0.16 | 辅音组合与音节 | Konsonantencluster | 读出多辅音组合；按音节拆分生词 | 5 | 9 分钟 | 2 |
| L0.17 | 弱读与词尾 | Schwache Endungen | 读准词尾 -e / -en / -er；避免把弱化元音读得太重 | 5 | 8 分钟 | 2 |
| L0.18 | 词重音 | Wortakzent | 掌握德语本土词的重音规律；识别外来词的重音位置 | 5 | 9 分钟 | 2 |
| L0.19 | 句子语调 | Satzmelodie | 用降调读陈述句；用升调读一般疑问句 | 5 | 9 分钟 | 2 |
| L0.20 | 综合拼读听辨 | Lesen und Hören | 独立拼读 A1 生词；在听辨中综合运用长短音与辅音规则 | 6 | 10 分钟 | 3 |

## 4. A1 · 十个单元（100 课）

### A1-U01 · 认识彼此（Sich kennenlernen）

- 主题：第一次见面：问候、姓名、国家、语言、住处、职业和数字。
- 单元目标：完成 30 秒自我介绍；听懂并说出电话号码；区分 du 与 Sie 的基本场景
- 对应城市区域：station

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U01-01 | 问候与告别 | Begrüßung und Abschied | 按时间选择问候语；用 du 和 Sie 分别问候；自然地说再见 | 6 | 8 分钟 | 2 |
| A1-U01-02 | 名字与自我介绍 | Name und Vorstellung | 问对方姓名；区分 Vorname 与 Nachname；说 Freut mich | 5 | 8 分钟 | 2 |
| A1-U01-03 | 来自哪个国家 | Woher kommst du? | 用 kommen aus 说来源；说出常见国家名；区分 woher / wo | 7 | 8 分钟 | 2 |
| A1-U01-04 | 会说什么语言 | Welche Sprache sprichst du? | 说会说的语言；用 ein bisschen 表示程度；掌握 sprechen 的变位 | 6 | 8 分钟 | 2 |
| A1-U01-05 | 住在哪里 | Wo wohnst du? | 用 wohnen in 说住处；说出德国主要城市；区分 in 与 aus | 6 | 8 分钟 | 2 |
| A1-U01-06 | 职业 | Beruf | 说出常见职业；问对方的职业；注意职业名词的阴阳性 | 6 | 8 分钟 | 2 |
| A1-U01-07 | 数字 0–20 | Zahlen von null bis zwanzig | 听写 0–20；理解 13–19 的构成；说出电话号码中的数字 | 21 | 9 分钟 | 3 |
| A1-U01-08 | 电话与邮箱 | Telefon und E-Mail | 问电话号码；说出 @ 的读法；听懂慢速数字 | 6 | 8 分钟 | 2 |
| A1-U01-09 | 你，还是您？ | Du oder Sie? | 判断何时用 du / Sie；使用 Frau / Herr + 姓；礼貌地引起注意 | 6 | 8 分钟 | 2 |
| A1-U01-10 | 综合：自我介绍挑战 | Herausforderung: Sich vorstellen | 独立完成 30 秒自我介绍；在真实语境中组合本单元知识 | 6 | 10 分钟 | 3 |

### A1-U02 · 身边物品（Dinge um mich herum）

- 主题：冠词、家具、日用品、颜色、复数、指示与所有格、sein/haben、否定。
- 单元目标：给常见名词配上 der/die/das；描述物品位置与颜色；用 nicht/kein 否定
- 对应城市区域：apartment

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U02-01 | 冠词：der / die / das | Der, die oder das? | 理解语法性别与自然性别无关；为常见家具配冠词；用 Was ist das? 提问 | 6 | 8 分钟 | 2 |
| A1-U02-02 | 家具与房间 | Möbel und Zimmer | 说出主要家具；说出公寓房间名；用 im / in der 说位置 | 6 | 8 分钟 | 2 |
| A1-U02-03 | 日常用品 | Dinge im Alltag | 说出随身物品；用 Das ist mein ... 指认；注意名词复数 | 6 | 8 分钟 | 2 |
| A1-U02-04 | 颜色 | Farben | 说出六种基本颜色；用 ... ist rot 描述物品；注意颜色作定语时要变格 | 6 | 8 分钟 | 2 |
| A1-U02-05 | 复数 | Der Plural | 识别常见复数词尾；正确使用 die 作复数冠词；记住高频不规则复数 | 5 | 9 分钟 | 2 |
| A1-U02-06 | 指示：这个和那个 | dieser, diese, dieses | 用 dieser/diese/dieses 指认；区分 hier 与 dort；在句中使用指示词 | 4 | 8 分钟 | 2 |
| A1-U02-07 | 我的、你的 | mein und dein | 使用 mein/dein 的四种形式；区分 mein 与 meine；描述自己的物品 | 4 | 8 分钟 | 2 |
| A1-U02-08 | sein 与 haben | sein und haben | 背熟 sein/haben 的变位；用它们描述人与物；区分 es gibt 与 haben | 7 | 9 分钟 | 3 |
| A1-U02-09 | 否定：nicht 与 kein | nicht und kein | 选择 nicht 或 kein；否定名词与否定动词；正确放置 nicht | 4 | 8 分钟 | 3 |
| A1-U02-10 | 综合：寻找物品 | Herausforderung: Dinge finden | 用 Wo ist ...? 问位置；用 auf/unter/neben 描述位置；完成寻找任务 | 5 | 10 分钟 | 4 |

### A1-U03 · 吃喝（Essen und Trinken）

- 主题：饮料、面包、水果、食物、价格、数量、点餐与结账。
- 单元目标：在面包店或咖啡馆完成点餐；说价格和数量；理解第四格在点餐中的作用
- 对应城市区域：shopping

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U03-01 | 饮料 | Getränke | 说出常见饮料；用 ich trinke 表达；点一杯饮料 | 6 | 8 分钟 | 2 |
| A1-U03-02 | 面包与早餐 | Brötchen und Frühstück | 说出面包店常见商品；用 Ich hätte gerne ... 点单；理解 Brötchen 的复数不变 | 6 | 8 分钟 | 2 |
| A1-U03-03 | 水果 | Obst | 说出常见水果；用复数描述数量；在市场上询问价格 | 6 | 8 分钟 | 2 |
| A1-U03-04 | 一日三餐 | Mahlzeiten | 说出常见食物；说三餐名称；用 essen 表达喜好 | 6 | 8 分钟 | 2 |
| A1-U03-05 | 价格与付款 | Preise | 说欧元与欧分；问价格；听懂 Was kostet das? | 6 | 8 分钟 | 2 |
| A1-U03-06 | 数量 | Mengen | 使用 viel / wenig；说 Liter / Gramm / Stück；用 Wie viel 提问 | 6 | 8 分钟 | 2 |
| A1-U03-07 | möchten 与 hätte gerne | Wünsche ausdrücken | 掌握 möchten 变位；礼貌表达愿望；区分 möchten 与 mögen | 5 | 8 分钟 | 2 |
| A1-U03-08 | 第四格入门 | Der Akkusativ | 认识阳性名词第四格变化；区分 ein/einen；在点餐与购物中使用第四格 | 5 | 9 分钟 | 3 |
| A1-U03-09 | 结账 | Bezahlen | 说结账用语；区分 bar 与 Karte；理解 zusammen 与 getrennt | 6 | 8 分钟 | 2 |
| A1-U03-10 | 综合：面包店点餐挑战 | Herausforderung: In der Bäckerei | 完成完整点餐对话；正确使用数量与礼貌句型；处理“还要别的吗” | 5 | 10 分钟 | 4 + 对话 |

### A1-U04 · 时间与日程（Zeit und Alltag）

- 主题：时钟、星期、月份、日常动作、可分动词、频率与约时间。
- 单元目标：说时间和日期；描述一天安排；用可分动词与时间语序
- 对应城市区域：station

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U04-01 | 现在几点？ | Wie viel Uhr ist es? | 用两种方式说整点与半点；理解 halb 的德语逻辑；问时间 | 6 | 8 分钟 | 2 |
| A1-U04-02 | 星期 | Wochentage | 背出七个星期名；说 am Montag；说这周与下周 | 8 | 8 分钟 | 2 |
| A1-U04-03 | 月份与日期 | Monate und Datum | 背出十二个月；说 am 3. Mai；写日期格式 | 14 | 9 分钟 | 2 |
| A1-U04-04 | 我的一天 | Mein Tagesablauf | 说出日常动作；用时间词连接句子；描述起床到睡觉 | 6 | 8 分钟 | 2 |
| A1-U04-05 | 可分动词 | Trennbare Verben | 识别可分前缀；把前缀放到句末；在从句中保持不分开 | 5 | 9 分钟 | 2 |
| A1-U04-06 | 频率 | Häufigkeit | 使用 immer/oft/manchmal/selten/nie；把频率词放在动词后；描述习惯 | 6 | 8 分钟 | 2 |
| A1-U04-07 | 约时间 | Einen Termin machen | 问对方有没有时间；提出与接受时间；礼貌拒绝 | 6 | 8 分钟 | 2 |
| A1-U04-08 | 时间语序 | Zeitangaben | 掌握 um/am/von...bis；使用 dann/danach；安排一整天的顺序 | 6 | 9 分钟 | 2 |
| A1-U04-09 | 累与清醒 | Müde und wach | 描述身体状态；说早、晚、忙；表达需要休息 | 5 | 8 分钟 | 2 |
| A1-U04-10 | 综合：安排一天 | Herausforderung: Den Tag planen | 用完整句子安排一天；协商时间并处理冲突；写一条日程消息 | 5 | 10 分钟 | 3 |

### A1-U05 · 城市交通（Stadt und Verkehr）

- 主题：地点、方向、交通工具、车站标识、问路、购票与延误。
- 单元目标：问路并听懂方向；买一张车票；处理换乘与延误
- 对应城市区域：station

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U05-01 | 城里的地点 | Orte in der Stadt | 说出常见城市地点；用 Wo ist ...? 询问；理解地点名词的冠词 | 6 | 8 分钟 | 2 |
| A1-U05-02 | 方向 | Richtungen | 说出左、右、直走；描述距离远近；听懂简单指路 | 6 | 8 分钟 | 2 |
| A1-U05-03 | 交通工具 | Verkehrsmittel | 说出交通工具；用 mit + 第三格；说骑车、坐车 | 6 | 8 分钟 | 2 |
| A1-U05-04 | 车站标识 | Am Bahnhof | 看懂车站指示牌；问站台与出口；理解 Ankunft / Abfahrt | 6 | 8 分钟 | 2 |
| A1-U05-05 | 问路 | Nach dem Weg fragen | 礼貌地打断路人；问怎么去某地；重复确认方向 | 5 | 8 分钟 | 2 |
| A1-U05-06 | 情态动词 | Modalverben | 掌握 können/müssen/dürfen/wollen；把动词不定式放句末；表达许可与必要 | 6 | 9 分钟 | 3 |
| A1-U05-07 | 买票 | Fahrkarten kaufen | 买单程或往返票；问票价与有效期；在售票机前表达 | 5 | 8 分钟 | 2 |
| A1-U05-08 | 换乘 | Umsteigen | 问在哪换乘；理解线路与方向；说下一站 | 5 | 8 分钟 | 2 |
| A1-U05-09 | 延误 | Verspätung | 听懂延误广播；问替代班次；表达等待 | 5 | 8 分钟 | 2 |
| A1-U05-10 | 综合：抵达目的地 | Herausforderung: Ankommen | 完成从问路到抵达的完整任务；听懂车站广播；礼貌处理沟通失败 | 5 | 10 分钟 | 3 |

### A1-U06 · 购物（Einkaufen）

- 主题：衣物、尺码、超市、标签、付款、退换货与押瓶。
- 单元目标：买衣服并试穿；看懂价格与标签；在超市结账与退瓶
- 对应城市区域：shopping

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U06-01 | 衣物 | Kleidung | 说出常见衣物；用 ich suche 表达；给衣物配冠词 | 6 | 8 分钟 | 2 |
| A1-U06-02 | 尺码与试穿 | Größe und Anprobieren | 问尺码；说太大或太小；请求试穿 | 6 | 8 分钟 | 2 |
| A1-U06-03 | 在超市 | Im Supermarkt | 问商品在哪；使用购物车与货架；理解特价 | 5 | 8 分钟 | 2 |
| A1-U06-04 | 商品标签 | Etiketten lesen | 看懂成分与重量；识别 Bio 标识；读懂保质期 | 6 | 8 分钟 | 2 |
| A1-U06-05 | 付款与小票 | An der Kasse | 说付款方式；要小票；理解总额 | 5 | 8 分钟 | 2 |
| A1-U06-06 | 比较价格 | Preise vergleichen | 使用 billiger / teurer；用 als 比较；选择更实惠的商品 | 5 | 9 分钟 | 2 |
| A1-U06-07 | 购物询问 | Im Geschäft fragen | 问颜色和尺码；请店员帮忙；礼貌结束对话 | 5 | 8 分钟 | 2 |
| A1-U06-08 | 退换货 | Umtausch und Reklamation | 说明商品有问题；要求退换；使用 Kassenbon 与 Garantie | 5 | 8 分钟 | 2 |
| A1-U06-09 | 押瓶制度 | Das Pfand | 理解 Pfand 制度；在退瓶机操作；区分一次性与可回收瓶 | 5 | 8 分钟 | 2 |
| A1-U06-10 | 综合：采购挑战 | Herausforderung: Einkaufen | 按清单完成采购；处理缺货与替代品；结账并退瓶 | 5 | 10 分钟 | 3 |

### A1-U07 · 家庭与居住（Familie und Wohnen）

- 主题：家人、房间、租房广告、地址、位置、第三格、邻居、家务与入住。
- 单元目标：介绍家庭成员；看懂简单租房广告；用第三格表达接受者；完成入住沟通
- 对应城市区域：apartment

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U07-01 | 家人 | Meine Familie | 说出家庭成员；用 mein/meine 介绍家人；说几口人 | 6 | 8 分钟 | 2 |
| A1-U07-02 | 房间与公寓 | Wohnung und Zimmer | 说出房间名；描述公寓大小；用 es gibt 说房间配置 | 6 | 8 分钟 | 2 |
| A1-U07-03 | 租房广告 | Wohnungsanzeige | 看懂 Miete 与面积；理解 ab 与 Kaution；打电话询问房源 | 5 | 8 分钟 | 2 |
| A1-U07-04 | 地址与门铃 | Adresse und Klingel | 说完整地址；理解楼层与邮编；按门铃与自报姓名 | 6 | 8 分钟 | 2 |
| A1-U07-05 | 家具位置 | Wo steht was? | 区分 stehen 与 liegen；用 zwischen/über 描述；说房间布局 | 6 | 8 分钟 | 2 |
| A1-U07-06 | 第三格入门 | Der Dativ | 认识第三格冠词变化；使用 helfen / gefallen / gehören；理解第三格不只表示“给谁” | 6 | 9 分钟 | 3 |
| A1-U07-07 | 邻居 | Nachbarn | 礼貌拜访邻居；表达安静与噪音；提出请求 | 6 | 8 分钟 | 2 |
| A1-U07-08 | 家务 | Hausarbeit | 说出家务动词；分配家务；说多久做一次 | 6 | 8 分钟 | 2 |
| A1-U07-09 | 入住 | Einziehen | 理解租房合同关键词；说交接钥匙；完成入住检查 | 5 | 9 分钟 | 2 |
| A1-U07-10 | 综合：入住任务 | Herausforderung: Einziehen | 向房东报告问题；约维修时间；用礼貌语气坚持诉求 | 6 | 10 分钟 | 3 |

### A1-U08 · 健康与预约（Gesundheit und Termine）

- 主题：身体、症状、医生、药店、预约电话、紧急求助与取消改约。
- 单元目标：描述身体不适；打电话预约医生；在药店买药；处理紧急情况
- 对应城市区域：clinic

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U08-01 | 身体部位 | Der Körper | 说出主要身体部位；说某处疼；使用 mir tut ... weh | 6 | 8 分钟 | 2 |
| A1-U08-02 | 症状 | Beschwerden | 说出感冒症状；说发烧与咳嗽；向医生描述持续时间 | 6 | 8 分钟 | 2 |
| A1-U08-03 | 看医生 | Beim Arzt | 预约并进入诊室；描述症状；理解处方 | 6 | 8 分钟 | 2 |
| A1-U08-04 | 药店 | In der Apotheke | 买非处方药；说剂量与用法；区分处方药 | 6 | 8 分钟 | 2 |
| A1-U08-05 | 预约电话 | Termin am Telefon | 打电话预约；说上午或下午；确认姓名与保险 | 5 | 8 分钟 | 2 |
| A1-U08-06 | 确认与改时间 | Termin bestätigen | 确认预约；礼貌改期；听懂时间变更 | 5 | 8 分钟 | 2 |
| A1-U08-07 | 求助 | Um Hilfe bitten | 说身体很难受；请求叫医生；请别人重复 | 5 | 8 分钟 | 2 |
| A1-U08-08 | 紧急情况 | Notfall | 描述紧急状况；说头晕与呼吸困难；在急诊说明情况 | 5 | 8 分钟 | 2 |
| A1-U08-09 | 取消改约 | Termin absagen | 礼貌取消预约；说明原因；提出替代时间 | 5 | 8 分钟 | 2 |
| A1-U08-10 | 综合：看诊角色扮演 | Herausforderung: Beim Arzt | 完整完成一次看诊；准确描述症状与时间；听懂医嘱并复述 | 5 | 10 分钟 | 3 + 对话 |

### A1-U09 · 朋友与生活（Freunde und Freizeit）

- 主题：兴趣、邀请、天气、节日、周末、完成时入门与消息。
- 单元目标：邀请朋友并接受/拒绝；聊天气与周末；用完成时描述昨天
- 对应城市区域：community

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U09-01 | 兴趣爱好 | Hobbys | 说出兴趣爱好；用 gern 表达喜好；问对方的爱好 | 6 | 8 分钟 | 2 |
| A1-U09-02 | 邀请 | Einladung | 发出邀请；说带什么；确认时间地点 | 5 | 8 分钟 | 2 |
| A1-U09-03 | 接受与拒绝 | Zusagen und absagen | 礼貌接受邀请；委婉拒绝；给出替代方案 | 5 | 8 分钟 | 2 |
| A1-U09-04 | 天气 | Wetter | 说出天气状况；用 es ist / es regnet；聊周末天气 | 6 | 8 分钟 | 2 |
| A1-U09-05 | 节日与庆祝 | Feste | 说出德国常见节日；送生日祝福；聊庆祝方式 | 6 | 8 分钟 | 2 |
| A1-U09-06 | 周末活动 | Am Wochenende | 说出周末活动；提出建议；约朋友见面 | 6 | 8 分钟 | 2 |
| A1-U09-07 | 完成时入门 | Das Perfekt | 理解 haben/sein + 过去分词；说做过的事；区分运动动词用 sein | 4 | 9 分钟 | 3 |
| A1-U09-08 | 描述昨天 | Gestern | 使用 gestern / letzte Woche；用 war / hatte 描述过去；按时间顺序讲故事 | 5 | 8 分钟 | 2 |
| A1-U09-09 | 发消息 | Nachrichten | 读懂简单消息；回复朋友；使用缩写 | 6 | 8 分钟 | 2 |
| A1-U09-10 | 综合：朋友聚会 | Herausforderung: Party | 组织一次小型聚会；邀请并协调分工；用完成时分享经历 | 6 | 10 分钟 | 3 + 对话 |

### A1-U10 · 办事与综合（Behörden und Prüfung）

- 主题：表格、证件、办公室、信件、询问、登记、广播、告示、邮件与 A1 综合。
- 单元目标：填写常见表格；在办公室说明来意；读懂告示与广播；写一封简单正式邮件
- 对应城市区域：cityhall

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A1-U10-01 | 个人信息表 | Persönliche Daten | 读懂表格栏目；说出出生日期与国籍；签字确认 | 6 | 8 分钟 | 2 |
| A1-U10-02 | 证件 | Dokumente | 说出常见证件；问需要带什么；理解复印件要求 | 6 | 8 分钟 | 2 |
| A1-U10-03 | 在办公室 | Im Büro | 说明来意；问办公时间；等待叫号 | 5 | 8 分钟 | 2 |
| A1-U10-04 | 信件 | Briefe | 读懂信件结构；识别发件人与收件人；理解附件 | 6 | 8 分钟 | 2 |
| A1-U10-05 | 听不懂时怎么办 | Nachfragen | 礼貌请对方重复；请对方拼写；确认自己理解正确 | 5 | 8 分钟 | 2 |
| A1-U10-06 | 登记 | Anmeldung | 说明要办理登记；准备所需材料；听懂办理结果 | 5 | 9 分钟 | 2 + 对话 |
| A1-U10-07 | 听广播 | Ansagen verstehen | 听懂车站/机场广播；抓住关键信息；处理取消信息 | 5 | 8 分钟 | 2 |
| A1-U10-08 | 阅读告示 | Aushänge lesen | 读懂开放与关闭时间；理解禁止事项；理解门票信息 | 5 | 8 分钟 | 2 |
| A1-U10-09 | 写一封邮件 | E-Mail schreiben | 写正式邮件开头结尾；说明目的；附上文件 | 5 | 9 分钟 | 3 |
| A1-U10-10 | 综合：A1 挑战 | Herausforderung: A1 | 综合运用 A1 听说读写；识别薄弱知识点；完成一次模拟考试 | 5 | 12 分钟 | 4 |

## 4.1 A2 · 已开放单元（20 课）

> A2 正在分批扩展；当前开放 2 个单元：「职场与求职进阶」、「城市生活与绿色日常」。其余 A2 单元仍在制作中，界面会如实标注，不提供空课程。

### A2-U01 · 职场与求职进阶（Arbeit und Bewerbung）

- 主题：招聘广告、申请材料、电话与邮件、面试表达、合同解约、会议协作、请假加班、进修晋升、失业转行与综合挑战。
- 单元目标：读懂常见德语招聘广告；说明申请动机并表达同意与反对；看懂合同里的期限与解约条款；在会议、电话和邮件中完成基本职场沟通
- 对应城市区域：cityhall

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A2-U01-01 | 读懂招聘广告 | Stellenanzeigen lesen | 看懂招聘广告的常见结构；说出雇主与雇员；用 beschreiben 描述能力 | 5 | 9 分钟 | 2 |
| A2-U01-02 | 申请材料 | Bewerbungsunterlagen | 说清学历与知识技能；认识保险与税务词汇；掌握 Kenntnisse 的用法 | 5 | 9 分钟 | 2 |
| A2-U01-03 | 电话与邮件沟通 | Telefon und E-Mail | 认识部门与任务相关词汇；用可分动词 weiterleiten 说转接/转发；用 verantwortlich 表达负责 | 5 | 9 分钟 | 2 |
| A2-U01-04 | 面试与表达观点 | Vorstellungsgespräch | 提出建议、说明理由；正确使用 zustimmen 与 ablehnen；在面试中表达决定 | 5 | 9 分钟 | 3 |
| A2-U01-05 | 合同与解约 | Vertrag und Kündigung | 理解 Kündigung 与 Frist；区分全职与兼职；读懂试用期条款 | 5 | 10 分钟 | 2 |
| A2-U01-06 | 会议与协作 | Besprechung und Zusammenarbeit | 用 besprechen 与 diskutieren 讨论问题；提出解决方案与可能性；用 planen 说计划 | 5 | 9 分钟 | 2 |
| A2-U01-07 | 请假与加班 | Urlaub und Überstunden | 说明病假与请假意图；用 genehmigen 说批准；区分 zusätzlich 与 rechtzeitig | 5 | 9 分钟 | 2 |
| A2-U01-08 | 进修与晋升 | Weiterbildung und Karriere | 区分 Weiterbildung 与 Fortbildung；说晋升与职业发展；用 verbessern 与 entwickeln 说提升 | 5 | 9 分钟 | 2 |
| A2-U01-09 | 失业与转行 | Arbeitslosigkeit und Neuanfang | 说出就业中心与机会；用 sich entscheiden 说决定；用 verändern 与 verdienen 描述职业选择 | 5 | 9 分钟 | 2 |
| A2-U01-10 | 综合：职场情景挑战 | Herausforderung: Arbeitswelt | 在本单元职场场景中综合运用词汇与句式；表达职场压力、活动安排与必要事项；读懂招聘与合同相关的长句 | 5 | 11 分钟 | 3 |

### A2-U02 · 城市生活与绿色日常（Stadtleben und Umwelt）

- 主题：搬家合租、银行转账、环保节能、健康生活、城市文化、科技发明、教育研究、职场规则与综合挑战。
- 单元目标：在搬家、转账、垃圾分类等城市场景中完成沟通；谈论环保、健康、文化与科技话题；用频率副词与形容词表达日常习惯；读懂通知、规则与说明中的关键信息
- 对应城市区域：community

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| A2-U02-01 | 搬家与合租 | Umzug und Wohngemeinschaft | 说清搬家安排；认识室友与中介相关词汇；用 beantragen 说申请事项 | 5 | 9 分钟 | 2 |
| A2-U02-02 | 银行与转账 | Bank und Überweisung | 说出账户与转账词汇；用 überweisen 说转账；区分 sparen 与 ausgeben | 5 | 9 分钟 | 2 |
| A2-U02-03 | 环保与垃圾分类 | Umwelt und Mülltrennung | 谈论环境、能源与气候；理解德国垃圾分类；用 vermeiden 表达避免 | 5 | 9 分钟 | 2 |
| A2-U02-04 | 健康生活 | Gesund leben | 谈论饮食、运动与安全；用 regelmäßig 表达规律习惯；描述意外与受伤 | 5 | 9 分钟 | 2 |
| A2-U02-05 | 城市与文化 | Stadt und Kultur | 谈论展览、演出与俱乐部；用 verschieden 表达不同；看懂演出与门票信息 | 5 | 9 分钟 | 2 |
| A2-U02-06 | 科技与发明 | Technik und Erfindungen | 谈论技术、机器与发明；用 erfinden 说发明；区分 benutzen 与 erfinden | 5 | 9 分钟 | 2 |
| A2-U02-07 | 教育与研究 | Bildung und Forschung | 谈论教育、科研与大学课堂；用 erlauben 与 verbieten 说允许和禁止；理解规则告示 | 5 | 9 分钟 | 2 |
| A2-U02-08 | 求职与职场规则 | Arbeit und Regeln | 谈论失业、工资与辞职；用 empfehlen 给出推荐；用 vorbereiten 说准备 | 5 | 9 分钟 | 2 |
| A2-U02-09 | 友谊与日常 | Freundschaft und Alltag | 谈论友谊、回忆与活动；用 sich erinnern 说记得；用 teilnehmen 与 organisieren 说参与 | 5 | 9 分钟 | 2 |
| A2-U02-10 | 综合：城市生活挑战 | Herausforderung: Stadtleben | 综合运用搬家、环保、健康与文化词汇；用频率副词描述日常节奏；表达“突然”“不可能”等感受 | 5 | 11 分钟 | 3 |

## 4.2 B1 · 已开放单元（20 课）

> B1 正在分批扩展；当前开放 2 个单元：「表达经历：工作、旅行与解决问题」、「表达观点：社会、媒体与环境」。B2–C2 仍在制作中，界面会如实标注，不提供空课程。

### B1-U01 · 表达经历：工作、旅行与解决问题（Erfahrungen erzählen: Arbeit, Reisen und Lösungen）

- 主题：职业经历与能力、会议协作、旅行与住宿、就医、官方信件、过去叙事与突发事件。
- 单元目标：用过去时叙述个人经历与事件经过；在职场、旅行、就医和办事场景中说明问题并寻求解决；使用连接词让叙述更有条理；读懂通知、账单、诊断与官方来信中的关键信息
- 对应城市区域：university

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| B1-U01-01 | 职业经历与能力 | Berufserfahrung und Kompetenzen | 谈论自己的专业能力与工作经历；用 Schwerpunkt 和 Kompetenz 描述职业方向；掌握 Laufbahn 等职场进阶词汇 | 5 | 10 分钟 | 2 |
| B1-U01-02 | 优势、短板与挑战 | Stärken, Schwächen und Herausforderungen | 在面试中说出自己的优势与不足；用 überzeugend 评价表达效果；理解 Eignung 与 Herausforderung 的含义 | 5 | 10 分钟 | 2 |
| B1-U01-03 | 会议与团队协作 | Sitzungen und Zusammenarbeit | 用德语主持或参与一次会议；掌握 Tagesordnung、Rückmeldung 等会议词汇；用 delegieren 表达分配任务 | 5 | 10 分钟 | 2 |
| B1-U01-04 | 旅行计划与路上问题 | Reiseplanung und Probleme unterwegs | 说明换乘与路线安排；处理车次取消、改签与退款；掌握 Anschluss、Panne 等出行词汇 | 5 | 10 分钟 | 2 |
| B1-U01-05 | 住宿与投诉 | Unterkunft und Beschwerden | 礼貌地提出投诉并说明问题；描述损坏与缺陷的程度；要求修复或赔偿 | 5 | 10 分钟 | 2 |
| B1-U01-06 | 健康与就医经历 | Gesundheit und Arztbesuch | 向医生描述症状与病程；听懂诊断、治疗与康复说明；了解预防与慢性病的表达 | 5 | 10 分钟 | 2 |
| B1-U01-07 | 城市办事与官方信件 | Behörden und offizielle Briefe | 看懂官方通知与期限要求；提交材料并提出异议；掌握 Bescheid、Frist、Widerspruch 等词 | 5 | 10 分钟 | 2 |
| B1-U01-08 | 童年与学校回忆 | Kindheit und Schulzeit | 用过去时讲述童年与学校经历；用 damals 和 Erinnerung 组织叙述；描述成长与毕业 | 5 | 10 分钟 | 2 |
| B1-U01-09 | 意外与解决问题 | Vorfall, Ursache und Lösung | 叙述一次意外或故障的经过；分析原因与后果；用 verhindern 表达预防 | 5 | 10 分钟 | 2 |
| B1-U01-10 | 综合挑战：讲述一次经历 | Abschluss: Ein Erlebnis erzählen | 把事件的起因、经过、高潮和结果串成完整叙述；运用本单元词汇与连接词；用过去时表达感受与反思 | 5 | 10 分钟 | 2 |

### B1-U02 · 表达观点：社会、媒体与环境（Meinungen äußern: Gesellschaft, Medien und Umwelt）

- 主题：环境与气候、数字生活、媒体新闻、教育、健康、交通、消费、社会与文化、工作观点与辩论。
- 单元目标：就社会、环境、媒体与工作话题表达并支撑个人观点；用连接词与论证结构组织观点；理解新闻报道、广告、统计与讨论中的关键信息；能以礼貌的方式提出异议、回应与总结
- 对应城市区域：university

| ID | 中文标题 | 德语标题 | 学习目标 | 词数 | 时长 | 手写练习 |
|---|---|---|---|---|---|---|
| B1-U02-01 | 环境与气候讨论 | Umwelt und Klima diskutieren | 讨论气候变化与可持续生活；用 Verbrauch、Nachhaltigkeit 等词表达观点；用 verzichten 说明个人选择 | 5 | 10 分钟 | 2 |
| B1-U02-02 | 科技与数字生活 | Technik und digitaler Alltag | 讨论数字化与数据保护；说明科技带来的便利与风险；掌握 Datenschutz、Algorithmus 等词 | 5 | 10 分钟 | 2 |
| B1-U02-03 | 媒体与新闻 | Medien und Nachrichten | 谈论新闻来源与可信度；用 Schlagzeile、Quelle 等词分析报道；区分事实与观点 | 5 | 10 分钟 | 2 |
| B1-U02-04 | 教育与职业培训 | Bildung und Berufsbildung | 谈论职业培训与教育路径；比较理论学习和实践培训；掌握 Qualifikation、Umschulung 等词 | 5 | 10 分钟 | 2 |
| B1-U02-05 | 健康与生活方式 | Gesundheit und Lebensstil | 讨论压力、睡眠与休息的重要性；用 ausgewogen 描述均衡的生活方式；表达健康建议 | 5 | 10 分钟 | 2 |
| B1-U02-06 | 城市与交通 | Stadt und Verkehr | 讨论城市交通与环境的关系；描述堵车、施工与出行方式；为交通话题提出建议 | 5 | 10 分钟 | 2 |
| B1-U02-07 | 消费与广告 | Konsum und Werbung | 分析广告与购买决定；用 Preisvergleich、Verpackung 等词谈购物；表达理性消费的建议 | 5 | 10 分钟 | 2 |
| B1-U02-08 | 文化与社会 | Kultur und Gesellschaft | 讨论社会多元与融合；用 Vielfalt、Toleranz 等词表达观点；理解社会凝聚力相关表达 | 5 | 10 分钟 | 2 |
| B1-U02-09 | 工作与个人观点 | Arbeit und Meinung | 讨论工作条件、薪酬与发展机会；用 Betrieb、Gewerkschaft 等词描述职场；表达对工作与生活平衡的看法 | 5 | 10 分钟 | 2 |
| B1-U02-10 | 综合挑战：表达并论证观点 | Abschluss: Meinung begründen und diskutieren | 清楚陈述立场并给出理由；用 Einwand、Standpunkt 等进行讨论；用 einerseits/andererseits 平衡论证 | 5 | 10 分钟 | 2 |

## 4.3 独立背词 · 主题词库（12 组 / 271 词）

> 不属于主线课程，可在“词汇专项”中自由学习；每天可引入的新词数量受设置中的“每日新词上限”控制，已学词可随时复习且不占新词额度。同样进入 FSRS 复习队列。

| ID | 标题 | 等级 | 主题 | 词数 | 学习目标 |
|---|---|---|---|---|---|
| DECK.zeit | 时间、季节与日常（Zeit und Jahreszeiten） | A1 | zeit | 22 | 说出一天中的时段与三餐；说出四季和法定假日；用 Feierabend / Freizeit / Urlaub 聊工作与休息 |
| DECK.stadt | 城市与公共服务（Stadt und öffentliche Orte） | A1 | stadt | 22 | 说出城市里的公共建筑；看懂地点招牌；在问路时说出目标地点 |
| DECK.einkaufen | 购物与消费（Einkaufen und Service） | A1 | einkaufen | 18 | 听懂营业时间与折扣信息；说出退换货与客服词汇；表达对商品质量与品牌的看法 |
| DECK.essen | 饮食与餐桌（Essen und gedeckter Tisch） | A1 | essen | 25 | 看懂菜单的分道结构；说出餐桌上的餐具；用形容词描述味道 |
| DECK.wohnen | 居家与家务（Wohnen und Haushalt） | A1 | wohnen | 22 | 说出房间与住宅结构；说出厨房与清洁用品；在租房或报修时说清位置 |
| DECK.koerper | 身体与健康（Körper und Gesundheit） | A1 | gesundheit | 23 | 说出主要身体部位；说出常见疾病与医疗用品；在诊所描述疼痛位置 |
| DECK.reise | 旅行与交通（Reisen und Verkehr） | A1 | reise | 23 | 说出旅行用品与住宿类型；看懂时刻表与车站终到信息；说出道路上的常见交通设施 |
| DECK.arbeit | 工作与学习（Arbeit und Lernen） | A1 | arbeit | 26 | 说出求职与合同相关词汇；说出课堂与学习过程词汇；在办公室或课堂上听懂指令 |
| DECK.gefuehle | 情绪与性格（Gefühle und Charakter） | A1 | gefuehle | 24 | 用形容词描述情绪与性格；说出常见情绪名词；用 Das ist nett von dir. 等句型回应他人 |
| DECK.natur | 自然与动物（Natur und Tiere） | A1 | natur | 26 | 说出自然景观与天气现象；说出常见动物；描述户外的感受 |
| DECK.kleidung | 衣物与外观（Kleidung und Aussehen） | A1 | kleidung | 22 | 说出更多衣物与配饰；描述颜色花纹与合身程度；在服装店表达偏好 |
| DECK.digital | 数字生活与设备（Computer und Alltagstechnik） | A1 | technik | 18 | 说出常见电子设备与部件；说出网络与账户相关词汇；在设备出问题时求助 |

## 4.4 发音教室（6 组 / 28 组最小对立词 / 5 句跟读）

> 页面入口 `#/pron`。示范发音优先使用随 APK 内置的离线德语语音（meSpeak / eSpeak），不依赖手机预装语音包；加载失败时才回退系统 TTS。Android 应用内可选本地录音回放（按需申请麦克风权限，拒绝仍可听示范与做听辨），录音只保存在应用私有目录，不上传、不导出、不进入备份，也不做自动发音评分。

| ID | 中文标题 | 德语标题 | 示意图 | 最小对立词 | 跟读句 |
|---|---|---|---|---|---|
| vowel-length | 长短元音 | Lange und kurze Vokale | art/pron/open.svg | 6 | 0 |
| rounded | 圆唇元音 ü / ö | Rundlippenvokale ü und ö | art/pron/round.svg | 6 | 0 |
| ich-ach | ich 音与 ach 音 | ich-Laut und ach-Laut | art/pron/ich.svg | 6 | 0 |
| diphthongs | 双元音 ei / ie / au / eu | ei, ie, au und eu | art/pron/diphthong.svg | 5 | 0 |
| final | 词尾清化 | Auslautverhärtung | art/pron/final.svg | 5 | 0 |
| melody | 重音与句调 | Wortakzent und Satzmelodie | art/pron/melody.svg | 0 | 5 |

## 5. 语法工坊（47 个条目 / 32 个语法点随堂小测共 96 题）

> 每个语法条目可展开随堂小测（每个语法点 3 题，即时反馈与解析，最佳成绩保存在本机）。

| ID | 等级 | 标题 | 对应课程 |
|---|---|---|---|
| g.artikel | A1 | 名词与冠词：der / die / das | A1-U02-01 |
| g.plural | A1 | 名词复数 | A1-U02-05 |
| g.pronomen | A1 | 人称代词 | A1-U02-08 |
| g.sein-haben | A1 | sein 与 haben | A1-U02-08 |
| g.praesens | A1 | 现在时变位 | A1-U01-04 |
| g.v2 | A1 | 陈述句语序：动词第二位 | A1-U04-08 |
| g.frage | A1 | 疑问句 | A1-U01-02, A1-U04-07 |
| g.negation | A1 | 否定：nicht 与 kein | A1-U02-09 |
| g.akkusativ | A1 | 第四格 Akkusativ | A1-U03-08 |
| g.dativ | A1 | 第三格 Dativ | A1-U07-06 |
| g.possessiv | A1 | 物主词 | A1-U02-07 |
| g.modal | A1 | 情态动词 | A1-U05-06 |
| g.trennbar | A1 | 可分动词 | A1-U04-05 |
| g.perfekt | A1 | 完成时 Perfekt | A1-U09-07 |
| g.zeit | A1 | 时间介词 | A1-U04-08 |
| g.ort | A1 | 地点与方向介词 | A1-U07-05 |
| g.komparativ | A1 | 比较级 | A1-U06-06 |
| g.weil | A2 | 原因与从句：weil / dass / wenn | A1-U08-09 |
| g.laute | L0 | 发音规则速查 | L0.03, L0.11, L0.12 |
| g.du-sie | A1 | Du 与 Sie：语用规则 | A1-U01-09 |
| g.modalpartikel | A2 | 语气词：doch, mal, eigentlich | — |
| g.starke-verben | A1 | 强变化动词与变音 | A1-U01-04, A1-U03-04 |
| g.verben-dativ | A1 | 带第三格和第四格的动词 | A1-U07-06 |
| g.adjektiv | A2 | 形容词作定语与变格入门 | A1-U02-04 |
| g.reflexiv | A2 | 反身动词 | — |
| g.praepositionen-verben | A2 | 介词支配动词 | — |
| g.modal-praeteritum | A2 | 情态动词过去时 | — |
| g.passiv | B1 | 被动语态入门（Prozesspassiv） | — |
| g.konjunktiv2 | B1 | 虚拟式 II：礼貌请求与假设 | — |
| g.imperativ | A1 | 命令式：请求与指示 | — |
| g.futur | A1 | 将来时：werden + 动词原形 | — |
| g.praeteritum | A1 | 过去时：war / hatte / konnte | — |
| g.perfekt-hilfsverben | A1 | 完成时：haben 还是 sein？ | — |
| g.personalpronomen | A1 | 人称代词：第三格与第四格 | — |
| g.adverbien-zeit | A1 | 时间副词与频率 | — |
| g.konjunktionen | A1 | 并列连词：und / aber / oder / denn | — |
| g.ordinalzahlen | A1 | 序数词与日期表达 | — |
| g.relativsatz | B1 | 关系从句：der / die / das | B1-U01-01 |
| g.praeteritum-erzaehlen | B1 | 过去时 Präteritum：讲述经历 | B1-U01-08 |
| g.passiv-prozess | B1 | 被动语态：werden + 第二分词 | B1-U01-05 |
| g.konjunktionen2 | B1 | 连接副词：deshalb / trotzdem / außerdem | B1-U01-09 |
| g.konjunktiv2-gebrauch | B1 | 虚拟式 II：hätte / wäre / würde | B1-U02-10 |
| g.indirekte-frage | B1 | 间接问句：ob 与 W-词 | B1-U01-07 |
| g.adjektivdeklination | B1 | 形容词变格入门（弱变化与混合变化） | B1-U02-05 |
| g.verb-praepositionen2 | B1 | 动词 + 介词固定搭配 | B1-U01-01 |
| g.temporale-nebensaetze | B1 | 时间从句：als / während / nachdem / bevor | B1-U01-08 |
| g.infinitiv-zu | B1 | 带 zu 的不定式句 | B1-U02-01 |

## 6. 情景对话与 NPC 任务（22 段）

| ID | 标题 | 角色 | 等级 | 节点数 | 奖励 | 类型 |
|---|---|---|---|---|---|---|
| d.bakery | 面包店点餐 | verkäuferin | A1 | 9 | 25 XP / 12 金币 | 情景对话 |
| d.station | 买票与问站台 | mitarbeiter | A1 | 7 | 25 XP / 12 金币 | 情景对话 |
| d.supermarket | 超市采购 | mitarbeiterin | A1 | 6 | 25 XP / 12 金币 | 情景对话 |
| d.landlord | 暖气坏了 | vermieter | A1 | 9 | 30 XP / 15 金币 | 情景对话 |
| d.doctor | 看医生 | aerztin | A1 | 8 | 30 XP / 15 金币 | 情景对话 |
| d.registration | 市政厅登记 | mitarbeiterin | A1 | 8 | 30 XP / 15 金币 | 情景对话 |
| d.party | 朋友聚会 | felix | A1 | 8 | 20 XP / 10 金币 | 情景对话 |
| d.bruno_quiz | 布鲁诺的长短音小测 | bruno | L0 | 7 | 40 XP / 20 金币 / item.bookmark | NPC 任务 |
| d.gisela_rules | 吉塞拉的垃圾分类课 | gisela | A1 | 7 | 40 XP / 20 金币 / item.sign | NPC 任务 |
| d.felix_cafe | 费利克斯的咖啡馆 | felix | A1 | 8 | 35 XP / 18 金币 / item.cup | NPC 任务 |
| d.momo_listen | 莫莫的听力游戏 | momo | A1 | 7 | 35 XP / 18 金币 / item.acorn | NPC 任务 |
| d.neighbor | 楼上的音乐 | nachbarin | A1 | 4 | 15 XP / 5 金币 | 情景对话 |
| d.umtausch | 退换一件外套 | verkäuferin | A1 | 7 | 25 XP / 12 金币 | 情景对话 |
| d.termin_telefon | 打电话预约医生 | mitarbeiterin | A1 | 9 | 25 XP / 12 金币 | 情景对话 |
| d.post | 在邮局寄包裹 | mitarbeiter | A1 | 7 | 20 XP / 10 金币 | 情景对话 |
| d.bank | 在银行开户 | mitarbeiterin | A1 | 8 | 20 XP / 10 金币 | 情景对话 |
| d.hotel | 旅馆入住 | mitarbeiter | A1 | 8 | 20 XP / 10 金币 | 情景对话 |
| d.wohnung | 看房与租房 | vermieter | A1 | 7 | 25 XP / 12 金币 | 情景对话 |
| d.b1_interview | 求职面试 | mitarbeiterin | B1 | 7 | 30 XP / 15 金币 | 情景对话 |
| d.b1_hotel_problem | 住宿投诉 | vermieter | B1 | 5 | 30 XP / 15 金币 | 情景对话 |
| d.b1_doctor | 看医生：持续不适 | aerztin | B1 | 5 | 30 XP / 15 金币 | 情景对话 |
| d.b1_debate | 关于环保的讨论 | nachbarin | B1 | 5 | 30 XP / 15 金币 | 情景对话 |

## 7. 原创漫画（6 篇 / 18 格）

| ID | 格数 | 说明 |
|---|---|---|
| comic.arrival | 3 | 飞机落地。Bao 拖着一个比他还大的行李箱。 → 您好！您是新来的吗？ → 是的！我叫 Bao，来自中国。 |
| comic.bakery | 3 | 早上好！我想要两个小面包。 → 十个？这么多？ → 呃……两个。Z-W-E-I，两个！ |
| comic.apartment | 3 | 钥匙在哪儿？ → 在桌上！在书下面！ → 谢谢莫莫！你的眼睛真尖。 |
| comic.cityhall | 3 | 您好。我想办理登记。 → 您有预约吗？ → 有，十点。这是我的证件。 |
| comic.weekend | 3 | 你周六一起来吗？ → 好呀！我们做什么？ → 我们去集市广场的节日活动！ |
| comic.doctor | 3 | 您哪里不舒服？ → 我头疼三天了。 → 请饭后服药。 |

## 8. 德国生活指南（29 个主题）

| ID | 主题 | 适用范围 | 来源 | 核查日期 | 计划复查 |
|---|---|---|---|---|---|
| life.anmeldung | 搬家后的登记（Anmeldung） | DE（联邦层面；各州/城市可能不同） | https://www.bamf.de/ | 2026-12-14 | 2027-06-30 |
| life.krankenversicherung | 医疗保险 | DE（联邦层面；各州/城市可能不同） | https://www.bundesgesundheitsministerium.de/ | 2026-12-14 | 2027-06-30 |
| life.notruf | 紧急电话 112 与 110 | DE（联邦层面；各州/城市可能不同） | https://www.bundesregierung.de/ | 2026-12-14 | 2027-06-30 |
| life.pfand | 押瓶制度 Pfand | DE（联邦层面；各州/城市可能不同） | https://www.umweltbundesamt.de/ | 2026-12-14 | 2027-06-30 |
| life.muell | 垃圾分类 | DE（联邦层面；各州/城市可能不同） | https://www.umweltbundesamt.de/ | 2026-12-14 | 2027-06-30 |
| life.verkehr | 公共交通与车票 | DE（联邦层面；各州/城市可能不同） | https://www.bahn.de/ | 2026-12-14 | 2027-06-30 |
| life.sonntag | 周日与营业时间 | DE（联邦层面；各州/城市可能不同） | https://www.bundesregierung.de/ | 2026-12-14 | 2027-06-30 |
| life.termin | 预约文化 | DE（联邦层面；各州/城市可能不同） | https://www.make-it-in-germany.com/ | 2026-12-14 | 2027-06-30 |
| life.apotheke | 药店与处方 | DE（联邦层面；各州/城市可能不同） | https://www.bundesgesundheitsministerium.de/ | 2026-12-14 | 2027-06-30 |
| life.wohnen | 租房与押金 | DE（联邦层面；各州/城市可能不同） | https://www.bmwsb.bundesregierung.de/ | 2026-12-14 | 2027-06-30 |
| life.arbeit | 工作与合同 | DE（联邦层面；各州/城市可能不同） | https://www.arbeitsagentur.de/ | 2026-12-14 | 2027-06-30 |
| life.brief | 官方信件与期限 | DE（联邦层面；各州/城市可能不同） | https://www.bundesregierung.de/ | 2026-12-14 | 2027-06-30 |
| life.nachbar | 邻里与安静时间 | DE（联邦层面；各州/城市可能不同） | https://www.bmwsb.bundesregierung.de/ | 2026-12-14 | 2027-06-30 |
| life.feste | 节日与地区差异 | DE（联邦层面；各州/城市可能不同） | https://www.deutschland.de/ | 2026-12-14 | 2027-06-30 |
| life.rundfunk | 广播电视费（Rundfunkbeitrag） | DE（联邦层面；各州/城市可能不同） | https://www.rundfunkbeitrag.de/ | 2026-12-14 | 2027-06-30 |
| life.trinkgeld | 小费与结账 | DE（联邦层面；各州/城市可能不同） | https://www.deutschland.de/ | 2026-12-14 | 2027-06-30 |
| life.kurs | 德语课程与融入课程 | DE（联邦层面；各州/城市可能不同） | https://www.bamf.de/ | 2026-12-14 | 2027-06-30 |
| life.bank | 银行开户与转账 | DE（联邦层面；各州/城市可能不同） | https://www.bundesfinanzministerium.de/ | 2026-12-14 | 2027-06-30 |
| life.mobilfunk | 手机卡与网络 | DE（联邦层面；各州/城市可能不同） | https://www.bundesnetzagentur.de/ | 2026-12-14 | 2027-06-30 |
| life.bereitschaft | 下班后看病：116117 | DE（联邦层面；各州/城市可能不同） | https://www.116117.de/ | 2026-12-14 | 2027-06-30 |
| life.fahrrad | 自行车与出行规则 | DE（联邦层面；各州/城市可能不同） | https://bmdv.bund.de/ | 2026-12-14 | 2027-06-30 |
| life.steuer | 工资单、税号与税卡 | DE（联邦层面；各州/城市可能不同） | https://www.bundesfinanzministerium.de/ | 2026-12-14 | 2027-06-30 |
| life.schule | 幼儿园与学校 | DE（联邦层面；各州/城市可能不同） | https://www.kmk.org/ | 2026-12-14 | 2027-06-30 |
| life.kindergeld | 儿童金（Kindergeld） | DE（联邦层面；各州/城市可能不同） | https://www.arbeitsagentur.de/ | 2026-12-14 | 2027-06-30 |
| life.buergergeld | 求职者基本保障（Bürgergeld） | DE（联邦层面；各州/城市可能不同） | https://www.arbeitsagentur.de/ | 2026-12-14 | 2027-06-30 |
| life.fuehrerschein | 外国驾照与德国驾照 | DE（联邦层面；各州/城市可能不同） | https://www.bmdv.bund.de/ | 2026-12-14 | 2027-06-30 |
| life.arbeitsvertrag | 劳动合同、试用期与解约 | DE（联邦层面；各州/城市可能不同） | https://www.bmwsb.bundesregierung.de/ | 2026-12-15 | 2027-06-30 |
| life.weiterbildung | 职业进修与转岗培训 | DE（联邦层面；各州/城市可能不同） | https://www.arbeitsagentur.de/ | 2026-12-15 | 2027-06-30 |
| life.wohnungsuebergabe | 退租与房屋交接 | DE（联邦层面；各州/城市可能不同） | https://www.bmwsb.bundesregierung.de/ | 2026-12-15 | 2027-06-30 |

## 9. 考试中心（4 套 / 80 道客观题）

| ID | 标题 | 时长 | 阅读 | 听力 | 写作 | 口语 |
|---|---|---|---|---|---|---|
| exam.a1.a | A1 模拟卷 A | 60 分钟 | 10 | 10 | 2（自评） | 3（自评） |
| exam.a1.b | A1 模拟卷 B | 60 分钟 | 10 | 10 | 2（自评） | 3（自评） |
| exam.a1.c | A1 模拟卷 C | 60 分钟 | 10 | 10 | 2（自评） | 3（自评） |
| exam.b1.a | B1 模拟卷 A | 80 分钟 | 10 | 10 | 2（自评） | 3（自评） |

- 写作与口语不提供虚假的“自动评分”，采用明确量规自评 + 参考范文，并在结果页透明说明限制。
- 所有模拟题均为原创，不含任何官方样题；成绩不代表官方考试结果。

## 10. 题型目录与能力方向

| 题型 | 代码 | 目标 | 说明 |
|---|---|---|---|
| 看词选义 | choice | 识别 | 干扰项来自同词性/同主题词 |
| 看词选图 / 看图选词 | picture | 识别 | 图片四选一；有清晰图义（原创 SVG 或具体 emoji）的词条才出图片题 |
| 课末车轮战 | exercise(roundup) | 巩固 | 自评“不认识 / 有点模糊”的词在课末换题型再考一次；首答正确记为“斩词”，答错仍留在待巩固 |
| 听音选词 | listen | 听辨 | 内置离线语音（优先）或系统 TTS，可慢速重播；以德语词形为选项 |
| 主动拼写 | spell | 主动回忆 | 支持 ä ö ü ß 输入栏、首字母提示、看答案 |
| 冠词选择 | article | 语法性别 | der/die/das |
| 语境完形 | choice(cloze) | 迁移 | 从词条例句中挖空 |
| 句子排序 | order | 语序 | 词块点击，允许多种合法词序容错（去尾部标点） |
| 翻译输入 | translate | 主动表达 | 支持多个可接受答案与尾部标点容错 |
| 配对 | match | 搭配 | 左右配对（引擎已实现，当前内容含较少） |
| 口语自评 | speak | 说 | 示范 + 自查；不录音、不做虚假发音评分（发音教室提供可选的本机录音回放用于自我对比） |
| NPC 分支对话 | dialogue | 实用交流 | 多分支、错误有解释并可重试 |

能力方向独立记录：`recognition / listening / production / article / context`。同一词义的不同方向是不同复习卡，不互相冒充成功。

## 11. 词汇主题分布

| 主题 | 词条数 |
|---|---|
| kommunikation | 100 |
| wohnen | 92 |
| essen | 81 |
| zeit | 78 |
| allgemein | 78 |
| einkaufen | 75 |
| verkehr | 65 |
| gesundheit | 63 |
| beruf | 56 |
| natur | 40 |
| buero | 39 |
| kleidung | 34 |
| lernen | 32 |
| alltag | 32 |
| stadt | 30 |
| gefuehle | 29 |
| technik | 26 |
| freizeit | 25 |
| koerper | 21 |
| zahlen | 21 |
| reise | 21 |
| arbeit | 17 |
| familie | 16 |
| person | 12 |
| kultur | 12 |
| tier | 10 |
| finanzen | 10 |
| umwelt | 10 |
| bildung | 9 |
| behoerde | 7 |
| farben | 6 |
| gesellschaft | 6 |
| land | 5 |
| biografie | 5 |
| medien | 5 |
| konsum | 5 |
| diskussion | 5 |
| sprache | 4 |

## 12. 已知差距与后续内容计划

1. 词汇量 1182 / 目标 1000–1500；例句 1182 / 目标约 5000。后续按主题批量补充并通过自动校验与来源核对。
2. 语法条目 47 / 目标 60–80（另配套 96 道随堂小测）；A2 已开放 2 个单元（20 课）、B1 已开放 2 个单元（20 课）并配套练习，其余 A2 / B1 单元与更高等级仍需继续扩展。
3. 情景对话 22 段 / 目标 50 段；漫画 6 篇。
4. 德国生活指南 29 个主题 / 目标 100 条；法规类信息需在复查日期前核对官方来源。
5. 模拟卷 4 套（3 套 A1 + 1 套 B1）/ 目标 A1 5 套，B1 及更高等级模拟卷继续扩展。
6. 口语与发音教室不做自动发音评分；发音教室提供可选的本机录音回放（按需申请麦克风权限，拒绝仍可完整使用；录音不导出、不进入备份），真人录音与自动评估仍待后续版本。
7. 内容以**来源可追溯 + 自动校验**为准（不依赖人工逐条审校）：语言内容由本项目原创编写并通过结构、答案与引用完整性校验，生活指南逐条附官方来源、核查日期与复查日期；后续内容增量随版本发布并记录在更新记录中。
