// Auto-generated from docs/HigurashiTimeline/script.md & synced to narration.mp3 waveform (1ms precision)
export const FPS = 30;
export const TOTAL_DURATION_MS = 2866512;
export const TOTAL_DURATION_FRAMES = 86010;

export type SceneMood = "daily" | "mystery" | "horror" | "revelation" | "climax" | "healing";
export type KenBurnsType = "zoomIn" | "zoomOut" | "panLeft" | "panRight" | "zoomInFast";

export interface ChapterSummary {
  title: string;
  debunked: string[];
  unlocked: string[];
  remaining: string;
}

export interface ChapterItem {
  id: string;
  index: number;
  code: string;
  title: string;
  subtitle: string;
  era: string;
  pairedArc: string;
  accent: string;
  startMs: number;
  endMs: number;
  startFrame: number;
  bumperEndFrame: number;
  summaryStartFrame: number | null;
  summaryEndFrame: number | null;
  endFrame: number;
  summary: ChapterSummary | null;
}

export interface SceneItem {
  imgNum: number;
  image: string;
  chapterId: string;
  era: string;
  tag: string;
  mood: SceneMood;
  kenBurns: KenBurnsType;
  startMs: number;
  endMs: number;
  startFrame: number;
  endFrame: number;
}

export interface CaptionCue {
  text: string;
  startMs: number;
  endMs: number;
  sceneImg: number;
  chapterId: string;
}

export const CHAPTERS: ChapterItem[] = [
  {
    "id": "ch0",
    "index": 0,
    "code": "PROLOGUE",
    "title": "昭和58年6月的死循环",
    "subtitle": "蝉鸣声中的世界线迷宫",
    "era": "SHOWA 58 · 1983.06",
    "pairedArc": "序章 · 悬念总起",
    "accent": "#E11D48",
    "startMs": 2607,
    "endMs": 134333,
    "startFrame": 78,
    "bumperEndFrame": 78,
    "summaryStartFrame": null,
    "summaryEndFrame": null,
    "endFrame": 4030,
    "summary": null
  },
  {
    "id": "ch1",
    "index": 1,
    "code": "CHAPTER 01",
    "title": "鬼隐篇 × 罪灭篇",
    "subtitle": "「全员恶鬼」的幻觉与疑神疑鬼的牢笼",
    "era": "SHOWA 58 · 1983.06",
    "pairedArc": "出题：鬼隐篇 ⇄ 解题：罪灭篇",
    "accent": "#F97316",
    "startMs": 134333,
    "endMs": 674767,
    "startFrame": 4030,
    "bumperEndFrame": 4104,
    "summaryStartFrame": 20112,
    "summaryEndFrame": 20243,
    "endFrame": 20243,
    "summary": {
      "title": "第一层解密结算 · 鬼隐 × 罪灭",
      "debunked": [
        "推翻「灵异鬼附身」与「礼奈/魅音合谋暗杀圭一」假说",
        "牡丹饼藏针与致命毒针管，实为辣椒酱与惩罚游戏马克笔"
      ],
      "unlocked": [
        "锁定神秘精神异变：孤立与高压诱发极端被害妄想、幻听与抓喉自尽",
        "证明坦诚沟通与跨世界记忆碎片可打破「疑心暗鬼」死局"
      ],
      "remaining": "礼奈获救后富竹仍惨死、全村仍覆灭；园崎御三家究竟是不是幕后黑手？"
    }
  },
  {
    "id": "ch2",
    "index": 2,
    "code": "CHAPTER 02",
    "title": "绵流篇 × 目明篇",
    "subtitle": "双生姐妹的刺青错位与背锅的御三家",
    "era": "SHOWA 57–58 · 1982–1983",
    "pairedArc": "出题：绵流篇 ⇄ 解题：目明篇",
    "accent": "#10B981",
    "startMs": 674767,
    "endMs": 1137200,
    "startFrame": 20243,
    "bumperEndFrame": 20317,
    "summaryStartFrame": 33985,
    "summaryEndFrame": 34116,
    "endFrame": 34116,
    "summary": {
      "title": "第二层解密结算 · 绵流 × 目明",
      "debunked": [
        "推翻「园崎家主谋连环作祟」与「魅音诈尸行凶」假说",
        "绵流祭后行凶的「魅音」，实为扎起高马尾顶替身份的姐姐园崎诗音"
      ],
      "unlocked": [
        "双生姐妹幼年调包刺青命运错位；诗音因北条悟史失踪发狂复仇",
        "园崎本家仅虚张声势背锅，对历年真凶一无所知"
      ],
      "remaining": "11岁古手梨花为何持针管自尽？鹰野焦尸为何早于祭典24小时死亡？"
    }
  },
  {
    "id": "ch3",
    "index": 3,
    "code": "CHAPTER 03",
    "title": "祟杀篇 × 皆杀篇",
    "subtitle": "不在场证明诡计、灭村毒气与百年轮回巫女",
    "era": "SHOWA 58 · 1983.06",
    "pairedArc": "出题：祟杀篇 ⇄ 解题：皆杀篇",
    "accent": "#8B5CF6",
    "startMs": 1137200,
    "endMs": 1664833,
    "startFrame": 34116,
    "bumperEndFrame": 34190,
    "summaryStartFrame": 49814,
    "summaryEndFrame": 49945,
    "endFrame": 49945,
    "summary": {
      "title": "第三层解密结算 · 祟杀 × 皆杀",
      "debunked": [
        "推翻「铁平死而复生」与「火山毒气自然灾害」伪装",
        "空坑系山狗部队连夜转移尸体；祭典证词系全班善意伪造不在场证明"
      ],
      "unlocked": [
        "古手梨花与神明羽入百年轮回；锁定「雏见泽症候群 L1–L5」机制",
        "真凶揭晓：入江诊所护士鹰野三四指挥黑衣部队「山狗」实施毒气灭村"
      ],
      "remaining": "鹰野三四为何执念屠村？昭和53至58年历年作祟的完整真相与破局之道是什么？"
    }
  },
  {
    "id": "ch4",
    "index": 4,
    "code": "CHAPTER 04",
    "title": "昭和53–58年编年史 & 暇溃 × 祭囃",
    "subtitle": "弑神者的执念、六年真相总复盘与奇迹破局",
    "era": "SHOWA 53–58 · 1978–1983",
    "pairedArc": "出题：暇溃篇 ⇄ 终局：祭囃篇",
    "accent": "#FACC15",
    "startMs": 1664833,
    "endMs": 2128133,
    "startFrame": 49945,
    "bumperEndFrame": 50019,
    "summaryStartFrame": 63694,
    "summaryEndFrame": 63844,
    "endFrame": 63844,
    "summary": {
      "title": "第四层解密结算 · 本篇八章完美闭环",
      "debunked": [
        "1980沙都子L5推父母坠崖；1982北条悟史未死，被入江秘密藏于地下隔离室救治",
        "1983鹰野以岐阜无名焦尸假死、以H173毒杀富竹并捏造48小时狂暴假说"
      ],
      "unlocked": [
        "羽入实体化转学+赤坂卫归来，以「梨花已死48小时」假情报瓦解终末作战",
        "梨花静止时间亲手接住子弹，冲破昭和58年6月百年死循环"
      ],
      "remaining": "逃出1983之后，长大成人的少女们，真的能永远走在同一条未来道路上吗？"
    }
  },
  {
    "id": "ch5",
    "index": 5,
    "code": "CHAPTER 05",
    "title": "寒蝉·业 × 寒蝉·卒",
    "subtitle": "1983–1988双生魔女轮回、四大骗篇与真正「毕业」",
    "era": "SHOWA 58–63 · 1983–1988",
    "pairedArc": "续作：业（四重骗篇）⇄ 卒（四重明篇+神乐）",
    "accent": "#EF4444",
    "startMs": 2128133,
    "endMs": 2866512,
    "startFrame": 63844,
    "bumperEndFrame": 63918,
    "summaryStartFrame": 85773,
    "summaryEndFrame": 85917,
    "endFrame": 86010,
    "summary": {
      "title": "终极解密结算 · 1978–1988 十年因果闭合",
      "debunked": [
        "《业》四大惨剧并非旧病自然复发，而是魔女沙都子盗取H173与手枪精准投毒操纵",
        "礼奈、魅音、大石依次被注射发狂，连悔改的铁平与自首的鹰野亦沦为棋子"
      ],
      "unlocked": [
        "1987圣露琪亚分歧引发1988艾乌阿赐权，沙都子为锁住梨花重开百年地狱",
        "羽入持鬼狩柳樱斩裂艾乌阿银角，双少女溪滩和解、1987春樱车站各自奔赴未来"
      ],
      "remaining": "本篇教会我们信任与打破猜疑；业/卒教会我们放手与尊重不同的成长道路。"
    }
  }
];

