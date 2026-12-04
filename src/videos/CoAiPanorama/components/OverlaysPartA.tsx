import type React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONT_MONO, FONT_SANS, FONT_SERIF } from "../fonts";

export interface OverlayThemeProps {
  readonly accentCrimson: string;
  readonly accentCyan: string;
  readonly accentGold: string;
}

const cardGlassStyle: React.CSSProperties = {
  backgroundColor: "rgba(9, 14, 28, 0.80)",
  border: "1px solid rgba(148, 163, 184, 0.22)",
  borderRadius: 16,
  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
};

/* ============================================================================
 * seg_01: 2023年4月 微博热搜风暴卡片 (Weibo Hot Search Storm)
 * ========================================================================== */
const HOT_ITEMS = [
  { rank: 1, tag: "爆", tagBg: "#B91C1C", topic: "#柯哀亲了#", heat: "9,824,130", pct: 1.0 },
  { rank: 2, tag: "热", tagBg: "#EA580C", topic: "#小哀把吻还给小兰#", heat: "6,412,890", pct: 0.74 },
  { rank: 3, tag: "沸", tagBg: "#D97706", topic: "#名侦探柯南 黑铁的鱼影#", heat: "5,188,420", pct: 0.62 },
  { rank: 5, tag: "新", tagBg: "#E11D48", topic: "#柯哀 新兰 党争#", heat: "3,491,200", pct: 0.45 },
  { rank: 8, tag: "热", tagBg: "#EA580C", topic: "#优衣库柯南联名T恤抢购#", heat: "2,175,640", pct: 0.31 },
] as const;

export const WeiboHotSearchOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelEnter = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const leftEnter = interpolate(frame, [16, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Left editorial headline callout */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 170,
          width: 680,
          opacity: leftEnter,
          translate: `0px ${interpolate(leftEnter, [0, 1], [24, 0]).toFixed(1)}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 16px",
            borderRadius: 999,
            backgroundColor: `${accentCrimson}2A`,
            border: `1px solid ${accentCrimson}99`,
            marginBottom: 18,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 700,
              color: "#FDA4AF",
              letterSpacing: 1.8,
            }}
          >
            PROLOGUE // 2023.04 SOCIAL MEDIA STORM
          </span>
        </div>

        <h2
          style={{
            margin: 0,
            fontFamily: FONT_SERIF,
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.28,
            color: "#F8FAFC",
            letterSpacing: 3,
            textShadow: "0 6px 26px rgba(0,0,0,0.8)",
          }}
        >
          一场轰动全网的
          <br />
          <span style={{ color: "#FDA4AF" }}>深海“借吻”风暴</span>
        </h2>

        <div
          style={{
            marginTop: 26,
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
          }}
        >
          {["30年主线命运", "数十年阵营对抗", "全民热搜流量风暴"].map((pill, i) => {
            const pOp = interpolate(frame, [38 + i * 10, 54 + i * 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={pill}
                style={{
                  opacity: pOp,
                  padding: "9px 18px",
                  borderRadius: 10,
                  backgroundColor: "rgba(15, 23, 42, 0.78)",
                  border: `1px solid ${i === 2 ? accentCrimson : accentCyan}66`,
                  fontFamily: FONT_SANS,
                  fontSize: 19,
                  fontWeight: 700,
                  color: "#E2E8F0",
                }}
              >
                {pill}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Weibo Hot Search Panel */}
      <div
        style={{
          position: "absolute",
          right: 72,
          top: 155,
          width: 650,
          ...cardGlassStyle,
          borderColor: `${accentCrimson}55`,
          padding: "24px 28px",
          opacity: interpolate(panelEnter, [0, 1], [0, 1]),
          translate: `${interpolate(panelEnter, [0, 1], [60, 0]).toFixed(1)}px 0px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 16,
            marginBottom: 16,
            borderBottom: "1px solid rgba(148, 163, 184, 0.18)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 10,
                height: 24,
                borderRadius: 4,
                backgroundColor: accentCrimson,
              }}
            />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 700,
                color: "#F8FAFC",
                letterSpacing: 1,
              }}
            >
              社交平台实时热搜榜 · 历史回溯
            </span>
          </div>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              color: "#FDA4AF",
              backgroundColor: "rgba(225, 29, 72, 0.18)",
              padding: "4px 10px",
              borderRadius: 6,
            }}
          >
            2023.04
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {HOT_ITEMS.map((item, idx) => {
            const delay = 18 + idx * 11;
            const rowOp = interpolate(frame, [delay, delay + 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const barW = interpolate(frame, [delay + 6, delay + 28], [0, item.pct * 100], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });

            return (
              <div
                key={item.topic}
                style={{
                  opacity: rowOp,
                  padding: "12px 16px",
                  borderRadius: 10,
                  backgroundColor:
                    idx === 0 ? "rgba(225, 29, 72, 0.16)" : "rgba(30, 41, 59, 0.56)",
                  border:
                    idx === 0
                      ? `1px solid ${accentCrimson}88`
                      : "1px solid rgba(148, 163, 184, 0.12)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 20,
                        fontWeight: 700,
                        color: idx < 3 ? "#FB7185" : "#94A3B8",
                        minWidth: 26,
                      }}
                    >
                      {item.rank}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 21,
                        fontWeight: 700,
                        color: "#F8FAFC",
                      }}
                    >
                      {item.topic}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#FFFFFF",
                        backgroundColor: item.tagBg,
                        padding: "2px 7px",
                        borderRadius: 5,
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      color: "#CBD5E1",
                    }}
                  >
                    {item.heat}
                  </span>
                </div>
                <div
                  style={{
                    height: 4,
                    borderRadius: 4,
                    backgroundColor: "rgba(148, 163, 184, 0.16)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${barW.toFixed(1)}%`,
                      borderRadius: 4,
                      background: `linear-gradient(90deg, ${accentCrimson}, #FB923C)`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_02: 深海救援 & 138亿日元票房 KPI + 上升气泡动效
 * ========================================================================== */
const BUBBLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: 120 + random(`coai-bx-${i}`) * 1680,
  y0: 1080 + random(`coai-by-${i}`) * 400,
  r: 5 + random(`coai-br-${i}`) * 14,
  speed: 65 + random(`coai-bs-${i}`) * 95,
  wobble: 14 + random(`coai-bw-${i}`) * 26,
  phase: random(`coai-bp-${i}`) * Math.PI * 2,
}));

