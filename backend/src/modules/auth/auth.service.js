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
    algorithm: "HS256",
    expiresIn: "7d",
  });
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN = 8;
// bcrypt only uses the first 72 bytes of a password
const PASSWORD_MAX_BYTES = 72;

const normalizeEmail = (email) => {
  if (typeof email !== "string") return null;
  const value = email.toLowerCase().trim();
  return value.length <= 254 && EMAIL_PATTERN.test(value) ? value : null;
};

const assertValidNewPassword = (password, label = "Password") => {
  if (typeof password !== "string" || password.length < PASSWORD_MIN) {
    throw new ApiError(400, `❌ ${label} must be at least ${PASSWORD_MIN} characters`);
  }
  if (Buffer.byteLength(password, "utf8") > PASSWORD_MAX_BYTES) {
    throw new ApiError(400, `❌ ${label} must be at most ${PASSWORD_MAX_BYTES} bytes`);
  }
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

  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    throw new ApiError(400, "❌ Name must be 1-100 characters");
  }

  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    throw new ApiError(400, "❌ Please enter a valid email address");
  }

  assertValidNewPassword(password);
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
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    throw new ApiError(400, "❌ Email is required");
  }

  // Same response whether or not the account exists, so nobody can probe emails
  const user = await User.findOne({ email: normalizedEmail });
  if (!user || user.isEmailVerified) {
    return { success: true };
  }

  const verificationToken = user.generateEmailVerificationToken();
  await user.save();

  await sendVerificationEmail(user.email, user.name, verificationToken);

  return { success: true };
};

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail || typeof password !== "string" || !password) {
    throw new ApiError(400, "❌ Email and password are required");
  }

  const user = await User.findOne({ email: normalizedEmail }).select("+password");
  if (!user) {
    throw new ApiError(401, "❌ Invalid email or password");
  }

  // Check the password first, so "please verify" is only shown to the real owner
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, "❌ Invalid email or password");
  }

  if (!user.isEmailVerified) {
    const error = new ApiError(403, "❌ Please verify your email before logging in");
    error.requiresVerification = true;
    error.email = user.email;
    throw error;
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
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) {
    throw new ApiError(400, "❌ Email is required");
  }

  const user = await User.findOne({ email: normalizedEmail });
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

  assertValidNewPassword(newPassword);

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
  if (typeof currentPassword !== "string" || !currentPassword || !newPassword) {
    throw new ApiError(400, "❌ Current password and new password are required");
  }

  assertValidNewPassword(newPassword, "New password");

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
