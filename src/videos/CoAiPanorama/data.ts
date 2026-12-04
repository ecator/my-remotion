import type { Caption } from "@remotion/captions";
import type { NarrationWindow } from "./components/AudioLayer";
import type { ChapterMeta } from "./components/AtmosphereOverlay";
import type { CameraMotion, ScrimMode } from "./components/CinematicImage";
import { GENERATED_SEGMENT_TIMINGS } from "./generatedTiming";

export const COAI_FPS = 30;
export const TRANSITION_FRAMES = 14; // ~0.47s crossfade, safely inside silent lead/tail breath

export type OverlayType =
  | "weibo-hot-search"
  | "deep-sea-kpi"
  | "roadmap"
  | "archive-file-stamp"
  | "literary-mirror"
  | "aptx-bond"
  | "glasses-promise"
  | "evolution-stage-1"
  | "evolution-stage-2"
  | "evolution-stage-3"
  | "balance-broken"
  | "box-office-matrix"
  | "uniqlo-sales"
  | "commercial-flywheel"
  | "cctv-critique"
  | "redemption-pillars"
  | "gosho-quote"
  | "keyhole-finale";

export type TimelineItem =
  | {
      readonly kind: "main-title";
      readonly id: string;
      readonly name: string;
      readonly chapterId: string;
      readonly durationInFrames: number;
      readonly bgImage: string;
    }
  | {
      readonly kind: "chapter-card";
      readonly id: string;
      readonly name: string;
      readonly chapterId: string;
      readonly durationInFrames: number;
      readonly chapterNumber: string;
      readonly englishTag: string;
      readonly title: string;
      readonly subtitle: string;
      readonly bgImage: string;
      readonly accentRole: "crimson" | "cyan" | "gold";
    }
  | {
      readonly kind: "narration-scene";
      readonly id: string;
      readonly name: string;
      readonly chapterId: string;
      readonly durationInFrames: number;
      readonly image: string;
      readonly motion: CameraMotion;
      readonly scrim: ScrimMode;
      readonly overlay: OverlayType;
      readonly accentRole: "crimson" | "cyan" | "gold";
      readonly audioFile: string;
      readonly captions: readonly Caption[];
    };

interface VisualCueMeta {
  readonly name: string;
  readonly image: string;
  readonly motion: CameraMotion;
  readonly scrim: ScrimMode;
  readonly overlay: OverlayType;
  readonly accentRole: "crimson" | "cyan" | "gold";
  readonly extraTailFrames?: number;
}

