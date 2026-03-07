import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./constants";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: { damping: 80, stiffness: 100 } });
  const titleOpacity = interpolate(frame, [15, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const featuresOpacity = interpolate(frame, [35, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaOpacity = interpolate(frame, [55, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ctaScale = spring({ frame: frame - 55, fps, config: { damping: 70 } });

  const features = [
    { icon: "👥", title: "إدارة الفريق", desc: "تتبع حضور وغياب موظفيك في الوقت الفعلي" },
    { icon: "✅", title: "إدارة المهام", desc: "وزّع المهام وتابع تقدمها بسهولة تامة" },
    { icon: "⏱️", title: "تتبع الوقت", desc: "سجّل ساعات العمل وأنشئ تقارير تفصيلية" },
    { icon: "📊", title: "تقارير الأداء", desc: "احصل على رؤى عميقة حول إنتاجية فريقك" },
    { icon: "🔔", title: "تنبيهات فورية", desc: "لا تفوّت أي تحديث مهم من فريقك" },
    { icon: "🔒", title: "أمان عالي", desc: "بيانات فريقك محمية بأعلى معايير الأمان" },
  ];

  return (
    <div style={{
      width: "100%", height: "100%",
      background: `linear-gradient(135deg, ${COLORS.background} 0%, #0a1628 50%, ${COLORS.background} 100%)`,
      fontFamily: "Arial, sans-serif", direction: "rtl",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "50px 80px", boxSizing: "border-box", gap: 32,
      position: "relative", overflow: "hidden",
    }}>
      {/* Background decoration */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 80%, rgba(37,99,235,0.08) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(16,185,129,0.08) 0%, transparent 50%)`,
      }} />

      {/* Logo + Title */}
      <div style={{ textAlign: "center", transform: `scale(${logoScale})` }}>
        <div style={{
          width: 90, height: 90, borderRadius: 24, margin: "0 auto 20px",
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 44, boxShadow: `0 0 50px rgba(37,99,235,0.5)`,
        }}>
          🏢
        </div>
        <div style={{ fontSize: 52, fontWeight: "900", color: COLORS.white }}>WorkTrack Pro</div>
      </div>

      {/* Tagline */}
      <div style={{
        opacity: titleOpacity, textAlign: "center",
        fontSize: 28, color: COLORS.textMuted, maxWidth: 900, lineHeight: 1.5,
      }}>
        كل ما تحتاجه لإدارة فريقك عن بعد في مكان واحد
      </div>

      {/* Features Grid */}
      <div style={{
        opacity: featuresOpacity,
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        gap: 20, width: "100%",
      }}>
        {features.map((f) => (
          <div key={f.title} style={{
            background: COLORS.surface,
            borderRadius: 16, padding: "22px 24px",
            border: `1px solid ${COLORS.border}`,
            display: "flex", gap: 16, alignItems: "flex-start",
          }}>
            <div style={{ fontSize: 32, flexShrink: 0 }}>{f.icon}</div>
            <div>
              <div style={{ fontSize: 19, fontWeight: "700", color: COLORS.text, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 15, color: COLORS.textMuted, lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div style={{
        opacity: ctaOpacity, transform: `scale(${ctaScale})`,
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
        borderRadius: 60, padding: "20px 60px",
        fontSize: 28, fontWeight: "800", color: COLORS.white,
        boxShadow: `0 10px 40px rgba(37,99,235,0.5)`,
      }}>
        🚀 ابدأ تجربتك المجانية اليوم
      </div>
    </div>
  );
};
