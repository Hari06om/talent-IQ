import Submission from "../models/Submission.js";

// backend/src/controllers/dashboardController.js
export const getDashboardData = async (req, res) => {
  try {
    const userId = req.user._id; // From JWT middleware
    
    // Get user's submissions
    const submissions = await Submission.find({ userId });
    
    // Calculate stats
    const stats = {
      totalSubmissions: submissions.length,
      easySolved: calculateEasy(submissions),
      mediumSolved: calculateMedium(submissions),
      hardSolved: calculateHard(submissions),
      currentStreak: calculateCurrentStreak(submissions),
      bestStreak: calculateBestStreak(submissions),
      recentSubmissions: submissions.slice(-10).reverse()
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: "Error fetching dashboard" });
  }
};