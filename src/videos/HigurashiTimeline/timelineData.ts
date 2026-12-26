// Auto-generated from docs/HigurashiTimeline/script.md & Azure TTS exact cue timings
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
    "startMs": 2568,
    "endMs": 135576,
    "startFrame": 77,
    "bumperEndFrame": 77,
    "summaryStartFrame": null,
    "summaryEndFrame": null,
    "endFrame": 4067,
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
    "startMs": 135576,
    "endMs": 680784,
    "startFrame": 4067,
    "bumperEndFrame": 4141,
    "summaryStartFrame": 20296,
    "summaryEndFrame": 20424,
    "endFrame": 20424,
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
    "startMs": 680784,
    "endMs": 1147320,
    "startFrame": 20424,
    "bumperEndFrame": 20497,
    "summaryStartFrame": 34292,
    "summaryEndFrame": 34420,
    "endFrame": 34420,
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
    "startMs": 1147320,
    "endMs": 1679664,
    "startFrame": 34420,
    "bumperEndFrame": 34493,
    "summaryStartFrame": 50262,
    "summaryEndFrame": 50390,
    "endFrame": 50390,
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
    "startMs": 1679664,
    "endMs": 2147112,
    "startFrame": 50390,
    "bumperEndFrame": 50463,
    "summaryStartFrame": 64286,
    "summaryEndFrame": 64413,
    "endFrame": 64413,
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
    "startMs": 2147112,
    "endMs": 2889120,
    "startFrame": 64413,
    "bumperEndFrame": 64487,
    "summaryStartFrame": 86546,
    "summaryEndFrame": 86674,
    "endFrame": 86674,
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
    "startMs": 2568,
    "endMs": 53184,
    "startFrame": 77,
    "endFrame": 1596
  },
  {
    "imgNum": 2,
    "image": "HigurashiTimeline/img_02.jpg",
    "chapterId": "ch0",
    "era": "FRAGMENT SEA · 碎片之海",
    "tag": "百年轮回的平行迷宫",
    "mood": "mystery",
    "kenBurns": "zoomOut",
    "startMs": 53184,
    "endMs": 135576,
    "startFrame": 1596,
    "endFrame": 4067
  },
  {
    "imgNum": 3,
    "image": "HigurashiTimeline/img_03.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 鬼隐篇",
    "tag": "分校社团 · 晴朗日常",
    "mood": "daily",
    "kenBurns": "panRight",
    "startMs": 138024,
    "endMs": 220536,
    "startFrame": 4141,
    "endFrame": 6616
  },
  {
    "imgNum": 4,
    "image": "HigurashiTimeline/img_04.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 鬼隐篇",
    "tag": "疑心骤起 · 「骗人！」",
    "mood": "horror",
    "kenBurns": "zoomInFast",
    "startMs": 220536,
    "endMs": 320136,
    "startFrame": 6616,
    "endFrame": 9604
  },
  {
    "imgNum": 5,
    "image": "HigurashiTimeline/img_05.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 鬼隐篇",
    "tag": "L5被害妄想 · 深夜防卫",
    "mood": "horror",
    "kenBurns": "panLeft",
    "startMs": 320136,
    "endMs": 400968,
    "startFrame": 9604,
    "endFrame": 12029
  },
  {
    "imgNum": 6,
    "image": "HigurashiTimeline/img_06.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 罪灭篇",
    "tag": "视角翻转 · 垃圾山暴雨",
    "mood": "mystery",
    "kenBurns": "zoomIn",
    "startMs": 400968,
    "endMs": 528408,
    "startFrame": 12029,
    "endFrame": 15852
  },
  {
    "imgNum": 7,
    "image": "HigurashiTimeline/img_07.jpg",
    "chapterId": "ch1",
    "era": "1983.06 · 罪灭篇",
    "tag": "屋顶决斗 · 打破恶魔剧本",
    "mood": "climax",
    "kenBurns": "zoomOut",
    "startMs": 528408,
    "endMs": 676536,
    "startFrame": 15852,
    "endFrame": 20296
  },
  {
    "imgNum": 8,
    "image": "HigurashiTimeline/img_08.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 绵流篇",
    "tag": "Angel Mort · 邂逅诗音",
    "mood": "daily",
    "kenBurns": "panRight",
    "startMs": 683232,
    "endMs": 748680,
    "startFrame": 20497,
    "endFrame": 22460
  },
  {
    "imgNum": 9,
    "image": "HigurashiTimeline/img_09.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 绵流篇",
    "tag": "禁忌之夜 · 潜入祭具殿",
    "mood": "mystery",
    "kenBurns": "zoomIn",
    "startMs": 748680,
    "endMs": 862296,
    "startFrame": 22460,
    "endFrame": 25869
  },
  {
    "imgNum": 10,
    "image": "HigurashiTimeline/img_10.jpg",
    "chapterId": "ch2",
    "era": "1982.06 · 目明篇回忆",
    "tag": "昭和57年 · 悟史与诗音",
    "mood": "daily",
    "kenBurns": "panLeft",
    "startMs": 862296,
    "endMs": 959328,
    "startFrame": 25869,
    "endFrame": 28780
  },
  {
    "imgNum": 11,
    "image": "HigurashiTimeline/img_11.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 目明篇",
    "tag": "真相揭穿 · 地下石牢掉包",
    "mood": "horror",
    "kenBurns": "zoomInFast",
    "startMs": 959328,
    "endMs": 1026888,
    "startFrame": 28780,
    "endFrame": 30807
  },
  {
    "imgNum": 12,
    "image": "HigurashiTimeline/img_12.jpg",
    "chapterId": "ch2",
    "era": "1983.06 · 目明篇",
    "tag": "百年梨花 · 针管奇袭对峙",
    "mood": "horror",
    "kenBurns": "panRight",
    "startMs": 1026888,
    "endMs": 1143072,
    "startFrame": 30807,
    "endFrame": 34292
  },
  {
    "imgNum": 13,
    "image": "HigurashiTimeline/img_13.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 祟杀篇",
    "tag": "暴雨山路 · 埋尸夜遇鹰野",
    "mood": "mystery",
    "kenBurns": "zoomIn",
    "startMs": 1149768,
    "endMs": 1275360,
    "startFrame": 34493,
    "endFrame": 38261
  },
  {
    "imgNum": 14,
    "image": "HigurashiTimeline/img_14.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 祟杀篇",
    "tag": "不可能犯罪 · 掘墓空坑",
    "mood": "horror",
    "kenBurns": "zoomOut",
    "startMs": 1275360,
    "endMs": 1346208,
    "startFrame": 38261,
    "endFrame": 40386
  },
  {
    "imgNum": 15,
    "image": "HigurashiTimeline/img_15.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 皆杀篇",
    "tag": "终极底牌 · 梨花与神明羽入",
    "mood": "revelation",
    "kenBurns": "panLeft",
    "startMs": 1346208,
    "endMs": 1454712,
    "startFrame": 40386,
    "endFrame": 43641
  },
  {
    "imgNum": 16,
    "image": "HigurashiTimeline/img_16.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 皆杀篇",
    "tag": "时间静止 · 黑衣真凶鹰野三四",
    "mood": "climax",
    "kenBurns": "zoomInFast",
    "startMs": 1454712,
    "endMs": 1581840,
    "startFrame": 43641,
    "endFrame": 47455
  },
  {
    "imgNum": 17,
    "image": "HigurashiTimeline/img_17.jpg",
    "chapterId": "ch3",
    "era": "1983.06 · 皆杀篇解密",
    "tag": "终末作战 · 伪造火山毒气",
    "mood": "horror",
    "kenBurns": "panRight",
    "startMs": 1581840,
    "endMs": 1675416,
    "startFrame": 47455,
    "endFrame": 50262
  },
  {
    "imgNum": 18,
    "image": "HigurashiTimeline/img_18.jpg",
    "chapterId": "ch4",
    "era": "SHOWA 53–58 · 鹰野前史",
    "tag": "高野一二三笔记 · 成神执念",
    "mood": "revelation",
    "kenBurns": "zoomIn",
    "startMs": 1682112,
    "endMs": 1810632,
    "startFrame": 50463,
    "endFrame": 54319
  },
  {
    "imgNum": 19,
    "image": "HigurashiTimeline/img_19.jpg",
    "chapterId": "ch4",
    "era": "1978.06 · 暇溃篇",
    "tag": "昭和53年 · 展望台死亡预言",
    "mood": "mystery",
    "kenBurns": "panLeft",
    "startMs": 1810632,
    "endMs": 1933728,
    "startFrame": 54319,
    "endFrame": 58012
  },
  {
    "imgNum": 20,
    "image": "HigurashiTimeline/img_20.jpg",
    "chapterId": "ch4",
    "era": "1982–1983 · 第四作祟真相",
    "tag": "诊所地下 · 沉睡的北条悟史",
    "mood": "revelation",
    "kenBurns": "zoomIn",
    "startMs": 1933728,
    "endMs": 2009808,
    "startFrame": 58012,
    "endFrame": 60294
  },
  {
    "imgNum": 21,
    "image": "HigurashiTimeline/img_21.jpg",
    "chapterId": "ch4",
    "era": "1983.06 · 祭囃篇",
    "tag": "后山决战 · 羽入实体化破敌",
    "mood": "climax",
    "kenBurns": "zoomOut",
    "startMs": 2009808,
    "endMs": 2142864,
    "startFrame": 60294,
    "endFrame": 64286
  },
  {
    "imgNum": 22,
    "image": "HigurashiTimeline/img_22.jpg",
    "chapterId": "ch4",
    "era": "1983.06.23 · 祭囃篇终幕",
    "tag": "奇迹破局 · 金色绵流溪畔",
    "mood": "healing",
    "kenBurns": "panRight",
    "startMs": 2142864,
    "endMs": 2142864,
    "startFrame": 64286,
    "endFrame": 64286
  },
  {
    "imgNum": 23,
    "image": "HigurashiTimeline/img_23.jpg",
    "chapterId": "ch5",
    "era": "1987 · 乡坏篇",
    "tag": "圣露琪亚学园 · 挚友裂痕",
    "mood": "mystery",
    "kenBurns": "panLeft",
    "startMs": 2149560,
    "endMs": 2287536,
    "startFrame": 64487,
    "endFrame": 68626
  },
  {
    "imgNum": 24,
    "image": "HigurashiTimeline/img_24.jpg",
    "chapterId": "ch5",
    "era": "1988 · 乡坏篇",
    "tag": "碎片神域 · 艾乌阿赐予轮回",
    "mood": "revelation",
    "kenBurns": "zoomIn",
    "startMs": 2287536,
    "endMs": 2398872,
    "startFrame": 68626,
    "endFrame": 71966
  },
  {
    "imgNum": 25,
    "image": "HigurashiTimeline/img_25.jpg",
    "chapterId": "ch5",
    "era": "1983 · 业/卒核心手法",
    "tag": "魔女沙都子 · 盗取H173与左轮",
    "mood": "horror",
    "kenBurns": "zoomInFast",
    "startMs": 2398872,
    "endMs": 2535624,
    "startFrame": 71966,
    "endFrame": 76069
  },
  {
    "imgNum": 26,
    "image": "HigurashiTimeline/img_26.jpg",
    "chapterId": "ch5",
    "era": "1983 · 祟骗 × 祟明篇",
    "tag": "悔改的铁平 · 枪杀人性自我",
    "mood": "horror",
    "kenBurns": "zoomOut",
    "startMs": 2535624,
    "endMs": 2598456,
    "startFrame": 76069,
    "endFrame": 77954
  },
  {
    "imgNum": 27,
    "image": "HigurashiTimeline/img_27.jpg",
    "chapterId": "ch5",
    "era": "1983 · 猫骗 × 神乐篇",
    "tag": "夕阳教室 · 双生魔女红瞳对峙",
    "mood": "climax",
    "kenBurns": "zoomIn",
    "startMs": 2598456,
    "endMs": 2685216,
    "startFrame": 77954,
    "endFrame": 80556
  },
  {
    "imgNum": 28,
    "image": "HigurashiTimeline/img_28.jpg",
    "chapterId": "ch5",
    "era": "FRAGMENT SEA · 神乐篇",
    "tag": "鬼狩柳樱决战 · 斩裂银色神角",
    "mood": "climax",
    "kenBurns": "zoomOut",
    "startMs": 2685216,
    "endMs": 2729568,
    "startFrame": 80556,
    "endFrame": 81887
  },
  {
    "imgNum": 29,
    "image": "HigurashiTimeline/img_29.jpg",
    "chapterId": "ch5",
    "era": "1988 · 神乐篇和解",
    "tag": "夕阳浅溪 · 褪去红瞳相视而笑",
    "mood": "healing",
    "kenBurns": "panRight",
    "startMs": 2729568,
    "endMs": 2793504,
    "startFrame": 81887,
    "endFrame": 83805
  },
  {
    "imgNum": 30,
    "image": "HigurashiTimeline/img_30.jpg",
    "chapterId": "ch5",
    "era": "1987春 · 真正毕业",
    "tag": "樱花车站 · 各自奔赴未来",
    "mood": "healing",
    "kenBurns": "zoomOut",
    "startMs": 2793504,
    "endMs": 2884872,
    "startFrame": 83805,
    "endFrame": 86546
  }
];

