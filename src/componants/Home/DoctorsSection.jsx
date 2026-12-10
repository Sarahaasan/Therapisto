import { Link } from "react-router-dom";
import { UserCheck, ArrowLeft } from "lucide-react";
import DoctorCard from "./doctorCard.jsx";

const DoctorsSection = () => {
  return (
    <section dir="rtl" className="bg-[#F8FAFC] px-6 py-16">
      <div className="mx-auto max-w-350">

       
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D1FAE5] px-4 py-1.5 text-sm font-semibold text-[#0F4C5C]">
              <UserCheck className="h-4 w-4 text-[#10B981]" />
              أطباء ونخبة معالجين مرخصين
            </span>

            <h2 className="mt-4 text-3xl font-black leading-snug text-[#0F4C5C] sm:text-4xl">
              أبرز الأطباء والمعالجين النفسيين على المنصة
            </h2>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              تواصل مباشرة مع استشاريين وأخصائيين أصحاب خبرة عالية في بيئة
              خاضعة لأعلى درجات الخصوصية
            </p>
          </div>

          <Link
            to="/doctors"
            className="flex items-center gap-2 rounded text-sm font-bold text-[#0F4C5C] underline underline-offset-4 transition-colors hover:text-[#10B981] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5]"
          >
            <ArrowLeft className="h-4 w-4" />
            عرض جميع الأطباء (+90)
          </Link>
        </div>

      
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <DoctorCard
            initial="م"
            avatarBg="bg-[#0F4C5C]"
            name="د. معتز بن عادل الحسيني"
            city="القاهرة"
            license="27/516"
            rating="4.9"
            specialty="استشاري الطب النفسي واضطرابات المزاج والاكتئاب"
            description="استشاري الطب النفسي بجامعة عين شمس، متخصص في علاج الاكتئاب واضطرابات النوم وتحسين جودة الحياة النفسية."
            years="14"
            improvement="97"
            price="450"
            currency="ج.م"
          />

          <DoctorCard
            initial="ر"
            avatarBg="bg-[#1B7F8C]"
            name="أ.د. رنا بنت ياسر الكيلاني"
            city="جدة"
            license="41/228"
            rating="4.8"
            specialty="أخصائية نفسية إكلينيكية وعلاج الصدمات"
            description="متخصصة في علاج اضطراب ما بعد الصدمة وتقنيات التنظيم الانفعالي، مع خبرة واسعة في الجلسات الفردية والجماعية."
            years="12"
            improvement="94"
            price="380"
            currency="ر.س"
          />

          <DoctorCard
            initial="ك"
            avatarBg="bg-[#0B3A47]"
            name="د. كريم بن هاني المنصوري"
            city="الإسكندرية"
            license="19/742"
            rating="5"
            specialty="استشاري صحة الأطفال والمراهقين النفسية"
            description="خبرة في تقييم وعلاج اضطرابات فرط الحركة وتشتت الانتباه والقلق الدراسي، مع إرشاد الأسرة خطوة بخطوة."
            years="17"
            improvement="99"
            price="420"
            currency="ج.م"
          />
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;