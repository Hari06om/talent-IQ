import mongoose from "mongoose";
import Submission from "../../models/Submission.js";

// Process-local cache with TTL: key = userId, value = { data, expiresAt }
const dashboardCache = new Map();
const CACHE_TTL_MS = 30 * 1000; // 30 seconds

export const invalidateDashboardCache = (userId) => {
  if (userId) {
    dashboardCache.delete(userId.toString());
  }
};

/**
 * Calculates current streak and best streak based on unique UTC dates (YYYY-MM-DD).
 * @param {string[]} dates - Array of unique dates in YYYY-MM-DD format (sorted descending)
 * @returns {{ currentStreak: number, bestStreak: number }}
 */
export const calculateStreaks = (dates) => {
  if (!dates || dates.length === 0) {
    return { currentStreak: 0, bestStreak: 0 };
  }

  const dateSet = new Set(dates);

  // UTC Today & Yesterday
  const now = new Date();
  const formatUtcDate = (d) => d.toISOString().split("T")[0];

  const todayStr = formatUtcDate(now);
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const yesterdayStr = formatUtcDate(yesterday);

  // 1. Calculate Current Streak
  let currentStreak = 0;
  let cursorDate = null;

  if (dateSet.has(todayStr)) {
    cursorDate = new Date(now);
  } else if (dateSet.has(yesterdayStr)) {
    cursorDate = new Date(yesterday);
  }

  if (cursorDate) {
    while (true) {
      const formatted = formatUtcDate(cursorDate);
      if (dateSet.has(formatted)) {
        currentStreak++;
        cursorDate.setTime(cursorDate.getTime() - 24 * 60 * 60 * 1000);
      } else {
        break;
      }
    }
  }

  // 2. Calculate Best Streak
  // Sort ascending for chronological run calculation
  const sortedAsc = [...dateSet].sort();
  let bestStreak = 0;
  let currentRun = 0;
  let previousDate = null;

  for (const dateStr of sortedAsc) {
    const currentDate = new Date(dateStr + "T00:00:00.000Z");

    if (previousDate === null) {
      currentRun = 1;
    } else {
      const diffMs = currentDate.getTime() - previousDate.getTime();
      const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));

      if (diffDays === 1) {
        currentRun++;
      } else if (diffDays > 1) {
        currentRun = 1;
      }
    }

    if (currentRun > bestStreak) {
      bestStreak = currentRun;
    }
    previousDate = currentDate;
  }

  return { currentStreak, bestStreak };
};

/**
 * Fetches dashboard statistics for a given user using a single high-efficiency aggregation pipeline.
 * @param {string|mongoose.Types.ObjectId} userId
 * @returns {Promise<object>}
 */
export const getDashboardStats = async (userId) => {
  const userIdStr = userId.toString();
  const cached = dashboardCache.get(userIdStr);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const userObjectId = new mongoose.Types.ObjectId(userIdStr);

  const pipeline = [
    { $match: { userId: userObjectId } },
    {
      $facet: {
        totalCount: [{ $count: "count" }],
        solvedByDifficulty: [
          { $match: { status: { $regex: /^accepted$/i } } },
          {
            $group: {
              _id: {
                problemId: "$problemId",
                difficulty: { $toLower: "$difficulty" },
              },
            },
          },
          {
            $group: {
              _id: "$_id.difficulty",
              count: { $sum: 1 },
            },
          },
        ],
        uniqueSolvedTotal: [
          { $match: { status: { $regex: /^accepted$/i } } },
          { $group: { _id: "$problemId" } },
          { $count: "count" },
        ],
        recentSubmissions: [
          { $sort: { submittedAt: -1 } },
          { $limit: 10 },
          {
            $project: {
              _id: 1,
              problemId: 1,
              title: 1,
              difficulty: 1,
              language: 1,
              status: 1,
              submittedAt: 1,
            },
          },
        ],
        activeDates: [
          {
            $group: {
              _id: {
                $dateToString: {
                  format: "%Y-%m-%d",
                  date: "$submittedAt",
                  timezone: "UTC",
                },
              },
            },
          },
          { $sort: { _id: -1 } },
        ],
      },
    },
  ];

  const [result] = await Submission.aggregate(pipeline);

  const totalSubmissions = result?.totalCount?.[0]?.count || 0;
  const uniqueSolved = result?.uniqueSolvedTotal?.[0]?.count || 0;

  const difficultyMap = {};
  for (const item of result?.solvedByDifficulty || []) {
    difficultyMap[item._id] = item.count;
  }

  const easySolved = difficultyMap["easy"] || 0;
  const mediumSolved = difficultyMap["medium"] || 0;
  const hardSolved = difficultyMap["hard"] || 0;

  const activeDates = (result?.activeDates || []).map((d) => d._id);
  const { currentStreak, bestStreak } = calculateStreaks(activeDates);

  const recentSubmissions = result?.recentSubmissions || [];

  const stats = {
    totalSubmissions,
    uniqueSolved,
    easySolved,
    mediumSolved,
    hardSolved,
    currentStreak,
    bestStreak,
    recentSubmissions,
  };

  dashboardCache.set(userIdStr, {
    data: stats,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });

  return stats;
};
