const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// The 3 documents a doctor uploads when signing up (same keys the frontend uses)
const DOCUMENT_TYPES = {
  id: "بطاقة الرقم القومي",
  syndicate: "كارنيه عضوية نقابة الأطباء",
  degree: "إثبات المؤهل الطبي / النفسي",
};

const fileSchema = new mongoose.Schema(
  {
    filename: String, // name saved on disk
    originalName: String,
    mimetype: String,
    size: Number,
  },
  { _id: false }
);

const doctorProfileSchema = new mongoose.Schema(
  {
    license: { type: String, required: true, trim: true }, // رقم القيد بنقابة الأطباء
    specialty: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    reviewedAt: Date,
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    documents: {
      id: fileSchema,
      syndicate: fileSchema,
      degree: fileSchema,
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: {
      type: String,
      enum: ["client", "doctor", "admin"],
      default: "client",
    },
    lastLogin: Date,
    doctorProfile: doctorProfileSchema, // only for doctors
  },
  { timestamps: true }
);

// Hash the password before saving
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.checkPassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// Safe shape sent to the frontend (never includes the password)
userSchema.methods.toPublic = function () {
  const u = {
    id: this._id.toString(),
    name: this.name,
    email: this.email,
    phone: this.phone,
    role: this.role,
    lastLogin: this.lastLogin,
    createdAt: this.createdAt,
  };
  if (this.role === "doctor" && this.doctorProfile) {
    u.license = this.doctorProfile.license;
    u.specialty = this.doctorProfile.specialty;
    u.status = this.doctorProfile.status;
  }
  return u;
};

const User = mongoose.model("User", userSchema);

module.exports = { User, DOCUMENT_TYPES };
