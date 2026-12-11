import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Prefer the environment file for the current working directory.
const envPaths = [
  path.resolve(process.cwd(), ".env"),
  path.resolve(__dirname, "../../.env"),
  path.resolve(__dirname, "../../../.env"),
];

for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, quiet: true });
    break;
  }
}

const parseInteger = (value) => {
  if (!value || !/^-?\d+$/.test(value)) return Number.NaN;
  return Number(value);
};

export const ENV = {
  PORT: parseInt(process.env.PORT, 10) || 3000,
  DB_URL: process.env.DB_URL || "",
  NODE_ENV: process.env.NODE_ENV || "development",
  TRUST_PROXY: /^\d+$/.test(process.env.TRUST_PROXY || "")
    ? Number(process.env.TRUST_PROXY)
    : process.env.NODE_ENV === "production"
      ? 1
      : 0,
  CLIENT_URL:
    process.env.CLIENT_URL ||
    process.env.APP_URL ||
    process.env.SITE_URL ||
    "",
  JWT_SECRET: process.env.JWT_SECRET || "",

  // Stream Video & Chat configuration (Optional for local coding tests)
  STREAM_API_KEY: process.env.STREAM_API_KEY || "",
  STREAM_API_SECRET: process.env.STREAM_API_SECRET || "",

  // Vernata Labs email delivery
  VERNATA_LABS_MAIL_API_URL:
    process.env.VERNATA_LABS_MAIL_API_URL?.trim() || "",
  EMAIL_REQUEST_TIMEOUT_MS: parseInteger(process.env.EMAIL_REQUEST_TIMEOUT_MS),
  EMAIL_MAX_ATTEMPTS: parseInteger(process.env.EMAIL_MAX_ATTEMPTS),
  EMAIL_RETRY_DELAY_MS: parseInteger(process.env.EMAIL_RETRY_DELAY_MS),
  EMAIL_TEST_TO_EMAIL: process.env.EMAIL_TEST_TO_EMAIL?.trim() || "",
  EMAIL_TEST_TO_NAME: process.env.EMAIL_TEST_TO_NAME?.trim() || "",
  EMAIL_TEST_SUBJECT: process.env.EMAIL_TEST_SUBJECT || "",
  EMAIL_TEST_HTML_CONTENT: process.env.EMAIL_TEST_HTML_CONTENT || "",

  // Code Execution Engine
  PISTON_URL: process.env.PISTON_URL || "",
  EXECUTION_TIMEOUT_MS: parseInt(process.env.EXECUTION_TIMEOUT_MS, 10) || 20000,
  MAX_CODE_LENGTH: parseInt(process.env.MAX_CODE_LENGTH, 10) || 50000,
  
  // App Branding & Defaults
  APP_NAME: (process.env.APP_NAME || "").trim(),
  APP_VERSION: process.env.APP_VERSION || "1.0.0",
};

export const validateEmailConfig = () => {
  const invalid = [];
  let mailApiUrl;
  let clientUrl;

  try {
    mailApiUrl = new URL(ENV.VERNATA_LABS_MAIL_API_URL);
  } catch {
    invalid.push("VERNATA_LABS_MAIL_API_URL");
  }

  if (
    mailApiUrl &&
    (mailApiUrl.protocol !== "https:" ||
      mailApiUrl.username ||
      mailApiUrl.password)
  ) {
    invalid.push("VERNATA_LABS_MAIL_API_URL");
  }

  try {
    clientUrl = new URL(ENV.CLIENT_URL);
  } catch {
    invalid.push("CLIENT_URL");
  }

  if (
    clientUrl &&
    (clientUrl.username ||
      clientUrl.password ||
      (ENV.NODE_ENV === "production" && clientUrl.protocol !== "https:") ||
      !["http:", "https:"].includes(clientUrl.protocol))
  ) {
    invalid.push("CLIENT_URL");
  }

  if (!ENV.APP_NAME) invalid.push("APP_NAME");
  if (
    !Number.isInteger(ENV.EMAIL_REQUEST_TIMEOUT_MS) ||
    ENV.EMAIL_REQUEST_TIMEOUT_MS < 1000 ||
    ENV.EMAIL_REQUEST_TIMEOUT_MS > 60000
  ) {
    invalid.push("EMAIL_REQUEST_TIMEOUT_MS");
  }
  if (
    !Number.isInteger(ENV.EMAIL_MAX_ATTEMPTS) ||
    ENV.EMAIL_MAX_ATTEMPTS < 1 ||
    ENV.EMAIL_MAX_ATTEMPTS > 5
  ) {
    invalid.push("EMAIL_MAX_ATTEMPTS");
  }
  if (
    !Number.isInteger(ENV.EMAIL_RETRY_DELAY_MS) ||
    ENV.EMAIL_RETRY_DELAY_MS < 0 ||
    ENV.EMAIL_RETRY_DELAY_MS > 5000
  ) {
    invalid.push("EMAIL_RETRY_DELAY_MS");
  }

  if (invalid.length) {
    throw new Error(`Invalid email configuration: ${[...new Set(invalid)].join(", ")}`);
  }
};

export const validateEnv = () => {
  const missing = [];
  if (!ENV.DB_URL) missing.push("DB_URL");
  if (!ENV.JWT_SECRET) missing.push("JWT_SECRET");

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }

  if (ENV.JWT_SECRET.length < 32) {
    console.warn(
      "[WARN] JWT_SECRET is shorter than 32 characters. Generate a strong one with: " +
        "node -e \"console.log(require('crypto').randomBytes(48).toString('hex'))\""
    );
  }

  validateEmailConfig();
};
