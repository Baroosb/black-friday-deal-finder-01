// DealVerdict — hand-in program for black-friday-deal-finder-01 (Node 22, standard library only).
//
// The entry is a static site: app/ holds index.html, its stylesheet and its three
// scripts (the deal data, the filter logic, the rendering, the boot code), and
// screenshots/ holds the maker's own renders of it. This program copies both
// folders to the output directory and writes dossier.json there with the kit's
// vendored library, so the dossier is exactly the bytes the scorer rebuilds.
// Run it with MAKEFUN_OUTPUT_DIR set outside the grader; inside, /output is used.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyFolder(name: string): void {
  const from = join(repoDir, name);
  if (!existsSync(from)) return;
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyFolder("app");
copyFolder("screenshots");

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(`DealVerdict handed in: app/ + screenshots/ + dossier.json -> ${outputDir}`);
