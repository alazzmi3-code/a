import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EMPLOYEES } from "./constants";

const weekDays = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
const hoursData = [6.5, 8, 7.5, 8, 7.5];
const maxHours = 9;

export const ReportsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const barHeights = hoursData.map((h, i) =>
    interpolate(frame, [15 + i * 8, 45 + i * 8], [0, (h / maxHours) * 320], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    })
  );

  const employeeOpacities = EMPLOYEES.map((_, i) =>
    interpolate(frame, [55 + i * 8, 75 + i * 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  const summaryOpacity = interpolate(frame, [100, 115], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{
      width: "100%", height: "100%",
      background: COLORS.background,
      fontFamily: "Arial, sans-serif", direction: "rtl",
      display: "flex", gap: 36,
      padding: "36px 60px", boxSizing: "border-box",
    }}>
      {/* Left Column */}
      <div style={{ flex: 1.2, display: "flex", flexDirection: "column", gap: 24 }}>
        {/* Header */}
        <div style={{ opacity: headerOpacity }}>
          <div style={{ fontSize: 40, fontWeight: "900", color: COLORS.text }}>📊 تقارير الأداء</div>
          <div style={{ fontSize: 20, color: COLORS.textMuted, marginTop: 6 }}>الأسبوع الماضي — ساعات العمل</div>
        </div>

        {/* Bar chart */}
        <div style={{
          background: COLORS.surface, borderRadius: 20, padding: "32px",
          border: `1px solid ${COLORS.border}`, flex: 1,
          display: "flex", flexDirection: "column",
        }}>
          <div style={{ fontSize: 20, fontWeight: "700", color: COLORS.text, marginBottom: 24 }}>
            ساعات العمل اليومية (الفريق)
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 20 }}>
            {weekDays.map((day, i) => (
              <div key={day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <div style={{
                  fontSize: 16, fontWeight: "700", color: COLORS.primaryLight,
                }}>
                  {hoursData[i]}س
                </div>
                <div style={{
                  width: "100%", height: barHeights[i],
                  background: `linear-gradient(180deg, ${COLORS.primaryLight}, ${COLORS.primary})`,
                  borderRadius: "8px 8px 0 0",
                  boxShadow: `0 0 20px rgba(59,130,246,0.4)`,
                  minHeight: 4,
                }} />
                <div style={{ fontSize: 15, color: COLORS.textMuted, textAlign: "center" }}>{day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Employee performance */}
        <div style={{
          background: COLORS.surface, borderRadius: 20, padding: "28px",
          border: `1px solid ${COLORS.border}`,
        }}>
          <div style={{ fontSize: 20, fontWeight: "700", color: COLORS.text, marginBottom: 20 }}>
            أداء الموظفين هذا الأسبوع
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {EMPLOYEES.map((emp, i) => {
              const perf = [94, 100, 75, 82, 65][i];
              const color = perf >= 90 ? COLORS.secondary : perf >= 75 ? COLORS.accent : COLORS.danger;
              return (
                <div key={emp.id} style={{ opacity: employeeOpacities[i] }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ fontSize: 17, color: COLORS.text, fontWeight: "600" }}>{emp.name}</div>
                    <div style={{ fontSize: 17, color, fontWeight: "700" }}>{perf}%</div>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: COLORS.surfaceLight, overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: `${interpolate(frame, [55 + i * 8, 90 + i * 8], [0, perf], {
                        extrapolateLeft: "clamp", extrapolateRight: "clamp",
                      })}%`,
                      background: color, borderRadius: 4,
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly summary */}
        <div style={{
          opacity: summaryOpacity,
          background: `linear-gradient(135deg, rgba(16,185,129,0.1), rgba(37,99,235,0.1))`,
          borderRadius: 20, padding: "28px",
          border: `1px solid rgba(16,185,129,0.3)`,
          flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
        }}>
          <div style={{ fontSize: 20, fontWeight: "700", color: COLORS.text, marginBottom: 20 }}>
            ملخص الأسبوع
          </div>
          {[
            { label: "إجمالي ساعات العمل", value: "185.5 ساعة", color: COLORS.primaryLight },
            { label: "معدل إنجاز المهام", value: "87%", color: COLORS.secondary },
            { label: "أعلى أداء", value: "محمد الأحمد", color: COLORS.accent },
            { label: "الحضور الكامل", value: "3/5 موظفين", color: COLORS.text },
          ].map((item) => (
            <div key={item.label} style={{
              display: "flex", justifyContent: "space-between",
              padding: "10px 0", borderBottom: `1px solid ${COLORS.border}`,
            }}>
              <div style={{ fontSize: 17, color: COLORS.textMuted }}>{item.label}</div>
              <div style={{ fontSize: 17, fontWeight: "700", color: item.color }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
