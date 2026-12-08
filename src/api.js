import axios from "axios";

// عنوان الـ API — بيتحدد من ملف .env (VITE_API_URL) وقت البيلد
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// مفتاح التوكن في localStorage
export const TOKEN_KEY = "token";

const api = axios.create({ baseURL: API_URL });

// كل طلب بيبعت التوكن لو موجود
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// لو التوكن انتهى أو بقى غير صالح، بنمسحه وبنرجّع المستخدم لشاشة الدخول
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY);
      window.dispatchEvent(new Event("therapisto:unauthorized"));
    }
    return Promise.reject(error);
  }
);

// رسائل الخطأ جاهزة من الباك إند بالعربي
export const apiErrorMessage = (error, fallback = "حدث خطأ، حاول مرة أخرى") =>
  error?.response?.data?.message || (error?.response ? fallback : "تعذر الاتصال بالسيرفر") || fallback;

export default api;
