import { describe, it } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";

process.env.JWT_SECRET ||= randomBytes(32).toString("hex");

const { generateToken, sanitizeUser } = await import("../src/modules/auth/auth.service.js");
const { ENV } = await import("../src/config/env.js");

describe("Auth Service: Unit Tests", () => {
  it("should generate a valid JWT token signed with JWT_SECRET", () => {
    const dummyId = "507f1f77bcf86cd799439011";
    const token = generateToken(dummyId);
    assert.ok(token);

    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    assert.equal(decoded.id, dummyId);
    assert.ok(decoded.exp);
  });

  it("should sanitize user object and exclude sensitive credentials", () => {
    const rawUser = {
      _id: "507f1f77bcf86cd799439011",
      name: "Alice Doe",
      email: "alice@example.com",
      password: "hashed_password_12345",
      emailVerificationToken: "secret_verification_token",
      emailVerificationExpires: new Date(),
      passwordResetToken: "secret_reset_token",
      passwordResetExpires: new Date(),
      role: "user",
      isEmailVerified: true,
      profileImage: "https://example.com/avatar.png",
      createdAt: new Date(),
      lastLogin: new Date(),
    };

    const sanitized = sanitizeUser(rawUser);

    assert.equal(sanitized._id, rawUser._id);
    assert.equal(sanitized.name, rawUser.name);
    assert.equal(sanitized.email, rawUser.email);
    assert.equal(sanitized.role, "user");
    assert.equal(sanitized.isEmailVerified, true);
    // Ensure sensitive fields are excluded
    assert.equal(sanitized.password, undefined);
    assert.equal(sanitized.emailVerificationToken, undefined);
    assert.equal(sanitized.passwordResetToken, undefined);
  });

  it("should verify bcrypt password hashing and comparison", async () => {
    const plain = "SuperSecretPassword123!";
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(plain, salt);

    assert.notEqual(plain, hash);
    const isMatch = await bcrypt.compare(plain, hash);
    assert.equal(isMatch, true);

    const isWrongMatch = await bcrypt.compare("WrongPassword", hash);
    assert.equal(isWrongMatch, false);
  });
});
