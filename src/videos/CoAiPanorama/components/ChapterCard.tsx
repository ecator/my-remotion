import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../fonts";
import { CinematicImage } from "./CinematicImage";

export interface MainTitleCardProps {
  readonly titleMain: string;
  readonly titleSub: string;
  readonly bgImage: string;
  readonly accentCrimson: string;
  readonly accentCyan: string;
}

export const MainTitleCard: React.FC<MainTitleCardProps> = ({
  titleMain,
  titleSub,
  bgImage,
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const emblemScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const titleOpacity = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleRise = interpolate(frame, [10, 32], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subOpacity = interpolate(frame, [24, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [16, 46], [0, 560], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const pillars = ["起源文本", "叙事演进", "商业逻辑", "角色救赎"];

  return (
    <AbsoluteFill>
      <CinematicImage src={bgImage} motion="zoom-in" scrim="chapter-dark" />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: exitOpacity,
          padding: "0 120px",
        }}
      >
        {/* Minimalist APTX-4869 & Detective Keyhole Crest SVG */}
        <div
          style={{
            marginBottom: 26,
            scale: String(emblemScale),
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <svg width={64} height={64} viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="29"
              fill="rgba(7,11,22,0.72)"
              stroke={accentCyan}
              strokeWidth="1.6"
              strokeDasharray="6 4"
            />
            <circle cx="32" cy="24" r="9.5" fill="none" stroke="#F8FAFC" strokeWidth="2.4" />
            <path
              d="M26.5 32 L23.5 47 L40.5 47 L37.5 32"
              fill="none"
              stroke={accentCrimson}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 15,
                letterSpacing: 3.2,
                color: accentCyan,
                fontWeight: 700,
              }}
            >
              DETECTIVE CONAN · DEEP ESSAY ARCHIVE
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 16,
                letterSpacing: 2.5,
                color: "#CBD5E1",
              }}
            >
              深度人物关系与跨媒介商业全景志
            </span>
          </div>
        </div>

        {/* Main Serif Title */}
        <h1
          style={{
            margin: 0,
            fontFamily: FONT_SERIF,
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: 6,
            color: "#F8FAFC",
            textAlign: "center",
            lineHeight: 1.25,
            textShadow: `0 0 36px ${accentCyan}44, 0 8px 32px rgba(0,0,0,0.85)`,
            opacity: titleOpacity,
            translate: `0px ${titleRise.toFixed(1)}px`,
          }}
        >
          {titleMain}
        </h1>

        {/* Sweeping Dual-Tone Accent Rule */}
        <div
          style={{
            marginTop: 26,
            marginBottom: 24,
            height: 3,
            width: lineWidth,
            borderRadius: 4,
            background: `linear-gradient(90deg, transparent 0%, ${accentCrimson} 25%, ${accentCyan} 75%, transparent 100%)`,
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: 3,
            color: "#E2E8F0",
            opacity: subOpacity,
            textShadow: "0 4px 18px rgba(0,0,0,0.8)",
          }}
        >
          {titleSub}
        </div>

        {/* Four Editorial Pillars */}
        <div
          style={{
            marginTop: 42,
            display: "flex",
            gap: 18,
            opacity: subOpacity,
          }}
        >
          {pillars.map((label, idx) => {
            const pOpacity = interpolate(frame, [32 + idx * 5, 46 + idx * 5], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={label}
                style={{
                  opacity: pOpacity,
                  padding: "8px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(15, 23, 42, 0.72)",
                  border:
                    idx % 2 === 0
                      ? `1px solid ${accentCyan}66`
                      : `1px solid ${accentCrimson}66`,
                  fontFamily: FONT_SANS,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: "#E2E8F0",
                }}
              >
                0{idx + 1} · {label}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export interface ChapterDividerProps {
  readonly chapterNumber: string;
  readonly englishTag: string;
  readonly title: string;
  readonly subtitle: string;
  readonly bgImage: string;
  readonly accentColor: string;
  readonly secondaryColor: string;
}

export const ChapterDivider: React.FC<ChapterDividerProps> = ({
  chapterNumber,
  englishTag,
  title,
  subtitle,
  bgImage,
  accentColor,
  secondaryColor,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const intro = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const outro = interpolate(
    frame,
    [durationInFrames - 16, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const opacity = Math.min(intro, outro);

  const barW = interpolate(frame, [6, 30], [0, 440], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const riseY = interpolate(frame, [0, 22], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <CinematicImage src={bgImage} motion="zoom-out" scrim="chapter-dark" />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity,
        }}
      >
        {/* Giant subtle numeral watermark behind title */}
        <div
          style={{
            position: "absolute",
            fontFamily: FONT_MONO,
            fontSize: 320,
            fontWeight: 700,
            color: accentColor,
            opacity: 0.09,
            letterSpacing: 16,
            userSelect: "none",
          }}
        >
          {chapterNumber}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "0 140px",
            translate: `0px ${riseY.toFixed(1)}px`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "6px 20px",
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.78)",
              border: `1px solid ${accentColor}77`,
              marginBottom: 22,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 3,
                color: accentColor,
              }}
            >
              CHAPTER {chapterNumber}
            </span>
            <span style={{ color: "#475569" }}>|</span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 14,
                letterSpacing: 2.2,
                color: "#CBD5E1",
              }}
            >
              {englishTag}
            </span>
          </div>

          <h2
            style={{
              margin: 0,
              fontFamily: FONT_SERIF,
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: 5,
              color: "#F8FAFC",
              lineHeight: 1.3,
              textShadow: `0 6px 28px rgba(0, 0, 0, 0.85)`,
            }}
          >
            {title}
          </h2>

          <div
            style={{
              marginTop: 24,
              marginBottom: 22,
              height: 3,
              width: barW,
              borderRadius: 4,
              background: `linear-gradient(90deg, transparent, ${accentColor}, ${secondaryColor}, transparent)`,
            }}
          />

          <p
            style={{
              margin: 0,
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 400,
              letterSpacing: 2,
              color: "#CBD5E1",
              lineHeight: 1.5,
            }}
          >
            {subtitle}
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
