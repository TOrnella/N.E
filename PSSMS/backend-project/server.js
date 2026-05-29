require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth.routes");
const carRoutes = require("./routes/car.routes");
const slotRoutes = require("./routes/slot.routes");
const recordRoutes = require("./routes/record.routes");
const paymentRoutes = require("./routes/payment.routes");
const reportRoutes = require("./routes/report.routes");

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "pssms_secret",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 8 }, // 8h
  })
);

app.get("/", (_req, res) => res.json({ ok: true, app: "PSSMS API" }));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reports", reportRoutes);

// 404 + error handler
app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`PSSMS API running on http://localhost:${PORT}`));
});
