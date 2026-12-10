import type * as THREE_NS from 'three';

type ThreeModule = typeof THREE_NS;

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export interface MonitorScreenTextures {
  call: THREE_NS.CanvasTexture;
  accounts: THREE_NS.CanvasTexture;
  exam: THREE_NS.CanvasTexture;
}

export function createMonitorScreenTextures(
  THREE: ThreeModule,
  maxAnisotropy: number
): MonitorScreenTextures {
  const makeScreen = (drawBody: (ctx: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      // Clean SaaS dark-navy to sky header frame
      ctx.fillStyle = '#F0F7FF';
      ctx.fillRect(0, 0, 512, 320);

      const hdr = ctx.createLinearGradient(0, 0, 512, 56);
      hdr.addColorStop(0, '#0A3D91');
      hdr.addColorStop(1, '#1E88E5');
      ctx.fillStyle = hdr;
      ctx.fillRect(0, 0, 512, 56);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Deenora Campus OS', 22, 35);

      ctx.fillStyle = '#7DD3FC';
      ctx.beginPath();
      ctx.arc(478, 28, 7, 0, Math.PI * 2);
      ctx.fill();

      drawBody(ctx);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.needsUpdate = true;
    return tex;
  };

  // Screen 1: Student & Guardian Calling / Voice Broadcast
  const call = makeScreen((ctx) => {
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 22, 74, 468, 224, 18);
    ctx.fill();

    // Active caller avatar circle
    ctx.fillStyle = '#DBEAFE';
    ctx.beginPath();
    ctx.arc(106, 154, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1E88E5';
    ctx.beginPath();
    ctx.arc(106, 142, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(106, 184, 26, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0A3D91';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Guardian Auto-Call', 172, 134);

    ctx.fillStyle = '#059669';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Calling 842 Parents • 98.4%', 172, 166);

    // Audio waveform bars
    const waveHeights = [18, 36, 52, 28, 60, 44, 24, 54, 40, 22, 48, 30];
    waveHeights.forEach((h, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#1E88E5' : '#38BDF8';
      roundRect(ctx, 48 + i * 35, 272 - h, 18, h, 8);
      ctx.fill();
    });
  });

  // Screen 2: Accounts & Fee Collection Ledger
  const accounts = makeScreen((ctx) => {
    // 2 KPI cards
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 22, 74, 226, 94, 16);
    ctx.fill();
    ctx.fillStyle = '#059669';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('TODAY COLLECTION', 40, 102);
    ctx.fillStyle = '#0A3D91';
    ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('৳ 1,48,500', 40, 146);

    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 264, 74, 226, 94, 16);
    ctx.fill();
    ctx.fillStyle = '#1E88E5';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('MONTHLY BALANCE', 282, 102);
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('96.8% Paid', 282, 146);

    // Ledger chart bar card
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 22, 182, 468, 116, 16);
    ctx.fill();
    const bars = [42, 62, 54, 78, 68, 86, 74, 90];
    bars.forEach((h, i) => {
      ctx.fillStyle = i >= 6 ? '#059669' : '#1E88E5';
      roundRect(ctx, 46 + i * 54, 286 - h, 32, h, 8);
      ctx.fill();
    });
  });

  // Screen 3: Exam & Result Entry
  const exam = makeScreen((ctx) => {
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 22, 74, 468, 224, 18);
    ctx.fill();

    ctx.fillStyle = '#0A3D91';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Exam & Result Published', 42, 114);

    // A+ Badge on right
    ctx.fillStyle = '#1E88E5';
    roundRect(ctx, 376, 90, 92, 62, 14);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('A+', 402, 132);

    // 3 result checklist rows
    const rows = [
      { label: 'Half-Yearly Exam Schedule', score: 'Added ✓' },
      { label: 'Class 1-10 Marks & GPA Sheet', score: '98.2%' },
      { label: '30 Para Hifz & Sabak Report', score: 'Synced ✓' },
    ];
    rows.forEach((row, idx) => {
      const y = 166 + idx * 42;
      ctx.fillStyle = '#EFF6FF';
      roundRect(ctx, 42, y - 22, 426, 34, 10);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(row.label, 58, y);

      ctx.fillStyle = '#059669';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(row.score, 376, y);
    });
  });

  return { call, accounts, exam };
}

export function createNoticeBoardTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#F8FBFF';
    ctx.fillRect(0, 0, 512, 320);

    ctx.fillStyle = '#0A3D91';
    ctx.fillRect(0, 0, 512, 60);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('DEENORA CAMPUS BOARD', 26, 39);

    // 3 colorful sticky notes representing institution workflow
    const notes = [
      { x: 26, y: 84, color: '#DBEAFE', accent: '#1E88E5', title: '1. CALL' },
      { x: 186, y: 84, color: '#D1FAE5', accent: '#059669', title: '2. FEES' },
      { x: 346, y: 84, color: '#E0E7FF', accent: '#4338CA', title: '3. EXAM' },
    ];
    for (const n of notes) {
      ctx.fillStyle = n.color;
      roundRect(ctx, n.x, n.y, 140, 126, 14);
      ctx.fill();

      ctx.fillStyle = n.accent;
      roundRect(ctx, n.x + 14, n.y + 16, 112, 26, 8);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(n.title, n.x + 28, n.y + 34);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
      roundRect(ctx, n.x + 16, n.y + 58, 100, 10, 5);
      ctx.fill();
      roundRect(ctx, n.x + 16, n.y + 78, 82, 10, 5);
      ctx.fill();
      roundRect(ctx, n.x + 16, n.y + 98, 92, 10, 5);
      ctx.fill();
    }

    // Bottom progress strip
    ctx.fillStyle = '#E2E8F0';
    roundRect(ctx, 26, 238, 460, 48, 12);
    ctx.fill();
    ctx.fillStyle = '#1E88E5';
    roundRect(ctx, 40, 254, 340, 16, 8);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createLedgerTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, 256, 256);

    // Center book crease
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(126, 0, 4, 256);

    ctx.fillStyle = '#0A3D91';
    ctx.fillRect(14, 18, 98, 18);
    ctx.fillRect(144, 18, 98, 18);

    // Accounting ledger rows
    for (let i = 0; i < 8; i++) {
      const y = 52 + i * 24;
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(14, y, 98, 3);
      ctx.fillRect(144, y, 98, 3);

      ctx.fillStyle = i % 2 === 0 ? '#10B981' : '#1E88E5';
      ctx.fillRect(78, y - 10, 30, 7);
      ctx.fillRect(206, y - 10, 30, 7);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createExamSheetTexture(
  THREE: ThreeModule,
  maxAnisotropy: number
): THREE_NS.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 256, 320);

    ctx.fillStyle = '#1E88E5';
    ctx.fillRect(0, 0, 256, 48);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('EXAM & RESULT', 42, 30);

    // Lines & checkmarks
    for (let i = 0; i < 6; i++) {
      const y = 78 + i * 32;
      ctx.fillStyle = '#CBD5E1';
      roundRect(ctx, 22, y, 146, 12, 6);
      ctx.fill();

      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(204, y + 6, 10, 0, Math.PI * 2);
      ctx.fill();
    }

    // Grade stamp
    ctx.fillStyle = '#0A3D91';
    roundRect(ctx, 152, 268, 78, 36, 10);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('A+ ✓', 168, 293);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}
