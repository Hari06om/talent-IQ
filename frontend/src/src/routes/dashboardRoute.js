import express from "express";
import { getDashboardData } from "../controllers/dashboardController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ✅ Protected Route — logged-in user's own dashboard */
router.get("/dashboard", protectRoute, getDashboardData);

export default router;
