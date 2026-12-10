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

/* Needed for per-user rate limiting behind a reverse proxy */
if (ENV.TRUST_PROXY > 0) app.set("trust proxy", ENV.TRUST_PROXY);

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

/* CORS Configuration: the client URL, plus localhost outside production */
const allowedOrigins = new Set();
try {
  allowedOrigins.add(new URL(ENV.CLIENT_URL).origin);
} catch {
  allowedOrigins.add(ENV.CLIENT_URL);
}

const isLocalOrigin = (origin) => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);

app.use(
  cors({
    origin: (origin, callback) => {
      // Requests without an Origin header (curl, server-to-server) are unaffected by CORS
      const allowed =
        !origin ||
        allowedOrigins.has(origin) ||
        (ENV.NODE_ENV !== "production" && isLocalOrigin(origin));
      // `false` omits the CORS headers, so browsers block cross-origin reads
      callback(null, allowed);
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
