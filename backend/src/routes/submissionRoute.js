import express from "express";
import Submission from "../models/Submission.js";
import { validateBody } from "../middleware/validateRequest.js";
import { saveSubmission, getMySubmissions } from "../controllers/submissionController.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

const validateSubmission = validateBody({
  problemId: { required: true, type: "string" },
  language: { required: true, type: "string" },
  status: { type: "string", enum: Submission.schema.path("status").enumValues },
  executionTime: { type: "number" },
  memory: { type: "number" },
});

/* ✅ Protected Routes — must be logged in */
router.post("/submission", protectRoute, validateSubmission, saveSubmission);
router.get("/submissions", protectRoute, getMySubmissions);

export default router;
