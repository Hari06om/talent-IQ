import { asyncHandler } from "../../utils/asyncHandler.js";
import {
  registerUser,
  verifyUserEmail,
  resendVerification,
  loginUser,
  requestPasswordReset,
  resetUserPassword,
  changeUserPassword,
  sanitizeUser,
} from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
  const result = await registerUser(req.body);
  res.status(201).json({
    message: result.emailSent
      ? "✅ Registration successful! Please check your email to verify your account."
      : "Account created, but we could not send the verification email. Please use Resend.",
    ...result,
  });
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const result = await verifyUserEmail(req.params.token);
  res.status(200).json({
    message: "✅ Email verified successfully!",
    ...result,
  });
});

export const resendVerificationEmail = asyncHandler(async (req, res) => {
  await resendVerification(req.body.email);
  res.status(200).json({
    message: "✅ Verification email sent! Please check your inbox.",
  });
});

export const login = asyncHandler(async (req, res) => {
  try {
    const result = await loginUser(req.body);
    res.status(200).json({
      message: "✅ Login successful",
      ...result,
    });
  } catch (error) {
    if (error.requiresVerification) {
      return res.status(403).json({
        message: error.message,
        requiresVerification: true,
        email: error.email,
      });
    }
    throw error;
  }
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    message: "✅ User fetched successfully",
    user: sanitizeUser(req.user),
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  await requestPasswordReset(req.body.email);
  res.status(200).json({
    message: "✅ If an account exists with this email, you will receive a password reset link.",
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const result = await resetUserPassword(req.params.token, req.body.password);
  res.status(200).json({
    message: "✅ Password reset successful! You can now login with your new password.",
    ...result,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { token } = await changeUserPassword(req.user._id, req.body.currentPassword, req.body.newPassword);
  res.status(200).json({
    message: "✅ Password changed successfully",
    token,
  });
});
