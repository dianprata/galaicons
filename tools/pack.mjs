// ZIP with fixed timestamps so two builds with identical inputs produce identical output.
import { crc32, deflateRawSync } from 'node:zlib';
const u16 = n => { const b=Buffer.alloc(2); b.writeUInt16LE(n); return b; };
const u32 = n => { const b=Buffer.alloc(4); b.writeUInt32LE(n); return b; };
export function pack(files) {
  const chunks=[], directory=[];
  let start = 0;
  for (const [name, content] of files) {
    const filename = Buffer.from(name), src = Buffer.from(content);
    const data = deflateRawSync(src, {level:9});
    const fields = [u16(20),u16(0x800),u16(8),u16(0),u16(33),u32(crc32(src)),
      u32(data.length),u32(src.length),u16(filename.length),u16(0)];
    const blob = Buffer.concat([u32(0x04034b50), ...fields, filename, data]);
    chunks.push(blob);
    directory.push(Buffer.concat([u32(0x02014b50),u16(20), ...fields,u16(0),u16(0),u16(0),u32(0),u32(start),filename]));
    start += blob.length;
  }
  const dir = Buffer.concat(directory);
  return Buffer.concat([...chunks,dir,u32(0x06054b50),u16(0),u16(0),
    u16(directory.length),u16(directory.length),u32(dir.length),u32(start),u16(0)]);
}
