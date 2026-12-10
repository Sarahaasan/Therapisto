import { useState } from "react";
import { Link } from "react-router-dom";
import { Bot, UserRound, BadgeCheck, Video, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";
import homeLogo from "../../assets/images/home_logo.png";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] focus-visible:ring-offset-2";

const COMMON_TOPICS = [
  { label: "القلق والهلع", href: "/encyclopedia" },
  { label: "استشارات أسرية", href: "/doctors" },
  { label: "علاج سلوكي (CBT)", href: "/encyclopedia" },
];

const CARD_BADGES = [
  {
    label: "أطباء ومعالجين معتمدين",
    icon: BadgeCheck,
    iconBg: "bg-[#10B981]",
    box: "border-[#A7F3D0] bg-[#ECFDF5]",
  },
  {
    label: "جلسات أونلاين خاصة",
    icon: Video,
    iconBg: "bg-[#0077B5]",
    box: "border-[#BFDBFE] bg-[#EFF6FF]",
  },
  {
    label: "سرية وأمان تام",
    icon: ShieldCheck,
    iconBg: "bg-[#0F4C5C]",
    box: "border-[#99D5D0] bg-[#E6F4F2]",
  },
];

const Hero = () => {
  const [loggedIn] = useState(false);

  const handleClick = (e) => {
    if (!loggedIn) {
      e.preventDefault();
      toast.warn("سجّل الدخول أولاً للمتابعة", { toastId: "login-required" });
    }
  };

  return (
    <section
      dir="rtl"
      className="flex min-h-[calc(100vh-65px)] items-center overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(160deg, #E6F3FB 0%, #FFFFFF 45%, #D1FAE5 100%)",
      }}
    >
      <div className="mx-auto grid w-full max-w-350 items-center gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">

 
        <div className="flex min-w-0 flex-col items-start">
          <span className="rounded-full border border-[#A7F3D0] bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#0F4C5C]">
            المساحة الآمنة والذكية لراحتك النفسية والصحية
          </span>

          <h1
            className="mt-6 w-full bg-clip-text py-2 text-5xl font-black leading-[1.5] text-transparent sm:text-6xl lg:w-3/4 xl:text-7xl"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #0F4C5C 0%, #1B7F8C 50%, #10B981 100%)",
            }}
          >
            مرشدك النفسي الذكي وصلتك المباشرة بنخبة الأطباء والمعالجين
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            مساحتك الآمنة للتحدث دون خوف أو تردد. استشر الذكاء الاصطناعي لفهم
            مشاعرك وتساؤلاتك النفسية مجاناً وسريّة تامة، أو تواصل فوراً مع
            أطباء ومعالجين نفسيين معتمدين.
          </p>

     
          <div className="mt-8 flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-[#A7F3D0] bg-white p-3 shadow-md xl:flex-row xl:items-center">
            <input
              type="text"
              placeholder="صف شعورك أو ابحث عن معالج.."
              aria-label="صف شعورك أو ابحث عن معالج"
              className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[#1F2A44] placeholder:text-slate-400 focus:outline-none"
            />

            <div className="flex gap-2">
              <Link
                to="/assistant"
                onClick={handleClick}
                className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F4C5C] px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#0B3A47] ${focus}`}
              >
                <Bot className="h-4 w-4 text-[#34D399]" />
                تحدث مع البوت
              </Link>

              <Link
                to="/doctors"
                onClick={handleClick}
                className={`flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#10B981] px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#0E9F6E] ${focus}`}
              >
                <UserRound className="h-4 w-4" />
                ابحث عن طبيب
              </Link>
            </div>
          </div>

       
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <span className="font-bold text-[#0F4C5C]">استشارات شائعة:</span>

            {COMMON_TOPICS.map(({ label, href }) => (
              <Link
                key={label}
                to={href}
                className={`rounded text-slate-600 underline underline-offset-4 transition-colors hover:text-[#10B981] ${focus}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

    
        <div className="flex min-w-0 animate-float justify-center">
          <div className="w-[80%] max-w-sm rounded-3xl border border-[#A7F3D0] bg-white p-6 shadow-xl">
            <img
              src={homeLogo}
              alt="ثيرابيستو المساعد النفسي الذكي"
              className="mx-auto block h-44 w-44 shrink-0 rounded-full object-cover"
            />

            <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#F0FDF9] p-4 text-center">
              <p className="text-xs font-bold text-[#0F4C5C]">
                المعالج الذكي ومطابق الأطباء
              </p>

              <p className="mt-2 text-lg font-black text-[#0F4C5C]">
                أهلاً بك! أنا ثيرابيستو
              </p>

              <p className="mt-2 text-xs leading-6 text-slate-500">
                أستمع إليك بإنصات، أساعدك في فهم حالتك النفسية، وأوصلك
                بالمعالج الطبي المعتمد والأنسب لرحلتك العلاجية!
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {CARD_BADGES.map(({ label, icon: Icon, iconBg, box }) => (
                <div
                  key={label}
                  className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${box}`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="text-xs font-bold leading-4 text-[#0F4C5C]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;