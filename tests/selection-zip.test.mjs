import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { categories, getIcon, icons, names, styles } from '../src/index.mjs';
import { createIconZips } from '../src/lib/selection-zip.mjs';

const license = readFileSync('icons/LICENSE.txt', 'utf8');
const { catalogZip, selectionZip, variantZip } = createIconZips(license);
const custom = Object.freeze({ size: 48, color: '#805bee', strokeWidth: 2.3, opacity: 0.68 });

function selectedFiles(ids, style, options) {
  return ids.map((id) => [id + '.svg', getIcon(id, style, options) + '\n']);
}

// Walk the directory as an extractor would. Verify each offset against the local file record.
function verifyZip(archive, icons) {
  const files = [...icons, ['LICENSE.txt', license]];
  const zip = Buffer.from(archive);
  const footer = zip.length - 22;
  assert.equal(zip.readUInt32LE(footer), 0x06054b50);
  assert.equal(zip.readUInt16LE(footer + 8), files.length);
  assert.equal(zip.readUInt16LE(footer + 10), files.length);
  const directory = zip.readUInt32LE(footer + 16);
  assert.equal(directory + zip.readUInt32LE(footer + 12), footer);
  let entry = directory;
  let local = 0;
  for (const [name, content] of files) {
    assert.equal(zip.readUInt32LE(entry), 0x02014b50);
    assert.equal(zip.readUInt32LE(entry + 42), local);
    assert.equal(zip.readUInt32LE(local), 0x04034b50);
    assert.equal(zip.readUInt16LE(local + 8), 0);
    assert.deepEqual(zip.subarray(entry + 6, entry + 30), zip.subarray(local + 4, local + 28));
    const nameLength = zip.readUInt16LE(entry + 28);
    assert.equal(zip.toString('utf8', entry + 46, entry + 46 + nameLength), name);
    assert.equal(zip.toString('utf8', local + 30, local + 30 + nameLength), name);
    const size = zip.readUInt32LE(local + 18);
    assert.equal(zip.readUInt32LE(local + 22), size);
    const start = local + 30 + nameLength;
    const data = zip.subarray(start, start + size);
    assert.equal(zip.readUInt32LE(entry + 16), crc32(data));
    assert.equal(data.toString('utf8'), content, name);
    local = start + size;
    entry += 46 + nameLength;
  }
  assert.equal(local, directory);
  assert.equal(entry, footer);
}

test('ZIP exports require a nonempty icon license', () => {
  assert.throws(() => createIconZips('   '), /Missing icon license/);
});

test('Selection ZIP includes the license and each chosen icon once in selection order and style', () => {
  const ids = Object.freeze(['cloud-sun', 'home', 'coffee', 'home']);
  for (const style of styles) {
    const archive = selectionZip(ids, style);
    verifyZip(archive, selectedFiles(['cloud-sun', 'home', 'coffee'], style));
    assert.deepEqual(archive, selectionZip(ids.slice(0, 3), style));
  }
});

test('Selection ZIP supports a single icon and the entire catalog', () => {
  for (const ids of [['phone'], names]) {
    verifyZip(selectionZip(ids, 'two-tone'), selectedFiles(ids, 'two-tone'));
  }
});

test('Selection ZIP applies global settings to every selected icon in the active style', () => {
  const ids = ['heart', 'home', 'cloud-sun'];
  for (const style of styles) {
    verifyZip(selectionZip(ids, style, custom), selectedFiles(ids, style, custom));
  }
});

test('Selecting variants of one style preserves the flat selection ZIP exactly', () => {
  const ids = ['camera', 'folder-check', 'camera'];
  for (const style of styles) {
    const picks = Object.freeze(ids.map((id) => ({ id, style })));
    assert.deepEqual(variantZip(picks, custom), selectionZip(ids, style, custom));
  }
});

test('Mixed selections preserve pick order, custom settings and each distinct SVG once', () => {
  const picks = Object.freeze([
    { id: 'home', style: 'solid' },
    { id: 'home', style: 'outline' },
    { id: 'home', style: 'solid' },
    { id: 'coffee', style: 'two-tone' },
    { id: 'coffee', style: 'outline' },
  ]);
  for (const options of [undefined, custom]) {
    verifyZip(variantZip(picks, options), [
      ['solid/home.svg', getIcon('home', 'solid', options) + '\n'],
      ['outline/home.svg', getIcon('home', 'outline', options) + '\n'],
      ['two-tone/coffee.svg', getIcon('coffee', 'two-tone', options) + '\n'],
      ['outline/coffee.svg', getIcon('coffee', 'outline', options) + '\n'],
    ]);
  }
});

test('Selecting every variant exports all SVGs in icon order with one license', () => {
  const picks = names.flatMap((id) => styles.map((style) => ({ id, style })));
  const files = picks.map(({ id, style }) => [style + '/' + id + '.svg', getIcon(id, style) + '\n']);
  verifyZip(variantZip(picks), files);
});

test('Each category grid exports exactly the displayed SVGs with their license, together or by style', () => {
  for (const group of Object.keys(categories)) {
    const html = readFileSync(`dist/categories/${group}/index.html`, 'utf8');
    const entries = [...html.matchAll(/<button\b[^>]*\sdata-id="([^"]+)"[^>]*\sdata-variant="([^"]+)"/g)]
      .map(([, id, style]) => ({ id, style }));
    const members = icons.filter((item) => item.group === group).map((item) => item.id);
    verifyZip(variantZip(entries), members.flatMap((id) =>
      styles.map((style) => [style + '/' + id + '.svg', getIcon(id, style) + '\n'])));
    for (const style of styles) {
      const filtered = entries.filter((entry) => entry.style === style);
      verifyZip(variantZip(filtered, custom), selectedFiles(members, style, custom));
    }
  }
});

test('Variant ZIP rejects empty selections, invalid icons and filter values', () => {
  for (const picks of [null, [], 'home', [null], ['home']]) {
    assert.throws(() => variantZip(picks), RangeError);
  }
  for (const pick of [
    null, {}, { id: 'home' }, { style: 'outline' },
    { id: 'home', style: 'all' }, { id: 'home', style: '../solid' },
    { id: '../home', style: 'solid' }, { id: 'missing', style: 'solid' },
  ]) {
    assert.throws(() => variantZip([pick]), RangeError);
    assert.throws(() => variantZip([{ id: 'home', style: 'outline' }, pick]), RangeError);
  }
});

test('Download all keeps the three style folders with original or customized SVGs', () => {
  for (const options of [undefined, custom]) {
    const files = ['outline', 'solid', 'two-tone'].flatMap((style) =>
      selectedFiles(names, style, options).map(([name, svg]) => [style + '/' + name, svg]),
    );
    verifyZip(catalogZip(options), files);
  }
});

test('All ZIP exports reject invalid global settings', () => {
  for (const options of [
    { size: 0 },
    { color: 'url(#paint)' },
    { strokeWidth: 4 },
    { opacity: -1 },
  ]) {
    assert.throws(() => selectionZip(['home'], 'outline', options), RangeError);
    assert.throws(() => variantZip([
      { id: 'home', style: 'outline' }, { id: 'home', style: 'solid' },
    ], options), RangeError);
    assert.throws(() => catalogZip(options), RangeError);
  }
});

test('Selection ZIP rejects empty or invalid selections and unknown styles', () => {
  for (const ids of [null, [], 'home', ['home', 'missing'], ['../home'], ['constructor']]) {
    assert.throws(() => selectionZip(ids, 'outline'), RangeError);
  }
  for (const style of [undefined, 'invalid']) {
    assert.throws(() => selectionZip(['home'], style), RangeError);
  }
});
