import { ENV } from "./env.js";

const SENSITIVE_KEYS = new Set([
  "password",
  "token",
  "authorization",
  "jwt",
  "cookie",
  "emailverificationtoken",
  "passwordresettoken",
  "secret",
]);

export const sanitizeData = (data) => {
  if (!data || typeof data !== "object") return data;
  if (Array.isArray(data)) return data.map(sanitizeData);

  const sanitized = {};
  for (const [key, value] of Object.entries(data)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      sanitized[key] = "[REDACTED]";
    } else if (typeof value === "object" && value !== null) {
      sanitized[key] = sanitizeData(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
};

const formatTime = () => new Date().toISOString();

export const logger = {
  info: (msg, meta) => {
    if (meta) {
      console.log(`[${formatTime()}] [INFO] ${msg}`, JSON.stringify(sanitizeData(meta)));
    } else {
      console.log(`[${formatTime()}] [INFO] ${msg}`);
    }
  },
  warn: (msg, meta) => {
    if (meta) {
      console.warn(`[${formatTime()}] [WARN] ${msg}`, JSON.stringify(sanitizeData(meta)));
    } else {
      console.warn(`[${formatTime()}] [WARN] ${msg}`);
    }
  },
  error: (msg, error) => {
    if (error instanceof Error) {
      console.error(`[${formatTime()}] [ERROR] ${msg}:`, error.message, ENV.NODE_ENV !== "production" ? error.stack : "");
    } else if (error) {
      console.error(`[${formatTime()}] [ERROR] ${msg}:`, JSON.stringify(sanitizeData(error)));
    } else {
      console.error(`[${formatTime()}] [ERROR] ${msg}`);
    }
  },
  debug: (msg, meta) => {
    if (ENV.NODE_ENV !== "production") {
      if (meta) {
        console.debug(`[${formatTime()}] [DEBUG] ${msg}`, JSON.stringify(sanitizeData(meta)));
      } else {
        console.debug(`[${formatTime()}] [DEBUG] ${msg}`);
      }
    }
  },
};
