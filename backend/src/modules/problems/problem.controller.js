import { asyncHandler } from "../../utils/asyncHandler.js";
import { getAllProblems, getProblemById } from "./problem.service.js";

export const listProblems = asyncHandler(async (req, res) => {
  const problems = getAllProblems();
  res.status(200).json({ problems });
});

export const getProblem = asyncHandler(async (req, res) => {
  const problem = getProblemById(req.params.id);
  res.status(200).json({ problem });
});
