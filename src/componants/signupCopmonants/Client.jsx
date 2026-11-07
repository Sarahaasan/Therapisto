import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthCard, Field, Checkbox, Actions } from "./AuthCard";
import { useStepForm } from "../../hooks/useStepForm";
import { supabase } from "../../lib/supabase";
import { authError } from "../../utils/authErrors";
import { required, isEmail, isPhone, minLen, matches, mustBeTrue } from "../../utils/validation";

const STEPS = ["البيانات الشخصية", "الحساب", "نبذة عنك", "التأكيد"];

const RULES = [
  { firstName: [required], lastName: [required], email: [required, isEmail], phone: [required, isPhone] },
  { password: [required, minLen(8)], confirmPassword: [required, matches("password", "كلمتا المرور غير متطابقتين")] },
  { birthDate: [required], gender: [required], city: [required] },
  { goal: [required], terms: [mustBeTrue("يجب الموافقة على الشروط للمتابعة")] },
];

const INITIAL = {
  firstName: "", lastName: "", email: "", phone: "",
  password: "", confirmPassword: "",
  birthDate: "", gender: "", city: "",
  goal: "", terms: false,
};

export default function Client() {
  const { step, data, errors, handleChange, next, back, isLast } = useStepForm(INITIAL, RULES);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!next() || !isLast) return;

    setLoading(true);
    setServerError("");

    const { error } = await supabase.auth.signUp({
      email: data.email.trim(),
      password: data.password,
      options: {
        data: {
          role: "client",
          first_name: data.firstName,
          last_name: data.lastName,
          phone: data.phone,
          birth_date: data.birthDate,
          gender: data.gender,
          city: data.city,
          goal: data.goal,
        },
      },
    });
    console.log("signup result:", error);
setLoading(false);
if (error) return setServerError(authError(error));
    setLoading(false);
    if (error) return setServerError(authError(error));
    navigate("/");
  };

  const f = (name) => ({ name, value: data[name], onChange: handleChange, error: errors[name] });

  return (
    <AuthCard
      title="إنشاء حساب عميل"
      subtitle="خطوات بسيطة وتبدأ رحلتك مع ثيرابيستو"
      steps={STEPS}
      current={step}
    >
      <form onSubmit={onSubmit} noValidate>
        <div key={step}>
          {step === 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-4">
                <Field label="الاسم الأول" {...f("firstName")} />
                <Field label="اسم العائلة" {...f("lastName")} />
              </div>
              <Field label="البريد الإلكتروني" type="email" dir="ltr" {...f("email")} />
              <Field label="رقم الموبايل" type="tel" dir="ltr" {...f("phone")} />
            </>
          )}

          {step === 1 && (
            <>
              <Field label="كلمة المرور" type="password" dir="ltr" autoComplete="new-password" {...f("password")} />
              <Field label="تأكيد كلمة المرور" type="password" dir="ltr" autoComplete="new-password" {...f("confirmPassword")} />
            </>
          )}

          {step === 2 && (
            <>
              <Field label="تاريخ الميلاد" type="date" {...f("birthDate")} />
              <Field label="النوع" as="select" {...f("gender")}>
                <option value="">اختر</option>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </Field>
              <Field label="المدينة" {...f("city")} />
            </>
          )}

          {step === 3 && (
            <>
              <Field label="ما الذي تبحث عنه؟" as="select" {...f("goal")}>
                <option value="">اختر</option>
                <option value="therapy">جلسات علاج نفسي</option>
                <option value="consult">استشارة نفسية</option>
                <option value="assessment">تقييم الحالة النفسية</option>
                <option value="other">أخرى</option>
              </Field>
              <Checkbox name="terms" checked={data.terms} onChange={handleChange} error={errors.terms}>
                أوافق على شروط الاستخدام وسياسة الخصوصية
              </Checkbox>
            </>
          )}
        </div>

        {serverError && (
          <p className="mt-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-[#d64545]">{serverError}</p>
        )}

        <Actions step={step} isLast={isLast} onBack={back} loading={loading} />
      </form>
    </AuthCard>
  );
}