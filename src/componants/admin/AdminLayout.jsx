import { NavLink, Outlet } from "react-router-dom";
import { Users, ClipboardList, FileText, Settings, LogOut, RotateCw } from "lucide-react";

const LINKS = [
  { label: "الأطباء", to: "/admin/doctors", icon: Users },
  { label: "طلبات الانضمام", to: "/admin/requests", icon: ClipboardList },
  { label: "التقارير", to: "/admin/reports", icon: FileText },
  { label: "الإعدادات", to: "/admin/settings", icon: Settings },
];

const AdminLayout = ({ doctors, setStatus, loading, error, onRetry, onLogout }) => (
  <div dir="rtl" className="flex min-h-screen flex-col bg-[#eef6f4] text-[#16322d] md:flex-row">
    <aside className="flex shrink-0 flex-col bg-[#0f3d33] px-3.5 py-6 text-white md:w-56">
      <h2 className="mx-2 mb-5 text-xl font-bold">لوحة الإدارة</h2>
      <nav className="flex flex-row flex-wrap gap-1 md:flex-col">
        {LINKS.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] ${
                isActive ? "bg-white/15 font-semibold text-white" : "text-emerald-50/80 hover:bg-white/10"
              }`
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-emerald-50/80 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] md:mt-auto"
      >
        <LogOut size={16} />
        تسجيل الخروج
      </button>
    </aside>
    <main className="min-w-0 flex-1 p-4 md:p-8">
      <div className="mx-auto max-w-5xl">
        {error && (
          <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            <span className="flex-1">{error}</span>
            <button
              type="button"
              onClick={onRetry}
              className="flex cursor-pointer items-center gap-1.5 rounded-md border border-red-700 bg-white px-3 py-1.5 text-[13px] font-semibold text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5]"
            >
              <RotateCw size={14} /> إعادة المحاولة
            </button>
          </div>
        )}
        <Outlet context={{ doctors, setStatus, loading }} />
      </div>
    </main>
  </div>
);

export default AdminLayout;
