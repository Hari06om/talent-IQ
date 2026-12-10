import express from "express";
import { validateBody } from "../middleware/validateRequest.js";
import { protectRoute } from "../middleware/authMiddleware.js";
import {
  createSession,
  endSession,
  getActiveSessions,
  getMyRecentSessions,
  getSessionById,
  joinSession,
} from "../controllers/sessionController.js";

const router = express.Router();

const validateSession = validateBody({
  problem: { required: true, type: "string", maxLength: 200 },
  difficulty: { required: true, type: "string", enum: ["easy", "medium", "hard"] },
});

router.post("/", protectRoute, validateSession, createSession);
router.get("/active", protectRoute, getActiveSessions);
router.get("/my-recent", protectRoute, getMyRecentSessions);

router.get("/:id", protectRoute, getSessionById);
router.post("/:id/join", protectRoute, joinSession);
router.post("/:id/end", protectRoute, endSession);

export default router;
