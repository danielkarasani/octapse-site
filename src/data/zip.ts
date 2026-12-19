// A minimal ZIP writer for the example-folder downloads (src/pages/[...lang]/samples/). Build time only: it runs in Node
// while Astro renders the static files and never ships to the browser. Zero dependencies: node:zlib gives
// deflate and CRC-32. Output is byte-for-byte reproducible (a fixed timestamp), so an unchanged folder
// gives an unchanged file and a cached download stays valid.
// Format: PKWARE APPNOTE 6.3.x, the subset every unzip tool reads: local headers, deflated data, a central
// directory and its end record. Names are UTF-8 (flag bit 11), so "Home & Family" or "Señor.md" survive.
import { crc32, deflateRawSync } from 'node:zlib';

export type ZipEntry = { path: string; data: Buffer };

// 2026-12-18 12:00 in MS-DOS form: the date the examples were written. Fixed on purpose (see above).
const DOS_TIME = (12 << 11) | (0 << 5) | 0;
const DOS_DATE = ((2026 - 1980) << 9) | (12 << 5) | 18;
const UTF8 = 1 << 11;

export function zip(entries: ZipEntry[]): Buffer {
  const parts: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const { path, data } of entries) {
    const name = Buffer.from(path, 'utf8');
    const packed = deflateRawSync(data, { level: 9 });
    const stored = packed.length >= data.length; // tiny files: deflate would only add bytes
    const body = stored ? data : packed;
    const crc = crc32(data);
    // Fields shared by the local header (from offset 4) and the central record (from offset 6).
    const common = (b: Buffer, at: number) => {
      b.writeUInt16LE(20, at); // version needed: 2.0
      b.writeUInt16LE(UTF8, at + 2);
      b.writeUInt16LE(stored ? 0 : 8, at + 4); // method: store or deflate
      b.writeUInt16LE(DOS_TIME, at + 6);
      b.writeUInt16LE(DOS_DATE, at + 8);
      b.writeUInt32LE(crc, at + 10);
      b.writeUInt32LE(body.length, at + 14);
      b.writeUInt32LE(data.length, at + 18);
      b.writeUInt16LE(name.length, at + 22);
    };
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    common(local, 4);
    parts.push(local, name, body);

    const record = Buffer.alloc(46);
    record.writeUInt32LE(0x02014b50, 0);
    record.writeUInt16LE(0x0314, 4); // made by: Unix, 2.0, so permissions below are read
    common(record, 6);
    record.writeUInt32LE((0o100644 << 16) >>> 0, 38); // a plain file, rw-r--r--
    record.writeUInt32LE(offset, 42);
    central.push(record, name);
    offset += local.length + name.length + body.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, dir, end]);
}
