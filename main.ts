// Entrypoint: emit the Wi-Fi router's one-line confession to
// /output/entry.txt.
//
// The joke: the router is not failing at the worst moment, it is
// intervening. "One last episode" has quietly become a fourth
// season, so the blinking box behind the TV appoints itself the
// only adult in the house and enforces bedtime by dying during
// the climax. Specific (movie-night binge), absurd (a router as
// bedtime authority) and deadpan, inside the 280-character gate.
// Revised from "I die during the climax" to "I blink red during
// the climax": the red light is the confession's visual tell, and
// it makes the router, not a generic gadget, the speaker.
import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I blink red during the climax because your 'one last " +
  "episode' is in its fourth season, and somebody in this " +
  "house has to enforce bedtime.";

const line = confession.split(/\s+/).join(" ").trim();
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-280 characters, ` +
      `got ${line.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