const SEGMENT_VISUALS: Record<string, VisualCueMeta> = {
  seg_01: {
    name: "序章 01 · 微博热搜风暴",
    image: "CoAiPanorama/illustrations/02_neon_storm_crowd.jpg",
    motion: "zoom-in",
    scrim: "balanced",
    overlay: "weibo-hot-search",
    accentRole: "crimson",
  },
  seg_02: {
    name: "序章 02 · 深海人工呼吸与138亿票房",
    image: "CoAiPanorama/illustrations/03_deep_sea_rescue.jpg",
    motion: "drift-up",
    scrim: "bottom-focus",
    overlay: "deep-sea-kpi",
    accentRole: "cyan",
  },
  seg_03: {
    name: "序章 03 · 三大视角拆解柯哀悬案",
    image: "CoAiPanorama/illustrations/04_detective_dossier_desk.jpg",
    motion: "zoom-out",
    scrim: "balanced",
    overlay: "roadmap",
    accentRole: "gold",
  },
  seg_04: {
    name: "第一章 01 · 帝丹小学初登场与命名密码",
    image: "CoAiPanorama/illustrations/05_classroom_transfer.jpg",
    motion: "pan-right",
    scrim: "left-heavy",
    overlay: "archive-file-stamp",
    accentRole: "crimson",
  },
  seg_05: {
    name: "第一章 02 · 福尔摩斯与艾琳·艾德勒",
    image: "CoAiPanorama/illustrations/06_victorian_london_holmes.jpg",
    motion: "zoom-in",
    scrim: "balanced",
    overlay: "literary-mirror",
    accentRole: "gold",
  },
  seg_06: {
    name: "第一章 03 · APTX-4869 极端排他场域",
    image: "CoAiPanorama/illustrations/07_aptx_secret_lab.jpg",
    motion: "zoom-out",
    scrim: "left-heavy",
    overlay: "aptx-bond",
    accentRole: "crimson",
  },
  seg_07: {
    name: "第一章 04 · 雨中戴眼镜承诺与共犯相棒",
    image: "CoAiPanorama/illustrations/08_rain_glasses_promise.jpg",
    motion: "pan-left",
    scrim: "bottom-focus",
    overlay: "glasses-promise",
    accentRole: "cyan",
  },
  seg_08: {
    name: "第二章 01 · 阶段一：同病相怜的救赎期",
    image: "CoAiPanorama/illustrations/03_deep_sea_rescue.jpg",
    motion: "zoom-out",
    scrim: "bottom-focus",
    overlay: "evolution-stage-1",
    accentRole: "crimson",
  },
  seg_09: {
    name: "第二章 02 · 阶段二：日常融化与克制守护",
    image: "CoAiPanorama/illustrations/10_sunny_soccer_warmth.jpg",
    motion: "pan-left",
    scrim: "left-heavy",
    overlay: "evolution-stage-2",
    accentRole: "gold",
  },
  seg_10: {
    name: "第二章 03 · 阶段三：绝对默契的命运搭档",
    image: "CoAiPanorama/illustrations/11_mystery_train_moonlight.jpg",
    motion: "pan-right",
    scrim: "bottom-focus",
    overlay: "evolution-stage-3",
    accentRole: "cyan",
  },
  seg_11: {
    name: "第二章 04 · 2023《黑铁的鱼影》打破平衡",
    image: "CoAiPanorama/illustrations/12_submarine_turmoil.jpg",
    motion: "zoom-in",
    scrim: "right-heavy",
    overlay: "balance-broken",
    accentRole: "crimson",
  },
  seg_12: {
    name: "第三章 01 · 剧场版票房矩阵与叙事缝隙",
    image: "CoAiPanorama/illustrations/13_cinema_ip_empire.jpg",
    motion: "pan-left",
    scrim: "balanced",
    overlay: "box-office-matrix",
    accentRole: "cyan",
  },
  seg_13: {
    name: "第三章 02 · 优衣库UT销量与端水营销",
    image: "CoAiPanorama/illustrations/14_retail_ut_store.jpg",
    motion: "zoom-in",
    scrim: "left-heavy",
    overlay: "uniqlo-sales",
    accentRole: "crimson",
  },
  seg_14: {
    name: "第三章 03 · 粉丝阵营“随份子”商业飞轮",
    image: "CoAiPanorama/illustrations/14_retail_ut_store.jpg",
    motion: "zoom-out",
    scrim: "balanced",
    overlay: "commercial-flywheel",
    accentRole: "gold",
  },
  seg_15: {
    name: "第三章 04 · 流量反噬与《今日影评》警示",
    image: "CoAiPanorama/illustrations/15_media_spotlight_critique.jpg",
    motion: "pan-right",
    scrim: "left-heavy",
    overlay: "cctv-critique",
    accentRole: "crimson",
  },
  seg_16: {
    name: "第四章 01 · 超越三角恋：灰原哀的独立救赎",
    image: "CoAiPanorama/illustrations/16_beach_sunset_freedom.jpg",
    motion: "pan-left",
    scrim: "warm-sunset",
    overlay: "redemption-pillars",
    accentRole: "gold",
  },
  seg_17: {
    name: "第四章 02 · 青山刚昌访谈：出乎所有人的意料",
    image: "CoAiPanorama/illustrations/16_beach_sunset_freedom.jpg",
    motion: "zoom-in",
    scrim: "warm-sunset",
    overlay: "gosho-quote",
    accentRole: "gold",
  },
  seg_18: {
    name: "第四章 03 · 第18卷锁孔定格与新生终章",
    image: "CoAiPanorama/illustrations/17_keyhole_vol18_finale.jpg",
    motion: "drift-up",
    scrim: "warm-sunset",
    overlay: "keyhole-finale",
    accentRole: "gold",
    extraTailFrames: 65, // Graceful 2.2s visual hold & fadeout at the end of the essay
  },
};

