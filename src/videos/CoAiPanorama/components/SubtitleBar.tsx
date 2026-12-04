import type React from "react";
import type { Caption } from "@remotion/captions";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS } from "../fonts";

export interface SubtitleBarProps {
  readonly captions: readonly Caption[];
  readonly accentColor: string;
  readonly visible: boolean;
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  captions,
  accentColor,
  visible,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible || captions.length === 0) {
    return null;
  }

  const currentMs = (frame / fps) * 1000;

  // Find active caption (allow tiny 60ms bridge so there is no jarring flicker between consecutive clauses)
  const active = captions.find(
    (c) => currentMs >= c.startMs - 40 && currentMs <= c.endMs + 80,
  );

  if (!active) {
    return null;
  }

  const elapsedMs = currentMs - active.startMs;
  const remainingMs = active.endMs - currentMs;

  const fadeIn = interpolate(elapsedMs, [-40, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const fadeOut = interpolate(remainingMs, [-80, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(elapsedMs, [-40, 160], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 42,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        translate: `0px ${riseY.toFixed(2)}px`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          maxWidth: 1520,
          padding: "14px 32px 14px 24px",
          borderRadius: 14,
          backgroundColor: "rgba(6, 10, 22, 0.84)",
          border: `1px solid rgba(248, 250, 252, 0.14)`,
          boxShadow: "0 14px 40px rgba(0, 0, 0, 0.62)",
        }}
      >
        <div
          style={{
            width: 4,
            alignSelf: "stretch",
            minHeight: 34,
            borderRadius: 4,
            backgroundColor: accentColor,
            boxShadow: `0 0 12px ${accentColor}`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 33,
            fontWeight: 700,
            lineHeight: 1.45,
            letterSpacing: 1.1,
            color: "#F8FAFC",
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.72)",
            textAlign: "center",
            wordBreak: "keep-all",
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
