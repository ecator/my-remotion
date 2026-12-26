import { loadFont as loadNotoSansSC } from "@remotion/google-fonts/NotoSansSC";
import { loadFont as loadNotoSerifSC } from "@remotion/google-fonts/NotoSerifSC";

const sans = loadNotoSansSC("normal", {
  weights: ["400", "700"],
  ignoreTooManyRequestsWarning: true,
});

const serif = loadNotoSerifSC("normal", {
  weights: ["700", "900"],
  ignoreTooManyRequestsWarning: true,
});

export const FONT_SANS = `${sans.fontFamily}, "PingFang SC", "Microsoft YaHei", sans-serif`;
export const FONT_SERIF = `${serif.fontFamily}, "Songti SC", "SimSun", serif`;
