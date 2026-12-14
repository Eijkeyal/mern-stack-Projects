import express from "express";
const app = express();

// Middleware imports
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { toggleMaintenance } from "./middleware/maintenance.js";
import { getRequestCount } from "./middleware/requestCounter.js";

// Route imports
import patientRoutes from "./routes/patientRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import medicalRecordRoutes from "./routes/medicalRecordRoutes.js";
import { uptime } from "node:process";
import { timeStamp } from "node:console";
//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes
app.use("/patients", patientRoutes);
app.use("/doctors", doctorRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/records", medicalRecordRoutes);
app.post("/admin/maintenance", (req, res) => {
  const status = toggleMaintenance();
  res.json({
    message: `Maintenance mode ${status ? "enabled" : "disabled"}`,
    status: status,
  });
});
app.get("/admin/ststs", (req, res) => {
  res.json({
    requests: getRequestCount(),
    uptime: process.uptime(),
    timeStamp: new Date().toISOString(),
  });
});
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
   Hospital Management API
   Server running on http://localhost:${PORT}`);
});
