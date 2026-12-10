// Access-control and input checks. Database calls are stubbed.
import { describe, it, before, after, mock } from "node:test";
import assert from "node:assert/strict";
import app from "../src/app.js";
import User from "../src/models/User.js";
import Session from "../src/models/Session.js";
import { ENV, validateEnv } from "../src/config/env.js";
import { generateToken, loginUser, verifyUserEmail, resendVerification } from "../src/modules/auth/auth.service.js";
import { createSubmission } from "../src/modules/submissions/submission.service.js";
import { protectRoute } from "../src/middleware/authMiddleware.js";
import { getSessionById } from "../src/controllers/sessionController.js";

const ID = "507f1f77bcf86cd799439011";
const OTHER = "507f1f77bcf86cd799439012";
const chain = (value) => ({
  select() { return this; },
  populate() { return this; },
  lean: async () => value,
  then: (resolve) => resolve(value),
});

// Runs an asyncHandler-wrapped function and returns what it passed on or sent
const run = (handler, req) =>
  new Promise((resolve) => {
    const res = { status: () => res, json: (body) => resolve({ body }) };
    handler(req, res, (error) => resolve({ error }));
  });

describe("Hardening", () => {
  let server, baseUrl;

  before(async () => {
    server = app.listen(0);
    await new Promise((resolve) => server.once("listening", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });
  after(() => server.close());

  const post = (path, body) =>
    fetch(`${baseUrl}${path}`, {
      method: "POST",
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  it("allows only trusted origins", async () => {
    const acao = async (origin) =>
      (await fetch(`${baseUrl}/health`, { headers: { origin } })).headers.get("access-control-allow-origin");

    assert.equal(await acao("https://evil.example"), null);
    assert.equal(await acao("https://localhost.evil.example"), null);
    assert.equal(await acao(new URL(ENV.CLIENT_URL).origin), new URL(ENV.CLIENT_URL).origin);
  });

  it("returns 400, not 500, for bad bodies", async () => {
    assert.equal((await post("/api/auth/login")).status, 400);
    assert.equal((await post("/api/auth/login", { email: 1, password: "x" })).status, 400);
    assert.equal((await post("/api/auth/register", { name: 1, email: "a@b.co", password: "secret1" })).status, 400);
    assert.equal((await post("/api/auth/forgot-password", { email: {} })).status, 400);
  });

  it("returns 404 for inherited object keys", async () => {
    assert.equal((await fetch(`${baseUrl}/api/problems/constructor`)).status, 404);
  });

  it("refuses to start with a missing, short or placeholder secret", () => {
    const real = ENV.JWT_SECRET;
    for (const bad of ["", "short", "your_super_secret_jwt_key_at_least_32_characters", "default_jwt_secret_talent_iq_development_only"]) {
      ENV.JWT_SECRET = bad;
      assert.throws(validateEnv, /JWT_SECRET/);
    }
    ENV.JWT_SECRET = real;
  });

  it("rejects unknown problems and languages in submissions", async () => {
    await assert.rejects(createSubmission({ userId: ID, problemId: "constructor", language: "python" }), { statusCode: 400 });
    await assert.rejects(createSubmission({ userId: ID, problemId: "two-sum", language: "ruby" }), { statusCode: 400 });
  });

  it("does not reveal an unverified account without the right password", async () => {
    const user = { email: "a@example.test", isEmailVerified: false, comparePassword: async (p) => p === "right" };
    const stub = mock.method(User, "findOne", () => chain(user));

    await assert.rejects(loginUser({ email: user.email, password: "wrong" }), { statusCode: 401 });
    await assert.rejects(loginUser({ email: user.email, password: "right" }), { statusCode: 403 });
    stub.mock.restore();
  });

  it("rejects tokens issued before a password change", async () => {
    const stub = mock.method(User, "findById", () => chain({ _id: ID, tokenVersion: 1 }));
    const as = (token) => run(protectRoute, { headers: { authorization: `Bearer ${token}` } });

    assert.equal((await as(generateToken(ID, 0))).error.statusCode, 401);
    assert.equal((await as(generateToken(ID, 1))).error, undefined);
    stub.mock.restore();
  });

  it("sends the call ID only to people in the session", async () => {
    const stub = mock.method(Session, "findById", () =>
      chain({ _id: ID, callId: "secret-call", host: { _id: ID }, participant: null })
    );
    const view = async (userId) =>
      (await run(getSessionById, { params: { id: ID }, user: { _id: userId } })).body.session;

    assert.equal((await view(ID)).callId, "secret-call");
    assert.equal((await view(OTHER)).callId, undefined);
    stub.mock.restore();
  });

  it("tells invalid, expired and already-used verification links apart", async () => {
    let user = null;
    const stub = mock.method(User, "findOne", () => chain(user));

    await assert.rejects(verifyUserEmail("t"), /Invalid verification link/);
    user = { isEmailVerified: false, emailVerificationExpires: new Date(Date.now() - 1000) };
    await assert.rejects(verifyUserEmail("t"), /expired/);
    user = { isEmailVerified: true };
    await assert.rejects(verifyUserEmail("t"), /already verified/);
    stub.mock.restore();
  });

  it("reports a failed verification email instead of claiming success", async () => {
    const user = {
      email: "a@example.test",
      name: "A",
      isEmailVerified: false,
      generateEmailVerificationToken: () => "token",
      save: async () => {},
    };
    const stub = mock.method(User, "findOne", () => chain(user));
    const mail = mock.method(globalThis, "fetch", async () => new Response("", { status: 400 }));

    await assert.rejects(resendVerification(user.email), { statusCode: 502 });
    mail.mock.restore();
    stub.mock.restore();
  });

  it("sends no stack traces to clients", async () => {
    const body = await (await fetch(`${baseUrl}/api/does-not-exist`)).json();
    assert.equal(body.stack, undefined);
  });
});
