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
import type { OverlayThemeProps } from "./OverlaysPartA";

const cardGlassStyle: React.CSSProperties = {
  backgroundColor: "rgba(9, 14, 28, 0.84)",
  border: "1px solid rgba(148, 163, 184, 0.22)",
  borderRadius: 16,
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.58)",
};

/* ============================================================================
 * seg_12: 剧场版票房柱状图 + 长寿IP主线叙事缝隙对比
 * ========================================================================== */
const BOX_OFFICE_DATA = [
  { code: "M22", title: "零的执行人", year: "2018", val: 91.8, highlight: false },
  { code: "M23", title: "绀青之拳", year: "2019", val: 93.7, highlight: false },
  { code: "M24", title: "绯色的子弹", year: "2021", val: 76.5, highlight: false },
  { code: "M25", title: "万圣节的新娘", year: "2022", val: 97.8, highlight: false },
  { code: "M26", title: "黑铁的鱼影", year: "2023", val: 138.8, highlight: true },
] as const;

export const BoxOfficeMatrixOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chartEnter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const gapEnter = spring({
    frame: frame - 340,
    fps,
    config: { damping: 18, stiffness: 105 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Left: Movie Box Office Bar Chart */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 134,
          width: 780,
          ...cardGlassStyle,
          borderColor: `${accentCyan}55`,
          padding: "24px 30px",
          opacity: chartEnter,
          translate: `${interpolate(chartEnter, [0, 1], [-40, 0]).toFixed(1)}px 0px`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accentCyan, letterSpacing: 2 }}>
              CROSS-MEDIA IP ENGINE // 剧场版日本本土票房跃升
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: FONT_SERIF,
                fontSize: 30,
                fontWeight: 700,
                color: "#F8FAFC",
              }}
            >
              《名侦探柯南》年货剧场版票房曲线（亿日元）
            </div>
          </div>
        </div>

        {/* Bar chart area */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            height: 295,
            paddingTop: 32,
            paddingBottom: 10,
            gap: 20,
            borderBottom: "1px solid rgba(148, 163, 184, 0.25)",
          }}
        >
          {BOX_OFFICE_DATA.map((item, idx) => {
            const barProg = interpolate(
              frame,
              [24 + idx * 14, 62 + idx * 14],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              },
            );
            const hPx = (item.val / 150) * 230 * barProg;
            return (
              <div
                key={item.code}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: item.highlight ? 24 : 18,
                    fontWeight: 700,
                    color: item.highlight ? "#FDA4AF" : "#CBD5E1",
                    marginBottom: 8,
                    opacity: barProg,
                  }}
                >
                  {(item.val * barProg).toFixed(1)}亿
                </div>
                <div
                  style={{
                    width: "68%",
                    height: hPx,
                    borderRadius: "10px 10px 3px 3px",
                    background: item.highlight
                      ? `linear-gradient(180deg, ${accentCrimson} 0%, #9F1239 100%)`
                      : `linear-gradient(180deg, ${accentCyan}CC 0%, #1E3A8A 100%)`,
                    boxShadow: item.highlight
                      ? `0 0 28px ${accentCrimson}66`
                      : "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* X Axis labels */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 12,
            gap: 20,
          }}
        >
          {BOX_OFFICE_DATA.map((item) => (
            <div key={item.code} style={{ flex: 1, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: item.highlight ? "#FDA4AF" : "#94A3B8",
                }}
              >
                {item.code} ({item.year})
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: FONT_SANS,
                  fontSize: 15,
                  fontWeight: item.highlight ? 700 : 400,
                  color: item.highlight ? "#F8FAFC" : "#CBD5E1",
                }}
              >
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Narrative Gap Comparison Card */}
      <div
        style={{
          position: "absolute",
          right: 68,
          top: 134,
          width: 630,
          ...cardGlassStyle,
          borderColor: `${accentGold}55`,
          padding: "24px 28px",
          opacity: gapEnter,
          translate: `${interpolate(gapEnter, [0, 1], [44, 0]).toFixed(1)}px 0px`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accentGold, letterSpacing: 2 }}>
          DRIVER 01 // 长寿IP的“叙事缝隙”
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_SERIF,
            fontSize: 30,
            fontWeight: 700,
            color: "#F8FAFC",
            marginBottom: 18,
          }}
        >
          30年超长连载下的互动失衡
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 12,
              backgroundColor: "rgba(30, 41, 59, 0.65)",
              borderLeft: "4px solid #64748B",
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: "#CBD5E1" }}>
              主线情侣（新一 × 小兰）
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: FONT_SANS,
                fontSize: 17,
                color: "#94A3B8",
                lineHeight: 1.5,
              }}
            >
              为维持恋爱喜剧悬念，感情进度长期处于“冻结与隐瞒”的真空期
            </div>
          </div>

          <div
            style={{
              padding: "16px 20px",
              borderRadius: 12,
              backgroundColor: "rgba(225, 29, 72, 0.16)",
              borderLeft: `4px solid ${accentCrimson}`,
            }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: 20, fontWeight: 700, color: "#FFE4E6" }}>
              日常与主线搭档（柯南 × 灰原哀）
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: FONT_SANS,
                fontSize: 17,
                color: "#F1F5F9",
                lineHeight: 1.5,
              }}
            >
              日夜朝夕相处、共历红黑主线博弈，积累高密度戏剧互动与共情空间
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_13: 2023 优衣库 UT 联名 T 恤天猫旗舰店销量对比 & 端水营销
 * ========================================================================== */