export const SCENES: SceneItem[] = [
  {
    "imgNum": 1,
    "image": "HigurashiTimeline/img_01.jpg",
    "chapterId": "ch0",
    "era": "SHOWA 58 · 1983.06",
    "tag": "雏见泽村 · 盛夏黄昏",
    "mood": "daily",
    "kenBurns": "zoomIn",
    "startMs": 2607,
    "endMs": 52445,
    "startFrame": 78,
    "endFrame": 1573
  },
  {
    "imgNum": 2,
    "image": "HigurashiTimeline/img_02.jpg",
    "chapterId": "ch0",
    "era": "FRAGMENT SEA · 碎片之海",
    "tag": "百年轮回的平行迷宫",
    "mood": "mystery",
    "kenBurns": "zoomOut",
    "startMs": 52445,
    "endMs": 134333,
    "startFrame": 1573,
    "endFrame": 4030
  },
  {
    "imgNum": 3,
    "image": "HigurashiTimeline/img_03.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 鬼隐篇",
    "tag": "分校社团 · 晴朗日常",
    "mood": "daily",
    "kenBurns": "panRight",
    "startMs": 136800,
    "endMs": 218414,
    "startFrame": 4104,
    "endFrame": 6552
  },
  {
    "imgNum": 4,
    "image": "HigurashiTimeline/img_04.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 鬼隐篇",
    "tag": "疑心骤起 · 「骗人！」",
    "mood": "horror",
    "kenBurns": "zoomInFast",
    "startMs": 218414,
    "endMs": 317122,
    "startFrame": 6552,
    "endFrame": 9514
  },
  {
    "imgNum": 5,
    "image": "HigurashiTimeline/img_05.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 鬼隐篇",
    "tag": "L5被害妄想 · 深夜防卫",
    "mood": "horror",
    "kenBurns": "panLeft",
    "startMs": 317122,
    "endMs": 397269,
    "startFrame": 9514,
    "endFrame": 11918
  },
  {
    "imgNum": 6,
    "image": "HigurashiTimeline/img_06.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 罪灭篇",
    "tag": "视角翻转 · 垃圾山暴雨",
    "mood": "mystery",
    "kenBurns": "zoomIn",
    "startMs": 397269,
    "endMs": 523689,
    "startFrame": 11918,
    "endFrame": 15711
  },
  {
    "imgNum": 7,
    "image": "HigurashiTimeline/img_07.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 罪灭篇",
    "tag": "屋顶决斗 · 打破恶魔剧本",
    "mood": "climax",
    "kenBurns": "zoomOut",
    "startMs": 523689,
    "endMs": 674767,
    "startFrame": 15711,
    "endFrame": 20243
  },
  {
    "imgNum": 8,
    "image": "HigurashiTimeline/img_08.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 绵流篇",
    "tag": "Angel Mort · 邂逅诗音",
    "mood": "daily",
    "kenBurns": "panRight",
    "startMs": 677233,
    "endMs": 741978,
    "startFrame": 20317,
    "endFrame": 22259
  },
  {
    "imgNum": 9,
    "image": "HigurashiTimeline/img_09.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 绵流篇",
    "tag": "禁忌之夜 · 潜入祭具殿",
    "mood": "mystery",
    "kenBurns": "zoomIn",
    "startMs": 741978,
    "endMs": 854545,
    "startFrame": 22259,
    "endFrame": 25636
  },
  {
    "imgNum": 10,
    "image": "HigurashiTimeline/img_10.jpg",
    "chapterId": "ch2",
    "era": "1982.06 · 目明篇回忆",
    "tag": "昭和57年 · 悟史与诗音",
    "mood": "daily",
    "kenBurns": "panLeft",
    "startMs": 854545,
    "endMs": 950750,
    "startFrame": 25636,
    "endFrame": 28522
  },
  {
    "imgNum": 11,
    "image": "HigurashiTimeline/img_11.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 目明篇",
    "tag": "真相揭穿 · 地下石牢掉包",
    "mood": "horror",
    "kenBurns": "zoomInFast",
    "startMs": 950750,
    "endMs": 1017713,
    "startFrame": 28522,
    "endFrame": 30531
  },
  {
    "imgNum": 12,
    "image": "HigurashiTimeline/img_12.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 目明篇",
    "tag": "百年梨花 · 针管奇袭对峙",
    "mood": "horror",
    "kenBurns": "panRight",
    "startMs": 1017713,
    "endMs": 1137200,
    "startFrame": 30531,
    "endFrame": 34116
  },
  {
    "imgNum": 13,
    "image": "HigurashiTimeline/img_13.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 祟杀篇",
    "tag": "暴雨山路 · 埋尸夜遇鹰野",
    "mood": "mystery",
    "kenBurns": "zoomIn",
    "startMs": 1139667,
    "endMs": 1263949,
    "startFrame": 34190,
    "endFrame": 37918
  },
  {
    "imgNum": 14,
    "image": "HigurashiTimeline/img_14.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 祟杀篇",
    "tag": "不可能犯罪 · 掘墓空坑",
    "mood": "horror",
    "kenBurns": "zoomOut",
    "startMs": 1263949,
    "endMs": 1334193,
    "startFrame": 37918,
    "endFrame": 40026
  },
  {
    "imgNum": 15,
    "image": "HigurashiTimeline/img_15.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 皆杀篇",
    "tag": "终极底牌 · 梨花与神明羽入",
    "mood": "revelation",
    "kenBurns": "panLeft",
    "startMs": 1334193,
    "endMs": 1441713,
    "startFrame": 40026,
    "endFrame": 43251
  },
  {
    "imgNum": 16,
    "image": "HigurashiTimeline/img_16.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 皆杀篇",
    "tag": "时间静止 · 黑衣真凶鹰野三四",
    "mood": "climax",
    "kenBurns": "zoomInFast",
    "startMs": 1441713,
    "endMs": 1567711,
    "startFrame": 43251,
    "endFrame": 47031
  },
  {
    "imgNum": 17,
    "image": "HigurashiTimeline/img_17.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 皆杀篇解密",
    "tag": "终末作战 · 伪造火山毒气",
    "mood": "horror",
    "kenBurns": "panRight",
    "startMs": 1567711,
    "endMs": 1664833,
    "startFrame": 47031,
    "endFrame": 49945
  },
  {
    "imgNum": 18,
    "image": "HigurashiTimeline/img_18.jpg",
    "chapterId": "ch4",
    "era": "SHOWA 53–58 · 鹰野前史",
    "tag": "高野一二三笔记 · 成神执念",
    "mood": "revelation",
    "kenBurns": "zoomIn",
    "startMs": 1667300,
    "endMs": 1794539,
    "startFrame": 50019,
    "endFrame": 53836
  },
  {
    "imgNum": 19,
    "image": "HigurashiTimeline/img_19.jpg",
    "chapterId": "ch4",
    "era": "1978.06 · 暇溃篇",
    "tag": "昭和53年 · 展望台死亡预言",
    "mood": "mystery",
    "kenBurns": "panLeft",
    "startMs": 1794539,
    "endMs": 1916493,
    "startFrame": 53836,
    "endFrame": 57495
  },
  {
    "imgNum": 20,
    "image": "HigurashiTimeline/img_20.jpg",
    "chapterId": "ch4",
    "era": "1982–1983 · 第四作祟真相",
    "tag": "诊所地下 · 沉睡的北条悟史",
    "mood": "revelation",
    "kenBurns": "zoomIn",
    "startMs": 1916493,
    "endMs": 1991943,
    "startFrame": 57495,
    "endFrame": 59758
  },
  {
    "imgNum": 21,
    "image": "HigurashiTimeline/img_21.jpg",
    "chapterId": "ch4",
    "era": "1983.06 · 祭囃篇",
    "tag": "后山决战 · 羽入实体化破敌",
    "mood": "climax",
    "kenBurns": "zoomOut",
    "startMs": 1991943,
    "endMs": 2128133,
    "startFrame": 59758,
    "endFrame": 63844
  },
  {
    "imgNum": 22,
    "image": "HigurashiTimeline/img_22.jpg",
    "chapterId": "ch4",
    "era": "1983.06.23 · 祭囃篇终幕",
    "tag": "奇迹破局 · 金色绵流溪畔",
    "mood": "healing",
    "kenBurns": "panRight",
    "startMs": 2123133,
    "endMs": 2123133,
    "startFrame": 63694,
    "endFrame": 63694
  },
  {
    "imgNum": 23,
    "image": "HigurashiTimeline/img_23.jpg",
    "chapterId": "ch5",
    "era": "1987 · 乡坏篇",
    "tag": "圣露琪亚学园 · 挚友裂痕",
    "mood": "mystery",
    "kenBurns": "panLeft",
    "startMs": 2130600,
    "endMs": 2267083,
    "startFrame": 63918,
    "endFrame": 68012
  },
  {
    "imgNum": 24,
    "image": "HigurashiTimeline/img_24.jpg",
    "chapterId": "ch5",
    "era": "1988 · 乡坏篇",
    "tag": "碎片神域 · 艾乌阿赐予轮回",
    "mood": "revelation",
    "kenBurns": "zoomIn",
    "startMs": 2267083,
    "endMs": 2377480,
    "startFrame": 68012,
    "endFrame": 71324
  },
  {
    "imgNum": 25,
    "image": "HigurashiTimeline/img_25.jpg",
    "chapterId": "ch5",
    "era": "1983 · 业/卒核心手法",
    "tag": "魔女沙都子 · 盗取H173与左轮",
    "mood": "horror",
    "kenBurns": "zoomInFast",
    "startMs": 2377480,
    "endMs": 2512933,
    "startFrame": 71324,
    "endFrame": 75388
  },
  {
    "imgNum": 26,
    "image": "HigurashiTimeline/img_26.jpg",
    "chapterId": "ch5",
    "era": "1983 · 祟骗 × 祟明篇",
    "tag": "悔改的铁平 · 枪杀人性自我",
    "mood": "horror",
    "kenBurns": "zoomOut",
    "startMs": 2512933,
    "endMs": 2575192,
    "startFrame": 75388,
    "endFrame": 77256
  },
  {
    "imgNum": 27,
    "image": "HigurashiTimeline/img_27.jpg",
    "chapterId": "ch5",
    "era": "1983 · 猫骗 × 神乐篇",
    "tag": "夕阳教室 · 双生魔女红瞳对峙",
    "mood": "climax",
    "kenBurns": "zoomIn",
    "startMs": 2575192,
    "endMs": 2661169,
    "startFrame": 77256,
    "endFrame": 79835
  },
  {
    "imgNum": 28,
    "image": "HigurashiTimeline/img_28.jpg",
    "chapterId": "ch5",
    "era": "FRAGMENT SEA · 神乐篇",
    "tag": "鬼狩柳樱决战 · 斩裂银色神角",
    "mood": "climax",
    "kenBurns": "zoomOut",
    "startMs": 2661169,
    "endMs": 2705164,
    "startFrame": 79835,
    "endFrame": 81155
  },
  {
    "imgNum": 29,
    "image": "HigurashiTimeline/img_29.jpg",
    "chapterId": "ch5",
    "era": "1988 · 神乐篇和解",
    "tag": "夕阳浅溪 · 褪去红瞳相视而笑",
    "mood": "healing",
    "kenBurns": "panRight",
    "startMs": 2705164,
    "endMs": 2768473,
    "startFrame": 81155,
    "endFrame": 83054
  },
  {
    "imgNum": 30,
    "image": "HigurashiTimeline/img_30.jpg",
    "chapterId": "ch5",
    "era": "1987春 · 真正毕业",
    "tag": "樱花车站 · 各自奔赴未来",
    "mood": "healing",
    "kenBurns": "zoomOut",
    "startMs": 2768473,
    "endMs": 2866512,
    "startFrame": 83054,
    "endFrame": 85995
  }
];

