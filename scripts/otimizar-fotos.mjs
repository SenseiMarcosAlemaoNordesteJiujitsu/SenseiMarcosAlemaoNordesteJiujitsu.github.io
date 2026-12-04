// Reduz fotos de celular antes de entrarem no repositório (o Git guarda tudo para sempre).
// Uso: npm run fotos -- "<pasta com as fotos originais>" <nome-da-pasta-do-evento>
// Ex.:  npm run fotos -- "D:/fotos/copa" 2026-06-copa-nordeste
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const [origem, evento] = process.argv.slice(2);
if (!origem || !evento) {
  console.error('Uso: npm run fotos -- "<pasta de origem>" <nome-do-evento>');
  process.exit(1);
}

const destino = join('src', 'assets', 'eventos', evento);
await mkdir(destino, { recursive: true });

const fotos = (await readdir(origem)).filter((f) => /\.(jpe?g|webp)$/i.test(f));
for (const [i, arquivo] of fotos.entries()) {
  const saida = join(destino, `${String(i + 1).padStart(2, '0')}-${parse(arquivo).name.replace(/[^\w-]+/g, '-').toLowerCase()}.jpg`);
  await sharp(join(origem, arquivo))
    .rotate() // respeita a orientação do celular
    .resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(saida);
  console.log('ok', saida);
}
console.log(`${fotos.length} foto(s) em ${destino}`);
