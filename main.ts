// The Funniest One-Line Excuse Your Cat Gave for Knocking It Over
// A cat takes the human's own comforting phrase literally, commits the
// damage, and claims credit for the favour. One line, no remorse.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I pushed your father's watch off the nightstand because you said " +
  "time heals everything. It stopped at 3:04. You're welcome.";

if (excuse.length < 1 || excuse.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The cat must sound unrepentant: the closer claims credit, never apologises.
if (!excuse.endsWith("You're welcome.")) {
  throw new Error("the cat is not sorry; the closer must claim credit");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
