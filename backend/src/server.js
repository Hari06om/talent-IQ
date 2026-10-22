import app from "./app.js";
import { ENV, validateEnv } from "./config/env.js";
import { connectDB, disconnectDB } from "./config/database.js";
import { logger } from "./config/logger.js";

let server;

const startServer = async () => {
  try {
    // 1. Validate environment
    validateEnv();

    // 2. Connect to database
    await connectDB();

    // 3. Start listening
    server = app.listen(ENV.PORT, () => {
      logger.info(`🚀 Talent IQ Server running on http://localhost:${ENV.PORT}`);
      logger.info(`🔒 Environment: ${ENV.NODE_ENV}`);
      logger.info(`🌐 Client URL: ${ENV.CLIENT_URL}`);
    });

    // Configure connection keep-alive timeouts for high throughput
    server.keepAliveTimeout = 65000;
    server.headersTimeout = 66000;
  } catch (error) {
    logger.error("❌ Fatal Server Startup Error", error);
    process.exit(1);
  }
};

/* Graceful Shutdown Handler */
const gracefulShutdown = async (signal) => {
  logger.info(`Received ${signal}. Starting graceful shutdown...`);

  if (server) {
    server.close(async () => {
      logger.info("HTTP server closed. Ceased accepting new connections.");
      try {
        await disconnectDB();
        logger.info("Database connection closed cleanly.");
        process.exit(0);
      } catch (dbError) {
        logger.error("Error closing database connection", dbError);
        process.exit(1);
      }
    });

    // Force shutdown if cleanup takes too long
    setTimeout(() => {
      logger.error("Forced shutdown after 10s timeout.");
      process.exit(1);
    }, 10000).unref();
  } else {
    process.exit(0);
  }
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Promise Rejection", reason);
});

process.on("uncaughtException", (error) => {
  logger.error("Uncaught Exception", error);
  process.exit(1);
});

startServer();

export { server };