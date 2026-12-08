const path = require("path");
const jwt = require("jsonwebtoken");
const { User, DOCUMENT_TYPES } = require("../models/User");
const { AppError, catchAsync } = require("../utils/AppError");
const { UPLOAD_DIR } = require("../config/paths");

// POST /api/admin/login   body: { email, password }   (admins only)
exports.login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    throw new AppError("أدخل البريد الإلكتروني وكلمة المرور");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
    "+password"
  );
  // Same message for every failure, so nobody learns which emails exist
  if (!user || user.role !== "admin" || !(await user.checkPassword(password))) {
    throw new AppError("البريد الإلكتروني أو كلمة المرور غير صحيحة", 401);
  }

  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
  res.json({ success: true, token, user: user.toPublic() });
});

// GET /api/admin/me
exports.me = (req, res) => {
  res.json({ success: true, user: req.user.toPublic() });
};

// Shape that matches the frontend's doctor object (src/data/doctors.js)
const toDoctorDTO = (u) => ({
  id: u._id.toString(),
  name: u.name,
  email: u.email,
  phone: u.phone,
  license: u.doctorProfile?.license,
  specialty: u.doctorProfile?.specialty,
  status: u.doctorProfile?.status,
  lastLogin: u.lastLogin,
  createdAt: u.createdAt,
  documents: Object.entries(DOCUMENT_TYPES)
    .filter(([key]) => u.doctorProfile?.documents?.[key])
    .map(([key, title]) => ({
      key,
      title,
      icon: key,
      url: `/api/admin/doctors/${u._id}/documents/${key}`,
    })),
});

async function findDoctor(id) {
  const doc = await User.findOne({ _id: id, role: "doctor" });
  if (!doc) throw new AppError("لم يتم العثور على الطبيب", 404);
  return doc;
}

// GET /api/admin/doctors?status=pending
exports.listDoctors = catchAsync(async (req, res) => {
  const filter = { role: "doctor" };
  const { status } = req.query;
  if (status) {
    if (!["pending", "approved", "rejected"].includes(status)) {
      throw new AppError("حالة غير صالحة");
    }
    filter["doctorProfile.status"] = status;
  }

  const doctors = await User.find(filter).sort({ createdAt: -1 });
  res.json({
    success: true,
    count: doctors.length,
    doctors: doctors.map(toDoctorDTO),
  });
});

// GET /api/admin/requests   (طلبات الانضمام: الأطباء اللي لسه مستنيين المراجعة، الأحدث الأول)
exports.listRequests = catchAsync(async (req, res) => {
  const requests = await User.find({
    role: "doctor",
    "doctorProfile.status": "pending",
  }).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: requests.length,
    requests: requests.map(toDoctorDTO),
  });
});

// GET /api/admin/doctors/:id
exports.getDoctor = catchAsync(async (req, res) => {
  const doc = await findDoctor(req.params.id);
  res.json({ success: true, doctor: toDoctorDTO(doc) });
});

// PATCH /api/admin/doctors/:id/status   body: { "status": "approved" | "rejected" }
exports.setDoctorStatus = catchAsync(async (req, res) => {
  const { status } = req.body;
  if (!["approved", "rejected", "pending"].includes(status)) {
    throw new AppError("الحالة يجب أن تكون approved أو rejected أو pending");
  }

  const doc = await findDoctor(req.params.id);
  doc.doctorProfile.status = status;
  doc.doctorProfile.reviewedAt = new Date();
  doc.doctorProfile.reviewedBy = req.user._id;
  await doc.save({ validateBeforeSave: false });

  res.json({ success: true, doctor: toDoctorDTO(doc) });
});

// GET /api/admin/doctors/:id/documents/:key   (admin only, streams the file)
exports.getDocument = catchAsync(async (req, res) => {
  const { key } = req.params;
  if (!DOCUMENT_TYPES[key]) throw new AppError("نوع مستند غير معروف", 404);

  const doc = await findDoctor(req.params.id);
  const file = doc.doctorProfile?.documents?.[key];
  if (!file) throw new AppError("المستند غير موجود", 404);

  // path.basename blocks any "../" tricks in the stored name
  const filePath = path.join(UPLOAD_DIR, path.basename(file.filename));
  res.type(file.mimetype);
  res.setHeader(
    "Content-Disposition",
    `inline; filename*=UTF-8''${encodeURIComponent(file.originalName || key)}`
  );
  res.sendFile(filePath, (err) => {
    if (err && !res.headersSent) {
      res.status(404).json({ success: false, message: "الملف غير موجود" });
    }
  });
});

// GET /api/admin/stats   (for a future reports page)
exports.stats = catchAsync(async (req, res) => {
  const [clients, pending, approved, rejected] = await Promise.all([
    User.countDocuments({ role: "client" }),
    User.countDocuments({ role: "doctor", "doctorProfile.status": "pending" }),
    User.countDocuments({ role: "doctor", "doctorProfile.status": "approved" }),
    User.countDocuments({ role: "doctor", "doctorProfile.status": "rejected" }),
  ]);
  res.json({
    success: true,
    stats: { clients, doctors: { pending, approved, rejected } },
  });
});
