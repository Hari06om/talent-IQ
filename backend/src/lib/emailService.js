import { createTransport } from "nodemailer";
import { ENV } from "../config/env.js";
import { logger } from "../config/logger.js";

/* ✅ Singleton email transporter with connection pooling */
let transporterInstance = null;

const getTransporter = () => {
  if (transporterInstance) return transporterInstance;

  const isConfigured = Boolean(ENV.EMAIL_USER && ENV.EMAIL_PASSWORD);
  if (!isConfigured) {
    logger.warn("⚠️ No SMTP email credentials configured.");
    return null;
  }

  try {
    if (ENV.NODE_ENV === "production") {
      transporterInstance = createTransport({
        host: ENV.EMAIL_HOST,
        port: ENV.EMAIL_PORT,
        secure: ENV.EMAIL_PORT === 465,
        pool: true,
        maxConnections: 5,
        maxMessages: 100,
        auth: {
          user: ENV.EMAIL_USER,
          pass: ENV.EMAIL_PASSWORD,
        },
      });
    } else {
      transporterInstance = createTransport({
        service: "gmail",
        pool: true,
        maxConnections: 3,
        auth: {
          user: ENV.EMAIL_USER,
          pass: ENV.EMAIL_PASSWORD,
        },
      });
    }
  } catch (error) {
    logger.error("Failed to initialize Nodemailer transporter", error);
  }

  return transporterInstance;
};

const MAIL_API_TIMEOUT_MS = 10000;

const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

/* ✅ Vernata Labs Mail API (request format from bacj.js) */
const sendViaMailApi = async ({ to, name, subject, html }) => {
  let response;
  try {
    response = await fetch(ENV.VERNATA_LABS_MAIL_AP, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to_email: to, to_name: name, subject, html_content: html }),
      signal: AbortSignal.timeout(MAIL_API_TIMEOUT_MS),
    });
  } catch (error) {
    // Do not pass the original error on: it can contain the endpoint URL
    throw new Error(`Mail API request failed (${error.name})`);
  }

  if (!response.ok) {
    throw new Error(`Mail API returned status ${response.status}`);
  }
};

/* ✅ Single delivery path: Mail API, else SMTP, else log */
const deliver = async ({ to, name, subject, html }, mockMessage) => {
  if (ENV.VERNATA_LABS_MAIL_AP) {
    await sendViaMailApi({ to, name, subject, html });
    return;
  }

  const transporter = getTransporter();
  if (!transporter) {
    // These messages contain account links, so they are never logged in production
    if (ENV.NODE_ENV === "production") throw new Error("No email service is configured");
    if (mockMessage) logger.info(mockMessage);
    return;
  }

  await transporter.sendMail({
    from: `"${ENV.APP_NAME}" <${ENV.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

/* ✅ Send Email Verification */
export const sendVerificationEmail = async (email, name, verificationToken) => {
  try {
    const verificationUrl = new URL(
      `/verify-email?token=${encodeURIComponent(verificationToken)}`,
      ENV.CLIENT_URL
    ).toString();

    const mailOptions = {
      to: email,
      name,
      subject: `Verify Your Email Address - ${ENV.APP_NAME}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to ${ENV.APP_NAME}! 🎉</h1>
            </div>
            <div class="content">
              <h2>Hi ${escapeHtml(name)}!</h2>
              <p>Thank you for registering. Please verify your email address to activate your account.</p>
              <div style="text-align: center;">
                <a href="${verificationUrl}" class="button">Verify Email Address</a>
              </div>
              <p>Or copy and paste this link in your browser:</p>
              <p style="word-break: break-all; color: #667eea;">${verificationUrl}</p>
              <p><strong>This link will expire in 24 hours.</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} ${ENV.APP_NAME}. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await deliver(mailOptions, `[MOCK EMAIL] Verification link for ${email}: ${verificationUrl}`);
    logger.info(`✅ Verification email sent to: ${email}`);
    return true;
  } catch (error) {
    logger.error("❌ Email sending error in sendVerificationEmail", error);
    return false;
  }
};

/* ✅ Send Password Reset Email */
export const sendPasswordResetEmail = async (email, name, resetToken) => {
  try {
    const resetUrl = `${ENV.CLIENT_URL}/reset-password?token=${resetToken}`;

    const mailOptions = {
      to: email,
      name,
      subject: `Password Reset Request - ${ENV.APP_NAME}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .button { display: inline-block; padding: 12px 30px; background: #f5576c; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Password Reset Request</h1>
            </div>
            <div class="content">
              <h2>Hi ${escapeHtml(name)}!</h2>
              <p>You recently requested to reset your password for your ${ENV.APP_NAME} account.</p>
              <div style="text-align: center;">
                <a href="${resetUrl}" class="button">Reset Password</a>
              </div>
              <p>Or copy and paste this link in your browser:</p>
              <p style="word-break: break-all; color: #f5576c;">${resetUrl}</p>
              <p><strong>This link will expire in 1 hour.</strong></p>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} ${ENV.APP_NAME}. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await deliver(mailOptions, `[MOCK EMAIL] Password reset link for ${email}: ${resetUrl}`);
    logger.info(`✅ Password reset email sent to: ${email}`);
    return true;
  } catch (error) {
    logger.error("❌ Email sending error in sendPasswordResetEmail", error);
    throw new Error("Failed to send reset email");
  }
};

/* ✅ Send Welcome Email */
export const sendWelcomeEmail = async (email, name) => {
  try {
    const mailOptions = {
      to: email,
      name,
      subject: `Welcome to ${ENV.APP_NAME}! 🚀`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Welcome aboard, ${escapeHtml(name)}!</h2>
          <p>Your email has been verified. You're ready to practice technical interview problems and join collaborative coding rooms.</p>
          <a href="${ENV.CLIENT_URL}/dashboard" style="display:inline-block;padding:10px 20px;background:#667eea;color:#fff;text-decoration:none;border-radius:4px;">Go to Dashboard</a>
        </div>
      `,
    };

    await deliver(mailOptions);
    logger.info(`✅ Welcome email sent to: ${email}`);
    return true;
  } catch (error) {
    logger.error("❌ Welcome email failed", error);
    return false;
  }
};
