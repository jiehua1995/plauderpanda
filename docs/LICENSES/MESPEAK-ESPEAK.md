# meSpeak / eSpeak 许可说明

Plauderpanda 1.2.0 起随 APK 打包了离线德语语音合成组件，用于在不依赖手机预装语音包的情况下朗读德语单词与句子。

## 组件与来源

| 组件 | 版本 | 来源 | 许可 |
|---|---|---|---|
| meSpeak.js（meSpeak-front） | 2.0.7 | https://www.masswerk.at/mespeak/ | GNU GPL v3（或更高版本） |
| meSpeak-core.js（meSpeak-core） | 2.0.6 | https://www.masswerk.at/mespeak/ | GNU GPL v3（或更高版本） |
| eSpeak 德语语音数据（voice-de） | 随 meSpeak 分发的 `voices/de.json` | https://www.masswerk.at/mespeak/ / http://espeak.sourceforge.net/ | GNU GPL v3（或更高版本） |
| eSpeak 语音合成引擎（编译进 meSpeak-core.js） | 1.48 系列（meSpeak-core 2.0.6 内置） | http://espeak.sourceforge.net/ | GNU GPL v3（或更高版本） |

eSpeak 由 Jonathan Duddington 开发并以 GNU GPL v3 发布；meSpeak.js 由 Norbert Landsteiner（masswerk.at）封装为浏览器端 JavaScript 版本并以 GNU GPL v3 发布。完整许可文本见 https://www.gnu.org/licenses/gpl-3.0.txt 。

## 随包文件与修改说明

- `app/src/main/assets/web/vendor/mespeak/mespeak.js`
- `app/src/main/assets/web/vendor/mespeak/mespeak-core.js`
- `app/src/main/assets/web/vendor/mespeak/voice-de.js`（由官方 `voices/de.json` 封装为 `window.PP_VOICE_DE = {...};`）

为在完全离线的本地 `file:///android_asset/web/` 环境中加载内联语音数据，本项目对随包文件做了两处小修改：

1. `mespeak.js`：`getRelFileUrl` 放行 `blob:|data:`；`loadVoice(url, cb)` 支持直接传入语音数据对象（内部经 `JSON.stringify` + `Blob` + `URL.createObjectURL` 转为 Blob URL 后走原有加载流程）。
2. `mespeak.js`：把页面卸载监听从 `unload` 改为 `pagehide`，避免新版本 Chromium / WebView 的 unload 权限策略告警导致无法清理音频。
3. `mespeak-core.js`：导出对象新增 `loadVoiceData(data)`（内部调用 `setVoiceData`），便于后续扩展。

这些修改属于 GPL v3 允许的修改；修改后的源文件随项目仓库完整分发（`app/src/main/assets/web/vendor/mespeak/`）。

## 分发与许可义务

- Plauderpanda 以 GPL-3.0-or-later 兼容的方式分发上述未修改与修改后的 meSpeak/eSpeak 源文件（位于仓库与应用内 assets 目录），并在此文档中保留版权与许可声明。
- 本项目原创的课程内容、美术与其余代码仍按 `ORIGINAL-CONTENT.md` 说明分发；meSpeak/eSpeak 组件本身不受原创内容许可影响。
- 若需移除或替换该内置语音组件，可删除 `vendor/mespeak/` 目录并将 `js/audio.js` 的 `ensureBundled()` 停用，应用会自动回退到系统 TTS。
