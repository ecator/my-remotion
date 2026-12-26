import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_SANS, FONT_SERIF } from "./fonts";
import type { ChapterItem } from "./timelineData";

interface OpeningTitleProps {
  title: string;
  subtitle: string;
  accentColor: string;
}

export const OpeningTitleOverlay: React.FC<OpeningTitleProps> = ({
  title,
  subtitle,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const endFrame = Math.round(2.5 * fps);

  if (frame > endFrame + 15) {
    return null;
  }

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const fadeOut = interpolate(frame, [endFrame - 18, endFrame + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(12, 6, 22, 0.56) 0%, rgba(5, 3, 12, 0.88) 100%)",
        justifyContent: "center",
        alignItems: "center",
        opacity: fadeOut,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
          padding: "46px 76px",
          borderRadius: 20,
          backgroundColor: "rgba(9, 6, 20, 0.78)",
          border: `1.5px solid ${accentColor}88`,
          boxShadow: `0 0 60px ${accentColor}33, 0 24px 64px rgba(0,0,0,0.75)`,
        }}
      >
        <div
          style={{
            fontFamily: "Consolas, 'Courier New', monospace",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 5,
            color: accentColor,
          }}
        >
          HIGURASHI NO NAKU KORO NI // 1978–1988 COMPLETE MYSTERY
        </div>

        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 68,
            fontWeight: 900,
            color: "#F8FAFC",
            letterSpacing: 5,
            textShadow: `0 4px 26px ${accentColor}66`,
            textAlign: "center",
          }}
        >
          {title}
        </div>

        <div
          style={{
            width: interpolate(frame, [6, 36], [0, 520], {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          }}
        />

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 26,
            fontWeight: 400,
            color: "#CBD5E1",
            letterSpacing: 2.5,
            textAlign: "center",
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ChapterBumperCard: React.FC<{ chapter: ChapterItem }> = ({
  chapter,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (
    chapter.index === 0 ||
    frame < chapter.startFrame ||
    frame > chapter.bumperEndFrame
  ) {
    return null;
  }

  const local = frame - chapter.startFrame;
  const dur = Math.max(1, chapter.bumperEndFrame - chapter.startFrame);

  const opacity = interpolate(
    local,
    [0, 12, dur - 14, dur],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const slideY = interpolate(local, [0, 16], [28, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(local, [8, Math.round(0.9 * fps)], [0, 600], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at center, rgba(15, 10, 30, 0.88) 0%, rgba(6, 4, 14, 0.96) 100%)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          transform: `translateY(${slideY}px)`,
          maxWidth: 1400,
          padding: "0 60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: "Consolas, 'Courier New', monospace",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 4,
            color: chapter.accent,
          }}
        >
          <span>{chapter.code}</span>
          <span style={{ color: "#64748B" }}>//</span>
          <span style={{ color: "#E2E8F0" }}>{chapter.era}</span>
        </div>

        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 64,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 4,
            textAlign: "center",
            textShadow: `0 4px 28px ${chapter.accent}66`,
          }}
        >
          {chapter.title}
        </div>

        <div
          style={{
            width: lineW,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${chapter.accent}, transparent)`,
          }}
        />

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 400,
            color: "#CBD5E1",
            letterSpacing: 2,
            textAlign: "center",
          }}
        >
          {chapter.subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DeductionSummaryCard: React.FC<{ chapter: ChapterItem }> = ({
  chapter,
}) => {
  const frame = useCurrentFrame();

  if (
    !chapter.summary ||
    chapter.summaryStartFrame === null ||
    chapter.summaryEndFrame === null ||
    frame < chapter.summaryStartFrame ||
    frame > chapter.summaryEndFrame
  ) {
    return null;
  }

  const local = frame - chapter.summaryStartFrame;
  const dur = Math.max(1, chapter.summaryEndFrame - chapter.summaryStartFrame);

  const opacity = interpolate(
    local,
    [0, 14, dur - 14, dur],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const scale = interpolate(local, [0, 16], [0.96, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const s = chapter.summary;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(6, 4, 15, 0.84)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 1380,
          padding: "42px 54px",
          borderRadius: 22,
          backgroundColor: "rgba(15, 18, 34, 0.94)",
          border: `1.5px solid ${chapter.accent}99`,
          boxShadow: `0 0 50px ${chapter.accent}28, 0 24px 64px rgba(0,0,0,0.8)`,
          transform: `scale(${scale})`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(148, 163, 184, 0.25)",
            paddingBottom: 18,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 38,
              fontWeight: 900,
              color: "#F8FAFC",
              letterSpacing: 2,
            }}
          >
            {s.title}
          </div>
          <div
            style={{
              fontFamily: "Consolas, monospace",
              fontSize: 16,
              fontWeight: 700,
              color: chapter.accent,
              letterSpacing: 2,
              padding: "6px 14px",
              borderRadius: 8,
              backgroundColor: `${chapter.accent}22`,
              border: `1px solid ${chapter.accent}66`,
            }}
          >
            CASE FILE VERIFIED
          </div>
        </div>

        {/* Debunked & Unlocked two-column layout */}
        <div style={{ display: "flex", gap: 28 }}>
          {/* Debunked */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(127, 29, 29, 0.18)",
              border: "1px solid rgba(248, 113, 113, 0.35)",
              borderRadius: 14,
              padding: "22px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 20,
                fontWeight: 700,
                color: "#FCA5A5",
                letterSpacing: 1,
              }}
            >
              ✕ 已推翻伪解答
            </div>
            {s.debunked.map((item, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  lineHeight: 1.5,
                  color: "#E2E8F0",
                }}
              >
                • {item}
              </div>
            ))}
          </div>

          {/* Unlocked */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(6, 78, 59, 0.22)",
              border: "1px solid rgba(52, 211, 153, 0.4)",
              borderRadius: 14,
              padding: "22px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 20,
                fontWeight: 700,
                color: "#6EE7B7",
                letterSpacing: 1,
              }}
            >
              ✓ 本轮锁定真相
            </div>
            {s.unlocked.map((item, idx) => (
              <div
                key={idx}
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 22,
                  lineHeight: 1.5,
                  color: "#F8FAFC",
                }}
              >
                • {item}
              </div>
            ))}
          </div>
        </div>

        {/* Remaining hook */}
        <div
          style={{
            backgroundColor: "rgba(120, 53, 15, 0.25)",
            border: "1px solid rgba(251, 191, 36, 0.45)",
            borderRadius: 14,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 19,
              fontWeight: 700,
              color: "#FCD34D",
              whiteSpace: "nowrap",
            }}
          >
            ? 下一步核心悬念
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 22,
              lineHeight: 1.45,
              color: "#FEF3C7",
            }}
          >
            {s.remaining}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
