const colors = ["#14b8a6", "#f59e0b", "#6366f1", "#ec4899", "#10b981", "#ef4444", "#06b6d4", "#8b5cf6"];

const base = [
  ["أحمد محمود عبد العزيز", "ahmed.mahmoud@example.com", "+20 100 123 4567", "234567", "طب نفسي – ماجستير الأمراض النفسية والعصبية", "2026-11-25T09:30"],
  ["سارة عبد الله حسن", "sara.abdullah@example.com", "+20 101 222 3344", "231894", "طب الأطفال – دكتوراه", "2026-11-24T18:15"],
  ["محمد إبراهيم سالم", "mohamed.ibrahim@example.com", "+20 102 555 6677", "229740", "باطنة – ماجستير", "2026-11-24T14:45"],
  ["منى حسن علي", "mona.hassan@example.com", "+20 106 888 9900", "241052", "جلدية – ماجستير", "2026-11-23T11:00"],
  ["خالد السيد محمود", "khaled.elsayed@example.com", "+20 111 456 7890", "218365", "عظام – دكتوراه", "2026-11-23T08:20"],
  ["هبة رمضان أحمد", "heba.ramadan@example.com", "+20 120 333 4455", "239017", "نساء وتوليد – ماجستير", "2026-11-22T16:50"],
  ["عمر فاروق يوسف", "omar.farouk@example.com", "+20 122 777 8899", "225833", "قلب وأوعية دموية – دكتوراه", "2026-11-21T12:10"],
  ["نهى عادل فتحي", "noha.adel@example.com", "+20 109 654 3210", "243679", "أنف وأذن وحنجرة – ماجستير", "2026-11-20T19:40"],
];

const statuses = ["pending", "approved", "approved", "approved", "approved", "approved", "approved", "approved"];

export const initialDoctors = base.map(([name, email, phone, license, specialty, lastLogin], i) => ({
  id: i + 1,
  name,
  email,
  phone,
  license,
  specialty,
  lastLogin,
  status: statuses[i],
  color: colors[i],
  documents: [
    { key: "id", title: "بطاقة الرقم القومي", icon: "id" },
    { key: "syndicate", title: "كارنيه عضوية نقابة الأطباء", icon: "syndicate" },
    { key: "degree", title: "إثبات المؤهل الطبي / النفسي", icon: "degree" },
  ],
}));

export const statusMap = {
  pending: { label: "قيد المراجعة – في انتظار موافقة الإدارة", cls: "bg-amber-100 text-amber-800" },
  approved: { label: "تم قبول الطلب", cls: "bg-emerald-100 text-emerald-800" },
  rejected: { label: "تم رفض الطلب", cls: "bg-red-100 text-red-800" },
};

export const toAr = (v) => String(v).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

export function formatLogin(iso) {
  const dt = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  let h = dt.getHours();
  const suffix = h >= 12 ? "م" : "ص";
  h = h % 12 || 12;
  return toAr(`${dt.getFullYear()}/${pad(dt.getMonth() + 1)}/${pad(dt.getDate())} – ${pad(h)}:${pad(dt.getMinutes())} ${suffix}`);
}
