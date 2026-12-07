// Turbo Pitch — build entry point (Node 22+, no dependencies).
//
// Copies the static game from game/ into out/ so the submission bundle can be
// served or zipped as-is, then prints a summary of what was copied.
//
// Run:  node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const src: string = join(root, "game");
const out: string = join(root, "out");

if (!existsSync(join(src, "index.html"))) {
  console.error("error: game/index.html not found next to main.ts");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(src, out, { recursive: true, force: true });

function listFiles(dir: string, prefix: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel: string = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) found.push(...listFiles(join(dir, entry.name), rel));
    else found.push(rel);
  }
  return found;
}

const files: string[] = listFiles(out, "");
let total: number = 0;
for (const f of files) total += statSync(join(out, f)).size;

console.log("Turbo Pitch build complete");
console.log(`  copied game/ -> out/ (${files.length} file${files.length === 1 ? "" : "s"}, ${total} bytes)`);
for (const f of files) console.log(`  out/${f}`);
console.log("Open out/index.html in a desktop browser to play (works offline).");
