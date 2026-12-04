import type React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_MONO, FONT_SANS } from "../fonts";

export interface ChapterMeta {
  readonly id: string;
  readonly shortLabel: string;
  readonly indexLabel: string;
  readonly startFrame: number;
  readonly endFrame: number;
}

export interface AtmosphereOverlayProps {
  readonly chapters: readonly ChapterMeta[];
  readonly accentCrimson: string;
  readonly accentCyan: string;
  readonly accentGold: string;
  readonly showChapterRail: boolean;
}

const PARTICLE_COUNT = 26;

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  x: random(`coai-px-${i}`) * 1920,
  yStart: random(`coai-py-${i}`) * 1080,
  size: 2 + random(`coai-ps-${i}`) * 4.5,
  speedY: 10 + random(`coai-pvy-${i}`) * 26,
  driftAmp: 12 + random(`coai-pd-${i}`) * 24,
  phase: random(`coai-pph-${i}`) * Math.PI * 2,
  isCrimson: i % 3 === 0,
  baseOpacity: 0.14 + random(`coai-po-${i}`) * 0.28,
}));

export const AtmosphereOverlay: React.FC<AtmosphereOverlayProps> = ({
  chapters,
  accentCrimson,
  accentCyan,
  accentGold,
  showChapterRail,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const timeSec = frame / fps;

  // Hide chapter rail during main opening title (first ~3.5s) and final 2.5s outro
  const railOpacity = showChapterRail
    ? interpolate(
        frame,
        [Math.round(3.2 * fps), Math.round(3.8 * fps), durationInFrames - Math.round(2.5 * fps), durationInFrames - Math.round(1.5 * fps)],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )
    : 0;

  const activeChapter =
    chapters.find((c) => frame >= c.startFrame && frame < c.endFrame) ??
    chapters[chapters.length - 1];

  const isFinale = activeChapter?.id === "ch4";
  const activeAccent = isFinale ? accentGold : accentCyan;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Subtle drifting atmospheric bokeh particles */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {PARTICLES.map((p) => {
          const y = ((p.yStart - timeSec * p.speedY) % 1140 + 1140) % 1140 - 30;
          const x = p.x + Math.sin(timeSec * 0.8 + p.phase) * p.driftAmp;
          const twinkle = 0.65 + 0.35 * Math.sin(timeSec * 1.9 + p.phase);
          const color = isFinale
            ? p.isCrimson
              ? accentGold
              : "#FEF3C7"
            : p.isCrimson
              ? accentCrimson
              : accentCyan;
          return (
            <circle
              key={p.id}
              cx={x}
              cy={y}
              r={p.size}
              fill={color}
              opacity={p.baseOpacity * twinkle}
            />
          );
        })}
      </svg>

      {/* Delicate cinematic lens corner brackets */}
      <div
        style={{
          position: "absolute",
          inset: 22,
          border: "1px solid rgba(148, 163, 184, 0.11)",
          borderRadius: 6,
        }}
      />

      {/* Top Editorial Chapter Navigation & Progress Rail */}
      {railOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 52,
            right: 52,
            opacity: railOpacity,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px 22px",
            borderRadius: 12,
            backgroundColor: "rgba(7, 11, 22, 0.66)",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.38)",
          }}
        >
          {/* Left brand/dossier mark */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: accentCrimson,
                boxShadow: `0 0 12px ${accentCrimson}`,
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: 1.8,
                color: "#E2E8F0",
              }}
            >
              DOSSIER // COAI-30Y
            </span>
          </div>

          {/* Center Chapter Pills */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {chapters.map((ch) => {
              const isActive = ch.id === activeChapter?.id;
              const isDone = frame >= ch.endFrame;
              const chProgress = isDone
                ? 1
                : isActive
                  ? interpolate(frame, [ch.startFrame, ch.endFrame], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 0;

              return (
                <div
                  key={ch.id}
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 14px",
                    borderRadius: 8,
                    backgroundColor: isActive
                      ? "rgba(255, 255, 255, 0.10)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: isActive
                      ? `1px solid ${activeAccent}88`
                      : "1px solid rgba(148, 163, 184, 0.14)",
                    overflow: "hidden",
                  }}
                >
                  {/* Mini bottom progress track inside pill */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: 0,
                      height: 2.5,
                      width: `${Math.round(chProgress * 100)}%`,
                      backgroundColor: isActive ? activeAccent : accentCrimson,
                      opacity: isDone ? 0.6 : 1,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 12,
                      fontWeight: 700,
                      color: isActive ? activeAccent : "#64748B",
                    }}
                  >
                    {ch.indexLabel}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 15,
                      fontWeight: isActive ? 700 : 400,
                      color: isActive
                        ? "#F8FAFC"
                        : isDone
                          ? "#94A3B8"
                          : "#64748B",
                      letterSpacing: 0.6,
                    }}
                  >
                    {ch.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right Timecode */}
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              color: "#94A3B8",
              letterSpacing: 1.2,
              minWidth: 112,
              textAlign: "right",
            }}
          >
            {formatTimecode(frame, fps)} / {formatTimecode(durationInFrames, fps)}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function formatTimecode(frame: number, fps: number): string {
  const totalSec = Math.max(0, Math.floor(frame / fps));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${pad2(m)}:${pad2(s)}`;
}
