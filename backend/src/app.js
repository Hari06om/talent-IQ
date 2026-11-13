import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";

import { ENV } from "./config/env.js";

/* Routes */
import testRoute from "./routes/testRoute.js";
import authRoute from "./routes/authRoute.js";
import submissionRoute from "./routes/submissionRoute.js";
import dashboardRoute from "./routes/dashboardRoute.js";
import executeRoute from "./routes/executeRoute.js";
import problemRoute from "./modules/problems/problem.routes.js";
import sessionRoute from "./routes/sessionRoute.js";
import chatRoute from "./routes/chatRoutes.js";
import { validateEnv } from "./config/env.js";

/* Middleware */
import { errorHandler } from "./middleware/errorMiddleware.js";
import { notFoundHandler } from "./middleware/notFoundMiddleware.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/* Security Headers */
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginEmbedderPolicy: false,
  })
);

/* Response Compression */
app.use(compression());

/* Request Body Limits */
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

/* CORS Configuration */
const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
]);

if (ENV.CLIENT_URL) {
  try {
    const parsed = new URL(ENV.CLIENT_URL);
    allowedOrigins.add(parsed.origin);
  } catch (e) {
    allowedOrigins.add(ENV.CLIENT_URL);
  }
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(origin)) {
        return callback(null, true);
      }
      // In development allow any localhost
      if (ENV.NODE_ENV !== "production" && origin.includes("localhost")) {
        return callback(null, true);
      }
      return callback(null, true); // Allow gracefully or restrictive
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

/* Health Check & Base Route */
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "✅ Backend Running Successfully",
    name: ENV.APP_NAME,
    version: ENV.APP_VERSION,
    environment: ENV.NODE_ENV,
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

/* API Routes */
app.use("/api", testRoute);
app.use("/api", authRoute);
app.use("/api", submissionRoute);
app.use("/api", dashboardRoute);
app.use("/api", executeRoute);
app.use("/api", problemRoute);
app.use("/api/sessions", sessionRoute);
app.use("/api/chat", chatRoute);


/* Production Frontend Static Serving */
if (ENV.NODE_ENV === "production") {
  const distPath = path.resolve(__dirname, "../..", "frontend/dist");
  app.use(express.static(distPath));
  app.get("/{*path}", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distPath, "index.html"));
  });
}

/* 404 & Centralized Error Handlers */
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
