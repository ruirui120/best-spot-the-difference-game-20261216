// Package the gallery straight from its static files. Rendering takes place in Chrome
// when preparing the entry, never inside the competition's Node runner.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const entryLimits: DossierCaps = {
  game_max_files: 993,
  game_path_max_bytes: 1000,
  game_max_bytes: 48 * 1024 * 1024,
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

// This competition's allowance is smaller than the vendor-wide ceiling.
const dossierBudget = 1_572_864;

function checkGalleryPlates(destination: string) {
  const shots = readdirSync(resolve(destination, "screenshots")).sort();
  const expected = ["1-play.jpg", "2-gallery.jpg", "3-lens.jpg", "4-verdict.jpg"];
  if (shots.length !== expected.length || shots.some((file, i) => file !== expected[i])) {
    throw new Error(`Expected the four gallery plates in order. Found ${shots.join(", ")}`);
  }
}

function packageMuseum(destination: string) {
  mkdirSync(destination, { recursive: true });
  for (const folder of ["game", "screenshots"]) {
    const source = resolve(import.meta.dirname, folder);
    cpSync(source, resolve(destination, folder), { recursive: true });
  }
  checkGalleryPlates(destination);
  const dossier = buildDossier(destination, entryLimits);
  if (dossier.byteLength > dossierBudget) {
    throw new Error(`Dossier exceeds the entry budget by ${dossier.byteLength - dossierBudget} bytes`);
  }
  writeFileSync(resolve(destination, "dossier.json"), dossier);
}

packageMuseum(resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output"));
