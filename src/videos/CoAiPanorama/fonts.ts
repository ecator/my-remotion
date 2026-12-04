import { loadFont as loadNotoSansSC } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadNotoSerifSC } from "@remotion/google-fonts/NotoSerifSC";

// Limit Chinese weights strictly to reduce payload and Studio load time (AGENTS.md 4.1)
const sans = loadNotoSansSC("normal", {
  weights: ["400", "700"],
  ignoreTooManyRequestsWarning: true,
});

const serif = loadNotoSerifSC("normal", {
  weights: ["700"],
  ignoreTooManyRequestsWarning: true,
});

export const FONT_SANS = `${sans.fontFamily}, "Noto Sans CJK SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`;

export const FONT_SERIF = `${serif.fontFamily}, "Noto Serif CJK SC", "Songti SC", "STSong", Georgia, serif`;

export const FONT_MONO =
  '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace';
