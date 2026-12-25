import assert from "node:assert/strict";
import test from "node:test";
import { LINE } from "./main.ts";

test("line is a single line within the length limit", () => {
  assert.ok(LINE.length >= 1 && LINE.length <= 160, `length was ${LINE.length}`);
  assert.ok(!LINE.includes("\n"), "line must not contain a newline");
  assert.ok(!LINE.includes("\r"), "line must not contain a carriage return");
  assert.equal(LINE.trim(), LINE);
});
