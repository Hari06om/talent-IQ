import express from "express";
import { runUserCode } from "../integrations/execution/execution.service.js";
import { executionLimiter } from "../middleware/rateLimitMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/execute",
  protectRoute,
  executionLimiter,
  asyncHandler(async (req, res) => {
    const { language, code, stdin } = req.body || {};
    if (stdin !== undefined && (typeof stdin !== "string" || stdin.length > 10000)) {
      return res.status(400).json({ success: false, message: "stdin must be a string up to 10000 characters" });
    }
    const result = await runUserCode(language, code, stdin);
    res.status(200).json(result);
  })
);

export default router;