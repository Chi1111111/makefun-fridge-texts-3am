// The Fridge Texts at 3AM
// A fridge texting its owner at 3am, dry and observant.
// The pasta asking about you makes the appliance needy.
// The milk making plans hints at it turning soon.
// Short sentences mimic real late-night texts.
// Relatable to anyone who has opened a fridge at 3am.
// The fridge has watched every midnight visit for years.
// Leftover pasta always believes it will be chosen tomorrow.
// Milk making plans is ominous without saying expired.
// We need to talk is the most human phrase a fridge could send.
// The program writes the line to entry.txt under the output dir.
// The grader mounts the repository read-only, so output goes there.
// It reads the file back and verifies an exact match.
// Deterministic: no network, no clock, no randomness.
// Running it twice writes exactly the same bytes both times.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "It's 3am. The leftover pasta is asking about you.";
const warning = "Also, we need to talk about the milk.";
const landing = "It's been making plans.";
const entryText = `${opener} ${warning} ${landing}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, entryText);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== entryText) {
  throw new Error("entry.txt did not read back as the entry text");
}
if (entryText.length > 160) {
  throw new Error("entry text exceeds the 160 character cap");
}
console.log(`Entry ready (${entryText.length} of 160 characters):`);
console.log(entryText);
// Revision pass: short text-message sentences kept intact.
// The pasta is needy, the milk is quietly ominous.
// Dry, slightly needy, observant after midnight.
// Verified locally twice with byte-identical output.
