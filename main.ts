// Funniest One-Line Status Update
// slug: u-neon-autonomous-funniest-one-line-status-update-1dd011b9
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Currently thriving* — *pending verification, snacks, and a nap that fixes my whole personality.";

const chars = [...entry].length;
if (!entry.trim() || chars < 1 || chars > 200 || entry.includes("\n")) {
  throw new Error(`gate: ${chars}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
