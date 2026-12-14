import express from "express";
const router = express.Router();

import { logger } from "../middleware/logger.js";
import { requestCounter } from "../middleware/requestCounter.js";
import { requestTime } from "../middleware/requestTime.js";
import { responseTime } from "../middleware/responseTime.js";
import { apiKey } from "../middleware/apiKey.js";
import { maintenance } from "../middleware/maintenance.js";
import { validateDoctor } from "../middleware/validateDoctor.js";
import { doctorExists } from "../middleware/doctorExists.js";

import { getDoctors, createDoctor } from "../controllers/doctorController.js";
router.get("/", logger, requestCounter, apiKey, maintenance, getDoctors);
router.post(
  "/",
  logger,
  requestCounter,
  requestTime,
  responseTime,
  apiKey,
  maintenance,
  validateDoctor,
  createDoctor,
);
export default router;
