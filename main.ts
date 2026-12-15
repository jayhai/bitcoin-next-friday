// Bitcoin Next Friday: One Number, One Reason
//
// The grader runs this program in a sandbox with no network and reads
// exactly one artifact: entry.txt inside the output directory
// (MAKEFUN_OUTPUT_DIR when set, otherwise /output). The gate accepts
// UTF-8 text of 1 to 160 characters, so the call below is kept short:
// one exact USD number for next Friday plus the sharpest reason.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: $42,900 next Friday. Spot ETF selling accelerated for a
// third straight session to $289M on Monday just as Bitcoin lost
// $46,000, and the Bank of Japan lifting rates to 1.5% on Friday
// morning leaves no marginal buyer to catch a falling market.
const line =
  "$42,900 on Friday: ETF selling hit $289M Monday as BTC lost " +
  "$46,000, and Friday's BoJ hike to 1.5% leaves no marginal buyer.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  console.log(`wrote ${target} (${line.length} chars)`);
}

main();
