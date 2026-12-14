import express from "express";
import authController from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

const { register, login, getMe } = authController;

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);

export default router;