export const CAPTIONS: CaptionCue[] = [
  {
    "text": "昭和五十八年，也就是公元一九八三年，六月。",
    "startMs": 2568,
    "endMs": 8064,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "在日本鹿骨县深山之中，坐落着一个人口不足两千人的偏僻村落——雏见泽。",
    "startMs": 8496,
    "endMs": 16512,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "白天，这里是蝉鸣阵阵、溪水潺潺的世外桃源；",
    "startMs": 16944,
    "endMs": 22680,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "放学后的单间木造教室里，",
    "startMs": 22872,
    "endMs": 25992,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "少年前原圭一正和四名性格各异的少女围坐在一起，",
    "startMs": 26184,
    "endMs": 31704,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "玩着热闹非凡的社团桌游。",
    "startMs": 31896,
    "endMs": 35112,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "然而，只要日历翻过六月中旬一年一度的传统祭典“绵流祭”，",
    "startMs": 35544,
    "endMs": 42264,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "这幅温馨明快的夏日画卷，就会在短短几天之内急转直下，",
    "startMs": 42456,
    "endMs": 48960,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "坠入万劫不复的血色深渊。",
    "startMs": 49152,
    "endMs": 52512,
    "sceneImg": 1,
    "chapterId": "ch0"
  },
  {
    "text": "最诡异的是——每当一场惨剧以死亡画上句号，",
    "startMs": 53184,
    "endMs": 58488,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "时间却仿佛被一只看不见的手强行拨回六月初。",
    "startMs": 58680,
    "endMs": 64128,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "在下一个六月里，昨天还举起柴刀的少女变得温柔善良，",
    "startMs": 64560,
    "endMs": 70224,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "上一轮无辜惨死的伙伴却成了持刀行凶的恶鬼；",
    "startMs": 70416,
    "endMs": 75840,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "有时候凶手像是村里的黑道家族，有时候又像是神明降下的灭世毒气。",
    "startMs": 76032,
    "endMs": 84000,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "从二零零二年龙骑士零七发表原作，到经典动画《无印》与《解》，",
    "startMs": 84432,
    "endMs": 91464,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "再到二零二零年官方续作《寒蝉鸣泣之时·业》与《卒》，",
    "startMs": 91656,
    "endMs": 98280,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "无数观众在初看时都会被庞杂的平行篇章绕得晕头转向。",
    "startMs": 98472,
    "endMs": 105024,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "今天这期视频，",
    "startMs": 105456,
    "endMs": 107688,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "我们就按照“表里篇章配对解密”结合“官方编年史时间轴”的顺序，",
    "startMs": 107880,
    "endMs": 114504,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "像剥洋葱一样，一层一层推翻作品布下的所有烟雾弹——",
    "startMs": 114696,
    "endMs": 120672,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "从昭和五十三年的水坝战争，一路解密到昭和六十三年的双生魔女决战，",
    "startMs": 120864,
    "endMs": 128640,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "带你一次性彻底看懂《寒蝉鸣泣之时》跨越十年的全部真相！",
    "startMs": 128832,
    "endMs": 135576,
    "sceneImg": 2,
    "chapterId": "ch0"
  },
  {
    "text": "让我们先从整个故事的第一组表里对照篇章——",
    "startMs": 138024,
    "endMs": 142800,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "《鬼隐篇》与《罪灭篇》开始说起。",
    "startMs": 142992,
    "endMs": 146880,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "这一组篇章要解开的第一个核心谜题是：为什么原本亲密无间的挚友，",
    "startMs": 147072,
    "endMs": 154368,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "会突然变成索命的恶鬼？",
    "startMs": 154560,
    "endMs": 157752,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "在出题篇《鬼隐篇》里，城里少年前原圭一刚刚转学到雏见泽分校一个月。",
    "startMs": 158184,
    "endMs": 165576,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "班长园崎魅音豪爽大方，同龄少女龙宫礼奈温柔体贴、",
    "startMs": 166008,
    "endMs": 172296,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "看到可爱的东西就会两眼放光喊着“好可爱，想带回家”，",
    "startMs": 172488,
    "endMs": 178584,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "再加上爱设陷阱捉弄人的金发学妹北条沙都子，",
    "startMs": 178776,
    "endMs": 184032,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "以及古手神社的小巫女古手梨花，五个人组成了放学后的游戏社团。",
    "startMs": 184224,
    "endMs": 191520,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "转折点发生在圭一偶然从外来摄影师富竹次郎口中，",
    "startMs": 191952,
    "endMs": 197904,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "听说五年前村里为了反抗政府修建水坝，",
    "startMs": 198096,
    "endMs": 202968,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "曾发生过一起残忍的工地监督分尸杀人案。",
    "startMs": 203160,
    "endMs": 208056,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "当圭一向礼奈和魅音打听这件事时，两个女孩却异口同声地矢口否认，",
    "startMs": 208248,
    "endMs": 215856,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "声称村里从来没有发生过这种事。",
    "startMs": 216048,
    "endMs": 219864,
    "sceneImg": 3,
    "chapterId": "ch1"
  },
  {
    "text": "紧接着，绵流祭当晚，",
    "startMs": 220536,
    "endMs": 223416,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "摄影师富竹次郎竟然在路边用指甲活生生抓破自己的喉咙惨死，",
    "startMs": 223608,
    "endMs": 230784,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "同行的诊所护士鹰野三四离奇失踪！",
    "startMs": 230976,
    "endMs": 235344,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "村里盛传，这是守护神“御社神大人作祟”——连续五年，",
    "startMs": 235776,
    "endMs": 241680,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "每逢绵流祭当晚，必定有一人惨死、一人像被鬼抓走一样人间蒸发，",
    "startMs": 241872,
    "endMs": 249192,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "也就是所谓的“鬼隐”。",
    "startMs": 249384,
    "endMs": 251880,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "老刑警大石藏人私下找到圭一，告诉他一个毛骨悚然的事实：",
    "startMs": 252312,
    "endMs": 258816,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "过去四年作祟的受害者，",
    "startMs": 259008,
    "endMs": 262080,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "全部和圭一身边那四个女孩有着千丝万缕的联系；",
    "startMs": 262272,
    "endMs": 267696,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "而且去年这个时候，社团里原本还有一个名叫北条悟史的少年，",
    "startMs": 267888,
    "endMs": 274320,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "也是在怀疑自己被人跟踪后神秘失踪的！",
    "startMs": 274512,
    "endMs": 278904,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "恐惧的种子一旦种下，日常的每一处细节都开始变形。",
    "startMs": 279336,
    "endMs": 285240,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "当圭一对朋友隐瞒了自己和大石警官接触的事，放学路上，",
    "startMs": 285672,
    "endMs": 291720,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "平时温柔的礼奈突然停下脚步，上半张脸沉入死寂的阴影，",
    "startMs": 291912,
    "endMs": 298632,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "用冰冷刺骨的声音吼出了那句贯穿全剧的名台词——“骗人！（嘘だ！！）”",
    "startMs": 298824,
    "endMs": 305160,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "几天后圭一称病请假在家，礼奈和魅音探望他并留下了一盒亲手做的牡丹饼。",
    "startMs": 305592,
    "endMs": 313728,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "圭一咬开牡丹饼，竟然在里面吃出了一根锋利的缝衣针！",
    "startMs": 313920,
    "endMs": 319464,
    "sceneImg": 4,
    "chapterId": "ch1"
  },
  {
    "text": "彻底崩溃的圭一从学校储物柜里翻出失踪少年北条悟史留下的木头棒球棍防身。",
    "startMs": 320136,
    "endMs": 328656,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "他看到礼奈提着厚重的日式方头柴刀在雨中尾随自己；",
    "startMs": 328848,
    "endMs": 334776,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "直到最后一夜，礼奈和魅音闯进他的房间将他按倒，",
    "startMs": 334968,
    "endMs": 341040,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "魅音从口袋里掏出一支针管，笑着说要给他执行和富竹一样的惩罚。",
    "startMs": 341232,
    "endMs": 348336,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "极度恐慌的圭一挥舞木球棒，把礼奈和魅音双双活活打死在血泊之中！",
    "startMs": 348768,
    "endMs": 356376,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "随后他逃进深夜的公用电话亭，觉得御社神就贴在自己背后，",
    "startMs": 356568,
    "endMs": 363048,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "一边向大石警官嘶吼，一边用双手疯狂抓烂了自己的喉咙气绝身亡。",
    "startMs": 363240,
    "endMs": 370536,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "单看《鬼隐篇》，百分之九十的观众都会得出第一个猜想：",
    "startMs": 370968,
    "endMs": 376896,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "雏见泽是个全员邪教的恐怖村落，礼奈和魅音都是被御社神附体、",
    "startMs": 377088,
    "endMs": 384312,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "合伙谋杀圭一的魔女。",
    "startMs": 384504,
    "endMs": 387384,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "然而，真是这样吗？",
    "startMs": 387816,
    "endMs": 390552,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "当我们翻开与它配对的解题篇《罪灭篇》，真相会让你瞬间脊背发凉，",
    "startMs": 390744,
    "endMs": 397824,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "继而泪流满面。",
    "startMs": 398016,
    "endMs": 400296,
    "sceneImg": 5,
    "chapterId": "ch1"
  },
  {
    "text": "在《罪灭篇》这一个平行世界里，主视角切换到了龙宫礼奈身上。",
    "startMs": 400968,
    "endMs": 407904,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "原来，礼奈并不是什么邪教魔女，而是一个背负着沉重家庭创伤的女孩。",
    "startMs": 408336,
    "endMs": 415896,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "几年前她随母亲搬离雏见泽后父母婚变，",
    "startMs": 416088,
    "endMs": 420960,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "礼奈在极度自责与精神崩溃中产生过“血管里爬满蛆虫”的可怕幻觉，",
    "startMs": 421152,
    "endMs": 428544,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "割腕自残时仿佛听见御社神劝她回到故乡，回村后精神才奇迹般康复。",
    "startMs": 428736,
    "endMs": 436512,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "在这个六月，",
    "startMs": 436944,
    "endMs": 438840,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "为了保护老实的父亲不被坏女人间宫律子及其同伙北条铁平用“仙人跳”骗光家产，",
    "startMs": 439032,
    "endMs": 447360,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "礼奈在垃圾山反抗时失手杀死了律子，又用柴刀劈死了上门勒索的铁平。",
    "startMs": 447552,
    "endMs": 455112,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "当圭一、魅音、梨花和沙都子偶然在垃圾山撞见藏尸袋时，",
    "startMs": 455544,
    "endMs": 462696,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "朋友们非但没有报警或变成恶鬼，反而紧紧握住礼奈颤抖的双手，",
    "startMs": 462888,
    "endMs": 469968,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "发誓共同替她隐瞒罪行、一起去山林深处掩埋尸体！",
    "startMs": 470160,
    "endMs": 476088,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "可悲剧在于，几天后礼奈偶然遇到了护士鹰野三四，",
    "startMs": 476520,
    "endMs": 482160,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "拿到了鹰野编写的神秘调查笔记《三十四号文档》。笔记里宣称：",
    "startMs": 482352,
    "endMs": 489192,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "御社神信仰背后隐藏着远古外星寄生虫与村中御三家的惊天阴谋！",
    "startMs": 489384,
    "endMs": 496728,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "随后，魅音为了防止林业施工挖出尸体，",
    "startMs": 497160,
    "endMs": 501936,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "好心派园崎家的人悄悄转移了埋尸地点；",
    "startMs": 502128,
    "endMs": 506712,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "可在已经开始脖子发痒、听见诡异脚步声的礼奈眼里，",
    "startMs": 506904,
    "endMs": 512592,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "这成了“魅音背叛自己、派黑道灭口”的铁证！",
    "startMs": 512784,
    "endMs": 517488,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "礼奈一步步滑向疯狂，最终带着满桶汽油、",
    "startMs": 517680,
    "endMs": 522840,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "定时炸弹与柴刀劫持了整座雏见泽分校！",
    "startMs": 523032,
    "endMs": 527736,
    "sceneImg": 6,
    "chapterId": "ch1"
  },
  {
    "text": "就在这剑拔弩张的绝境中，全剧第一个跨世界线的奇迹诞生了——",
    "startMs": 528408,
    "endMs": 535008,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "面对指责自己隐瞒过往、拒绝相信任何朋友的礼奈，",
    "startMs": 535440,
    "endMs": 541104,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "前原圭一脑海中突然如闪电般劈开了《鬼隐篇》的记忆碎片！",
    "startMs": 541296,
    "endMs": 547776,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "他想起来了！",
    "startMs": 548208,
    "endMs": 550080,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "在那个血腥的世界里，礼奈每天放学陪他回家、冒雨给他做饭、",
    "startMs": 550272,
    "endMs": 556656,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "哪怕提着柴刀追赶他，其实全是因为看出他精神异常、",
    "startMs": 556848,
    "endMs": 562944,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "想把他从和悟史一样的崩溃边缘拉回来！",
    "startMs": 563136,
    "endMs": 567312,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "魅音送来的牡丹饼里根本没有缝衣针——",
    "startMs": 567744,
    "endMs": 571776,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "那只是魅音恶作剧加了一点辣椒酱，",
    "startMs": 571968,
    "endMs": 576048,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "是陷入重度被害妄想的圭一自己产生了幻觉！",
    "startMs": 576240,
    "endMs": 581352,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "而最后一夜魅音掏出来的更不是毒针管，",
    "startMs": 581544,
    "endMs": 586104,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "仅仅是社团惩罚游戏用来在他衣服上涂鸦的马克笔！",
    "startMs": 586296,
    "endMs": 591672,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "在拆除屋顶炸弹后的月光下，",
    "startMs": 592104,
    "endMs": 595632,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "圭一举起木球棒与手持柴刀的礼奈展开了一场赌上信任的决斗，",
    "startMs": 595824,
    "endMs": 602232,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "最终用一句“我已经打破恶魔的剧本了”将痛哭失声的礼奈紧紧拥入怀中。",
    "startMs": 602424,
    "endMs": 609552,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "【第一层解密拼图，正式锁定】：",
    "startMs": 609984,
    "endMs": 613776,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "《鬼隐篇》与《罪灭篇》就像一面镜子的正反两面——",
    "startMs": 614208,
    "endMs": 619632,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "在《鬼隐篇》发狂的是圭一，在《罪灭篇》发狂的是礼奈。",
    "startMs": 619824,
    "endMs": 626304,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "这彻底推翻了“灵异鬼附身”和“朋友谋害论”！",
    "startMs": 626736,
    "endMs": 631200,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "真正把少年少女变成恶鬼的，",
    "startMs": 631392,
    "endMs": 635088,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "是一种会让人在孤立与高压下产生极端被害妄想、幻视幻听、",
    "startMs": 635280,
    "endMs": 642024,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "脖子奇痒无比并最终抓破喉咙的神秘精神异变。",
    "startMs": 642216,
    "endMs": 647640,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "但是，第一组篇章结束时留下了两个更深的未解之谜：第一，",
    "startMs": 648072,
    "endMs": 654840,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "就算礼奈在《罪灭篇》被成功救赎，绵流祭当晚富竹次郎依然惨死，",
    "startMs": 655032,
    "endMs": 662568,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "几天后全村依然毁灭了；",
    "startMs": 662760,
    "endMs": 666072,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "第二，村里权势滔天的“御三家”之首园崎家，",
    "startMs": 666264,
    "endMs": 671400,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "到底是不是每年连续怪死事件的幕后真凶？",
    "startMs": 671592,
    "endMs": 676536,
    "sceneImg": 7,
    "chapterId": "ch1"
  },
  {
    "text": "带着对园崎家族的怀疑，我们进入第二组表里配对篇章——",
    "startMs": 683232,
    "endMs": 688992,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "《绵流篇》与《目明篇》。",
    "startMs": 689184,
    "endMs": 692112,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "在出题篇《绵流篇》的开头，圭一在玩具店大赛赢下一只精致的洋娃娃。",
    "startMs": 692544,
    "endMs": 699744,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "他觉得班长魅音平时像大叔一样豪爽、不适合女孩子气的礼物，",
    "startMs": 699936,
    "endMs": 706488,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "便随手把娃娃送给了礼奈，完全没注意到魅音瞬间黯淡的眼神。",
    "startMs": 706680,
    "endMs": 713520,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "几天后，圭一在兴宫镇的甜品店邂逅了穿着性感侍应制服、",
    "startMs": 713952,
    "endMs": 720744,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "长相与魅音一模一样却温柔妩媚的双胞胎妹妹——园崎诗音。",
    "startMs": 720936,
    "endMs": 727488,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "到了绵流祭当晚，诗音拉着圭一，",
    "startMs": 727920,
    "endMs": 731880,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "跟随鹰野三四与富竹次郎一起撬锁溜进了古手神社绝对禁止入内的神圣禁地“祭具殿”，",
    "startMs": 732072,
    "endMs": 741000,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "在御社神木雕像下目睹了满屋子锈迹斑斑的古代活祭拷问刑具。",
    "startMs": 741192,
    "endMs": 748008,
    "sceneImg": 8,
    "chapterId": "ch2"
  },
  {
    "text": "闯祸的代价来得快得惊人。",
    "startMs": 748680,
    "endMs": 751872,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "第二天，同闯祭具殿的富竹抓喉惨死，",
    "startMs": 752304,
    "endMs": 756936,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "鹰野三四则在远处的岐阜山林里被发现烧成了焦尸！",
    "startMs": 757128,
    "endMs": 762696,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "紧接着，御三家之一的公由村长失踪，梨花与沙都子也双双人间蒸发。",
    "startMs": 763128,
    "endMs": 770760,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "当圭一和礼奈找上园崎本家对质时，“魅音”竟然爽快承认：",
    "startMs": 770952,
    "endMs": 777456,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "历年作祟全是园崎家为了守护信仰干的，",
    "startMs": 777648,
    "endMs": 782184,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "梨花和沙都子已经被她处决扔进了古井！",
    "startMs": 782376,
    "endMs": 786936,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "随后她将圭一诱入园崎家地下拷问室绑在刑架上，隔着铁栅栏，",
    "startMs": 787128,
    "endMs": 794040,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "圭一还听见被关押的妹妹诗音的哭喊。",
    "startMs": 794232,
    "endMs": 798480,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "后来警方突袭地下室救出圭一和诗音，“魅音”在逃；",
    "startMs": 798912,
    "endMs": 804960,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "可几天后的深夜，“魅音”竟翻墙把圭一骗出门一刀刺进他腹部！",
    "startMs": 805152,
    "endMs": 811776,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "最恐怖的是，在医院病床上，",
    "startMs": 811968,
    "endMs": 815400,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "大石警官告诉圭一两个完全违背物理常识的铁证：",
    "startMs": 815592,
    "endMs": 820752,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "第一，警方早在救出圭一那天，",
    "startMs": 821184,
    "endMs": 825144,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "就已经在地下深井底部打捞出了魅音摔死的尸体——",
    "startMs": 825336,
    "endMs": 830832,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "那昨晚捅伤圭一的“魅音”到底是谁？",
    "startMs": 831024,
    "endMs": 834840,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "第二，法医鉴定显示，鹰野三四那具焦尸的死亡时间，",
    "startMs": 835272,
    "endMs": 841416,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "竟然在绵流祭举办前整整二十四小时！",
    "startMs": 841608,
    "endMs": 846216,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "一个已经死了二十四小时的人，怎么可能在祭典当晚带着圭一逛祭具殿？！",
    "startMs": 846408,
    "endMs": 853464,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "这桩看似闹鬼的不可能犯罪，在解题篇《目明篇》中迎来了教科书级的反转。",
    "startMs": 853896,
    "endMs": 861624,
    "sceneImg": 9,
    "chapterId": "ch2"
  },
  {
    "text": "《目明篇》把时间轴拉回了一年前的昭和五十七年，",
    "startMs": 862296,
    "endMs": 867960,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "以园崎诗音的第一人称揭开了双生姐妹一生错位的悲剧根源。",
    "startMs": 868152,
    "endMs": 874656,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "原来，园崎家世代规矩只允许一个继承人，",
    "startMs": 875088,
    "endMs": 879912,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "长女必须在背上纹刻象征当主的“鬼之刺青”。",
    "startMs": 880104,
    "endMs": 885192,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "可当年这对双胞胎最喜欢互换身份玩耍，就在纹刺青那天，",
    "startMs": 885384,
    "endMs": 892008,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "两人恰好调换了位置！",
    "startMs": 892200,
    "endMs": 895032,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "也就是说，如今在分校当班长的“魅音”，真身其实是妹妹诗音；",
    "startMs": 895464,
    "endMs": 902352,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "而从小被当作多余的次女送进封闭贵族女校圣露琪亚学园、",
    "startMs": 902544,
    "endMs": 909000,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "后来逃回兴宫镇生活的“诗音”，才是本该继承一切的亲姐姐！",
    "startMs": 909192,
    "endMs": 915648,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "昭和五十七年，逃出学园的诗音在假扮妹妹时，",
    "startMs": 916080,
    "endMs": 921480,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "爱上了为了保护妹妹沙都子而忍受叔母百般虐待的温柔少年——北条悟史。",
    "startMs": 921672,
    "endMs": 929568,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "那年绵流祭当晚，北条叔母被人乱棍打死；",
    "startMs": 930000,
    "endMs": 935136,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "诗音不惜暴露双胞胎身份替悟史做不在场证明，",
    "startMs": 935328,
    "endMs": 940632,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "并按照家规在园崎本家亲手用刑具拔掉了自己的三片手指甲谢罪。",
    "startMs": 940824,
    "endMs": 948144,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "可仅仅几天后，去玩具店给沙都子买生日泰迪熊的悟史，",
    "startMs": 948336,
    "endMs": 954312,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "竟在光天化日之下彻底人间蒸发！",
    "startMs": 954504,
    "endMs": 958656,
    "sceneImg": 10,
    "chapterId": "ch2"
  },
  {
    "text": "失去挚爱的诗音从此深信，就是园崎本家暗中杀害了悟史。",
    "startMs": 959328,
    "endMs": 965928,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "时间回到昭和五十八年六月——",
    "startMs": 966360,
    "endMs": 970008,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "当圭一没有把洋娃娃送给暗恋他的真魅音，",
    "startMs": 970200,
    "endMs": 974520,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "看着妹妹伤心落泪的诗音心中压抑了一年的怨恨与那种奇怪的“被害妄想病”彻底爆发了！",
    "startMs": 974712,
    "endMs": 983424,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "偷闯祭具殿次日，",
    "startMs": 983856,
    "endMs": 986496,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "听见本家谈论富竹死讯的诗音误以为家族又要对她和圭一下毒手，",
    "startMs": 986688,
    "endMs": 993240,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "先发制人用电击枪电晕了妹妹魅音，",
    "startMs": 993432,
    "endMs": 997680,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "又在审讯祖母阿魉时失手将老人电死！",
    "startMs": 997872,
    "endMs": 1002456,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "从这一刻起，整个《绵流篇》最大的叙述性诡计揭晓了：",
    "startMs": 1002888,
    "endMs": 1008936,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "自绵流祭第二天起，去学校上课、审问圭一、诱杀公由村长、",
    "startMs": 1009128,
    "endMs": 1015848,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "害死梨花与沙都子的那个“魅音”，",
    "startMs": 1016040,
    "endMs": 1019520,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "从头到尾全都是扎起高马尾冒名顶替的姐姐——园崎诗音！",
    "startMs": 1019712,
    "endMs": 1026216,
    "sceneImg": 11,
    "chapterId": "ch2"
  },
  {
    "text": "在这场疯狂复仇中，还藏着一个极其反常的细节：",
    "startMs": 1026888,
    "endMs": 1032288,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "小巫女古手梨花上门借酱油时，竟然像换了一个成年人一样眼神冰冷，",
    "startMs": 1032480,
    "endMs": 1040064,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "掏出防狼喷雾和一支神秘镇静针管试图制服诗音；",
    "startMs": 1040256,
    "endMs": 1046448,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "失败被反扎一针后，梨花为了不让诗音虐杀自己，竟抓起菜刀当场割喉自尽！",
    "startMs": 1046640,
    "endMs": 1054920,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "而在警方破门前夕，诗音走进地牢强行与真魅音换回衣服，",
    "startMs": 1055352,
    "endMs": 1061904,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "把真魅音电晕推下深井摔死，自己则扮回受害者“诗音”被警察救走！",
    "startMs": 1062096,
    "endMs": 1069128,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "后来在医院外捅伤圭一的根本不是鬼魂，",
    "startMs": 1069320,
    "endMs": 1073712,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "而是从公寓偷溜出来再度扮成魅音的诗音；",
    "startMs": 1073904,
    "endMs": 1078968,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "最终她在爬回公寓阳台时失足坠楼身亡。",
    "startMs": 1079160,
    "endMs": 1084224,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "【第二层解密拼图，水落石出】：",
    "startMs": 1084656,
    "endMs": 1088424,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "在真魅音被推下深井前的最后一刻，她哭着对姐姐喊出了真相：",
    "startMs": 1088856,
    "endMs": 1095480,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "“园崎家根本什么都没做！",
    "startMs": 1095672,
    "endMs": 1098480,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "为了维持御三家的威严，村里发生任何怪事我们都假装是自己干的，",
    "startMs": 1098672,
    "endMs": 1105824,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "其实我们连凶手是谁都不知道！”",
    "startMs": 1106016,
    "endMs": 1109112,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "至此，“园崎黑道真凶论”彻底破产！",
    "startMs": 1109544,
    "endMs": 1113744,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "但留给我们的悬念却推向了最高潮：",
    "startMs": 1113936,
    "endMs": 1117920,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "既然连权倾全村的园崎家都只是虚张声势的背锅侠，那么第一，",
    "startMs": 1118112,
    "endMs": 1124976,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "十岁出头的古手梨花为什么会有那种超越年龄的诡异举动和针管？",
    "startMs": 1125168,
    "endMs": 1132176,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "第二，那具“提前二十四小时死亡”的鹰野三四焦尸，",
    "startMs": 1132368,
    "endMs": 1138200,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "背后究竟藏着怎样一只遮天蔽日的黑手？",
    "startMs": 1138392,
    "endMs": 1143072,
    "sceneImg": 12,
    "chapterId": "ch2"
  },
  {
    "text": "现在，所有线索都将汇聚到第三组表里配对篇章——",
    "startMs": 1149768,
    "endMs": 1155576,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "《祟杀篇》与《皆杀篇》。",
    "startMs": 1155768,
    "endMs": 1158768,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "如果说前两组还在破解“人与人之间的猜疑”，",
    "startMs": 1158960,
    "endMs": 1163664,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "那么这一组将直接掀开整个雏见泽世界的底层真相！",
    "startMs": 1163856,
    "endMs": 1169400,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "在出题篇《祟杀篇》里，北条悟史失踪一年后，",
    "startMs": 1169832,
    "endMs": 1175064,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "贪婪暴戾的人渣叔父北条铁平回到雏见泽，",
    "startMs": 1175256,
    "endMs": 1180440,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "把年幼的沙都子抓回家肆意殴打虐待。",
    "startMs": 1180632,
    "endMs": 1184808,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "由于沙都子小时候曾叛逆谎报过继父家暴，",
    "startMs": 1185240,
    "endMs": 1190232,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "加上她深信“只要自己咬牙忍耐，哥哥悟史就会回来”而死不承认受虐，",
    "startMs": 1190424,
    "endMs": 1197312,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "儿童咨询所拒绝介入。",
    "startMs": 1197504,
    "endMs": 1200480,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "看着在教室里因创伤发作呕吐不止的沙都子，圭一决心替天行道——",
    "startMs": 1200672,
    "endMs": 1207584,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "他在绵流祭当晚把铁平骗到山林小路，用悟史的木球棒将其一击毙命，",
    "startMs": 1207776,
    "endMs": 1215576,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "挖坑深埋，返程暴雨中恰好撞见了开车路过的鹰野三四。",
    "startMs": 1215768,
    "endMs": 1222008,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "然而第二天回到学校，寒蝉全系列最令人头皮发麻的悬疑诡计上演了！",
    "startMs": 1222440,
    "endMs": 1229976,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "魅音、礼奈、梨花乃至全班同学，竟然异口同声地笑着对圭一说：",
    "startMs": 1230408,
    "endMs": 1238088,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "“昨晚绵流祭圭一吃烤玉米、扔沙包的样子太滑稽啦！",
    "startMs": 1238280,
    "endMs": 1244112,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "”——可圭一昨晚明明在山里杀人埋尸，根本没去过祭典！",
    "startMs": 1244304,
    "endMs": 1249608,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "更恐怖的是，沙都子依然遍体鳞伤地哭着跑回家，",
    "startMs": 1250040,
    "endMs": 1255416,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "说叔叔铁平昨晚明明还在家里打骂她！",
    "startMs": 1255608,
    "endMs": 1260000,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "怀疑自己撞鬼的圭一冲进山林，",
    "startMs": 1260432,
    "endMs": 1264176,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "在大石警官的监督下重新挖开自己亲手埋尸的土坑——挖到底部，",
    "startMs": 1264368,
    "endMs": 1271112,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "里面竟然连半根骨头都没有！",
    "startMs": 1271304,
    "endMs": 1274688,
    "sceneImg": 13,
    "chapterId": "ch3"
  },
  {
    "text": "紧接着，身边的人像多米诺骨牌一样接连暴毙：先是鹰野焦尸被发现，",
    "startMs": 1275360,
    "endMs": 1282968,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "接着温和的入江京介医生在诊所“服毒自杀”，大石警官夜间失踪，",
    "startMs": 1283160,
    "endMs": 1290024,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "古手梨花更在神社高高的石阶顶端惨遭开膛破腹！",
    "startMs": 1290216,
    "endMs": 1296120,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "误以为圭一被恶鬼附身的沙都子将圭一推下高高的吊桥。",
    "startMs": 1296552,
    "endMs": 1302600,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "大难不死的圭一第二天爬回村子时，",
    "startMs": 1302792,
    "endMs": 1306920,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "看见的是穿防化服的自卫队与成排运尸袋——一夜之间，",
    "startMs": 1307112,
    "endMs": 1312728,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "“鬼渊沼泽喷发猛毒火山瓦斯”，全村两千多名村民包括礼奈、魅音、",
    "startMs": 1312920,
    "endMs": 1320432,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "沙都子在内无一幸免，史称“雏见泽大灾害”！",
    "startMs": 1320624,
    "endMs": 1325712,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "为什么埋下去的尸体会凭空消失？",
    "startMs": 1326144,
    "endMs": 1330080,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "为什么全班都说看见了另一个圭一？",
    "startMs": 1330272,
    "endMs": 1334352,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "为什么全村会突然被火山毒气灭绝？",
    "startMs": 1334544,
    "endMs": 1338624,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "解题篇《皆杀篇》，终于为我们揭开了震撼人心的终极底牌！",
    "startMs": 1339056,
    "endMs": 1345536,
    "sceneImg": 14,
    "chapterId": "ch3"
  },
  {
    "text": "原来，这部作品真正的绝对主角，一直都是那位看似天真无邪的小巫女——古手梨花！",
    "startMs": 1346208,
    "endMs": 1355328,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "在梨花身边，始终漂浮着一个只有她能看见、",
    "startMs": 1355760,
    "endMs": 1360464,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "头上长着一对带裂痕紫黑色鬼角的神明少女，名叫羽入，",
    "startMs": 1360656,
    "endMs": 1366848,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "她正是千年前被村民奉为“御社神大人”的本尊！",
    "startMs": 1367040,
    "endMs": 1372008,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "每当梨花在昭和五十八年六月被人杀害，羽入就会发动神力，",
    "startMs": 1372440,
    "endMs": 1378896,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "将梨花的意识送入下一个平行世界的六月初，也就是“碎片”。",
    "startMs": 1379088,
    "endMs": 1385592,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "梨花之所以平时装成喊着“咪啪”的可爱孩童，",
    "startMs": 1385784,
    "endMs": 1390752,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "背地里却有着看透世事的冰冷成熟灵魂，",
    "startMs": 1390944,
    "endMs": 1395744,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "是因为她为了逃出昭和五十八年六月必死的宿命，",
    "startMs": 1395936,
    "endMs": 1401336,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "已经在这短短几周的时光里轮回惨死了整整一百年！",
    "startMs": 1401528,
    "endMs": 1407096,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "在《皆杀篇》这个碎片里，百年的情感积累终于引发连锁奇迹：",
    "startMs": 1407528,
    "endMs": 1414128,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "圭一不仅主动把洋娃娃送给了魅音，化解了诗音发狂的导火索；",
    "startMs": 1414320,
    "endMs": 1420824,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "面对铁平家暴沙都子，圭一更阻止了冲动想杀人的诗音，带着全校同学、",
    "startMs": 1421016,
    "endMs": 1428768,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "兴宫伙伴连续多日包围儿童咨询所请愿，",
    "startMs": 1428960,
    "endMs": 1434144,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "甚至单枪匹马说服了固执的园崎家主阿魉婆婆！",
    "startMs": 1434336,
    "endMs": 1439712,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "当全村几百号人站在咨询所门外怒吼声援时，",
    "startMs": 1439904,
    "endMs": 1445136,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "沙都子终于在电话里喊出了那句迟到两年的“救救我”，",
    "startMs": 1445328,
    "endMs": 1450776,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "铁平被警方当场逮捕！",
    "startMs": 1450968,
    "endMs": 1454040,
    "sceneImg": 15,
    "chapterId": "ch3"
  },
  {
    "text": "所有内部矛盾全部完美解决，没有任何一个伙伴发疯！",
    "startMs": 1454712,
    "endMs": 1460400,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "梨花以为自己终于赢了命运。",
    "startMs": 1460592,
    "endMs": 1463784,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "可绵流祭第二天，富竹抓喉惨死、",
    "startMs": 1464216,
    "endMs": 1468440,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "鹰野“焦尸”现世的消息依旧如死神丧钟般敲响！",
    "startMs": 1468632,
    "endMs": 1473696,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "这一次，不再逃避的梨花向伙伴们吐露了雏见泽最大的国家机密——",
    "startMs": 1474128,
    "endMs": 1481040,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "原来，前面所有篇章里让人疑神疑鬼、抓破喉咙的怪病，",
    "startMs": 1481472,
    "endMs": 1488000,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "医学真名叫作“雏见泽症候群”！",
    "startMs": 1488192,
    "endMs": 1491672,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "这是一种只存在于雏见泽的脑内寄生病原体，全村两千人皆是携带者。",
    "startMs": 1491864,
    "endMs": 1499016,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "平时靠空气与水源相安无事，可一旦远离村子或遭受剧烈精神刺激，",
    "startMs": 1499208,
    "endMs": 1506936,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "病情就会从潜伏的 L1、L2 恶化到 L3、L4，",
    "startMs": 1507128,
    "endMs": 1513440,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "直至末期 L5——产生强烈被害妄想、淋巴奇痒幻视蛆虫，",
    "startMs": 1513632,
    "endMs": 1519488,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "最终抓破喉咙自尽！",
    "startMs": 1519680,
    "endMs": 1522512,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "村里的“入江诊所”，",
    "startMs": 1522944,
    "endMs": 1525464,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "真身正是秘密组织“东京”设立的生化研究机构“入江机关”，而古手梨花，",
    "startMs": 1525656,
    "endMs": 1532880,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "正是被认为能分泌特殊信息素安抚全村感染者的“女王感染者”！",
    "startMs": 1533072,
    "endMs": 1539528,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "几天后的深夜，",
    "startMs": 1539960,
    "endMs": 1542096,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "伪装成“小此木造园”园艺工人的黑衣特种部队“山狗”强攻神社。",
    "startMs": 1542288,
    "endMs": 1549056,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "社团伙伴拼死掩护梨花突围，就在即将冲出重围的一刹那，枪声响起，",
    "startMs": 1549248,
    "endMs": 1556832,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "羽入绝望地静止了时间——",
    "startMs": 1557024,
    "endMs": 1560048,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "悬停的子弹正对着圭一的胸膛，而站在黑衣士兵最前方、",
    "startMs": 1560480,
    "endMs": 1566936,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "身穿黑色军官制服并戴着黑贝雷帽开枪处决所有人的幕后真凶，",
    "startMs": 1567128,
    "endMs": 1574352,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "赫然就是本该在绵流祭当晚被烧成焦尸的温柔护士——鹰野三四！",
    "startMs": 1574544,
    "endMs": 1581168,
    "sceneImg": 16,
    "chapterId": "ch3"
  },
  {
    "text": "【第三层解密拼图，所有不可能犯罪一举告破】：",
    "startMs": 1581840,
    "endMs": 1587192,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "看懂了鹰野三四与山狗部队的存在，",
    "startMs": 1587624,
    "endMs": 1591656,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "回看《祟杀篇》的所有灵异迷雾瞬间烟消云散：",
    "startMs": 1591848,
    "endMs": 1597488,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "第一，铁平的尸体之所以消失，",
    "startMs": 1597920,
    "endMs": 1601808,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "是因为鹰野在暴雨夜撞见满身泥水的圭一后，",
    "startMs": 1602000,
    "endMs": 1606968,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "立刻派山狗部队挖走转移了尸体，以免警方封山搜查妨碍她的灭村大计！",
    "startMs": 1607160,
    "endMs": 1614816,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "第二，全班同学之所以说“圭一去了绵流祭”，",
    "startMs": 1615248,
    "endMs": 1620120,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "是因为魅音和伙伴们猜到圭一为了救沙都子去做了危险的事，",
    "startMs": 1620312,
    "endMs": 1626768,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "全班默契地替他编造不在场证明；",
    "startMs": 1626960,
    "endMs": 1631016,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "而沙都子说“叔叔还在家里打我”，",
    "startMs": 1631208,
    "endMs": 1634496,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "是因为目睹哥哥与父母悲剧的沙都子本就是依靠入江诊所每日打针维持的 L3 重症患者，",
    "startMs": 1634688,
    "endMs": 1643520,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "高压断药后产生了铁平仍在屋里的 L5 幻觉！",
    "startMs": 1643712,
    "endMs": 1648512,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "第三，入江自杀、大石失踪全是山狗杀人灭口；",
    "startMs": 1648944,
    "endMs": 1654944,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "而最后杀死全村两千人的根本不是什么火山喷发毒气，",
    "startMs": 1655136,
    "endMs": 1660920,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "而是鹰野三四活剖梨花之后，亲手启动《紧急手册第三十四号》，",
    "startMs": 1661112,
    "endMs": 1667976,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "派部队用人工神经毒气屠杀全村、再伪造成自然灾害的“终末作战”！",
    "startMs": 1668168,
    "endMs": 1675416,
    "sceneImg": 17,
    "chapterId": "ch3"
  },
  {
    "text": "知道了真凶是鹰野三四，",
    "startMs": 1682112,
    "endMs": 1685184,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "我们终于可以把《暇溃篇》与《祭囃篇》揭示的前因后果全部串联起来，",
    "startMs": 1685376,
    "endMs": 1692456,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "按照昭和五十三年到五十八年的官方编年时间线，",
    "startMs": 1692648,
    "endMs": 1698096,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "把过去六年每一年所谓的“御社神作祟”彻底复盘清楚！",
    "startMs": 1698288,
    "endMs": 1703928,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "一切的源头，来自鹰野三四悲惨的前半生。",
    "startMs": 1704360,
    "endMs": 1709472,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "她原名田无美代子，",
    "startMs": 1709904,
    "endMs": 1712640,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "父母车祸双亡后被送进地狱般的黑心孤儿院受尽折磨，",
    "startMs": 1712832,
    "endMs": 1719072,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "是研究雏见泽症候群的老军医高野一二三将她收养救出。",
    "startMs": 1719264,
    "endMs": 1725168,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "然而高野老先生毕生的心血论文，",
    "startMs": 1725360,
    "endMs": 1729296,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "却被“东京”组织的高层权贵当成垃圾肆意羞辱，最终含恨病逝。",
    "startMs": 1729488,
    "endMs": 1736712,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "为了替深爱的祖父正名，美代子改名鹰野三四考取医护资格，",
    "startMs": 1737144,
    "endMs": 1743720,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "依附政界元老小泉组建入江机关。",
    "startMs": 1743912,
    "endMs": 1748064,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "她立下了一个疯狂的誓言：“既然世人不肯承认爷爷的研究，",
    "startMs": 1748256,
    "endMs": 1754304,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "那我就亲手制造一场震惊世界的灭村惨剧，让我自己成为真正的御社神！”",
    "startMs": 1754496,
    "endMs": 1761888,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "沿着官方时间轴一步步往后看：",
    "startMs": 1762320,
    "endMs": 1766208,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十三年（1978年，即《暇溃篇》时间点）：水坝抗争白热化，",
    "startMs": 1766640,
    "endMs": 1774776,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "年轻的东京公安刑警赤坂卫潜入雏见泽调查高官孙子绑架案。",
    "startMs": 1774968,
    "endMs": 1781904,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "在古手神社展望台上，",
    "startMs": 1782096,
    "endMs": 1785000,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "年仅六岁的古手梨花用百年轮回者的低沉声音警告赤坂立刻回东京救怀孕的妻子，",
    "startMs": 1785192,
    "endMs": 1793592,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "并一字不差地预言了未来五年每一场怪死事件以及昭和五十八年她自己的死期。",
    "startMs": 1793784,
    "endMs": 1801728,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "可惜赤坂当时未能参透，妻子雪绘意外流产离世，成了他五年来最大的悔恨。",
    "startMs": 1801920,
    "endMs": 1809960,
    "sceneImg": 18,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十四年（1979年，连续怪死第一年）：",
    "startMs": 1810632,
    "endMs": 1816152,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "水坝工地监督在绵流祭当晚被 L5 发作的工头与工人殴打分尸。",
    "startMs": 1816344,
    "endMs": 1823088,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "这其实是纯粹的偶发病变惨案，",
    "startMs": 1823280,
    "endMs": 1826976,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "但园崎家为了震慑政府默许了“作祟”传闻，",
    "startMs": 1827168,
    "endMs": 1831800,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "入江机关则借机暗中介入回收样本。",
    "startMs": 1831992,
    "endMs": 1836528,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十五年（1980年，连续怪死第二年）：",
    "startMs": 1836960,
    "endMs": 1842552,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "水坝赞成派北条夫妇在白川乡旅行时坠崖身亡——真相令人心碎：",
    "startMs": 1842744,
    "endMs": 1849896,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "当时年仅八岁的北条沙都子因长期家庭矛盾突发 L5 被害妄想，",
    "startMs": 1850088,
    "endMs": 1856784,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "亲手把父母推下了悬崖！",
    "startMs": 1856976,
    "endMs": 1860120,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "所长入江京介拼死拦下了想把沙都子活体解剖的鹰野，",
    "startMs": 1860312,
    "endMs": 1866336,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "用研发中的抑制剂救回了沙都子，并替她抹去了这段崩溃记忆。",
    "startMs": 1866528,
    "endMs": 1872984,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十六年（1981年，连续怪死第三年）：",
    "startMs": 1873416,
    "endMs": 1878960,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "梨花的父亲古手神主突发急病猝死，",
    "startMs": 1879152,
    "endMs": 1883424,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "梨花的母亲则被鹰野三四秘密绑架回诊所地下室，",
    "startMs": 1883616,
    "endMs": 1889064,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "作为第一代女王感染者残忍活体解剖后沉入鬼渊沼泽！",
    "startMs": 1889256,
    "endMs": 1895424,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十七年（1982年，连续怪死第四年）：",
    "startMs": 1895856,
    "endMs": 1901376,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "北条悟史为保护沙都子被逼至 L5 末期，",
    "startMs": 1901568,
    "endMs": 1906560,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "在绵流祭当晚用球棒打死了恶毒的叔母。",
    "startMs": 1906752,
    "endMs": 1911264,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "几天后悟史买完泰迪熊向入江医生求救——悟史其实根本没有死！",
    "startMs": 1911456,
    "endMs": 1918152,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "入江为了救他，",
    "startMs": 1918344,
    "endMs": 1920600,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "将他秘密藏进诊所地下最深处的无菌隔离室进行长期深度镇静治疗，",
    "startMs": 1920792,
    "endMs": 1928280,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "再由山狗抓来一名吸毒死囚伪造顶罪！",
    "startMs": 1928472,
    "endMs": 1933056,
    "sceneImg": 19,
    "chapterId": "ch4"
  },
  {
    "text": "昭和五十八年（1983年，连续怪死第五年）：",
    "startMs": 1933728,
    "endMs": 1939344,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "庇护鹰野的元老小泉去世，",
    "startMs": 1939536,
    "endMs": 1942872,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "“东京”新高层决定三年内彻底关闭并销毁入江机关的一切研究！",
    "startMs": 1943064,
    "endMs": 1949832,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "走投无路的鹰野被政敌野村蛊惑，决定在六月绵流祭发动政变式豪赌：",
    "startMs": 1950024,
    "endMs": 1957536,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "她先给毫不知情的恋人富竹次郎注射了强制诱发 L5 狂暴的禁忌药物 H173；",
    "startMs": 1957728,
    "endMs": 1966200,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "同时利用手下刚好在岐阜县深山发现的一具二十四小时前被烧死的无名女尸，",
    "startMs": 1966392,
    "endMs": 1974768,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "换上自己的牙齿档案伪造假死——这，",
    "startMs": 1974960,
    "endMs": 1979496,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "就是《绵流篇》里“焦尸死亡时间比祭典早二十四小时”的终极真相！",
    "startMs": 1979688,
    "endMs": 1986600,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "随后她捏造了其实早已被入江证伪的“女王死后四十八小时全村狂暴假说”，",
    "startMs": 1986792,
    "endMs": 1994760,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "诱骗内阁签发毒气灭村令！",
    "startMs": 1994952,
    "endMs": 1998432,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "在《皆杀篇》临死前终于看清鹰野真容的梨花与羽入，",
    "startMs": 1998864,
    "endMs": 2004960,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "迎来了本篇第八章终局——《祭囃篇》！",
    "startMs": 2005152,
    "endMs": 2009136,
    "sceneImg": 20,
    "chapterId": "ch4"
  },
  {
    "text": "这一次，千年来一直躲在幕后悲观旁观的羽入，终于凝聚出血肉实体，",
    "startMs": 2009808,
    "endMs": 2017392,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "化名转学生“古手羽入”正式加入雏见泽分校社团！",
    "startMs": 2017584,
    "endMs": 2023248,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "五年来苦练空手道、",
    "startMs": 2023680,
    "endMs": 2026536,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "从未忘记约定的东京刑警赤坂卫也在六月准时重返雏见泽！",
    "startMs": 2026728,
    "endMs": 2033400,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "梨花与羽入提前向富竹、入江、赤坂、大石警官以及圭一社团全员摊牌，",
    "startMs": 2033592,
    "endMs": 2042088,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "组建起前所未有的全明星反击战线！",
    "startMs": 2042280,
    "endMs": 2046576,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "面对手握重兵的山狗部队，",
    "startMs": 2047008,
    "endMs": 2050344,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "大石警官和孩子们打出了一记绝妙的心理战王牌——",
    "startMs": 2050536,
    "endMs": 2055888,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "他们故意在警局伪造出“古手梨花早在四十八小时前就已经意外身亡”的假情报传给东京高层！",
    "startMs": 2056080,
    "endMs": 2065752,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "既然女王已经死了四十八小时，可雏见泽村民却一个都没发疯，",
    "startMs": 2065944,
    "endMs": 2072688,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "鹰野赖以申请毒气灭村的“女王假说”当场不攻自破，",
    "startMs": 2072880,
    "endMs": 2078424,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "“东京”立刻派出正规肃清部队“番犬”前来抓捕叛乱的鹰野！",
    "startMs": 2078616,
    "endMs": 2084616,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "在后山陷阱区，沙都子布下的天罗地网把特种部队山狗耍得团团转，",
    "startMs": 2085048,
    "endMs": 2092248,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "魅音更徒手单挑摔翻了山狗队长小此木！",
    "startMs": 2092440,
    "endMs": 2097384,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "穷途末路的鹰野三四举起手枪，",
    "startMs": 2097816,
    "endMs": 2101584,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "对着挡在众人身前的羽入扣动了最后一颗子弹——时间再次静止，",
    "startMs": 2101776,
    "endMs": 2108352,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "但这一次不再是绝望的告别！",
    "startMs": 2108544,
    "endMs": 2111808,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "古手梨花在静止的时空中迈出脚步，",
    "startMs": 2112000,
    "endMs": 2116200,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "用自己的双手稳稳抓住了那颗宿命的子弹！",
    "startMs": 2116392,
    "endMs": 2121000,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "随着富竹次郎抱住崩溃痛哭的鹰野、",
    "startMs": 2121432,
    "endMs": 2125752,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "承诺陪她一起以田无美代子的身份赎罪治病，持续了一百年、",
    "startMs": 2125944,
    "endMs": 2132592,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "困死在昭和五十八年六月二十二日的漫长轮回，",
    "startMs": 2132784,
    "endMs": 2137776,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "终于迎来了阳光灿烂的六月二十三日！",
    "startMs": 2137968,
    "endMs": 2142192,
    "sceneImg": 21,
    "chapterId": "ch4"
  },
  {
    "text": "如果你只看到二零零七年的《寒蝉·解》，",
    "startMs": 2149560,
    "endMs": 2154048,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "故事到这里就已经是完美大团圆了。",
    "startMs": 2154240,
    "endMs": 2158224,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "然而在二零二零年至二零二一年，由龙骑士零七亲自原案、",
    "startMs": 2158656,
    "endMs": 2165112,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "Passione 制作的官方正统续作《寒蝉鸣泣之时·业》与《卒》，",
    "startMs": 2165304,
    "endMs": 2171352,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "却沿着昭和五十八年之后的官方时间线继续往后推演了五年，",
    "startMs": 2171544,
    "endMs": 2178144,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "抛出了一个让所有老观众倒吸一口凉气的残酷问题：",
    "startMs": 2178336,
    "endMs": 2183856,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "当众人拼死赢得未来之后，长大成人的她们，",
    "startMs": 2184048,
    "endMs": 2188824,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "真的就能永远幸福地走在同一条路上吗？",
    "startMs": 2189016,
    "endMs": 2193336,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "让我们按照《乡坏篇》揭晓的1983至1988年官方时间线，",
    "startMs": 2193768,
    "endMs": 2200728,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "还原这场全新轮回的起因。",
    "startMs": 2200920,
    "endMs": 2204208,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "摆脱百年牢笼后的古手梨花，对外面广阔的世界充满了渴望。",
    "startMs": 2204640,
    "endMs": 2211216,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "她向往考入连诗音都曾就读过的超名门贵族寄宿高中——圣露琪亚学园，",
    "startMs": 2211408,
    "endMs": 2218872,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "并且软磨硬泡拉着最要好的挚友北条沙都子一起苦读备考。",
    "startMs": 2219064,
    "endMs": 2225472,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "昭和六十二年（1987年），十五岁的两人双双考入圣露琪亚学园。",
    "startMs": 2225904,
    "endMs": 2233248,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "可现实很快撕裂了童年的幻想：举止优雅、",
    "startMs": 2233440,
    "endMs": 2238288,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "成绩优异的梨花在贵族名媛圈里如鱼得水；",
    "startMs": 2238480,
    "endMs": 2243400,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "而天性活泼好动、",
    "startMs": 2243592,
    "endMs": 2246232,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "讨厌死记硬背与严苛礼仪规训的沙都子却成绩一落千丈，",
    "startMs": 2246424,
    "endMs": 2252784,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "不仅被丢进高压补习班遭人白眼，",
    "startMs": 2252976,
    "endMs": 2256840,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "还因为设恶作剧陷阱试图引起梨花注意，",
    "startMs": 2257032,
    "endMs": 2261712,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "被学园关进了暗无天日的地下思过室。",
    "startMs": 2261904,
    "endMs": 2266152,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "梨花其实多次伸出手想帮沙都子补习，",
    "startMs": 2266584,
    "endMs": 2270976,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "可自尊心极强又极度缺乏安全感的沙都子却拒绝示弱，",
    "startMs": 2271168,
    "endMs": 2277144,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "反而在心底滋生出扭曲的怨念——“梨花变了，",
    "startMs": 2277336,
    "endMs": 2282040,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "都是圣露琪亚学园把属于我的梨花抢走了！”",
    "startMs": 2282232,
    "endMs": 2286864,
    "sceneImg": 23,
    "chapterId": "ch5"
  },
  {
    "text": "昭和六十三年（1988年），已经成为大学生的圭一、礼奈、",
    "startMs": 2287536,
    "endMs": 2294016,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "魅音陪梨花和沙都子重返雏见泽聚会。",
    "startMs": 2294208,
    "endMs": 2298984,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "独自走进破旧祭具殿的沙都子，触碰到了御社神雕像内发光的神角，",
    "startMs": 2299416,
    "endMs": 2306448,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "瞬间被拉入碎片之海，遇见了比羽入位阶更高、",
    "startMs": 2306640,
    "endMs": 2312136,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "自称羽入“完美本体”的神秘上位存在——艾乌阿！",
    "startMs": 2312328,
    "endMs": 2317488,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "为了排遣全知全能的无聊，",
    "startMs": 2317920,
    "endMs": 2321328,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "艾乌阿赐予了沙都子比当年梨花更可怕的完全体轮回能力：",
    "startMs": 2321520,
    "endMs": 2327664,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "不仅死后能完整保留临终前的全部记忆，",
    "startMs": 2327856,
    "endMs": 2332440,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "而且只要确保“沙都子在梨花死后再自杀”，",
    "startMs": 2332632,
    "endMs": 2337336,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "她就能精准追随梨花跳进同一个平行世界！",
    "startMs": 2337528,
    "endMs": 2342208,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "起初，沙都子只是轮回回昭和五十八年试图口头劝阻梨花别考圣露琪亚，却屡屡失败；",
    "startMs": 2342640,
    "endMs": 2352312,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "直到艾乌阿向沙都子敞开了过去一百年梨花经历过的所有惨剧碎片——",
    "startMs": 2352504,
    "endMs": 2359560,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "看完一切的沙都子彻底蜕变成了冷酷的“确定之魔女”！",
    "startMs": 2359752,
    "endMs": 2365200,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "她在圣露琪亚学园松开巨型吊灯的绳索，将自己与梨花一同砸死，",
    "startMs": 2365632,
    "endMs": 2372784,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "强行把已经毕业五年的梨花重新拽回了昭和五十八年六月的雏见泽！",
    "startMs": 2372976,
    "endMs": 2379888,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "她的计划疯狂而窒息：既然梨花靠奇迹逃出了六月，",
    "startMs": 2380080,
    "endMs": 2385936,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "那我就亲手在每一个六月制造无解的惨剧，",
    "startMs": 2386128,
    "endMs": 2390760,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "直到把梨花向往外界的心彻底折断，让她乖乖一辈子留在雏见泽陪我！",
    "startMs": 2390952,
    "endMs": 2398200,
    "sceneImg": 24,
    "chapterId": "ch5"
  },
  {
    "text": "搞懂了沙都子的动机，",
    "startMs": 2398872,
    "endMs": 2401656,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "再把《业》的四个出题“骗篇”与《卒》的四个解题“明篇”一一配对，",
    "startMs": 2401848,
    "endMs": 2408160,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "所有让老观众百思不得其解的诡异反转瞬间迎刃而解！",
    "startMs": 2408352,
    "endMs": 2414016,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "因为此时羽入已经离开现实只剩残影，",
    "startMs": 2414448,
    "endMs": 2418936,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "村民不会再轻易自然恶化到 L5，",
    "startMs": 2419128,
    "endMs": 2422944,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "于是熟读百年记忆密码的沙都子潜入入江诊所，",
    "startMs": 2423136,
    "endMs": 2428800,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "盗出了鹰野三四那批强制让人发狂的禁忌药剂——H173，",
    "startMs": 2428992,
    "endMs": 2435208,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "还通过黑道买来了一把左轮手枪！",
    "startMs": 2435400,
    "endMs": 2439168,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "第一对：《鬼骗篇 × 鬼明篇》——在这个碎片里，",
    "startMs": 2439600,
    "endMs": 2444568,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "继承了奇迹善意的圭一根本没有怀疑朋友，",
    "startMs": 2444760,
    "endMs": 2449272,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "前原家的门锁却依然染满鲜血，圭一醒来看到礼奈倒在血泊中。是谁干的？",
    "startMs": 2449464,
    "endMs": 2457696,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "正是沙都子趁龙宫礼奈在垃圾山午睡时偷偷注射了 H173！",
    "startMs": 2457888,
    "endMs": 2464416,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "这一次提着柴刀和全套厨刀上门杀人的根本不是圭一，",
    "startMs": 2464608,
    "endMs": 2470464,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "而是被药物强制催疯的礼奈！",
    "startMs": 2470656,
    "endMs": 2474064,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "圭一重伤反杀礼奈后，守在门外的沙都子微笑着用刀割开自己的喉咙，",
    "startMs": 2474256,
    "endMs": 2481528,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "追随死去的梨花进入下一轮！",
    "startMs": 2481720,
    "endMs": 2485104,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "第二对：《绵骗篇 × 绵明篇》——圭一这次学乖了，",
    "startMs": 2485536,
    "endMs": 2490792,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "主动把洋娃娃送给了魅音，诗音压根没嫉妒也没发狂，",
    "startMs": 2490984,
    "endMs": 2496816,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "为什么最后大家还是死在了园崎家地下室？",
    "startMs": 2497008,
    "endMs": 2501688,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "因为沙都子突发奇想，给一百年来精神最坚韧、",
    "startMs": 2501880,
    "endMs": 2507112,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "从没发过病的园崎魅音注射了 H173！",
    "startMs": 2507304,
    "endMs": 2511816,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "被药物逼出被害妄想的魅音以为御三家要害圭一，",
    "startMs": 2512008,
    "endMs": 2517504,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "亲手掐死了妹妹诗音和公由村长；",
    "startMs": 2517696,
    "endMs": 2521656,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "至于梨花，其实是沙都子提前开枪射杀扔进学校化粪池的，",
    "startMs": 2521848,
    "endMs": 2528520,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "最后沙都子再枪杀魅音、饮弹自尽，完美嫁祸给魅音！",
    "startMs": 2528712,
    "endMs": 2534952,
    "sceneImg": 25,
    "chapterId": "ch5"
  },
  {
    "text": "第三对：《祟骗篇 × 祟明篇》——",
    "startMs": 2535624,
    "endMs": 2539368,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "这里出现了《业/卒》最讽刺的一幕蝴蝶效应：由于轮回次数过多，",
    "startMs": 2539560,
    "endMs": 2546376,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "连人渣叔父北条铁平都做起了自己晚年凄凉惨死的跨世界恶梦，",
    "startMs": 2546568,
    "endMs": 2553432,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "竟痛改前非变成了真心照顾侄女的慈祥好大叔！",
    "startMs": 2553624,
    "endMs": 2559024,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "当沙都子内心善良的人性一面动摇想收手时，",
    "startMs": 2559216,
    "endMs": 2564160,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "分裂出的“魔女沙都子”竟在精神世界里一枪崩掉了自己的“人性自我”！",
    "startMs": 2564352,
    "endMs": 2571240,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "为了继续欺骗梨花，沙都子不仅亲手杀害了悔改的铁平，",
    "startMs": 2571432,
    "endMs": 2577480,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "还在教室里抠喉咙假装家暴呕吐，",
    "startMs": 2577672,
    "endMs": 2581944,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "随后给最心疼她的老刑警大石藏人注射了 H173！",
    "startMs": 2582136,
    "endMs": 2587536,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "最终，发狂的大石警官拔出手枪冲进绵流祭会场大开杀戒，",
    "startMs": 2587728,
    "endMs": 2594496,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "制造了惨绝人寰的团灭！",
    "startMs": 2594688,
    "endMs": 2597784,
    "sceneImg": 26,
    "chapterId": "ch5"
  },
  {
    "text": "第四对：《猫骗篇 × 神乐篇》——经历连番血腥肠流折磨、",
    "startMs": 2598456,
    "endMs": 2604792,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "几近精神崩溃的梨花刚想放弃圣露琪亚，命运却开了一个终极玩笑：",
    "startMs": 2604984,
    "endMs": 2612424,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "在这个崭新的碎片里，",
    "startMs": 2612616,
    "endMs": 2615328,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "连本篇大反派鹰野三四都因为轮回记忆碎片的冲击产生了悔悟，",
    "startMs": 2615520,
    "endMs": 2622312,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "在绵流祭当晚主动向梨花自首认罪、彻底终止了灭村计划！",
    "startMs": 2622504,
    "endMs": 2628840,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "眼看昭和五十八年已经没有任何敌人，",
    "startMs": 2629272,
    "endMs": 2633520,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "梨花高兴地重新提起“想考圣露琪亚学园”的梦想——",
    "startMs": 2633712,
    "endMs": 2639256,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "站在身旁的沙都子瞬间眼神冰冷！",
    "startMs": 2639448,
    "endMs": 2643312,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "但这一次，羽入最后的残影在碎片之海点醒了梨花：",
    "startMs": 2643744,
    "endMs": 2649504,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "古手神社祭具殿的御社神雕像腹中，",
    "startMs": 2649696,
    "endMs": 2653800,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "藏着一把能彻底抹杀轮回者灵魂的神剑碎片——鬼狩柳樱！",
    "startMs": 2653992,
    "endMs": 2660088,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "当梨花发现神剑早已被人盗走，",
    "startMs": 2660280,
    "endMs": 2664024,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "又在生日聚会上听到沙都子脱口说出“连这个碎片的伙伴都还没打开过的礼物盒内容”时，",
    "startMs": 2664216,
    "endMs": 2672712,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "长达百余次新轮回的终极黑幕终于撕开——把梨花重新拖回地狱的人，",
    "startMs": 2672904,
    "endMs": 2680440,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "正是她最珍视的挚友，北条沙都子！",
    "startMs": 2680632,
    "endMs": 2684544,
    "sceneImg": 27,
    "chapterId": "ch5"
  },
  {
    "text": "图穷匕见的两人彻底卸下伪装，手持神剑鬼狩柳樱，横跨分校教室、",
    "startMs": 2685216,
    "endMs": 2692728,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "神社石阶、朱红鸟居与夏日稻田无数个平行碎片，",
    "startMs": 2692920,
    "endMs": 2698920,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "展开了一场惊天动地的双魔女死斗！",
    "startMs": 2699112,
    "endMs": 2703192,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "而在高维的碎片之海，面对视众生痛苦为戏剧的艾乌阿，",
    "startMs": 2703624,
    "endMs": 2710152,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "重新凝聚奇迹信念的羽入接过梨花抛出的神剑鬼狩柳樱，",
    "startMs": 2710344,
    "endMs": 2716464,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "迎着神罚雷光一剑斩裂了艾乌阿悬浮的银色神角！",
    "startMs": 2716656,
    "endMs": 2721888,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "不可一世的上位旁观者瞬间缩小成孩童模样，大笑着认输退场！",
    "startMs": 2722080,
    "endMs": 2728896,
    "sceneImg": 28,
    "chapterId": "ch5"
  },
  {
    "text": "没有了神明与魔女外衣的遮掩，",
    "startMs": 2729568,
    "endMs": 2732952,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "变回十六岁少女模样的梨花和沙都子跌进雏见泽清澈的溪水里，",
    "startMs": 2733144,
    "endMs": 2739864,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "像普通女孩子一样笨拙地挥拳互殴，直到筋疲力尽地并肩躺在浅滩上，",
    "startMs": 2740056,
    "endMs": 2747640,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "哭着吼出了藏在心底最真实的话——",
    "startMs": 2747832,
    "endMs": 2751888,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "梨花说：“我深爱着雏见泽和沙都子，但我也想去外面的世界看看，",
    "startMs": 2752320,
    "endMs": 2758632,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "这难道有错吗？”",
    "startMs": 2758824,
    "endMs": 2760936,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "沙都子说：“我也最喜欢梨花了，可我真的学不会那些死板的功课，",
    "startMs": 2761368,
    "endMs": 2767608,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "我只想留在我们的故乡啊！”",
    "startMs": 2767800,
    "endMs": 2770632,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "这一刻，跨越两个世代的核心母题终于完成了最后的闭合：",
    "startMs": 2771064,
    "endMs": 2777376,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "原来再亲密无间的挚友，",
    "startMs": 2777568,
    "endMs": 2780760,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "也不需要用一辈子捆绑在同一条人生轨道上来证明友情。",
    "startMs": 2780952,
    "endMs": 2787000,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "真正的成熟，是允许你飞向远方，也接纳我留在故乡。",
    "startMs": 2787192,
    "endMs": 2792832,
    "sceneImg": 29,
    "chapterId": "ch5"
  },
  {
    "text": "时间最终定格在昭和六十二年的春天，漫天飞舞的樱花雨中。",
    "startMs": 2793504,
    "endMs": 2800392,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "古手梨花独自穿上了圣露琪亚学园的制服，在圭一、",
    "startMs": 2800824,
    "endMs": 2806488,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "礼奈与魅音的祝福声中踏上远行的列车；",
    "startMs": 2806680,
    "endMs": 2811288,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "而北条沙都子站在故乡明媚的春光里，露出了释然灿烂的笑容，",
    "startMs": 2811480,
    "endMs": 2818200,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "向着挚友用力挥手道别——",
    "startMs": 2818392,
    "endMs": 2821536,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "“就算暂时分开走上不同的道路，只要未来还有什么鸣泣之时，",
    "startMs": 2821968,
    "endMs": 2828568,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "我们也一定会在某个地方再次重逢。”",
    "startMs": 2828760,
    "endMs": 2832480,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "回望整部《寒蝉鸣泣之时》的时间长河：",
    "startMs": 2832912,
    "endMs": 2837760,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "本篇八章用《鬼隐》《绵流》《祟杀》的血色迷局，",
    "startMs": 2838192,
    "endMs": 2843040,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "教会了我们唯有坦诚沟通与无条件的信任，才能击碎名为猜疑的心魔，",
    "startMs": 2843232,
    "endMs": 2850576,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "创造翻越宿命的奇迹；",
    "startMs": 2850768,
    "endMs": 2853888,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "而《业》与《卒》则用五年后的圣露琪亚之劫告诉我们，",
    "startMs": 2854320,
    "endMs": 2859816,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "学会放手与尊重彼此不同的未来，才是少年少女告别童年执念、",
    "startMs": 2860008,
    "endMs": 2866848,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "真正意义上的“毕业”。",
    "startMs": 2867040,
    "endMs": 2869440,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "以上就是《寒蝉鸣泣之时》从昭和五十三年到昭和六十三年官方时间线一步一步解密的全部内容。",
    "startMs": 2869872,
    "endMs": 2880360,
    "sceneImg": 30,
    "chapterId": "ch5"
  },
  {
    "text": "感谢你的耐心观看，我们下期视频再见！",
    "startMs": 2880552,
    "endMs": 2884872,
    "sceneImg": 30,
    "chapterId": "ch5"
  }
];
