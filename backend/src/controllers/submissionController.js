import Submission from "../models/Submission.js";
// import { PROBLEMS } from "../data/problemsData.js";

/* ✅ Save a new submission */
export const saveSubmission = async (req, res) => {
  try {
    /* req.user._id comes from protectRoute middleware */
    const userId = req.user._id;
    const { problemId, language, status } = req.body;

    if (!problemId || !language) {
      return res.status(400).json({ message: "❌ problemId and language are required" });
    }

    /* Look up problem metadata */
    const problem = PROBLEMS[problemId];
    if (!problem) {
      return res.status(404).json({ message: "❌ Problem not found" });
    }

    const submission = await Submission.create({
      userId,
      problemId,
      title: problem.title,
      difficulty: problem.difficulty,
      language,
      status: status || "Accepted",
    });

    res.status(201).json({
      message: "✅ Submission Saved",
      submission,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Submission Save Error",
      error: error.message,
    });
  }
};

/* ✅ Get all submissions for the logged-in user */
export const getMySubmissions = async (req, res) => {
  try {
    const userId = req.user._id;

    const submissions = await Submission.find({ userId }).sort({ submittedAt: -1 });

    res.json({
      message: "✅ Submissions Fetched",
      total: submissions.length,
      submissions,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Submissions Fetch Error",
      error: error.message,
    });
  }
};
