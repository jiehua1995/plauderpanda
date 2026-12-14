# TECHNICAL · 技术架构、构建与内部说明

> 这是内部技术与验收文档。面向用户的产品介绍见根目录 [README](../README.md)（English）与 [README.zh-CN](../README.zh-CN.md)（简体中文）。

**熊猫话匣子 · Plauderpanda** — **Deutsch lernen. Deutschland erleben.** 学会德语，走进德国。

面向中文母语成年人的沉浸式、游戏化德语学习 App：从字母、发音和第一批词开始，按 CEFR 框架走向 A1–C2，兼顾考试、系统语言能力与在德国独立生活。

- 应用包名：`org.pocketuniverse.plauderpanda`
- 版本：`1.3.0`（versionCode 13，内容版本 1.7.0）
- 最低系统：Android 8.0（API 26）；targetSdk 35；compileSdk 35
- 安装包：[`Plauderpanda.apk`](#交付文件)（release 构建，v2 签名校验通过）
- 完全离线：**不申请 INTERNET 权限**，无账号、无广告、无统计 SDK、无付费

---

## 1. 这个版本真正能做什么

| 模块 | 已实现且可交互 | 说明 |
|---|---|---|
| 引导 | ✅ | 中文引导、水平选择/6 题跳级小测、每日时长（5/10/20/30 分钟）、发音检查；无需注册 |
| 课程 | ✅ **L0 20 课 + A1 10 单元 100 课 + A2 2 个单元 20 课 + B1 2 个单元 20 课，全部可学** | 每课含目标、要点讲解（含表格）、百词斩式词卡（900 个有图义词先「看词选图」、其余 4 选 1 猜词义 → 情景用法例句高亮 + 发音 + 动词变位 + 常见搭配/反义易混/词族联想 → 不认识/有点模糊/记住了自评，模糊或不认识立即语境完形加练，并在课末插入换题型的“车轮战”）、自动生成练习（看图选词/看词选图/认词/听音/拼写/冠词/完形）、手写语法与应用练习、综合任务；结算显示“课末斩词 X / Y”与待巩固词；进度可中断恢复；A2 目录含「职场与求职进阶」「城市生活与绿色日常」，B1 目录含「表达经历：工作、旅行与解决问题」「表达观点：社会、媒体与环境」，按单元顺序解锁 |
| 复习 | ✅ 真正的 FSRS-5 | `js/fsrs.js` 逐行移植 `py-fsrs 5.1.0`，默认 19 参数、固定算法版本；与官方实现 50 步测试向量逐步一致；Again/Hard/Good/Easy + 预计间隔 + 自动建议可修正 |
| 错题本 | ✅ 自动收集 + 薄弱点专项 + 换题重练 | 课程/词库/复习中答错的词汇题自动进入 `#/mistakes`；按 5 个技能方向统计薄弱点并一键专项重练；重练优先换例句语境或换技能方向，不原题重复；首答正确移入“已攻克”，当日首次完成给 10 XP / 5 金币（防刷） |
| 学习统计 | ✅ 12 周热力图 + 到期预测 + 技能方向 | 页面 `#/stats`（“我的”页入口）：12 周 × 7 天学习热力图（按每日时长分档）、未来 7 天 FSRS 到期预测柱状图（含逾期计入今天）、5 个技能方向的卡片数/已掌握/复习正确率、错题与薄弱点概览、连续天数与累计时长/作答/正确率；全部来自本机记录，不上传 |
| 更新提示与更新记录 | ✅ 升级自动提示 + 版本历史 | 安装新版本后首次进入主页自动弹出本次更新摘要（点“知道了”后记录 `profile.lastSeenRelease`，同一版本不再重复；全新安装完成引导不打扰）；页面 `#/updates` 列出 1.0.3–1.3.0 更新记录，可手动查看本次更新，或在系统浏览器打开 GitHub 发布页（原生 `openUrl`，仅 https，应用本身仍无 INTERNET） |
| 内容来源与校验 | ✅ 来源可追溯 + 自动校验 | 页面 `#/review-status`（“我的”/设置/关于入口）：课程、词汇、主题词库、语法、对话、生活指南、模拟卷、漫画、发音组 9 类共 **1468 条内容全部为「已自动校验」**，按类型展示来源与校验依据（原创编写 / 德国官方公开门户 / 公开考试结构参考）与数据来源原则；不再依赖人工逐条审校，语法/生活指南可按状态筛选 |
| 学习周报与考试计划 | ✅ `#/stats` | 最近 7 天“本周学习周报”（活跃天数、时长、作答、首答正确率、新学卡片、XP 与上周时长对比）；“考试日期计划”可保存 `profile.examDate`，显示倒计时、当前到期数与每日建议（仅存本机） |
| 口语对比与复习筛选 | ✅ | 发音教室新增“对比听：示范 → 我的录音”连续对比与长短音/重音/语调自查提示；复习页新增按主题与词性筛选到期卡片，可与技能方向叠加并一键重置；反馈区增加 `aria-live="polite"`，补充平板/横屏响应式布局 |
| 内置离线语音 | ✅ meSpeak / eSpeak 德语语音（GPLv3） | 随 APK 打包 `vendor/mespeak/`（约 1.6 MB）；`PP.audio.speak` 优先使用内置语音，加载中先排队，仅加载失败才回退系统 TTS；不依赖手机是否预装德语语音包，飞行模式可朗读；引导/设置/工具/关于/来源页如实显示当前引擎；许可见 [LICENSES/MESPEAK-ESPEAK.md](LICENSES/MESPEAK-ESPEAK.md) |
| 触感反馈 | ✅ 原生马达 + 勿扰自动关闭 | 原生桥 `haptic(kind)`（success / warn / page / light / tap）用 `VibrationEffect` 波形区分节奏；`isDndOrSilent()` 综合 `currentInterruptionFilter`、`zen_mode` 与 `ringerMode` 判断勿扰/静音；全局 `pointerdown` 委托覆盖按钮/选项/导航/列表/芯片，路由翻页与答对/答错也有触感；设置中可关闭 |
| 液态交互与流体云 | ✅ 应用内实现 | 按钮 `.btn::before/::after` 高光与扫光、按压圆角形变、`ui.ripple` 涟漪裁切层；顶部 `#fluid-cloud` 毛玻璃胶囊按页面显示课程进度/待复习/已完成课数/连续天数与金币，点击展开详情；如实说明 ColorOS 系统级流体云需 OPPO 厂商 SDK，第三方应用无法直接绘制系统岛 |
| 精听练习 | ✅ `#/listen` | 盲听例句 → 4 选 1 语境填空 → 答后显示原文、中文与再听；优先选择到期词条，工具页与主页快捷入口可进入 |
| 每日挑战 | ✅ `#/lesson/CUSTOM.daily` | 按日期稳定抽取 5 个词、5 种技能方向混合的 5 道题；主页“今日安排”入口；首次完成 +15 XP / 8 金币（每日一次，防刷） |
| 发音教室 | ✅ 6 个发音主题 / 28 组最小对立词 / 5 句跟读 | 页面 `#/pron`：长短元音、圆唇元音 ü/ö、ich/ach、双元音、词尾清化、重音与句调；6 张原创嘴形/舌位 SVG；A/B 听辨即时反馈、正常/0.65 倍速慢读；示范发音优先使用内置离线语音；Android 内可选本地录音回放（按需申请 `RECORD_AUDIO`，拒绝仍可学；最长 30 秒，仅存应用私有目录，不上传、不导出、不进入备份，可一键删除） |
| 词汇专项 | ✅ **12 个主题词库 / 271 个拓展新词** | 独立背词模式（`#/vocab`）：时间季节、城市公共服务、购物消费、饮食餐桌、居家家务、身体健康、旅行交通、工作学习、情绪性格、自然动物、衣物外观、数字设备；每日新词上限 5/10/15/20（默认 10），已学词优先复习不占新词额度；词典星标可组成“我的收藏词单”学习 |
| 词汇总览 | ✅ 1182 个词义 / 1182 条例句 / 900 个有图义 | 全部词义均有例句与中文翻译，均可高亮目标词形并生成语境完形题；900 个词有明确图义（124 个原创 SVG 插画或 emoji）可出看图选词 / 看词选图；235 个高频词带常见搭配（535 条）/反义易混（60 个）/词族联想（250 个）；动词展示现在时与完成时；按方向独立掌握（认词/听力/拼写/冠词/语境） |
| 题型 | ✅ 11 类 + 课末车轮战 | 看图选词、看词选图、看词选义、听音选词、主动拼写（含 ä ö ü ß 输入栏、提示首字母、看答案）、冠词、完形、句子排序、翻译输入、配对（引擎）、口语自评；课末车轮战把自评不熟的词换题型再考一次，首答正确记为“斩词” |
| 词典 | ✅ | 离线搜索德语/中文/例句，等级、主题、收藏筛选；词卡可听发音、跳转课程 |
| 语法工坊 | ✅ 47 个条目 + 32 个语法点 96 题随堂小测 | 中文讲解 + 德语句型/变位表/提示 + 对应课程链接；A1 核心语法、A2/B1 预习条目，以及 1.3.0 新增的 10 个 B1 语法点（关系从句、过去时叙事、被动语态、连接副词、虚拟式 II、间接问句、形容词变格、动词介词搭配、时间从句、带 zu 不定式）；每个语法点可展开 3 题随堂小测（即时反馈与解析，最佳成绩保存在本机）；支持按校验状态筛选 |
| 考试中心 | ✅ 4 套原创模拟卷（A1 3 套 + B1 1 套） | 阅读 10 题、听力 10 题自动评分并逐题解析；写作 2 任务、口语 3 任务提供量规自评 + 参考范文；计时、历史记录；明确标注非官方；写作输入实时给出规则提示（非自动评分） |
| 写作规则辅助 | ✅ 可解释规则提示（非自动评分）+ 草稿自动保存 | 考试中心写作题输入时检查词数不足、多空格、标点前空格、句末缺标点、名词首字母大写、冠词与名词性/格不匹配、书信称呼与结尾缺失，并逐条给出提示；不判分、不给分，明确提示仍需对照量规自评；写作草稿实时保存到本机 `state.drafts[examId][key]`，重新打开自动恢复并提示“已载入上次草稿” |
| 德国生活指南 | ✅ 29 个主题 | 登记、医保、紧急电话、押瓶、垃圾分类、交通票、周日营业、预约、药店、租房、工作、官方信件、邻里、节日、广播费、小费、语言课程、银行开户、手机卡与网络、116117 值班医疗、自行车规则、工资单与税号、幼儿园与学校、儿童金、求职者基本保障、外国驾照与德国驾照，以及 B1 补充的劳动合同/试用期与解约、职业进修与转岗培训、退租与房屋交接；每条含适用范围、来源 URL、核查日期、复查日期与免责声明；支持按校验状态筛选 |
| 应急德语 | ✅ 41 句 | 无需解锁，按场景分组，可听发音 |
| 城市地图 | ✅ 9 个区域 | 原创“竹林城”插画 + 可点击标记 + 无障碍列表；未达前置锁定并写明条件；“大学与公共论坛”在完成 A2-U02 后解锁并显示 B1 课程 |
| 熊猫漫画 | ✅ 6 篇 18 格 | 分格切换、角色 SVG、逐句可听、点了才显示下一格 |
| 情景对话 / NPC | ✅ 22 段 156 节点，4 个 NPC 任务 | 布鲁诺（发音小测）、吉塞拉（垃圾分类课）、费利克斯（咖啡馆）、莫莫（听力游戏）；含服装退换、电话预约医生、邮局寄包裹、银行开户、旅馆入住、看房与租房；答错有解释、可修正，完成发唯一奖励 |
| 养成 | ✅ | XP/等级、金币、公寓家具摆放与衣橱、纪念品、17 个可验证成就；金币仅本机虚拟奖励，不影响学习权限 |
| 设置 | ✅ | 主题（跟随系统/浅色/深色）、字号 90–140%、减少动效、声音/触感、语速、每日目标、每日新词上限（5/10/15/20）、目标记忆率（85/90/95%）、中文解释开关、备份导出/导入、清空、许可与隐私 |
| 数据 | ✅ | 本地原子写入（原生层临时文件 + `.bak` 备份）、Web 端 localStorage 回退；JSON 备份含 schema/内容版本/算法版本；导入前校验并确认；拒绝更高 schema |
| 无障碍 | ✅ 基础覆盖 | 返回键（关闭弹层 → 页面返回/退出确认）、48dp 触控、读屏标签、非颜色唯一编码、减少动效、系统字体缩放、地图列表替代、`:focus-visible` 焦点环 |
| 视觉 | ✅ 极简柔和拟态（soft UI）+ 液态交互 | 纸感渐变表面 + 发丝描边 + 顶部内高光 + 多层柔和投影；悬浮毛玻璃底部导航、吸顶毛玻璃顶栏、触感渐变按钮、键帽式选项、凹槽输入框/开关/滑块、熊猫柔光光环；1.2.0 新增按钮液态高光/扫光/涟漪/按压形变与应用内流体云胶囊；深色主题同步调校并联动 Android 状态栏/导航栏；详见 [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) |

### 本版本明确未包含 / 限制（不虚报）
- **A2 已开放 2 个单元（「职场与求职进阶」「城市生活与绿色日常」，共 20 课），B1 已开放 2 个单元（「表达经历：工作、旅行与解决问题」「表达观点：社会、媒体与环境」，共 20 课）**，其余 A2/B1 单元与 B2–C2 只有框架与入口占位，没有空课程冒充完成；竹林城“大学与公共论坛”区域在完成 A2-U02 后解锁并对应 B1 课程。
- 内容覆盖率未达全部计划值：词汇 1182/1000–1500、例句 1182/约 5000、语法 47/60–80、情景对话 22/50、生活指南 29/100、模拟卷 4/5。详见 [CURRICULUM.md](CURRICULUM.md)。
- **发音优先由随 APK 内置的 meSpeak / eSpeak 合成语音提供**（GPLv3，约 1.6 MB，不联网），不是真人录音或专业语音评估；内置语音加载失败时才回退系统 TTS，并如实显示当前引擎。
- **ColorOS 系统级流体云需要 OPPO 厂商 SDK / 系统合作**，第三方应用无法直接绘制系统级流体云；本版实现的是应用内同风格流体云胶囊与液态按钮反馈（不虚报为系统级流体云）。
- **不做自动口语评分**：发音教室的录音回放只给自己对比参考，不等同于真人纠音；麦克风权限仅在发音教室按需申请，拒绝后仍可听示范与做听辨，录音不导出、不包含在备份文件里。
- 写作与口语评分为自评量规，不是自动评分；写作规则提示只检查词数、格式、名词大写、冠词与书信结构等可解释规则，**不是自动评分，也不能替代教师批改**。
- 看图题的图义来自本项目原创 SVG 词义插画（124 个）与 emoji（其余），不是第三方照片；900 个有明确图义的词（以名词为主）可出图片题，短语、数词、虚词与默认占位图动词改用文字猜词，不强行配图。
- 世界地图区域为轻量二维插画，不是开放世界；对话为脚本化分支，不接入运行时大模型。
- **内容以来源可追溯 + 自动校验为准，不依赖人工逐条审校**：语言学习内容为原创编写并通过结构、答案与引用完整性自动校验，生活指南逐条附官方来源与核查日期；应用内“内容来源与校验”页如实显示当前 1468 条均为已自动校验，不以自动校验冒充官方审校或官方试题。
- **应用保持纯离线，不自动联网检查更新**：新版本通过安装新 APK 更新，安装后首次打开显示更新提示；更新记录页的 GitHub 发布页（[github.com/jiehua1995/plauderpanda/releases](https://github.com/jiehua1995/plauderpanda/releases)）由系统浏览器打开。
- APK 使用项目内的开发/发布测试签名（见 §5），不是生产发布密钥。

---

## 2. 技术架构

```
┌──────────────────────────── Android APK ────────────────────────────┐
│ MainActivity.kt (Kotlin, 无 AndroidX 依赖)                           │
│  • WebView 仅加载 file:///android_asset/web/（外部导航一律拦截）      │
│  • JavaScript Bridge: PlauderpandaNative                             │
│      TTS: speak / stopSpeak / ttsStatus                              │
│      存储: saveState(原子写+备份) / loadState(JSON 校验+回退 .bak)      │
│      备份: exportBackup / importBackup (SAF 文件选择器, 24MB 上限)     │
│      录音: micStatus / requestMic / startRecording / stopRecording /  │
│            playRecording / stopPlayback / deleteRecording / recordingInfo
│      触感: haptic(kind)（success/warn/page/light/tap，勿扰自动静默）/ vibrate
│      其他: appInfo / log / setSystemBars(深浅主题系统栏同步) / openUrl  │
│  • 返回键: 先问网页(弹层/对话) → WebView 历史 → 双击退出               │
│  • Manifest: VIBRATE + 按需 RECORD_AUDIO；声明 TTS_SERVICE queries；无 INTERNET
├──────────────────────── assets/web（离线单页应用）───────────────────┤
│ index.html + css/app.css（含液态按钮、涟漪层、流体云样式）              │
│ js/: registry, util, fsrs(FSRS-5), state, audio(内置语音优先+触感), ui, │
│      scheduler, analytics, review-status, writing, updates, engine,  │
│      exercise-ui, pages/{core,learn,review,map,tools,game,vocab,     │
│      mistakes,pron,stats,review-status,updates,listen}, app          │
│ css/app.css: 极简柔和拟态设计系统（全部设计令牌集中管理，无 color-mix）  │
│ content/: content-lib + courses-l0 + courses-a1-1..5 + courses-a2-1..2│
│           + courses-b1-1..2 + vocab-decks + vocab-a1-ext + pron-lab   │
│           + dialogues(+b1) + comics + grammar(+drills,+b1) + life(+b1)│
│           + exams(+b1) + world + enrich + review-status + releases    │
│ vendor/mespeak/: mespeak.js + mespeak-core.js + voice-de.js（离线语音）  │
│ art/: 角色/NPC/地图/房间/家具/徽章/124 个词义插画/pron 嘴形图（全部 SVG） │
└──────────────────────────────────────────────────────────────────────┘
```

设计取舍：
- **为什么是 Kotlin 外壳 + 离线 Web 引擎**：在无 Android Studio/Compose 工具链的受限环境里，WebView 方案能以最小依赖产出稳定的离线 UI 与丰富插画交互；所有教学逻辑用可测试的纯 JS 模块实现，Node 下即可做单元与端到端测试。原生层只承担安全边界、持久化、TTS / 触感与系统文件选择器。
- **WebView 安全**：`allowFileAccess=false`（assets 仍可加载）、`allowContentAccess=false`、禁止 file URL 跨源访问、`shouldOverrideUrlLoading` 只放行 `file:///android_asset/web/`；不暴露任何网络能力（没有 INTERNET 权限）。
- **内容与引擎分离**：教材全部在 `content/*.js`，通过 `window.PP_CONTENT` 注册；构建脚本校验后原样复制到 `assets/web/content/`。新增内容不需要改引擎。
- **状态模型**（`js/state.js`）：`schema` 1；`profile / progress / cards / logs / stats / game / exams / drafts / favorites / mistakes`；`profile.dailyNewWords` 控制每日新词上限，`stats.days[day].newWordIds` 记录当日已引入新词；`mistakes` 以 `词义::技能方向` 记录错题次数与已攻克状态；`drafts[examId][key]` 保存考试写作草稿（仅存本机）；复习卡键为 `senseId::skill_direction`（同一词的不同词义与技能方向独立）；每条日志记录 `prev/next` 状态、评分、耗时、来源与算法版本。
- **词汇专项**（`js/pages/vocab.js` + `js/engine.js`）：`PP_CONTENT.decks` 定义 12 个主题词库；`engine.startDeck` 按剩余新词额度截断新词并优先复习本组已学词，复用同一课程步骤生成/FSRS 卡片/奖励引擎；`CUSTOM.favorites` 由收藏词实时生成词单。
- **发音教室**（`js/pages/pron.js` + `content/pron-lab.js`）：`PP_CONTENT.pron` 定义 6 个发音组（28 组最小对立词与 5 句跟读）；嘴形/舌位图为原创 SVG；录音由原生 `AudioRecord` 采集为 16kHz PCM16 WAV（`pron_take.wav`），`MediaPlayer` 回放，最长 30 秒；录音只留在应用私有目录，不参与备份。
- **学习统计**（`js/analytics.js` + `js/pages/stats.js`）：`PP.analytics` 提供纯函数（12 周热力图、连续学习有效性、7 天到期预测、技能方向统计与总览），页面叠加样式渲染；不新增状态 schema，不改变备份结构。
- **内容来源与校验**（`content/review-status.js` + `js/review-status.js` + `js/pages/review-status.js`）：`PP_CONTENT.review` 记录每个条目的来源校验状态（缺省 `auto` 已自动校验，可登记 `reviewed`/`retired`）；`PP.review` 提供 `statusOf / sourceOf / badge / summary / filter`，页面与各入口徽标统一读取；构建脚本校验登记键、状态合法性与 `reviewed` 必须带复核人/日期；不改变学习状态 schema。
- **更新提示与更新记录**（`content/releases.js` + `js/updates.js` + `js/pages/updates.js`）：`PP_CONTENT.releases` 维护版本更新摘要；`PP.updates` 负责版本比较、待提示检查、已读记录与外部链接；`profile.lastSeenRelease` 记录已读版本；除原生 `openUrl` 外不新增网络能力。
- **写作规则辅助**（`js/writing.js`）：`PP.writing.check` 基于词典名词/冠词信息与文本规则给出可解释提示，不评分、不保存、不联网。
- **课末车轮战**（`js/engine.js`）：`assessWord` 对自评“不认识 / 有点模糊”的词除立即插入语境完形加练外，还会用 `roundupDirFor` 选一个非 context 题型（看图/听音/拼写/冠词/认词）插入到 `done` 之前，标记 `roundupFor`；`submit` 记录首答正确 `firstCorrect`；`finishLesson` 返回 `clearedWords / clearedWordIds / remainingWords / remainingWordIds`，结算页显示“课末斩词 X / Y”。
- **词卡搭配与联想**（`content/enrich.js` + `C.enrich`）：`C.normPairs` 把 `de|zh` 字符串或对象统一为 `{de, zh}`；`C.enrich` 为既有词条补充 `collocations / opposite / family`（也支持绑定 `art`）；词卡揭示阶段展示，语境完形题 `explain` 追加首条常见搭配；`build-content` 校验字段非空与词条存在；`content/life.js` 等原有来源与许可字段不变。
- **内置离线语音**（`vendor/mespeak/` + `js/audio.js`）：meSpeak-front 2.0.7 / meSpeak-core 2.0.6 + eSpeak 德语语音（`voice-de.js` 内联 `window.PP_VOICE_DE`）；对 meSpeak 的两处小补丁见 [LICENSES/MESPEAK-ESPEAK.md](LICENSES/MESPEAK-ESPEAK.md)。`PP.audio.ensureBundled()` 依次加载 `voice-de.js` 与 `mespeak.js` 并调 `meSpeak.loadVoice(window.PP_VOICE_DE)`；`status` 增加 `bundled / bundledReady / bundledLoading / bundledError`；`speak` 优先内置语音，未就绪先排队，仅加载失败回退系统 TTS；引导/设置/工具/关于/来源页展示实际引擎。
- **触感反馈**（`MainActivity.kt` + `js/audio.js` + `js/ui.js` + `js/app.js`）：原生 `haptic(kind)` 使用 `VibrationEffect.createWaveform`（success/warn 双脉冲，page/light/tap 单脉冲）；`isDndOrSilent()` 检查 `currentInterruptionFilter`、`Settings.Global.zen_mode` 与 `ringerMode`；前端 `PP.audio.haptic` 受 `profile.haptics` 控制，全局 `pointerdown` 委托触发轻触与涟漪，路由切换触发翻页触感，`A.success / A.fail` 自带触感。
- **液态按钮与流体云**（`css/app.css` + `js/ui.js` + `js/app.js`）：按钮高光/扫光/按压圆角形变；`ui.ripple` 使用独立 `.ripple-layer` 裁切层（避免给 flex 芯片加 `overflow:hidden` 导致收缩）；`updateFluidCloud(route, page, st)` 按页面更新 `#fluid-cloud` 文本并维护 `body.fluid-show` 顶部留白；点击/键盘可切换 `.expanded`；`data-reduce-motion` 时跳过涟漪。ColorOS 系统级流体云无法由第三方直接绘制，本版为应用内同风格实现。
- **语法随堂小测**（`content/grammar-drills.js` + `js/pages/tools.js`）：`C.grammarDrills[gid]` 为 22 个语法点各 3 题；`renderGrammarDrill` 负责答题、反馈与最佳成绩持久化（`flags.grammarDrills[gid]`）；`build-content` 校验引用、题量、答案在选项中及解析存在。
- **精听练习**（`js/pages/listen.js`）：`#/listen` 从到期词优先选词，用 `engine.makeCardExercise(w,'context',...)` 生成语境填空题，盲听例句 → 4 选 1 → 答后展示原文、中文与再听。
- **每日挑战**（`js/engine.js` + `js/pages/core.js`）：`E.dailyLesson()` 按 `U.dayKey()` 种子稳定选 5 词、5 种方向（`CUSTOM.daily`）；`finishLesson` 对每日首次完成发放 15 XP / 8 金币（`rewards['daily:'+dayKey]` 防刷）。
- **写作草稿**（`js/pages/tools.js` + `js/state.js`）：考试 `renderExamRun` 从 `PP.state.get().drafts[id]` 载入草稿，输入时即时保存并显示“草稿已自动保存（仅存本机）/已载入上次草稿”。
- **B1 内容与解锁**（`content/courses-b1-1.js`、`courses-b1-2.js`、`grammar-b1.js`、`dialogues-b1.js`、`life-b1.js`、`exams-b1.js`）：B1-U01 表达经历、B1-U02 表达观点，各 10 课 50 词；单元按 `C.units` 顺序解锁（完成 A2-U02 后 B1-U01，再 B1-U02）；“大学与公共论坛”区域 `requires A2-U02`；新增成就 `ach.b1`。
- **学习周报与考试计划**（`js/analytics.js`、`js/pages/stats.js`）：`PP.analytics.weeklyReport(st, now)` 汇总最近 7 天与上周时长；统计页渲染周报与考试计划卡片，`profile.examDate` 保存目标日期（可空），旧备份由 `deepMergeDefaults` 自动补齐。
- **口语对比与复习筛选**（`js/pages/pron.js`、`js/pages/review.js`）：发音教室“对比听”先播内置语音示范、延时后调用原生回放；复习页 `filterDir / filterTopic / filterPos` 共同过滤 `scheduler.dailyQueue()`，显示主题/词性筛选芯片和重置按钮。
- **响应式与可达性**（`css/app.css`）：≥700px/≥1050px 宽容器与多列磁贴、横屏矮屏紧凑顶部；答题反馈区增加 `aria-live="polite"`。
- **FSRS**：`js/fsrs.js`；默认 `desiredRetention=0.9`，学习步骤 1/10 分钟，重学步骤 10 分钟，`enableFuzzing=false`（确定性）；卡片与日志写入 `fsrs-5.1.0-js` / `py-fsrs-5.1.0`。

### 目录结构
```
Plauderpanda/
├─ app/                          Android 工程（Kotlin 外壳 + assets/web 离线应用）
├─ assets/                       README 图标与界面截图（不进 APK）
├─ content/                      教材源文件（课程/词库/对话/语法/指南/考试/世界）
├─ art/                          原创 SVG 源资产（words/ items/ badge/ + 角色/地图/房间）
├─ tools/                        内容校验与构建、美术生成、FSRS 向量、单元/E2E 测试、文档生成
│   ├─ build-content.mjs         校验并复制内容与美术到 web assets
│   ├─ gen-characters.mjs        角色/地图/房间/物品/徽章生成
│   ├─ gen-words.mjs             124 个词义插画生成
│   ├─ gen-pron.mjs              6 张发音嘴形/舌位示意图生成
│   ├─ gen-icon.mjs              生成 README 用 assets/icon.png
│   ├─ test-unit.mjs             68 项单元测试
│   ├─ test-fsrs.mjs             对照官方 py-fsrs 5.1.0 的 50 步向量
│   ├─ e2e.mjs                   Edge headless 端到端测试（129 项断言 + 截图）
│   ├─ apk-e2e.mjs               Android 模拟器真实 WebView 端到端（39 项断言 + 截图）
│   ├─ gen-fsrs-vectors.py       用官方库生成测试向量
│   └─ gen-docs.mjs              生成 docs/CURRICULUM.md 与 docs/provenance.json
├─ keystore/                     本项目测试签名（非生产密钥；密码仅用于可复现构建；不进仓库）
├─ docs/                         文档索引、技术文档、测试报告、设计系统、课程大纲、路线图、归属与许可、资源统计
│   └─ LICENSES/                 py-fsrs MIT 全文、meSpeak/eSpeak GPL 说明、原创内容许可
├─ .toolchain/                   本地化工具链（JDK17、Android SDK、Gradle、gh CLI、venv 等，不进仓库）
└─ README.md / README.zh-CN.md / CHANGELOG.md / docs/*
```

---

## 3. 从源码构建

工具链已本地化在 `.toolchain/`（JDK 17.0.21.1+2、Android SDK Platform 35 / Build-Tools 35.0.0、Gradle 8.9）。所有下载与缓存均在项目目录内。

```powershell
$env:JAVA_HOME   = "C:\GitHub\Plauderpanda\.toolchain\jdk-17.0.21.1+2"
$env:ANDROID_HOME= "C:\GitHub\Plauderpanda\.toolchain\android-sdk"
$env:GRADLE_USER_HOME = "C:\GitHub\Plauderpanda\.gradle-home"

# 1) 校验并打包内容与美术到 app/src/main/assets/web
node tools/build-content.mjs

# 2) 运行测试
node tools/test-unit.mjs            # 单元测试
node tools/test-fsrs.mjs            # FSRS 对齐
node tools/e2e.mjs                  # 需先运行 node tools/dev-server.mjs

# 3) 构建 Release APK（使用 keystore/plauderpanda-dev.jks 测试签名）
.\.toolchain\gradle-8.9\bin\gradle.bat :app:assembleRelease --no-daemon

# 4) 校验签名与清单
.\.toolchain\android-sdk\build-tools\35.0.0\apksigner.bat verify --verbose --print-certs app\build\outputs\apk\release\app-release.apk
```

- `local.properties` 指向 `.toolchain/android-sdk`。
- `gradlew` / `gradlew.bat` 与 `gradle/wrapper/` 已由 Gradle 生成，可配合本地 Gradle 发行版使用。
- 无网络环境：Gradle 依赖已缓存在 `.gradle-home`，可直接离线重建。

### 重新生成资产
```powershell
node tools/gen-characters.mjs    # 角色/头像/地图/房间/物品/徽章
node tools/gen-words.mjs         # 词义插画
node tools/gen-pron.mjs          # 发音嘴形/舌位示意图
node tools/build-content.mjs     # 复制并校验
node tools/gen-docs.mjs          # 重新生成 docs/CURRICULUM.md 与 docs/provenance.json
```
FSRS 向量（需要 Python + fsrs==5.1.0，已安装在 `.toolchain/venv`）：
```powershell
.\.toolchain\venv\Scripts\python.exe tools\gen-fsrs-vectors.py
node tools/test-fsrs.mjs
```

---

## 4. 安装与使用

1. 将 `Plauderpanda.apk` 传到 Android 8.0 及以上设备，允许“安装未知来源应用”后安装。
2. 首次启动阅读引导 → 选择水平与每日时长 → 试听发音（没有语音包也可继续）。
3. 主页 → “开始：…”进入课程；课程内可随时 × 退出，进度自动保存在本机，主页会显示“继续：…”。
4. 每课结束会生成复习卡；到期后底部“复习”出现数字角标，进入后按 FSRS 安排混合队列。
5. 工具页提供词典、语法工坊（含 32 个语法点 96 道随堂小测）、精听练习、考试中心（4 套模拟卷：3 套 A1 + 1 套 B1）、德国生活指南（29 个主题）、应急德语；学习页顶部与工具页可进入“词汇专项”按主题背词（每日新词上限可在设置调整）；首页“今日安排”与复习页可进入“错题本”，把答错的词汇题换题型/换语境重练；首页“今日安排”提供“每日挑战”（每天 5 道混合题）；首页快捷入口与 L0 目录可进入“发音教室”看嘴形图、做最小对立词听辨、本地录音回放与“对比听：示范 → 我的录音”；城市页提供地图、漫画、NPC 任务；我的页面提供学习统计（12 周热力图、到期预测、技能方向与薄弱点、本周学习周报、考试日期计划）、内容来源与校验、更新记录、成就、公寓与设置；复习页可按主题与词性筛选到期卡片；考试中心写作题输入时会实时显示规则提示（不是自动评分），写作草稿自动保存在本机。安装新版本后首次进入主页会自动显示更新提示，关闭后不再重复；更新记录页可查看各版本更新内容，并在系统浏览器打开 GitHub 发布页。
6. 设置 → 导出学习记录可备份为 JSON；换机或重装后用“导入备份并覆盖”恢复（导入前会二次确认）。

### 离线与语音说明
- 应用无网络权限：断网、飞行模式、无 SIM 均可完整使用。
- 德语发音优先使用随 APK 内置的离线语音（meSpeak / eSpeak 德语语音，约 1.6 MB，GPLv3），不需要手机预装德语语音包；只有内置语音加载失败时才回退系统“文字转语音”。引导、设置、工具页、关于与来源页会如实显示当前语音引擎。
- 音效由 WebAudio 实时合成，无外部音频文件；声音总开关可一键静音。
- 触感反馈通过原生马达 `haptic(kind)` 触发；勿扰或静音模式自动不振动，设置中也可关闭触感。
- 发音教室的本地录音只在 Android 应用内可用：第一次点“开始录音”时系统才询问麦克风权限，拒绝后可继续听示范与做听辨；录音保存为应用私有目录下的 `pron_take.wav`（最长 30 秒），不上传、不自动导出、不包含在备份文件中，可在页面内随时删除。

### 签名与备份
- 本 APK 使用 `keystore/plauderpanda-dev.jks`（别名 `plauderpanda`，测试口令见 `app/build.gradle.kts`）签名，仅用于本项目测试与侧载。**正式发布前请由项目方生成并妥善保管自己的 release 密钥**。
- `Plauderpanda-source.zip` **不包含** 测试 keystore；重新构建时可自行生成（`keytool -genkeypair -keystore keystore/plauderpanda-dev.jks -storetype JKS -storepass plauderpanda-dev -keypass plauderpanda-dev -alias plauderpanda -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Plauderpanda Dev, OU=Pocket Universe, O=Plauderpanda, L=Shanghai, ST=Shanghai, C=CN"`），或在缺少该文件时 Gradle 自动回退到 debug 签名。
- 不同签名的 APK 不能直接覆盖安装，升级前请先导出备份。

---

## 5. 验收与测试

实际执行结果见 [TEST_REPORT.md](TEST_REPORT.md) 与 `*.json`、`screenshots/`：
- 内容校验：0 错误、**0 警告**（160 课 / 1182 词 / 1468 条来源校验；搭配字段、A2/B1 单元词条、32 个语法点 96 题随堂小测与 124 个插画引用全部通过）。
- 单元测试：68 项通过（在 1.2.0 的 66 项基础上新增 B1 两单元 20 课 100 词与配套内容/解锁顺序、学习周报与考试日期计划 2 项；同步全部内容常量）。
- FSRS：与 py-fsrs 5.1.0 的 7 个场景 50 步逐步一致（稳定性/难度误差 < 1e-7，到期时间、状态、步骤完全一致）。
- 端到端（Edge headless）：129 项断言通过，0 控制台错误，覆盖引导→内置离线语音加载与朗读→应用内流体云与按钮液态高光→课程词卡/车轮战/看图题型→A2 两单元与 B1 两单元目录（锁定状态、B2 筹备中空状态、目录级别切换回归）、A2 第一课介绍→刷新持久化→FSRS 复习评分（含图片题、复习主题/词性筛选）→词汇专项→错题本→发音教室→学习统计（热力图、预测、周报、考试日期计划保存）→内容来源与校验（1468/1468/0）→语法工坊 47 条与随堂小测 3/3→生活指南 29 主题→词典→精听练习→每日挑战→考试中心 4 套（A1 C 卷与 B1 卷）、写作规则与草稿保存/恢复→**更新记录与更新提示**（10 个版本、1.3.0 当前版本标记、手动查看/关闭、模拟升级自动弹出、关闭后记录已读且刷新不再重复）→地图/漫画/NPC 任务→公寓/成就→深色主题。
- APK：`:app:assembleRelease` 成功，`apksigner verify` 通过（v2），`aapt2 dump badging` 确认包名/版本 1.3.0 (versionCode 13)/权限 VIBRATE + RECORD_AUDIO（按需，无 INTERNET）；模拟器真实 WebView E2E 39 项通过（含内置离线语音加载与朗读、原生 `haptic` 桥、A2 2 单元 20 课、B1 2 单元 20 课、学习统计周报与考试日期计划、4 套模拟卷、流体云与液态高光、精听 / 语法小测 / 每日挑战 / 写作草稿、1468 条来源校验、1.3.0 更新提示）；release APK 在飞行模式下从 1.2.0 覆盖安装升级，实测 1.3.0 更新提示、内置语音朗读、学习周报/考试计划保存、B1 目录切换（含已开始课程时的回归场景）；详见 TEST_REPORT。

---

## 6. 数据与隐私
- 不申请 INTERNET；无第三方 SDK；无账号；无分析埋点。
- `RECORD_AUDIO` 仅用于发音教室的本地录音回放：运行时按需申请，拒绝后仍可正常学习；录音文件保存在应用私有目录 `pron_take.wav`，不上传、不自动导出、不包含在备份文件中，可在发音教室删除。
- 学习记录保存在应用私有目录 `learner_state.json`（原子写 + `.bak`）；仅在用户主动导出备份时写出到用户通过系统文件选择器指定的位置。
- 清空全部数据：设置 → 清空全部本机数据（二次确认）。
- 许可与来源：应用内“设置 → 许可、来源与隐私”，以及仓库的 `docs/ATTRIBUTION.md`、`docs/LICENSES/`、`docs/provenance.json`。

## 7. 交付文件
| 文件 | 内容 |
|---|---|
| `Plauderpanda.apk` | 可直接安装的 release APK（测试签名，已校验；GitHub Releases 附件） |
| `Plauderpanda.apk.sha256` | APK 的 SHA-256 校验文件（GitHub Releases 附件，并写入 Release 说明） |
| `Plauderpanda-source.zip` | 本地完整源码、构建配置、内容工具、测试与文档（不含 `.toolchain`、构建缓存与 node_modules）；不上传 Release——源码与内容已在仓库中，GitHub 自动提供源码压缩包 |
| `Plauderpanda-content.zip` | 本地可分发教材（content/）、原创美术（art/）、许可与 provenance；同样不再上传 Release |
| `README.md` / `README.zh-CN.md` | 面向用户的英文 / 简体中文介绍 |
| `docs/TECHNICAL.md` | 本文件：架构、内部实现、构建与测试 |
| `docs/CURRICULUM.md` | 分级覆盖率、160 课清单（含 A2/B1 已开放单元）、语法/随堂小测/对话/指南/考试清单与已知差距 |
| `docs/DESIGN_SYSTEM.md` | 颜色、字体、角色、组件、资产清单与无障碍规范 |
| `docs/ATTRIBUTION.md` + `docs/LICENSES/` | 来源、许可、归属与未导入资源说明 |
| `docs/TEST_REPORT.md` | 实际测试结果、环境、证据与未验证项目 |
| `CHANGELOG.md` / `docs/ROADMAP.md` | 版本记录与后续路线图 |
