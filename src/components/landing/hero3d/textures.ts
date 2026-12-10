import type * as THREE_NS from 'three';

type ThreeModule = typeof THREE_NS;

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function createFabricBumpTexture(THREE: ThreeModule): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);

    // Fine cross-hatch cotton/twill weave for realistic Pixar fabric shading
    for (let y = 0; y < 128; y += 4) {
      for (let x = 0; x < 128; x += 4) {
        const checker = ((x + y) / 4) % 2 === 0;
        ctx.fillStyle = checker ? '#9a9a9a' : '#6c6c6c';
        ctx.fillRect(x, y, 2, 2);
        ctx.fillStyle = checker ? '#757575' : '#8f8f8f';
        ctx.fillRect(x + 2, y + 2, 2, 2);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.needsUpdate = true;
  return texture;
}

export function createDeenoraTextTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.font = '800 326px "Plus Jakarta Sans", "Hind Siliguri", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Soft atmospheric blue back-glow
    ctx.shadowColor = 'rgba(30, 136, 229, 0.5)';
    ctx.shadowBlur = 32;

    const grad = ctx.createLinearGradient(0, 86, 0, 424);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.45, '#E3F2FD');
    grad.addColorStop(1, '#90CAF9');

    ctx.fillStyle = grad;
    ctx.fillText('Deenora', canvas.width / 2, canvas.height / 2 + 12);

    // Crisp specular bevel rim
    ctx.shadowBlur = 0;
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.strokeText('Deenora', canvas.width / 2, canvas.height / 2 + 12);
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createContactShadowTexture(THREE: ThreeModule): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const radial = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
    radial.addColorStop(0, 'rgba(3, 14, 40, 0.78)');
    radial.addColorStop(0.48, 'rgba(6, 26, 70, 0.42)');
    radial.addColorStop(1, 'rgba(10, 61, 145, 0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, 256, 256);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createLaptopScreenTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 512, 320);
    bg.addColorStop(0, '#0A3D91');
    bg.addColorStop(1, '#1E88E5');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 320);

    // Top bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    roundRectPath(ctx, 22, 20, 468, 46, 12);
    ctx.fill();

    ctx.fillStyle = '#E3F2FD';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Deenora', 40, 51);

    // 3 mini KPI cards
    const cardColors = ['#FFFFFF', '#E3F2FD', '#BBDEFB'];
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = cardColors[i];
      roundRectPath(ctx, 24 + i * 158, 84, 146, 86, 14);
      ctx.fill();

      ctx.fillStyle = '#1E88E5';
      roundRectPath(ctx, 38 + i * 158, 100, 38, 12, 6);
      ctx.fill();

      ctx.fillStyle = '#0A3D91';
      ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(['492', '98%', '30P'][i], 38 + i * 158, 146);
    }

    // Mini analytics bar chart card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    roundRectPath(ctx, 24, 186, 464, 112, 16);
    ctx.fill();

    const heights = [44, 62, 50, 74, 66, 84, 76];
    heights.forEach((h, idx) => {
      ctx.fillStyle = idx % 2 === 0 ? '#1E88E5' : '#0A3D91';
      roundRectPath(ctx, 48 + idx * 60, 280 - h, 34, h, 8);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createStudentIdTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 384, 512);

    const hdr = ctx.createLinearGradient(0, 0, 384, 130);
    hdr.addColorStop(0, '#0A3D91');
    hdr.addColorStop(1, '#1E88E5');
    ctx.fillStyle = hdr;
    ctx.fillRect(0, 0, 384, 132);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DEENORA ID', 192, 68);
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#E3F2FD';
    ctx.fillText('STUDENT PASS', 192, 98);

    ctx.fillStyle = '#E3F2FD';
    ctx.beginPath();
    ctx.arc(192, 222, 62, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1E88E5';
    ctx.beginPath();
    ctx.arc(192, 206, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(192, 266, 38, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0A3D91';
    roundRectPath(ctx, 76, 314, 232, 20, 10);
    ctx.fill();

    ctx.fillStyle = '#90CAF9';
    roundRectPath(ctx, 106, 350, 172, 14, 7);
    ctx.fill();

    ctx.fillStyle = '#0F172A';
    for (let x = 64; x < 320; x += 12) {
      const w = x % 24 === 0 ? 7 : 4;
      ctx.fillRect(x, 404, w, 58);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createPhoneScreenTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#E3F2FD';
    ctx.fillRect(0, 0, 256, 512);

    const hdr = ctx.createLinearGradient(0, 0, 256, 130);
    hdr.addColorStop(0, '#0A3D91');
    hdr.addColorStop(1, '#1E88E5');
    ctx.fillStyle = hdr;
    roundRectPath(ctx, 14, 18, 228, 112, 22);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Deenora', 34, 72);
    ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#BBDEFB';
    ctx.fillText('Smart Campus App', 34, 102);

    const rows = ['#FFFFFF', '#FFFFFF', '#FFFFFF', '#BBDEFB'];
    rows.forEach((bgColor, i) => {
      ctx.fillStyle = bgColor;
      roundRectPath(ctx, 16, 148 + i * 82, 224, 68, 16);
      ctx.fill();

      ctx.fillStyle = '#1E88E5';
      roundRectPath(ctx, 30, 168 + i * 82, 28, 28, 8);
      ctx.fill();

      ctx.fillStyle = '#0A3D91';
      roundRectPath(ctx, 72, 170 + i * 82, 110, 10, 5);
      ctx.fill();

      ctx.fillStyle = '#64B5F6';
      roundRectPath(ctx, 72, 188 + i * 82, 74, 8, 4);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}
