import mongoose from "mongoose";
import { ENV } from "./env.js";
import { logger } from "./logger.js";

let isConnected = false;

export const connectDB = async () => {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!ENV.DB_URL) {
    throw new Error("DB_URL is not defined in environment variables");
  }

  const options = {
    maxPoolSize: 20,
    minPoolSize: 5,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    heartbeatFrequencyMS: 10000,
    autoIndex: ENV.NODE_ENV !== "production", // Build indexes automatically only in non-prod
  };

  try {
    const conn = await mongoose.connect(ENV.DB_URL, options);
    isConnected = true;
    logger.info(`✅ Connected to MongoDB: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    logger.error("❌ MongoDB connection error", error);
    throw error;
  }
};

mongoose.connection.on("error", (err) => {
  logger.error("MongoDB connection event error", err);
});

mongoose.connection.on("disconnected", () => {
  isConnected = false;
  logger.warn("⚠️ MongoDB disconnected. Attempting reconnection...");
});

mongoose.connection.on("reconnected", () => {
  isConnected = true;
  logger.info("✅ MongoDB reconnected successfully.");
});

export const disconnectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close(false);
    isConnected = false;
    logger.info("MongoDB connection closed cleanly.");
  }
};
