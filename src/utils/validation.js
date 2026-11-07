export const required = (v) =>
  v === null || v === undefined || String(v).trim() === "" ? "هذا الحقل مطلوب" : "";

export const isEmail = (v) =>
  /^\S+@\S+\.\S+$/.test(v) ? "" : "البريد الإلكتروني غير صحيح";

export const isPhone = (v) =>
  /^[0-9+\s-]{8,15}$/.test(v) ? "" : "رقم الموبايل غير صحيح";

export const minLen = (n) => (v) =>
  String(v).length >= n ? "" : `يجب ألا تقل عن ${n} أحرف`;

export const matches = (other, msg) => (v, data) =>
  v === data[other] ? "" : msg;

export const mustBeTrue = (msg) => (v) => (v ? "" : msg);

export const validate = (rules, data) => {
  const errors = {};
  for (const [field, fns] of Object.entries(rules)) {
    for (const fn of fns) {
      const msg = fn(data[field], data);
      if (msg) {
        errors[field] = msg;
        break;
      }
    }
  }
  return errors;
};