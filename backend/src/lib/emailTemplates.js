import { ENV } from "../config/env.js";

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const renderEmail = ({ preheader, title, name, message, buttonLabel, buttonUrl }) => `
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>${escapeHtml(title)}</title>
    </head>
    <body style="margin:0;padding:0;background:#f3f4f6;color:#1f2937;font-family:Arial,Helvetica,sans-serif;line-height:1.6;">
      <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:24px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
              <tr>
                <td style="background:#4f46e5;padding:28px 32px;color:#ffffff;">
                  <div style="font-size:13px;font-weight:bold;letter-spacing:1px;">${escapeHtml(ENV.APP_NAME)}</div>
                  <h1 style="margin:12px 0 0;font-size:24px;line-height:1.3;">${escapeHtml(title)}</h1>
                </td>
              </tr>
              <tr>
                <td style="padding:32px;">
                  <p style="margin:0 0 16px;">Hi ${escapeHtml(name)},</p>
                  ${message}
                  <p style="margin:28px 0;text-align:center;">
                    <a href="${escapeHtml(buttonUrl)}" style="display:inline-block;padding:13px 22px;background:#4f46e5;border-radius:6px;color:#ffffff;font-weight:bold;text-decoration:none;">${escapeHtml(buttonLabel)}</a>
                  </p>
                  <p style="margin:0;color:#6b7280;font-size:13px;">If the button doesn’t work, copy and paste this link into your browser:<br><a href="${escapeHtml(buttonUrl)}" style="color:#4f46e5;word-break:break-all;">${escapeHtml(buttonUrl)}</a></p>
                </td>
              </tr>
              <tr>
                <td style="padding:18px 32px;background:#f9fafb;color:#6b7280;text-align:center;font-size:12px;">
                  © ${new Date().getFullYear()} ${escapeHtml(ENV.APP_NAME)}. All rights reserved.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`;

export const createVerificationEmail = (name, verificationUrl) => ({
  subject: `Verify your ${ENV.APP_NAME} email address`,
  html_content: renderEmail({
    preheader: `Verify your email address to activate your ${ENV.APP_NAME} account.`,
    title: `Verify your ${ENV.APP_NAME} email address`,
    name,
    message:
      `<p>Thanks for creating a ${escapeHtml(ENV.APP_NAME)} account. Verify your email address to activate your account. This link expires in 24 hours.</p>`,
    buttonLabel: "Verify email address",
    buttonUrl: verificationUrl,
  }),
});

export const createPasswordResetEmail = (name, resetUrl) => ({
  subject: `Reset your ${ENV.APP_NAME} password`,
  html_content: renderEmail({
    preheader: `Use the secure link to reset your ${ENV.APP_NAME} password.`,
    title: `${ENV.APP_NAME} password reset request`,
    name,
    message:
      `<p>We received a request to reset the password for your ${escapeHtml(ENV.APP_NAME)} account. If you did not make this request, you can ignore this email. This link expires in 1 hour.</p>`,
    buttonLabel: "Reset password",
    buttonUrl: resetUrl,
  }),
});

export const createWelcomeEmail = (name, dashboardUrl) => ({
  subject: `Welcome to ${ENV.APP_NAME}`,
  html_content: renderEmail({
    preheader: `Your ${ENV.APP_NAME} account is verified and ready to use.`,
    title: `Welcome to ${ENV.APP_NAME}`,
    name,
    message:
      `<p>Your email has been verified. You're ready to practice technical interview problems and join collaborative coding rooms.</p>`,
    buttonLabel: "Go to dashboard",
    buttonUrl: dashboardUrl,
  }),
});