export const DeepSeaKpiOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const boxOfficeVal = interpolate(frame, [10, 52], [0, 138], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const badgeIn = spring({
    frame: frame - 6,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const debateIn = interpolate(frame, [160, 188], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Ascending underwater air bubbles */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {BUBBLES.map((b) => {
          const y = ((b.y0 - sec * b.speed) % 1350 + 1350) % 1350 - 80;
          const x = b.x + Math.sin(sec * 2.1 + b.phase) * b.wobble;
          return (
            <g key={b.id} opacity={0.38}>
              <circle
                cx={x}
                cy={y}
                r={b.r}
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="1.5"
              />
              <circle
                cx={x - b.r * 0.32}
                cy={y - b.r * 0.32}
                r={b.r * 0.24}
                fill="#E0F2FE"
              />
            </g>
          );
        })}
      </svg>

      {/* Top-left Box Office Record Card */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 132,
          ...cardGlassStyle,
          borderColor: `${accentCyan}66`,
          padding: "20px 28px",
          opacity: badgeIn,
          translate: `0px ${interpolate(badgeIn, [0, 1], [20, 0]).toFixed(1)}px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 2,
            color: accentCyan,
            marginBottom: 6,
          }}
        >
          MOVIE 26 · 《黑铁的鱼影》 · 2023
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 64,
              fontWeight: 700,
              color: "#F8FAFC",
              lineHeight: 1,
              textShadow: `0 0 24px ${accentCyan}66`,
            }}
          >
            {Math.round(boxOfficeVal)}
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 700,
              color: "#7DD3FC",
            }}
          >
            亿日元
          </span>
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_SANS,
            fontSize: 17,
            color: "#CBD5E1",
          }}
        >
          创下《名侦探柯南》系列日本影史票房新高
        </div>
      </div>

      {/* Top-right Controversy Chain Card */}
      <div
        style={{
          position: "absolute",
          right: 68,
          top: 132,
          width: 470,
          ...cardGlassStyle,
          borderColor: `${accentCrimson}66`,
          padding: "18px 24px",
          opacity: debateIn,
          translate: `0px ${interpolate(debateIn, [0, 1], [18, 0]).toFixed(1)}px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 2,
            color: "#FDA4AF",
            marginBottom: 10,
          }}
        >
          CONTROVERSY TRIGGER // 舆论海啸导火索
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 10,
              backgroundColor: "rgba(56, 189, 248, 0.14)",
              border: `1px solid ${accentCyan}55`,
              fontFamily: FONT_SANS,
              fontSize: 17,
              fontWeight: 700,
              color: "#E0F2FE",
              textAlign: "center",
            }}
          >
            深海人工呼吸
          </div>
          <span style={{ color: accentCrimson, fontSize: 22, fontWeight: 700 }}>→</span>
          <div
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 10,
              backgroundColor: "rgba(225, 29, 72, 0.16)",
              border: `1px solid ${accentCrimson}66`,
              fontFamily: FONT_SANS,
              fontSize: 17,
              fontWeight: 700,
              color: "#FFE4E6",
              textAlign: "center",
            }}
          >
            上岸“还吻”小兰
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_03: 三大解构维度路线图 (Investigation Roadmap)
 * ========================================================================== */
