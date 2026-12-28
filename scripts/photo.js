// Prépare une photo pour le site : npm run photo -- chemin/ma-photo.jpg
// Crée public/img/ma-photo-480.webp, -800, -1200 et -1920 (sans agrandir).
// À afficher ensuite avec <Photo name="ma-photo" … />, voir src/Composant/Photo.jsx.
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200, 1920];
const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/img');

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage : npm run photo -- chemin/ma-photo.jpg');
  process.exit(1);
}

for (const file of files) {
  const name = path.parse(file).name;
  for (const width of WIDTHS) {
    const out = path.join(outDir, `${name}-${width}.webp`);
    const { size, width: w, height: h } = await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74, effort: 6 })
      .toFile(out);
    console.log(`✓ ${path.basename(out)} ${w}×${h} (${Math.round(size / 1024)} ko)`);
  }
}
