import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline from crypto's last day, assembled from named parts so
// the obituary voice and the punch stay readable and easy to revise.
const VERDICT = "CRYPTO PRONOUNCED DEAD";
const FINDING = "AUTOPSY FINDS IT WAS MOSTLY OTHER PEOPLE'S MONEY";

function assemble(): string {
  return `${VERDICT}; ${FINDING}`;
}

function main(): void {
  const headline = assemble();
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Written exactly as-is, with no trailing newline, so the entry is
  // one 72-character headline and nothing else.
  writeFileSync(join(outputDir, "entry.txt"), headline, "utf8");
}

main();
