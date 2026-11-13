import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../../models/User.js";
import { ENV } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { ApiError } from "../../utils/ApiError.js";
import {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
} from "../../lib/emailService.js";

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, ENV.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const sanitizeUser = (user) => {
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

export const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    throw new ApiError(400, "❌ All fields are required");
  }

  if (password.length < 6) {
    throw new ApiError(400, "❌ Password must be at least 6 characters");
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: normalizedEmail }).lean();
  if (existingUser) {
    throw new ApiError(409, "❌ Email already registered");
  }

  // Single-write pattern: generate verification token before initial save
  const user = new User({
    name: name.trim(),
    email: normalizedEmail,
    password,
  });

  const verificationToken = user.generateEmailVerificationToken();
  await user.save();

  await sendVerificationEmail(user.email, user.name, verificationToken);

  return {
    user: sanitizeUser(user),
    requiresVerification: true,
  };
};

export const verifyUserEmail = async (token) => {
  if (!token || typeof token !== "string") {
    throw new ApiError(400, "❌ Verification token is required and must be a valid string");
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    emailVerificationToken: hashedToken,
    emailVerificationExpires: { $gt: Date.now() },
  }).select("+emailVerificationToken +emailVerificationExpires");

  if (!user) {
    throw new ApiError(400, "❌ Invalid or expired verification token");
  }

  user.isEmailVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  await user.save();

  sendWelcomeEmail(user.email, user.name).catch((error) => {
    logger.warn("Welcome email delivery did not complete", { reason: error.message });
  });

  const authToken = generateToken(user._id);

  return {
    token: authToken,
    user: sanitizeUser(user),
  };
};

export const resendVerification = async (email) => {
  if (!email || typeof email !== "string") {
    throw new ApiError(400, "❌ Email is required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    throw new ApiError(404, "❌ User not found");
  }

  if (user.isEmailVerified) {
    throw new ApiError(400, "❌ Email is already verified");
  }

  const verificationToken = user.generateEmailVerificationToken();
  await user.save();

  await sendVerificationEmail(user.email, user.name, verificationToken);

  return { success: true };
};

export const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new ApiError(400, "❌ Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user) {
    throw new ApiError(401, "❌ Invalid email or password");
  }

  if (!user.isEmailVerified) {
    const error = new ApiError(403, "❌ Please verify your email before logging in");
    error.requiresVerification = true;
    error.email = user.email;
    throw error;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, "❌ Invalid email or password");
  }

  // Atomic update for lastLogin to avoid full document validation/save overhead
  await User.updateOne({ _id: user._id }, { $set: { lastLogin: new Date() } });

  const token = generateToken(user._id);

  return {
    token,
    user: sanitizeUser(user),
  };
};

export const requestPasswordReset = async (email) => {
  if (!email || typeof email !== "string") {
    throw new ApiError(400, "❌ Email is required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    // Return success to avoid email enumeration
    return { success: true };
  }

  const resetToken = user.generatePasswordResetToken();
  await user.save();

  try {
    await sendPasswordResetEmail(user.email, user.name, resetToken);
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();
    throw new ApiError(500, "Failed to send reset email");
  }

  return { success: true };
};

export const resetUserPassword = async (token, newPassword) => {
  if (!token || typeof token !== "string" || !newPassword) {
    throw new ApiError(400, "❌ Token and new password are required");
  }

  if (newPassword.length < 6) {
    throw new ApiError(400, "❌ Password must be at least 6 characters");
  }

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  }).select("+password +passwordResetToken +passwordResetExpires");

  if (!user) {
    throw new ApiError(400, "❌ Invalid or expired reset token");
  }

  user.password = newPassword;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  const authToken = generateToken(user._id);

  return {
    token: authToken,
    user: sanitizeUser(user),
  };
};

export const changeUserPassword = async (userId, currentPassword, newPassword) => {
  if (!currentPassword || !newPassword) {
    throw new ApiError(400, "❌ Current password and new password are required");
  }

  if (newPassword.length < 6) {
    throw new ApiError(400, "❌ New password must be at least 6 characters");
  }

  const user = await User.findById(userId).select("+password");
  if (!user) {
    throw new ApiError(404, "❌ User not found");
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(401, "❌ Current password is incorrect");
  }

  user.password = newPassword;
  await user.save();

  return { success: true };
};
