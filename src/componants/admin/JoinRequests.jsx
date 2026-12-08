import { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "react-toastify";
import { IdCard, FileText, ShieldPlus, Inbox, RotateCw } from "lucide-react";
import Avatar from "./Avatar";
import { avatarColors, formatDate, toAr } from "../../data/doctors";
import api, { apiErrorMessage } from "../../api";

const DOC_ICONS = { id: IdCard, syndicate: ShieldPlus, degree: FileText };

// أسماء قصيرة للزرار، والاسم الكامل في الـ title
const DOC_SHORT = { id: "بطاقة الرقم القومي", syndicate: "كارنيه النقابة", degree: "إثبات المؤهل" };

const COLUMNS = ["الطبيب", "البيانات المهنية", "تاريخ الإرسال", "المستندات", "الإجراءات"];

const btn =
  "cursor-pointer rounded-md px-4 py-1.5 text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] disabled:cursor-not-allowed disabled:opacity-45";

// نافذة تأكيد قبل القبول أو الرفض
const ConfirmDialog = ({ doctor, status, busy, onCancel, onConfirm }) => {
  const accepting = status === "approved";

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !busy) onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={() => !busy && onCancel()}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#dbe6e3] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="confirm-title" className="text-lg font-bold">
          {accepting ? "تأكيد قبول الطلب" : "تأكيد رفض الطلب"}
        </h3>
        <p className="mt-2 text-sm leading-7 text-[#6b7f7a]">
          {accepting ? "هل تريد قبول طلب انضمام" : "هل تريد رفض طلب انضمام"}{" "}
          <strong className="text-[#16322d]">د. {doctor.name}</strong>؟
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={`${btn} py-2.5 text-sm ${
              accepting
                ? "bg-[#0f766e] text-white hover:bg-[#0b5e57]"
                : "bg-red-700 text-white hover:bg-red-800"
            }`}
          >
            {busy ? "جارٍ التنفيذ…" : accepting ? "نعم، قبول الطلب" : "نعم، رفض الطلب"}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className={`${btn} border border-[#dbe6e3] bg-white py-2.5 text-sm text-[#16322d] hover:bg-[#f7fbfa]`}
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
};

