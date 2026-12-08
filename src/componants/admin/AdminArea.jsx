import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
import api, { TOKEN_KEY, apiErrorMessage } from "../../api";
import { avatarColors } from "../../data/doctors";
import AdminLayout from "./AdminLayout";
import AdminLogin from "./AdminLogin";

// اللون مش محفوظ في الداتابيز، فبنحدده في الفرونت حسب ترتيب الطبيب
const withColor = (list) =>
  list.map((d, i) => ({ ...d, color: avatarColors[i % avatarColors.length] }));

// بوابة /admin: شاشة دخول + تحميل بيانات الأطباء من الـ API
const AdminArea = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadDoctors = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/admin/doctors");
      setDoctors(withColor(data.doctors));
    } catch (err) {
      setError(apiErrorMessage(err, "تعذر تحميل قائمة الأطباء"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) loadDoctors();
  }, [token, loadDoctors]);

  // التوكن انتهى أو بقى غير صالح
  useEffect(() => {
    const onUnauthorized = () => {
      setDoctors([]);
      setToken(null);
      toast.error("انتهت الجلسة، سجّل الدخول مرة أخرى");
    };
    window.addEventListener("therapisto:unauthorized", onUnauthorized);
    return () => window.removeEventListener("therapisto:unauthorized", onUnauthorized);
  }, []);

  const login = (newToken) => setToken(newToken);

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setDoctors([]);
    setToken(null);
  };

  // قبول / رفض الطلب على السيرفر
  const setStatus = async (id, status) => {
    const { data } = await api.patch(`/admin/doctors/${id}/status`, { status });
    setDoctors((list) =>
      list.map((d) =>
        String(d.id) === String(id) ? { ...data.doctor, color: d.color } : d
      )
    );
    return data.doctor;
  };

  if (!token) return <AdminLogin onLogin={login} />;

  return (
    <AdminLayout
      doctors={doctors}
      setStatus={setStatus}
      loading={loading}
      error={error}
      onRetry={loadDoctors}
      onLogout={logout}
    />
  );
};

export default AdminArea;
