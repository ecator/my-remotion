# CoAiPanorama · 分镜说明与视觉资产清单

> **画幅与帧率**：1920×1080 · 30fps · 16:9 横屏
> **转场**：相邻分镜间采用 14 帧（约 0.47 秒）平滑淡入淡出（`<TransitionSeries>`），完全落在配音首尾呼吸静音区内。
> **旁白**：Azure TTS `zh-CN-XiaoyiNeural`（可爱甜美女生声线，按章节切换 `cheerful` / `gentle` / `affectionate` 情感风格）。
> **背景音乐**：Lyria 3.5 生成的悬疑钢琴与暖弦乐纯音乐（`public/CoAiPanorama/audio/bgm.mp3`），配音期间自动闪避、章节卡平滑回升。

## 一、分镜总览

| 序号 | 节点 ID | 所属板块 | 视觉底图 (`public/CoAiPanorama/illustrations/`) | 镜头运动 | 动效信息图 / 覆盖层 |
|---|---|---|---|---|---|
| 0 | `card_intro` | 开篇片头 | `01_deep_sea_title.jpg` | 缓慢推进 | 锁孔徽标 + 主副标题 + 四大模块胶囊 |
| 1 | `seg_01` | 序章 · 深海风暴 | `02_neon_storm_crowd.jpg` | 缓慢推进 | 2023年4月微博热搜风暴动态榜单（#柯哀亲了# 爆 等） |
| 2 | `seg_02` | 序章 · 深海风暴 | `03_deep_sea_rescue.jpg` | 缓慢上移 | 上升水泡 SVG + M26 138亿日元数字跳动 KPI 卡 + 争议链路 |
| 3 | `seg_03` | 序章 · 深海风暴 | `04_detective_dossier_desk.jpg` | 缓慢拉远 | 三大拆解维度路线图（文本叙事 / 创作者意图 / 跨媒介商业逻辑） |
| 4 | `card_ch1` | 第一章片头 | `05_classroom_transfer.jpg` | 缓慢拉远 | `CHAPTER 01` 起源与底色 |
| 5 | `seg_04` | 第一章 · 起源底色 | `05_classroom_transfer.jpg` | 右移平移 | 卷18 File 176 档案卡 + 命名密码解构（V.I. Warshawski ➔ Irene Adler） |
| 6 | `seg_05` | 第一章 · 起源底色 | `06_victorian_london_holmes.jpg` | 缓慢推进 | 福尔摩斯×艾琳·艾德勒 vs 柯南×灰原哀 文学互文双卡对照 |
| 7 | `seg_06` | 第一章 · 起源底色 | `07_aptx_secret_lab.jpg` | 缓慢拉远 | APTX-4869 矢量胶囊 + 双向秘密绑定极端排他场域卡 |
| 8 | `seg_07` | 第一章 · 起源底色 | `08_rain_glasses_promise.jpg` | 左移平移 | 《与黑衣组织的再会》台词卡 + 追踪眼镜 / 共犯 / 相棒三标签 |
| 9 | `card_ch2` | 第二章片头 | `11_mystery_train_moonlight.jpg` | 缓慢拉远 | `CHAPTER 02` 叙事演进与现状 |
| 10 | `seg_08` | 第二章 · 叙事演进 | `03_deep_sea_rescue.jpg`（绯红暗调） | 缓慢拉远 | 三阶段时间轴（高亮 阶段一：初期卷18-35 同病相怜的救赎期） |
| 11 | `seg_09` | 第二章 · 叙事演进 | `10_sunny_soccer_warmth.jpg` | 左移平移 | 三阶段时间轴（高亮 阶段二：中期卷36-70 日常融化与克制守护）+ 悲剧美感注记 |
| 12 | `seg_10` | 第二章 · 叙事演进 | `11_mystery_train_moonlight.jpg` | 右移平移 | 三阶段时间轴（高亮 阶段三：后期卷71至今 绝对默契的命运搭档） |
| 13 | `seg_11` | 第二章 · 叙事演进 | `12_submarine_turmoil.jpg` | 缓慢推进 | 2023《黑铁的鱼影》天平倾斜动效 SVG（战友与恋人平衡被打破） |
| 14 | `card_ch3` | 第三章片头 | `13_cinema_ip_empire.jpg` | 缓慢拉远 | `CHAPTER 03` 深层剖析：商业逻辑 |
| 15 | `seg_12` | 第三章 · 商业逻辑 | `13_cinema_ip_empire.jpg` | 左移平移 | M22–M26 日本本土票房柱状图（138.8亿新高）+ 主线叙事缝隙对比卡 |
| 16 | `seg_13` | 第三章 · 商业逻辑 | `14_retail_ut_store.jpg` | 缓慢推进 | 2023 优衣库 UT 联名 T 恤天猫销量对比条形图（柯哀 2-3 万+ vs 新兰数倍差距） |
| 17 | `seg_14` | 第三章 · 商业逻辑 | `14_retail_ut_store.jpg` | 缓慢拉远 | 商业流量变现四步飞轮（情绪张力 ➔ 阵营“随份子” ➔ 声量爆发 ➔ 周边收割） |
| 18 | `seg_15` | 第三章 · 商业逻辑 | `15_media_spotlight_critique.jpg` | 右移平移 | CCTV-6《今日影评》大字评述卡：“柯南是侦探，不是花花公子” |
| 19 | `card_ch4` | 第四章片头 | `16_beach_sunset_freedom.jpg` | 缓慢拉远 | `CHAPTER 04` 结语与归宿 |
| 20 | `seg_16` | 第四章 · 角色救赎 | `16_beach_sunset_freedom.jpg` | 左移平移 | 暖日落色调灰原哀独立成长三柱卡片 |
| 21 | `seg_17` | 第四章 · 角色救赎 | `16_beach_sunset_freedom.jpg` | 缓慢推进 | 青山刚昌访谈居中金句卡：“出乎所有人的意料” |
| 22 | `seg_18` | 第四章 · 角色救赎 | `17_keyhole_vol18_finale.jpg` | 缓慢上移 | 单行本第 18 卷经典锁孔定格 SVG + 终极独立新生结语卡与平滑淡出 |

## 二、安全版式布局（1920×1080）

- **顶部章节进度导轨**（`top: 28px`, 高度 ~46px）：展示 `DOSSIER // COAI-30Y`、5 大章节实时进度胶囊及当前时间码，片头与片尾自动隐退。
- **中间主视觉安全区**（`y: 120px – 890px`）：全画幅 16:9 原创插画配合定向暗角遮罩，确保信息图卡片与插画主体互不遮挡。
- **底部同步中文字幕条**（`bottom: 42px`, 最大宽 `1520px`, 33px 思源黑体加粗）：单行短句精确匹配每句配音毫秒时间戳，无行首标点、无遮挡溢出。
