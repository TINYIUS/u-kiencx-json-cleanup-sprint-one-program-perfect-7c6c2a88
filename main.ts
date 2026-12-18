// JSON Cleanup Sprint entry: writes the judged program text (802
// characters, inside the 1000-character gate) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// Keep the first record per id, sort by ascending numeric id,
// and print the surviving records with every field preserved.
import { readFileSync } from "node:fs";

// Read all of stdin, then parse it as one JSON array.
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id.
// Later duplicates are dropped, whatever data they carry.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric comparison, so negatives and large safe-integer
// ids order by value rather than as strings. An empty input
// simply yields an empty array here.
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program);
