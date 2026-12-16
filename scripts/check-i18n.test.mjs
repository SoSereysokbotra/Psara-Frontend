import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const messagesDir = path.join(process.cwd(), "src", "messages");
const en = JSON.parse(fs.readFileSync(path.join(messagesDir, "en.json"), "utf8"));
const km = JSON.parse(fs.readFileSync(path.join(messagesDir, "km.json"), "utf8"));

function flattenKeys(obj, prefix = "") {
  const keys = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      keys.push(...flattenKeys(value, fullKey));
    } else {
      assert.equal(
        typeof value,
        "string",
        `Message "${fullKey}" must be a string`
      );
      assert.ok(
        value.trim().length > 0,
        `Message "${fullKey}" must not be empty`
      );
      keys.push(fullKey);
    }
  }
  return keys.sort();
}

test("en.json and km.json have identical non-empty keys (rule F-30)", () => {
  const enKeys = flattenKeys(en);
  const kmKeys = flattenKeys(km);
  assert.deepEqual(kmKeys, enKeys);
});
