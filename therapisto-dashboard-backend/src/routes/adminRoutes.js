const express = require("express");
const rateLimit = require("express-rate-limit");
const admin = require("../controllers/adminController");
const { protect, requireRole } = require("../middleware/auth");

const router = express.Router();

// Slows down password guessing: 100 tries per 15 minutes per IP
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: { success: false, message: "محاولات كثيرة، حاول مرة أخرى بعد قليل" },
});

router.post("/login", loginLimiter, admin.login);

// Every route below needs a logged-in admin
router.use(protect, requireRole("admin"));

router.get("/me", admin.me);
router.get("/stats", admin.stats);
router.get("/requests", admin.listRequests);
router.get("/doctors", admin.listDoctors);
router.get("/doctors/:id", admin.getDoctor);
router.patch("/doctors/:id/status", admin.setDoctorStatus);
router.get("/doctors/:id/documents/:key", admin.getDocument);

module.exports = router;
