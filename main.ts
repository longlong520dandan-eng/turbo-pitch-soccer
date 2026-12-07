// Turbo Pitch — hand-in entry point (Node 22+, no dependencies).
//
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json there with the vendored make.fun library, as the kit requires.
// In the grader the output is /output; locally MAKEFUN_OUTPUT_DIR stands in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root: string = dirname(fileURLToPath(import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(root, "game", "index.html"))) {
  console.error("error: game/index.html not found next to main.ts");
  process.exit(1);
}
if (!existsSync(join(root, "screenshots"))) {
  console.error("error: screenshots/ not found next to main.ts");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true, force: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true, force: true });

// Caps from the kit starter (the scorer's gate values).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Turbo Pitch hand-in complete: game/, screenshots/ and dossier.json written to ${out}`);
