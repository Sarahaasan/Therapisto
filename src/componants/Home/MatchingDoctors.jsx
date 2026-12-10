import { useNavigate } from "react-router-dom";
import { SlidersHorizontal, Search, ChevronDown } from "lucide-react";

const SelectField = ({ id, label, children }) => {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold text-[#0F4C5C]">
        {label}
      </label>

      <div className="relative">
        <select
          id={id}
          className="h-13 w-full cursor-pointer appearance-none rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 text-sm font-semibold text-[#1F2A44] focus:border-[#0F4C5C] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
        >
          {children}
        </select>

        <ChevronDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F4C5C]" />
      </div>
    </div>
  );
};

const MatchingDoctors = () => {
  const navigate = useNavigate();

  const handleSearch = () => {
  
    navigate("/doctors");
  };

  return (
    <section dir="rtl" className="bg-white px-6 py-10">
      <div className="mx-auto max-w-350 rounded-2xl border border-[#A7F3D0] bg-white p-6 shadow-lg">
        <h2 className="mb-5 flex items-center gap-2 text-sm font-bold text-[#0F4C5C]">
          <SlidersHorizontal className="h-4 w-4 text-[#10B981]" />
          المطابقة الذكية للوصول للمستشار أو الطبيب المناسب
        </h2>

        <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SelectField id="specialty" label="التخصص أو التحدي النفسي">
            <option>جميع التخصصات النفسية</option>
            <option>القلق والاكتئاب والتوتر</option>
            <option>الاستشارات الأسرية والزوجية</option>
            <option>العلاج السلوكي المعرفي (CBT)</option>
            <option>صحة الأطفال والمراهقين النفسية</option>
            <option>التعافي والجرعات الإدمانية</option>
          </SelectField>

          <SelectField id="city" label="المدينة / الدولة">
            <option>جميع المناطق (أونلاين)</option>
            <option>القاهرة والجيزة</option>
            <option>الرياض</option>
            <option>الإسكندرية</option>
            <option>جدة</option>
          </SelectField>

          <SelectField id="sessionType" label="طبيعة الجلسة">
            <option>أي نوع</option>
            <option>مكالمة فيديو أونلاين</option>
            <option>زيارة العيادة</option>
            <option>استشارة نصية خاصة</option>
          </SelectField>

          <button
            type="button"
            // onClick={handleSearch}
            className="flex h-13 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F4C5C] px-5 text-sm font-bold text-white shadow-md transition-colors duration-200 hover:bg-[#0B3A47]"
          >
            <Search className="h-4 w-4 text-[#34D399]" />
            عرض المعالجين المطابقين
          </button>
        </div>
      </div>
    </section>
  );
};

export default MatchingDoctors;