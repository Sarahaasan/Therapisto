export function authError(error) {
  const msg = (error?.message || "").toLowerCase();
  if (msg.includes("already registered")) return "هذا البريد الإلكتروني مسجل بالفعل";
  if (msg.includes("password")) return "كلمة المرور ضعيفة أو غير مقبولة";
  if (msg.includes("invalid email")) return "البريد الإلكتروني غير صحيح";
  if (msg.includes("rate limit")) return "محاولات كثيرة، حاول بعد قليل";
  return "حدث خطأ: " + (error?.message || "غير معروف");
}