import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { SceneItem } from "./timelineData";

interface SceneCanvasProps {
  scenes: SceneItem[];
  showParticles: boolean;
}

const PARTICLE_COUNT = 26;

const SingleSceneLayer: React.FC<{
  scene: SceneItem;
  fadeFrames: number;
}> = ({ scene, fadeFrames }) => {
  const frame = useCurrentFrame();
  const effectiveStart = scene.imgNum === 1 ? 0 : scene.startFrame;
  const localFrame = frame - effectiveStart;
  const duration = Math.max(1, scene.endFrame - effectiveStart);
  const progress = Math.min(1, Math.max(0, localFrame / duration));

  // Crossfade opacity
  const opacityIn = interpolate(localFrame, [0, fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacityOut = interpolate(
    localFrame,
    [duration - fadeFrames, duration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const opacity = scene.imgNum === 1 ? opacityOut : Math.min(opacityIn, opacityOut);

  // Subtle deterministic Ken Burns motion per scene mood
  let scale = 1.04;
  let tx = 0;
  let ty = 0;

  if (scene.kenBurns === "zoomIn") {
    scale = interpolate(progress, [0, 1], [1.02, 1.1]);
    ty = interpolate(progress, [0, 1], [4, -6]);
  } else if (scene.kenBurns === "zoomOut") {
    scale = interpolate(progress, [0, 1], [1.11, 1.02]);
    ty = interpolate(progress, [0, 1], [-6, 4]);
  } else if (scene.kenBurns === "panRight") {
    scale = 1.08;
    tx = interpolate(progress, [0, 1], [-26, 26]);
  } else if (scene.kenBurns === "panLeft") {
    scale = 1.08;
    tx = interpolate(progress, [0, 1], [26, -26]);
  } else if (scene.kenBurns === "zoomInFast") {
    scale = interpolate(progress, [0, 1], [1.03, 1.14]);
    // Slight subtle L5 tension micro-tremor for horror scenes
    const shakeX =
      scene.mood === "horror"
        ? Math.sin(localFrame * 0.45) * 1.4
        : 0;
    tx = shakeX;
  }

  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <Img
        src={staticFile(scene.image)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale.toFixed(4)}) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`,
        }}
      />
    </AbsoluteFill>
  );
};

export const SceneCanvas: React.FC<SceneCanvasProps> = ({
  scenes,
  showParticles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeFrames = Math.round(0.6 * fps);

  // Render only currently visible scenes (active + overlapping fade neighbor)
  const visibleScenes = scenes.filter((s) => {
    const start = s.imgNum === 1 ? 0 : s.startFrame - fadeFrames;
    return frame >= start && frame <= s.endFrame + fadeFrames;
  });

  const activeScene =
    scenes.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    scenes[scenes.length - 1];

  const isHorror = activeScene.mood === "horror";
  const isClimax = activeScene.mood === "climax" || activeScene.mood === "revelation";
  const isHealing = activeScene.mood === "healing" || activeScene.mood === "daily";

  // Heartbeat vignette pulse during horror scenes
  const horrorPulse = isHorror
    ? 0.28 + 0.14 * Math.pow(Math.max(0, Math.sin((frame / fps) * Math.PI * 1.8)), 4)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#07040F" }}>
      {visibleScenes.map((sc) => (
        <SingleSceneLayer
          key={sc.imgNum}
          scene={sc}
          fadeFrames={fadeFrames}
        />
      ))}

      {/* Cinematic vignette & bottom scrim for subtitle readability */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(5,3,12,0.58) 100%)",
          pointerEvents: "none",
        }}
      />

      {isHorror && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 42%, rgba(153, 27, 27, ${horrorPulse.toFixed(3)}) 100%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Deterministic floating atmosphere motes (kakera shards / sakura / embers) */}
      {showParticles && (
        <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
            const baseX = random(`hx-${i}`) * 1920;
            const baseY = random(`hy-${i}`) * 1080;
            const speed = 14 + random(`hs-${i}`) * 26;
            const size = 3 + random(`hsz-${i}`) * 6;
            const phase = random(`hp-${i}`) * Math.PI * 2;
            const y = ((baseY - (frame / fps) * speed) % 1140 + 1140) % 1140 - 30;
            const x = baseX + Math.sin((frame / fps) * 0.9 + phase) * 24;
            const alpha =
              (0.18 + 0.25 * (0.5 + 0.5 * Math.sin((frame / fps) * 1.8 + phase))) *
              (isHorror ? 1.1 : 0.85);
            const color = isHorror
              ? "#F87171"
              : isClimax
                ? "#C084FC"
                : isHealing
                  ? "#FDE68A"
                  : "#93C5FD";

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  width: size,
                  height: size,
                  borderRadius: isClimax ? 2 : "50%",
                  transform: isClimax ? `rotate(${(frame * 1.2 + i * 33) % 360}deg)` : undefined,
                  backgroundColor: color,
                  opacity: alpha,
                  boxShadow: `0 0 ${size * 2.2}px ${color}`,
                }}
              />
            );
          })}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
