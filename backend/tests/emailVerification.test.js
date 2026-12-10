// End-to-end email verification flow. Needs a throwaway MongoDB:
//   TEST_DB_URL=mongodb://127.0.0.1:27017/talent-iq-test npm test
// Mail requests are intercepted, so no real email is sent.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

const TEST_DB_URL = process.env.TEST_DB_URL;

describe("Email verification flow", { skip: !TEST_DB_URL && "TEST_DB_URL not set" }, () => {
  const run = Date.now();
  const emails = [`alice-${run}@example.test`, `bob-${run}@example.test`, `carol-${run}@example.test`];
  const [alice, bob, carol] = emails;
  const password = "Passw0rd!";
  const inbox = [];
  let mailStatus = 200;
  const mailUrl = "https://mail.invalid/private-mail-path";
  const realFetch = globalThis.fetch;
  let server, baseUrl, User, db;
  let requests = 0;

  const listen = (s) => new Promise((resolve) => s.listen(0, "127.0.0.1", resolve));

  const api = async (method, path, body, token) => {
    const res = await fetch(`${baseUrl}/api/auth${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        // A different client address each time, so rate limits do not interfere
        "X-Forwarded-For": `10.0.0.${++requests}`,
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, body: await res.json() };
  };

  const lastTokenFor = (email, subject = /Verify/) => {
    const mail = inbox.findLast((m) => m.to_email === email && subject.test(m.subject));
    return mail.html_content.match(/token=([a-f0-9]{64})/)[1];
  };

  before(async () => {
    globalThis.fetch = async (url, options) => {
      if (url !== mailUrl) return realFetch(url, options);
      if (mailStatus === 200) inbox.push(JSON.parse(options.body));
      return new Response("{}", { status: mailStatus });
    };

    // Set before importing the app; values from .env do not override these
    Object.assign(process.env, {
      NODE_ENV: "test",
      DB_URL: TEST_DB_URL,
      JWT_SECRET: "test-only-secret",
      CLIENT_URL: "http://client.test",
      VERNATA_LABS_MAIL_API_URL: mailUrl,
      TRUST_PROXY: "1",
    });

    const { default: app } = await import("../src/app.js");
    db = await import("../src/config/database.js");
    ({ default: User } = await import("../src/models/User.js"));
    await db.connectDB();

    server = http.createServer(app);
    await listen(server);
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await User?.deleteMany({ email: { $in: emails } });
    await db?.disconnectDB();
    server?.close();
    globalThis.fetch = realFetch;
  });

  it("sends a verification link on registration, without leaking secrets", async () => {
    const res = await api("POST", "/register", { name: "<b>Alice</b>", email: alice, password });
    assert.equal(res.status, 201);
    assert.equal(res.body.emailSent, true);

    const token = lastTokenFor(alice);
    const mail = inbox.at(-1);
    assert.ok(mail.html_content.includes(`http://client.test/verify-email?token=${token}`));
    assert.ok(mail.html_content.includes("&lt;b&gt;Alice&lt;/b&gt;"), "name is escaped");
    assert.ok(!JSON.stringify(res.body).includes(token), "token not in response");
    assert.ok(!JSON.stringify(res.body).includes("private-mail-path"), "endpoint not in response");
  });

  it("blocks login until the email is verified", async () => {
    const res = await api("POST", "/login", { email: alice, password });
    assert.equal(res.status, 403);
    assert.equal(res.body.requiresVerification, true);
  });

  it("rejects an invalid token", async () => {
    const res = await api("GET", `/verify-email/${"0".repeat(64)}`);
    assert.equal(res.status, 400);
    assert.match(res.body.message, /Invalid verification link/);
  });

  it("verifies with a good link, then allows login", async () => {
    const verified = await api("GET", `/verify-email/${lastTokenFor(alice)}`);
    assert.equal(verified.status, 200);
    assert.equal(verified.body.user.isEmailVerified, true);

    const me = await api("GET", "/me", undefined, verified.body.token);
    assert.equal(me.status, 200);

    const login = await api("POST", "/login", { email: alice, password });
    assert.equal(login.status, 200);
  });

  it("reports an already-verified account and issues no new login token", async () => {
    const again = await api("GET", `/verify-email/${lastTokenFor(alice)}`);
    assert.equal(again.status, 400);
    assert.match(again.body.message, /already verified/);
    assert.equal(again.body.token, undefined);

    const resend = await api("POST", "/resend-verification", { email: alice });
    assert.equal(resend.status, 400);
    assert.match(resend.body.message, /already verified/);
  });

  it("rejects an expired link, and resend issues a working one", async () => {
    await api("POST", "/register", { name: "Bob", email: bob, password });
    const oldToken = lastTokenFor(bob);
    await User.updateOne({ email: bob }, { emailVerificationExpires: new Date(Date.now() - 1000) });

    const expired = await api("GET", `/verify-email/${oldToken}`);
    assert.equal(expired.status, 400);
    assert.match(expired.body.message, /expired/);

    const resend = await api("POST", "/resend-verification", { email: bob });
    assert.equal(resend.status, 200);
    assert.equal((await api("GET", `/verify-email/${oldToken}`)).status, 400);
    assert.equal((await api("GET", `/verify-email/${lastTokenFor(bob)}`)).status, 200);
  });

  it("tells the user when the mail service fails", async () => {
    mailStatus = 500;
    const register = await api("POST", "/register", { name: "Carol", email: carol, password });
    assert.equal(register.status, 201);
    assert.equal(register.body.emailSent, false);
    assert.match(register.body.message, /could not send/);

    const resend = await api("POST", "/resend-verification", { email: carol });
    assert.equal(resend.status, 502);
    assert.ok(!JSON.stringify(resend.body).includes("private-mail-path"));
    mailStatus = 200;
  });

  it("sends password reset email through the same service", async () => {
    const res = await api("POST", "/forgot-password", { email: alice });
    assert.equal(res.status, 200);
    const reset = await api("POST", `/reset-password/${lastTokenFor(alice, /Password Reset/)}`, {
      password: "N3w-Passw0rd!",
    });
    assert.equal(reset.status, 200);
  });
});
