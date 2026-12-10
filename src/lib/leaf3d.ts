import * as THREE from "three";

export type LeafPaletteVariant = "autumn" | "crimson" | "gold" | "teal";
export type LeafFontStyle = "serif" | "script" | "sans";

/**
 * Builds a subtly cupped, S-curved 3D leaf blade geometry with smooth vertex normals
 * so directional light highlights the curve from every angle.
 */
export function createCurvedLeafGeometry(
  width = 2.6,
  height = 3.4,
  segW = 20,
  segH = 26,
  curlStrength = 0.34
): THREE.PlaneGeometry {
  const geo = new THREE.PlaneGeometry(width, height, segW, segH);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (width * 0.5); // -1..1
    const ny = y / (height * 0.5); // -1..1 (bottom to top)

    // Longitudinal S-arch + natural tip bend + slight lateral cup along midrib
    const arch = Math.sin(ny * Math.PI * 0.85) * curlStrength;
    const cup = (nx * nx) * curlStrength * 0.55;
    const twist = nx * ny * curlStrength * 0.32;

    pos.setZ(i, arch - cup + twist);
  }

  geo.computeVertexNormals();
  return geo;
}

function traceLeafSilhouette(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Diagonal organic pointed leaf silhouette with a delicate petiole stem at top-left
  ctx.beginPath();
  // Stem start (top-left) -> blade tip (bottom-right)
  ctx.moveTo(w * 0.14, h * 0.11);
  // Subtle stem thickening into upper blade edge with organic wave
  ctx.bezierCurveTo(w * 0.32, h * 0.14, w * 0.54, h * 0.08, w * 0.72, h * 0.24);
  ctx.bezierCurveTo(w * 0.86, h * 0.38, w * 0.9, h * 0.62, w * 0.88, h * 0.88);
  // Lower edge sweeping back to base
  ctx.bezierCurveTo(w * 0.64, h * 0.88, w * 0.4, h * 0.84, w * 0.24, h * 0.68);
  ctx.bezierCurveTo(w * 0.08, h * 0.52, w * 0.12, h * 0.28, w * 0.14, h * 0.11);
  ctx.closePath();
}

const PALETTE_STOPS: Record<LeafPaletteVariant, [string, string, string]> = {
  autumn: ["#FFB703", "#FF5722", "#B71C1C"],
  crimson: ["#FB7185", "#E11D48", "#881337"],
  gold: ["#FDE68A", "#F59E0B", "#B45309"],
  teal: ["#A8DADC", "#76ABAE", "#2C5E61"],
};

export function createLeafTexture({
  variant = "autumn",
  size = 512,
  coupleText,
  fontStyle = "serif",
  subtitleText,
}: {
  variant?: LeafPaletteVariant;
  size?: number;
  coupleText?: string;
  fontStyle?: LeafFontStyle;
  subtitleText?: string;
}): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const [cLight, cMid, cDeep] = PALETTE_STOPS[variant];

    // Draw slender curved petiole stem extending to top-left corner
    ctx.strokeStyle = cDeep;
    ctx.lineWidth = size * 0.012;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(size * 0.04, size * 0.03);
    ctx.quadraticCurveTo(size * 0.1, size * 0.07, size * 0.16, size * 0.14);
    ctx.stroke();

    // Clip to botanical leaf blade
    ctx.save();
    traceLeafSilhouette(ctx, size, size);
    ctx.clip();

    // Painterly directional base gradient
    const grad = ctx.createLinearGradient(size * 0.14, size * 0.12, size * 0.88, size * 0.88);
    grad.addColorStop(0, cLight);
    grad.addColorStop(0.5, cMid);
    grad.addColorStop(1, cDeep);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle painterly color variation patches (no harsh uniform flat plastic look)
    const patchColors = [
      "rgba(255, 224, 130, 0.28)",
      "rgba(139, 0, 0, 0.22)",
      "rgba(255, 87, 34, 0.25)",
      "rgba(239, 232, 221, 0.14)",
    ];
    for (let i = 0; i < 14; i++) {
      const px = size * (0.2 + ((i * 37) % 62) / 100);
      const py = size * (0.2 + ((i * 53) % 62) / 100);
      const pr = size * (0.1 + ((i * 17) % 14) / 100);
      const rg = ctx.createRadialGradient(px, py, 0, px, py, pr);
      rg.addColorStop(0, patchColors[i % patchColors.length]);
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.fillRect(px - pr, py - pr, pr * 2, pr * 2);
    }

    // Central curved midrib vein
    ctx.strokeStyle = "rgba(48, 22, 16, 0.42)";
    ctx.lineWidth = size * 0.008;
    ctx.beginPath();
    ctx.moveTo(size * 0.15, size * 0.13);
    ctx.quadraticCurveTo(size * 0.48, size * 0.46, size * 0.87, size * 0.87);
    ctx.stroke();

    // Lateral branching veins
    ctx.lineWidth = size * 0.0038;
    ctx.strokeStyle = "rgba(48, 22, 16, 0.28)";
    const veinPairs = [0.28, 0.4, 0.52, 0.64, 0.74];
    veinPairs.forEach((t, idx) => {
      const mx = size * (0.15 + t * 0.7);
      const my = size * (0.13 + t * 0.72);
      const spread = size * (0.16 - idx * 0.015);
      // Upper-right vein
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.quadraticCurveTo(mx + spread * 0.65, my - spread * 0.25, mx + spread, my - spread * 0.65);
      ctx.stroke();
      // Lower-left vein
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.quadraticCurveTo(mx - spread * 0.25, my + spread * 0.65, mx - spread * 0.65, my + spread);
      ctx.stroke();
    });

    // Optional crisp editorial typography printed onto the curved hero leaf
    if (coupleText) {
      const safeText = (coupleText || "Arga & Kinanti").trim().slice(0, 26);
      ctx.save();
      ctx.translate(size * 0.51, size * 0.51);
      ctx.rotate(-0.08);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      // Soft warm shadow for crisp contrast against bright orange/crimson gradients
      ctx.shadowColor = "rgba(48, 24, 18, 0.42)";
      ctx.shadowBlur = size * 0.025;
      ctx.shadowOffsetY = size * 0.006;

      const fontMap: Record<LeafFontStyle, string> = {
        serif: '"Cormorant Garamond", Georgia, serif',
        script: '"Great Vibes", cursive',
        sans: '"Plus Jakarta Sans", system-ui, sans-serif',
      };

      const fontSize =
        fontStyle === "script"
          ? safeText.length > 16
            ? size * 0.088
            : size * 0.112
          : safeText.length > 16
          ? size * 0.072
          : size * 0.09;

      ctx.fillStyle = "#EFE8DD";
      ctx.font = `${fontStyle === "sans" ? "800" : "700"} ${fontSize}px ${fontMap[fontStyle]}`;
      ctx.fillText(safeText, 0, subtitleText ? -size * 0.025 : 0, size * 0.56);

      if (subtitleText) {
        ctx.font = `600 ${size * 0.028}px "Plus Jakarta Sans", system-ui, sans-serif`;
        ctx.fillStyle = "rgba(239, 232, 221, 0.9)";
        ctx.fillText(subtitleText, 0, size * 0.065, size * 0.48);
      }

      ctx.restore();
    }

    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
