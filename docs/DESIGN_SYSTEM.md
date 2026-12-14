# DESIGN SYSTEM · 熊猫话匣子

版本 1.3.0 / 2026-12-15。视觉方向：**极简 · 柔和拟态（soft UI）**——克制的留白、纸感渐变表面、发丝描边、顶部内高光与多层柔和投影，触感按钮与悬浮毛玻璃导航；1.2.0 起加入液态按钮反馈（高光层、扫光、按压圆角形变、液体涟漪）与应用内流体云胶囊；1.3.0 补充学习周报、考试日期计划卡片与平板/横屏响应式布局（≥700px 居中宽容器、3 列磁贴；≥1050px 4 列；横屏矮屏减少顶部留白）。借鉴 Apple 式细腻层次与 ColorOS 流体云的轻盈感，但保持原创、圆润、幽默、适合成年人长期使用。全部插画为手写 SVG 形状，无第三方素材、无 AI 生成位图。

设计令牌全部集中在 `app/src/main/assets/web/css/app.css` 的 `:root` 与 `[data-theme="dark"]`；**不使用 `color-mix()`**，以兼容较旧的 Android WebView（Chrome 109）。

## 1. 颜色

### 浅色主题（默认）
| 令牌 | 色值 | 用途 |
|---|---|---|
| `--cream` | `#F7F3EA` | 页面背景（暖纸白） |
| `--cream-2` / `--cream-3` | `#EFE8D9` / `#E6DDCB` | 凹槽轨道、次级表面、开关关闭态 |
| `--paper` / `--paper-2` | `#FFFEFB` / `#FAF6EC` | 卡片表面 / 内嵌面板 |
| `--paper-grad` | `linear-gradient(180deg,#FFFEFB,#FAF6ED)` | 卡片、按钮次级、弹层的纸感渐变表面 |
| `--ink` | `#2E3A34` | 主文字、描边（墨绿灰） |
| `--ink-soft` / `--ink-faint` | `#5D6A62` / `#8E9A92` | 次级 / 辅助文字 |
| `--bamboo` / `--bamboo-deep` / `--bamboo-ink` | `#82AE80` / `#3E6A48` / `#17331F` | 主色（竹绿）：按钮渐变、进度、激活态；深色文字用于浅色底对比 |
| `--bamboo-grad` | `linear-gradient(180deg,#93BD8F,#76A674)` | 主按钮、开关开启态、完成圆点 |
| `--orange` / `--orange-deep` / `--orange-ink` | `#F1B66C` / `#9C6422` / `#40290D` | 暖橙强调：奖励、复习、提示；深橙用于文字保证对比度 |
| `--orange-grad` | `linear-gradient(180deg,#F8C787,#EDB061)` | 橙色按钮、徽标数字 |
| `--blue` / `--blue-deep` / `--blue-ink` | `#7FAAC6` / `#3F7391` / `#102E3F` | 柔和蓝：听力、信息、阳性冠词 |
| `--blue-grad` | `linear-gradient(180deg,#95BDD7,#74A2C0)` | 大喇叭播放按钮 |
| `--rose` / `--rose-deep` | `#E19188` / `#A9534A` | 警示、错误反馈、阴性冠词 |
| `--bamboo-tint` / `--orange-tint` / `--blue-tint` / `--rose-tint` | 约 15–20% 透明的色块 | 正确/提示/信息/错误浅底（显式 rgba，不依赖 `color-mix`） |

冠词颜色编码：**der = 蓝、die = 玫红、das = 竹绿**，颜色只是辅助：冠词文字始终显示，不依赖颜色单独传递信息（无障碍要求）。

### 深色主题
`[data-theme="dark"]` 重新映射全部令牌：背景 `#151C19` / 凹槽 `#1D2622` / 表面 `#212B26` / 主文字 `#F1EEE2`；竹绿提亮为 `#8CBB89`，卡片顶部高光降为 6% 白，阴影加深。通过原生桥 `setSystemBars(dark)` 同步 Android 状态栏/导航栏颜色、图标明暗与 WebView 根背景；`meta[name=theme-color]` 同步为 `#151C19` / `#F7F3EA`。主题可设为跟随系统、浅色、深色。

