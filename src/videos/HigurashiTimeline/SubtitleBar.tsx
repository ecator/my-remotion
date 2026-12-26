import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "./fonts";
import type { CaptionCue } from "./timelineData";

interface SubtitleBarProps {
  captions: CaptionCue[];
  accentColor: string;
  subtitleFontSize: number;
  showSubtitles: boolean;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  captions,
  accentColor,
  subtitleFontSize,
  showSubtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!showSubtitles) {
    return null;
  }

  const nowMs = (frame / fps) * 1000;

  // Binary search for active cue
  let lo = 0;
  let hi = captions.length - 1;
  let active: CaptionCue | null = null;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const c = captions[mid];
    if (nowMs < c.startMs) {
      hi = mid - 1;
    } else if (nowMs > c.endMs) {
      lo = mid + 1;
    } else {
      active = c;
      break;
    }
  }

  if (!active) {
    return null;
  }

  const elapsedMs = nowMs - active.startMs;
  const remainingMs = active.endMs - nowMs;
  const fadeIn = interpolate(elapsedMs, [0, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(remainingMs, [0, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(elapsedMs, [0, 130], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        padding: "46px 96px 42px 96px",
        background:
          "linear-gradient(0deg, rgba(5, 3, 12, 0.90) 0%, rgba(5, 3, 12, 0.56) 62%, rgba(5, 3, 12, 0) 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY.toFixed(2)}px)`,
          maxWidth: 1540,
          padding: "14px 34px",
          borderRadius: 16,
          backgroundColor: "rgba(9, 11, 24, 0.84)",
          border: `1px solid ${accentColor}66`,
          boxShadow: "0 10px 32px rgba(0, 0, 0, 0.72)",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: subtitleFontSize,
            fontWeight: 700,
            lineHeight: 1.5,
            letterSpacing: 1.2,
            color: "#F8FAFC",
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.95)",
            wordBreak: "keep-all",
            overflowWrap: "break-word",
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
