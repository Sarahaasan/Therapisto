import { Link } from "react-router-dom";
import {
  UserRound,
  Bot,
  HeartPulse,
  Stethoscope,
  ArrowLeft,
} from "lucide-react";

const ToolCard = ({ icon: Icon, title, text, to, linkLabel }) => {
  return (
    <div className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E6F4F2]">
        <Icon className="h-6 w-6 text-[#0F4C5C]" />
      </span>

      <h3 className="mt-5 text-xl font-black text-[#0F4C5C]">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">{text}</p>

      <Link
        to={to}
        className="mt-auto flex items-center gap-2 pt-6 text-sm font-bold text-[#0F4C5C] transition-colors hover:text-[#10B981]"
      >
        <ArrowLeft className="h-4 w-4" />
        {linkLabel}
      </Link>
    </div>
  );
};

const ToolsSection = () => {
  return (
    <section dir="rtl" className="bg-[#F0F7FF] px-6 py-20">
      <div className="mx-auto max-w-350">

        {/* HEADER */}
        <div className="text-center">
          <h2 className="text-3xl font-black leading-snug text-[#0F4C5C] sm:text-4xl">
            أدوات متكاملة لدعم صحتك النفسية
          </h2>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            سواء كنت تبحث عن فهم ذاتك أو ترغب في الاستعانة بطبيب، ثيرابيستو معك
            في كل خطوة
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ToolCard
            icon={UserRound}
            title="حجز جلسة مع معالج"
            text="اختر طبيبك المفضل بناءً على التخصص والتقييمات واحجز موعداً خاصاً في الوقت المناسب."
            to="/doctors"
            linkLabel="تصفح دليل المعالجين"
          />

          <ToolCard
            icon={Bot}
            title="المساعد النفسي الذكي"
            text="تحدث بحرية مع الذكاء الاصطناعي للحصول على دعم أولي دافئ، توجيهات، وتفريغ لمشاعرك."
            to="/assistant"
            linkLabel="ابدأ المحادثة الآن"
          />

          <ToolCard
            icon={HeartPulse}
            title="مقياس الحالة النفسية"
            text="أجرِ اختبارات ومقاييس ذكية للضغوط والقلق، واحصل على تقرير تحليلي وإمكانية تحويله للمعالج."
            to="/assessment"
            linkLabel="ابدأ الاختبار السريع"
          />

          <ToolCard
            icon={Stethoscope}
            title="انضم كـ معالج بالمنصة"
            text="مساحة عمل احترافية متكاملة للأطباء والمعالجين لإدارة الجلسات ووضع الخطة العلاجية بالذكاء الاصطناعي."
            to="/therapist"
            linkLabel="لوحة المعالجين"
          />
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;