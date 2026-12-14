import express from "express";
const router = express.Router();

import { logger } from "../middleware/logger.js";
import { requestCounter } from "../middleware/requestCounter.js";
import { apiKey } from "../middleware/apiKey.js";
import { maintenance } from "../middleware/maintenance.js";
import { patientExists } from "../middleware/patientExists.js";

import {
  getRecords,
  getRecordByPatient,
  addRecord,
} from "../controllers/medicalRecordController.js";
import { requestTime } from "../middleware/requestTime.js";
import { responseTime } from "../middleware/responseTime.js";
router.get("/", logger, requestCounter, apiKey, maintenance, getRecords);
router.get(
  "/patient/:patientId",
  logger,
  requestCounter,
  apiKey,
  maintenance,
  patientExists,
  getRecordByPatient,
);
router.post(
  "/",
  logger,
  requestCounter,
  requestTime,
  responseTime,
  apiKey,
  maintenance,
  patientExists,
  addRecord,
);
export default router;
