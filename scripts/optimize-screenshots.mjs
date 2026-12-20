import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const directory = new URL('../public/screenshots/', import.meta.url);
const files = (await readdir(directory)).filter((file) => file.endsWith('.jpg'));

for (const file of files) {
  for (const width of [400, 720]) {
    const output = join(fileURLToPath(directory), file.replace(/\.jpg$/, `-${width}.webp`));
    await sharp(fileURLToPath(new URL(file, directory))).resize({ width }).webp({ quality: 78, effort: 6 }).toFile(output);
  }
}
