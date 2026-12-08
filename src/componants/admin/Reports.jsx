import { useEffect, useState } from "react";
import { Users, Clock, CheckCircle2, XCircle, UserRound } from "lucide-react";
import api, { apiErrorMessage } from "../../api";
import { toAr } from "../../data/doctors";

const Card = ({ label, value, icon: Icon, cls }) => (
  <div className="rounded-xl border border-[#dbe6e3] bg-white p-5">
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-[#6b7f7a]">{label}</span>
      <span className={`inline-flex items-center justify-center rounded-full p-2 ${cls}`}>
        <Icon size={18} />
      </span>
    </div>
    <p className="mt-3 text-3xl font-bold">{toAr(value)}</p>
  </div>
);

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    api
      .get("/admin/stats")
      .then(({ data }) => alive && setStats(data.stats))
      .catch((err) => alive && setError(apiErrorMessage(err, "تعذر تحميل الإحصائيات")));
    return () => {
      alive = false;
    };
  }, []);

  if (error) {
    return <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>;
  }

  if (!stats) {
    return <p className="text-sm text-[#6b7f7a]">جارٍ تحميل الإحصائيات…</p>;
  }

  const { clients, doctors } = stats;
  const total = doctors.pending + doctors.approved + doctors.rejected;

  return (
    <>
      <header className="mb-5">
        <h1 className="text-2xl font-bold">التقارير</h1>
        <p className="text-sm text-[#6b7f7a]">أرقام محدّثة من قاعدة البيانات</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="إجمالي الأطباء" value={total} icon={Users} cls="bg-teal-50 text-[#0f766e]" />
        <Card label="قيد المراجعة" value={doctors.pending} icon={Clock} cls="bg-amber-50 text-amber-700" />
        <Card label="تم قبولهم" value={doctors.approved} icon={CheckCircle2} cls="bg-emerald-50 text-emerald-700" />
        <Card label="تم رفضهم" value={doctors.rejected} icon={XCircle} cls="bg-red-50 text-red-700" />
        <Card label="العملاء المسجلين" value={clients} icon={UserRound} cls="bg-sky-50 text-sky-700" />
      </div>
    </>
  );
};

export default Reports;
