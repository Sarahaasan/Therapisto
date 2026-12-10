import { Link } from "react-router-dom";
import { MapPin, Star, CalendarCheck } from "lucide-react";


const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B5] focus-visible:ring-offset-2";

const DoctorCard = ({
  initial,avatarBg = "bg-[#0F4C5C]",name,city,license,rating,specialty,description,years,improvement,price,currency,}) => {
  return (
    <article
      dir="rtl"
      className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
   
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl font-black text-white ${avatarBg}`}
          >
            {initial}
          </span>

          <div className="min-w-0">
            <h3 className="text-lg font-black leading-7 text-[#0F4C5C]">
              {name}
            </h3>

            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
                {city}
              </span>
              <span>•</span>
              <span>ترخيص #{license}</span>
            </p>
          </div>
        </div>

        <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#D1FAE5] px-2.5 py-1 text-xs font-bold text-[#0F4C5C]">
          {rating}
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        </span>
      </div>

     
      <p className="mt-5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2.5 text-center text-sm font-semibold text-[#0F4C5C]">
        {specialty}
      </p>

      <p className="mt-4 text-sm leading-7 text-slate-500">{description}</p>

    
      <div className="mt-5 grid grid-cols-2 border-y border-[#E2E8F0] py-3 text-center">
        <div>
          <p className="text-xs text-slate-500">سنوات الخبرة</p>
          <p className="mt-1 text-sm font-bold text-[#0F4C5C]">{years} سنة</p>
        </div>

        <div>
          <p className="text-xs text-slate-500">نسبة التحسن</p>
          <p className="mt-1 text-sm font-bold text-[#10B981]">{improvement}%</p>
        </div>
      </div>

     
      <div className="mt-auto flex items-end justify-between gap-3 pt-6">
        <div>
          <p className="text-xs text-slate-500">رسوم الجلسة</p>
          <p className="mt-1 text-lg font-black text-[#0F4C5C]">
            {price} {currency}
          </p>
        </div>

        <Link
          to="/doctors"
          className={`flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F4C5C] px-5 py-3 text-sm font-bold text-white shadow-md transition-colors duration-200 hover:bg-[#0B3A47] ${focus}`}
        >
          <CalendarCheck className="h-4 w-4 text-[#34D399]" />
          احجز جلسة
        </Link>
      </div>
    </article>



  );
};

export default DoctorCard;