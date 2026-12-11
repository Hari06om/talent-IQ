import Submission from "../../models/Submission.js";
import { PROBLEMS } from "../../data/problemsData.js";
import { ApiError } from "../../utils/ApiError.js";
const ALLOWED_LANGUAGES = ["javascript", "python", "java", "cpp", "c"];

import { invalidateDashboardCache } from "../dashboard/dashboard.service.js";

export const createSubmission = async ({
  userId,
  problemId,
  language,
  status = "Accepted",
  executionTime = null,
  memory = null,
}) => {
  if (typeof problemId !== "string" || !/^[a-z0-9-]{1,100}$/i.test(problemId)) {
    throw new ApiError(400, "❌ A valid problemId is required");
  }
  if (!ALLOWED_LANGUAGES.includes(language)) {
    throw new ApiError(400, "❌ Unsupported language");
  }
  if (status !== undefined && status !== null && typeof status !== "string") {
    throw new ApiError(400, "❌ Invalid status");
  }
  const toMetric = (value) => (Number.isFinite(value) && value >= 0 ? value : null);
  executionTime = toMetric(executionTime);
  memory = toMetric(memory);

  const problem = PROBLEMS[problemId] || {
    title: problemId.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    difficulty: "Medium",
  };

  const submission = await Submission.create({
    userId,
    problemId,
    title: problem.title,
    difficulty: problem.difficulty,
    language,
    status: status || "Accepted",
    executionTime,
    memory,
    submittedAt: new Date(),
  });

  // Invalidate any cached dashboard metrics for this user
  invalidateDashboardCache(userId);

  return submission;
};

export const findUserSubmissions = async ({
  userId,
  page = 1,
  limit = 20,
  problemId,
  status,
}) => {
  const parsedPage = Math.max(1, parseInt(page, 10) || 1);
  const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));
  const skip = (parsedPage - 1) * parsedLimit;

  const query = { userId };
  if (typeof problemId === "string" && problemId) query.problemId = problemId;
  if (typeof status === "string" && status) query.status = status;

  // Run count and paginated query in parallel using .lean()
  const [total, submissions] = await Promise.all([
    Submission.countDocuments(query),
    Submission.find(query)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parsedLimit)
      .select("problemId title difficulty language status executionTime memory submittedAt")
      .lean(),
  ]);

  return {
    total,
    page: parsedPage,
    limit: parsedLimit,
    totalPages: Math.ceil(total / parsedLimit),
    submissions,
  };
};
