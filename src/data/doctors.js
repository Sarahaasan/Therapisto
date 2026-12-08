// أدوات مساعدة للداشبورد — البيانات نفسها بتيجي من الـ API دلوقتي

// ألوان الصور الرمزية (اللون مش محفوظ في الداتابيز)
export const avatarColors = ["#14b8a6", "#f59e0b", "#6366f1", "#ec4899", "#10b981", "#ef4444", "#06b6d4", "#8b5cf6"];

export const statusMap = {
  pending: { label: "قيد المراجعة – في انتظار موافقة الإدارة", cls: "bg-amber-100 text-amber-800" },
  approved: { label: "تم قبول الطلب", cls: "bg-emerald-100 text-emerald-800" },
  rejected: { label: "تم رفض الطلب", cls: "bg-red-100 text-red-800" },
};

export const toAr = (v) => String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

export function formatDate(iso) {
  if (!iso) return "—";
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "—";
  const pad = (n) => String(n).padStart(2, "0");
  return toAr(`${dt.getFullYear()}/${pad(dt.getMonth() + 1)}/${pad(dt.getDate())}`);
}

export function formatLogin(iso) {
  if (!iso) return "—";
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "—";
  const pad = (n) => String(n).padStart(2, "0");
  let h = dt.getHours();
  const suffix = h >= 12 ? "م" : "ص";
  h = h % 12 || 12;
  return toAr(`${dt.getFullYear()}/${pad(dt.getMonth() + 1)}/${pad(dt.getDate())} – ${pad(h)}:${pad(dt.getMinutes())} ${suffix}`);
}
