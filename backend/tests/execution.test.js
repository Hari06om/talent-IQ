import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { runUserCode, prepareJavaSource } from "../src/integrations/execution/execution.service.js";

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

describe("Java source preparation", () => {
  it("adds a Main entry point that calls the user's class", () => {
    const out = prepareJavaSource("class Solution {\n  public static void main(String[] a) {}\n}");
    assert.match(out, /class Main \{/);
    assert.match(out, /Solution\.main\(args\)/);
  });

  it("removes public from top-level classes so Main.java compiles", () => {
    const out = prepareJavaSource("public class Solution {\n  public static void main(String[] a) {}\n}");
    assert.doesNotMatch(out, /^public class Solution/m);
  });

  it("leaves code that already has a Main class unchanged", () => {
    const code = "public class Main { public static void main(String[] a) {} }";
    assert.equal(prepareJavaSource(code), code);
  });

  it("picks the class that declares main when there are helper classes", () => {
    const out = prepareJavaSource(
      "class ListNode { int val; }\nclass Solution {\n  public static void main(String[] a) {}\n}"
    );
    assert.match(out, /Solution\.main\(args\)/);
  });
});
