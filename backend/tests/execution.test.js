import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { runUserCode } from "../src/integrations/execution/execution.service.js";

describe("Execution Service Guardrails", () => {
  it("should reject empty code with ApiError", async () => {
    await assert.rejects(
      async () => {
        await runUserCode("javascript", "   ");
      },
      (err) => {
        assert.equal(err.statusCode, 400);
        assert.match(err.message, /Code cannot be empty/);
        return true;
      }
    );
  });

  it("should reject unsupported language with 400", async () => {
    await assert.rejects(
      async () => {
        await runUserCode("brainfuck", "console.log(1)");
      },
      (err) => {
        assert.equal(err.statusCode, 400);
        assert.match(err.message, /Unsupported language/);
        return true;
      }
    );
  });

  it("should reject oversized code exceeding 50KB", async () => {
    const hugeCode = "a".repeat(50001);
    await assert.rejects(
      async () => {
        await runUserCode("javascript", hugeCode);
      },
      (err) => {
        assert.equal(err.statusCode, 400);
        assert.match(err.message, /exceeds maximum allowed length/);
        return true;
      }
    );
  });
});