const PILLARS = [
  { num: "01", title: "文本叙事", desc: "福尔摩斯文学互文与三十年情感演进" },
  { num: "02", title: "创作者意图", desc: "青山刚昌的原型密码与“势均力敌”设定" },
  { num: "03", title: "跨媒介商业逻辑", desc: "长寿IP瓶颈、端水营销与党争流量变现" },
] as const;

export const RoadmapOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOp = interpolate(frame, [8, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 155,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            opacity: headerOp,
            fontFamily: FONT_MONO,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: 3,
            color: accentGold,
            marginBottom: 12,
          }}
        >
          INVESTIGATION FRAMEWORK // 本期全景拆解维度
        </div>
        <h2
          style={{
            margin: 0,
            opacity: headerOp,
            fontFamily: FONT_SERIF,
            fontSize: 50,
            fontWeight: 700,
            letterSpacing: 4,
            color: "#F8FAFC",
            textShadow: "0 4px 22px rgba(0,0,0,0.85)",
          }}
        >
          三大视角 · 拆解扑朔迷离的“柯哀”悬案
        </h2>

        <div
          style={{
            marginTop: 52,
            display: "flex",
            gap: 28,
            width: "100%",
          }}
        >
          {PILLARS.map((p, idx) => {
            const enter = spring({
              frame: frame - (42 + idx * 18),
              fps,
              config: { damping: 16, stiffness: 110 },
            });
            const accent = idx === 0 ? accentCyan : idx === 1 ? accentCrimson : accentGold;
            return (
              <div
                key={p.num}
                style={{
                  flex: 1,
                  ...cardGlassStyle,
                  borderTop: `3px solid ${accent}`,
                  padding: "30px 28px",
                  opacity: enter,
                  translate: `0px ${interpolate(enter, [0, 1], [36, 0]).toFixed(1)}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 38,
                    fontWeight: 700,
                    color: accent,
                    marginBottom: 10,
                  }}
                >
                  {p.num}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontSize: 30,
                    fontWeight: 700,
                    color: "#F8FAFC",
                    marginBottom: 12,
                    letterSpacing: 1.5,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 20,
                    color: "#CBD5E1",
                    lineHeight: 1.55,
                  }}
                >
                  {p.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_04: 漫画第18卷 File 176 档案 & “哀”(Ai) 命名密码解构
 * ========================================================================== */
export const ArchiveFileStampOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const revealDeep = interpolate(frame, [260, 300], [0, 1], {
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
          top: 140,
          width: 630,
          ...cardGlassStyle,
          borderLeft: `4px solid ${accentCrimson}`,
          padding: "26px 30px",
          opacity: cardIn,
          translate: `${interpolate(cardIn, [0, 1], [-40, 0]).toFixed(1)}px 0px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 700,
              color: accentCyan,
              letterSpacing: 1.8,
            }}
          >
            VOL.18 FILE 176 · ANIME EP.129
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 14,
              color: "#FDA4AF",
              backgroundColor: "rgba(225, 29, 72, 0.18)",
              padding: "3px 10px",
              borderRadius: 6,
            }}
          >
            灰原哀初登场
          </span>
        </div>

        <h3
          style={{
            margin: 0,
            fontFamily: FONT_SERIF,
            fontSize: 34,
            color: "#F8FAFC",
            letterSpacing: 2,
          }}
        >
          《来自黑衣组织的女子》
        </h3>
        <p
          style={{
            margin: "8px 0 22px 0",
            fontFamily: FONT_SANS,
            fontSize: 18,
            color: "#94A3B8",
          }}
        >
          帝丹小学一年B班转学生 · 命名密码解析
        </p>

        {/* Surface layer */}
        <div
          style={{
            padding: "14px 18px",
            borderRadius: 10,
            backgroundColor: "rgba(30, 41, 59, 0.55)",
            border: "1px solid rgba(148, 163, 184, 0.18)",
            marginBottom: 14,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: "#94A3B8", marginBottom: 4 }}>
            SURFACE REFERENCE // 阿笠博士表层借用
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 21, color: "#CBD5E1" }}>
            女侦探 <strong style={{ color: "#F8FAFC" }}>V.I. Warshawski</strong>（维·艾·沃肖斯基）
          </div>
        </div>

        {/* Deep layer */}
        <div
          style={{
            opacity: interpolate(revealDeep, [0, 1], [0.25, 1]),
            padding: "16px 18px",
            borderRadius: 10,
            backgroundColor: "rgba(225, 29, 72, 0.16)",
            border: `1.5px solid ${accentCrimson}`,
            boxShadow: revealDeep > 0.5 ? `0 0 24px ${accentCrimson}33` : "none",
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 13,
              fontWeight: 700,
              color: "#FDA4AF",
              marginBottom: 6,
            }}
          >
            DEEP LITERARY ORIGIN // 青山刚昌访谈亲证
          </div>
          <div
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 24,
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.45,
            }}
          >
            “哀”（Ai）➔ 艾琳·艾德勒（Irene Adler）
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: FONT_SANS,
              fontSize: 16,
              color: "#FECDD3",
            }}
          >
            致敬柯南·道尔《福尔摩斯探案集·波希米亚丑闻》
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_05: 福尔摩斯 × 艾琳·艾德勒 vs 柯南 × 灰原哀 文学互文对照卡
 * ========================================================================== */
