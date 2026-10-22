import express from "express";
import { listProblems, getProblem } from "./problem.controller.js";

const router = express.Router();

router.get("/problems", listProblems);
router.get("/problems/:id", getProblem);

export default router;
