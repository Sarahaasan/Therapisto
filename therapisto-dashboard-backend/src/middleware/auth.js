const jwt = require("jsonwebtoken");
const { User } = require("../models/User");
const { AppError, catchAsync } = require("../utils/AppError");

// Requires a valid "Authorization: Bearer <token>" header
const protect = catchAsync(async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new AppError("يجب تسجيل الدخول أولاً", 401);

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError("جلسة غير صالحة، سجّل الدخول مرة أخرى", 401);
  }

  const user = await User.findById(payload.id);
  if (!user) throw new AppError("المستخدم غير موجود", 401);

  req.user = user;
  next();
});

// Allows only the given roles, e.g. requireRole("admin")
const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError("ليس لديك صلاحية لهذا الإجراء", 403));
    }
    next();
  };

module.exports = { protect, requireRole };
