import { Link, useOutletContext, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { IdCard, FileText, ShieldPlus, Check } from "lucide-react";
import Avatar from "./Avatar";
import { statusMap, toAr } from "../../data/doctors";

const DOC_ICONS = { id: IdCard, syndicate: ShieldPlus, degree: FileText };

const Section = ({ title, children }) => (
  <section className="mb-4 overflow-hidden rounded-xl border border-[#dbe6e3] bg-white">
    <h3 className="bg-[#0f766e] px-5 py-3 text-[15px] font-semibold text-white">{title}</h3>
    <div className="p-5">{children}</div>
  </section>
);

const Field = ({ label, value, ltr }) => (
  <div>
    <label className="mb-1.5 block text-xs text-[#6b7f7a]">{label}</label>
    <div dir={ltr ? "ltr" : "rtl"} className="rounded-lg border border-[#dbe6e3] bg-[#f6faf9] px-3.5 py-2.5 text-sm">
      {value}
    </div>
  </div>
);

const btn =
  "cursor-pointer rounded-md px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] disabled:cursor-not-allowed disabled:opacity-45";

const DoctorDetails = () => {
  const { id } = useParams();
  const { doctors, setStatus } = useOutletContext();
  const doc = doctors.find((d) => d.id === Number(id));

  if (!doc) {
    return (
      <>
        <Link to="/admin/doctors" className="text-sm text-[#6b7f7a]">رجوع إلى قائمة الأطباء</Link>
        <p className="mt-4">لم يتم العثور على الطبيب.</p>
      </>
    );
  }

  const st = statusMap[doc.status];
  const decide = (status, msg) => {
    setStatus(doc.id, status);
    toast.success(msg);
  };

  return (
    <>
      <Link to="/admin/doctors" className="mb-3.5 inline-block text-[13px] text-[#6b7f7a] hover:text-[#0f766e]">
        رجوع إلى قائمة الأطباء
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-3.5 rounded-xl border border-[#dbe6e3] bg-white px-5 py-4">
        <Avatar color={doc.color} size={52} />
        <div className="flex-1">
          <h2 className="text-lg font-bold">د. {doc.name.split(" ").slice(0, 2).join(" ")}</h2>
          <p className="text-sm text-[#6b7f7a]">طالب تسجيل طبيب نفسي</p>
        </div>
        <div className="flex flex-col items-start gap-1">
          <small className="text-[#6b7f7a]">حالة الطلب</small>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
        </div>
      </div>

      <Section title="الخطوة ١: البيانات الشخصية">
        <div className="grid gap-3.5 md:grid-cols-3">
          <Field label="الاسم الكامل" value={doc.name} />
          <Field label="البريد الإلكتروني" value={doc.email} ltr />
          <Field label="رقم الموبايل" value={doc.phone} ltr />
        </div>
      </Section>

      <Section title="الخطوة ٢: أمان الحساب">
        <div className="grid gap-3.5 md:grid-cols-2">
          <Field label="كلمة المرور" value="••••••••••" />
          <Field label="تأكيد كلمة المرور" value="مطابقة لكلمة المرور" />
        </div>
      </Section>

      <Section title="الخطوة ٣: البيانات المهنية">
        <div className="grid gap-3.5 md:grid-cols-2">
          <Field label="رقم القيد بنقابة الأطباء" value={toAr(doc.license)} />
          <Field label="التخصص / مؤهل الطب النفسي" value={doc.specialty} />
        </div>
      </Section>

      <Section title="الخطوة ٤: المستندات المطلوبة">
        <div className="grid gap-3.5 md:grid-cols-3">
          {doc.documents.map((f) => {
            const Icon = DOC_ICONS[f.key] ?? FileText;
            return (
              <div key={f.key} className="flex flex-col items-start gap-3 rounded-xl border border-[#dbe6e3] bg-[#f6faf9] p-4">
                <Icon size={30} className="mx-auto mb-5 mt-4 text-[#0f766e]" />
                <strong className="text-sm">{f.title}</strong>
                <button
                  onClick={() => toast.info(`عرض المستند: ${f.title} (بيانات تجريبية)`)}
                  className={`${btn} border border-[#0f766e] bg-white px-4 py-1.5 text-[13px] text-[#0f766e]`}
                >
                  عرض المستند
                </button>
              </div>
            );
          })}
        </div>
      </Section>

      <Section title="الخطوة ٥: الإقرار والإرسال">
        <ul className="flex flex-col gap-2.5">
          {["أؤكد صحة المعلومات المقدمة", "أوافق على مراجعة المستندات", "تم إرسال الطلب"].map((t) => (
            <li key={t} className="flex items-center gap-2 rounded-lg border border-[#dbe6e3] bg-[#f6faf9] px-3.5 py-2.5 text-sm text-green-700">
              <Check size={16} /> {t}
            </li>
          ))}
        </ul>
      </Section>

      <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-[#dbe6e3] bg-white px-5 py-4">
        <button
          className={`${btn} bg-[#0f766e] text-white hover:bg-[#0b5e57]`}
          disabled={doc.status === "approved"}
          onClick={() => decide("approved", "تم قبول الطلب")}
        >
          قبول الطلب
        </button>
        <button
          className={`${btn} border border-red-700 bg-white text-red-700`}
          disabled={doc.status === "rejected"}
          onClick={() => decide("rejected", "تم رفض الطلب")}
        >
          رفض الطلب
        </button>
        <span className="flex-1 text-left text-sm text-[#6b7f7a]">حالة الطلب: {st.label}</span>
      </div>
    </>
  );
};

export default DoctorDetails;
