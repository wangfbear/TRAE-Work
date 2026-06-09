import { CANVAS_W, CANVAS_H, GROUND_Y } from './constants';

interface Star {
  x: number;
  y: number;
  brightness: number;
  speed: number;
}

let stars: Star[] = [];

function ensureStars() {
  if (stars.length === 0) {
    for (let i = 0; i < 60; i++) {
      stars.push({
        x: Math.random() * CANVAS_W,
        y: Math.random() * (GROUND_Y - 20),
        brightness: 0.3 + Math.random() * 0.7,
        speed: 0.5 + Math.random() * 1.5,
      });
    }
  }
}

export function drawBackground(ctx: CanvasRenderingContext2D, time: number) {
  ensureStars();

  const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  grad.addColorStop(0, '#0a0a1a');
  grad.addColorStop(0.6, '#111128');
  grad.addColorStop(1, '#1a1a3e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_W, GROUND_Y);

  for (const star of stars) {
    const twinkle = 0.5 + 0.5 * Math.sin(time * star.speed + star.x);
    ctx.globalAlpha = star.brightness * twinkle;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(Math.floor(star.x), Math.floor(star.y), 1, 1);
  }
  ctx.globalAlpha = 1;

  drawCitySilhouette(ctx);
  drawGround(ctx);
}

function drawCitySilhouette(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#0d0d1f';

  const buildings = [
    { x: 0, w: 20, h: 50 },
    { x: 18, w: 14, h: 70 },
    { x: 30, w: 22, h: 45 },
    { x: 50, w: 12, h: 80 },
    { x: 60, w: 18, h: 55 },
    { x: 76, w: 16, h: 65 },
    { x: 90, w: 24, h: 40 },
    { x: 112, w: 14, h: 75 },
    { x: 124, w: 20, h: 50 },
    { x: 142, w: 16, h: 60 },
    { x: 156, w: 22, h: 45 },
    { x: 176, w: 14, h: 70 },
    { x: 188, w: 18, h: 55 },
    { x: 204, w: 24, h: 80 },
    { x: 226, w: 12, h: 50 },
    { x: 236, w: 20, h: 65 },
    { x: 254, w: 16, h: 45 },
    { x: 268, w: 22, h: 70 },
    { x: 288, w: 14, h: 55 },
    { x: 300, w: 18, h: 60 },
    { x: 316, w: 24, h: 50 },
    { x: 338, w: 16, h: 75 },
    { x: 352, w: 20, h: 45 },
    { x: 370, w: 14, h: 65 },
  ];

  for (const b of buildings) {
    ctx.fillRect(b.x, GROUND_Y - b.h, b.w, b.h);
  }

  ctx.fillStyle = '#14142a';
  const buildings2 = [
    { x: 5, w: 16, h: 35 },
    { x: 24, w: 10, h: 50 },
    { x: 38, w: 18, h: 30 },
    { x: 56, w: 10, h: 55 },
    { x: 68, w: 14, h: 38 },
    { x: 84, w: 12, h: 48 },
    { x: 98, w: 18, h: 32 },
    { x: 118, w: 10, h: 52 },
    { x: 130, w: 16, h: 36 },
    { x: 148, w: 12, h: 44 },
    { x: 164, w: 18, h: 30 },
    { x: 184, w: 10, h: 50 },
    { x: 196, w: 14, h: 38 },
    { x: 212, w: 18, h: 55 },
    { x: 232, w: 10, h: 35 },
    { x: 244, w: 16, h: 48 },
    { x: 262, w: 12, h: 32 },
    { x: 276, w: 18, h: 50 },
    { x: 296, w: 10, h: 38 },
    { x: 308, w: 14, h: 44 },
    { x: 324, w: 18, h: 35 },
    { x: 344, w: 12, h: 52 },
    { x: 358, w: 16, h: 30 },
    { x: 376, w: 10, h: 46 },
  ];

  for (const b of buildings2) {
    ctx.fillRect(b.x, GROUND_Y - b.h, b.w, b.h);
  }

  ctx.fillStyle = '#2a1a0a';
  for (let i = 0; i < 40; i++) {
    const wx = Math.floor(Math.random() * CANVAS_W);
    const maxH = 70;
    const wy = GROUND_Y - Math.floor(Math.random() * maxH);
    if (Math.random() > 0.6) {
      ctx.fillRect(wx, wy, 2, 2);
    }
  }
}

function drawGround(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y);

  ctx.fillStyle = '#2a2a4e';
  ctx.fillRect(0, GROUND_Y, CANVAS_W, 2);

  ctx.fillStyle = '#222244';
  for (let x = 0; x < CANVAS_W; x += 8) {
    ctx.fillRect(x, GROUND_Y + 4, 6, 1);
    ctx.fillRect(x + 2, GROUND_Y + 8, 6, 1);
  }
}
