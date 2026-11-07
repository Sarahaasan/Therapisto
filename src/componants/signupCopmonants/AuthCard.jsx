import { Link } from "react-router-dom";

const inputBase =
  "w-full rounded-xl border-[1.5px] bg-white px-3.5 text-[15px] text-[#1f2d3a] transition " +
  "focus:border-[#0f4c5c] focus:outline-none focus:ring-4 focus:ring-[#0f4c5c]/15";

export function AuthCard({ title, subtitle, steps, current, children }) {
  const progress = ((current + 1) / steps.length) * 100;

  return (
    <div
      dir="rtl"
      className="grid min-h-screen place-items-center bg-[#ecfdf5] px-4 py-8 font-['Cairo',system-ui,sans-serif] text-[#1f2d3a]"
    >
      <div className="w-full max-w-[540px] rounded-3xl bg-white px-5 pb-6 pt-7 shadow-[0_10px_40px_rgba(15,76,92,0.1)] sm:px-9 sm:pb-8 sm:pt-10">
        <h1 className="mb-1.5 text-center text-[28px] font-extrabold text-[#0f4c5c]">{title}</h1>
        <p className="mb-7 text-center text-[15px] text-[#6b7f8c]">{subtitle}</p>

        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={current + 1}
          className="mb-4 h-1 overflow-hidden rounded-full bg-[#e3eceb]"
        >
          <div
            className="h-full rounded-full bg-[linear-gradient(270deg,#0f4c5c,#1b7a78)] transition-[width] duration-300 ease-out motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ol className="mb-7 flex list-none justify-center gap-2 p-0 sm:justify-between">
          {steps.map((label, i) => {
            const active = i === current;
            const done = i < current;
            return (
              <li
                key={label}
                className={`flex items-center gap-2 text-[13px] font-semibold ${
                  active ? "text-[#0f4c5c]" : "text-[#6b7f8c]"
                }`}
              >
                <span
                  className={`grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full text-xs font-bold ${
                    active
                      ? "bg-[#0f4c5c] text-white"
                      : done
                      ? "bg-[#34d3a0] text-[#0f4c5c]"
                      : "bg-[#e3eceb]"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className={active ? "inline" : "hidden sm:inline"}>{label}</span>
              </li>
            );
          })}
        </ol>

        {children}

        <p className="mt-6 text-center text-sm text-[#6b7f8c]">
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="font-bold text-[#0f4c5c] hover:underline">
            تسجيل الدخول
          </Link>
        </p>
      </div>
    </div>
  );
}

export function Field({ label, name, value, onChange, error, as = "input", children, ...rest }) {
  const Tag = as;
  const size = as === "textarea" ? "min-h-[110px] py-3" : "h-[50px]";
  return (
    <div className="mb-[18px] flex flex-col">
      <label htmlFor={name} className="mb-2 text-sm font-bold">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`${inputBase} ${size} ${error ? "border-[#d64545]" : "border-[#d6e3e1]"}`}
        {...rest}
      >
        {children}
      </Tag>
      {error && <span className="mt-1.5 text-[13px] text-[#d64545]">{error}</span>}
    </div>
  );
}

export function FileField({ label, name, file, onChange, error, accept, hint }) {
  const state = error
    ? "border-dashed border-[#d64545]"
    : file
    ? "border-solid border-[#34d3a0] bg-[#f0fdf8]"
    : "border-dashed border-[#d6e3e1] hover:border-[#0f4c5c] hover:bg-[#f6fdfa]";
  return (
    <div className="mb-[18px] flex flex-col">
      <span className="mb-2 text-sm font-bold">{label}</span>
      <label
        className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-xl border-[1.5px] px-3.5 py-5 text-center transition focus-within:border-[#0f4c5c] ${state}`}
      >
        <input type="file" name={name} accept={accept} onChange={onChange} className="sr-only" />
        <strong className="break-all text-sm text-[#0f4c5c]">
          {file ? file.name : "اضغط لاختيار ملف"}
        </strong>
        {hint && <small className="text-xs text-[#6b7f8c]">{hint}</small>}
      </label>
      {error && <span className="mt-1.5 text-[13px] text-[#d64545]">{error}</span>}
    </div>
  );
}

export function Checkbox({ name, checked, onChange, error, children }) {
  return (
    <div className="mb-[18px] flex flex-col">
      <label className="flex cursor-pointer items-start gap-2.5 text-sm">
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          className="mt-1 h-[18px] w-[18px] accent-[#0f4c5c]"
        />
        <span>{children}</span>
      </label>
      {error && <span className="mt-1.5 text-[13px] text-[#d64545]">{error}</span>}
    </div>
  );
}

export function Actions({ step, isLast, onBack, loading = false, submitLabel = "إنشاء الحساب" }) {
  return (
    <div className="mt-7 flex gap-3">
      {step > 0 && (
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="h-[50px] rounded-xl border-[1.5px] border-[#0f4c5c] bg-transparent px-6 text-base font-bold text-[#0f4c5c] transition active:scale-[0.98] disabled:opacity-50"
        >
          رجوع
        </button>
      )}
      <button
        type="submit"
        disabled={loading}
        className="h-[50px] flex-1 rounded-xl bg-[linear-gradient(270deg,#0f4c5c,#1b7a78)] text-base font-bold text-white transition hover:shadow-[0_6px_18px_rgba(15,76,92,0.28)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "جاري الإرسال..." : isLast ? submitLabel : "التالي"}
      </button>
    </div>
  );
}