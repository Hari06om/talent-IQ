import { asyncHandler } from "../../utils/asyncHandler.js";
import { createSubmission, findUserSubmissions } from "./submission.service.js";

export const saveSubmission = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { problemId, language, status, executionTime, memory } = req.body;

  const submission = await createSubmission({
    userId,
    problemId,
    language,
    status,
    executionTime,
    memory,
  });

  res.status(201).json({
    message: "✅ Submission Saved",
    submission,
  });
});

export const getMySubmissions = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { page, limit, problemId, status } = req.query;

  const result = await findUserSubmissions({
    userId,
    page,
    limit,
    problemId,
    status,
  });

  res.status(200).json({
    message: "✅ Submissions Fetched",
    ...result,
  });
});
