export interface DioramaLayerUrls {
  /** Layer 0: Seamless sky + horizon + boat-free river backplate */
  skyBackplate: string;
  /** Layer 0B: Feathered upper clouds layer for slow independent sky drift */
  cloudsOverlay: string;
  /** Layer 1: Historic fort, green tiered hill, city skyline, parliament & tall tower */
  midHorizon: string;
  /** Layer 2: Center mangrove forest & right sweeping sea beach */
  mangrovesBeach: string;
  /** Layer 2B: Softly feathered sunlit mangrove top canopy for subtle breeze sway */
  mangroveCanopy: string;
  /** Layer 3: Seamless boat-free river water plane */
  riverClean: string;
  /** Layer 4A: Small boat + passengers cutout (drifts opposite direction) */
  smallBoat: string;
  /** Layer 4B: Large boat + standing boatman + bamboo pole + passenger as ONE unified group */
  largeBoat: string;
  /** Layer 5A: Foreground bottom-right meadow, path, village house, farmer, cow & banana leaves */
  foregroundVillage: string;
  /** Layer 5B: Right-edge tall coconut palm crowns for gentle breeze sway */
  rightPalmCanopy: string;
  /** Layer 5C: Top-left overhanging sunlit leaves for gentle breeze sway */
  topLeftLeaves: string;
  /** Layer 5D: Bottom-left water hyacinth foreground cluster */
  bottomLeftHyacinth: string;
  /** Revokes all generated object URLs cleanly on unmount */
  dispose: () => void;
}

type Pt = readonly [number, number];

const WORK_W = 1800;
const WORK_H = 600;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function createCanvas(w = WORK_W, h = WORK_H): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function tracePolygon(ctx: CanvasRenderingContext2D, pts: readonly Pt[], w: number, h: number) {
  if (pts.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0] * w, pts[0][1] * h);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0] * w, pts[i][1] * h);
  }
  ctx.closePath();
}

/**
 * Seamlessly erases masked objects (boats, boatman, pole, tower) by synthesizing
 * row-by-row horizontal reflections/water/sky from adjacent unmasked pixels.
 * Uses mirrored strip sampling + smoothstep crossfade so natural water ripples
 * and sky gradients continue organically with zero flat stretching or ghosting.
 */
function inpaintMaskHorizontally(
  targetCtx: CanvasRenderingContext2D,
  maskCanvas: HTMLCanvasElement,
  sampleBandPx = 22,
  edgeFeatherPx = 4,
) {
  const w = targetCtx.canvas.width;
  const h = targetCtx.canvas.height;
  const img = targetCtx.getImageData(0, 0, w, h);
  const src = new Uint8ClampedArray(img.data);
  const dst = img.data;
  const mData = maskCanvas.getContext('2d')!.getImageData(0, 0, w, h).data;

  for (let y = 0; y < h; y++) {
    const rowOff = y * w;
    let x = 0;
    while (x < w) {
      if (mData[(rowOff + x) * 4 + 3] <= 12) {
        x++;
        continue;
      }

      const spanStart = x;
      while (x < w && mData[(rowOff + x) * 4 + 3] > 12) {
        x++;
      }
      const spanEnd = x - 1;
      const spanLen = Math.max(1, spanEnd - spanStart + 1);

      const leftAnchor = Math.max(0, spanStart - 2);
      const rightAnchor = Math.min(w - 1, spanEnd + 2);

      for (let px = spanStart; px <= spanEnd; px++) {
        const maskAlpha = mData[(rowOff + px) * 4 + 3] / 255;
        const distL = px - spanStart;
        const distR = spanEnd - px;
        const t = smoothstep(0, 1, distL / spanLen);

        // Mirrored periodic offset into adjacent texture band for organic ripple continuity
        const period = Math.max(6, sampleBandPx);
        const modL = distL % (period * 2);
        const offL = modL < period ? modL : period * 2 - 1 - modL;
        const modR = distR % (period * 2);
        const offR = modR < period ? modR : period * 2 - 1 - modR;

        const sxL = Math.max(0, leftAnchor - offL);
        const sxR = Math.min(w - 1, rightAnchor + offR);

        const idxL = (rowOff + sxL) * 4;
        const idxR = (rowOff + sxR) * 4;
        const idxD = (rowOff + px) * 4;

        // Soft edge blend at span boundaries
        const edgeFade =
          Math.min(1, (distL + 1) / edgeFeatherPx) *
          Math.min(1, (distR + 1) / edgeFeatherPx);
        const blend = Math.min(1, maskAlpha * (0.45 + 0.55 * edgeFade));

        const r = src[idxL] * (1 - t) + src[idxR] * t;
        const g = src[idxL + 1] * (1 - t) + src[idxR + 1] * t;
        const b = src[idxL + 2] * (1 - t) + src[idxR + 2] * t;

        dst[idxD] = Math.round(src[idxD] * (1 - blend) + r * blend);
        dst[idxD + 1] = Math.round(src[idxD + 1] * (1 - blend) + g * blend);
        dst[idxD + 2] = Math.round(src[idxD + 2] * (1 - blend) + b * blend);
      }
    }
  }

  targetCtx.putImageData(img, 0, 0);
}

