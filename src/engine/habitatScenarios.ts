import { ScenarioId } from '../types/studio';

function drawFluffyCloud(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, alpha = 0.9) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = `rgba(255,255,255,${alpha})`;
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.arc(38, -10, 52, 0, Math.PI * 2);
  ctx.arc(82, -2, 40, 0, Math.PI * 2);
  ctx.arc(44, 14, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawHabitatScenario(
  ctx: CanvasRenderingContext2D,
  scenario: ScenarioId,
  w: number,
  h: number,
  t: number,
  panX = 0
): boolean {
  const s = w / 1920;

  if (scenario === 'cerrado') {
    // 43. Cerrado Brasileiro (Lobo-guará)
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.66);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(0.65, '#bae6fd');
    sky.addColorStop(1, '#fef9c3');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Warm sun
    const sx = w * 0.84 + panX * 0.25;
    const sy = 155 * s;
    const glow = ctx.createRadialGradient(sx, sy, 25 * s, sx, sy, 200 * s);
    glow.addColorStop(0, 'rgba(253, 224, 71, 0.85)');
    glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, 200 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(sx, sy, 70 * s, 0, Math.PI * 2);
    ctx.fill();

    drawFluffyCloud(ctx, ((t * 16 + 220) % 2100 - 150) * s + panX * 0.2, 165 * s, 1.15 * s);
    drawFluffyCloud(ctx, ((t * 11 + 980) % 2100 - 150) * s + panX * 0.2, 220 * s, 0.9 * s);

    // Chapada plateaus (mesas do Cerrado)
    ctx.fillStyle = '#c08457';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.6);
    ctx.lineTo(140 * s, h * 0.44);
    ctx.lineTo(480 * s, h * 0.44);
    ctx.lineTo(620 * s, h * 0.57);
    ctx.lineTo(1180 * s, h * 0.56);
    ctx.lineTo(1320 * s, h * 0.42);
    ctx.lineTo(1710 * s, h * 0.42);
    ctx.lineTo(1860 * s, h * 0.58);
    ctx.lineTo(w, h * 0.58);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Rolling golden savanna hills
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.62, h * 0.59);
    ctx.quadraticCurveTo(w * 0.85, h * 0.66, w, h * 0.54);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Iconic gnarled Ipê-Amarelo & Ipê-Rosa trees
    const drawIpeTree = (tx: number, ty: number, sc: number, blossomColor: string) => {
      ctx.save();
      ctx.translate(tx + panX * 0.45, ty);
      ctx.scale(sc, sc);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 22 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-24 * s, -85 * s, 14 * s, -170 * s);
      ctx.moveTo(-6 * s, -95 * s);
      ctx.quadraticCurveTo(-64 * s, -130 * s, -72 * s, -165 * s);
      ctx.moveTo(6 * s, -110 * s);
      ctx.quadraticCurveTo(68 * s, -135 * s, 82 * s, -162 * s);
      ctx.stroke();

      ctx.fillStyle = blossomColor;
      for (const [cx, cy, r] of [
        [14, -195, 58],
        [-72, -175, 48],
        [82, -172, 46],
        [-28, -165, 42],
        [48, -160, 42],
      ]) {
        ctx.beginPath();
        ctx.arc(cx * s, cy * s, r * s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    drawIpeTree(230 * s, h * 0.62, 1.05, '#fde047');
    drawIpeTree(1690 * s, h * 0.61, 0.95, '#f472b6');

    // Termite mound (cupinzeiro típico do cerrado)
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.moveTo(1480 * s + panX * 0.5, h * 0.63);
    ctx.quadraticCurveTo(1495 * s + panX * 0.5, h * 0.51, 1525 * s + panX * 0.5, h * 0.52);
    ctx.quadraticCurveTo(1550 * s + panX * 0.5, h * 0.53, 1565 * s + panX * 0.5, h * 0.63);
    ctx.closePath();
    ctx.fill();

    // Red-earth cerrado floor + swaying golden grass tufts
    const floor = ctx.createLinearGradient(0, h * 0.62, 0, h);
    floor.addColorStop(0, '#d97706');
    floor.addColorStop(0.28, '#c25e1e');
    floor.addColorStop(1, '#9a3412');
    ctx.fillStyle = floor;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4 * s;
    ctx.lineCap = 'round';
    for (let i = 0; i < 24; i++) {
      const gx = (70 + i * 82) * s + panX * 0.65;
      const gy = h * (0.65 + (i % 4) * 0.08);
      const sway = Math.sin(t * 2.2 + i) * 7 * s;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx - 10 * s, gy - 20 * s, gx - 16 * s + sway, gy - 36 * s);
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + 10 * s, gy - 22 * s, gx + 15 * s + sway, gy - 38 * s);
      ctx.stroke();
    }
    return true;
  }

  if (scenario === 'pantanal') {
    // 44. Pantanal (Capivara, Jacaré)
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#38bdf8');
    sky.addColorStop(0.6, '#bae6fd');
    sky.addColorStop(1, '#fef3c7');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Warm sun & distant Tuiuiú flying birds
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(w * 0.2 + panX * 0.2, 165 * s, 68 * s, 0, Math.PI * 2);
    ctx.fill();

    drawFluffyCloud(ctx, ((t * 14 + 620) % 2100 - 150) * s + panX * 0.2, 145 * s, 1.1 * s);
    drawFluffyCloud(ctx, ((t * 10 + 1320) % 2100 - 150) * s + panX * 0.2, 200 * s, 0.9 * s);

    // Distant Pantanal forest & palm silhouettes (Buritis / Carandás)
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, h * 0.48, w, h * 0.14);
    for (let px = 120 * s; px < w; px += 290 * s) {
      const tx = px + panX * 0.35;
      ctx.fillStyle = '#78350f';
      ctx.fillRect(tx - 8 * s, h * 0.31, 16 * s, h * 0.19);
      ctx.fillStyle = '#22c55e';
      for (let a = 0; a < 6; a++) {
        ctx.save();
        ctx.translate(tx, h * 0.31);
        ctx.rotate((a * Math.PI) / 3 + Math.sin(t * 1.4 + px) * 0.04);
        ctx.beginPath();
        ctx.ellipse(26 * s, 0, 32 * s, 10 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Calm shimmering Pantanal river / flooded marsh
    const water = ctx.createLinearGradient(0, h * 0.56, 0, h * 0.78);
    water.addColorStop(0, '#0ea5e9');
    water.addColorStop(1, '#38bdf8');
    ctx.fillStyle = water;
    ctx.fillRect(0, h * 0.56, w, h * 0.24);

    // Ripples
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3 * s;
    for (let i = 0; i < 12; i++) {
      const rx = ((i * 180 + Math.sin(t * 1.5 + i) * 24) % 1920) * s;
      const ry = h * (0.58 + (i % 3) * 0.035);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 64 * s, ry);
      ctx.stroke();
    }

    // Foreground grassy wetland bank for animals to stand comfortably
    const bank = ctx.createLinearGradient(0, h * 0.65, 0, h);
    bank.addColorStop(0, '#4ade80');
    bank.addColorStop(0.45, '#22c55e');
    bank.addColorStop(1, '#16a34a');
    ctx.fillStyle = bank;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.67);
    ctx.quadraticCurveTo(w * 0.5, h * 0.63, w, h * 0.67);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Floating Aguapés (violet water hyacinths) & reeds
    for (const [ax, ay] of [
      [210, 0.61],
      [540, 0.63],
      [1350, 0.61],
      [1680, 0.62],
    ]) {
      const x = ax * s + panX * 0.5;
      const y = h * ay + Math.sin(t * 2 + ax) * 3 * s;
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(x, y, 42 * s, 14 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#c084fc';
      ctx.beginPath();
      ctx.arc(x - 8 * s, y - 10 * s, 8 * s, 0, Math.PI * 2);
      ctx.arc(x + 8 * s, y - 10 * s, 8 * s, 0, Math.PI * 2);
      ctx.arc(x, y - 18 * s, 8 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    return true;
  }

  if (scenario === 'amazonia') {
    // 45. Amazônia (Arara-azul, Bicho-preguiça)
    const bg = ctx.createLinearGradient(0, 0, 0, h * 0.66);
    bg.addColorStop(0, '#059669');
    bg.addColorStop(0.55, '#34d399');
    bg.addColorStop(1, '#d9f99d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Sunbeams filtering through dense canopy
    ctx.fillStyle = 'rgba(254, 249, 195, 0.24)';
    for (let i = 0; i < 4; i++) {
      const bx = (260 + i * 420) * s + panX * 0.3;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + 115 * s, 0);
      ctx.lineTo(bx + 320 * s, h * 0.66);
      ctx.lineTo(bx + 45 * s, h * 0.66);
      ctx.closePath();
      ctx.fill();
    }

    // Giant Amazonian trees & hanging lianas
    for (const [tx, tw] of [
      [110, 125],
      [1790, 130],
    ]) {
      ctx.fillStyle = '#713f12';
      ctx.fillRect((tx - tw / 2) * s + panX * 0.4, 0, tw * s, h * 0.68);
    }

    // Lush canopy leaves & hanging vines
    ctx.fillStyle = '#15803d';
    for (let cx = 60 * s; cx < w + 80 * s; cx += 190 * s) {
      ctx.beginPath();
      ctx.arc(cx + panX * 0.35, 30 * s, 115 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 6; i++) {
      const vx = (220 + i * 290) * s + panX * 0.45;
      const sway = Math.sin(t * 1.6 + i) * 14 * s;
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 8 * s;
      ctx.beginPath();
      ctx.moveTo(vx, 0);
      ctx.quadraticCurveTo(vx + sway, 140 * s, vx - sway * 0.5, (230 + (i % 3) * 45) * s);
      ctx.stroke();
    }

    // Amazon river glimpse behind lush floor + Victoria amazonica pads
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, h * 0.56, w, h * 0.12);

    const floor = ctx.createLinearGradient(0, h * 0.63, 0, h);
    floor.addColorStop(0, '#22c55e');
    floor.addColorStop(1, '#15803d');
    ctx.fillStyle = floor;
    ctx.fillRect(0, h * 0.63, w, h * 0.37);

    // Tropical orchids / bromeliads on left & right
    for (const [fx, fy, col] of [
      [165, h * 0.72, '#f43f5e'],
      [1755, h * 0.72, '#a855f7'],
      [340, h * 0.85, '#f59e0b'],
      [1570, h * 0.86, '#ec4899'],
    ] as const) {
      ctx.save();
      ctx.translate(fx * s + panX * 0.6, fy);
      ctx.fillStyle = col;
      for (let p = 0; p < 5; p++) {
        ctx.save();
        ctx.rotate((p * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -18 * s, 10 * s, 18 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, 9 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    return true;
  }

  if (scenario === 'savana') {
    // 46. Savana Africana
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.66);
    sky.addColorStop(0, '#f97316');
    sky.addColorStop(0.55, '#fbbf24');
    sky.addColorStop(1, '#fef08a');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Huge golden African sunset sun
    const sx = w * 0.5 + panX * 0.2;
    const sy = h * 0.44;
    ctx.fillStyle = 'rgba(255, 247, 200, 0.45)';
    ctx.beginPath();
    ctx.arc(sx, sy, 210 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(sx, sy, 138 * s, 0, Math.PI * 2);
    ctx.fill();

    // Distant Kilimanjaro / hills
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.quadraticCurveTo(w * 0.25, h * 0.48, w * 0.52, h * 0.59);
    ctx.quadraticCurveTo(w * 0.8, h * 0.5, w, h * 0.6);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Flat-topped Acacia trees
    const drawAcacia = (tx: number, ty: number, sc: number) => {
      ctx.save();
      ctx.translate(tx + panX * 0.45, ty);
      ctx.scale(sc, sc);
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 18 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -145 * s);
      ctx.moveTo(0, -85 * s);
      ctx.lineTo(-90 * s, -140 * s);
      ctx.moveTo(0, -95 * s);
      ctx.lineTo(95 * s, -142 * s);
      ctx.stroke();

      ctx.fillStyle = '#3f6212';
      ctx.beginPath();
      ctx.ellipse(0, -154 * s, 168 * s, 26 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-65 * s, -145 * s, 95 * s, 20 * s, 0, 0, Math.PI * 2);
      ctx.ellipse(70 * s, -146 * s, 95 * s, 20 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawAcacia(260 * s, h * 0.62, 1.0);
    drawAcacia(1660 * s, h * 0.61, 0.92);

    // Golden savanna floor
    const floor = ctx.createLinearGradient(0, h * 0.62, 0, h);
    floor.addColorStop(0, '#eab308');
    floor.addColorStop(1, '#ca8a04');
    ctx.fillStyle = floor;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    return true;
  }

  if (scenario === 'poloNorte') {
    // 47. Polo Norte (Pinguim, Urso Polar)
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.68);
    sky.addColorStop(0, '#1e3a8a');
    sky.addColorStop(0.55, '#3b82f6');
    sky.addColorStop(1, '#bae6fd');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Dancing Aurora Borealis ribbons
    const auroras = [
      { col: 'rgba(52, 211, 153, 0.32)', y: 155 * s, amp: 35 * s, phase: 0 },
      { col: 'rgba(167, 139, 250, 0.28)', y: 215 * s, amp: 28 * s, phase: 1.5 },
    ];
    auroras.forEach((au) => {
      ctx.save();
      ctx.strokeStyle = au.col;
      ctx.lineWidth = 64 * s;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let x = -80 * s; x <= w + 80 * s; x += 120 * s) {
        const y = au.y + Math.sin(x * 0.004 + t * 1.1 + au.phase) * au.amp;
        if (x < 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    });

    // Snowy icebergs
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.lineTo(180 * s + panX * 0.3, h * 0.41);
    ctx.lineTo(390 * s + panX * 0.3, h * 0.56);
    ctx.lineTo(620 * s + panX * 0.3, h * 0.45);
    ctx.lineTo(840 * s + panX * 0.3, h * 0.62);
    ctx.closePath();
    ctx.fill();

    // Cute Snow Igloo on the right
    const iglooX = 1640 * s + panX * 0.45;
    const iglooY = h * 0.62;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.arc(iglooX, iglooY, 135 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(iglooX - 10 * s, iglooY, 46 * s, Math.PI, 0);
    ctx.fill();

    // Snowy icy floor
    const ice = ctx.createLinearGradient(0, h * 0.62, 0, h);
    ice.addColorStop(0, '#f8fafc');
    ice.addColorStop(1, '#dbeafe');
    ctx.fillStyle = ice;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    // Gentle falling snow
    for (let i = 0; i < 36; i++) {
      const sx = (((i * 217) % 1880) + 20 + Math.sin(t * 1.6 + i) * 26) * s;
      const sy = ((t * (65 + (i % 4) * 20) + i * 95) % (h + 40 * s)) - 20 * s;
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(sx, sy, (4 + (i % 4) * 2) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    return true;
  }

  if (scenario === 'fazenda') {
    // 49. Fazenda (Vaquinha, Porquinho, Ovelha, Coelho)
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.64);
    sky.addColorStop(0, '#60a5fa');
    sky.addColorStop(1, '#e0f2fe');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    drawFluffyCloud(ctx, ((t * 15 + 480) % 2100 - 150) * s + panX * 0.2, 135 * s, 1.2 * s);
    drawFluffyCloud(ctx, ((t * 11 + 1150) % 2100 - 150) * s + panX * 0.2, 195 * s, 0.95 * s);

    // Green rolling pastures
    ctx.fillStyle = '#86efac';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.6);
    ctx.quadraticCurveTo(w * 0.3, h * 0.45, w * 0.65, h * 0.56);
    ctx.quadraticCurveTo(w * 0.88, h * 0.62, w, h * 0.52);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Cheerful red barn on the left
    const bx = 250 * s + panX * 0.45;
    const by = h * 0.61;
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(bx - 135 * s, by);
    ctx.lineTo(bx - 135 * s, by - 130 * s);
    ctx.lineTo(bx - 75 * s, by - 200 * s);
    ctx.lineTo(bx, by - 235 * s);
    ctx.lineTo(bx + 75 * s, by - 200 * s);
    ctx.lineTo(bx + 135 * s, by - 130 * s);
    ctx.lineTo(bx + 135 * s, by);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Barn X-door
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(bx - 48 * s, by - 110 * s, 96 * s, 110 * s);
    ctx.strokeRect(bx - 48 * s, by - 110 * s, 96 * s, 110 * s);
    ctx.beginPath();
    ctx.moveTo(bx - 48 * s, by - 110 * s);
    ctx.lineTo(bx + 48 * s, by);
    ctx.moveTo(bx + 48 * s, by - 110 * s);
    ctx.lineTo(bx - 48 * s, by);
    ctx.stroke();

    // Windmill on right
    const wx = 1660 * s + panX * 0.45;
    const wy = h * 0.61;
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.moveTo(wx - 42 * s, wy);
    ctx.lineTo(wx - 20 * s, wy - 205 * s);
    ctx.lineTo(wx + 20 * s, wy - 205 * s);
    ctx.lineTo(wx + 42 * s, wy);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.translate(wx, wy - 190 * s);
    ctx.rotate(t * 0.9);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3 * s;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillRect(-10 * s, -110 * s, 20 * s, 95 * s);
      ctx.strokeRect(-10 * s, -110 * s, 20 * s, 95 * s);
    }
    ctx.restore();

    // Wooden farm fence
    ctx.fillStyle = '#a16207';
    ctx.fillRect(0, h * 0.56, w, 12 * s);
    ctx.fillRect(0, h * 0.59, w, 12 * s);
    for (let fx = 40 * s; fx < w; fx += 140 * s) {
      ctx.fillRect(fx, h * 0.53, 18 * s, 95 * s);
    }

    // Lush farm meadow floor + golden hay bales
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(0, h * 0.62, w, h * 0.38);
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(1460 * s + panX * 0.5, h * 0.63, 48 * s, Math.PI, 0);
    ctx.fill();
    return true;
  }

  if (scenario === 'natal') {
    // 50. Natal (Gorro de Natal, Cachecol)
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.66);
    sky.addColorStop(0, '#1e1b4b');
    sky.addColorStop(0.65, '#312e81');
    sky.addColorStop(1, '#4338ca');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Twinkling Christmas stars
    for (let i = 0; i < 36; i++) {
      const sx = (((i * 383) % 1860) + 30) * s;
      const sy = (((i * 199) % 440) + 35) * s;
      const pulse = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.4 + i));
      ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
      ctx.beginPath();
      ctx.arc(sx, sy, (3 + (i % 4)) * s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Warm string of fairy lights across the top
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.moveTo(0, 50 * s);
    ctx.quadraticCurveTo(w * 0.5, 135 * s, w, 50 * s);
    ctx.stroke();

    const lightColors = ['#ef4444', '#fbbf24', '#22c55e', '#38bdf8'];
    for (let i = 1; i < 16; i++) {
      const p = i / 16;
      const lx = p * w;
      const ly = (1 - p) * (1 - p) * 50 * s + 2 * (1 - p) * p * 135 * s + p * p * 50 * s;
      const glow = 0.65 + 0.35 * Math.sin(t * 4 + i);
      ctx.fillStyle = lightColors[i % lightColors.length];
      ctx.globalAlpha = glow;
      ctx.beginPath();
      ctx.arc(lx, ly + 12 * s, 13 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Decorated Christmas tree on the right!
    const tx = 1665 * s + panX * 0.45;
    const ty = h * 0.62;
    ctx.fillStyle = '#78350f';
    ctx.fillRect(tx - 24 * s, ty - 45 * s, 48 * s, 50 * s);
    ctx.fillStyle = '#15803d';
    for (const [yBot, yTop, halfW] of [
      [ty - 40 * s, ty - 175 * s, 145 * s],
      [ty - 125 * s, ty - 265 * s, 115 * s],
      [ty - 210 * s, ty - 340 * s, 82 * s],
    ]) {
      ctx.beginPath();
      ctx.moveTo(tx - halfW, yBot);
      ctx.lineTo(tx, yTop);
      ctx.lineTo(tx + halfW, yBot);
      ctx.closePath();
      ctx.fill();
    }

    // Golden tree star + ornaments
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(tx, ty - 345 * s, 22 * s, 0, Math.PI * 2);
    ctx.fill();
    const ornaments = [
      [-60, -85, '#ef4444'],
      [55, -90, '#38bdf8'],
      [0, -145, '#fbbf24'],
      [-45, -185, '#f472b6'],
      [40, -195, '#ef4444'],
      [0, -255, '#38bdf8'],
    ] as const;
    ornaments.forEach(([ox, oy, col], idx) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(tx + ox * s, ty + oy * s, (11 + Math.sin(t * 4 + idx) * 2) * s, 0, Math.PI * 2);
      ctx.fill();
    });

    // Wrapped gift boxes on the left!
    const gx = 195 * s + panX * 0.45;
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(gx - 55 * s, ty - 84 * s, 84 * s, 84 * s);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(gx - 20 * s, ty - 84 * s, 14 * s, 84 * s);
    ctx.fillRect(gx - 55 * s, ty - 48 * s, 84 * s, 14 * s);

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(gx + 44 * s, ty - 62 * s, 62 * s, 62 * s);
    ctx.fillStyle = '#f0527f';
    ctx.fillRect(gx + 68 * s, ty - 62 * s, 12 * s, 62 * s);

    // Snowy Christmas floor
    const floor = ctx.createLinearGradient(0, h * 0.62, 0, h);
    floor.addColorStop(0, '#ffffff');
    floor.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = floor;
    ctx.fillRect(0, h * 0.62, w, h * 0.38);

    // Falling snow
    for (let i = 0; i < 32; i++) {
      const sx = (((i * 251) % 1880) + 20 + Math.sin(t * 1.5 + i) * 25) * s;
      const sy = ((t * (60 + (i % 4) * 18) + i * 85) % (h + 40 * s)) - 20 * s;
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(sx, sy, (4 + (i % 3) * 2) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    return true;
  }

  return false;
}