### 光影与层次
| 令牌 | 说明 |
|---|---|
| `--inset` | 顶部 1px 内高光（如 `inset 0 1px 0 rgba(255,255,255,.85)`），营造受光表面 |
| `--well` | 凹槽内阴影（`inset 0 1px 3px ...`），用于输入框、进度轨道、开关轨道、文本示例面板、分段控件底槽 |
| `--shadow-xs / sm / md / lg` | 多层柔和投影，从卡片浮起到弹层 |
| `--glass` / `--nav-bg` | 半透明毛玻璃表面（配合 `backdrop-filter: blur() saturate()`） |
| `--hero-glow-1 / 2` | 首页 hero 与个人页头部的暖橙 / 竹绿极光渐变，深色主题下自动降强度避免发闷 |
| `--knob-grad` / `--range-track` | 开关与滑块拇指的拟物渐变、滑轨颜色 |
| `--radius / --radius-sm / --radius-lg` | 22px / 14px / 30px；主要卡片 22px，底部导航 24px，弹层 30px |

### 状态色
- 正确：竹绿边框 + 浅绿底 + 3px 柔光外环 + ✓ 文案
- 错误：玫红边框 + 浅红底 + 3px 柔光外环 + ✕ 文案 + 正确答案
- 锁定：降低透明度 + 🔒 + 明确的前置条件文字

## 2. 字体与排版
- 字体栈（不打包字体）：`-apple-system, BlinkMacSystemFont, "SF Pro Text", "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Microsoft YaHei", "Helvetica Neue", system-ui, sans-serif`；德语内容使用 `--font-de`（Apple 系统字体回退 / Noto Sans / Helvetica Neue / Arial）。
- 系统 Noto 字体覆盖 ä ö ü ß 与中文；字号基准 16px，可在设置中 90%–140% 缩放（作用于根字号）。
- 层级：页面标题 20px/800；结果大标题 26px/800；卡片标题 15px/800；正文 13–14px；德语例句与词头 16–30px/600–700（词头收紧字距 -.4px）；辅助 10–12px。
- 数字（统计、进度、角标）使用 `font-variant-numeric: tabular-nums`，避免数值跳动。
- 圆角：卡片 22px、按钮 16px、大容器 30px、标签 999px。按钮最小高度 50px（小按钮 38px），满足 48dp 触控目标。
- 无障碍：`:focus-visible` 显示 2px 竹绿焦点环；`::selection` 使用竹绿浅色。

## 3. 角色设定与资产
| 角色 | 物种 | 定位 | 视觉特征 | 文件 |
|---|---|---|---|---|
| Bao | 熊猫 | 玩家化身 | 墨绿黑耳/眼斑、奶油白脸与肚皮、暖橙腮红，5 种表情 | `art/bao-{happy,think,wow,sad,proud}.svg` |
| Bruno | 棕熊 | 发音与语法老师 | 暖棕毛、浅色口鼻、圆眼镜、米色肚皮 | `art/bruno-{happy,neutral,wow}.svg` |
| Gisela | 大鹅 | 社会规则导师 | 奶油白身、橙喙橙蹼、圆眼镜、长脖子 | `art/gisela-{neutral,happy,wow}.svg` |
| Felix | 狐狸 | 口语与咖啡馆 | 橘色毛、白色口鼻与尾尖、尖耳 | `art/felix-{happy,wow}.svg` |
| Momo | 小鼠 | 听力小游戏 | 淡紫灰身、大圆耳粉色内耳、细尾巴 | `art/momo-happy.svg` |

