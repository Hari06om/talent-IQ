import express from "express";
import { runUserCode } from "../integrations/execution/execution.service.js";
import { executionLimiter } from "../middleware/rateLimitMiddleware.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import { validateBody } from "../middleware/validateRequest.js";

const router = express.Router();

router.post(
  "/execute",
  executionLimiter,
  protectRoute,
  validateBody({
    language: { required: true, type: "string" },
    code: { required: true, type: "string" },
    stdin: { type: "string" },
  }),
  asyncHandler(async (req, res) => {
    const { language, code, stdin } = req.body;
    const result = await runUserCode(language, code, stdin);
    res.status(200).json(result);
  })
);

export default router;