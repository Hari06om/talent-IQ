import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { ENV } from "../lib/env.js";

/* ✅ Generate JWT */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, ENV.JWT_SECRET, {
    expiresIn: "7d",
  });
};

/* ✅ Register */
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "❌ All fields are required" });
    }

    /* Check duplicate email */
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "❌ Email already registered" });
    }

    /* Create user — password is hashed in the model pre-save hook */
    const user = await User.create({ name, email, password });

    const token = generateToken(user._id);

    res.status(201).json({
      message: "✅ Registered Successfully",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Register Error",
      error: error.message,
    });
  }
};

/* ✅ Login */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "❌ Email and password required" });
    }

    /* Find user */
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "❌ Invalid email or password" });
    }

    /* Compare password */
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "❌ Invalid email or password" });
    }

    const token = generateToken(user._id);

    res.json({
      message: "✅ Login Successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Login Error",
      error: error.message,
    });
  }
};

/* ✅ Get Current Logged-in User */
export const getMe = async (req, res) => {
  try {
    /* req.user is set by protectRoute middleware */
    res.json({
      message: "✅ User Fetched",
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: "❌ Get Me Error",
      error: error.message,
    });
  }
};