/**
 * Vertically extends clean sky pixels slightly downward behind skyline landmarks
 * (fort domes, hill crest, parliament roofline) in Layer 0 so moving Layer 1
 * over Layer 0 never reveals a duplicate roofline or double dome.
 */
function extendSkyDownBehindSkyline(
  targetCtx: CanvasRenderingContext2D,
  skylineProfile: readonly Pt[],
  depthDownFrac = 0.085,
) {
  const w = targetCtx.canvas.width;
  const h = targetCtx.canvas.height;
  const img = targetCtx.getImageData(0, 0, w, h);
  const src = new Uint8ClampedArray(img.data);
  const dst = img.data;
  const depthPx = Math.round(depthDownFrac * h);

  // Build per-column top-of-silhouette Y from polyline
  const topY = new Float32Array(w).fill(h);
  for (let i = 0; i < skylineProfile.length - 1; i++) {
    const [x0f, y0f] = skylineProfile[i];
    const [x1f, y1f] = skylineProfile[i + 1];
    const x0 = Math.max(0, Math.min(w - 1, Math.round(x0f * w)));
    const x1 = Math.max(0, Math.min(w - 1, Math.round(x1f * w)));
    const dx = Math.max(1, x1 - x0);
    for (let x = x0; x <= x1; x++) {
      const t = (x - x0) / dx;
      topY[x] = (y0f * (1 - t) + y1f * t) * h;
    }
  }

  for (let x = 0; x < w; x++) {
    const crestY = Math.round(topY[x]);
    if (crestY >= h - 2 || crestY < 6) continue;

    // Sample clean sky pixel just above the landmark crest
    const sampleY = Math.max(2, crestY - 10);
    const sampleIdx = (sampleY * w + x) * 4;
    const sr = src[sampleIdx];
    const sg = src[sampleIdx + 1];
    const sb = src[sampleIdx + 2];

    const startY = Math.max(0, crestY - 3);
    const endY = Math.min(h - 1, crestY + depthPx);

    for (let y = startY; y <= endY; y++) {
      const prog = (y - startY) / Math.max(1, endY - startY);
      // Full sky replace near crest, smoothly fading back into original lower texture
      const alpha = 1 - smoothstep(0.55, 1.0, prog);
      const dIdx = (y * w + x) * 4;
      dst[dIdx] = Math.round(src[dIdx] * (1 - alpha) + sr * alpha);
      dst[dIdx + 1] = Math.round(src[dIdx + 1] * (1 - alpha) + sg * alpha);
      dst[dIdx + 2] = Math.round(src[dIdx + 2] * (1 - alpha) + sb * alpha);
    }
  }

  targetCtx.putImageData(img, 0, 0);
}

/**
 * Extracts a clean alpha-masked layer from a source canvas using a provided
 * mask-drawing callback and optional soft blur feathering.
 */
function extractMaskedLayer(
  source: HTMLCanvasElement,
  drawMask: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  blurPx = 2,
): HTMLCanvasElement {
  const w = source.width;
  const h = source.height;
  const maskCanvas = createCanvas(w, h);
  const mCtx = maskCanvas.getContext('2d')!;
  if (blurPx > 0) {
    mCtx.filter = `blur(${blurPx}px)`;
  }
  drawMask(mCtx, w, h);
  mCtx.filter = 'none';

  const out = createCanvas(w, h);
  const oCtx = out.getContext('2d')!;
  oCtx.drawImage(maskCanvas, 0, 0);
  oCtx.globalCompositeOperation = 'source-in';
  oCtx.drawImage(source, 0, 0);
  oCtx.globalCompositeOperation = 'source-over';
  return out;
}

