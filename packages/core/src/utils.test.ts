import { test, describe } from "node:test";
import assert from "node:assert";
import { detectSourceType, isValidUrl } from "./utils";

describe("detectSourceType", () => {
  test("detects YouTube watch URLs", () => {
    assert.strictEqual(detectSourceType("https://www.youtube.com/watch?v=abc123"), "youtube");
    assert.strictEqual(detectSourceType("http://youtube.com/watch?v=xyz"), "youtube");
  });
  test("detects YouTube shorts and youtu.be", () => {
    assert.strictEqual(detectSourceType("https://youtube.com/shorts/abc"), "youtube");
    assert.strictEqual(detectSourceType("https://youtu.be/abc"), "youtube");
  });
  test("detects Medium", () => {
    assert.strictEqual(detectSourceType("https://medium.com/@user/post-title"), "medium");
  });
  test("returns null for other URLs", () => {
    assert.strictEqual(detectSourceType("https://example.com"), null);
  });
});

describe("isValidUrl", () => {
  test("accepts valid URLs", () => {
    assert.strictEqual(isValidUrl("https://youtube.com"), true);
  });
  test("rejects invalid URLs", () => {
    assert.strictEqual(isValidUrl("not-a-url"), false);
  });
});
