import { parseFont, type MSDFFont } from "lettra";

export interface BakedLettraFont {
  font: MSDFFont;
  rgba: Uint8Array;
  width: number;
  height: number;
}

const ATLAS_WIDTH = 1024;
const ATLAS_HEIGHT = 512;
const CELL_SIZE = 64;
const COLS = ATLAS_WIDTH / CELL_SIZE; // 16 columns -> 16 * 8 = 128 slots
const FONT_SIZE = 38;
const DISTANCE_RANGE = 8;
const PADDING_X = 12;
const BASELINE_Y = 44;

const bakedCache = new Map<string, BakedLettraFont>();

/**
 * 1D squared Euclidean distance transform (Felzenszwalb & Huttenlocher, O(n)).
 */
function edt1d(f: Float32Array, n: number, d: Float32Array, v: Int32Array, z: Float32Array) {
  let k = 0;
  v[0] = 0;
  z[0] = -Infinity;
  z[1] = Infinity;

  for (let q = 1; q < n; q++) {
    let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    while (s <= z[k]) {
      k--;
      s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    }
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = Infinity;
  }

  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const dx = q - v[k];
    d[q] = dx * dx + f[v[k]];
  }
}

/**
 * Computes signed Euclidean distance field on an alpha mask buffer.
 * Positive values inside glyph (> 0.5), negative outside (< 0.5).
 */
function computeSdfGrid(mask: Uint8Array, w: number, h: number): Float32Array {
  const INF = 1e12;
  const n = w * h;
  const maxDim = Math.max(w, h);
  const f = new Float32Array(maxDim);
  const d = new Float32Array(maxDim);
  const v = new Int32Array(maxDim);
  const z = new Float32Array(maxDim + 1);

  const outerDistSq = new Float32Array(n);
  const innerDistSq = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const inside = mask[i] >= 128;
    outerDistSq[i] = inside ? 0 : INF;
    innerDistSq[i] = inside ? INF : 0;
  }

  const runEdt2d = (grid: Float32Array) => {
    for (let x = 0; x < w; x++) {
      for (let y = 0; y < h; y++) f[y] = grid[y * w + x];
      edt1d(f, h, d, v, z);
      for (let y = 0; y < h; y++) grid[y * w + x] = d[y];
    }
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) f[x] = grid[row + x];
      edt1d(f, w, d, v, z);
      for (let x = 0; x < w; x++) grid[row + x] = d[x];
    }
  };

  runEdt2d(outerDistSq);
  runEdt2d(innerDistSq);

  const signed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const outD = Math.sqrt(outerDistSq[i]);
    const inD = Math.sqrt(innerDistSq[i]);
    signed[i] = inD - outD;
  }
  return signed;
}

/**
 * Bakes an ASCII signed-distance-field atlas & MSDFFont descriptor compatible
 * with `lettra` and `lettra/three` (`wipe`, `scramble`, `createText`).
 */
export function getBakedLettraFont(
  fontFamily = '"Cormorant Garamond", Georgia, serif',
  fontWeight = "700"
): BakedLettraFont {
  const cacheKey = `${fontWeight}|${fontFamily}`;
  const existing = bakedCache.get(cacheKey);
  if (existing) return existing;

  const glyphs: Record<string, [number, number, number, number, number, number, number]> = {};
  const kerning: Record<string, number> = {};
  const rgba = new Uint8Array(ATLAS_WIDTH * ATLAS_HEIGHT * 4);

  // Fill background RGBA with 0 distance (fully outside)
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = 0;
    rgba[i + 1] = 0;
    rgba[i + 2] = 0;
    rgba[i + 3] = 255;
  }

  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_WIDTH;
  canvas.height = ATLAS_HEIGHT;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  if (ctx) {
    ctx.clearRect(0, 0, ATLAS_WIDTH, ATLAS_HEIGHT);
    ctx.fillStyle = "#ffffff";
    ctx.font = `${fontWeight} ${FONT_SIZE}px ${fontFamily}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    const chars: string[] = [];
    for (let code = 32; code <= 126; code++) {
      chars.push(String.fromCharCode(code));
    }

    chars.forEach((ch, idx) => {
      const col = idx % COLS;
      const row = Math.floor(idx / COLS);
      const cellX = col * CELL_SIZE;
      const cellY = row * CELL_SIZE;

      const measured = ctx.measureText(ch);
      const xadvance = Math.max(4, Math.round(measured.width * 10) / 10);

      if (ch === " ") {
        glyphs[ch] = [cellX, cellY, 0, 0, 0, 0, xadvance];
        return;
      }

      const glyphW = Math.min(
        CELL_SIZE - 2,
        Math.max(18, Math.ceil(measured.width) + PADDING_X * 2)
      );
      const glyphH = CELL_SIZE - 2;

      ctx.fillText(ch, cellX + PADDING_X, cellY + BASELINE_Y);
      glyphs[ch] = [cellX, cellY, glyphW, glyphH, -PADDING_X, 0, xadvance];
    });

    // Compute subtle kerning pairs for display characters
    const kernPairs = "AVAWATAYFafefofrfufyLTLYPaPePoQuTaTeToTrTuVaVeVoWaWeWoYaYeYo";
    for (let i = 0; i < kernPairs.length; i += 2) {
      const a = kernPairs[i];
      const b = kernPairs[i + 1];
      const wPair = ctx.measureText(a + b).width;
      const wSep = ctx.measureText(a).width + ctx.measureText(b).width;
      const diff = Math.round((wPair - wSep) * 10) / 10;
      if (Math.abs(diff) >= 0.4) {
        kerning[a + b] = diff;
      }
    }

    const imgData = ctx.getImageData(0, 0, ATLAS_WIDTH, ATLAS_HEIGHT).data;
    const alphaMask = new Uint8Array(ATLAS_WIDTH * ATLAS_HEIGHT);
    for (let i = 0; i < alphaMask.length; i++) {
      alphaMask[i] = imgData[i * 4 + 3];
    }

    const sdf = computeSdfGrid(alphaMask, ATLAS_WIDTH, ATLAS_HEIGHT);
    const invRange = 1 / (DISTANCE_RANGE * 2);

    for (let i = 0; i < sdf.length; i++) {
      const norm = Math.max(0, Math.min(1, 0.5 + sdf[i] * invRange));
      const v = Math.round(norm * 255);
      const o = i * 4;
      rgba[o] = v;
      rgba[o + 1] = v;
      rgba[o + 2] = v;
      rgba[o + 3] = 255;
    }
  }

  const font = parseFont({
    name: fontFamily,
    size: FONT_SIZE,
    lineHeight: Math.round(FONT_SIZE * 1.25),
    base: BASELINE_Y,
    distanceRange: DISTANCE_RANGE,
    atlas: { width: ATLAS_WIDTH, height: ATLAS_HEIGHT },
    glyphs,
    kerning,
  });

  const result: BakedLettraFont = {
    font,
    rgba,
    width: ATLAS_WIDTH,
    height: ATLAS_HEIGHT,
  };
  bakedCache.set(cacheKey, result);
  return result;
}
