// import express from "express";
// import {
//   register,
//   login,
//   getMe,
//   verifyEmail,
//   resendVerificationEmail,
//   forgotPassword,
//   resetPassword,
//   changePassword,
// } from "../controllers/authController.js";
// import { protectRoute } from "../middleware/authMiddleware.js";

// const router = express.Router();

// /* ✅ PUBLIC ROUTES */
// router.post("/auth/register", register);
// router.post("/auth/login", login);
// router.get("/auth/verify-email/:token", verifyEmail);
// router.post("/auth/resend-verification", resendVerificationEmail);
// router.post("/auth/forgot-password", forgotPassword);
// router.post("/auth/reset-password/:token", resetPassword);

// /* ✅ PROTECTED ROUTES - Requires Authentication */
// router.get("/auth/me", protectRoute, getMe);
// router.post("/auth/change-password", protectRoute, changePassword);

// export default router;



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

const router = express.Router();

/* PUBLIC ROUTES */
router.post("/register", register);
router.post("/login", login);
router.get("/verify-email/:token", verifyEmail);
router.post("/resend-verification", resendVerificationEmail);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

/* PROTECTED ROUTES */
router.get("/me", protectRoute, getMe);
router.post("/change-password", protectRoute, changePassword);

export default router;