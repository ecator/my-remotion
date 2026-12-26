import { Audio } from "@remotion/media";
import { zColor } from "@remotion/zod-types";
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import {
  ChapterBumperCard,
  DeductionSummaryCard,
  OpeningTitleOverlay,
} from "./ChapterOverlays";
import { SceneCanvas } from "./SceneCanvas";
import { SubtitleBar } from "./SubtitleBar";
import { CAPTIONS, CHAPTERS, SCENES } from "./timelineData";
import { TopTimelineHud } from "./TopTimelineHud";

export const higurashiTimelineSchema = z.object({
  mainTitle: z.string(),
  subTitle: z.string(),
  accentColor: zColor(),
  bgmVolume: z.number().min(0).max(1).step(0.02),
  subtitleFontSize: z.number().min(24).max(46).step(1),
  showSubtitles: z.boolean(),
  showTimelineHud: z.boolean(),
  showParticles: z.boolean(),
});

export type HigurashiTimelineProps = z.infer<typeof higurashiTimelineSchema>;

export const HigurashiTimeline: React.FC<HigurashiTimelineProps> = ({
  mainTitle,
  subTitle,
  accentColor,
  bgmVolume,
  subtitleFontSize,
  showSubtitles,
  showTimelineHud,
  showParticles,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const activeChapter =
    CHAPTERS.find((c) => frame >= c.startFrame && frame < c.endFrame) ??
    (frame < CHAPTERS[0].startFrame
      ? CHAPTERS[0]
      : CHAPTERS[CHAPTERS.length - 1]);

  const chapterScenes = SCENES.filter((s) => s.chapterId === activeChapter.id);
  const activeScene =
    SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    (frame <= activeChapter.bumperEndFrame
      ? chapterScenes[0] ?? SCENES[0]
      : chapterScenes[chapterScenes.length - 1] ?? SCENES[SCENES.length - 1]);

  // Check if we are in a chapter bumper or deduction card (raise BGM slightly during non-spoken cards)
  const isTitleOrBumper =
    frame < Math.round(2.5 * fps) ||
    CHAPTERS.some(
      (c) =>
        (c.index > 0 && frame >= c.startFrame && frame <= c.bumperEndFrame) ||
        (c.summaryStartFrame !== null &&
          c.summaryEndFrame !== null &&
          frame >= c.summaryStartFrame &&
          frame <= c.summaryEndFrame),
    );

  // Smooth fade-in and fade-out for BGM with automatic ducking under narration
  const bgmBaseEnvelope = interpolate(
    frame,
    [0, Math.round(1.2 * fps), durationInFrames - Math.round(2.0 * fps), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const effectiveBgmVolume =
    bgmVolume * bgmBaseEnvelope * (isTitleOrBumper ? 1.0 : 0.42);

  // Global outro fade to black
  const outroOpacity = interpolate(
    frame,
    [durationInFrames - Math.round(1.5 * fps), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#06030D" }}>
      {/* Seamless melancholic-suspense piano & cicada BGM loop */}
      <Audio
        name="Higurashi Suspense Piano BGM"
        src={staticFile("HigurashiTimeline/bgm.mp3")}
        loop
        volume={effectiveBgmVolume}
      />

      {/* Full Chinese mystery explainer voiceover */}
      <Audio
        name="Higurashi Narration (ZH)"
        src={staticFile("HigurashiTimeline/narration.mp3")}
        volume={1}
      />

      <AbsoluteFill style={{ opacity: outroOpacity }}>
        {/* 30 audited 2020 Passione keyframes with Ken Burns & mood VFX */}
        <SceneCanvas scenes={SCENES} showParticles={showParticles} />

        {/* Official timeline HUD bar */}
        {showTimelineHud && (
          <TopTimelineHud
            chapters={CHAPTERS}
            activeChapter={activeChapter}
            activeScene={activeScene}
            accentColor={accentColor}
          />
        )}

        {/* Frame-accurate Chinese subtitle bar */}
        {!isTitleOrBumper && (
          <SubtitleBar
            captions={CAPTIONS}
            accentColor={activeChapter.accent || accentColor}
            subtitleFontSize={subtitleFontSize}
            showSubtitles={showSubtitles}
          />
        )}

        {/* Opening title card */}
        <OpeningTitleOverlay
          title={mainTitle}
          subtitle={subTitle}
          accentColor={accentColor}
        />

        {/* Chapter transition bumpers & end-of-chapter deduction summary dossiers */}
        {CHAPTERS.map((ch) => (
          <React.Fragment key={ch.id}>
            <ChapterBumperCard chapter={ch} />
            <DeductionSummaryCard chapter={ch} />
          </React.Fragment>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