function getSeg(id: string): TimelineItem {
  const found = GENERATED_SEGMENT_TIMINGS.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Missing generated timing for segment: ${id}`);
  }
  const meta = SEGMENT_VISUALS[id];
  if (!meta) {
    throw new Error(`Missing visual metadata for segment: ${id}`);
  }
  return {
    kind: "narration-scene",
    id: found.id,
    name: meta.name,
    chapterId: found.chapterId,
    durationInFrames: found.durationInFrames + (meta.extraTailFrames ?? 0),
    image: meta.image,
    motion: meta.motion,
    scrim: meta.scrim,
    overlay: meta.overlay,
    accentRole: meta.accentRole,
    audioFile: found.audioFile,
    captions: found.captions,
  };
}

export const TIMELINE_ITEMS: readonly TimelineItem[] = [
  // Opening Title Card (3.6s)
  {
    kind: "main-title",
    id: "card_intro",
    name: "片头主标题 · 30年拉扯与流量密码",
    chapterId: "intro",
    durationInFrames: 108,
    bgImage: "CoAiPanorama/illustrations/01_deep_sea_title.jpg",
  },
  getSeg("seg_01"),
  getSeg("seg_02"),
  getSeg("seg_03"),

  // Chapter 1 Card (2.8s)
  {
    kind: "chapter-card",
    id: "card_ch1",
    name: "第一章片头 · 起源与底色",
    chapterId: "ch1",
    durationInFrames: 84,
    chapterNumber: "01",
    englishTag: "ORIGIN & LITERARY ARCHETYPE",
    title: "起源与底色",
    subtitle: "福尔摩斯、艾琳·艾德勒与灰原哀的诞生",
    bgImage: "CoAiPanorama/illustrations/05_classroom_transfer.jpg",
    accentRole: "crimson",
  },
  getSeg("seg_04"),
  getSeg("seg_05"),
  getSeg("seg_06"),
  getSeg("seg_07"),

  // Chapter 2 Card (2.8s)
  {
    kind: "chapter-card",
    id: "card_ch2",
    name: "第二章片头 · 叙事演进与现状",
    chapterId: "ch2",
    durationInFrames: 84,
    chapterNumber: "02",
    englishTag: "NARRATIVE EVOLUTION",
    title: "叙事演进与现状",
    subtitle: "从同病相怜的救赎，到《黑铁的鱼影》风暴",
    bgImage: "CoAiPanorama/illustrations/11_mystery_train_moonlight.jpg",
    accentRole: "cyan",
  },
  getSeg("seg_08"),
  getSeg("seg_09"),
  getSeg("seg_10"),
  getSeg("seg_11"),

  // Chapter 3 Card (2.8s)
  {
    kind: "chapter-card",
    id: "card_ch3",
    name: "第三章片头 · 商业逻辑与流量密码",
    chapterId: "ch3",
    durationInFrames: 84,
    chapterNumber: "03",
    englishTag: "COMMERCIAL LOGIC & TRAFFIC CODE",
    title: "深层剖析：商业逻辑",
    subtitle: "长寿IP的叙事缝隙、端水营销与流量反噬",
    bgImage: "CoAiPanorama/illustrations/13_cinema_ip_empire.jpg",
    accentRole: "crimson",
  },
  getSeg("seg_12"),
  getSeg("seg_13"),
  getSeg("seg_14"),
  getSeg("seg_15"),

  // Chapter 4 Card (2.8s)
  {
    kind: "chapter-card",
    id: "card_ch4",
    name: "第四章片头 · 结语与归宿",
    chapterId: "ch4",
    durationInFrames: 84,
    chapterNumber: "04",
    englishTag: "REDEMPTION & BEYOND ROMANCE",
    title: "结语与归宿",
    subtitle: "超越恋爱与党争，灰原哀的独立角色救赎",
    bgImage: "CoAiPanorama/illustrations/16_beach_sunset_freedom.jpg",
    accentRole: "gold",
  },
  getSeg("seg_16"),
  getSeg("seg_17"),
  getSeg("seg_18"),
];

// Compute exact global frame layout matching <TransitionSeries> overlap math
export interface ComputedTimelineMetrics {
  readonly totalDurationInFrames: number;
  readonly chapters: readonly ChapterMeta[];
  readonly narrationWindows: readonly NarrationWindow[];
  readonly itemStartFrames: Readonly<Record<string, number>>;
}

function computeTimelineMetrics(): ComputedTimelineMetrics {
  let cursor = 0;
  const itemStartFrames: Record<string, number> = {};
  const narrationWindows: NarrationWindow[] = [];

  const chapterBounds: Record<string, { start: number; end: number }> = {};

  TIMELINE_ITEMS.forEach((item, index) => {
    const start = cursor;
    const end = start + item.durationInFrames;
    itemStartFrames[item.id] = start;

    if (item.kind === "narration-scene") {
      narrationWindows.push({ startFrame: start, endFrame: end });
    }

    if (!chapterBounds[item.chapterId]) {
      chapterBounds[item.chapterId] = { start, end };
    } else {
      chapterBounds[item.chapterId].end = end;
    }

    // Account for <TransitionSeries.Transition> overlap between adjacent sequences
    const isLast = index === TIMELINE_ITEMS.length - 1;
    cursor = isLast ? end : end - TRANSITION_FRAMES;
  });

  const chapterDefs = [
    { id: "intro", indexLabel: "00", shortLabel: "深海风暴" },
    { id: "ch1", indexLabel: "01", shortLabel: "起源底色" },
    { id: "ch2", indexLabel: "02", shortLabel: "叙事演进" },
    { id: "ch3", indexLabel: "03", shortLabel: "商业逻辑" },
    { id: "ch4", indexLabel: "04", shortLabel: "角色救赎" },
  ];

  const chapters: ChapterMeta[] = chapterDefs.map((def) => ({
    id: def.id,
    indexLabel: def.indexLabel,
    shortLabel: def.shortLabel,
    startFrame: chapterBounds[def.id]?.start ?? 0,
    endFrame: chapterBounds[def.id]?.end ?? cursor,
  }));

  return {
    totalDurationInFrames: cursor,
    chapters,
    narrationWindows,
    itemStartFrames,
  };
}

export const TIMELINE_METRICS = computeTimelineMetrics();
export const COAI_TOTAL_DURATION_FRAMES = TIMELINE_METRICS.totalDurationInFrames;