export const LiteraryMirrorOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
  accentGold,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const rightIn = spring({
    frame: frame - 140,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 150,
          display: "flex",
          alignItems: "stretch",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        {/* Left: Victorian Classic */}
        <div
          style={{
            width: 520,
            ...cardGlassStyle,
            borderTop: `3px solid ${accentGold}`,
            padding: "24px 28px",
            opacity: leftIn,
            translate: `${interpolate(leftIn, [0, 1], [-36, 0]).toFixed(1)}px 0px`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accentGold, letterSpacing: 2 }}>
            1891 · A SCANDAL IN BOHEMIA
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONT_SERIF,
              fontSize: 32,
              fontWeight: 700,
              color: "#FEF3C7",
            }}
          >
            福尔摩斯 × 艾琳·艾德勒
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: FONT_SANS,
              fontSize: 20,
              color: "#E2E8F0",
              lineHeight: 1.6,
            }}
          >
            极少数在智谋与洞察力上击败过福尔摩斯的女性，被敬称为{" "}
            <strong style={{ color: accentGold }}>“The Woman（那位女性）”</strong>。
          </div>
        </div>

        {/* Right: Conan World Mirror */}
        <div
          style={{
            width: 520,
            ...cardGlassStyle,
            borderTop: `3px solid ${accentCyan}`,
            padding: "24px 28px",
            opacity: rightIn,
            translate: `${interpolate(rightIn, [0, 1], [36, 0]).toFixed(1)}px 0px`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accentCyan, letterSpacing: 2 }}>
            DETECTIVE CONAN · ARCHETYPE MIRROR
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: FONT_SERIF,
              fontSize: 32,
              fontWeight: 700,
              color: "#E0F2FE",
            }}
          >
            江户川柯南 × 灰原哀
          </div>
          <div
            style={{
              marginTop: 14,
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {["智力平视", "势均力敌", "精神同频"].map((k, idx) => (
              <span
                key={k}
                style={{
                  padding: "7px 16px",
                  borderRadius: 8,
                  backgroundColor: idx === 1 ? `${accentCrimson}2A` : `${accentCyan}22`,
                  border: `1px solid ${idx === 1 ? accentCrimson : accentCyan}88`,
                  fontFamily: FONT_SANS,
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#F8FAFC",
                }}
              >
                {k}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_06: APTX-4869 双向秘密绑定 · 极端排他场域
 * ========================================================================== */
export const AptxBondOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 105 },
  });

  const pulse = 0.72 + 0.28 * Math.sin((frame / fps) * 3.2);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 142,
          width: 560,
          ...cardGlassStyle,
          borderColor: `${accentCrimson}66`,
          padding: "24px 28px",
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [24, 0]).toFixed(1)}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
          {/* Vector APTX-4869 Pill Icon */}
          <svg width={44} height={44} viewBox="0 0 44 44">
            <g transform="rotate(-35 22 22)">
              <rect x="8" y="14" width="14" height="16" rx="8" fill={accentCrimson} />
              <rect x="20" y="14" width="16" height="16" rx="8" fill="#F8FAFC" />
              <rect
                x="8"
                y="14"
                width="28"
                height="16"
                rx="8"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.5"
              />
            </g>
          </svg>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: "#FDA4AF", letterSpacing: 2 }}>
              EXCLUSIVE SECRET FIELD
            </div>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 30, fontWeight: 700, color: "#F8FAFC" }}>
              APTX-4869 · 极端排他场域
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              padding: "13px 16px",
              borderRadius: 10,
              backgroundColor: "rgba(56, 189, 248, 0.13)",
              borderLeft: `3px solid ${accentCyan}`,
              fontFamily: FONT_SANS,
              fontSize: 19,
              color: "#E0F2FE",
              lineHeight: 1.5,
            }}
          >
            <strong>柯南掌握：</strong>灰原哀的全部组织过去与生物科研秘密
          </div>
          <div
            style={{
              padding: "13px 16px",
              borderRadius: 10,
              backgroundColor: "rgba(225, 29, 72, 0.14)",
              borderLeft: `3px solid ${accentCrimson}`,
              fontFamily: FONT_SANS,
              fontSize: 19,
              color: "#FFE4E6",
              lineHeight: 1.5,
            }}
          >
            <strong>灰原掌握：</strong>工藤新一变小的致命真相与解药命脉
          </div>
        </div>

        <div
          style={{
            marginTop: 16,
            fontFamily: FONT_MONO,
            fontSize: 13,
            color: accentCyan,
            opacity: pulse,
            letterSpacing: 1.6,
          }}
        >
          ● ACCESS RESTRICTED // 外界绝对无法介入的双人闭环
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_07: 雨中戴眼镜承诺 · 共犯与相棒
 * ========================================================================== */
