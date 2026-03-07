export const COLORS = {
  primary: "#2563EB",
  primaryLight: "#3B82F6",
  primaryDark: "#1D4ED8",
  secondary: "#10B981",
  accent: "#F59E0B",
  danger: "#EF4444",
  background: "#0F172A",
  surface: "#1E293B",
  surfaceLight: "#334155",
  text: "#F8FAFC",
  textMuted: "#94A3B8",
  white: "#FFFFFF",
  cardBg: "#1E293B",
  border: "#334155",
};

export const EMPLOYEES = [
  { id: 1, name: "سارة العلي", role: "مطورة واجهات", status: "online", avatar: "س", tasks: 8, done: 6, hours: "7:30" },
  { id: 2, name: "محمد الأحمد", role: "مدير مشاريع", status: "online", avatar: "م", tasks: 5, done: 5, hours: "8:00" },
  { id: 3, name: "نورة السعد", role: "مصممة UX", status: "away", avatar: "ن", tasks: 6, done: 4, hours: "5:15" },
  { id: 4, name: "خالد المنصور", role: "مطور خلفية", status: "online", avatar: "خ", tasks: 7, done: 5, hours: "6:45" },
  { id: 5, name: "ريم الشمري", role: "محللة بيانات", status: "offline", avatar: "ر", tasks: 4, done: 3, hours: "4:00" },
];

export const TASKS = [
  { name: "تطوير لوحة التحكم", progress: 85, color: "#3B82F6", assignee: "سارة" },
  { name: "تصميم واجهة المستخدم", progress: 60, color: "#10B981", assignee: "نورة" },
  { name: "تكامل API", progress: 45, color: "#F59E0B", assignee: "خالد" },
  { name: "اختبار الأداء", progress: 30, color: "#8B5CF6", assignee: "محمد" },
];

export const STATS = [
  { label: "الموظفون النشطون", value: "3/5", icon: "👥", color: "#10B981" },
  { label: "المهام المكتملة", value: "23", icon: "✅", color: "#3B82F6" },
  { label: "ساعات العمل", value: "31.5", icon: "⏱️", color: "#F59E0B" },
  { label: "الإنتاجية", value: "87%", icon: "📈", color: "#8B5CF6" },
];
