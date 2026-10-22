import { asyncHandler } from "../../utils/asyncHandler.js";
import { getDashboardStats } from "./dashboard.service.js";

export const getDashboardData = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const stats = await getDashboardStats(userId);
  res.status(200).json(stats);
});
