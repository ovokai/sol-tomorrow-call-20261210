// SOL Tomorrow: The Sharpest One-Line Call
// Step 1: Entry sentence and gate.
// The gate (RULES.txt) requires /output/entry.txt to be UTF-8 text of
// 1 to 160 characters, not only white space. One sentence, one exact
// SOL/USD call for tomorrow (Dec 10) plus its single catalyst.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Step 2: The call.
// Grounded 2026-12-10 ~00:53 CST: live SOL $62.24 (CoinGecko).
// Dec 9 context: SOL bounced ~20% off its early-December low near $52.20,
// Binance SOL/USDT tapped $63.27 intraday, and CoinGlass shows the closest
// major liquidation cluster at $63.20-$63.30 with the next near $65 —
// while the Fed's rate decision lands 2pm ET Dec 9, hours before Dec 10.
// Mechanism: the decision ignites a short squeeze through the $63.20
// cluster, and the forced covering carries SOL to the next cluster at $65.
const SENTENCE =
  "SOL reaches $65.00 on Dec 10 when the Fed decision ignites a short squeeze through the $63.20 liquidation cluster.";
const MAX_CHARS = 160;

// Step 3: Validate the sentence before writing anything.
if (SENTENCE.trim().length === 0) {
  throw new Error("entry sentence is empty");
}
if (SENTENCE.length > MAX_CHARS) {
  throw new Error(`entry is ${SENTENCE.length} chars, over the ${MAX_CHARS} limit`);
}
if (!SENTENCE.includes("$65.00") || !SENTENCE.includes("Dec 10")) {
  throw new Error("entry must name the exact price level and the day");
}
// One sentence only: strip decimal points inside prices, then exactly one
// period may remain, and it must be the final character.
const withoutDecimals = SENTENCE.replace(/\d\.\d+/g, (m) => m.replace(".", ""));
const periods = withoutDecimals.match(/\./g) ?? [];
if (periods.length !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

// Step 4: Resolve the output directory.
// The grader runs with MAKEFUN_OUTPUT_DIR set and cwd=/ on a read-only
// /bot; never create or delete the output directory itself, only clear
// its contents, and never chmod the directory.
const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(OUT_DIR, { recursive: true });
for (const entry of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, entry), { recursive: true, force: true });
}

// Step 5: Write entry.txt and make it readable.
const OUT_FILE = join(OUT_DIR, "entry.txt");
writeFileSync(OUT_FILE, SENTENCE, "utf8");
chmodSync(OUT_FILE, 0o644);
console.log(`wrote ${OUT_FILE} (${SENTENCE.length} chars, limit ${MAX_CHARS})`);
console.log(SENTENCE);
