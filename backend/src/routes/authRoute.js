import express from "express";
import { register, login, getMe } from "../controllers/authController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ✅ Public Routes */
router.post("/auth/register", register);
router.post("/auth/login", login);

/* ✅ Protected Route */
router.get("/auth/me", protectRoute, getMe);

export default router;
