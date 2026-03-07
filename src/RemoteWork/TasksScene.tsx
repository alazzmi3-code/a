import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TASKS } from "./constants";

const TaskBar: React.FC<{
  task: typeof TASKS[0];
  progress: number;
  opacity: number;
  translateY: number;
  delay: number;
}> = ({ task, progress, opacity, translateY }) => (
  <div style={{
    opacity, transform: `translateY(${translateY}px)`,
    background: COLORS.surface, borderRadius: 16, padding: "24px 28px",
    border: `1px solid ${COLORS.border}`,
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
  }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div>
        <div style={{ fontSize: 22, fontWeight: "700", color: COLORS.text }}>{task.name}</div>
        <div style={{ fontSize: 16, color: COLORS.textMuted, marginTop: 4 }}>المسؤول: {task.assignee}</div>
      </div>
      <div style={{
        fontSize: 28, fontWeight: "800",
        color: task.color,
        background: `${task.color}22`,
        padding: "8px 20px", borderRadius: 12,
      }}>
        {Math.round(progress)}%
      </div>
    </div>

    {/* Progress bar */}
    <div style={{
      height: 14, borderRadius: 7, background: COLORS.surfaceLight,
      overflow: "hidden", position: "relative",
    }}>
      <div style={{
        height: "100%", width: `${progress}%`,
        background: `linear-gradient(90deg, ${task.color}aa, ${task.color})`,
        borderRadius: 7,
        transition: "width 0.3s ease",
        boxShadow: `0 0 12px ${task.color}66`,
      }} />
    </div>

    {/* Milestones */}
    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
      {[25, 50, 75, 100].map((milestone) => (
        <div key={milestone} style={{
          flex: 1, padding: "6px 0", borderRadius: 8, textAlign: "center",
          background: progress >= milestone ? `${task.color}22` : COLORS.surfaceLight,
          color: progress >= milestone ? task.color : COLORS.textMuted,
          fontSize: 14, fontWeight: "600",
          border: `1px solid ${progress >= milestone ? task.color + "44" : "transparent"}`,
        }}>
          {milestone}%
        </div>
      ))}
    </div>
  </div>
);

export const TasksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const taskOpacities = TASKS.map((_, i) =>
    interpolate(frame, [15 + i * 12, 35 + i * 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const taskTranslations = TASKS.map((_, i) =>
    interpolate(frame, [15 + i * 12, 35 + i * 12], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  // Animate progress bars
  const progressValues = TASKS.map((task, i) => {
    const start = 25 + i * 12;
    return interpolate(frame, [start, start + 40], [0, task.progress], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
  });

  const summaryOpacity = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{
      width: "100%", height: "100%",
      background: COLORS.background,
      fontFamily: "Arial, sans-serif", direction: "rtl",
      display: "flex", flexDirection: "column",
      padding: "36px 60px", boxSizing: "border-box", gap: 28,
    }}>
      {/* Header */}
      <div style={{ opacity: titleOpacity, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 42, fontWeight: "900", color: COLORS.text }}>📋 تتبع المهام</div>
          <div style={{ fontSize: 20, color: COLORS.textMuted, marginTop: 6 }}>
            مارس ٢٠٢٦ — تقدم المشاريع الجارية
          </div>
        </div>
        <div style={{
          background: COLORS.surface, borderRadius: 14, padding: "16px 28px",
          border: `1px solid ${COLORS.border}`,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 36, fontWeight: "800", color: COLORS.secondary }}>23</div>
          <div style={{ fontSize: 16, color: COLORS.textMuted }}>مهمة مكتملة</div>
        </div>
      </div>

      {/* Task list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
        {TASKS.map((task, i) => (
          <TaskBar
            key={task.name}
            task={task}
            progress={progressValues[i]}
            opacity={taskOpacities[i]}
            translateY={taskTranslations[i]}
            delay={i * 12}
          />
        ))}
      </div>

      {/* Summary bar */}
      <div style={{
        opacity: summaryOpacity,
        background: `linear-gradient(135deg, ${COLORS.primary}22, ${COLORS.primaryLight}11)`,
        borderRadius: 16, padding: "20px 28px",
        border: `1px solid ${COLORS.primary}44`,
        display: "flex", justifyContent: "space-around", alignItems: "center",
      }}>
        {[
          { label: "إجمالي المهام", value: "24", color: COLORS.text },
          { label: "قيد التنفيذ", value: "10", color: COLORS.accent },
          { label: "مكتملة", value: "14", color: COLORS.secondary },
          { label: "متأخرة", value: "0", color: COLORS.danger },
        ].map((item) => (
          <div key={item.label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 32, fontWeight: "800", color: item.color }}>{item.value}</div>
            <div style={{ fontSize: 16, color: COLORS.textMuted }}>{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
