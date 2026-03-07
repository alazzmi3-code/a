import { COLORS } from "./constants";

interface Employee {
  id: number;
  name: string;
  role: string;
  status: string;
  avatar: string;
  tasks: number;
  done: number;
  hours: string;
}

interface EmployeeCardProps {
  employee: Employee;
  opacity: number;
  translateX: number;
}

const statusConfig = {
  online: { color: "#10B981", label: "متصل", bg: "rgba(16,185,129,0.1)" },
  away: { color: "#F59E0B", label: "مشغول", bg: "rgba(245,158,11,0.1)" },
  offline: { color: "#6B7280", label: "غير متصل", bg: "rgba(107,114,128,0.1)" },
};

export const EmployeeCard: React.FC<EmployeeCardProps> = ({ employee, opacity, translateX }) => {
  const status = statusConfig[employee.status as keyof typeof statusConfig];
  const progressPercent = (employee.done / employee.tasks) * 100;

  return (
    <div style={{
      opacity, transform: `translateX(${translateX}px)`,
      background: COLORS.surface,
      borderRadius: 16, padding: "20px 24px",
      border: `1px solid ${COLORS.border}`,
      display: "flex", alignItems: "center", gap: 20,
      boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    }}>
      {/* Avatar */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div style={{
          width: 56, height: 56, borderRadius: "50%",
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, color: COLORS.white, fontWeight: "bold",
        }}>
          {employee.avatar}
        </div>
        <div style={{
          position: "absolute", bottom: 2, right: 2,
          width: 14, height: 14, borderRadius: "50%",
          background: status.color,
          border: `2px solid ${COLORS.surface}`,
        }} />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 20, fontWeight: "700", color: COLORS.text, marginBottom: 4 }}>
          {employee.name}
        </div>
        <div style={{ fontSize: 16, color: COLORS.textMuted }}>{employee.role}</div>
        {/* Progress bar */}
        <div style={{ marginTop: 10 }}>
          <div style={{
            height: 6, borderRadius: 3, background: COLORS.surfaceLight, overflow: "hidden",
          }}>
            <div style={{
              height: "100%", width: `${progressPercent}%`,
              background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.secondary})`,
              borderRadius: 3,
            }} />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: 24, flexShrink: 0 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 22, fontWeight: "700", color: COLORS.text }}>
            {employee.done}/{employee.tasks}
          </div>
          <div style={{ fontSize: 14, color: COLORS.textMuted }}>مهام</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 22, fontWeight: "700", color: COLORS.secondary }}>
            {employee.hours}
          </div>
          <div style={{ fontSize: 14, color: COLORS.textMuted }}>ساعات</div>
        </div>
        <div style={{
          padding: "6px 14px", borderRadius: 20,
          background: status.bg,
          color: status.color, fontSize: 15, fontWeight: "600",
          alignSelf: "center",
        }}>
          {status.label}
        </div>
      </div>
    </div>
  );
};