// صفحة طلبات الانضمام — بياناتها من GET /api/admin/requests
const JoinRequests = () => {
  const { setStatus } = useOutletContext();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(null); // { doctor, status }
  const [busyId, setBusyId] = useState("");
  const [docBusy, setDocBusy] = useState("");

  // GET /api/admin/requests — بترجع الطلبات جاهزة للعرض
  const fetchRequests = useCallback(async () => {
    const { data } = await api.get("/admin/requests");
    return (data.requests ?? []).map((d, i) => ({
      ...d,
      color: avatarColors[i % avatarColors.length],
    }));
  }, []);

  useEffect(() => {
    let alive = true;
    fetchRequests()
      .then((list) => {
        if (!alive) return;
        setRequests(list);
        setError("");
      })
      .catch((err) => {
        if (alive) setError(apiErrorMessage(err, "تعذر تحميل طلبات الانضمام"));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [fetchRequests]);

  // زرار إعادة المحاولة بعد خطأ
  const reload = async () => {
    setLoading(true);
    setError("");
    try {
      setRequests(await fetchRequests());
    } catch (err) {
      setError(apiErrorMessage(err, "تعذر تحميل طلبات الانضمام"));
    } finally {
      setLoading(false);
    }
  };

  // قبول / رفض الطلب بعد التأكيد، وبعدها الطلب بيخرج من القائمة
  const decide = async () => {
    if (!confirm) return;
    const { doctor, status } = confirm;
    setBusyId(doctor.id);
    try {
      await setStatus(doctor.id, status);
      setRequests((list) => list.filter((d) => String(d.id) !== String(doctor.id)));
      setConfirm(null);
      toast.success(status === "approved" ? "تم قبول الطلب" : "تم رفض الطلب");
    } catch (err) {
      toast.error(apiErrorMessage(err, "تعذر تحديث حالة الطلب"));
    } finally {
      setBusyId("");
    }
  };

  // المستندات محمية، فبنفتحها بالتوكن كـ blob
  const openDocument = async (doctorId, f) => {
    setDocBusy(`${doctorId}:${f.key}`);
    try {
      const { data } = await api.get(`/admin/doctors/${doctorId}/documents/${f.key}`, {
        responseType: "blob",
      });
      const url = URL.createObjectURL(data);
      window.open(url, "_blank", "noopener");
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (err) {
      toast.error(apiErrorMessage(err, "تعذر فتح المستند"));
    } finally {
      setDocBusy("");
    }
  };

  return (
    <>
      <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">طلبات الانضمام</h1>
          <p className="text-sm text-[#6b7f7a]">طلبات الأطباء الجدد في انتظار المراجعة، الأحدث أولاً</p>
        </div>
        <span className="rounded-lg border border-[#dbe6e3] bg-white px-4 py-2 text-sm">
          {toAr(requests.length)} طلبات
        </span>
      </header>

      {error && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <span className="flex-1">{error}</span>
          <button
            type="button"
            onClick={reload}
            className="flex cursor-pointer items-center gap-1.5 rounded-md border border-red-700 bg-white px-3 py-1.5 text-[13px] font-semibold text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5]"
          >
            <RotateCw size={14} /> إعادة المحاولة
          </button>
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-[#dbe6e3] bg-white">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="bg-[#0f766e] text-white">
              {COLUMNS.map((h) => (
                <th key={h} className="px-4 py-3.5 text-right font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && requests.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="px-5 py-8 text-center text-[#6b7f7a]">
                  جارٍ تحميل طلبات الانضمام…
                </td>
              </tr>
            )}

            {!loading && !error && requests.length === 0 && (
              <tr>
                <td colSpan={COLUMNS.length} className="px-5 py-12">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Inbox size={34} className="text-[#0f766e]" />
                    <p className="font-semibold text-[#16322d]">لا توجد طلبات انضمام جديدة حتى الآن.</p>
                    <p className="text-[13px] text-[#6b7f7a]">كل الطلبات تمت مراجعتها.</p>
                  </div>
                </td>
              </tr>
            )}

            {requests.map((d) => (
              <tr key={d.id} className="border-t border-[#dbe6e3] align-top hover:bg-[#f7fbfa]">
                <td className="px-4 py-3">
                  <div className="flex min-w-[210px] items-start gap-2.5">
                    <Avatar color={d.color} size={36} />
                    <div className="min-w-0">
                      <p className="font-bold leading-6">{d.name}</p>
                      <p dir="ltr" className="mt-0.5 text-right text-[12px] text-[#6b7f7a]">{d.email ?? "—"}</p>
                      <p dir="ltr" className="text-right text-[12px] text-[#6b7f7a]">{d.phone ?? "—"}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-[12px] text-[#6b7f7a]">
                    رقم القيد:{" "}
                    <span className="text-[13px] font-semibold text-[#16322d]">{toAr(d.license ?? "—")}</span>
                  </p>
                  <p className="mt-1 text-[13px] leading-6 text-[#16322d]">{d.specialty ?? "—"}</p>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{formatDate(d.createdAt)}</td>
                <td className="px-4 py-3">
                  {d.documents?.length ? (
                    <div className="flex flex-wrap gap-1.5">
                      {d.documents.map((f) => {
                        const Icon = DOC_ICONS[f.key] ?? FileText;
                        const busy = docBusy === `${d.id}:${f.key}`;
                        return (
                          <button
                            key={f.key}
                            type="button"
                            disabled={busy}
                            onClick={() => openDocument(d.id, f)}
                            title={f.title}
                            className="flex cursor-pointer items-center gap-1.5 rounded-md border border-[#0f766e] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#0f766e] hover:bg-[#eef6f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <Icon size={13} />
                            {DOC_SHORT[f.key] ?? f.title}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-[#6b7f7a]">لا توجد مستندات</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={busyId === d.id}
                      onClick={() => setConfirm({ doctor: d, status: "approved" })}
                      className={`${btn} bg-[#0f766e] text-white hover:bg-[#0b5e57]`}
                    >
                      قبول
                    </button>
                    <button
                      type="button"
                      disabled={busyId === d.id}
                      onClick={() => setConfirm({ doctor: d, status: "rejected" })}
                      className={`${btn} border border-red-700 bg-white text-red-700 hover:bg-red-50`}
                    >
                      رفض
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirm && (
        <ConfirmDialog
          doctor={confirm.doctor}
          status={confirm.status}
          busy={busyId === confirm.doctor.id}
          onCancel={() => setConfirm(null)}
          onConfirm={decide}
        />
      )}
    </>
  );
};

export default JoinRequests;