- 头像：`art/npc-{bao,bruno,gisela,felix,momo}.svg`（圆框裁切头部）与 8 个工作人员头像 `art/npc-{verkäuferin,mitarbeiter,mitarbeiterin,kassiererin,vermieter,aerztin,nachbarin,staff}.svg`。
- 世界观：虚构德国小城“竹林城（Bambusstadt）”，地图 `art/map.svg`（800×560）包含 9 个区域插画、河流、道路、树木与指北针；区域名称由可点击 HTML 标记叠加显示（毛玻璃气泡），同时提供无障碍列表导航。
- 房间：`art/room.svg`（800×600，油菜色墙面、竹景窗、木地板）。
- 家具与纪念品（`art/items/`，120×120）：plant, rug, lamp, sofa, shelf, poster, tea, hat, scarf, bookmark, sign, cup, acorn。
- 成就徽章（`art/badge/`，200×200，17 个）：圆形徽章 + 缎带 + 简笔符号（爪印、耳朵、书、火焰、循环、星、试卷、旗帜、椒盐卷饼、十字、狐/鼠/兔/猫脸等）。
- 词义插画（`art/words/`，120×120）：**124 个**，对应具体词义（水果、食物、饮料、颜色、自然、建筑、家具、交通、服饰、人物、动物，以及 1.1.0 新增的身体、餐具、蔬果与出行高频词）。抽象词与功能词（介词、代词、数词）不强行配图，使用主题 emoji 作为图义提示。
- 应用图标：自适应图标（`res/drawable/ic_launcher_background.xml` 竹绿纵向渐变 `#93BD8F → #6C9B6F` + `ic_launcher_foreground.xml` 熊猫与竹叶）。

### 资产生成与命名
- 生成脚本：`tools/gen-characters.mjs`（角色/头像/地图/房间/物品/徽章）、`tools/gen-words.mjs`（词义插画）。全部使用统一调色板与圆头描边（`stroke-width 3.5–4`，`stroke-linecap: round`）。
- 命名：`角色-表情.svg`、`npc-身份.svg`、`items/名称.svg`、`badge/成就图标名.svg`、`words/词图名.svg`。词条通过 `art` 字段引用 `art/words/<name>.svg`。
- 文字不烘焙进图片：漫画与对话的德语/中文文本全部位于 HTML 中，可点、可朗读、可局部翻译。
- 来源与许可：全部原创，记录在 `provenance.json` 与 `ATTRIBUTION.md`。
- 视觉层次补充：熊猫/角色图使用柔和 `drop-shadow`，引导页熊猫背后有径向柔光光环；地图图钉、房间家具带轻投影。