export const GlassesPromiseOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 12,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const tags = [
    { label: "追踪眼镜", sub: "信任与保护承诺" },
    { label: "共犯", sub: "阴影中背负同一秘密" },
    { label: "相棒", sub: "超越恋爱的命运战友" },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top-left subtle case badge */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 128,
          ...cardGlassStyle,
          borderColor: `${accentCyan}55`,
          padding: "16px 24px",
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [16, 0]).toFixed(1)}px`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: accentCyan, letterSpacing: 2 }}>
          ICONIC MOTIF // 《与黑衣组织的再会》
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: FONT_SERIF,
            fontSize: 28,
            fontWeight: 700,
            color: "#F8FAFC",
          }}
        >
          “不要逃避，不要逃避自己的命运”
        </div>
      </div>

      {/* Right vertical keyword pills */}
      <div
        style={{
          position: "absolute",
          right: 68,
          top: 145,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {tags.map((t, idx) => {
          const tIn = spring({
            frame: frame - (110 + idx * 85),
            fps,
            config: { damping: 16, stiffness: 120 },
          });
          const color = idx === 1 ? accentCrimson : accentCyan;
          return (
            <div
              key={t.label}
              style={{
                ...cardGlassStyle,
                borderRight: `4px solid ${color}`,
                padding: "14px 24px",
                minWidth: 260,
                opacity: tIn,
                translate: `${interpolate(tIn, [0, 1], [40, 0]).toFixed(1)}px 0px`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#F8FAFC",
                  letterSpacing: 3,
                }}
              >
                {t.label}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: FONT_SANS,
                  fontSize: 16,
                  color: "#CBD5E1",
                }}
              >
                {t.sub}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_08 / seg_09 / seg_10: 三十年叙事演进时间轴 (3-Stage Evolution Timeline)
 * ========================================================================== */
const STAGES = [
  {
    stage: 1,
    vol: "初期 · 卷18–35",
    title: "同病相怜的救赎期",
    detail: "公车劫持救援 · 从绝望自我毁灭走向信任避风港",
  },
  {
    stage: 2,
    vol: "中期 · 卷36–70",
    title: "日常融化与克制守护",
    detail: "追星比护隆佑 · 研制临时解药 · 知晓边界的悲剧美感",
  },
  {
    stage: 3,
    vol: "后期 · 卷71至今",
    title: "绝对默契的命运搭档",
    detail: "神秘列车主线博弈 · 无需言语的最坚实后盾",
  },
] as const;

export const EvolutionTimelineOverlay: React.FC<
  OverlayThemeProps & { readonly activeStage: 1 | 2 | 3 }
> = ({ activeStage, accentCrimson, accentCyan, accentGold }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  const stageColor =
    activeStage === 1 ? accentCrimson : activeStage === 2 ? accentGold : accentCyan;

  const extraCalloutOp =
    activeStage === 2
      ? interpolate(frame, [420, 455], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top horizontal 3-stage timeline strip */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 68,
          top: 122,
          display: "flex",
          gap: 18,
          opacity: enter,
          translate: `0px ${interpolate(enter, [0, 1], [-18, 0]).toFixed(1)}px`,
        }}
      >
        {STAGES.map((st) => {
          const isCurrent = st.stage === activeStage;
          const isPast = st.stage < activeStage;
          return (
            <div
              key={st.stage}
              style={{
                flex: 1,
                ...cardGlassStyle,
                backgroundColor: isCurrent
                  ? "rgba(9, 14, 28, 0.88)"
                  : "rgba(9, 14, 28, 0.56)",
                border: isCurrent
                  ? `1.5px solid ${stageColor}`
                  : "1px solid rgba(148, 163, 184, 0.16)",
                boxShadow: isCurrent ? `0 0 28px ${stageColor}33` : "none",
                padding: "16px 20px",
                opacity: isCurrent ? 1 : isPast ? 0.72 : 0.45,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 13,
                    fontWeight: 700,
                    color: isCurrent ? stageColor : "#94A3B8",
                    letterSpacing: 1.5,
                  }}
                >
                  STAGE 0{st.stage} · {st.vol}
                </span>
                {isCurrent ? (
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: stageColor,
                      boxShadow: `0 0 10px ${stageColor}`,
                    }}
                  />
                ) : null}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: FONT_SERIF,
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#F8FAFC",
                }}
              >
                {st.title}
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontFamily: FONT_SANS,
                  fontSize: 15,
                  color: "#CBD5E1",
                  lineHeight: 1.4,
                }}
              >
                {st.detail}
              </div>
            </div>
          );
        })}
      </div>

      {/* Special poignant callout in Stage 2 (seg_09) */}
      {extraCalloutOp > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 68,
            top: 292,
            width: 560,
            ...cardGlassStyle,
            borderLeft: `4px solid ${accentGold}`,
            padding: "18px 24px",
            opacity: extraCalloutOp,
            translate: `0px ${interpolate(extraCalloutOp, [0, 1], [16, 0]).toFixed(1)}px`,
          }}
        >
          <div style={{ fontFamily: FONT_MONO, fontSize: 12, color: accentGold, letterSpacing: 2 }}>
            TRAGIC BEAUTY // 克制的情感美学
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT_SERIF,
              fontSize: 26,
              fontWeight: 700,
              color: "#FEF3C7",
              lineHeight: 1.4,
            }}
          >
            知晓边界 · 选择退后守护
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: FONT_SANS,
              fontSize: 17,
              color: "#E2E8F0",
              lineHeight: 1.5,
            }}
          >
            冒着身体反噬风险研制临时解药，亲手助新一恢复身份守护新兰
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * seg_11: 《黑铁的鱼影》打破二十年微妙平衡
 * ========================================================================== */
export const BalanceBrokenOverlay: React.FC<OverlayThemeProps> = ({
  accentCrimson,
  accentCyan,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 105 },
  });

  // Tilt balance beam dramatically around mid-segment
  const tiltDeg = interpolate(frame, [140, 220], [0, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          right: 68,
          top: 138,
          width: 600,
          ...cardGlassStyle,
          borderColor: `${accentCrimson}77`,
          padding: "24px 30px",
          opacity: enter,
          translate: `${interpolate(enter, [0, 1], [40, 0]).toFixed(1)}px 0px`,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 13, color: "#FDA4AF", letterSpacing: 2 }}>
          2023 TURNING POINT // 《黑铁的鱼影》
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
          二十年微妙平衡被打破
        </div>

        {/* Animated SVG balance scale */}
        <svg
          width={540}
          height={150}
          viewBox="0 0 540 150"
          style={{ marginTop: 14, display: "block" }}
        >
          {/* Fulcrum */}
          <polygon points="270,96 252,136 288,136" fill="#475569" />
          <line x1="220" y1="136" x2="320" y2="136" stroke="#94A3B8" strokeWidth="3" />
          {/* Tilting Beam */}
          <g transform={`rotate(${tiltDeg.toFixed(2)} 270 96)`}>
            <line x1="70" y1="96" x2="470" y2="96" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
            <circle cx="270" cy="96" r="7" fill={accentCrimson} />
            {/* Left weight: Ambiguous CP */}
            <rect x="44" y="42" width="166" height="42" rx="10" fill={`${accentCrimson}33`} stroke={accentCrimson} strokeWidth="2" />
            <text x="127" y="69" textAnchor="middle" fill="#FFE4E6" fontSize="18" fontWeight="700" fontFamily={FONT_SANS}>
              “初吻”暧昧张力
            </text>
            {/* Right weight: Comrade Boundary */}
            <rect x="330" y="42" width="166" height="42" rx="10" fill={`${accentCyan}26`} stroke={accentCyan} strokeWidth="2" />
            <text x="413" y="69" textAnchor="middle" fill="#E0F2FE" fontSize="18" fontWeight="700" fontFamily={FONT_SANS}>
              “还吻”逻辑闭环
            </text>
          </g>
        </svg>

        <div
          style={{
            marginTop: 8,
            padding: "10px 16px",
            borderRadius: 10,
            backgroundColor: "rgba(225, 29, 72, 0.16)",
            fontFamily: FONT_SANS,
            fontSize: 18,
            color: "#FECDD3",
            textAlign: "center",
            fontWeight: 700,
          }}
        >
          战友与恋人的界限失衡 ➔ 点燃积压二十余年的 CP 党争
        </div>
      </div>
    </AbsoluteFill>
  );
};
