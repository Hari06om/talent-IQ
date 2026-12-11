import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import app from "../src/app.js";

describe("API HTTP Integration Tests", () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const port = server.address().port;
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it("GET / should return backend running info with 200", async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.success, true);
    assert.match(json.message, /Backend Running Successfully/);
  });

  it("GET /health should return 200 healthy", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.status, "healthy");
    assert.ok(json.timestamp);
  });

  it("GET /api/test debug route is removed", async () => {
    const res = await fetch(`${baseUrl}/api/test`);
    assert.equal(res.status, 404);
  });

  it("error responses never include stack traces", async () => {
    const res = await fetch(`${baseUrl}/api/nope`);
    const json = await res.json();
    assert.equal(json.stack, undefined);
  });

  it("CORS does not allow unknown origins", async () => {
    const res = await fetch(`${baseUrl}/health`, { headers: { Origin: "https://evil.example" } });
    assert.equal(res.headers.get("access-control-allow-origin"), null);
  });

  it("CORS allows the local frontend", async () => {
    const res = await fetch(`${baseUrl}/health`, { headers: { Origin: "http://localhost:5173" } });
    assert.equal(res.headers.get("access-control-allow-origin"), "http://localhost:5173");
  });

  it("sends security headers", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(res.headers.get("x-powered-by"), null);
  });

  it("POST /api/auth/login rejects Mongo operator injection", async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: { $ne: null }, password: { $ne: null } }),
    });
    assert.equal(res.status, 400);
  });

  it("GET /api/problems should return problem list", async () => {
    const res = await fetch(`${baseUrl}/api/problems`);
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.ok(Array.isArray(json.problems));
    assert.ok(json.problems.length >= 6);
    assert.ok(json.problems.some((p) => p.id === "two-sum"));
  });

  it("GET /api/problems/:id should return single problem details", async () => {
    const res = await fetch(`${baseUrl}/api/problems/two-sum`);
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.problem.id, "two-sum");
    assert.equal(json.problem.title, "Two Sum");
    assert.equal(json.problem.difficulty, "Easy");
  });

  it("GET /api/problems/non-existent-problem should return 404", async () => {
    const res = await fetch(`${baseUrl}/api/problems/non-existent-problem`);
    assert.equal(res.status, 404);
    const json = await res.json();
    assert.equal(json.success, false);
    assert.match(json.message, /not found/);
  });

  it("GET /api/auth/me should return 401 Unauthorized without token", async () => {
    const res = await fetch(`${baseUrl}/api/auth/me`);
    assert.equal(res.status, 401);
    const json = await res.json();
    assert.equal(json.success, false);
    assert.match(json.message, /No token provided/);
  });

  it("GET /api/dashboard should return 401 Unauthorized without token", async () => {
    const res = await fetch(`${baseUrl}/api/dashboard`);
    assert.equal(res.status, 401);
    const json = await res.json();
    assert.equal(json.success, false);
  });

  it("POST /api/auth/register with missing fields should return 400 Bad Request", async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    assert.equal(res.status, 400);
    const json = await res.json();
    assert.equal(json.success, false);
    assert.match(json.message, /required/);
  });

  it("POST /api/execute requires login", async () => {
    const res = await fetch(`${baseUrl}/api/execute`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: "javascript", code: "console.log(1)" }),
    });
    assert.equal(res.status, 401);
  });

  it("GET /non-existent-route should return 404 via centralized error handler", async () => {
    const res = await fetch(`${baseUrl}/unknown-route-12345`);
    assert.equal(res.status, 404);
    const json = await res.json();
    assert.equal(json.success, false);
    assert.match(json.message, /Route not found/);
  });
});
