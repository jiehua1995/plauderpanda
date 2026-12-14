# ATTRIBUTION · 来源、许可与归属

本文件记录 Plauderpanda（熊猫话匣子）使用的代码、数据、参考来源与许可状态。
最后核查日期：2026-12-15。机器可读的版本位于 `docs/provenance.json` 与应用内“设置 → 许可、来源与隐私”。

## 1. 开源软件

| 组件 | 版本 | 用途 | 许可 | 位置 |
|---|---|---|---|---|
| open-spaced-repetition/py-fsrs | 5.1.0 | FSRS-5 调度算法参考实现；`js/fsrs.js` 为其 Scheduler/Card 逻辑的逐行 JS 移植，默认参数与本版本一致 | MIT（见 `LICENSES/py-fsrs-MIT.txt`） | https://github.com/open-spaced-repetition/py-fsrs |
| meSpeak.js（meSpeak-front + meSpeak-core） | 2.0.7 / 2.0.6 | 随 APK 内置的离线德语语音合成前端与核心（`vendor/mespeak/`）；自动加载同目录 `mespeak-core.js` | GNU GPL v3（或更高版本），见 `LICENSES/MESPEAK-ESPEAK.md` | https://www.masswerk.at/mespeak/ |
| eSpeak 语音引擎与德语语音数据 | 随 meSpeak-core 2.0.6 内置 / `voices/de.json` | 离线合成德语单词与句子；德语语音数据封装为内联 `voice-de.js` | GNU GPL v3（或更高版本），见 `LICENSES/MESPEAK-ESPEAK.md` | http://espeak.sourceforge.net/ |

说明：
- 内置语音随 APK 打包（约 1.6 MB），不依赖手机预装德语语音；应用优先使用内置语音，只有加载失败时才回退系统 TTS。为在 `file:///android_asset/web/` 下加载内联语音数据，对 meSpeak 做了两处小补丁（对象语音经 Blob URL 加载、`unload` 监听改为 `pagehide`），修改后的源文件随仓库完整分发。
- 系统 TTS（Android `TextToSpeech` / 浏览器 `speechSynthesis`）仅作为内置语音加载失败时的回退，不随 APK 分发音频。
- 移植后默认关闭 fuzzing（`enableFuzzing: false`）以获得确定性，便于测试与跨设备一致；算法公式、19 个默认参数、学习/重学步骤与状态迁移与 py-fsrs 5.1.0 一致。
- 已用官方 py-fsrs 5.1.0 生成 7 个场景、50 步测试向量（`tools/fixtures/fsrs_vectors.json`），JS 实现逐步对照全部通过（见 `docs/fsrs-test-report.json`）。
- 版本标识：`fsrs-5.1.0-js` / 参数版本 `py-fsrs-5.1.0`，写入每张卡片与每条复习日志。

### 开发/构建工具（不随 APK 分发）
| 工具 | 版本 | 许可 |
|---|---|---|
| Android Gradle Plugin | 8.7.2 | Apache-2.0 |
| Gradle | 8.9 | Apache-2.0 |
| Kotlin | 2.0.21 | Apache-2.0 |
| Eclipse Temurin JDK | 17.0.21.1+2 | GPLv2 with Classpath Exception |
| Android SDK Platform 35 / Build-Tools 35.0.0 | 35 | Android SDK License |
| playwright-core（仅测试） | 1.49.1 | Apache-2.0 |
| Microsoft Edge（仅测试） | 系统自带 | 系统许可 |

## 2. 原创内容与美术

- 课程（L0 发音 20 课 + A1 十个单元 100 课 + A2 两个单元 20 课 + B1 两个单元 20 课）、词条（1182 个词义，含 12 个主题词库 271 个拓展词）、例句（1182 条）、词卡搭配/反义/词族联想（235 个词 535 条搭配）、中文讲解、情景对话（22 段）、漫画、语法讲解（47 条）与随堂小测（32 个语法点 96 题）、德国生活指南（29 个主题）、原创模拟卷（4 套：A1 3 套 + B1 1 套）、成就与城市设定：均为本项目原创编写。
- 全部 SVG 插画（角色、NPC、头像、地图、房间、家具、徽章、词义插画、发音嘴形/舌位示意图）：均为本项目原创手写矢量形状，由 `tools/gen-characters.mjs`、`tools/gen-words.mjs` 与 `tools/gen-pron.mjs` 生成，未使用第三方图片、AI 生成图片或现有漫画 IP。
- **内容来源与校验**：全部 1468 条内容条目当前在 `content/review-status.js` 中为 `auto`（已自动校验，来源可追溯），不依赖人工逐条审校；语言学习内容由本项目原创编写并通过结构、答案与引用完整性自动校验，德国生活指南逐条附德国官方公开门户来源、核查日期与复查日期。应用内“内容来源与校验”页与各入口徽标如实展示来源与校验依据，不以自动校验冒充官方审校或官方试题。
- 详见 `LICENSES/ORIGINAL-CONTENT.md`。

