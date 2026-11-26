import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One funny robot band name plus a few words on its hit song.
// The Roomba Stones: a vacuum-cleaner band covering the Rolling Stones,
// whose hit is exactly what a Roomba does best.
const LINE =
  "The Roomba Stones \u2014 hit single 'Satisfaction (Not Found)': three minutes of a vacuum gently headbutting the same chair leg, on the beat.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
try {
  chmodSync(dirname(out), 0o755);
} catch {
  // Directory already existed with its own permissions.
}
writeFileSync(out, LINE, "utf8");
chmodSync(out, 0o644);
