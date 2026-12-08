// Fills the database with the same 8 sample doctors the frontend uses,
// so the dashboard can be tested before signup is ready.
// Usage: npm run seed
require("dotenv").config();
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mongoose = require("mongoose");
const { User } = require("../src/models/User");
const { UPLOAD_DIR } = require("../src/config/paths");

const doctors = [
  ["أحمد محمود عبد العزيز", "ahmed.mahmoud@example.com", "+20 100 123 4567", "234567", "طب نفسي – ماجستير الأمراض النفسية والعصبية", "pending"],
  ["سارة عبد الله حسن", "sara.abdullah@example.com", "+20 101 222 3344", "231894", "طب نفسي – دكتوراه", "pending"],
  ["محمد إبراهيم سالم", "mohamed.ibrahim@example.com", "+20 102 555 6677", "229740", "علاج نفسي – ماجستير", "approved"],
  ["منى حسن علي", "mona.hassan@example.com", "+20 106 888 9900", "241052", "إرشاد أسري – ماجستير", "approved"],
  ["خالد السيد محمود", "khaled.elsayed@example.com", "+20 111 456 7890", "218365", "طب نفسي – دكتوراه", "approved"],
  ["هبة رمضان أحمد", "heba.ramadan@example.com", "+20 120 333 4455", "239017", "علاج سلوكي معرفي – ماجستير", "approved"],
  ["عمر فاروق يوسف", "omar.farouk@example.com", "+20 122 777 8899", "225833", "طب نفسي للأطفال – دكتوراه", "rejected"],
  ["نهى عادل فتحي", "noha.adel@example.com", "+20 109 654 3210", "243679", "علاج الإدمان – ماجستير", "approved"],
];

// A tiny valid PDF used as a placeholder document
function makePlaceholderPdf(text) {
  const stream = `BT /F1 18 Tf 50 750 Td (${text}) Tj ET`;
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  objs.forEach((o, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((off) => (pdf += `${String(off).padStart(10, "0")} 00000 n \n`));
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return pdf;
}

function saveDoc(key, label) {
  const filename = crypto.randomBytes(16).toString("hex") + ".pdf";
  const content = makePlaceholderPdf(`Sample document: ${label}`);
  fs.writeFileSync(path.join(UPLOAD_DIR, filename), content);
  return {
    filename,
    originalName: `${key}.pdf`,
    mimetype: "application/pdf",
    size: Buffer.byteLength(content),
  };
}

async function main() {
  await mongoose.connect(process.env.MONGO_URI);
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });

  let added = 0;
  for (const [i, [name, email, phone, license, specialty, status]] of doctors.entries()) {
    if (await User.exists({ email })) continue;
    await User.create({
      name,
      email,
      phone,
      password: crypto.randomBytes(12).toString("hex"), // random, for samples only
      role: "doctor",
      lastLogin: new Date(Date.now() - i * 9 * 60 * 60 * 1000),
      doctorProfile: {
        license,
        specialty,
        status,
        documents: {
          id: saveDoc("id", "National ID"),
          syndicate: saveDoc("syndicate", "Syndicate card"),
          degree: saveDoc("degree", "Degree"),
        },
      },
    });
    added++;
  }

  console.log(`Added ${added} sample doctors`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
