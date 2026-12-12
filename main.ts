// Construction notes
// Voice: the reviewer is the dog, and he reasons like one. Furniture
// gets manners; the animal asleep in the doorway gets treated as part
// of the floor plan. That inversion is the whole complaint.
// Detail: one pinned household habit — apologising to a bumped table
// leg, then stepping over the dog in the doorway without a word.
// Landing: the verdict stays in dog terms. He would book the doorway
// again because the warmth there is his own body, so even the praise
// quietly accuses the management. Stars up front give the Yelp shape
// without spending words on it, and the joke arrives in the first
// clause rather than after a long setup.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★★★★☆ He apologises to the table leg he bumps, but steps over me asleep in the doorway like a rug that pays no rent — would nap here again; the heated floor is just me.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, line, "utf8");
console.log(`Wrote ${line.length} characters to ${target}`);
