import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line roast of Rust: the borrow checker owns your code before you do.
const entry =
  "Rust lets you write memory-safe code, provided you first survive a three-hour argument with the borrow checker about who owns your lunch.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate: the roast must be one line of at most 160 characters.
if (entry.length === 0 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 chars; got ${entry.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
