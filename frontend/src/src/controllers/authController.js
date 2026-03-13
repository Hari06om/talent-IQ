import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import { ENV } from "../lib/env.js";
import {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
} from "../lib/emailService.js";

/* ✅ Generate JWT */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, ENV.JWT_SECRET, {
    expiresIn: "7d",
  });
};

/* ✅ Create safe user response object (no sensitive data) */
const createUserResponse = (user) => {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    profileImage: user.profileImage,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    createdAt: user.createdAt,
    lastLogin: user.lastLogin,
  };
};

/* ✅ REGISTER - with Email Verification */
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "❌ All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "❌ Password must be at least 6 characters" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "❌ Email already registered" });
    }

    const user = await User.create({ name, email, password });

    const verificationToken = user.generateEmailVerificationToken();
    await user.save();

    try {
      await sendVerificationEmail(email, name, verificationToken);
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
    }

    res.status(201).json({
      message: "✅ Registration successful! Please check your email to verify your account.",
      user: createUserResponse(user),
      requiresVerification: true,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      message: "❌ Registration failed",
      error: error.message,
    });
  }
};

/* ✅ VERIFY EMAIL */
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    if (!token) {
      return res.status(400).json({ message: "❌ Verification token is required" });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // ✅ select() se hidden fields include karo
    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: { $gt: Date.now() },
    }).select("+emailVerificationToken +emailVerificationExpires");

    if (!user) {
      return res.status(400).json({
        message: "❌ Invalid or expired verification token",
      });
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    try {
      await sendWelcomeEmail(user.email, user.name);
    } catch (emailError) {
      console.error("Welcome email failed:", emailError);
    }

    const authToken = generateToken(user._id);

    res.json({
      message: "✅ Email verified successfully!",
      token: authToken,
      user: createUserResponse(user),
    });
  } catch (error) {
    console.error("Verification error:", error);
    res.status(500).json({
      message: "❌ Email verification failed",
      error: error.message,
    });
  }
};

/* ✅ RESEND VERIFICATION EMAIL */
export const resendVerificationEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "❌ Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "❌ User not found" });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({ message: "❌ Email is already verified" });
    }

    const verificationToken = user.generateEmailVerificationToken();
    await user.save();

    await sendVerificationEmail(user.email, user.name, verificationToken);

    res.json({
      message: "✅ Verification email sent! Please check your inbox.",
    });
  } catch (error) {
    console.error("Resend verification error:", error);
    res.status(500).json({
      message: "❌ Failed to resend verification email",
      error: error.message,
    });
  }
};

/* ✅ LOGIN - with Email Verification Check */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "❌ Email and password are required" });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "❌ Invalid email or password" });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: "❌ Please verify your email before logging in",
        requiresVerification: true,
        email: user.email,
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "❌ Invalid email or password" });
    }

    user.lastLogin = new Date();
    await user.save();

    const token = generateToken(user._id);

    res.json({
      message: "✅ Login successful",
      token,
      user: createUserResponse(user),
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "❌ Login failed",
      error: error.message,
    });
  }
};

/* ✅ GET CURRENT USER */
export const getMe = async (req, res) => {
  try {
    res.json({
      message: "✅ User fetched successfully",
      user: createUserResponse(req.user),
    });
  } catch (error) {
    console.error("Get me error:", error);
    res.status(500).json({
      message: "❌ Failed to fetch user",
      error: error.message,
    });
  }
};

/* ✅ FORGOT PASSWORD */
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "❌ Email is required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.json({
        message: "✅ If an account exists with this email, you will receive a password reset link.",
      });
    }

    const resetToken = user.generatePasswordResetToken();
    await user.save();

    try {
      await sendPasswordResetEmail(user.email, user.name, resetToken);
    } catch (emailError) {
      console.error("Password reset email failed:", emailError);
      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      await user.save();
      throw new Error("Failed to send reset email");
    }

    res.json({
      message: "✅ Password reset link sent to your email",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({
      message: "❌ Failed to process password reset request",
      error: error.message,
    });
  }
};

/* ✅ RESET PASSWORD */
export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ message: "❌ Token and password are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "❌ Password must be at least 6 characters" });
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // ✅ select() se hidden fields include karo
    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    }).select("+password +passwordResetToken +passwordResetExpires");

    if (!user) {
      return res.status(400).json({
        message: "❌ Invalid or expired reset token",
      });
    }

    user.password = password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    const authToken = generateToken(user._id);

    res.json({
      message: "✅ Password reset successful! You can now login with your new password.",
      token: authToken,
      user: createUserResponse(user),
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({
      message: "❌ Password reset failed",
      error: error.message,
    });
  }
};

/* ✅ CHANGE PASSWORD */
export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "❌ Current password and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        message: "❌ New password must be at least 6 characters",
      });
    }

    const user = await User.findById(req.user._id).select("+password");

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: "❌ Current password is incorrect" });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      message: "✅ Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({
      message: "❌ Failed to change password",
      error: error.message,
    });
  }
};