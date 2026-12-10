import Submission from "../../models/Submission.js";
import { PROBLEMS } from "../../data/problemsData.js";
import { SUPPORTED_LANGUAGES } from "../../integrations/execution/execution.service.js";
import { ApiError } from "../../utils/ApiError.js";
import { invalidateDashboardCache } from "../dashboard/dashboard.service.js";

export const createSubmission = async ({
  userId,
  problemId,
  language,
  status = "Accepted",
  executionTime = null,
  memory = null,
}) => {
  if (!problemId || !language) {
    throw new ApiError(400, "❌ problemId and language are required");
  }

  if (!Object.hasOwn(PROBLEMS, problemId)) {
    throw new ApiError(400, "❌ Unknown problem");
  }
  if (!Object.hasOwn(SUPPORTED_LANGUAGES, language)) {
    throw new ApiError(400, "❌ Unsupported language");
  }
  const problem = PROBLEMS[problemId];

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
  if (problemId) query.problemId = problemId;
  if (status) query.status = status;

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
