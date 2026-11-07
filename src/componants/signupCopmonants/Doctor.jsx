import { AuthCard, Field, FileField, Checkbox, Actions } from "./AuthCard";
import { useStepForm } from "../../hooks/useStepForm";
import { required, isEmail, isPhone, minLen, matches, mustBeTrue } from "../../utils/validation";

const STEPS = ["البيانات الشخصية", "الحساب", "المهنة", "المستندات", "الملف التعريفي"];

const RULES = [
  { firstName: [required], lastName: [required], email: [required, isEmail], phone: [required, isPhone] },
  { password: [required, minLen(8)], confirmPassword: [required, matches("password", "كلمتا المرور غير متطابقتين")] },
  { specialty: [required], licenseNumber: [required], experience: [required] },
  { licenseFile: [required], certificateFile: [required] },
  { bio: [required, minLen(30)], sessionPrice: [required], terms: [mustBeTrue("يجب الموافقة على الشروط للمتابعة")] },
];

const INITIAL = {
  firstName: "", lastName: "", email: "", phone: "",
  password: "", confirmPassword: "",
  specialty: "", licenseNumber: "", experience: "",
  licenseFile: null, certificateFile: null,
  bio: "", sessionPrice: "", terms: false,
};

export default function Doctor() {
  const { step, data, errors, handleChange, next, back, isLast } = useStepForm(INITIAL, RULES);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!next() || !isLast) return;
    // TODO (الخطوة الجاية): supabase.auth.signUp + رفع الملفات على Storage + حفظ البيانات في جدول doctors
    console.log("doctor signup:", data);
  };

  const f = (name) => ({ name, value: data[name], onChange: handleChange, error: errors[name] });

  return (
    <AuthCard
      title="إنشاء حساب طبيب / معالج"
      subtitle="انضم إلى نخبة المعالجين وابدأ باستقبال العملاء"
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
              <Field label="التخصص" as="select" {...f("specialty")}>
                <option value="">اختر التخصص</option>
                <option value="psychiatry">طب نفسي</option>
                <option value="psychotherapy">علاج نفسي</option>
                <option value="family">إرشاد أسري</option>
                <option value="cbt">علاج سلوكي معرفي</option>
                <option value="other">أخرى</option>
              </Field>
              <Field label="رقم رخصة المزاولة" dir="ltr" {...f("licenseNumber")} />
              <Field label="سنوات الخبرة" type="number" min="0" dir="ltr" {...f("experience")} />
            </>
          )}

          {step === 3 && (
            <>
              <FileField
                label="رخصة مزاولة المهنة"
                name="licenseFile"
                file={data.licenseFile}
                onChange={handleChange}
                error={errors.licenseFile}
                accept=".pdf,image/*"
                hint="PDF أو صورة، بحد أقصى 5 ميجا"
              />
              <FileField
                label="الشهادة العلمية"
                name="certificateFile"
                file={data.certificateFile}
                onChange={handleChange}
                error={errors.certificateFile}
                accept=".pdf,image/*"
                hint="PDF أو صورة، بحد أقصى 5 ميجا"
              />
            </>
          )}

          {step === 4 && (
            <>
              <Field label="نبذة عنك" as="textarea" rows={4} placeholder="عرّف العملاء بخبرتك وطريقة عملك" {...f("bio")} />
              <Field label="سعر الجلسة (جنيه)" type="number" min="0" dir="ltr" {...f("sessionPrice")} />
              <Checkbox name="terms" checked={data.terms} onChange={handleChange} error={errors.terms}>
                أوافق على شروط الاستخدام وسياسة الخصوصية
              </Checkbox>
            </>
          )}
        </div>

        <Actions step={step} isLast={isLast} onBack={back} submitLabel="إرسال الطلب" />
      </form>
    </AuthCard>
  );
}
