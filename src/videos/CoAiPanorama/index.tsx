import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { zColor } from "@remotion/zod-types";
import { AbsoluteFill, staticFile } from "remotion";
import { z } from "zod";
import { AtmosphereOverlay } from "./components/AtmosphereOverlay";
import { BgmTrack } from "./components/AudioLayer";
import { ChapterDivider, MainTitleCard } from "./components/ChapterCard";
import { CinematicImage } from "./components/CinematicImage";
import {
  AptxBondOverlay,
  BalanceBrokenOverlay,
  DeepSeaKpiOverlay,
  EvolutionTimelineOverlay,
  GlassesPromiseOverlay,
  LiteraryMirrorOverlay,
  RoadmapOverlay,
  WeiboHotSearchOverlay,
  ArchiveFileStampOverlay,
  type OverlayThemeProps,
} from "./components/OverlaysPartA";
import {
  BoxOfficeMatrixOverlay,
  CctvCritiqueOverlay,
  CommercialFlywheelOverlay,
  GoshoQuoteOverlay,
  KeyholeFinaleOverlay,
  RedemptionPillarsOverlay,
  UniqloSalesOverlay,
} from "./components/OverlaysPartB";
import { SubtitleBar } from "./components/SubtitleBar";
import {
  COAI_TOTAL_DURATION_FRAMES,
  TIMELINE_ITEMS,
  TIMELINE_METRICS,
  TRANSITION_FRAMES,
  type OverlayType,
} from "./data";

export { COAI_TOTAL_DURATION_FRAMES };

export const coAiPanoramaSchema = z.object({
  titleMain: z.string(),
  titleSub: z.string(),
  accentCrimson: zColor(),
  accentCyan: zColor(),
  accentGold: zColor(),
  showSubtitles: z.boolean(),
  showChapterRail: z.boolean(),
  bgmVolume: z.number().min(0).max(1),
  voiceVolume: z.number().min(0).max(1.5),
});

export type CoAiPanoramaProps = z.infer<typeof coAiPanoramaSchema>;

const renderOverlay = (
  overlay: OverlayType,
  theme: OverlayThemeProps,
): React.ReactNode => {
  switch (overlay) {
    case "weibo-hot-search":
      return <WeiboHotSearchOverlay {...theme} />;
    case "deep-sea-kpi":
      return <DeepSeaKpiOverlay {...theme} />;
    case "roadmap":
      return <RoadmapOverlay {...theme} />;
    case "archive-file-stamp":
      return <ArchiveFileStampOverlay {...theme} />;
    case "literary-mirror":
      return <LiteraryMirrorOverlay {...theme} />;
    case "aptx-bond":
      return <AptxBondOverlay {...theme} />;
    case "glasses-promise":
      return <GlassesPromiseOverlay {...theme} />;
    case "evolution-stage-1":
      return <EvolutionTimelineOverlay {...theme} activeStage={1} />;
    case "evolution-stage-2":
      return <EvolutionTimelineOverlay {...theme} activeStage={2} />;
    case "evolution-stage-3":
      return <EvolutionTimelineOverlay {...theme} activeStage={3} />;
    case "balance-broken":
      return <BalanceBrokenOverlay {...theme} />;
    case "box-office-matrix":
      return <BoxOfficeMatrixOverlay {...theme} />;
    case "uniqlo-sales":
      return <UniqloSalesOverlay {...theme} />;
    case "commercial-flywheel":
      return <CommercialFlywheelOverlay {...theme} />;
    case "cctv-critique":
      return <CctvCritiqueOverlay {...theme} />;
    case "redemption-pillars":
      return <RedemptionPillarsOverlay {...theme} />;
    case "gosho-quote":
      return <GoshoQuoteOverlay {...theme} />;
    case "keyhole-finale":
      return <KeyholeFinaleOverlay {...theme} />;
  }
};

export const CoAiPanorama: React.FC<CoAiPanoramaProps> = ({
  titleMain,
  titleSub,
  accentCrimson,
  accentCyan,
  accentGold,
  showSubtitles,
  showChapterRail,
  bgmVolume,
  voiceVolume,
}) => {
  const theme: OverlayThemeProps = {
    accentCrimson,
    accentCyan,
    accentGold,
  };

  const resolveAccent = (role: "crimson" | "cyan" | "gold") => {
    if (role === "crimson") return accentCrimson;
    if (role === "cyan") return accentCyan;
    return accentGold;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#060A16" }}>
      {/* Continuous atmospheric documentary piano & strings BGM with smart ducking */}
      <BgmTrack
        src="CoAiPanorama/audio/bgm.mp3"
        baseVolume={bgmVolume}
        narrationWindows={TIMELINE_METRICS.narrationWindows}
      />

      {/* Sequential Multi-Chapter Editorial Timeline with Smooth Crossfades */}
      <TransitionSeries>
        {TIMELINE_ITEMS.map((item, idx) => {
          const isLast = idx === TIMELINE_ITEMS.length - 1;
          return (
            <React.Fragment key={item.id}>
              <TransitionSeries.Sequence
                name={item.name}
                durationInFrames={item.durationInFrames}
              >
                {item.kind === "main-title" ? (
                  <MainTitleCard
                    titleMain={titleMain}
                    titleSub={titleSub}
                    bgImage={item.bgImage}
                    accentCrimson={accentCrimson}
                    accentCyan={accentCyan}
                  />
                ) : item.kind === "chapter-card" ? (
                  <ChapterDivider
                    chapterNumber={item.chapterNumber}
                    englishTag={item.englishTag}
                    title={item.title}
                    subtitle={item.subtitle}
                    bgImage={item.bgImage}
                    accentColor={resolveAccent(item.accentRole)}
                    secondaryColor={
                      item.accentRole === "gold" ? accentCrimson : accentCyan
                    }
                  />
                ) : (
                  <AbsoluteFill>
                    <Audio
                      name={`旁白 · ${item.id}`}
                      src={staticFile(item.audioFile)}
                      volume={voiceVolume}
                    />
                    <CinematicImage
                      src={item.image}
                      motion={item.motion}
                      scrim={item.scrim}
                      tintColor={
                        item.id === "seg_08" ? accentCrimson : undefined
                      }
                    />
                    {renderOverlay(item.overlay, theme)}
                    <SubtitleBar
                      captions={item.captions}
                      accentColor={resolveAccent(item.accentRole)}
                      visible={showSubtitles}
                    />
                  </AbsoluteFill>
                )}
              </TransitionSeries.Sequence>

              {!isLast ? (
                <TransitionSeries.Transition
                  presentation={fade()}
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* Persistent Atmospheric Bokeh Particles + Top Editorial Chapter Progress Rail */}
      <AtmosphereOverlay
        chapters={TIMELINE_METRICS.chapters}
        accentCrimson={accentCrimson}
        accentCyan={accentCyan}
        accentGold={accentGold}
        showChapterRail={showChapterRail}
      />
    </AbsoluteFill>
  );
};