## 3. 参考来源（仅参考公开信息，未复制受保护文本或试题）

| 来源 | 用途 | 核查日期 | 许可/使用边界 |
|---|---|---|---|
| Council of Europe — CEFR | L0–C2 等级框架与 can-do 能力描述参考 | 2026-12-14 | © Council of Europe；仅参考能力框架，未复制原文 |
| Goethe-Institut（goethe.de） | A1 考试结构与技能分区公开说明参考 | 2026-12-14 | 未使用官方样题；模拟题为原创；不宣称授权 |
| telc（telc.net） | A1 考试结构公开说明参考 | 2026-12-14 | 同上 |
| BAMF（bamf.de） | 融入课程、登记、移民相关生活信息参考 | 2026-12-14 | 参考公开信息，未复制文本 |
| make-it-in-germany.com | 在德工作与生活公开信息参考 | 2026-12-14 | 参考公开信息 |
| Umweltbundesamt（umweltbundesamt.de） | 垃圾分类、包装与押瓶制度参考 | 2026-12-14 | 参考公开信息 |
| Bundesgesundheitsministerium（bundesgesundheitsministerium.de） | 医疗保险与就医流程参考 | 2026-12-14 | 参考公开信息 |
| 116117.de / 112 / 110 | 就医值班电话与紧急电话 | 2026-12-14 | 公共安全信息，仅作提示 |
| rundfunkbeitrag.de | 广播电视费制度参考 | 2026-12-14 | 参考公开信息 |
| arbeitsagentur.de | 求职与劳动合同概念参考 | 2026-12-14 | 参考公开信息 |
| bmwsb.bundesregierung.de | 租房、押金与邻里规则参考 | 2026-12-14 | 参考公开信息 |
| deutschland.de | 节日、小费与文化习俗参考 | 2026-12-14 | 参考公开信息 |
| bundesfinanzministerium.de | 工资单、税号与税务基础信息参考 | 2026-12-14 | 参考公开信息 |
| bundesnetzagentur.de | 手机卡、网络与电信合同信息参考 | 2026-12-14 | 参考公开信息 |
| bmdv.bund.de | 自行车规则与交通信息参考 | 2026-12-14 | 参考公开信息 |
| kmk.org | 幼儿园与学校体系公开信息参考 | 2026-12-14 | 参考公开信息 |
| 系统 TTS（Android TextToSpeech / 浏览器 speechSynthesis） | 内置离线语音加载失败时的回退发音 | — | 不随 APK 分发音频；不使用真人录音 |

## 4. 未导入的外部素材

以下候选资源经过评估后**未导入**到本版本，原因记录如下（供后续版本继续调研）：

| 资源 | 未导入原因 | 后续计划 |
|---|---|---|
| Tatoeba 例句/音频 | 需要逐条核验句子与音频的许可与归属，并筛除错误/不自然例句 | 建立导入管线与逐条 provenance 后再引入 |
| Wiktionary / Kaikki | 需核验 CC BY-SA 等署名-相同方式共享义务对数据包的影响 | 作为词典扩展的候选，保留署名与许可清单 |
| Leipzig Corpora | 数据集许可因具体包而异，需逐一确认 | 用于词频与搭配统计候选 |
| German FrameNet | 许可与数据格式需进一步核验 | 用于高级语义框架 |
| Deutsch im Blick / Grimm Grammar / ZUM | 开放教材许可允许参考，但直接复制需处理 CC BY / CC BY-SA 署名与演绎要求 | 仅作课程排序与语法顺序参考；当前内容均为原创 |
| 真人德语录音 | 无已确认可再分发的录音源 | 优先接入可明确授权的真人录音或开放语音库 |

## 5. 字体

应用不打包字体文件，使用系统字体栈：
`Noto Sans SC / Source Han Sans SC / PingFang SC / Microsoft YaHei / Noto Sans / Helvetica Neue / Arial / system-ui`。
在 Android 上由系统 Noto 字体覆盖中文与德语变音字母 ä ö ü ß；未来若内置字体，将单独记录字体许可（如 SIL OFL）。
