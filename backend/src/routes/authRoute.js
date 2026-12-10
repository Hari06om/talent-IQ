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
import { validateBody } from "../middleware/validateRequest.js";

const router = express.Router();

const text = { required: true, type: "string" };
const newPassword = { ...text, minLength: 6 };
const emailOnly = validateBody({ email: text });

/* ✅ PUBLIC ROUTES (Protected by rate limiting against brute-force attacks) */
router.post("/auth/register", authLimiter, emailLimiter, validateBody({ name: text, email: { ...text, email: true }, password: newPassword }), register);
router.post("/auth/login", authLimiter, validateBody({ email: text, password: text }), login);
router.get("/auth/verify-email/:token", verifyEmail);
router.post("/auth/resend-verification", authLimiter, emailLimiter, emailOnly, resendVerificationEmail);
router.post("/auth/forgot-password", authLimiter, emailLimiter, emailOnly, forgotPassword);
router.post("/auth/reset-password/:token", authLimiter, validateBody({ password: newPassword }), resetPassword);

/* ✅ PROTECTED ROUTES - Requires Authentication */
router.get("/auth/me", protectRoute, getMe);
router.post("/auth/change-password", protectRoute, validateBody({ currentPassword: text, newPassword }), changePassword);

export default router;
