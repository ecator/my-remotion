import type React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export interface NarrationWindow {
  readonly startFrame: number;
  readonly endFrame: number;
}

export interface BgmTrackProps {
  readonly src: string;
  readonly baseVolume: number;
  readonly narrationWindows: readonly NarrationWindow[];
}

export const BgmTrack: React.FC<BgmTrackProps> = ({
  src,
  baseVolume,
  narrationWindows,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Check proximity to narration windows for smooth ducking (swell gently on chapter cards)
  const duckRamp = Math.round(0.55 * fps);
  let voiceFactor = 0;

  for (const w of narrationWindows) {
    if (frame >= w.startFrame - duckRamp && frame <= w.endFrame + duckRamp) {
      const enter = interpolate(frame, [w.startFrame - duckRamp, w.startFrame + 6], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const exit = interpolate(frame, [w.endFrame - 6, w.endFrame + duckRamp], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      voiceFactor = Math.max(voiceFactor, Math.min(enter, exit));
    }
  }

  // Global opening fade-in (1.8s) and ending fade-out (2.5s)
  const masterEnvelope = interpolate(
    frame,
    [0, Math.round(1.8 * fps), durationInFrames - Math.round(2.5 * fps), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // During chapter cards/title swell slightly (1.55x baseVolume), during narration duck to 0.78x baseVolume
  const duckMultiplier = interpolate(voiceFactor, [0, 1], [1.55, 0.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const volume = Math.min(1, Math.max(0, baseVolume * duckMultiplier * masterEnvelope));

  return <Audio name="Documentary Piano & Strings BGM" src={staticFile(src)} loop volume={volume} />;
};
