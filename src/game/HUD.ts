import { MAX_HP, MAX_ENERGY, P1_PALETTE, P2_PALETTE, CANVAS_W } from './constants';
import { Mecha } from './Mecha';

export function drawHUD(ctx: CanvasRenderingContext2D, p1: Mecha, p2: Mecha) {
  const barW = 120;
  const barH = 8;
  const energyH = 4;
  const margin = 16;
  const topY = 12;

  ctx.fillStyle = '#0d1117';
  ctx.fillRect(margin - 2, topY - 2, barW + 4, barH + 4);
  ctx.fillRect(CANVAS_W - margin - barW - 2, topY - 2, barW + 4, barH + 4);

  const p1Ratio = p1.hp / MAX_HP;
  const p1Color = p1Ratio > 0.5 ? '#00f5d4' : p1Ratio > 0.25 ? '#ffd60a' : '#ef233c';
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(margin, topY, barW, barH);
  ctx.fillStyle = p1Color;
  ctx.fillRect(margin, topY, barW * p1Ratio, barH);

  const p2Ratio = p2.hp / MAX_HP;
  const p2Color = p2Ratio > 0.5 ? '#00f5d4' : p2Ratio > 0.25 ? '#ffd60a' : '#ef233c';
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(CANVAS_W - margin - barW, topY, barW, barH);
  ctx.fillStyle = p2Color;
  ctx.fillRect(CANVAS_W - margin - barW * p2Ratio, topY, barW * p2Ratio, barH);

  const energyY = topY + barH + 3;
  ctx.fillStyle = '#0d1117';
  ctx.fillRect(margin - 2, energyY - 1, barW + 4, energyH + 2);
  ctx.fillRect(CANVAS_W - margin - barW - 2, energyY - 1, barW + 4, energyH + 2);

  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(margin, energyY, barW, energyH);
  ctx.fillStyle = '#4361ee';
  ctx.fillRect(margin, energyY, barW * (p1.energy / MAX_ENERGY), energyH);

  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(CANVAS_W - margin - barW, energyY, barW, energyH);
  ctx.fillStyle = '#ef233c';
  ctx.fillRect(CANVAS_W - margin - barW * (p2.energy / MAX_ENERGY), energyY, barW * (p2.energy / MAX_ENERGY), energyH);

  ctx.font = '5px monospace';
  ctx.textBaseline = 'top';

  ctx.fillStyle = P1_PALETTE.primary;
  ctx.textAlign = 'left';
  ctx.fillText(`P1 ${Math.ceil(p1.hp)}`, margin, topY + barH + energyH + 4);

  ctx.fillStyle = P2_PALETTE.primary;
  ctx.textAlign = 'right';
  ctx.fillText(`${Math.ceil(p2.hp)} P2`, CANVAS_W - margin, topY + barH + energyH + 4);

  ctx.textAlign = 'left';
}
