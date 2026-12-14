# 文档索引 · Documentation

面向用户的产品介绍请看根目录的 [English README](../README.md) 或 [简体中文 README](../README.zh-CN.md)。下面是与开发、测试、内容、设计和许可相关的内部文档。

| 文档 | 内容 |
| :--- | :--- |
| [TECHNICAL.md](TECHNICAL.md) | 技术架构、状态模型、内容管线、从源码构建、离线与语音说明、已知限制 |
| [TEST_REPORT.md](TEST_REPORT.md) | 1.3.0 实际测试结果、测试环境、证据与明确未验证项目 |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | 极简柔和拟态设计系统、液态交互与流体云、颜色/字体令牌、角色与组件规范、无障碍与平板适配 |
| [CURRICULUM.md](CURRICULUM.md) | 分级覆盖率、160 课清单（含 A2/B1 已开放单元）、语法/随堂小测/对话/生活指南/模拟卷清单与内容差距 |
| [ROADMAP.md](ROADMAP.md) | 后续版本路线图（内容补齐、A2 内容包、引擎演进） |
| [ATTRIBUTION.md](ATTRIBUTION.md) | 开源组件、参考来源、原创内容与未导入资源说明 |
| [LICENSES/ORIGINAL-CONTENT.md](LICENSES/ORIGINAL-CONTENT.md) | 原创课程、美术与内容的许可边界 |
| [LICENSES/py-fsrs-MIT.txt](LICENSES/py-fsrs-MIT.txt) | py-fsrs（FSRS-5 算法参考实现）MIT 许可全文 |
| [LICENSES/MESPEAK-ESPEAK.md](LICENSES/MESPEAK-ESPEAK.md) | 内置离线语音 meSpeak / eSpeak（GPL-3.0-or-later）来源、版本与补丁说明 |
| [provenance.json](provenance.json) | 机器可读的来源、资产与统计清单 |
| [content-stats.json](content-stats.json) | 内容数量与校验统计 |
| [Plauderpanda_Master_Brief.md](Plauderpanda_Master_Brief.md) | 项目总纲与长期框架（内部参考） |

版本记录见根目录 [CHANGELOG.md](../CHANGELOG.md)。

## 内容更新流程

1. 在 `content/` 中追加单词、语法、对话、生活指南或模拟卷，运行 `node tools/build-content.mjs` 自动校验并同步到应用资源。
2. 运行 `node tools/gen-docs.mjs` 更新 `CURRICULUM.md`、`provenance.json` 与 `content-stats.json`。
3. 在 `content/releases.js` 追加新版本更新说明，并将 `app/build.gradle.kts` 的 `versionName` / `versionCode` 升级。
4. 运行单元测试、Web E2E 与 APK E2E，构建新的 apk 后在 GitHub 发布新 Release：只上传 `Plauderpanda.apk` 与 `Plauderpanda.apk.sha256`（附 SHA-256 说明），源码与内容由仓库自动提供；应用内会在安装新版后自动弹出更新提示。
