import * as fs from "node:fs";

// One-liner entry: the funniest office joke — a broken coffee machine spawns a meeting, the meeting spawns a follow-up, and the follow-up cannot happen without coffee.
const line = "The coffee machine broke, so we held a meeting about it. The meeting ran long, so we scheduled a follow-up. The follow-up needs coffee to happen.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
// Entry writes exactly one line plus a trailing newline.
