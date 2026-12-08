// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = err.statusCode || 500;
  let message = err.message || "حدث خطأ في الخادم";

  if (err.code === 11000) {
    status = 409;
    message = "البريد الإلكتروني مسجل بالفعل";
  } else if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(" | ");
  } else if (err.name === "CastError") {
    status = 400;
    message = "معرّف غير صالح";
  }

  if (status === 500) console.error(err);

  res.status(status).json({ success: false, message });
}

module.exports = errorHandler;
