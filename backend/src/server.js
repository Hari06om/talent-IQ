// import express from "express";
// import path from "path";

// /* ✅ ENV + DB */
// import { ENV } from "./lib/env.js";
// import { connectDB } from "./lib/db.js";

// /* ✅ Routes */
// import testRoute from "./routes/testRoute.js";
// import authRoute from "./routes/authRoute.js";
// import submissionRoute from "./routes/submissionRoute.js";
// import dashboardRoute from "./routes/dashboardRoute.js";
// import executeRoute from "./routes/executeRoute.js";
// import sessionRoute from "./routes/sessionRoute.js";
// import chatRoute from "./routes/chatRoutes.js";

// /* ✅ App Setup */
// const app = express();
// const __dirname = path.resolve();

// /* ✅ Middleware */
// app.use(express.json());


// /* ✅ CORS Configuration */
// app.use((req, res, next) => {
//   const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];
//   const origin = req.headers.origin;
//   if (allowedOrigins.includes(origin)) {
//     res.header("Access-Control-Allow-Origin", origin);
//   }
//   res.header("Access-Control-Allow-Credentials", "true");
//   res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");
//   res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   if (req.method === "OPTIONS") {
//     return res.status(200).end();
//   }
//   next();
// });

// /* ✅ API Routes */
// app.use("/api", testRoute);
// app.use("/api/auth", authRoute);
ƒ// app.use("/api", submissionRoute);
// app.use("/api", dashboardRoute);
// app.use("/api", executeRoute);
// app.use("/api/sessions", sessionRoute);
// app.use("/api/chat", chatRoute);

// /* ✅ Base Route */
// app.get("/", (req, res) => {
//   res.json({ message: "✅ Backend Running Successfully" });
// });

// /* ✅ Production Frontend Support */
// if (ENV.NODE_ENV === "production") {
//   app.use(express.static(path.join(__dirname, "../frontend/dist")));
//   app.get("*", (req, res) => {
//     res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
//   });
// }

// /* ✅ Start Server */
// const startServer = async () => {
//   try {
//     await connectDB();
//     app.listen(ENV.PORT, () => {
//       console.log(`🚀 Server running on http://localhost:${ENV.PORT}`);
//       console.log(`✅ CORS enabled for: http://localhost:5173`);
//     });
//   } catch (error) {
//     console.log("❌ Server Start Error:", error.message);
//   }
// };

// startServer();



import express from "express";
import path from "path";

/* ENV + DB */
import { ENV } from "./lib/env.js";
import { connectDB } from "./lib/db.js";

/* Routes */
import testRoute from "./routes/testRoute.js";
import authRoute from "./routes/authRoute.js";
import submissionRoute from "./routes/submissionRoute.js";
import dashboardRoute from "./routes/dashboardRoute.js";
import executeRoute from "./routes/executeRoute.js";
import sessionRoute from "./routes/sessionRoute.js";
import chatRoute from "./routes/chatRoutes.js";

/* App Setup */
const app = express();
const __dirname = path.resolve();

/* Middleware */
app.use(express.json());

/* CORS Configuration */
app.use((req, res, next) => {
  const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://talent-iq-pearl.vercel.app",
  ];

  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.header("Access-Control-Allow-Origin", origin);
  }

  res.header("Access-Control-Allow-Credentials", "true");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH, OPTIONS"
  );
  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  next();
});

/* API Routes */
app.use("/api", testRoute);
app.use("/api/auth", authRoute);
app.use("/api", submissionRoute);
app.use("/api", dashboardRoute);
app.use("/api", executeRoute);
app.use("/api/sessions", sessionRoute);
app.use("/api/chat", chatRoute);

/* Base Route */
app.get("/", (req, res) => {
  res.json({ message: "Backend Running Successfully" });
});

/* Production Frontend Support */
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // FIXED: replaced app.get("*") with app.use()
  app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}

/* 404 Fallback for non-production */
if (ENV.NODE_ENV !== "production") {
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      message: "Route not found",
    });
  });
}

/* Start Server */
const startServer = async () => {
  try {
    await connectDB();

    app.listen(ENV.PORT, () => {
      console.log(`Server running on port ${ENV.PORT}`);
      console.log("CORS enabled for Vercel frontend");
    });
  } catch (error) {
    console.log("Server Start Error:", error.message);
    process.exit(1);
  }
};

startServer();
