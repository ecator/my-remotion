import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_SANS, FONT_SERIF } from "./fonts";
import type { ChapterItem, SceneItem } from "./timelineData";

const CHAPTER_SHORT_LABELS = [
  "序章",
  "鬼×罪",
  "绵×目",
  "祟×皆",
  "暇×祭",
  "业×卒",
];

interface TopTimelineHudProps {
  chapters: ChapterItem[];
  activeChapter: ChapterItem;
  activeScene: SceneItem;
  accentColor: string;
}

export const TopTimelineHud: React.FC<TopTimelineHudProps> = ({
  chapters,
  activeChapter,
  activeScene,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const hudOpacity = interpolate(
    frame,
    [0, Math.round(0.6 * fps), durationInFrames - Math.round(0.8 * fps), durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const overallProgress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames)));

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        padding: "22px 42px 26px 42px",
        background:
          "linear-gradient(180deg, rgba(7, 5, 16, 0.88) 0%, rgba(7, 5, 16, 0.56) 68%, rgba(7, 5, 16, 0) 100%)",
        opacity: hudOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        pointerEvents: "none",
      }}
    >
      {/* Left: Era & Scene Tag */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 370 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              backgroundColor: activeChapter.accent || accentColor,
              boxShadow: `0 0 12px ${activeChapter.accent || accentColor}`,
            }}
          />
          <span
            style={{
              fontFamily: "Consolas, 'Courier New', monospace",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: "#E2E8F0",
            }}
          >
            {activeScene.era}
          </span>
          <span
            style={{
              fontFamily: "Consolas, 'Courier New', monospace",
              fontSize: 13,
              fontWeight: 700,
              color: "#94A3B8",
              backgroundColor: "rgba(15, 23, 42, 0.72)",
              border: "1px solid rgba(148, 163, 184, 0.25)",
              borderRadius: 6,
              padding: "2px 8px",
            }}
          >
            IMG-{activeScene.imgNum < 10 ? `0${activeScene.imgNum}` : activeScene.imgNum}/30
          </span>
        </div>
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 23,
            fontWeight: 700,
            color: "#F8FAFC",
            letterSpacing: 1,
            textShadow: "0 2px 10px rgba(0, 0, 0, 0.85)",
          }}
        >
          {activeScene.tag}
        </div>
      </div>

      {/* Center: 6-Stage Official Timeline Stepper */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          flex: 1,
          maxWidth: 680,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            position: "relative",
          }}
        >
          {/* Base track */}
          <div
            style={{
              position: "absolute",
              left: 22,
              right: 22,
              top: 13,
              height: 2,
              backgroundColor: "rgba(148, 163, 184, 0.28)",
            }}
          />
          {/* Active progress track */}
          <div
            style={{
              position: "absolute",
              left: 22,
              width: `${overallProgress * 94}%`,
              top: 13,
              height: 2,
              background: `linear-gradient(90deg, ${accentColor}, ${activeChapter.accent})`,
              boxShadow: `0 0 8px ${activeChapter.accent}`,
            }}
          />

          {chapters.map((ch, idx) => {
            const isActive = ch.id === activeChapter.id;
            const isPast = idx < activeChapter.index;
            return (
              <div
                key={ch.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 5,
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    width: isActive ? 26 : 18,
                    height: isActive ? 26 : 18,
                    marginTop: isActive ? 0 : 4,
                    borderRadius: "50%",
                    backgroundColor: isActive
                      ? ch.accent
                      : isPast
                        ? "rgba(248, 250, 252, 0.85)"
                        : "rgba(15, 23, 42, 0.9)",
                    border: isActive
                      ? "2px solid #FFFFFF"
                      : isPast
                        ? `2px solid ${ch.accent}`
                        : "1.5px solid rgba(148, 163, 184, 0.45)",
                    boxShadow: isActive ? `0 0 16px ${ch.accent}` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Consolas, monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    color: isActive ? "#FFFFFF" : isPast ? "#0F172A" : "#94A3B8",
                  }}
                >
                  {idx}
                </div>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: isActive ? 14 : 12,
                    fontWeight: isActive ? 700 : 400,
                    color: isActive ? "#FFFFFF" : isPast ? "#CBD5E1" : "#64748B",
                    letterSpacing: 0.6,
                    textShadow: "0 1px 6px rgba(0,0,0,0.9)",
                  }}
                >
                  {CHAPTER_SHORT_LABELS[idx] ?? ch.code}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Paired Arc Pill */}
      <div
        style={{
          minWidth: 360,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 5,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 15,
            fontWeight: 700,
            color: "#F8FAFC",
            backgroundColor: "rgba(15, 23, 42, 0.82)",
            border: `1px solid ${activeChapter.accent}88`,
            boxShadow: `0 0 18px ${activeChapter.accent}33`,
            padding: "6px 16px",
            borderRadius: 999,
            letterSpacing: 0.8,
          }}
        >
          {activeChapter.pairedArc}
        </div>
        <div
          style={{
            fontFamily: "Consolas, 'Courier New', monospace",
            fontSize: 12,
            letterSpacing: 1.5,
            color: "#94A3B8",
          }}
        >
          HIGURASHI NO NAKU KORO NI // OFFICIAL TIMELINE
        </div>
      </div>
    </div>
  );
};
