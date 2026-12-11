import express from "express";
import {
  register,
  login,
  getMe,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  resetPassword,
  changePassword,
} from "../controllers/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { authLimiter, emailLimiter } from "../middleware/rateLimitMiddleware.js";

const router = express.Router();

/* ✅ PUBLIC ROUTES (Protected by rate limiting against brute-force attacks) */
router.post("/auth/register", authLimiter, emailLimiter, register);
router.post("/auth/login", authLimiter, login);
router.get("/auth/verify-email/:token", authLimiter, verifyEmail);
router.post("/auth/resend-verification", authLimiter, emailLimiter, resendVerificationEmail);
router.post("/auth/forgot-password", authLimiter, emailLimiter, forgotPassword);
router.post("/auth/reset-password/:token", authLimiter, resetPassword);

/* ✅ PROTECTED ROUTES - Requires Authentication */
router.get("/auth/me", protectRoute, getMe);
router.post("/auth/change-password", protectRoute, changePassword);

export default router;
