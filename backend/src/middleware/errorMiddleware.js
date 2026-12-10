import { ENV } from "../config/env.js";
import { logger } from "../config/logger.js";
import { ApiError } from "../utils/ApiError.js";

export const errorHandler = (err, req, res, next) => {
  let error = err;

  // Handle Mongoose Bad ObjectId (CastError)
  if (err.name === "CastError") {
    error = new ApiError(400, `Invalid format for resource ID: ${err.value}`);
  }

  // Handle Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    error = new ApiError(409, `A record with this ${field} already exists`);
  }

  // Handle Mongoose Validation Error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    error = new ApiError(400, `Validation Error: ${messages.join(", ")}`);
  }

  // Handle JWT errors
  if (err.name === "JsonWebTokenError") {
    error = new ApiError(401, "❌ Invalid authentication token");
  }
  if (err.name === "TokenExpiredError") {
    error = new ApiError(401, "❌ Authentication token has expired");
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal Server Error";

  // Keep one-time account tokens out of the logs
  const url = req.originalUrl.replace(/(verify-email|reset-password)\/[^/?]+/, "$1/[REDACTED]");

  if (statusCode >= 500) {
    logger.error(`[${req.method} ${url}] Server Error`, error);
  } else {
    logger.debug(`[${req.method} ${url}] Client Error (${statusCode})`, { message });
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(ENV.NODE_ENV !== "production" && { stack: error.stack }),
  });
};
