import { ApiError } from "../utils/ApiError.js";

/**
 * Validates request payload against schema rules.
 * Schema format:
 * {
 *   email: { required: true, type: 'string', email: true },
 *   password: { required: true, type: 'string', minLength: 6 },
 *   problemId: { required: true, type: 'string' }
 * }
 */
export const validateBody = (schema) => (req, res, next) => {
  const errors = [];
  const body = req.body || {};

  for (const [field, rules] of Object.entries(schema)) {
    const val = body[field];

    if (rules.required && (val === undefined || val === null || val === "")) {
      errors.push(`Field '${field}' is required`);
      continue;
    }

    if (val !== undefined && val !== null) {
      if (rules.type && typeof val !== rules.type) {
        errors.push(`Field '${field}' must be of type ${rules.type}`);
        continue;
      }

      if (rules.minLength && typeof val === "string" && val.length < rules.minLength) {
        errors.push(`Field '${field}' must be at least ${rules.minLength} characters`);
      }

      if (rules.maxLength && typeof val === "string" && val.length > rules.maxLength) {
        errors.push(`Field '${field}' must not exceed ${rules.maxLength} characters`);
      }

      if (rules.email && typeof val === "string") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) {
          errors.push(`Field '${field}' must be a valid email address`);
        }
      }

      if (rules.enum && !rules.enum.includes(val)) {
        errors.push(`Field '${field}' must be one of: ${rules.enum.join(", ")}`);
      }
    }
  }

  if (errors.length > 0) {
    return next(new ApiError(400, `Validation Error: ${errors.join("; ")}`));
  }

  next();
};
