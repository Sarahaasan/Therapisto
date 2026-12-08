import { useState } from "react";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";
import api, { TOKEN_KEY, apiErrorMessage } from "../../api";

import logo from "../../assets/images/logo.png";

const inputClass =
  "w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#1F2A44] placeholder:text-slate-400 transition-colors focus:border-[#10B981] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]";

// شاشة دخول الإدارة — بتخزن الـ JWT وتفتح لوحة التحكم
const AdminLogin = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("أدخل البريد الإلكتروني وكلمة المرور");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/admin/login", {
        email: email.trim(),
        password,
      });
      localStorage.setItem(TOKEN_KEY, data.token);
      toast.success("تم تسجيل الدخول بنجاح");
      onLogin(data.token);
    } catch (err) {
      setError(apiErrorMessage(err, "البريد الإلكتروني أو كلمة المرور غير صحيحة"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#eef6f4] px-4 py-12"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-lg">
        <div className="mb-8 flex flex-col items-center text-center">
          <img
            src={logo}
            alt="Therapisto AI"
            className="h-16 w-16 rounded-full border-2 border-[#A7F3D0] object-cover"
          />

          <h1 className="mt-4 text-2xl font-black text-[#0F4C5C]">لوحة الإدارة</h1>

          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <ShieldCheck size={15} /> الدخول متاح لحساب الإدارة فقط
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-[#1F2A44]">
              البريد الإلكتروني
            </label>
            <input
              id="admin-email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-[#1F2A44]">
              كلمة المرور
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                dir="ltr"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[#10B981] transition-colors hover:bg-[#D1FAE5]/60 hover:text-[#0F4C5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5]"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-xl bg-[#0F4C5C] px-4 py-3 text-sm font-bold text-white shadow-md transition-colors duration-200 hover:bg-[#0B3A47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "جارٍ تسجيل الدخول…" : "تسجيل الدخول"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default AdminLogin;