function canvasToBlobUrl(canvas: HTMLCanvasElement, mime = 'image/webp', quality = 0.92): Promise<string> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          // Fallback to PNG if webp blob fails
          canvas.toBlob((pngBlob) => {
            if (!pngBlob) {
              reject(new Error('Failed to encode diorama layer'));
              return;
            }
            resolve(URL.createObjectURL(pngBlob));
          }, 'image/png');
          return;
        }
        resolve(URL.createObjectURL(blob));
      },
      mime,
      quality,
    );
  });
}

// ============================================================================
// PIXEL-MEASURED COORDINATES FOR /assets/aistudio/hero-bangladesh-diorama.webp (1800x600)
// ============================================================================

/** Tight silhouette of the large boat hull, bamboo cabin, awning, passenger & oar */
const LARGE_BOAT_HULL_PTS: readonly Pt[] = [
  [0.231, 0.752], // left bow tip
  [0.252, 0.757], // deck approaching boatman
  [0.273, 0.766], // behind boatman
  [0.285, 0.765], // front of bamboo chhoi
  [0.292, 0.728], // arched cabin front-top
  [0.312, 0.719], // cabin peak left
  [0.336, 0.720], // cabin peak right
  [0.343, 0.708], // rear awning front-top
  [0.376, 0.707], // rear awning roof right
  [0.388, 0.725], // awning edge right
  [0.388, 0.758], // passenger back / stern deck
  [0.405, 0.745], // right stern tip
  [0.407, 0.754], // outer stern tip
  [0.397, 0.779], // upper stern curve
  [0.409, 0.820], // rudder oar tip in water
  [0.403, 0.823], // rudder oar underside
  [0.391, 0.795], // stern lower curve
  [0.382, 0.816], // lower right hull
  [0.358, 0.835], // right keel
  [0.304, 0.838], // center keel
  [0.264, 0.834], // left keel
  [0.249, 0.808], // bow underside curve
];

/** Standing boatman contour (conical mathal hat, white kurta, arms, lungi, feet) */
const BOATMAN_PTS: readonly Pt[] = [
  [0.265, 0.635], // conical hat peak
  [0.274, 0.654], // hat right brim
  [0.269, 0.662], // neck right
  [0.274, 0.676], // right shoulder / sleeve
  [0.277, 0.697], // right hand holding pole
  [0.270, 0.716], // upper lungi right
  [0.269, 0.764], // right leg
  [0.268, 0.781], // right foot on deck
  [0.256, 0.780], // left foot on deck
  [0.256, 0.722], // left lungi
  [0.256, 0.674], // left sleeve
  [0.260, 0.660], // neck left
  [0.256, 0.654], // hat left brim
];

/** Tight contour of the small boat with 4 seated passengers & awning */
const SMALL_BOAT_PTS: readonly Pt[] = [
  [0.537, 0.751], // left bow tip
  [0.552, 0.748], // left hull edge
  [0.553, 0.719], // left canopy post top
  [0.588, 0.721], // right canopy post top
  [0.591, 0.749], // right hull edge
  [0.602, 0.753], // right stern tip
  [0.594, 0.774], // right waterline
  [0.570, 0.781], // center hull bottom
  [0.545, 0.773], // left waterline
];

/** Historic fort, tiered hill, distant city, Parliament building & tall tower skyline */
const HORIZON_LANDMARKS_POLY: readonly Pt[] = [
  [0.0, 0.67],
  [0.0, 0.39],
  [0.014, 0.39],
  [0.018, 0.352], // fort left turret
  [0.032, 0.352],
  [0.037, 0.39],
  [0.089, 0.39],
  [0.095, 0.272], // fort tall central dome
  [0.114, 0.272],
  [0.120, 0.388],
  [0.204, 0.392],
  [0.211, 0.342], // fort right turret
  [0.224, 0.342],
  [0.229, 0.405],
  [0.236, 0.42],
  [0.278, 0.39],
  [0.326, 0.356], // tiered green hill crest
  [0.356, 0.356],
  [0.415, 0.418],
  [0.462, 0.435],
  [0.485, 0.425],
  [0.512, 0.41], // distant city left
  [0.564, 0.412],
  [0.57, 0.382],
  [0.606, 0.352],
  [0.642, 0.336], // parliament roofline
  [0.668, 0.358],
  [0.716, 0.385],
  [0.724, 0.455],
  [0.733, 0.455], // tight tower shaft left
  [0.734, 0.312],
  [0.728, 0.28], // tall tower pod left
  [0.737, 0.172], // tall tower spire tip
  [0.746, 0.28], // tall tower pod right
  [0.740, 0.312], // tight tower shaft right
  [0.741, 0.445],
  [0.768, 0.405],
  [0.865, 0.385],
  [0.945, 0.365], // far right city skyline
  [1.0, 0.365],
  [1.0, 0.64],
  [0.0, 0.67],
];

