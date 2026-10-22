import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Look for .env in current directory, backend root, and project root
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

export const ENV = {
  PORT: parseInt(process.env.PORT, 10) || 3000,
  DB_URL: process.env.DB_URL || "",
  NODE_ENV: process.env.NODE_ENV || "development",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  JWT_SECRET: process.env.JWT_SECRET || "default_jwt_secret_talent_iq_development_only",
  
  // Stream Video & Chat configuration (Optional for local coding tests)
  STREAM_API_KEY: process.env.STREAM_API_KEY || "",
  STREAM_API_SECRET: process.env.STREAM_API_SECRET || "",
  
  // Email Service Configuration
  EMAIL_HOST: process.env.EMAIL_HOST || "smtp.gmail.com",
  EMAIL_PORT: parseInt(process.env.EMAIL_PORT, 10) || 587,
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD || "",
  
  // Code Execution Engine
  PISTON_URL: process.env.PISTON_URL || "",
  EXECUTION_TIMEOUT_MS: parseInt(process.env.EXECUTION_TIMEOUT_MS, 10) || 8000,
  MAX_CODE_LENGTH: parseInt(process.env.MAX_CODE_LENGTH, 10) || 50000,
  
  // App Branding & Defaults
  APP_NAME: (process.env.APP_NAME || "TalentIQ").trim(),
  APP_VERSION: process.env.APP_VERSION || "1.0.0",
};

export const validateEnv = () => {
  const missing = [];
  if (!ENV.DB_URL) missing.push("DB_URL");
  if (!ENV.JWT_SECRET || ENV.JWT_SECRET === "default_jwt_secret_talent_iq_development_only") {
    if (ENV.NODE_ENV === "production") missing.push("JWT_SECRET");
  }

  if (missing.length > 0 && ENV.NODE_ENV === "production") {
    throw new Error(`❌ Missing required environment variables in production: ${missing.join(", ")}`);
  }
};