export const UniqloSalesOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 105 },
  });

  const coaiBar = interpolate(frame, [160, 230], [0, 96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const shinranBar = interpolate(frame, [175, 235], [0, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 136,
          width: 780,
          ...cardGlassStyle,
          borderColor: `${accentCrimson}66`,
          padding: "26px 32px",
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [28, 0]).toFixed(1)}px`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: "#FDA4AF", letterSpacing: 2 }}>
          DRIVER 02 // 端水营销与符号消费 · 2023 UNIQLO UT
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_SERIF,
            fontSize: 32,
            fontWeight: 700,
            color: "#F8FAFC",
          }}
        >
          优衣库联名 T 恤 · 天猫旗舰店热度对比
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_SANS,
            fontSize: 18,
            color: "#94A3B8",
            marginBottom: 26,
          }}
        >
          主打“柯哀戴眼镜名场景”印花款 · 青山刚昌身穿站台 & 签绘双边端水
        </div>

        {/* Bar 1: CoAi */}
        <div style={{ marginBottom: 22 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
              alignItems: "baseline",
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 21, fontWeight: 700, color: "#FFE4E6" }}>
              柯哀“戴眼镜名场景”联名主打款
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: "#FB7185" }}>
              20,000 – 30,000+ 件
            </span>
          </div>
          <div
            style={{
              height: 30,
              borderRadius: 10,
              backgroundColor: "rgba(30, 41, 59, 0.7)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${coaiBar.toFixed(1)}%`,
                borderRadius: 10,
                background: `linear-gradient(90deg, ${accentCrimson}, #FB7185)`,
                boxShadow: `0 0 22px ${accentCrimson}66`,
              }}
            />
          </div>
        </div>

        {/* Bar 2: ShinRan */}
        <div style={{ marginBottom: 22 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
              alignItems: "baseline",
            }}
          >
            <span style={{ fontFamily: FONT_SANS, fontSize: 20, color: "#CBD5E1" }}>
              同期新兰印花联名款
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 20, color: accentCyan }}>
              约为柯哀款的 1/3 – 1/4
            </span>
          </div>
          <div
            style={{
              height: 24,
              borderRadius: 10,
              backgroundColor: "rgba(30, 41, 59, 0.7)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${shinranBar.toFixed(1)}%`,
                borderRadius: 10,
                background: `linear-gradient(90deg, #0284C7, ${accentCyan})`,
              }}
            />
          </div>
        </div>

        {/* Strategy Shift Pills */}
        <div
          style={{
            display: "flex",
            gap: 14,
            marginTop: 18,
            paddingTop: 18,
            borderTop: "1px solid rgba(148, 163, 184, 0.18)",
          }}
        >
          {[
            { label: "传统硬核推理", muted: true },
            { label: "➔", muted: false, arrow: true },
            { label: "大片动作戏", muted: false },
            { label: "高人气角色 / CP 红利", muted: false, hot: true },
          ].map((item, i) =>
            item.arrow ? (
              <span
                key={i}
                style={{
                  alignSelf: "center",
                  fontSize: 22,
                  color: accentGold,
                  fontWeight: 700,
                }}
              >
                {item.label}
              </span>
            ) : (
              <div
                key={item.label}
                style={{
                  padding: "7px 16px",
                  borderRadius: 8,
                  backgroundColor: item.hot
                    ? `${accentCrimson}2A`
                    : item.muted
                      ? "rgba(51, 65, 85, 0.45)"
                      : "rgba(56, 189, 248, 0.16)",
                  border: item.hot
                    ? `1px solid ${accentCrimson}`
                    : "1px solid rgba(148, 163, 184, 0.22)",
                  fontFamily: FONT_SANS,
                  fontSize: 17,
                  fontWeight: item.hot ? 700 : 400,
                  color: item.muted ? "#94A3B8" : "#F8FAFC",
                  textDecoration: item.muted ? "line-through" : "none",
                }}
              >
                {item.label}
              </div>
            ),
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_14: 粉丝阵营“随份子”商业飞轮 (Commercial Flywheel)
 * ========================================================================== */
const LOOP_NODES = [
  { step: "01", title: "制造情绪张力", sub: "官方端水营销 & 暧昧预告" },
  { step: "02", title: "阵营认同消费", sub: "粉丝购衣视为CP“随份子”" },
  { step: "03", title: "社交声量引爆", sub: "党争情绪对立霸屏热搜" },
  { step: "04", title: "周边与票房收割", sub: "数日销量破万 · 巨额利润" },
] as const;

export const CommercialFlywheelOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 158,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 3,
            color: accentGold,
            marginBottom: 8,
          }}
        >
          FAN ECONOMY FLYWHEEL // 流量与情绪变现闭环
        </div>
        <h3
          style={{
            margin: "0 0 42px 0",
            fontFamily: FONT_SERIF,
            fontSize: 44,
            fontWeight: 700,
            color: "#F8FAFC",
            letterSpacing: 3,
            textShadow: "0 4px 20px rgba(0,0,0,0.85)",
          }}
        >
          当“阵营认同”转化为商业“随份子”
        </h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            width: "100%",
          }}
        >
          {LOOP_NODES.map((n, idx) => {
            const enter = spring({
              frame: frame - (16 + idx * 24),
              fps,
              config: { damping: 16, stiffness: 110 },
            });
            const accent = idx % 2 === 0 ? accentCrimson : accentCyan;
            return (
              <div
                key={n.step}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    ...cardGlassStyle,
                    borderTop: `3px solid ${accent}`,
                    padding: "24px 22px",
                    opacity: enter,
                    translate: `0px ${interpolate(enter, [0, 1], [32, 0]).toFixed(1)}px`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: accent,
                      marginBottom: 8,
                    }}
                  >
                    STEP {n.step}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SERIF,
                      fontSize: 25,
                      fontWeight: 700,
                      color: "#F8FAFC",
                      marginBottom: 8,
                    }}
                  >
                    {n.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 17,
                      color: "#CBD5E1",
                      lineHeight: 1.45,
                    }}
                  >
                    {n.sub}
                  </div>
                </div>
                {idx < LOOP_NODES.length - 1 ? (
                  <span
                    style={{
                      fontSize: 28,
                      color: accentGold,
                      fontWeight: 700,
                      opacity: enter,
                    }}
                  >
                    ➔
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_15: CCTV-6 《今日影评》专家评述 & 流量反噬
 * ========================================================================== */
export const CctvCritiqueOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame: frame - 18,
    fps,
    config: { damping: 18, stiffness: 105 },
  });

  const quoteReveal = interpolate(frame, [260, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 148,
          width: 830,
          ...cardGlassStyle,
          borderLeft: `5px solid ${accentCrimson}`,
          padding: "30px 36px",
          opacity: cardIn,
          translate: `${interpolate(cardIn, [0, 1], [-40, 0]).toFixed(1)}px 0px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: "#FFFFFF",
              backgroundColor: "#DC2626",
              padding: "4px 12px",
              borderRadius: 6,
              letterSpacing: 1.5,
            }}
          >
            CCTV-6
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 700,
              color: "#E2E8F0",
              letterSpacing: 1,
            }}
          >
            《今日影评》 · 主流媒体警示
          </span>
        </div>

        {/* Big Quote */}
        <div
          style={{
            padding: "22px 26px",
            borderRadius: 12,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            border: `1px solid ${accentCrimson}66`,
            opacity: interpolate(quoteReveal, [0, 1], [0.35, 1]),
          }}
        >
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 44,
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: 3,
              lineHeight: 1.35,
            }}
          >
            “柯南是侦探，
            <br />
            <span style={{ color: "#FB7185" }}>不是花花公子</span>。”
          </div>
        </div>

        {/* Backlash bullet points */}
        <div
          style={{
            marginTop: 22,
            display: "flex",
            gap: 14,
          }}
        >
          {[
            "长达半年的党争热搜过早消耗路人好奇心",
            "舆论争议掩盖了影片主线制作与动作卖点",
          ].map((txt) => (
            <div
              key={txt}
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 10,
                backgroundColor: "rgba(30, 41, 59, 0.65)",
                borderTop: `2px solid ${accentCyan}77`,
                fontFamily: FONT_SANS,
                fontSize: 17,
                color: "#CBD5E1",
                lineHeight: 1.45,
              }}
            >
              {txt}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_16: 结语：摆脱刻板标签 · 灰原哀的独立救赎三柱
 * ========================================================================== */
export const RedemptionPillarsOverlay: React.FC<OverlayThemeProps> = ({
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "拒绝矮化为三角恋", sub: "超越传统恋爱轻喜剧中男性依附者的刻板标签" },
    { label: "科学智慧与自我克制", sub: "从黑暗组织的实验机器与至亲离世阴影中挣脱" },
    { label: "重拾人间的热温", sub: "以独立健全的人格重新感受普通人的世界" },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 148,
          width: 600,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 2.5,
            color: accentGold,
          }}
        >
          CHARACTER ARC // 灰原哀的成长厚度
        </div>
        {items.map((it, idx) => {
          const enter = spring({
            frame: frame - (20 + idx * 140),
            fps,
            config: { damping: 18, stiffness: 100 },
          });
          return (
            <div
              key={it.label}
              style={{
                ...cardGlassStyle,
                backgroundColor: "rgba(18, 14, 26, 0.76)",
                borderLeft: `4px solid ${accentGold}`,
                padding: "18px 24px",
                opacity: enter,
                translate: `${interpolate(enter, [0, 1], [-32, 0]).toFixed(1)}px 0px`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#FEF3C7",
                  letterSpacing: 1.5,
                }}
              >
                {it.label}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONT_SANS,
                  fontSize: 18,
                  color: "#E2E8F0",
                  lineHeight: 1.5,
                }}
              >
                {it.sub}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_17: 青山刚昌访谈语录卡：“出乎所有人的意料”
 * ========================================================================== */
export const GoshoQuoteOverlay: React.FC<OverlayThemeProps> = ({ accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 8,
    fps,
    config: { damping: 20, stiffness: 95 },
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 84,
        paddingBottom: 110,
      }}
    >
      <div
        style={{
          width: 820,
          ...cardGlassStyle,
          backgroundColor: "rgba(18, 13, 24, 0.80)",
          border: `1.5px solid ${accentGold}77`,
          padding: "36px 44px",
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [24, 0]).toFixed(1)}px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 3,
            color: accentGold,
            marginBottom: 16,
          }}
        >
          CREATOR INTERVIEW // 青山刚昌访谈
        </div>
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 40,
            fontWeight: 700,
            color: "#FFFBEB",
            lineHeight: 1.48,
            letterSpacing: 2,
          }}
        >
          “整部作品终将迎来充满希望的圆满结局，而灰原哀的未来也将会
          <span style={{ color: accentGold }}>‘出乎所有人的意料’</span>。”
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_18: 经典单行本第18卷锁孔定格 & 终极篇章收尾
 * ========================================================================== */
export const KeyholeFinaleOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const keyholeReveal = interpolate(frame, [20, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const closingCardOp = interpolate(
    frame,
    [durationInFrames - 180, durationInFrames - 135],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    },
  );

  const finalFadeOut = interpolate(
    frame,
    [durationInFrames - 28, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: finalFadeOut }}>
      {/* Right side: Iconic Manga Vol. 18 Keyhole Frame SVG */}
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 145,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: keyholeReveal,
          scale: String(interpolate(keyholeReveal, [0, 1], [0.92, 1])),
        }}
      >
        <div
          style={{
            width: 310,
            height: 440,
            borderRadius: 16,
            backgroundColor: "rgba(15, 20, 34, 0.86)",
            border: `2px solid ${accentGold}88`,
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 18,
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 3,
              color: accentGold,
            }}
          >
            DETECTIVE CONAN · VOL.18
          </div>

          {/* Classic Keyhole Vector SVG */}
          <svg width={210} height={270} viewBox="0 0 210 270">
            <defs>
              <linearGradient id="coaiKeyholeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={accentGold} stopOpacity="0.95" />
                <stop offset="100%" stopColor={accentCrimson} stopOpacity="0.85" />
              </linearGradient>
            </defs>
            {/* Outer brass bevel: exact symmetrical keyhole (center 105,86 r=56) */}
            <path
              d="M 77 134.5 A 56 56 0 1 1 133 134.5 L 152 242 L 58 242 Z"
              fill="rgba(255, 251, 235, 0.08)"
              stroke="url(#coaiKeyholeGrad)"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Inner subtle golden glow & character title */}
            <circle cx="105" cy="86" r="44" fill="rgba(245, 158, 11, 0.16)" />
            <text
              x="105"
              y="84"
              textAnchor="middle"
              fill="#FFFBEB"
              fontSize="26"
              fontWeight="700"
              fontFamily={FONT_SERIF}
              letterSpacing="4"
            >
              灰原哀
            </text>
            <text
              x="105"
              y="110"
              textAnchor="middle"
              fill="#FDE68A"
              fontSize="12"
              fontWeight="700"
              fontFamily={FONT_MONO}
              letterSpacing="2"
            >
              AI HAIBARA
            </text>
            <text
              x="105"
              y="214"
              textAnchor="middle"
              fill="#FDA4AF"
              fontSize="11"
              fontWeight="700"
              fontFamily={FONT_MONO}
              letterSpacing="1.6"
            >
              VOL.18
            </text>
          </svg>

          <div
            style={{
              position: "absolute",
              bottom: 18,
              fontFamily: FONT_SANS,
              fontSize: 15,
              color: "#CBD5E1",
              letterSpacing: 1.5,
            }}
          >
            单行本第 18 卷 · 命运启程处
          </div>
        </div>
      </div>

      {/* Left side: Final Editorial Summary Thesis */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 175,
          width: 820,
          opacity: interpolate(keyholeReveal, [0, 1], [0, 1]),
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: 3,
            color: accentGold,
            marginBottom: 14,
          }}
        >
          EPILOGUE // 跨越三十年的终极篇章
        </div>

        <h2
          style={{
            margin: 0,
            fontFamily: FONT_SERIF,
            fontSize: 58,
            fontWeight: 700,
            color: "#FFFBEB",
            lineHeight: 1.32,
            letterSpacing: 4,
            textShadow: "0 6px 30px rgba(0, 0, 0, 0.82)",
          }}
        >
          摆脱宿命的枷锁
          <br />
          <span style={{ color: accentGold }}>以独立人格拥抱新生</span>
        </h2>

        <div
          style={{
            marginTop: 28,
            height: 3,
            width: 420,
            borderRadius: 4,
            background: `linear-gradient(90deg, ${accentGold}, ${accentCrimson}, transparent)`,
          }}
        />

        <div
          style={{
            marginTop: 24,
            opacity: closingCardOp,
            ...cardGlassStyle,
            backgroundColor: "rgba(18, 14, 26, 0.76)",
            borderColor: `${accentGold}55`,
            padding: "20px 26px",
            maxWidth: 680,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 21,
              color: "#F8FAFC",
              lineHeight: 1.6,
            }}
          >
            从黑暗药物交汇的“命运同盟”，到米花町晨光里走向独立与自由的灵魂——感谢观看本期全景解析。
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