/** Skyline crest curve for gentle downward sky extension behind Layer 1 */
const SKYLINE_CREST_LINE: readonly Pt[] = [
  [0.0, 0.355],
  [0.088, 0.355],
  [0.104, 0.28],
  [0.122, 0.355],
  [0.218, 0.345],
  [0.238, 0.42],
  [0.342, 0.36],
  [0.425, 0.428],
  [0.515, 0.42],
  [0.568, 0.395],
  [0.642, 0.342],
  [0.715, 0.395],
  [0.737, 0.455],
  [0.86, 0.395],
  [1.0, 0.375],
];

/** Midground center mangrove forest + sweeping right sea beach */
const MANGROVES_AND_BEACH_POLY: readonly Pt[] = [
  [0.425, 0.685],
  [0.445, 0.615],
  [0.482, 0.565],
  [0.518, 0.495],
  [0.578, 0.478],
  [0.648, 0.485],
  [0.725, 0.482],
  [0.768, 0.472],
  [0.835, 0.465],
  [0.92, 0.46],
  [1.0, 0.46],
  [1.0, 0.72],
  [0.82, 0.72],
  [0.74, 0.715],
  [0.61, 0.712],
  [0.49, 0.702],
  [0.425, 0.685],
];

/** Clean river water plane (below fort/hill/mangrove shorelines, above foreground grass) */
const RIVER_PLANE_POLY: readonly Pt[] = [
  [0.0, 0.62],
  [0.44, 0.625],
  [0.48, 0.678],
  [0.75, 0.692],
  [0.84, 0.715],
  [0.82, 0.83],
  [0.64, 0.90],
  [0.40, 1.0],
  [0.0, 1.0],
];

/** Foreground bottom-right village grass, path, farmer, walking villager, cow, house & banana leaves */
const FOREGROUND_VILLAGE_POLY: readonly Pt[] = [
  [0.378, 1.0],
  [0.448, 0.952],
  [0.525, 0.918],
  [0.605, 0.876],
  [0.678, 0.842],
  [0.722, 0.818],
  [0.734, 0.76],
  [0.742, 0.702],
  [0.778, 0.678],
  [0.818, 0.692],
  [0.835, 0.652],
  [0.872, 0.648],
  [0.91, 0.668],
  [0.952, 0.645],
  [1.0, 0.645],
  [1.0, 1.0],
];

/** Top-left overhanging sunlit foliage branch */
const TOP_LEFT_LEAVES_POLY: readonly Pt[] = [
  [0.0, 0.0],
  [0.158, 0.0],
  [0.152, 0.088],
  [0.132, 0.138],
  [0.095, 0.148],
  [0.072, 0.205],
  [0.036, 0.252],
  [0.0, 0.262],
];

/** Bottom-left foreground water hyacinth cluster */
const BOTTOM_LEFT_HYACINTH_POLY: readonly Pt[] = [
  [0.0, 0.775],
  [0.075, 0.786],
  [0.125, 0.828],
  [0.138, 0.885],
  [0.105, 0.945],
  [0.075, 1.0],
  [0.0, 1.0],
];

/**
 * Generates all crisp, feathered, ghost-free 3D diorama layers directly from
 * the exact loaded `/assets/aistudio/image_b0985c02.png` artwork.
 */
