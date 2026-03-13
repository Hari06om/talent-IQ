import express from "express";
import path from "path";
import cors from "cors";

/* ✅ ENV + DB */
import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";

/* ✅ Routes */
import testRoute from "./routes/testRoute.js";
import authRoute from "./routes/authRoute.js";
import submissionRoute from "./routes/submissionRoute.js";
import dashboardRoute from "./routes/dashboardRoute.js";
import executeRoute from "./routes/executeRoute.js";

/* ✅ App Setup */
const app = express();
const __dirname = path.resolve();

/* ✅ Middleware */
app.use(express.json());

/* ✅ CORS Configuration */
app.use(
  cors({
    origin: ENV.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* ✅ API Routes */
app.use("/api", testRoute);
app.use("/api", authRoute);
app.use("/api", submissionRoute);
app.use("/api", dashboardRoute);
app.use("/api", executeRoute); // ✅ Yahan add kiya - app define hone ke baad

/* ✅ Base Route */
app.get("/", (req, res) => {
  res.json({ message: "✅ Backend Running Successfully" });
});

/* ✅ Production Frontend Support */
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

/* ✅ Start Server */
const startServer = async () => {
  try {
    await connectDB();
    app.listen(ENV.PORT, () => {
      console.log(`🚀 Server running on http://localhost:${ENV.PORT}`);
      console.log(`✅ CORS enabled for: ${ENV.CLIENT_URL || "http://localhost:5173"}`);
    });
  } catch (error) {
    console.log("❌ Server Start Error:", error.message);
  }
};

startServer();