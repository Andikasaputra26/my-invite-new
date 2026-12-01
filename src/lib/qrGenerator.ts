// Pure TypeScript ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level L, Versions 1-12)

const EC_CODEWORDS_L = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24];
const NUM_BLOCKS_L = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4];
const TOTAL_CODEWORDS = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466];
const ALIGNMENT_POS: number[][] = [
  [],
  [],
  [6, 18],
  [6, 22],
  [6, 26],
  [6, 30],
  [6, 34],
  [6, 22, 38],
  [6, 24, 42],
  [6, 26, 46],
  [6, 28, 50],
  [6, 30, 54],
  [6, 32, 58],
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], factor);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: Uint8Array, ecLen: number): Uint8Array {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(data.length + ecLen);
  res.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        res[i + j] ^= gfMul(gen[j], coef);
      }
    }
  }
  return res.slice(data.length);
}

function selectVersion(byteLen: number): number {
  for (let v = 1; v <= 12; v++) {
    const dataCodewords = TOTAL_CODEWORDS[v] - EC_CODEWORDS_L[v] * NUM_BLOCKS_L[v];
    const headerBits = 4 + (v <= 9 ? 8 : 16);
    const capacityBytes = Math.floor((dataCodewords * 8 - headerBits) / 8);
    if (byteLen <= capacityBytes) return v;
  }
  return 12;
}

function encodeDataCodewords(bytes: Uint8Array, version: number): Uint8Array {
  const totalData =
    TOTAL_CODEWORDS[version] - EC_CODEWORDS_L[version] * NUM_BLOCKS_L[version];
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, version <= 9 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);

  const maxBits = totalData * 8;
  const termLen = Math.min(4, maxBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const codewords = new Uint8Array(totalData);
  let idx = 0;
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let b = 0; b < 8; b++) val = (val << 1) | (bits[i + b] || 0);
    codewords[idx++] = val;
  }
  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (idx < totalData) {
    codewords[idx++] = padBytes[padIdx % 2];
    padIdx++;
  }
  return codewords;
}

function interleaveBlocks(data: Uint8Array, version: number): Uint8Array {
  const numBlocks = NUM_BLOCKS_L[version];
  const ecPerBlock = EC_CODEWORDS_L[version];
  const totalCw = TOTAL_CODEWORDS[version];
  const shortBlockDataLen = Math.floor(data.length / numBlocks);
  const numLongBlocks = data.length % numBlocks;

  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;

  for (let b = 0; b < numBlocks; b++) {
    const len = shortBlockDataLen + (b >= numBlocks - numLongBlocks ? 1 : 0);
    const block = data.slice(offset, offset + len);
    offset += len;
    dataBlocks.push(block);
    ecBlocks.push(rsRemainder(block, ecPerBlock));
  }

  const result = new Uint8Array(totalCw);
  let out = 0;
  const maxDataLen = shortBlockDataLen + (numLongBlocks > 0 ? 1 : 0);
  for (let i = 0; i < maxDataLen; i++) {
    for (let b = 0; b < numBlocks; b++) {
      if (i < dataBlocks[b].length) result[out++] = dataBlocks[b][i];
    }
  }
  for (let i = 0; i < ecPerBlock; i++) {
    for (let b = 0; b < numBlocks; b++) {
      result[out++] = ecBlocks[b][i];
    }
  }
  return result;
}

