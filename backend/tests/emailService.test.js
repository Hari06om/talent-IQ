import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";

process.env.VERNATA_LABS_MAIL_API_URL =
  "https://api.vernatalabs.com/mail/talentiq";
process.env.CLIENT_URL = "http://localhost:5173";
process.env.APP_NAME = "TalentIQ";
process.env.EMAIL_REQUEST_TIMEOUT_MS = "10000";
process.env.EMAIL_MAX_ATTEMPTS = "3";
process.env.EMAIL_RETRY_DELAY_MS = "200";

const {
  sendEmail,
  sendPasswordResetEmail,
  sendVerificationEmail,
  sendWelcomeEmail,
  VERNATA_LABS_MAIL_API,
} = await import("../src/lib/emailService.js");
const { ENV, validateEmailConfig } = await import("../src/config/env.js");

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("Vernata Labs email service", () => {
  it("sends authentication emails through the API with escaped, branded templates", async () => {
    const requests = [];
    globalThis.fetch = async (url, options) => {
      requests.push({ url, options, payload: JSON.parse(options.body) });
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    };

    await sendVerificationEmail("alice@example.com", '<Alice "A">', "verify-token");
    await sendPasswordResetEmail("alice@example.com", "Alice", "reset-token");
    await sendWelcomeEmail("alice@example.com", "Alice");

    assert.equal(requests.length, 3);
    for (const { url, options, payload } of requests) {
      assert.equal(url, VERNATA_LABS_MAIL_API);
      assert.equal(options.method, "POST");
      assert.equal(options.headers["Content-Type"], "application/json");
      assert.equal(payload.to_email, "alice@example.com");
      assert.ok(payload.subject.length > 0);
      assert.match(payload.html_content, /<meta name="viewport"/);
      assert.match(payload.html_content, /TalentIQ/);
    }

    assert.deepEqual(requests.map(({ payload }) => payload.to_name), [
      '<Alice "A">',
      "Alice",
      "Alice",
    ]);
    assert.match(requests[0].payload.html_content, /&lt;Alice &quot;A&quot;&gt;/);
    assert.match(requests[0].payload.html_content, /token=verify-token/);
    assert.match(requests[1].payload.html_content, /token=reset-token/);
    assert.match(requests[2].payload.html_content, /Go to dashboard/);
  });

  it("retries temporary API failures and only reports success after a successful response", async () => {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts += 1;
      return attempts < 3
        ? new Response("", { status: 503 })
        : new Response(JSON.stringify({ success: true }), { status: 202 });
    };

    const result = await sendEmail({
      to_email: "alice@example.com",
      to_name: "Alice",
      subject: "Test email",
      html_content: "<p>Test</p>",
    });

    assert.deepEqual(result, { success: true, status: 202 });
    assert.equal(attempts, 3);
  });

  it("rejects unsuccessful and explicitly rejected API responses", async () => {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts += 1;
      return new Response(JSON.stringify({ success: false }), { status: 200 });
    };

    await assert.rejects(
      sendEmail({
        to_email: "alice@example.com",
        to_name: "Alice",
        subject: "Test email",
        html_content: "<p>Test</p>",
      }),
      (error) => {
        assert.equal(error.message, "Email delivery failed");
        assert.deepEqual(error.response, {
          success: false,
          error: { code: "api_rejected", status: 200 },
        });
        return true;
      }
    );
    assert.equal(attempts, 1);
  });

  it("rejects invalid email-service configuration without exposing values", () => {
    const configuredUrl = ENV.VERNATA_LABS_MAIL_API_URL;
    ENV.VERNATA_LABS_MAIL_API_URL = "http://invalid.example";

    assert.throws(validateEmailConfig, /VERNATA_LABS_MAIL_API_URL/);
    ENV.VERNATA_LABS_MAIL_API_URL = configuredUrl;
  });

  it("does not retry permanent HTTP errors", async () => {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts += 1;
      return new Response("", { status: 400 });
    };

    await assert.rejects(
      sendEmail({
        to_email: "alice@example.com",
        to_name: "Alice",
        subject: "Test email",
        html_content: "<p>Test</p>",
      }),
      /Email delivery failed/
    );
    assert.equal(attempts, 1);
  });

  it("retries timed-out requests and eventually reports delivery failure", async () => {
    let attempts = 0;
    globalThis.fetch = async () => {
      attempts += 1;
      throw new DOMException("Request timed out", "AbortError");
    };

    await assert.rejects(
      sendEmail({
        to_email: "alice@example.com",
        to_name: "Alice",
        subject: "Test email",
        html_content: "<p>Test</p>",
      }),
      /Email delivery failed/
    );
    assert.equal(attempts, 3);
  });

  it("does not send invalid recipient addresses", async () => {
    let called = false;
    globalThis.fetch = async () => {
      called = true;
      return new Response(null, { status: 200 });
    };

    await assert.rejects(
      sendEmail({
        to_email: "not-an-email",
        to_name: "Alice",
        subject: "Test email",
        html_content: "<p>Test</p>",
      }),
      /Invalid email payload/
    );
    assert.equal(called, false);
  });
});
