import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const protectRoute = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new ApiError(401, "❌ Unauthorized - No token provided");
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    throw new ApiError(401, "❌ Unauthorized - Invalid token format");
  }

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET, { algorithms: ["HS256"] });
    if (!decoded || !decoded.id) {
      throw new ApiError(401, "❌ Unauthorized - Invalid token payload");
    }

    // Use .lean() to prevent hydrating full Mongoose document for high-throughput auth checks
    const user = await User.findById(decoded.id).select("-password").lean();
    if (!user) {
      throw new ApiError(401, "❌ User not found");
    }

    // Tokens issued before the last password change are revoked
    if (user.passwordChangedAt && decoded.iat * 1000 < new Date(user.passwordChangedAt).getTime()) {
      throw new ApiError(401, "❌ Password was changed. Please log in again.");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === "TokenExpiredError") {
      throw new ApiError(401, "❌ Token expired. Please log in again.");
    }
    throw new ApiError(401, "❌ Invalid or expired token");
  }
});

export const authMiddleware = protectRoute;
