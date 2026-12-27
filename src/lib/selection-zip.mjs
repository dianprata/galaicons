import { getIcon, names, styles } from '../index.mjs';

const encoder = new TextEncoder();
const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let i = 0; i < 8; i++) n = (n >>> 1) ^ (n & 1 ? 0xedb88320 : 0);
  return n;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
  return (crc ^ 0xffffffff) >>> 0;
}

/** @typedef {Parameters<typeof getIcon>[2]} IconOptions */

function svgEntry(id, style, options, folder = '') {
  // Validate the icon, style and options before constructing the file path.
  const data = encoder.encode(getIcon(id, style, options) + '\n');
  return { name: encoder.encode(folder + id + '.svg'), data, crc: crc32(data), offset: 0 };
}

/**
 * Store one copy of each selected SVG in a flat ZIP, including when the catalog runs offline.
 * @param {readonly string[]} ids
 * @param {string} style
 * @param {IconOptions} [options]
 * @returns {ArrayBuffer}
 */
export function selectionZip(ids, style, options) {
  if (!Array.isArray(ids) || !ids.length) throw new RangeError('Select at least one icon.');
  if (!styles.includes(style)) throw new RangeError('Unknown icon style.');
  return writeZip([...new Set(ids)].map((id) => svgEntry(id, style, options)));
}

/**
 * Match the folder layout and icon order of the original Download all archive.
 * @param {IconOptions} [options]
 * @returns {ArrayBuffer}
 */
export function catalogZip(options) {
  return writeZip(
    styles.flatMap((style) => names.map((id) => svgEntry(id, style, options, style + '/'))),
  );
}

function writeZip(files) {
  // ZIP32 uses a 30-byte local header, a 46-byte directory entry and a 22-byte footer.
  const length = files.reduce(
    (n, file) => n + 30 + 46 + 2 * file.name.length + file.data.length,
    22,
  );
  if (files.length >= 0xffff || length >= 0xffffffff)
    throw new RangeError('Selection is too large.');
  const buffer = new ArrayBuffer(length);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  let cursor = 0;
  function u16(value) {
    view.setUint16(cursor, value, true);
    cursor += 2;
  }
  function u32(value) {
    view.setUint32(cursor, value, true);
    cursor += 4;
  }
  function write(data) {
    bytes.set(data, cursor);
    cursor += data.length;
  }

  function header(file) {
    u16(20); // ZIP 2.0
    u16(0x800); // UTF-8
    u16(0); // STORE keeps the small SVG files uncompressed.
    u16(0);
    u16(33); // Fixed DOS date of 1980-01-01 for reproducible output.
    u32(file.crc);
    u32(file.data.length);
    u32(file.data.length);
    u16(file.name.length);
    u16(0); // No extra fields.
  }

  for (const file of files) {
    file.offset = cursor;
    u32(0x04034b50);
    header(file);
    write(file.name);
    write(file.data);
  }
  const directory = cursor;
  for (const file of files) {
    u32(0x02014b50);
    u16(20); // Version made by.
    header(file);
    cursor += 10; // Zero-filled comment length, disk number and file attributes.
    u32(file.offset);
    write(file.name);
  }
  const directorySize = cursor - directory;
  u32(0x06054b50);
  u32(0); // Single disk.
  u16(files.length);
  u16(files.length);
  u32(directorySize);
  u32(directory);
  u16(0); // No archive comment.
  return buffer;
}
