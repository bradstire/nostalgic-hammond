// Pixel size of an image under public/, read from the file header at build time (JPEG and PNG).
// Returns null for a remote URL, a missing file or another format, so callers can leave the tags out.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map<string, { width: number; height: number } | null>();

export function imgSize(path: string): { width: number; height: number } | null {
  if (!path || /^https?:\/\//.test(path)) return null;
  const clean = path.split('?')[0];
  if (cache.has(clean)) return cache.get(clean)!;
  let out: { width: number; height: number } | null = null;
  try {
    const file = join(process.cwd(), 'public', clean);
    if (existsSync(file)) {
      const b = readFileSync(file);
      if (b.length > 24 && b[0] === 0x89 && b.toString('latin1', 1, 4) === 'PNG') {
        out = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
      } else if (b[0] === 0xff && b[1] === 0xd8) {
        let i = 2;
        while (i + 9 < b.length) {
          if (b[i] !== 0xff) { i++; continue; }
          const m = b[i + 1];
          if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
            out = { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
            break;
          }
          if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
          i += 2 + b.readUInt16BE(i + 2);
        }
      }
    }
  } catch { out = null; }
  cache.set(clean, out);
  return out;
}
