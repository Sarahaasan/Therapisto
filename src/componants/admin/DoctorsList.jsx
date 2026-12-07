import { useNavigate, useOutletContext } from "react-router-dom";
import Avatar from "./Avatar";
import { formatLogin, toAr } from "../../data/doctors";

const shortName = (name) => name.split(" ").slice(0, 2).join(" ");

const DoctorsList = () => {
  const { doctors } = useOutletContext();
  const navigate = useNavigate();

  return (
    <>
      <header className="mb-5 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">قائمة الأطباء</h1>
          <p className="text-sm text-[#6b7f7a]">جميع الأطباء المسجلين في المنصة</p>
        </div>
        <span className="rounded-lg border border-[#dbe6e3] bg-white px-4 py-2 text-sm">
          {toAr(doctors.length)} أطباء
        </span>
      </header>

      <div className="overflow-x-auto rounded-xl border border-[#dbe6e3] bg-white">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="bg-[#0f766e] text-white">
              {["الصورة", "اسم الطبيب", "رقم القيد بنقابة الأطباء", "آخر تسجيل دخول", "التفاصيل"].map((h) => (
                <th key={h} className="px-5 py-3.5 text-right font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.id} className="border-t border-[#dbe6e3] hover:bg-[#f7fbfa]">
                <td className="px-5 py-3"><Avatar color={d.color} /></td>
                <td className="px-5 py-3 font-bold">د. {shortName(d.name)}</td>
                <td className="px-5 py-3 text-[#6b7f7a]">{toAr(d.license)}</td>
                <td className="px-5 py-3">{formatLogin(d.lastLogin)}</td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => navigate(`/admin/doctors/${d.id}`)}
                    className="cursor-pointer rounded-md bg-[#0f766e] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[#0b5e57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5]"
                  >
                    عرض التفاصيل
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default DoctorsList;
