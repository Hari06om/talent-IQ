import { ENV, validateEmailConfig } from "../config/env.js";
import { logger } from "../config/logger.js";
import {
  createPasswordResetEmail,
  createVerificationEmail,
  createWelcomeEmail,
} from "./emailTemplates.js";

export const VERNATA_LABS_MAIL_API = ENV.VERNATA_LABS_MAIL_API_URL;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const wait = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

const validatePayload = (payload) => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new TypeError("Invalid email payload");
  }

  const { to_email, to_name, subject, html_content } = payload;
  if (
    typeof to_email !== "string" ||
    !EMAIL_PATTERN.test(to_email) ||
    typeof to_name !== "string" ||
    typeof subject !== "string" ||
    !subject.trim() ||
    typeof html_content !== "string" ||
    !html_content.trim()
  ) {
    throw new TypeError("Invalid email payload");
  }
};

export class EmailDeliveryError extends Error {
  constructor(code, status) {
    super("Email delivery failed");
    this.name = "EmailDeliveryError";
    this.code = code;
    this.status = status;
    this.response = {
      success: false,
      error: {
        code,
        ...(status ? { status } : {}),
      },
    };
  }
}

export const sendEmail = async (payload) => {
  validateEmailConfig();
  validatePayload(payload);
  const { to_email, to_name, subject, html_content } = payload;

  for (let attempt = 1; attempt <= ENV.EMAIL_MAX_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(
      () => controller.abort(),
      ENV.EMAIL_REQUEST_TIMEOUT_MS
    );
    let status;
    let failureReason;
    let retryable = true;

    try {
      const response = await fetch(VERNATA_LABS_MAIL_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to_email, to_name, subject, html_content }),
        signal: controller.signal,
      });
      status = response.status;

      if (!response.ok) {
        failureReason = "http_error";
        retryable = response.status === 429 || response.status >= 500;
      } else {
        const result = await response.json().catch(() => null);
        if (result?.success === false || result?.ok === false) {
          failureReason = "api_rejected";
          retryable = false;
        } else {
          return { success: true, status };
        }
      }
    } catch (error) {
      failureReason = error.name === "AbortError" ? "timeout" : "network_error";
    } finally {
      clearTimeout(timeout);
    }

    if (retryable && attempt < ENV.EMAIL_MAX_ATTEMPTS) {
      logger.warn("Vernata Labs mail API request will be retried", {
        attempt,
        status,
        reason: failureReason,
      });
      await wait(ENV.EMAIL_RETRY_DELAY_MS * 2 ** (attempt - 1));
      continue;
    }

    logger.error("Vernata Labs mail API request failed", {
      attempts: attempt,
      status,
      reason: failureReason,
    });
    throw new EmailDeliveryError(failureReason, status);
  }

  throw new EmailDeliveryError("unknown_error");
};

const createClientUrl = (path, token) => {
  const url = new URL(path, ENV.CLIENT_URL);
  if (token) url.searchParams.set("token", token);
  return url.toString();
};

export const sendVerificationEmail = (email, name, verificationToken) =>
  sendEmail({
    to_email: email,
    to_name: name,
    ...createVerificationEmail(name, createClientUrl("/verify-email", verificationToken)),
  });

export const sendPasswordResetEmail = (email, name, resetToken) =>
  sendEmail({
    to_email: email,
    to_name: name,
    ...createPasswordResetEmail(name, createClientUrl("/reset-password", resetToken)),
  });

export const sendWelcomeEmail = (email, name) =>
  sendEmail({
    to_email: email,
    to_name: name,
    ...createWelcomeEmail(name, createClientUrl("/dashboard")),
  });