function buildMatrix(text: string): number[][] {
  const rawBytes = new TextEncoder().encode(text);
  const version = selectVersion(rawBytes.length);
  const maxBytes =
    TOTAL_CODEWORDS[version] -
    EC_CODEWORDS_L[version] * NUM_BLOCKS_L[version] -
    3;
  const bytes = rawBytes.slice(0, Math.max(1, maxBytes));

  const size = version * 4 + 17;
  const modules: number[][] = Array.from({ length: size }, () =>
    Array(size).fill(-1)
  );
  const isFunction: boolean[][] = Array.from({ length: size }, () =>
    Array(size).fill(false)
  );

  const setModule = (r: number, c: number, val: number, fn = true) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = val;
    if (fn) isFunction[r][c] = true;
  };

  const drawFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        const on =
          r >= 0 &&
          r <= 6 &&
          c >= 0 &&
          c <= 6 &&
          (r === 0 ||
            r === 6 ||
            c === 0 ||
            c === 6 ||
            (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setModule(rr, cc, on ? 1 : 0, true);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    const bit = i % 2 === 0 ? 1 : 0;
    if (!isFunction[6][i]) setModule(6, i, bit, true);
    if (!isFunction[i][6]) setModule(i, 6, bit, true);
  }

  // Alignment patterns
  const align = ALIGNMENT_POS[version];
  for (const r of align) {
    for (const c of align) {
      if (
        (r < 9 && c < 9) ||
        (r < 9 && c > size - 10) ||
        (r > size - 10 && c < 9)
      ) {
        continue;
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const on =
            Math.max(Math.abs(dr), Math.abs(dc)) === 2 || (dr === 0 && dc === 0);
          setModule(r + dr, c + dc, on ? 1 : 0, true);
        }
      }
    }
  }

  // Reserve format info + dark module
  for (let i = 0; i <= 8; i++) {
    if (!isFunction[8][i]) setModule(8, i, 0, true);
    if (!isFunction[i][8]) setModule(i, 8, 0, true);
  }
  for (let i = size - 8; i < size; i++) {
    if (!isFunction[8][i]) setModule(8, i, 0, true);
    if (!isFunction[i][8]) setModule(i, 8, 0, true);
  }
  setModule(size - 8, 8, 1, true);

  // Version info for >= 7
  if (version >= 7) {
    let rem = version;
    for (let i = 0; i < 12; i++) {
      rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    }
    const verBits = (version << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = (verBits >>> i) & 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setModule(a, b, bit, true);
      setModule(b, a, bit, true);
    }
  }

  // Place codewords
  const dataCw = encodeDataCodewords(bytes, version);
  const fullCw = interleaveBlocks(dataCw, version);
  const allBits: number[] = [];
  for (const cw of fullCw) {
    for (let b = 7; b >= 0; b--) allBits.push((cw >>> b) & 1);
  }

  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert;
      for (let lr = 0; lr < 2; lr++) {
        const c = right - lr;
        if (!isFunction[r][c]) {
          const bit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
          modules[r][c] = bit;
        }
      }
    }
    upward = !upward;
  }

  // Apply Mask 0 ((r + c) % 2 === 0) and write format info for ECC-L (01) + Mask 0 (000)
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!isFunction[r][c] && (r + c) % 2 === 0) {
        modules[r][c] ^= 1;
      }
    }
  }

  // Format bits for ECC-L (01) + Mask 0 (000) => 01000 => BCH + XOR 101010000010010 = 0x77c4 (30660)
  const formatBits = 0x77c4;
  for (let i = 0; i < 15; i++) {
    const bit = (formatBits >>> i) & 1;
    if (i < 6) modules[8][i] = bit;
    else if (i < 8) modules[8][i + 1] = bit;
    else modules[8][size - 15 + i] = bit;

    if (i < 8) modules[size - 1 - i][8] = bit;
    else if (i < 9) modules[15 - i][8] = bit;
    else modules[14 - i][8] = bit;
  }

  return modules;
}

export function generateQrSvgDataUri(content: string): string {
  const matrix = buildMatrix(content);
  const size = matrix.length;
  const quiet = 4;
  const total = size + quiet * 2;

  let pathData = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c] === 1) {
        pathData += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${pathData}" fill="#111827"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export function buildEmvQrisPayload(
  merchantId: string,
  orderId: string,
  amount: number
): string {
  const tag = (id: string, val: string) =>
    `${id}${String(val.length).padStart(2, "0")}${val}`;
  const body =
    tag("00", "01") +
    tag("01", "12") +
    tag("26", tag("00", "COM.KLIKQRIS.WWW") + tag("01", merchantId)) +
    tag("52", "5999") +
    tag("53", "360") +
    tag("54", String(Math.round(amount))) +
    tag("58", "ID") +
    tag("59", "UNDANGAN DIGITAL") +
    tag("60", "JAKARTA") +
    tag("62", tag("01", orderId)) +
    "6304";

  // CRC-16/CCITT-FALSE
  let crc = 0xffff;
  for (let i = 0; i < body.length; i++) {
    crc ^= body.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return body + crc.toString(16).toUpperCase().padStart(4, "0");
}