export async function prepareDioramaLayers(img: HTMLImageElement): Promise<DioramaLayerUrls> {
  // 1. Draw full source image onto working canvas
  const sourceCanvas = createCanvas();
  const sCtx = sourceCanvas.getContext('2d')!;
  sCtx.drawImage(img, 0, 0, WORK_W, WORK_H);

  // 2. Build clean boat-free canvas (erasing large boat + boatman + pole + small boat)
  const cleanRiverBase = createCanvas();
  const cCtx = cleanRiverBase.getContext('2d')!;
  cCtx.drawImage(sourceCanvas, 0, 0);

  // 2A. Erase standing boatman (tight 2.7%-wide band for invisible horizontal synthesis)
  const boatmanEraseMask = createCanvas();
  const bmCtx = boatmanEraseMask.getContext('2d')!;
  bmCtx.fillStyle = '#fff';
  bmCtx.filter = 'blur(2.5px)';
  tracePolygon(bmCtx, BOATMAN_PTS, WORK_W, WORK_H);
  bmCtx.fill();
  bmCtx.lineWidth = 10;
  bmCtx.strokeStyle = '#fff';
  bmCtx.stroke();
  bmCtx.filter = 'none';
  inpaintMaskHorizontally(cCtx, boatmanEraseMask, 16, 4);

  // 2B. Erase diagonal bamboo pole (tight diagonal corridor)
  const poleEraseMask = createCanvas();
  const pCtx = poleEraseMask.getContext('2d')!;
  pCtx.strokeStyle = '#fff';
  pCtx.lineCap = 'round';
  pCtx.lineWidth = 13;
  pCtx.filter = 'blur(2px)';
  pCtx.beginPath();
  pCtx.moveTo(0.224 * WORK_W, 0.770 * WORK_H);
  pCtx.lineTo(0.314 * WORK_W, 0.612 * WORK_H);
  pCtx.stroke();
  pCtx.filter = 'none';
  inpaintMaskHorizontally(cCtx, poleEraseMask, 14, 3);

  // 2C. Erase large boat hull + cabins + rear oar + dark shadow reflection beneath keel
  const largeBoatEraseMask = createCanvas();
  const lbCtx = largeBoatEraseMask.getContext('2d')!;
  lbCtx.fillStyle = '#fff';
  lbCtx.strokeStyle = '#fff';
  lbCtx.lineWidth = 12;
  lbCtx.lineJoin = 'round';
  lbCtx.filter = 'blur(3.5px)';
  tracePolygon(lbCtx, LARGE_BOAT_HULL_PTS, WORK_W, WORK_H);
  lbCtx.fill();
  lbCtx.stroke();
  // Also gently erase the dark hull reflection band immediately below the keel (above foreground hyacinths)
  lbCtx.beginPath();
  lbCtx.ellipse(0.322 * WORK_W, 0.844 * WORK_H, 0.068 * WORK_W, 0.017 * WORK_H, 0, 0, Math.PI * 2);
  lbCtx.fill();
  lbCtx.filter = 'none';
  inpaintMaskHorizontally(cCtx, largeBoatEraseMask, 34, 6);

  // 2D. Erase small boat + its water shadow completely
  const smallBoatEraseMask = createCanvas();
  const sbCtx = smallBoatEraseMask.getContext('2d')!;
  sbCtx.fillStyle = '#fff';
  sbCtx.strokeStyle = '#fff';
  sbCtx.lineWidth = 10;
  sbCtx.lineJoin = 'round';
  sbCtx.filter = 'blur(3px)';
  tracePolygon(sbCtx, SMALL_BOAT_PTS, WORK_W, WORK_H);
  sbCtx.fill();
  sbCtx.stroke();
  sbCtx.beginPath();
  sbCtx.ellipse(0.570 * WORK_W, 0.788 * WORK_H, 0.028 * WORK_W, 0.013 * WORK_H, 0, 0, Math.PI * 2);
  sbCtx.fill();
  sbCtx.filter = 'none';
  inpaintMaskHorizontally(cCtx, smallBoatEraseMask, 20, 5);

  // 3. Build Layer 0: Seamless Sky + Boat-Free Backplate (also erase tower & soften rooflines in sky band)
  const skyBackplateCanvas = createCanvas();
  const skyCtx = skyBackplateCanvas.getContext('2d')!;
  skyCtx.drawImage(cleanRiverBase, 0, 0);

  // Erase tall observation tower from Layer 0 so Layer 1's tower floats cleanly against drifting blue sky
  const towerEraseMask = createCanvas();
  const twCtx = towerEraseMask.getContext('2d')!;
  twCtx.fillStyle = '#fff';
  twCtx.filter = 'blur(2.5px)';
  twCtx.fillRect(0.724 * WORK_W, 0.168 * WORK_H, 0.026 * WORK_W, 0.312 * WORK_H);
  twCtx.filter = 'none';
  inpaintMaskHorizontally(skyCtx, towerEraseMask, 20, 5);

  // Softly fill top-left overhanging foliage corner in Layer 0 with sunrise sky so foreground leaves sway cleanly
  const topLeftEraseMask = createCanvas();
  const tlCtx = topLeftEraseMask.getContext('2d')!;
  tlCtx.fillStyle = '#fff';
  tlCtx.filter = 'blur(4px)';
  tracePolygon(tlCtx, TOP_LEFT_LEAVES_POLY, WORK_W, WORK_H);
  tlCtx.fill();
  tlCtx.filter = 'none';
  inpaintMaskHorizontally(skyCtx, topLeftEraseMask, 36, 8);

  // Softly fill right-edge upper palm crown strip in Layer 0 so swaying palm canopy has zero ghost fronds behind it
  const rightPalmEraseMask = createCanvas();
  const rpCtx = rightPalmEraseMask.getContext('2d')!;
  rpCtx.fillStyle = '#fff';
  rpCtx.filter = 'blur(3.5px)';
  rpCtx.fillRect(0.946 * WORK_W, 0.245 * WORK_H, 0.054 * WORK_W, 0.405 * WORK_H);
  rpCtx.filter = 'none';
  inpaintMaskHorizontally(skyCtx, rightPalmEraseMask, 28, 6);

  // Gently extend sky color downward behind fort domes, hill crest & parliament roofline
  extendSkyDownBehindSkyline(skyCtx, SKYLINE_CREST_LINE, 0.075);

  // 4. Build Layer 0B: Upper Sky & Clouds slice (softly faded into horizon for subtle cloud drift)
  const cloudsCanvas = extractMaskedLayer(
    skyBackplateCanvas,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h * 0.48);
      grad.addColorStop(0, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.58, 'rgba(255,255,255,0.82)');
      grad.addColorStop(0.84, 'rgba(255,255,255,0.28)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h * 0.48);
      // Exclude top-left foliage branch so it never duplicates on cloud drift
      ctx.globalCompositeOperation = 'destination-out';
      tracePolygon(ctx, TOP_LEFT_LEAVES_POLY, w, h);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    },
    6,
  );

  // 5. Build Layer 1: Historic Fort, Green Hill, City Skyline, Parliament & Tall Tower
  const midHorizonCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, HORIZON_LANDMARKS_POLY, w, h);
      ctx.fill();
      // Feather bottom edge gently into the river/mangrove horizon
      ctx.globalCompositeOperation = 'destination-in';
      const fadeBottom = ctx.createLinearGradient(0, h * 0.54, 0, h * 0.67);
      fadeBottom.addColorStop(0, 'rgba(255,255,255,1)');
      fadeBottom.addColorStop(0.75, 'rgba(255,255,255,0.9)');
      fadeBottom.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = fadeBottom;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    },
    2,
  );

  // 6. Build Layer 2: Center Mangrove Forest & Sweeping Sea Beach
  const mangrovesBeachCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, MANGROVES_AND_BEACH_POLY, w, h);
      ctx.fill();
    },
    3,
  );

  // 6B. Soft sunlit upper mangrove canopy slice for subtle breeze sway
  const mangroveCanopyCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      const grad = ctx.createRadialGradient(
        w * 0.62,
        h * 0.56,
        w * 0.04,
        w * 0.62,
        h * 0.57,
        w * 0.21,
      );
      grad.addColorStop(0, 'rgba(255,255,255,0.92)');
      grad.addColorStop(0.68, 'rgba(255,255,255,0.68)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(w * 0.42, h * 0.47, w * 0.41, h * 0.20);
    },
    4,
  );

  // 7. Build Layer 3: Clean Boat-Free River Plane
  const riverCleanCanvas = extractMaskedLayer(
    cleanRiverBase,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, RIVER_PLANE_POLY, w, h);
      ctx.fill();
    },
    3,
  );

  // 8. Build Layer 4A: Crisp Small Boat Cutout + subtle water contact shadow
  const smallBoatCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, SMALL_BOAT_PTS, w, h);
      ctx.fill();
      // Subtle fading water reflection directly under hull
      const refl = ctx.createLinearGradient(0, h * 0.774, 0, h * 0.798);
      refl.addColorStop(0, 'rgba(255,255,255,0.52)');
      refl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = refl;
      ctx.beginPath();
      ctx.ellipse(w * 0.57, h * 0.782, w * 0.029, h * 0.012, 0, 0, Math.PI * 2);
      ctx.fill();
    },
    1,
  );

  // 9. Build Layer 4B: Crisp Unified Large Boat + Standing Boatman + Bamboo Pole + Passenger
  const largeBoatCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      // Boat hull, bamboo cabin, awning, passenger & rudder oar
      tracePolygon(ctx, LARGE_BOAT_HULL_PTS, w, h);
      ctx.fill();
      // Standing boatman (conical hat, shirt, arms, lungi, legs)
      tracePolygon(ctx, BOATMAN_PTS, w, h);
      ctx.fill();
      // Slender diagonal bamboo pole moving cleanly with the boatman
      ctx.strokeStyle = '#fff';
      ctx.lineCap = 'round';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(0.226 * w, 0.768 * h);
      ctx.lineTo(0.312 * w, 0.615 * h);
      ctx.stroke();
      // Soft fading water contact shadow directly beneath the hull keel
      const keelShadow = ctx.createLinearGradient(0, h * 0.831, 0, h * 0.858);
      keelShadow.addColorStop(0, 'rgba(255,255,255,0.48)');
      keelShadow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = keelShadow;
      ctx.beginPath();
      ctx.ellipse(w * 0.322, h * 0.838, w * 0.064, h * 0.014, 0, 0, Math.PI * 2);
      ctx.fill();
    },
    0.9,
  );

  // 10. Build Layer 5A: Foreground Village Meadow, Path, House, Farmer, Villager, Cow & Banana Leaves
  const foregroundVillageCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, FOREGROUND_VILLAGE_POLY, w, h);
      ctx.fill();
    },
    2.2,
  );

  // 11. Build Layer 5B: Right-edge tall palm canopy for gentle breeze sway (never touches house/cow/farmer)
  const rightPalmCanopyCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.moveTo(w * 0.942, h * 0.245);
      ctx.lineTo(w * 1.0, h * 0.245);
      ctx.lineTo(w * 1.0, h * 0.715);
      ctx.lineTo(w * 0.952, h * 0.695);
      ctx.lineTo(w * 0.946, h * 0.45);
      ctx.closePath();
      ctx.fill();
    },
    2.5,
  );

  // 12. Build Layer 5C: Top-left overhanging tree leaves
  const topLeftLeavesCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, TOP_LEFT_LEAVES_POLY, w, h);
      ctx.fill();
    },
    1.8,
  );

  // 13. Build Layer 5D: Bottom-left water hyacinth cluster
  const bottomLeftHyacinthCanvas = extractMaskedLayer(
    sourceCanvas,
    (ctx, w, h) => {
      ctx.fillStyle = '#fff';
      tracePolygon(ctx, BOTTOM_LEFT_HYACINTH_POLY, w, h);
      ctx.fill();
    },
    2.5,
  );

  const urls = await Promise.all([
    canvasToBlobUrl(skyBackplateCanvas, 'image/webp', 0.9),
    canvasToBlobUrl(cloudsCanvas, 'image/webp', 0.86),
    canvasToBlobUrl(midHorizonCanvas, 'image/webp', 0.9),
    canvasToBlobUrl(mangrovesBeachCanvas, 'image/webp', 0.9),
    canvasToBlobUrl(mangroveCanopyCanvas, 'image/webp', 0.84),
    canvasToBlobUrl(riverCleanCanvas, 'image/webp', 0.9),
    canvasToBlobUrl(smallBoatCanvas, 'image/webp', 0.94),
    canvasToBlobUrl(largeBoatCanvas, 'image/webp', 0.95),
    canvasToBlobUrl(foregroundVillageCanvas, 'image/webp', 0.92),
    canvasToBlobUrl(rightPalmCanopyCanvas, 'image/webp', 0.88),
    canvasToBlobUrl(topLeftLeavesCanvas, 'image/webp', 0.9),
    canvasToBlobUrl(bottomLeftHyacinthCanvas, 'image/webp', 0.88),
  ]);

  const dispose = () => {
    for (const u of urls) {
      URL.revokeObjectURL(u);
    }
  };

  return {
    skyBackplate: urls[0],
    cloudsOverlay: urls[1],
    midHorizon: urls[2],
    mangrovesBeach: urls[3],
    mangroveCanopy: urls[4],
    riverClean: urls[5],
    smallBoat: urls[6],
    largeBoat: urls[7],
    foregroundVillage: urls[8],
    rightPalmCanopy: urls[9],
    topLeftLeaves: urls[10],
    bottomLeftHyacinth: urls[11],
    dispose,
  };
}
