import jwt from "jsonwebtoken";
import { ENV } from "./env.js";
import User from "../models/User.js";

export const protectRoute = async (req, res, next) => {
  try {
    /* ✅ Get token from Authorization header: "Bearer <token>" */
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "❌ No token — Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    /* ✅ Verify JWT */
    const decoded = jwt.verify(token, ENV.JWT_SECRET);

    /* ✅ Attach user to request (exclude password) */
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "❌ User not found — Unauthorized" });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "❌ Invalid or expired token",
      error: error.message,
    });
  }
};
