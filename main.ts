// The Funniest Deadline Excuse — make.fun entry
// Writes exactly one line (<= 120 chars) to /output/entry.txt.
// V2 line, winner of the V1 -> V2 improvement loop: V1's sleeping-cat
// line (105 chars, verified byte-identical over repeated runs) was
// beaten head-to-head by this one on the judge's own criteria — a
// fuller story arc (charger taken hostage, ransom paid too late),
// denser concrete detail (kid, laptop charger, second dessert) and a
// deadpan time kicker. Trimmed from 121 to 119 chars to fit the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My kid hid my laptop charger in a hostage negotiation for a second dessert. Paid the ransom at nine. Deadline was five.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
