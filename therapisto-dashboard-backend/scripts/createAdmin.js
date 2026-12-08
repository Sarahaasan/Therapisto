// Creates (or resets) an admin account.
// Usage: npm run create-admin -- admin@therapisto.com "StrongPass123" "Admin Name"
require("dotenv").config();
const mongoose = require("mongoose");
const { User } = require("../src/models/User");

async function main() {
  const [email, password, name = "Admin"] = process.argv.slice(2);
  if (!email || !password || password.length < 8) {
    console.log('Usage: npm run create-admin -- <email> "<password 8+ chars>" "<name>"');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);

  let user = await User.findOne({ email: email.toLowerCase() });
  if (user) {
    user.role = "admin";
    user.password = password;
    user.name = name;
  } else {
    user = new User({ email, password, name, role: "admin" });
  }
  await user.save();

  console.log(`Admin ready: ${user.email}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
