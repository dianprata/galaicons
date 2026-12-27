import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { getIcon, icons, styles } from '../src/index.mjs';
import { pack } from './pack.mjs';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const all = new Map();
for (const style of styles) {
  fs.mkdirSync('icons/' + style, { recursive: true });
  for (const { id } of icons) {
    if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new Error('Invalid icon ID');
    const file = style + '/' + id + '.svg';
    if (all.has(file)) throw new Error('Duplicate ' + file);
    const art = getIcon(id, style) + '\n';
    all.set(file, art);
    fs.writeFileSync('icons/' + file, art);
  }
}
const svgCount = all.size;
const license = fs.readFileSync('icons/LICENSE.txt', 'utf8');
if (!license.trim()) throw new Error('Missing icon license');
all.set('LICENSE.txt', license);
const zip = pack(all);
fs.writeFileSync('galaicons-svg.zip', zip);
fs.mkdirSync('public/icons', { recursive: true });
fs.copyFileSync('LICENSE', 'public/LICENSE.txt');
fs.writeFileSync('public/icons/LICENSE.txt', license);
fs.copyFileSync('src/assets/mark.svg', 'public/mark.svg');
fs.writeFileSync('public/galaicons-svg.zip', zip);
console.log(icons.length + ' icons, ' + svgCount + ' SVG files and ZIP ready.');
