// Entry for u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b: writes one
// funny one-line 1-star review of Planet Earth to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original line: Earth reviewed like a bad rental listing - the
// "blue marble paradise" promise, tap water that is mostly salt, a landlord
// who never answers, and a checkout that takes a whole lifetime. Revised
// after a first run: swapped the vague "climate control is broken" for the
// concrete, surprising "tap water is 70% salt" (the oceans are undrinkable),
// which is a sharper, more specific complaint, and tightened "the listing
// said" to "listed as".
const line =
  "One star: listed as a 'blue marble paradise', but the tap water is 70% salt, the landlord never answers, and checkout takes eighty years.";

// Gate: entry.txt must be UTF-8 text of 1 to 159 characters, not only
// whitespace - an entry outside the gate is never judged. The trailing
// newline counts toward the total, so the line plus newline must fit.
assert.ok(line.length + 1 >= 1 && line.length + 1 <= 159, `entry.txt gate is 1-159 characters; this line plus newline is ${line.length + 1} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the line plus one
// newline, a single line, and inside the 1-159 character gate.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt on disk differs from the line");
assert.ok(!written.slice(0, -1).includes("\n"), "entry.txt must be a single line");
assert.ok(written.length >= 1 && written.length <= 159, `entry.txt gate is 1-159 characters; file is ${written.length} characters`);
console.error(`wrote ${outPath}: ${written.length} characters (line ${line.length} + newline)`);
