import { logger } from "../config/logger.js";
import { ApiError } from "../utils/ApiError.js";

export const errorHandler = (err, req, res, next) => {
  let error = err;

  // Handle Mongoose Bad ObjectId (CastError)
  if (err.name === "CastError") {
    error = new ApiError(400, "Invalid resource ID");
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

  // Malformed JSON bodies and oversized payloads are client errors
  if (err.type === "entity.parse.failed") error = new ApiError(400, "Invalid JSON body");
  if (err.type === "entity.too.large") error = new ApiError(413, "Request body too large");

  const statusCode = error.statusCode || 500;
  // Never send internal error details to the client; they go to the server log only.
  const message =
    statusCode >= 500 ? "Internal Server Error" : error.message || "Request failed";

  if (statusCode >= 500) {
    logger.error(`[${req.method} ${req.originalUrl}] Server Error`, error);
  } else {
    logger.debug(`[${req.method} ${req.originalUrl}] Client Error (${statusCode})`, { message });
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