export const CAPTIONS: CaptionCue[] = [
  {
    "text": "昭和五十八年，也就是公元一九八三年，六月。",
    "startMs": 2607,
    "endMs": 7595,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "在日本鹿骨县深山之中，坐落着一个人口不足两千人的偏僻村落——雏见泽。",
    "startMs": 8468,
    "endMs": 16002,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "白天，这里是蝉鸣阵阵、溪水潺潺的世外桃源；",
    "startMs": 16872,
    "endMs": 22116,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "放学后的单间木造教室里，",
    "startMs": 22735,
    "endMs": 25390,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "少年前原圭一正和四名性格各异的少女围坐在一起，",
    "startMs": 26008,
    "endMs": 31038,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "玩着热闹非凡的社团桌游。",
    "startMs": 31673,
    "endMs": 34390,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "然而，只要日历翻过六月中旬一年一度的传统祭典“绵流祭”，",
    "startMs": 35300,
    "endMs": 41478,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "这幅温馨明快的夏日画卷，就会在短短几天之内急转直下，",
    "startMs": 42130,
    "endMs": 48130,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "坠入万劫不复的血色深渊。",
    "startMs": 48771,
    "endMs": 51623,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "最诡异的是——每当一场惨剧以死亡画上句号，",
    "startMs": 52745,
    "endMs": 57559,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "时间却仿佛被一只看不见的手强行拨回六月初。",
    "startMs": 58193,
    "endMs": 63158,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "在下一个六月里，昨天还举起柴刀的少女变得温柔善良，",
    "startMs": 64044,
    "endMs": 69206,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "上一轮无辜惨死的伙伴却成了持刀行凶的恶鬼；",
    "startMs": 69815,
    "endMs": 74764,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "有时候凶手像是村里的黑道家族，有时候又像是神明降下的灭世毒气。",
    "startMs": 75378,
    "endMs": 82866,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "从二零零二年龙骑士零七发表原作，到经典动画《无印》与《解》，",
    "startMs": 83729,
    "endMs": 90295,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "再到二零二零年官方续作《寒蝉鸣泣之时·业》与《卒》，",
    "startMs": 90899,
    "endMs": 97053,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "无数观众在初看时都会被庞杂的平行篇章绕得晕头转向。",
    "startMs": 97651,
    "endMs": 103727,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "今天这期视频，",
    "startMs": 104627,
    "endMs": 106389,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "我们就按照“表里篇章配对解密”结合“官方编年史时间轴”的顺序，",
    "startMs": 106974,
    "endMs": 113109,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "像剥洋葱一样，一层一层推翻作品布下的所有烟雾弹——",
    "startMs": 113733,
    "endMs": 119227,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "从昭和五十三年的水坝战争，一路解密到昭和六十三年的双生魔女决战，",
    "startMs": 119853,
    "endMs": 127142,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "带你一次性彻底看懂《寒蝉鸣泣之时》跨越十年的全部真相！",
    "startMs": 127776,
    "endMs": 134025,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "让我们先从整个故事的第一组表里对照篇章——",
    "startMs": 136910,
    "endMs": 141198,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "《鬼隐篇》与《罪灭篇》开始说起。",
    "startMs": 141834,
    "endMs": 145222,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "这一组篇章要解开的第一个核心谜题是：为什么原本亲密无间的挚友，",
    "startMs": 145866,
    "endMs": 152668,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "会突然变成索命的恶鬼？",
    "startMs": 153287,
    "endMs": 156000,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "在出题篇《鬼隐篇》里，城里少年前原圭一刚刚转学到雏见泽分校一个月。",
    "startMs": 156864,
    "endMs": 163762,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "班长园崎魅音豪爽大方，同龄少女龙宫礼奈温柔体贴、",
    "startMs": 164642,
    "endMs": 170442,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "看到可爱的东西就会两眼放光喊着“好可爱，想带回家”，",
    "startMs": 171071,
    "endMs": 176695,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "再加上爱设陷阱捉弄人的金发学妹北条沙都子，",
    "startMs": 177301,
    "endMs": 182065,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "以及古手神社的小巫女古手梨花，五个人组成了放学后的游戏社团。",
    "startMs": 182695,
    "endMs": 189517,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "转折点发生在圭一偶然从外来摄影师富竹次郎口中，",
    "startMs": 190379,
    "endMs": 195852,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "听说五年前村里为了反抗政府修建水坝，",
    "startMs": 196468,
    "endMs": 200849,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "曾发生过一起残忍的工地监督分尸杀人案。",
    "startMs": 201486,
    "endMs": 205901,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "当圭一向礼奈和魅音打听这件事时，两个女孩却异口同声地矢口否认，",
    "startMs": 206522,
    "endMs": 213641,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "声称村里从来没有发生过这种事。",
    "startMs": 214258,
    "endMs": 217592,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "紧接着，绵流祭当晚，",
    "startMs": 218714,
    "endMs": 221093,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "摄影师富竹次郎竟然在路边用指甲活生生抓破自己的喉咙惨死，",
    "startMs": 221710,
    "endMs": 228430,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "同行的诊所护士鹰野三四离奇失踪！",
    "startMs": 229037,
    "endMs": 232913,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "村里盛传，这是守护神“御社神大人作祟”——连续五年，",
    "startMs": 233770,
    "endMs": 239200,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "每逢绵流祭当晚，必定有一人惨死、一人像被鬼抓走一样人间蒸发，",
    "startMs": 239823,
    "endMs": 246658,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "也就是所谓的“鬼隐”。",
    "startMs": 247280,
    "endMs": 249307,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "老刑警大石藏人私下找到圭一，告诉他一个毛骨悚然的事实：",
    "startMs": 250171,
    "endMs": 256182,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "过去四年作祟的受害者，",
    "startMs": 256808,
    "endMs": 259409,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "全部和圭一身边那四个女孩有着千丝万缕的联系；",
    "startMs": 260011,
    "endMs": 264944,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "而且去年这个时候，社团里原本还有一个名叫北条悟史的少年，",
    "startMs": 265589,
    "endMs": 271534,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "也是在怀疑自己被人跟踪后神秘失踪的！",
    "startMs": 272181,
    "endMs": 276058,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "恐惧的种子一旦种下，日常的每一处细节都开始变形。",
    "startMs": 276934,
    "endMs": 282346,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "当圭一对朋友隐瞒了自己和大石警官接触的事，放学路上，",
    "startMs": 283218,
    "endMs": 288769,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "平时温柔的礼奈突然停下脚步，上半张脸沉入死寂的阴影，",
    "startMs": 289400,
    "endMs": 295623,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "用冰冷刺骨的声音吼出了那句贯穿全剧的名台词——“骗人！（嘘だ！！）”",
    "startMs": 296312,
    "endMs": 302107,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "几天后圭一称病请假在家，礼奈和魅音探望他并留下了一盒亲手做的牡丹饼。",
    "startMs": 302995,
    "endMs": 310596,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "圭一咬开牡丹饼，竟然在里面吃出了一根锋利的缝衣针！",
    "startMs": 311254,
    "endMs": 316329,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "彻底崩溃的圭一从学校储物柜里翻出失踪少年北条悟史留下的木头棒球棍防身。",
    "startMs": 317422,
    "endMs": 325452,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "他看到礼奈提着厚重的日式方头柴刀在雨中尾随自己；",
    "startMs": 326076,
    "endMs": 331528,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "直到最后一夜，礼奈和魅音闯进他的房间将他按倒，",
    "startMs": 332148,
    "endMs": 337723,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "魅音从口袋里掏出一支针管，笑着说要给他执行和富竹一样的惩罚。",
    "startMs": 338361,
    "endMs": 344969,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "极度恐慌的圭一挥舞木球棒，把礼奈和魅音双双活活打死在血泊之中！",
    "startMs": 345863,
    "endMs": 352965,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "随后他逃进深夜的公用电话亭，觉得御社神就贴在自己背后，",
    "startMs": 353567,
    "endMs": 359576,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "一边向大石警官嘶吼，一边用双手疯狂抓烂了自己的喉咙气绝身亡。",
    "startMs": 360198,
    "endMs": 367021,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "单看《鬼隐篇》，百分之九十的观众都会得出第一个猜想：",
    "startMs": 367890,
    "endMs": 373306,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "雏见泽是个全员邪教的恐怖村落，礼奈和魅音都是被御社神附体、",
    "startMs": 373958,
    "endMs": 380679,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "合伙谋杀圭一的魔女。",
    "startMs": 381312,
    "endMs": 383704,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "然而，真是这样吗？",
    "startMs": 384614,
    "endMs": 386805,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "当我们翻开与它配对的解题篇《罪灭篇》，真相会让你瞬间脊背发凉，",
    "startMs": 387450,
    "endMs": 394046,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "继而泪流满面。",
    "startMs": 394694,
    "endMs": 396464,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "在《罪灭篇》这一个平行世界里，主视角切换到了龙宫礼奈身上。",
    "startMs": 397569,
    "endMs": 404032,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "原来，礼奈并不是什么邪教魔女，而是一个背负着沉重家庭创伤的女孩。",
    "startMs": 404925,
    "endMs": 411945,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "几年前她随母亲搬离雏见泽后父母婚变，",
    "startMs": 412602,
    "endMs": 416967,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "礼奈在极度自责与精神崩溃中产生过“血管里爬满蛆虫”的可怕幻觉，",
    "startMs": 417625,
    "endMs": 424516,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "割腕自残时仿佛听见御社神劝她回到故乡，回村后精神才奇迹般康复。",
    "startMs": 425143,
    "endMs": 432411,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "在这个六月，",
    "startMs": 433322,
    "endMs": 434683,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "为了保护老实的父亲不被坏女人间宫律子及其同伙北条铁平用“仙人跳”骗光家产，",
    "startMs": 435308,
    "endMs": 443181,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "礼奈在垃圾山反抗时失手杀死了律子，又用柴刀劈死了上门勒索的铁平。",
    "startMs": 443795,
    "endMs": 450861,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "当圭一、魅音、梨花和沙都子偶然在垃圾山撞见藏尸袋时，",
    "startMs": 451736,
    "endMs": 458390,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "朋友们非但没有报警或变成恶鬼，反而紧紧握住礼奈颤抖的双手，",
    "startMs": 459025,
    "endMs": 465630,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "发誓共同替她隐瞒罪行、一起去山林深处掩埋尸体！",
    "startMs": 466230,
    "endMs": 471679,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "可悲剧在于，几天后礼奈偶然遇到了护士鹰野三四，",
    "startMs": 472553,
    "endMs": 477701,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "拿到了鹰野编写的神秘调查笔记《三十四号文档》。笔记里宣称：",
    "startMs": 478330,
    "endMs": 484710,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "御社神信仰背后隐藏着远古外星寄生虫与村中御三家的惊天阴谋！",
    "startMs": 485348,
    "endMs": 492176,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "随后，魅音为了防止林业施工挖出尸体，",
    "startMs": 493023,
    "endMs": 497332,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "好心派园崎家的人悄悄转移了埋尸地点；",
    "startMs": 497956,
    "endMs": 502042,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "可在已经开始脖子发痒、听见诡异脚步声的礼奈眼里，",
    "startMs": 502670,
    "endMs": 507872,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "这成了“魅音背叛自己、派黑道灭口”的铁证！",
    "startMs": 508504,
    "endMs": 512721,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "礼奈一步步滑向疯狂，最终带着满桶汽油、",
    "startMs": 513365,
    "endMs": 518029,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "定时炸弹与柴刀劫持了整座雏见泽分校！",
    "startMs": 518650,
    "endMs": 522868,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "就在这剑拔弩张的绝境中，全剧第一个跨世界线的奇迹诞生了——",
    "startMs": 523989,
    "endMs": 530075,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "面对指责自己隐瞒过往、拒绝相信任何朋友的礼奈，",
    "startMs": 530928,
    "endMs": 536122,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "前原圭一脑海中突然如闪电般劈开了《鬼隐篇》的记忆碎片！",
    "startMs": 536772,
    "endMs": 542753,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "他想起来了！",
    "startMs": 543617,
    "endMs": 545011,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "在那个血腥的世界里，礼奈每天放学陪他回家、冒雨给他做饭、",
    "startMs": 545617,
    "endMs": 551515,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "哪怕提着柴刀追赶他，其实全是因为看出他精神异常、",
    "startMs": 552145,
    "endMs": 557771,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "想把他从和悟史一样的崩溃边缘拉回来！",
    "startMs": 558382,
    "endMs": 562089,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "魅音送来的牡丹饼里根本没有缝衣针——",
    "startMs": 562951,
    "endMs": 566478,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "那只是魅音恶作剧加了一点辣椒酱，",
    "startMs": 567120,
    "endMs": 570678,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "是陷入重度被害妄想的圭一自己产生了幻觉！",
    "startMs": 571370,
    "endMs": 575960,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "而最后一夜魅音掏出来的更不是毒针管，",
    "startMs": 576634,
    "endMs": 580660,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "仅仅是社团惩罚游戏用来在他衣服上涂鸦的马克笔！",
    "startMs": 581306,
    "endMs": 586171,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "在拆除屋顶炸弹后的月光下，",
    "startMs": 587041,
    "endMs": 590100,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "圭一举起木球棒与手持柴刀的礼奈展开了一场赌上信任的决斗，",
    "startMs": 590715,
    "endMs": 596622,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "最终用一句“我已经打破恶魔的剧本了”将痛哭失声的礼奈紧紧拥入怀中。",
    "startMs": 597262,
    "endMs": 603913,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "【第一层解密拼图，正式锁定】：",
    "startMs": 604772,
    "endMs": 608079,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "《鬼隐篇》与《罪灭篇》就像一面镜子的正反两面——",
    "startMs": 608942,
    "endMs": 613848,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "在《鬼隐篇》发狂的是圭一，在《罪灭篇》发狂的是礼奈。",
    "startMs": 614504,
    "endMs": 620508,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "这彻底推翻了“灵异鬼附身”和“朋友谋害论”！",
    "startMs": 621375,
    "endMs": 625344,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "真正把少年少女变成恶鬼的，",
    "startMs": 625972,
    "endMs": 629188,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "是一种会让人在孤立与高压下产生极端被害妄想、幻视幻听、",
    "startMs": 629825,
    "endMs": 636048,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "脖子奇痒无比并最终抓破喉咙的神秘精神异变。",
    "startMs": 636691,
    "endMs": 641616,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "但是，第一组篇章结束时留下了两个更深的未解之谜：第一，",
    "startMs": 642498,
    "endMs": 648778,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "就算礼奈在《罪灭篇》被成功救赎，绵流祭当晚富竹次郎依然惨死，",
    "startMs": 649414,
    "endMs": 656465,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "几天后全村依然毁灭了；",
    "startMs": 657095,
    "endMs": 659898,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "第二，村里权势滔天的“御三家”之首园崎家，",
    "startMs": 660530,
    "endMs": 665176,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "到底是不是每年连续怪死事件的幕后真凶？",
    "startMs": 665810,
    "endMs": 670266,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "带着对园崎家族的怀疑，我们进入第二组表里配对篇章——",
    "startMs": 677352,
    "endMs": 682621,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "《绵流篇》与《目明篇》。",
    "startMs": 683242,
    "endMs": 685684,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "在出题篇《绵流篇》的开头，圭一在玩具店大赛赢下一只精致的洋娃娃。",
    "startMs": 686552,
    "endMs": 693203,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "他觉得班长魅音平时像大叔一样豪爽、不适合女孩子气的礼物，",
    "startMs": 693893,
    "endMs": 699972,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "便随手把娃娃送给了礼奈，完全没注意到魅音瞬间黯淡的眼神。",
    "startMs": 700633,
    "endMs": 706943,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "几天后，圭一在兴宫镇的甜品店邂逅了穿着性感侍应制服、",
    "startMs": 707822,
    "endMs": 714107,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "长相与魅音一模一样却温柔妩媚的双胞胎妹妹——园崎诗音。",
    "startMs": 714745,
    "endMs": 720812,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "到了绵流祭当晚，诗音拉着圭一，",
    "startMs": 721676,
    "endMs": 725147,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "跟随鹰野三四与富竹次郎一起撬锁溜进了古手神社绝对禁止入内的神圣禁地“祭具殿”，",
    "startMs": 725776,
    "endMs": 734194,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "在御社神木雕像下目睹了满屋子锈迹斑斑的古代活祭拷问刑具。",
    "startMs": 734832,
    "endMs": 741160,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "闯祸的代价来得快得惊人。",
    "startMs": 742278,
    "endMs": 744973,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "第二天，同闯祭具殿的富竹抓喉惨死，",
    "startMs": 745851,
    "endMs": 749991,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "鹰野三四则在远处的岐阜山林里被发现烧成了焦尸！",
    "startMs": 750619,
    "endMs": 755709,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "紧接着，御三家之一的公由村长失踪，梨花与沙都子也双双人间蒸发。",
    "startMs": 756587,
    "endMs": 763719,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "当圭一和礼奈找上园崎本家对质时，“魅音”竟然爽快承认：",
    "startMs": 764343,
    "endMs": 770356,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "历年作祟全是园崎家为了守护信仰干的，",
    "startMs": 770975,
    "endMs": 775041,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "梨花和沙都子已经被她处决扔进了古井！",
    "startMs": 775698,
    "endMs": 779706,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "随后她将圭一诱入园崎家地下拷问室绑在刑架上，隔着铁栅栏，",
    "startMs": 780339,
    "endMs": 786796,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "圭一还听见被关押的妹妹诗音的哭喊。",
    "startMs": 787413,
    "endMs": 791170,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "后来警方突袭地下室救出圭一和诗音，“魅音”在逃；",
    "startMs": 792030,
    "endMs": 797591,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "可几天后的深夜，“魅音”竟翻墙把圭一骗出门一刀刺进他腹部！",
    "startMs": 798238,
    "endMs": 804383,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "最恐怖的是，在医院病床上，",
    "startMs": 804994,
    "endMs": 807949,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "大石警官告诉圭一两个完全违背物理常识的铁证：",
    "startMs": 808569,
    "endMs": 813228,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "第一，警方早在救出圭一那天，",
    "startMs": 814107,
    "endMs": 817595,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "就已经在地下深井底部打捞出了魅音摔死的尸体——",
    "startMs": 818243,
    "endMs": 823198,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "那昨晚捅伤圭一的“魅音”到底是谁？",
    "startMs": 823858,
    "endMs": 827170,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "第二，法医鉴定显示，鹰野三四那具焦尸的死亡时间，",
    "startMs": 828040,
    "endMs": 833688,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "竟然在绵流祭举办前整整二十四小时！",
    "startMs": 834338,
    "endMs": 838427,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "一个已经死了二十四小时的人，怎么可能在祭典当晚带着圭一逛祭具殿？！",
    "startMs": 839059,
    "endMs": 845635,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "这桩看似闹鬼的不可能犯罪，在解题篇《目明篇》中迎来了教科书级的反转。",
    "startMs": 846509,
    "endMs": 853752,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "《目明篇》把时间轴拉回了一年前的昭和五十七年，",
    "startMs": 854845,
    "endMs": 860033,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "以园崎诗音的第一人称揭开了双生姐妹一生错位的悲剧根源。",
    "startMs": 860658,
    "endMs": 866661,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "原来，园崎家世代规矩只允许一个继承人，",
    "startMs": 867578,
    "endMs": 871874,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "长女必须在背上纹刻象征当主的“鬼之刺青”。",
    "startMs": 872511,
    "endMs": 877104,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "可当年这对双胞胎最喜欢互换身份玩耍，就在纹刺青那天，",
    "startMs": 877733,
    "endMs": 883859,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "两人恰好调换了位置！",
    "startMs": 884489,
    "endMs": 886839,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "也就是说，如今在分校当班长的“魅音”，真身其实是妹妹诗音；",
    "startMs": 887708,
    "endMs": 894108,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "而从小被当作多余的次女送进封闭贵族女校圣露琪亚学园、",
    "startMs": 894742,
    "endMs": 900716,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "后来逃回兴宫镇生活的“诗音”，才是本该继承一切的亲姐姐！",
    "startMs": 901328,
    "endMs": 907295,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "昭和五十七年，逃出学园的诗音在假扮妹妹时，",
    "startMs": 908174,
    "endMs": 913063,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "爱上了为了保护妹妹沙都子而忍受叔母百般虐待的温柔少年——北条悟史。",
    "startMs": 913718,
    "endMs": 921116,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "那年绵流祭当晚，北条叔母被人乱棍打死；",
    "startMs": 921990,
    "endMs": 926640,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "诗音不惜暴露双胞胎身份替悟史做不在场证明，",
    "startMs": 927258,
    "endMs": 932064,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "并按照家规在园崎本家亲手用刑具拔掉了自己的三片手指甲谢罪。",
    "startMs": 932750,
    "endMs": 939508,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "可仅仅几天后，去玩具店给沙都子买生日泰迪熊的悟史，",
    "startMs": 940167,
    "endMs": 945650,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "竟在光天化日之下彻底人间蒸发！",
    "startMs": 946286,
    "endMs": 949958,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "失去挚爱的诗音从此深信，就是园崎本家暗中杀害了悟史。",
    "startMs": 951050,
    "endMs": 957163,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "时间回到昭和五十八年六月——",
    "startMs": 958032,
    "endMs": 961193,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "当圭一没有把洋娃娃送给暗恋他的真魅音，",
    "startMs": 961816,
    "endMs": 965663,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "看着妹妹伤心落泪的诗音心中压抑了一年的怨恨与那种奇怪的“被害妄想病”彻底爆发了！",
    "startMs": 966290,
    "endMs": 974514,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "偷闯祭具殿次日，",
    "startMs": 975368,
    "endMs": 977493,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "听见本家谈论富竹死讯的诗音误以为家族又要对她和圭一下毒手，",
    "startMs": 978152,
    "endMs": 984225,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "先发制人用电击枪电晕了妹妹魅音，",
    "startMs": 984828,
    "endMs": 988603,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "又在审讯祖母阿魉时失手将老人电死！",
    "startMs": 989235,
    "endMs": 993335,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "从这一刻起，整个《绵流篇》最大的叙述性诡计揭晓了：",
    "startMs": 994183,
    "endMs": 999760,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "自绵流祭第二天起，去学校上课、审问圭一、诱杀公由村长、",
    "startMs": 1000376,
    "endMs": 1006624,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "害死梨花与沙都子的那个“魅音”，",
    "startMs": 1007251,
    "endMs": 1010229,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "从头到尾全都是扎起高马尾冒名顶替的姐姐——园崎诗音！",
    "startMs": 1010851,
    "endMs": 1016874,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "在这场疯狂复仇中，还藏着一个极其反常的细节：",
    "startMs": 1018013,
    "endMs": 1022889,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "小巫女古手梨花上门借酱油时，竟然像换了一个成年人一样眼神冰冷，",
    "startMs": 1023522,
    "endMs": 1030628,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "掏出防狼喷雾和一支神秘镇静针管试图制服诗音；",
    "startMs": 1031253,
    "endMs": 1036969,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "失败被反扎一针后，梨花为了不让诗音虐杀自己，竟抓起菜刀当场割喉自尽！",
    "startMs": 1037583,
    "endMs": 1045384,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "而在警方破门前夕，诗音走进地牢强行与真魅音换回衣服，",
    "startMs": 1046237,
    "endMs": 1052318,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "把真魅音电晕推下深井摔死，自己则扮回受害者“诗音”被警察救走！",
    "startMs": 1052985,
    "endMs": 1059481,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "后来在医院外捅伤圭一的根本不是鬼魂，",
    "startMs": 1060098,
    "endMs": 1064014,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "而是从公寓偷溜出来再度扮成魅音的诗音；",
    "startMs": 1064642,
    "endMs": 1069226,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "最终她在爬回公寓阳台时失足坠楼身亡。",
    "startMs": 1069840,
    "endMs": 1074438,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "【第二层解密拼图，水落石出】：",
    "startMs": 1075292,
    "endMs": 1078591,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "在真魅音被推下深井前的最后一刻，她哭着对姐姐喊出了真相：",
    "startMs": 1079461,
    "endMs": 1085565,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "“园崎家根本什么都没做！",
    "startMs": 1086231,
    "endMs": 1088527,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "为了维持御三家的威严，村里发生任何怪事我们都假装是自己干的，",
    "startMs": 1089139,
    "endMs": 1095821,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "其实我们连凶手是谁都不知道！”",
    "startMs": 1096462,
    "endMs": 1099069,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "至此，“园崎黑道真凶论”彻底破产！",
    "startMs": 1099933,
    "endMs": 1103641,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "但留给我们的悬念却推向了最高潮：",
    "startMs": 1104261,
    "endMs": 1107757,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "既然连权倾全村的园崎家都只是虚张声势的背锅侠，那么第一，",
    "startMs": 1108397,
    "endMs": 1114754,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "十岁出头的古手梨花为什么会有那种超越年龄的诡异举动和针管？",
    "startMs": 1115385,
    "endMs": 1121905,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "第二，那具“提前二十四小时死亡”的鹰野三四焦尸，",
    "startMs": 1122533,
    "endMs": 1127865,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "背后究竟藏着怎样一只遮天蔽日的黑手？",
    "startMs": 1128550,
    "endMs": 1132693,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "现在，所有线索都将汇聚到第三组表里配对篇章——",
    "startMs": 1139776,
    "endMs": 1145124,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "《祟杀篇》与《皆杀篇》。",
    "startMs": 1145725,
    "endMs": 1148244,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "如果说前两组还在破解“人与人之间的猜疑”，",
    "startMs": 1148870,
    "endMs": 1153072,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "那么这一组将直接掀开整个雏见泽世界的底层真相！",
    "startMs": 1153707,
    "endMs": 1158775,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "在出题篇《祟杀篇》里，北条悟史失踪一年后，",
    "startMs": 1159636,
    "endMs": 1164372,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "贪婪暴戾的人渣叔父北条铁平回到雏见泽，",
    "startMs": 1165012,
    "endMs": 1169696,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "把年幼的沙都子抓回家肆意殴打虐待。",
    "startMs": 1170337,
    "endMs": 1174041,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "由于沙都子小时候曾叛逆谎报过继父家暴，",
    "startMs": 1174897,
    "endMs": 1179407,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "加上她深信“只要自己咬牙忍耐，哥哥悟史就会回来”而死不承认受虐，",
    "startMs": 1180028,
    "endMs": 1186439,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "儿童咨询所拒绝介入。",
    "startMs": 1187056,
    "endMs": 1189524,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "看着在教室里因创伤发作呕吐不止的沙都子，圭一决心替天行道——",
    "startMs": 1190173,
    "endMs": 1196590,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "他在绵流祭当晚把铁平骗到山林小路，用悟史的木球棒将其一击毙命，",
    "startMs": 1197220,
    "endMs": 1204530,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "挖坑深埋，返程暴雨中恰好撞见了开车路过的鹰野三四。",
    "startMs": 1205145,
    "endMs": 1210916,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "然而第二天回到学校，寒蝉全系列最令人头皮发麻的悬疑诡计上演了！",
    "startMs": 1211808,
    "endMs": 1218833,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "魅音、礼奈、梨花乃至全班同学，竟然异口同声地笑着对圭一说：",
    "startMs": 1219689,
    "endMs": 1226889,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "“昨晚绵流祭圭一吃烤玉米、扔沙包的样子太滑稽啦！",
    "startMs": 1227521,
    "endMs": 1232860,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "”——可圭一昨晚明明在山里杀人埋尸，根本没去过祭典！",
    "startMs": 1233488,
    "endMs": 1238301,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "更恐怖的是，沙都子依然遍体鳞伤地哭着跑回家，",
    "startMs": 1239176,
    "endMs": 1244071,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "说叔叔铁平昨晚明明还在家里打骂她！",
    "startMs": 1244676,
    "endMs": 1248591,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "怀疑自己撞鬼的圭一冲进山林，",
    "startMs": 1249453,
    "endMs": 1252714,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "在大石警官的监督下重新挖开自己亲手埋尸的土坑——挖到底部，",
    "startMs": 1253334,
    "endMs": 1259618,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "里面竟然连半根骨头都没有！",
    "startMs": 1260215,
    "endMs": 1263105,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "紧接着，身边的人像多米诺骨牌一样接连暴毙：先是鹰野焦尸被发现，",
    "startMs": 1264249,
    "endMs": 1271345,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "接着温和的入江京介医生在诊所“服毒自杀”，大石警官夜间失踪，",
    "startMs": 1271977,
    "endMs": 1278356,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "古手梨花更在神社高高的石阶顶端惨遭开膛破腹！",
    "startMs": 1278987,
    "endMs": 1284409,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "误以为圭一被恶鬼附身的沙都子将圭一推下高高的吊桥。",
    "startMs": 1285251,
    "endMs": 1290824,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "大难不死的圭一第二天爬回村子时，",
    "startMs": 1291507,
    "endMs": 1295093,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "看见的是穿防化服的自卫队与成排运尸袋——一夜之间，",
    "startMs": 1295730,
    "endMs": 1300859,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "“鬼渊沼泽喷发猛毒火山瓦斯”，全村两千多名村民包括礼奈、魅音、",
    "startMs": 1301486,
    "endMs": 1308509,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "沙都子在内无一幸免，史称“雏见泽大灾害”！",
    "startMs": 1309127,
    "endMs": 1313726,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "为什么埋下去的尸体会凭空消失？",
    "startMs": 1314594,
    "endMs": 1318057,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "为什么全班都说看见了另一个圭一？",
    "startMs": 1318697,
    "endMs": 1322293,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "为什么全村会突然被火山毒气灭绝？",
    "startMs": 1322887,
    "endMs": 1326493,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "解题篇《皆杀篇》，终于为我们揭开了震撼人心的终极底牌！",
    "startMs": 1327370,
    "endMs": 1333342,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "原来，这部作品真正的绝对主角，一直都是那位看似天真无邪的小巫女——古手梨花！",
    "startMs": 1334493,
    "endMs": 1343101,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "在梨花身边，始终漂浮着一个只有她能看见、",
    "startMs": 1343942,
    "endMs": 1348143,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "头上长着一对带裂痕紫黑色鬼角的神明少女，名叫羽入，",
    "startMs": 1348800,
    "endMs": 1354527,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "她正是千年前被村民奉为“御社神大人”的本尊！",
    "startMs": 1355132,
    "endMs": 1359624,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "每当梨花在昭和五十八年六月被人杀害，羽入就会发动神力，",
    "startMs": 1360476,
    "endMs": 1366446,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "将梨花的意识送入下一个平行世界的六月初，也就是“碎片”。",
    "startMs": 1367085,
    "endMs": 1373083,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "梨花之所以平时装成喊着“咪啪”的可爱孩童，",
    "startMs": 1373736,
    "endMs": 1378214,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "背地里却有着看透世事的冰冷成熟灵魂，",
    "startMs": 1378882,
    "endMs": 1383182,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "是因为她为了逃出昭和五十八年六月必死的宿命，",
    "startMs": 1383765,
    "endMs": 1388660,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "已经在这短短几周的时光里轮回惨死了整整一百年！",
    "startMs": 1389351,
    "endMs": 1394401,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "在《皆杀篇》这个碎片里，百年的情感积累终于引发连锁奇迹：",
    "startMs": 1395252,
    "endMs": 1401347,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "圭一不仅主动把洋娃娃送给了魅音，化解了诗音发狂的导火索；",
    "startMs": 1401996,
    "endMs": 1408021,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "面对铁平家暴沙都子，圭一更阻止了冲动想杀人的诗音，带着全校同学、",
    "startMs": 1408613,
    "endMs": 1415909,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "兴宫伙伴连续多日包围儿童咨询所请愿，",
    "startMs": 1416529,
    "endMs": 1421222,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "甚至单枪匹马说服了固执的园崎家主阿魉婆婆！",
    "startMs": 1421840,
    "endMs": 1426752,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "当全村几百号人站在咨询所门外怒吼声援时，",
    "startMs": 1427370,
    "endMs": 1432122,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "沙都子终于在电话里喊出了那句迟到两年的“救救我”，",
    "startMs": 1432737,
    "endMs": 1437705,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "铁平被警方当场逮捕！",
    "startMs": 1438336,
    "endMs": 1440933,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "所有内部矛盾全部完美解决，没有任何一个伙伴发疯！",
    "startMs": 1442013,
    "endMs": 1447223,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "梨花以为自己终于赢了命运。",
    "startMs": 1447878,
    "endMs": 1450555,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "可绵流祭第二天，富竹抓喉惨死、",
    "startMs": 1451426,
    "endMs": 1455167,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "鹰野“焦尸”现世的消息依旧如死神丧钟般敲响！",
    "startMs": 1455834,
    "endMs": 1460366,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "这一次，不再逃避的梨花向伙伴们吐露了雏见泽最大的国家机密——",
    "startMs": 1461239,
    "endMs": 1467651,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "原来，前面所有篇章里让人疑神疑鬼、抓破喉咙的怪病，",
    "startMs": 1468563,
    "endMs": 1474555,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "医学真名叫作“雏见泽症候群”！",
    "startMs": 1475234,
    "endMs": 1478194,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "这是一种只存在于雏见泽的脑内寄生病原体，全村两千人皆是携带者。",
    "startMs": 1478817,
    "endMs": 1485483,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "平时靠空气与水源相安无事，可一旦远离村子或遭受剧烈精神刺激，",
    "startMs": 1486102,
    "endMs": 1493339,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "病情就会从潜伏的 L1、L2 恶化到 L3、L4，",
    "startMs": 1493981,
    "endMs": 1499804,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "直至末期 L5——产生强烈被害妄想、淋巴奇痒幻视蛆虫，",
    "startMs": 1500446,
    "endMs": 1505796,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "最终抓破喉咙自尽！",
    "startMs": 1506406,
    "endMs": 1508776,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "村里的“入江诊所”，",
    "startMs": 1509622,
    "endMs": 1511674,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "真身正是秘密组织“东京”设立的生化研究机构“入江机关”，而古手梨花，",
    "startMs": 1512297,
    "endMs": 1519042,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "正是被认为能分泌特殊信息素安抚全村感染者的“女王感染者”！",
    "startMs": 1519662,
    "endMs": 1525635,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "几天后的深夜，",
    "startMs": 1526509,
    "endMs": 1528132,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "伪装成“小此木造园”园艺工人的黑衣特种部队“山狗”强攻神社。",
    "startMs": 1528759,
    "endMs": 1535051,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "社团伙伴拼死掩护梨花突围，就在即将冲出重围的一刹那，枪声响起，",
    "startMs": 1535669,
    "endMs": 1542769,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "羽入绝望地静止了时间——",
    "startMs": 1543434,
    "endMs": 1545941,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "悬停的子弹正对着圭一的胸膛，而站在黑衣士兵最前方、",
    "startMs": 1546804,
    "endMs": 1552789,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "身穿黑色军官制服并戴着黑贝雷帽开枪处决所有人的幕后真凶，",
    "startMs": 1553388,
    "endMs": 1560130,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "赫然就是本该在绵流祭当晚被烧成焦尸的温柔护士——鹰野三四！",
    "startMs": 1560765,
    "endMs": 1566908,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "【第三层解密拼图，所有不可能犯罪一举告破】：",
    "startMs": 1568011,
    "endMs": 1572880,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "看懂了鹰野三四与山狗部队的存在，",
    "startMs": 1573743,
    "endMs": 1577278,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "回看《祟杀篇》的所有灵异迷雾瞬间烟消云散：",
    "startMs": 1577899,
    "endMs": 1583064,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "第一，铁平的尸体之所以消失，",
    "startMs": 1583935,
    "endMs": 1587324,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "是因为鹰野在暴雨夜撞见满身泥水的圭一后，",
    "startMs": 1587948,
    "endMs": 1592441,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "立刻派山狗部队挖走转移了尸体，以免警方封山搜查妨碍她的灭村大计！",
    "startMs": 1593097,
    "endMs": 1600228,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "第二，全班同学之所以说“圭一去了绵流祭”，",
    "startMs": 1601105,
    "endMs": 1605490,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "是因为魅音和伙伴们猜到圭一为了救沙都子去做了危险的事，",
    "startMs": 1606102,
    "endMs": 1612079,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "全班默契地替他编造不在场证明；",
    "startMs": 1612703,
    "endMs": 1616277,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "而沙都子说“叔叔还在家里打我”，",
    "startMs": 1616917,
    "endMs": 1619720,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "是因为目睹哥哥与父母悲剧的沙都子本就是依靠入江诊所每日打针维持的 L3 重症患者，",
    "startMs": 1620343,
    "endMs": 1628680,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "高压断药后产生了铁平仍在屋里的 L5 幻觉！",
    "startMs": 1629326,
    "endMs": 1633605,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "第三，入江自杀、大石失踪全是山狗杀人灭口；",
    "startMs": 1634489,
    "endMs": 1639989,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "而最后杀死全村两千人的根本不是什么火山喷发毒气，",
    "startMs": 1640660,
    "endMs": 1645922,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "而是鹰野三四活剖梨花之后，亲手启动《紧急手册第三十四号》，",
    "startMs": 1646561,
    "endMs": 1652923,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "派部队用人工神经毒气屠杀全村、再伪造成自然灾害的“终末作战”！",
    "startMs": 1653553,
    "endMs": 1660328,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "知道了真凶是鹰野三四，",
    "startMs": 1667405,
    "endMs": 1669984,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "我们终于可以把《暇溃篇》与《祭囃篇》揭示的前因后果全部串联起来，",
    "startMs": 1670614,
    "endMs": 1677233,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "按照昭和五十三年到五十八年的官方编年时间线，",
    "startMs": 1677853,
    "endMs": 1682770,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "把过去六年每一年所谓的“御社神作祟”彻底复盘清楚！",
    "startMs": 1683424,
    "endMs": 1688570,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "一切的源头，来自鹰野三四悲惨的前半生。",
    "startMs": 1689479,
    "endMs": 1694075,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "她原名田无美代子，",
    "startMs": 1694961,
    "endMs": 1697188,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "父母车祸双亡后被送进地狱般的黑心孤儿院受尽折磨，",
    "startMs": 1697796,
    "endMs": 1703578,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "是研究雏见泽症候群的老军医高野一二三将她收养救出。",
    "startMs": 1704184,
    "endMs": 1709598,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "然而高野老先生毕生的心血论文，",
    "startMs": 1710268,
    "endMs": 1713705,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "却被“东京”组织的高层权贵当成垃圾肆意羞辱，最终含恨病逝。",
    "startMs": 1714330,
    "endMs": 1721051,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "为了替深爱的祖父正名，美代子改名鹰野三四考取医护资格，",
    "startMs": 1721908,
    "endMs": 1727996,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "依附政界元老小泉组建入江机关。",
    "startMs": 1728628,
    "endMs": 1732318,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "她立下了一个疯狂的誓言：“既然世人不肯承认爷爷的研究，",
    "startMs": 1732922,
    "endMs": 1738474,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "那我就亲手制造一场震惊世界的灭村惨剧，让我自己成为真正的御社神！”",
    "startMs": 1739103,
    "endMs": 1746017,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "沿着官方时间轴一步步往后看：",
    "startMs": 1746886,
    "endMs": 1750274,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十三年（1978年，即《暇溃篇》时间点）：水坝抗争白热化，",
    "startMs": 1751159,
    "endMs": 1758784,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "年轻的东京公安刑警赤坂卫潜入雏见泽调查高官孙子绑架案。",
    "startMs": 1759401,
    "endMs": 1765883,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "在古手神社展望台上，",
    "startMs": 1766528,
    "endMs": 1768917,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "年仅六岁的古手梨花用百年轮回者的低沉声音警告赤坂立刻回东京救怀孕的妻子，",
    "startMs": 1769529,
    "endMs": 1777477,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "并一字不差地预言了未来五年每一场怪死事件以及昭和五十八年她自己的死期。",
    "startMs": 1778092,
    "endMs": 1785542,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "可惜赤坂当时未能参透，妻子雪绘意外流产离世，成了他五年来最大的悔恨。",
    "startMs": 1786172,
    "endMs": 1793718,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十四年（1979年，连续怪死第一年）：",
    "startMs": 1794839,
    "endMs": 1799873,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "水坝工地监督在绵流祭当晚被 L5 发作的工头与工人殴打分尸。",
    "startMs": 1800503,
    "endMs": 1806758,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "这其实是纯粹的偶发病变惨案，",
    "startMs": 1807379,
    "endMs": 1810602,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "但园崎家为了震慑政府默许了“作祟”传闻，",
    "startMs": 1811216,
    "endMs": 1815386,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "入江机关则借机暗中介入回收样本。",
    "startMs": 1815981,
    "endMs": 1820046,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十五年（1980年，连续怪死第二年）：",
    "startMs": 1820907,
    "endMs": 1826000,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "水坝赞成派北条夫妇在白川乡旅行时坠崖身亡——真相令人心碎：",
    "startMs": 1826625,
    "endMs": 1833297,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "当时年仅八岁的北条沙都子因长期家庭矛盾突发 L5 被害妄想，",
    "startMs": 1833938,
    "endMs": 1840138,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "亲手把父母推下了悬崖！",
    "startMs": 1840783,
    "endMs": 1843415,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "所长入江京介拼死拦下了想把沙都子活体解剖的鹰野，",
    "startMs": 1844036,
    "endMs": 1849580,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "用研发中的抑制剂救回了沙都子，并替她抹去了这段崩溃记忆。",
    "startMs": 1850245,
    "endMs": 1856167,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十六年（1981年，连续怪死第三年）：",
    "startMs": 1857050,
    "endMs": 1862093,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "梨花的父亲古手神主突发急病猝死，",
    "startMs": 1862761,
    "endMs": 1866524,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "梨花的母亲则被鹰野三四秘密绑架回诊所地下室，",
    "startMs": 1867133,
    "endMs": 1872098,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "作为第一代女王感染者残忍活体解剖后沉入鬼渊沼泽！",
    "startMs": 1872731,
    "endMs": 1878418,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十七年（1982年，连续怪死第四年）：",
    "startMs": 1879283,
    "endMs": 1884304,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "北条悟史为保护沙都子被逼至 L5 末期，",
    "startMs": 1884943,
    "endMs": 1889441,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "在绵流祭当晚用球棒打死了恶毒的叔母。",
    "startMs": 1890061,
    "endMs": 1894096,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "几天后悟史买完泰迪熊向入江医生求救——悟史其实根本没有死！",
    "startMs": 1894736,
    "endMs": 1900945,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "入江为了救他，",
    "startMs": 1901581,
    "endMs": 1903320,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "将他秘密藏进诊所地下最深处的无菌隔离室进行长期深度镇静治疗，",
    "startMs": 1903960,
    "endMs": 1910965,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "再由山狗抓来一名吸毒死囚伪造顶罪！",
    "startMs": 1911606,
    "endMs": 1915674,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十八年（1983年，连续怪死第五年）：",
    "startMs": 1916793,
    "endMs": 1921910,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "庇护鹰野的元老小泉去世，",
    "startMs": 1922541,
    "endMs": 1925389,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "“东京”新高层决定三年内彻底关闭并销毁入江机关的一切研究！",
    "startMs": 1926022,
    "endMs": 1932296,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "走投无路的鹰野被政敌野村蛊惑，决定在六月绵流祭发动政变式豪赌：",
    "startMs": 1932922,
    "endMs": 1939949,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "她先给毫不知情的恋人富竹次郎注射了强制诱发 L5 狂暴的禁忌药物 H173；",
    "startMs": 1940582,
    "endMs": 1948546,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "同时利用手下刚好在岐阜县深山发现的一具二十四小时前被烧死的无名女尸，",
    "startMs": 1949189,
    "endMs": 1957073,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "换上自己的牙齿档案伪造假死——这，",
    "startMs": 1957688,
    "endMs": 1961745,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "就是《绵流篇》里“焦尸死亡时间比祭典早二十四小时”的终极真相！",
    "startMs": 1962385,
    "endMs": 1968804,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "随后她捏造了其实早已被入江证伪的“女王死后四十八小时全村狂暴假说”，",
    "startMs": 1969413,
    "endMs": 1976914,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "诱骗内阁签发毒气灭村令！",
    "startMs": 1977543,
    "endMs": 1980532,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "在《皆杀篇》临死前终于看清鹰野真容的梨花与羽入，",
    "startMs": 1981397,
    "endMs": 1986996,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "迎来了本篇第八章终局——《祭囃篇》！",
    "startMs": 1987634,
    "endMs": 1991123,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "这一次，千年来一直躲在幕后悲观旁观的羽入，终于凝聚出血肉实体，",
    "startMs": 1992243,
    "endMs": 1999332,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "化名转学生“古手羽入”正式加入雏见泽分校社团！",
    "startMs": 1999943,
    "endMs": 2005154,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "五年来苦练空手道、",
    "startMs": 2006014,
    "endMs": 2008388,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "从未忘记约定的东京刑警赤坂卫也在六月准时重返雏见泽！",
    "startMs": 2009004,
    "endMs": 2015178,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "梨花与羽入提前向富竹、入江、赤坂、大石警官以及圭一社团全员摊牌，",
    "startMs": 2015838,
    "endMs": 2023812,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "组建起前所未有的全明星反击战线！",
    "startMs": 2024484,
    "endMs": 2028251,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "面对手握重兵的山狗部队，",
    "startMs": 2029100,
    "endMs": 2031983,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "大石警官和孩子们打出了一记绝妙的心理战王牌——",
    "startMs": 2032606,
    "endMs": 2037467,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "他们故意在警局伪造出“古手梨花早在四十八小时前就已经意外身亡”的假情报传给东京高层！",
    "startMs": 2038097,
    "endMs": 2047286,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "既然女王已经死了四十八小时，可雏见泽村民却一个都没发疯，",
    "startMs": 2047923,
    "endMs": 2054175,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "鹰野赖以申请毒气灭村的“女王假说”当场不攻自破，",
    "startMs": 2054835,
    "endMs": 2059859,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "“东京”立刻派出正规肃清部队“番犬”前来抓捕叛乱的鹰野！",
    "startMs": 2060527,
    "endMs": 2065997,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "在后山陷阱区，沙都子布下的天罗地网把特种部队山狗耍得团团转，",
    "startMs": 2066850,
    "endMs": 2073582,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "魅音更徒手单挑摔翻了山狗队长小此木！",
    "startMs": 2074192,
    "endMs": 2078654,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "穷途末路的鹰野三四举起手枪，",
    "startMs": 2079526,
    "endMs": 2082807,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "对着挡在众人身前的羽入扣动了最后一颗子弹——时间再次静止，",
    "startMs": 2083435,
    "endMs": 2089513,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "但这一次不再是绝望的告别！",
    "startMs": 2090147,
    "endMs": 2092916,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "古手梨花在静止的时空中迈出脚步，",
    "startMs": 2093548,
    "endMs": 2097309,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "用自己的双手稳稳抓住了那颗宿命的子弹！",
    "startMs": 2097930,
    "endMs": 2102019,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "随着富竹次郎抱住崩溃痛哭的鹰野、",
    "startMs": 2102855,
    "endMs": 2106708,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "承诺陪她一起以田无美代子的身份赎罪治病，持续了一百年、",
    "startMs": 2107346,
    "endMs": 2113484,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "困死在昭和五十八年六月二十二日的漫长轮回，",
    "startMs": 2114124,
    "endMs": 2118639,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "终于迎来了阳光灿烂的六月二十三日！",
    "startMs": 2119259,
    "endMs": 2122988,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "如果你只看到二零零七年的《寒蝉·解》，",
    "startMs": 2130708,
    "endMs": 2134700,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "故事到这里就已经是完美大团圆了。",
    "startMs": 2135331,
    "endMs": 2138834,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "然而在二零二零年至二零二一年，由龙骑士零七亲自原案、",
    "startMs": 2139722,
    "endMs": 2145655,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "Passione 制作的官方正统续作《寒蝉鸣泣之时·业》与《卒》，",
    "startMs": 2146296,
    "endMs": 2151832,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "却沿着昭和五十八年之后的官方时间线继续往后推演了五年，",
    "startMs": 2152494,
    "endMs": 2158587,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "抛出了一个让所有老观众倒吸一口凉气的残酷问题：",
    "startMs": 2159216,
    "endMs": 2164246,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "当众人拼死赢得未来之后，长大成人的她们，",
    "startMs": 2164882,
    "endMs": 2169161,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "真的就能永远幸福地走在同一条路上吗？",
    "startMs": 2169794,
    "endMs": 2173601,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "让我们按照《乡坏篇》揭晓的1983至1988年官方时间线，",
    "startMs": 2174491,
    "endMs": 2180952,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "还原这场全新轮回的起因。",
    "startMs": 2181588,
    "endMs": 2184394,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "摆脱百年牢笼后的古手梨花，对外面广阔的世界充满了渴望。",
    "startMs": 2185263,
    "endMs": 2191363,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "她向往考入连诗音都曾就读过的超名门贵族寄宿高中——圣露琪亚学园，",
    "startMs": 2191976,
    "endMs": 2198962,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "并且软磨硬泡拉着最要好的挚友北条沙都子一起苦读备考。",
    "startMs": 2199630,
    "endMs": 2205508,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "昭和六十二年（1987年），十五岁的两人双双考入圣露琪亚学园。",
    "startMs": 2206377,
    "endMs": 2213219,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "可现实很快撕裂了童年的幻想：举止优雅、",
    "startMs": 2213852,
    "endMs": 2218230,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "成绩优异的梨花在贵族名媛圈里如鱼得水；",
    "startMs": 2218844,
    "endMs": 2223284,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "而天性活泼好动、",
    "startMs": 2223913,
    "endMs": 2226065,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "讨厌死记硬背与严苛礼仪规训的沙都子却成绩一落千丈，",
    "startMs": 2226683,
    "endMs": 2232558,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "不仅被丢进高压补习班遭人白眼，",
    "startMs": 2233183,
    "endMs": 2236564,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "还因为设恶作剧陷阱试图引起梨花注意，",
    "startMs": 2237174,
    "endMs": 2241364,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "被学园关进了暗无天日的地下思过室。",
    "startMs": 2242005,
    "endMs": 2245757,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "梨花其实多次伸出手想帮沙都子补习，",
    "startMs": 2246654,
    "endMs": 2250536,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "可自尊心极强又极度缺乏安全感的沙都子却拒绝示弱，",
    "startMs": 2251164,
    "endMs": 2256645,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "反而在心底滋生出扭曲的怨念——“梨花变了，",
    "startMs": 2257267,
    "endMs": 2261505,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "都是圣露琪亚学园把属于我的梨花抢走了！”",
    "startMs": 2262129,
    "endMs": 2266268,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "昭和六十三年（1988年），已经成为大学生的圭一、礼奈、",
    "startMs": 2267383,
    "endMs": 2273360,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "魅音陪梨花和沙都子重返雏见泽聚会。",
    "startMs": 2273997,
    "endMs": 2278283,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "独自走进破旧祭具殿的沙都子，触碰到了御社神雕像内发光的神角，",
    "startMs": 2279200,
    "endMs": 2285696,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "瞬间被拉入碎片之海，遇见了比羽入位阶更高、",
    "startMs": 2286320,
    "endMs": 2291351,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "自称羽入“完美本体”的神秘上位存在——艾乌阿！",
    "startMs": 2291971,
    "endMs": 2296647,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "为了排遣全知全能的无聊，",
    "startMs": 2297529,
    "endMs": 2300419,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "艾乌阿赐予了沙都子比当年梨花更可怕的完全体轮回能力：",
    "startMs": 2301054,
    "endMs": 2306690,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "不仅死后能完整保留临终前的全部记忆，",
    "startMs": 2307334,
    "endMs": 2311417,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "而且只要确保“沙都子在梨花死后再自杀”，",
    "startMs": 2312107,
    "endMs": 2316285,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "她就能精准追随梨花跳进同一个平行世界！",
    "startMs": 2316880,
    "endMs": 2321088,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "起初，沙都子只是轮回回昭和五十八年试图口头劝阻梨花别考圣露琪亚，却屡屡失败；",
    "startMs": 2321976,
    "endMs": 2331142,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "直到艾乌阿向沙都子敞开了过去一百年梨花经历过的所有惨剧碎片——",
    "startMs": 2331775,
    "endMs": 2338318,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "看完一切的沙都子彻底蜕变成了冷酷的“确定之魔女”！",
    "startMs": 2338975,
    "endMs": 2343925,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "她在圣露琪亚学园松开巨型吊灯的绳索，将自己与梨花一同砸死，",
    "startMs": 2344821,
    "endMs": 2351478,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "强行把已经毕业五年的梨花重新拽回了昭和五十八年六月的雏见泽！",
    "startMs": 2352106,
    "endMs": 2358523,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "她的计划疯狂而窒息：既然梨花靠奇迹逃出了六月，",
    "startMs": 2359140,
    "endMs": 2364503,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "那我就亲手在每一个六月制造无解的惨剧，",
    "startMs": 2365136,
    "endMs": 2369259,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "直到把梨花向往外界的心彻底折断，让她乖乖一辈子留在雏见泽陪我！",
    "startMs": 2369911,
    "endMs": 2376670,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "搞懂了沙都子的动机，",
    "startMs": 2377780,
    "endMs": 2380073,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "再把《业》的四个出题“骗篇”与《卒》的四个解题“明篇”一一配对，",
    "startMs": 2380700,
    "endMs": 2386528,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "所有让老观众百思不得其解的诡异反转瞬间迎刃而解！",
    "startMs": 2387147,
    "endMs": 2392322,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "因为此时羽入已经离开现实只剩残影，",
    "startMs": 2393220,
    "endMs": 2397200,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "村民不会再轻易自然恶化到 L5，",
    "startMs": 2397834,
    "endMs": 2401159,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "于是熟读百年记忆密码的沙都子潜入入江诊所，",
    "startMs": 2401810,
    "endMs": 2406956,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "盗出了鹰野三四那批强制让人发狂的禁忌药剂——H173，",
    "startMs": 2407598,
    "endMs": 2413319,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "还通过黑道买来了一把左轮手枪！",
    "startMs": 2413968,
    "endMs": 2417212,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "第一对：《鬼骗篇 × 鬼明篇》——在这个碎片里，",
    "startMs": 2418091,
    "endMs": 2422574,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "继承了奇迹善意的圭一根本没有怀疑朋友，",
    "startMs": 2423214,
    "endMs": 2427211,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "前原家的门锁却依然染满鲜血，圭一醒来看到礼奈倒在血泊中。是谁干的？",
    "startMs": 2427860,
    "endMs": 2435602,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "正是沙都子趁龙宫礼奈在垃圾山午睡时偷偷注射了 H173！",
    "startMs": 2436231,
    "endMs": 2442262,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "这一次提着柴刀和全套厨刀上门杀人的根本不是圭一，",
    "startMs": 2442893,
    "endMs": 2448250,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "而是被药物强制催疯的礼奈！",
    "startMs": 2448890,
    "endMs": 2451797,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "圭一重伤反杀礼奈后，守在门外的沙都子微笑着用刀割开自己的喉咙，",
    "startMs": 2452433,
    "endMs": 2459214,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "追随死去的梨花进入下一轮！",
    "startMs": 2459844,
    "endMs": 2462737,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "第二对：《绵骗篇 × 绵明篇》——圭一这次学乖了，",
    "startMs": 2463612,
    "endMs": 2468383,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "主动把洋娃娃送给了魅音，诗音压根没嫉妒也没发狂，",
    "startMs": 2469047,
    "endMs": 2474366,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "为什么最后大家还是死在了园崎家地下室？",
    "startMs": 2474996,
    "endMs": 2479160,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "因为沙都子突发奇想，给一百年来精神最坚韧、",
    "startMs": 2479819,
    "endMs": 2484536,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "从没发过病的园崎魅音注射了 H173！",
    "startMs": 2485178,
    "endMs": 2489180,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "被药物逼出被害妄想的魅音以为御三家要害圭一，",
    "startMs": 2489822,
    "endMs": 2494819,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "亲手掐死了妹妹诗音和公由村长；",
    "startMs": 2495481,
    "endMs": 2498940,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "至于梨花，其实是沙都子提前开枪射杀扔进学校化粪池的，",
    "startMs": 2499563,
    "endMs": 2505753,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "最后沙都子再枪杀魅音、饮弹自尽，完美嫁祸给魅音！",
    "startMs": 2506361,
    "endMs": 2512119,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "第三对：《祟骗篇 × 祟明篇》——",
    "startMs": 2513233,
    "endMs": 2516484,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "这里出现了《业/卒》最讽刺的一幕蝴蝶效应：由于轮回次数过多，",
    "startMs": 2517123,
    "endMs": 2523446,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "连人渣叔父北条铁平都做起了自己晚年凄凉惨死的跨世界恶梦，",
    "startMs": 2524111,
    "endMs": 2530460,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "竟痛改前非变成了真心照顾侄女的慈祥好大叔！",
    "startMs": 2531052,
    "endMs": 2535987,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "当沙都子内心善良的人性一面动摇想收手时，",
    "startMs": 2536617,
    "endMs": 2541075,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "分裂出的“魔女沙都子”竟在精神世界里一枪崩掉了自己的“人性自我”！",
    "startMs": 2541687,
    "endMs": 2548098,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "为了继续欺骗梨花，沙都子不仅亲手杀害了悔改的铁平，",
    "startMs": 2548709,
    "endMs": 2554263,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "还在教室里抠喉咙假装家暴呕吐，",
    "startMs": 2554890,
    "endMs": 2558708,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "随后给最心疼她的老刑警大石藏人注射了 H173！",
    "startMs": 2559328,
    "endMs": 2564223,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "最终，发狂的大石警官拔出手枪冲进绵流祭会场大开杀戒，",
    "startMs": 2564862,
    "endMs": 2571134,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "制造了惨绝人寰的团灭！",
    "startMs": 2571808,
    "endMs": 2574369,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "第四对：《猫骗篇 × 神乐篇》——经历连番血腥肠流折磨、",
    "startMs": 2575492,
    "endMs": 2581333,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "几近精神崩溃的梨花刚想放弃圣露琪亚，命运却开了一个终极玩笑：",
    "startMs": 2581980,
    "endMs": 2588905,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "在这个崭新的碎片里，",
    "startMs": 2589563,
    "endMs": 2591754,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "连本篇大反派鹰野三四都因为轮回记忆碎片的冲击产生了悔悟，",
    "startMs": 2592425,
    "endMs": 2598698,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "在绵流祭当晚主动向梨花自首认罪、彻底终止了灭村计划！",
    "startMs": 2599318,
    "endMs": 2605194,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "眼看昭和五十八年已经没有任何敌人，",
    "startMs": 2606045,
    "endMs": 2609805,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "梨花高兴地重新提起“想考圣露琪亚学园”的梦想——",
    "startMs": 2610471,
    "endMs": 2615484,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "站在身旁的沙都子瞬间眼神冰冷！",
    "startMs": 2616121,
    "endMs": 2619487,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "但这一次，羽入最后的残影在碎片之海点醒了梨花：",
    "startMs": 2620363,
    "endMs": 2625644,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "古手神社祭具殿的御社神雕像腹中，",
    "startMs": 2626262,
    "endMs": 2629888,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "藏着一把能彻底抹杀轮回者灵魂的神剑碎片——鬼狩柳樱！",
    "startMs": 2630498,
    "endMs": 2636116,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "当梨花发现神剑早已被人盗走，",
    "startMs": 2636786,
    "endMs": 2640011,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "又在生日聚会上听到沙都子脱口说出“连这个碎片的伙伴都还没打开过的礼物盒内容”时，",
    "startMs": 2640625,
    "endMs": 2648625,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "长达百余次新轮回的终极黑幕终于撕开——把梨花重新拖回地狱的人，",
    "startMs": 2649264,
    "endMs": 2656308,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "正是她最珍视的挚友，北条沙都子！",
    "startMs": 2656940,
    "endMs": 2660368,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "图穷匕见的两人彻底卸下伪装，手持神剑鬼狩柳樱，横跨分校教室、",
    "startMs": 2661469,
    "endMs": 2668476,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "神社石阶、朱红鸟居与夏日稻田无数个平行碎片，",
    "startMs": 2669116,
    "endMs": 2674604,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "展开了一场惊天动地的双魔女死斗！",
    "startMs": 2675264,
    "endMs": 2678853,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "而在高维的碎片之海，面对视众生痛苦为戏剧的艾乌阿，",
    "startMs": 2679725,
    "endMs": 2685777,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "重新凝聚奇迹信念的羽入接过梨花抛出的神剑鬼狩柳樱，",
    "startMs": 2686394,
    "endMs": 2692014,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "迎着神罚雷光一剑斩裂了艾乌阿悬浮的银色神角！",
    "startMs": 2692645,
    "endMs": 2697385,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "不可一世的上位旁观者瞬间缩小成孩童模样，大笑着认输退场！",
    "startMs": 2698076,
    "endMs": 2704353,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "没有了神明与魔女外衣的遮掩，",
    "startMs": 2705464,
    "endMs": 2708349,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "变回十六岁少女模样的梨花和沙都子跌进雏见泽清澈的溪水里，",
    "startMs": 2709027,
    "endMs": 2715201,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "像普通女孩子一样笨拙地挥拳互殴，直到筋疲力尽地并肩躺在浅滩上，",
    "startMs": 2715832,
    "endMs": 2722938,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "哭着吼出了藏在心底最真实的话——",
    "startMs": 2723567,
    "endMs": 2727137,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "梨花说：“我深爱着雏见泽和沙都子，但我也想去外面的世界看看，",
    "startMs": 2727993,
    "endMs": 2733831,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "这难道有错吗？”",
    "startMs": 2734455,
    "endMs": 2736063,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "沙都子说：“我也最喜欢梨花了，可我真的学不会那些死板的功课，",
    "startMs": 2736943,
    "endMs": 2742703,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "我只想留在我们的故乡啊！”",
    "startMs": 2743347,
    "endMs": 2745659,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "这一刻，跨越两个世代的核心母题终于完成了最后的闭合：",
    "startMs": 2746544,
    "endMs": 2752357,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "原来再亲密无间的挚友，",
    "startMs": 2753010,
    "endMs": 2755688,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "也不需要用一辈子捆绑在同一条人生轨道上来证明友情。",
    "startMs": 2756302,
    "endMs": 2761860,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "真正的成熟，是允许你飞向远方，也接纳我留在故乡。",
    "startMs": 2762512,
    "endMs": 2767678,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "时间最终定格在昭和六十二年的春天，漫天飞舞的樱花雨中。",
    "startMs": 2768773,
    "endMs": 2775167,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "古手梨花独自穿上了圣露琪亚学园的制服，在圭一、",
    "startMs": 2776038,
    "endMs": 2781219,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "礼奈与魅音的祝福声中踏上远行的列车；",
    "startMs": 2781835,
    "endMs": 2785961,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "而北条沙都子站在故乡明媚的春光里，露出了释然灿烂的笑容，",
    "startMs": 2786624,
    "endMs": 2792822,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "向着挚友用力挥手道别——",
    "startMs": 2793437,
    "endMs": 2796107,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "“就算暂时分开走上不同的道路，只要未来还有什么鸣泣之时，",
    "startMs": 2796985,
    "endMs": 2803088,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "我们也一定会在某个地方再次重逢。”",
    "startMs": 2803710,
    "endMs": 2806957,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "回望整部《寒蝉鸣泣之时》的时间长河：",
    "startMs": 2807806,
    "endMs": 2812178,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "本篇八章用《鬼隐》《绵流》《祟杀》的血色迷局，",
    "startMs": 2813047,
    "endMs": 2817409,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "教会了我们唯有坦诚沟通与无条件的信任，才能击碎名为猜疑的心魔，",
    "startMs": 2818020,
    "endMs": 2824861,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "创造翻越宿命的奇迹；",
    "startMs": 2825534,
    "endMs": 2828127,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "而《业》与《卒》则用五年后的圣露琪亚之劫告诉我们，",
    "startMs": 2829026,
    "endMs": 2834034,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "学会放手与尊重彼此不同的未来，才是少年少女告别童年执念、",
    "startMs": 2834652,
    "endMs": 2840997,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "真正意义上的“毕业”。",
    "startMs": 2841630,
    "endMs": 2843540,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "以上就是《寒蝉鸣泣之时》从昭和五十三年到昭和六十三年官方时间线一步一步解密的全部内容。",
    "startMs": 2844400,
    "endMs": 2854401,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "感谢你的耐心观看，我们下期视频再见！",
    "startMs": 2855041,
    "endMs": 2858877,
    "sceneImg": 30,
    "chapterId": "ch5"
  }
];
