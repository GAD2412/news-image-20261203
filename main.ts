// news-image-20261203 entry: "The World in One Day" — Thursday, 3 December 2026.
// The image (entry.png, held in this repository) was researched live on
// 3 Dec 2026, composed as page.html and rendered to a 1024x1024 PNG with
// headless Chrome (see render.mjs and SOURCES.md). This program simply
// copies that image to the output directory: no network, no clock, no
// randomness — two runs write byte-for-byte identical files.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
