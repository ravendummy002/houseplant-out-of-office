// The Houseplant Out-of-Office — an auto-reply as if a houseplant
// had written it. make.fun entry for
// u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047.
// Emits one reply line to /output/entry.txt.
//
// The plant voice is the joke: the fern ignored since March does
// not ask politely, it issues an ultimatum — water me, or deal
// with the cactus. The cactus judging silently for weeks is the
// surprise: even the other plants have opinions about the owner.

import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "Out of office: ignored since March. Water me, or take it up with the cactus — it has judged you silently for weeks.";

const LIMIT = 120;

if (reply.length < 1 || reply.length > LIMIT) {
  throw new Error("reply must be 1-" + LIMIT + " characters; got " + reply.length);
}
if (/\n/.test(reply) || reply.trim().length === 0) {
  throw new Error("reply must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply, "utf8");
console.log("wrote /output/entry.txt (" + reply.length + " characters)");
console.log(reply);
