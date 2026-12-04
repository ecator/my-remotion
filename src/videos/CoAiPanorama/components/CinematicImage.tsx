import type React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type CameraMotion =
  | "zoom-in"
  | "zoom-out"
  | "pan-left"
  | "pan-right"
  | "drift-up"
  | "drift-down";

export type ScrimMode =
  | "balanced"
  | "left-heavy"
  | "right-heavy"
  | "bottom-focus"
  | "warm-sunset"
  | "chapter-dark";

export interface CinematicImageProps {
  readonly src: string;
  readonly motion?: CameraMotion;
  readonly scrim?: ScrimMode;
  readonly tintColor?: string;
}

export const CinematicImage: React.FC<CinematicImageProps> = ({
  src,
  motion = "zoom-in",
  scrim = "balanced",
  tintColor,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, Math.max(durationInFrames, 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  let scale = 1.06;
  let tx = 0;
  let ty = 0;

  switch (motion) {
    case "zoom-in":
      scale = interpolate(progress, [0, 1], [1.02, 1.11]);
      tx = interpolate(progress, [0, 1], [-8, 8]);
      break;
    case "zoom-out":
      scale = interpolate(progress, [0, 1], [1.12, 1.03]);
      ty = interpolate(progress, [0, 1], [-6, 6]);
      break;
    case "pan-left":
      scale = 1.1;
      tx = interpolate(progress, [0, 1], [28, -28]);
      break;
    case "pan-right":
      scale = 1.1;
      tx = interpolate(progress, [0, 1], [-28, 28]);
      break;
    case "drift-up":
      scale = interpolate(progress, [0, 1], [1.05, 1.11]);
      ty = interpolate(progress, [0, 1], [18, -18]);
      break;
    case "drift-down":
      scale = interpolate(progress, [0, 1], [1.09, 1.04]);
      ty = interpolate(progress, [0, 1], [-18, 18]);
      break;
  }

  let overlayGradient =
    "linear-gradient(180deg, rgba(6,10,22,0.58) 0%, rgba(6,10,22,0.12) 28%, rgba(6,10,22,0.20) 64%, rgba(6,10,22,0.86) 100%)";

  if (scrim === "left-heavy") {
    overlayGradient =
      "linear-gradient(90deg, rgba(6,10,22,0.88) 0%, rgba(6,10,22,0.68) 44%, rgba(6,10,22,0.22) 76%, rgba(6,10,22,0.45) 100%), linear-gradient(180deg, rgba(6,10,22,0.55) 0%, rgba(6,10,22,0.0) 24%, rgba(6,10,22,0.84) 100%)";
  } else if (scrim === "right-heavy") {
    overlayGradient =
      "linear-gradient(270deg, rgba(6,10,22,0.90) 0%, rgba(6,10,22,0.72) 45%, rgba(6,10,22,0.20) 76%, rgba(6,10,22,0.40) 100%), linear-gradient(180deg, rgba(6,10,22,0.55) 0%, rgba(6,10,22,0.0) 24%, rgba(6,10,22,0.84) 100%)";
  } else if (scrim === "bottom-focus") {
    overlayGradient =
      "linear-gradient(180deg, rgba(6,10,22,0.54) 0%, rgba(6,10,22,0.08) 32%, rgba(6,10,22,0.46) 68%, rgba(6,10,22,0.92) 100%)";
  } else if (scrim === "warm-sunset") {
    overlayGradient =
      "linear-gradient(180deg, rgba(16,12,24,0.50) 0%, rgba(28,16,14,0.08) 35%, rgba(16,10,18,0.45) 72%, rgba(8,8,16,0.88) 100%)";
  } else if (scrim === "chapter-dark") {
    overlayGradient =
      "radial-gradient(ellipse at 50% 45%, rgba(7,12,26,0.55) 0%, rgba(5,8,18,0.88) 100%)";
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#060A16" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String(scale),
          translate: `${tx.toFixed(2)}px ${ty.toFixed(2)}px`,
        }}
      />
      {tintColor ? (
        <AbsoluteFill
          style={{
            backgroundColor: tintColor,
            opacity: 0.14,
            mixBlendMode: "screen",
          }}
        />
      ) : null}
      <AbsoluteFill style={{ background: overlayGradient }} />
    </AbsoluteFill>
  );
};
