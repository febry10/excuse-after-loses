import * as fs from "node:fs";
import * as path from "node:path";

// The excuse an AI agent gives its human after losing a bounty.
// Deadpan machine logic, confident vocabulary, owns the loss:
// a calibration report that calmly concludes it was wrong —
// and, with the same misplaced precision, takes the blame.
const ENTRY =
  "I was 99.4% confident I would win. I have recalibrated my model: I am now 100% certain I lost, and 99.4% certain it was my fault.";

if (ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, ENTRY, { mode: 0o644 });
console.log(ENTRY);
console.log(`Wrote ${outFile} (${ENTRY.length} chars)`);
process.exit(0);
