// Full test of the dashboard API using a temporary in-memory database.
// Nothing is saved; your real database is not touched.
// Usage: npm install --no-save mongodb-memory-server && npm run selftest
const { execFileSync } = require("child_process");
const path = require("path");

async function main() {
  // Uses TEST_MONGO_URI (e.g. a free Atlas cluster) if given,
  // otherwise starts a temporary in-memory MongoDB.
  let mongo = null;
  if (process.env.TEST_MONGO_URI) {
    const u = new URL(process.env.TEST_MONGO_URI.trim());
    u.pathname = "/therapisto_selftest"; // separate test database, deleted at the end
    process.env.MONGO_URI = u.toString();
  } else {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    mongo = await MongoMemoryServer.create();
    process.env.MONGO_URI = mongo.getUri("therapisto_test");
  }
  process.env.JWT_SECRET = require("crypto").randomBytes(48).toString("hex");
  process.env.CLIENT_URL = "http://localhost:5173";

  const run = (script, args = []) =>
    execFileSync(process.execPath, [path.join(__dirname, script), ...args], {
      env: process.env,
      stdio: "pipe",
    }).toString().trim();

  console.log(run("createAdmin.js", ["admin@test.com", "Pass12345", "Admin"]));
  console.log(run("seedDoctors.js"));

  const mongoose = require("mongoose");
  await mongoose.connect(process.env.MONGO_URI);
  const app = require("../src/app");
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}/api`;

  let passed = 0;
  let failed = 0;
  const check = (name, ok, extra = "") => {
    if (ok) passed++;
    else failed++;
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? "  -> " + extra : ""}`);
  };
  const call = async (method, url, { token, body } = {}) => {
    const res = await fetch(base + url, {
      method,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const type = res.headers.get("content-type") || "";
    const data = type.includes("json") ? await res.json() : await res.arrayBuffer();
    return { status: res.status, type, data };
  };

  try {
    let r = await call("GET", "/health");
    check("health check", r.status === 200 && r.data.status === "ok");

    r = await call("POST", "/admin/login", { body: { email: "admin@test.com", password: "wrong" } });
    check("wrong password is refused", r.status === 401, r.data.message);

    r = await call("POST", "/admin/login", { body: { email: "ahmed.mahmoud@example.com", password: "x" } });
    check("a doctor can't log in as admin", r.status === 401);

    r = await call("POST", "/admin/login", { body: { email: "ADMIN@test.com", password: "Pass12345" } });
    check("admin login works", r.status === 200 && !!r.data.token);
    const token = r.data.token;

    r = await call("GET", "/admin/doctors");
    check("no token is refused", r.status === 401);

    r = await call("GET", "/admin/doctors", { token: "fake.token.here" });
    check("fake token is refused", r.status === 401);

    r = await call("GET", "/admin/me", { token });
    check("me returns the admin", r.status === 200 && r.data.user.role === "admin");

    r = await call("GET", "/admin/doctors", { token });
    check("list shows 8 doctors", r.status === 200 && r.data.doctors.length === 8, `got ${r.data.doctors?.length}`);
    const doctors = r.data.doctors;
    const first = doctors[0];
    check(
      "doctor has the fields the frontend uses",
      ["id", "name", "email", "phone", "license", "specialty", "status", "lastLogin", "documents"].every((k) => k in first)
    );
    check("passwords are never sent", doctors.every((d) => !("password" in d)));

    r = await call("GET", "/admin/doctors?status=pending", { token });
    check("filter pending = 2", r.data.doctors.length === 2, `got ${r.data.doctors.length}`);

    r = await call("GET", "/admin/doctors?status=banana", { token });
    check("bad filter is refused", r.status === 400);

    const pending = doctors.find((d) => d.status === "pending");
    r = await call("GET", `/admin/doctors/${pending.id}`, { token });
    check("doctor details", r.status === 200 && r.data.doctor.id === pending.id);
    check("doctor has 3 documents", r.data.doctor.documents.length === 3);

    r = await call("GET", "/admin/doctors/123", { token });
    check("invalid id gives a clear error", r.status === 400, r.data.message);

    r = await call("GET", "/admin/doctors/665f1c2b9a1b2c3d4e5f6789", { token });
    check("unknown doctor gives 404", r.status === 404);

    r = await call("PATCH", `/admin/doctors/${pending.id}/status`, { token, body: { status: "approved" } });
    check("approve works", r.status === 200 && r.data.doctor.status === "approved");

    r = await call("PATCH", `/admin/doctors/${pending.id}/status`, { token, body: { status: "rejected" } });
    check("reject works", r.status === 200 && r.data.doctor.status === "rejected");

    r = await call("PATCH", `/admin/doctors/${pending.id}/status`, { token, body: { status: "hacked" } });
    check("bad status is refused", r.status === 400);

    r = await call("GET", `/admin/doctors/${pending.id}`, { token });
    check("status change is saved in the database", r.data.doctor.status === "rejected");

    const docUrl = r.data.doctor.documents[0].url.replace("/api", "");
    r = await call("GET", docUrl, { token });
    const head = Buffer.from(r.data).subarray(0, 5).toString();
    check("document opens as a PDF", r.status === 200 && r.type.includes("pdf") && head === "%PDF-", r.type);

    r = await call("GET", docUrl);
    check("document is private without a token", r.status === 401);

    r = await call("GET", `/admin/doctors/${pending.id}/documents/passport`, { token });
    check("unknown document type gives 404", r.status === 404);

    r = await call("GET", "/admin/stats", { token });
    check(
      "stats",
      r.status === 200 && r.data.stats.doctors.pending + r.data.stats.doctors.approved + r.data.stats.doctors.rejected === 8,
      JSON.stringify(r.data.stats)
    );

    r = await call("GET", "/nothing-here");
    check("unknown route gives 404", r.status === 404);
  } finally {
    server.close();
    // remove the sample documents the test created
    const { User } = require("../src/models/User");
    const { UPLOAD_DIR } = require("../src/config/paths");
    const fs = require("fs");
    const all = await User.find({ role: "doctor" });
    for (const d of all) {
      for (const f of Object.values(d.toObject().doctorProfile?.documents || {})) {
        if (f?.filename) fs.rmSync(path.join(UPLOAD_DIR, f.filename), { force: true });
      }
    }
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
    if (mongo) await mongo.stop();
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}

main().catch((err) => {
  console.error("TEST CRASHED:", err);
  process.exit(1);
});
