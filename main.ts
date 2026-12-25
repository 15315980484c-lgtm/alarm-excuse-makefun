import { mkdirSync, writeFileSync } from "node:fs";

export const LINE =
  "Sorry, I did wake up at 7:00 — I just hit snooze on myself after 214 mornings of being swatted. Consider this my resignation.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, { mode: 0o644 });
} catch {
  // /output may be unavailable locally; never fall back to writing beside this script.
}

console.log(LINE);
