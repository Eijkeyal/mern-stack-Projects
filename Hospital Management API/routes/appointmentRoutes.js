import express from "express";
const router = express.Router();

import { logger } from "../middleware/logger.js";
import { requestCounter } from "../middleware/requestCounter.js";
import { requestTime } from "../middleware/requestTime.js";
import { responseTime } from "../middleware/responseTime.js";
import { apiKey } from "../middleware/apiKey.js";
import { maintenance } from "../middleware/maintenance.js";
import { validateAppointment } from "../middleware/validateAppointment.js";
import { patientExists } from "../middleware/patientExists.js";
import { doctorExists } from "../middleware/doctorExists.js";
import { appointmentExists } from "../middleware/appointmentExists.js";
import {
  getAppointments,
  bookAppointment,
  cancelAppointment,
} from "../controllers/appointmentController.js";
router.get("/", logger, requestCounter, apiKey, maintenance, getAppointments);
router.post(
  "/",
  logger,
  requestCounter,
  requestTime,
  responseTime,
  apiKey,
  maintenance,
  patientExists,
  doctorExists,
  validateAppointment,
  bookAppointment,
);
router.delete(
  "/",
  logger,
  requestCounter,
  apiKey,
  maintenance,
  appointmentExists,
  cancelAppointment,
);
export default router;
