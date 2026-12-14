import express from "express";
const router = express.Router();
import { logger } from "../middleware/logger.js";
import { requestCounter } from "../middleware/requestCounter.js";
import { requestTime } from "../middleware/requestTime.js";
import { responseTime } from "../middleware/responseTime.js";
import { apiKey } from "../middleware/apiKey.js";
import { maintenance } from "../middleware/maintenance.js";
import { validatePatient } from "../middleware/validatePatient.js";
import { duplicatePatient } from "../middleware/duplicatePatient.js";
import { patientExists } from "../middleware/patientExists.js";

import {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
} from "../controllers/patientController.js";
router.get(
  "/",
  logger,
  requestCounter,
  requestTime,
  responseTime,
  apiKey,
  maintenance,
  getPatients,
);
router.get(
  "/:id",
  logger,
  requestCounter,
  apiKey,
  maintenance,
  patientExists,
  getPatientById,
);
router.post(
  "/",
  logger,
  requestCounter,
  requestTime,
  responseTime,
  apiKey,
  maintenance,
  validatePatient,
  duplicatePatient,
  createPatient,
);
router.put(
  "/",
  logger,
  requestCounter,
  apiKey,
  maintenance,
  patientExists,
  validatePatient,
  updatePatient,
);
router.delete(
  "/:id",
  logger,
  requestCounter,
  apiKey,
  maintenance,
  patientExists,
  deletePatient,
);
export default router;
