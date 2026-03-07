import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./constants";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 80, stiffness: 120 } });
  const titleOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [20, 45], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subtitleOpacity = interpolate(frame, [40, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subtitleY = interpolate(frame, [40, 65], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgeOpacity = interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const particle1X = interpolate(frame, [0, 90], [-50, 1970], { extrapolateRight: "clamp" });
  const particle2X = interpolate(frame, [10, 90], [-50, 1970], { extrapolateRight: "clamp" });
  const particle3X = interpolate(frame, [5, 90], [-50, 1970], { extrapolateRight: "clamp" });

  return (
    <div style={{
      width: "100%", height: "100%",
      background: `linear-gradient(135deg, ${COLORS.background} 0%, #1a237e 50%, ${COLORS.background} 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "Arial, sans-serif", direction: "rtl", overflow: "hidden", position: "relative",
    }}>
      {/* Animated background grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(37,99,235,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.1) 1px, transparent 1px)`,
        backgroundSize: "80px 80px",
      }} />

      {/* Moving particles */}
      {[
        { x: particle1X, y: 200, size: 6, opacity: 0.6 },
        { x: particle2X, y: 500, size: 4, opacity: 0.4 },
        { x: particle3X, y: 800, size: 8, opacity: 0.3 },
      ].map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: p.x, top: p.y,
          width: p.size, height: p.size,
          borderRadius: "50%", background: COLORS.primary, opacity: p.opacity,
        }} />
      ))}

      {/* Glowing orbs */}
      <div style={{
        position: "absolute", width: 600, height: 600,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)`,
        top: "50%", left: "50%", transform: "translate(-50%, -50%)",
      }} />

      {/* Logo icon */}
      <div style={{
        transform: `scale(${logoScale})`,
        width: 120, height: 120, borderRadius: 30,
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 56, marginBottom: 40,
        boxShadow: `0 0 60px rgba(37,99,235,0.5)`,
      }}>
        🏢
      </div>

      {/* Main title */}
      <div style={{
        opacity: titleOpacity, transform: `translateY(${titleY}px)`,
        fontSize: 72, fontWeight: "900", color: COLORS.white,
        textAlign: "center", lineHeight: 1.2, marginBottom: 20,
        textShadow: "0 2px 20px rgba(0,0,0,0.5)",
      }}>
        WorkTrack Pro
      </div>

      {/* Subtitle */}
      <div style={{
        opacity: subtitleOpacity, transform: `translateY(${subtitleY}px)`,
        fontSize: 32, color: COLORS.textMuted, textAlign: "center",
        maxWidth: 800, lineHeight: 1.5,
      }}>
        منصة متابعة العمل عن بعد للشركات
      </div>

      {/* Feature badges */}
      <div style={{
        opacity: badgeOpacity, display: "flex", gap: 20, marginTop: 50, flexWrap: "wrap", justifyContent: "center",
      }}>
        {["متابعة الوقت", "إدارة المهام", "تتبع الأداء", "تقارير مباشرة"].map((badge) => (
          <div key={badge} style={{
            padding: "10px 24px", borderRadius: 50,
            background: "rgba(37,99,235,0.2)",
            border: `1px solid rgba(37,99,235,0.5)`,
            color: COLORS.primaryLight, fontSize: 22,
          }}>
            {badge}
          </div>
        ))}
      </div>
    </div>
  );
};