## 4. 组件库（`css/app.css` + `js/ui.js`）
| 组件 | 类名 / 函数 | 说明 |
|---|---|---|
| 顶部栏 | `.topbar` / `ui.topbar` | 全宽负边距吸顶毛玻璃条（`backdrop-filter` + 发丝底线），返回键为带内高光的圆角方钮 |
| 底部导航 | `.nav` / `ui.nav` | **悬浮玻璃胶囊**（左右 12px、底部 10px 偏移、24px 圆角、模糊+饱和度、外投影+内高光）；激活项为竹绿浅底胶囊 + 图标微上移；复习角标为橙色渐变 + 纸色描边 |
| 主按钮 / 次级 / 幽灵 / 橙 / 蓝 | `.btn` `.secondary` `.ghost` `.orange` `.blue` | 渐变表面 + 内高光 + 柔和投影；按下时轻压下陷并转内阴影（无旧版粗硬 3D 边）；小按钮 `.small`；1.2.0 液态效果：`::before` 上半高光层、`::after` 悬停/聚焦扫光、`:active` 圆角 16px→21px 的液态形变 |
| 液态涟漪 | `.ripple-layer` `.ripple` / `ui.ripple` | `pointerdown` 时在控件内叠加一个 `position:absolute; inset:0; border-radius:inherit; overflow:hidden` 的裁切层，内部径向白色涟漪 0.5s 扩散；不改变宿主布局、不引起 flex 收缩；`data-reduce-motion="1"` 时跳过 |
| 流体云（应用内） | `.fluid-cloud` / `updateFluidCloud` | 顶部居中固定毛玻璃胶囊（`top: safe-area + 6px`，`backdrop-filter` + 内高光 + 双层流动光斑 `fluidBlob`）；左侧渐变圆形图标 `.orb` + 两行 `.txt`（主文案 + 展开后的次行 `small`）；随页面显示课程进度 / 待复习 / 已完成课数 / 连续天数与金币；点击切换 `.expanded`；`body.fluid-show .page` 预留 46px 顶部留白。ColorOS 系统级流体云需 OPPO 厂商 SDK，本版为应用内同风格实现 |
| 卡片 | `.card` | 纸感渐变、22px 圆角、发丝描边、顶部内高光 + 柔和投影 |
| 进度条 | `.progress` / `ui.progress` | 凹槽轨道（`--well`）+ 渐变填充 + 内高光，宽度过渡 0.5s |
| 选项按钮 | `.option`（`.correct` `.wrong` `.dim`） | 表面卡片 + 键帽式 `.key`（凹槽浅底 + 细边 + 投影）；正确/错误带浅色底与 3px 柔光外环 |
| 反馈面板 | `.feedback.ok` / `.no` | 浅绿/浅红半透明底 + 柔和描边 + 内高光 |
| 词汇卡 | `.wordcard` `.scene-box` `.assess-btn` `.morph-row` `.assoc-box` | 24px 圆角、投影加深；图义为内嵌凹槽方块；情景用法 `.scene-box` 凹槽面板，例句目标词用 `.hl` 橙色下划高亮；常见搭配/反义易混/词族联想用 `.assoc-box` 凹槽面板（`.assoc-label` 小标题 + `.assoc-row` 德语粗体与中文说明）；猜词义复用 `.option` 键帽选项；自评三键 `.assess-row`（玫瑰/橙/竹绿浅底：不认识 / 有点模糊 / 记住了），按压回弹并带 `:focus-visible` 焦点环；动词变位用 `.morph-row` 小胶囊；「看词选图」猜词卡 `.wordcard.guess-word` 居中无图标题 + `.pic-grid` |
| 车轮战与结算 | `.roundup-tip` `.roundup-card` | 车轮战题在舞台顶部显示橙色描边提示条与“车轮战 · 斩词 · 题型”标题；结算页“⚔️ 课末斩词：X / Y”使用与待巩固卡一致的 `.card` 凹槽风格 |
| 看图题型 | `.pic-grid` `.pic-option` `.pic-question` | 2×2 图片选项（20px 圆角、内嵌 76px 图义凹槽、答后显示词形标签）；正确竹绿浅底、错误玫瑰浅底、其余淡化；看图选词题干为 164px 居中凹槽大图 |
| 词块排序 | `.word-builder` `.word-bank` | 凹槽虚线放置区 + 键帽词块，点击放置/取消 |
| 记忆评分 | `.rating-row` | Again/Hard/Good/Easy + 预计间隔 + 建议标记（竹绿浅底 + 柔光外环） |
| 输入框 / 搜索栏 | `.answer-input` `.search-bar` | 凹槽式字段（内阴影），聚焦时变亮并出现竹绿柔光焦点环 |
| 分段控件 | `.segmented` | 凹槽底槽 + 凸起渐变的选中滑块 |
| 开关 / 滑块 | `.switch` `input[type=range]` | 内阴影轨道；白色渐变拇指带投影；滑块为自定义 6px 轨道 + 22px 拇指 |
| 词库卡（词汇专项） | `.unit-card` + 词库 emoji / `.chip` | 标题、德语副题与词数、已学/已掌握独立行、进度条、状态标签；按钮文案随额度与进度切换 |
| 错题卡（错题本） | `.mistake-row` `.card.tight` / `.chip` | 词头（冠词着色）+ 中文词义；“上次错：方向 × 次数”与“换题：新方向”两枚胶囊；右侧“重练”小按钮；上方统计卡与薄弱点专项行 |
| 发音教室 | `.pron-head` `.pron-diagram` `.pron-pair-grid` `.pron-option` `.pron-rec-status` | 嘴形/舌位 SVG 示意卡（柔和凹槽底）；最小对立词 A/B 选项卡（键帽 A/B、音标、词义、答对勾选/答错标色/其余淡化）；跟读录音卡（当前跟读凹槽块、跟读 A/B 胶囊、录音红点脉冲、计时、橙色停止按钮、次要与危险操作按钮） |
| 学习统计 | `.heat-wrap` `.heat-grid` `.heat-cell` `.fc-chart` `.skill-row` | 12×7 热力图网格（5 档 `--heat-0..4` 绿色梯度、未来格镂空、图例“少…多”）；7 天预测柱（凹槽轨道 + 竹绿渐变柱，今天用橙色渐变高亮）；技能方向行（图标、名称、卡片/掌握/正确率、右侧百分比与细进度条） |
| 来源与校验徽标、来源校验页 | `.review-chip` `.review-kind` `.review-source` | 复用 `.chip` 形态的小型胶囊徽标（绿=已校验 / 蓝=已复核 / 玫红=已退役），带 `data-review-status` 与 `title` 说明；来源校验页统计卡、筛选芯片、9 类内容行（图标定宽、标题与数量分行）、来源依据小字与数据来源原则卡 |
| 更新提示与更新记录 | `.update-sheet` `.update-ic` `.update-list` `.update-card` | 底部弹层展示版本/日期/标题/摘要/圆点更新条目与“全部更新记录 / 知道了”双按钮；更新记录页按版本卡片排列并高亮“当前版本”，`.update-list` 也用于来源原则列表 |
| 写作规则提示 | `.write-hints` `.write-sum` `.write-list` | 凹槽浅底提示卡：上方说明“规则检查发现 N 条…”或“没有发现问题”，下方圆点列出可改进项（词数/格式/名词大写/冠词/书信），不使用评判性红绿分色 |
| 提示条 | `.tip` | 柔和蓝浅底 + 内高光，用于每日新词额度、FSRS 说明、TTS 声明等 |
| 对话气泡 | `.bubble-row` `.bubble` `.choice` | 纸感气泡 + 柔和投影；我方为竹绿浅底；头像带纸色描边 |
| 漫画 | `.comic` `.comic-counter` | 24px 圆角卡片、分格切换、毛玻璃计数胶囊 |
| 底部弹层 / 弹窗 / Toast | `.sheet` `.modal` `.toast` | 30px 圆角底部弹层 + 抓取条；背景毛玻璃压暗；Toast 为墨色胶囊（深色主题改为深灰绿底 + 描边） |
| 徽章网格 | `.badge-grid` `.badge-item` | 未解锁灰度 + 进度条 |
| 引导 | `.onboard` `.choice-card` | 全屏构图、熊猫柔光光环与浮动、圆点进度、选中选项卡竹绿浅底 + 柔光外环 |

