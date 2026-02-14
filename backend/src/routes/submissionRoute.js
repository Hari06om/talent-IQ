import express from "express";
import { saveSubmission, getMySubmissions } from "../controllers/submissionController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ✅ Protected Routes — must be logged in */
router.post("/submission", protectRoute, saveSubmission);
router.get("/submissions", protectRoute, getMySubmissions);

export default router;
