const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const adminRoutes = require("./routes/adminRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ success: true, status: "ok" }));

app.use("/api/admin", adminRoutes);

app.use((req, res) =>
  res.status(404).json({ success: false, message: "المسار غير موجود" })
);
app.use(errorHandler);

module.exports = app;
