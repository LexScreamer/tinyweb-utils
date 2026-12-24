/**
 * Classic CRC32 for strings (UTF-8 bytes), returns 8-char hex.
 * Zero dependencies, ~1μs for short strings.
 */

const TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

/** @param {string} text any string; UTF-8 bytes are hashed */
export function crc32(text) {
  const bytes = new TextEncoder().encode(String(text));
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  const value = (crc ^ 0xffffffff) >>> 0;
  return value.toString(16).padStart(8, '0');
}