## 5. 动效与无障碍
- 页面进入 300ms 上浮淡入、反馈气泡弹入、大喇叭播放双环脉冲、熊猫缓慢悬浮、按钮 120–160ms 触感反馈；悬浮/按压均有轻微缩放与阴影变化；1.2.0 增加按钮液态高光/扫光/圆角形变、选项与自评键的按压形变、涟漪扩散与流体云光斑缓慢流动。
- Android 原生触感（`PP.audio.haptic` → 原生 `haptic(kind)`）：轻触（light/tap）、翻页（page）、答对（success 双脉冲）与答错（warn 低沉双脉冲）使用不同的 `VibrationEffect` 波形；勿扰或静音模式自动不振动，设置中也可关闭触感。
- 尊重 `prefers-reduced-motion`，设置中也可关闭动效（`data-reduce-motion`，同时禁用涟漪动画）。
- 文本对比度：主文字 `#2E3A34` 对 `#F7F3EA` 对比度 > 10:1；深色主题同步校验；橙色/竹绿文字使用加深令牌（`--orange-deep` / `--bamboo-deep`）。
- 非颜色编码：正确/错误/锁定同时有图标与文字；冠词始终显示文字。
- 语义与标签：按钮/图标均有中文 `aria-label`；弹层 `role="dialog" aria-modal="true"`；输入框带 `aria-label`；底部导航 `aria-current`。
- 触控：主要操作 ≥ 48dp；按钮 `white-space: nowrap` 防止中文竖排换行；悬浮导航加左右外边距避免拇指误触边缘。
- 无障碍替代：城市地图提供“区域导航（无障碍列表）”；排序题提供可点击词块替代拖拽；锁定与空状态均有文字说明。
- 系统字体缩放：字号设置 90%–140%；WebView 不覆盖系统缩放策略。

## 6. 声音
- 德语发音：优先使用随 APK 内置的离线语音 meSpeak / eSpeak 德语语音（`vendor/mespeak/`，约 1.6 MB，GPLv3），语速按设置 0.55–1.25 映射到 eSpeak speed；内置语音加载中会先排队，加载失败才回退系统 TTS（Android `TextToSpeech` / WebView `speechSynthesis`）。
- 音效：WebAudio 实时合成（成功双音、失败低音、金币音），无音频资源文件。
- 透明标识：引导、设置、工具页、关于与来源页均如实显示当前语音引擎（内置离线语音优先，失败回退系统 TTS），说明合成语音不联网、不等于真人教材录音或专业发音评估。
