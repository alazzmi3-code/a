import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, EMPLOYEES, STATS } from "./constants";
import { EmployeeCard } from "./EmployeeCard";

const StatCard: React.FC<{ stat: typeof STATS[0]; opacity: number; scale: number }> = ({ stat, opacity, scale }) => (
  <div style={{
    opacity, transform: `scale(${scale})`,
    background: COLORS.surface,
    borderRadius: 16, padding: "24px 28px",
    border: `1px solid ${COLORS.border}`,
    flex: 1, boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    display: "flex", flexDirection: "column", gap: 10,
  }}>
    <div style={{ fontSize: 36 }}>{stat.icon}</div>
    <div style={{ fontSize: 36, fontWeight: "800", color: stat.color }}>{stat.value}</div>
    <div style={{ fontSize: 18, color: COLORS.textMuted }}>{stat.label}</div>
    <div style={{
      height: 4, borderRadius: 2, background: COLORS.surfaceLight,
      overflow: "hidden", marginTop: 4,
    }}>
      <div style={{ height: "100%", width: "70%", background: stat.color, borderRadius: 2 }} />
    </div>
  </div>
);

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const headerY = interpolate(frame, [0, 20], [-30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const statScales = STATS.map((_, i) =>
    spring({ frame: frame - i * 8, fps, config: { damping: 80 } })
  );
  const statOpacities = STATS.map((_, i) =>
    interpolate(frame, [i * 8, i * 8 + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const empOpacities = EMPLOYEES.map((_, i) =>
    interpolate(frame, [35 + i * 10, 55 + i * 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const empTranslations = EMPLOYEES.map((_, i) =>
    interpolate(frame, [35 + i * 10, 55 + i * 10], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const timeStr = "10:30 ص";
  const dateStr = "السبت، ٧ مارس ٢٠٢٦";

  return (
    <div style={{
      width: "100%", height: "100%",
      background: COLORS.background,
      fontFamily: "Arial, sans-serif", direction: "rtl",
      display: "flex", flexDirection: "column",
      padding: "32px 48px", boxSizing: "border-box", gap: 24,
    }}>
      {/* Header */}
      <div style={{
        opacity: headerOpacity, transform: `translateY(${headerY}px)`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26,
          }}>🏢</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: "800", color: COLORS.text }}>WorkTrack Pro</div>
            <div style={{ fontSize: 16, color: COLORS.textMuted }}>لوحة التحكم الرئيسية</div>
          </div>
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 32, fontWeight: "700", color: COLORS.text }}>{timeStr}</div>
          <div style={{ fontSize: 16, color: COLORS.textMuted }}>{dateStr}</div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "flex", gap: 20 }}>
        {STATS.map((stat, i) => (
          <StatCard key={stat.label} stat={stat} opacity={statOpacities[i]} scale={statScales[i]} />
        ))}
      </div>

      {/* Employees Section */}
      <div>
        <div style={{
          fontSize: 22, fontWeight: "700", color: COLORS.text, marginBottom: 16,
          opacity: empOpacities[0],
        }}>
          👥 الموظفون — اليوم
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {EMPLOYEES.map((emp, i) => (
            <EmployeeCard
              key={emp.id}
              employee={emp}
              opacity={empOpacities[i]}
              translateX={empTranslations[i]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
