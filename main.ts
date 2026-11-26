/* DompetKeluarga — program penyerahan (entrypoint).
 *
 * Menyalin app/ dan screenshots/ dari repositori ini ke direktori
 * keluaran, lalu menulis dossier.json dari hasil salinan itu dengan
 * buildDossier dari vendor/makefun-frontend.ts (salinan kit, tidak diubah).
 *
 * Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output. Jalankan dua
 * kali dan hasilnya harus sama byte demi byte:
 *   MAKEFUN_OUTPUT_DIR=out node main.ts
 *
 * Node 22, pustaka standar saja, tanpa instalasi dan tanpa jaringan.
 */
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Direktori repositori: folder tempat main.ts ini berada.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// Tujuan: /output di dalam grader, atau MAKEFUN_OUTPUT_DIR di luarnya.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Batas dossier mengikuti gate kompetisi ini.
const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

// Bagian repositori yang diserahkan: situs dan tangkapan layarnya.
const handInParts = ['app', 'screenshots'];

function handIn(): void {
  // Mulai dari keluaran kosong supaya tidak ada sisa run sebelumnya.
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  // Salin situs dan tangkapan layarnya apa adanya.
  for (const part of handInParts) {
    cpSync(join(repoRoot, part), join(outDir, part), { recursive: true });
  }

  // Dossier dihitung dari hasil salinan, bukan dari repositori.
  const dossier = buildDossier(outDir, dossierCaps);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

handIn();
