import { MechaState, P1_PALETTE, P2_PALETTE } from './constants';

type Palette = typeof P1_PALETTE;

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  c: keyof Palette;
}

type FrameDef = Rect[];

function buildIdle1(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 13, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 7, y: 18, w: 4, h: 1, c: 'light' },
    { x: 13, y: 18, w: 4, h: 1, c: 'light' },
    { x: 6, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 12, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 4, y: 8, w: 1, h: 2, c: 'white' },
    { x: 19, y: 8, w: 1, h: 2, c: 'white' },
  ];
}

function buildIdle2(): FrameDef {
  return [
    { x: 9, y: 1, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 3, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 4, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 6, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 8, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 9, w: 14, h: 1, c: 'light' },
    { x: 5, y: 11, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 12, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 15, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 17, w: 4, h: 7, c: 'primary' },
    { x: 13, y: 17, w: 4, h: 7, c: 'primary' },
    { x: 7, y: 19, w: 4, h: 1, c: 'light' },
    { x: 13, y: 19, w: 4, h: 1, c: 'light' },
    { x: 6, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 12, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 8, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 8, w: 3, h: 7, c: 'metal' },
    { x: 4, y: 9, w: 1, h: 2, c: 'white' },
    { x: 19, y: 9, w: 1, h: 2, c: 'white' },
  ];
}

function buildWalk1(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 5, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 15, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 5, y: 18, w: 4, h: 1, c: 'light' },
    { x: 15, y: 18, w: 4, h: 1, c: 'light' },
    { x: 4, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 14, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 7, w: 3, h: 7, c: 'metal' },
  ];
}

function buildWalk2(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 8, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 12, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 8, y: 18, w: 4, h: 1, c: 'light' },
    { x: 12, y: 18, w: 4, h: 1, c: 'light' },
    { x: 7, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 11, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 7, w: 3, h: 7, c: 'metal' },
  ];
}

function buildJump(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 16, w: 4, h: 5, c: 'primary' },
    { x: 13, y: 16, w: 4, h: 5, c: 'primary' },
    { x: 6, y: 21, w: 5, h: 2, c: 'dark' },
    { x: 13, y: 21, w: 5, h: 2, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 8, y: 23, w: 3, h: 2, c: 'accent' },
    { x: 13, y: 23, w: 3, h: 2, c: 'accent' },
  ];
}

function buildAttack1(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 13, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 6, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 12, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 6, w: 8, h: 3, c: 'metal' },
    { x: 26, y: 6, w: 4, h: 4, c: 'accent' },
    { x: 19, y: 7, w: 1, h: 1, c: 'white' },
  ];
}

function buildAttack2(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 13, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 6, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 12, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 5, w: 10, h: 3, c: 'metal' },
    { x: 28, y: 4, w: 4, h: 5, c: 'accent' },
    { x: 19, y: 6, w: 1, h: 1, c: 'white' },
  ];
}

function buildAttack3(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 13, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 6, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 12, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 7, w: 3, h: 7, c: 'metal' },
    { x: 18, y: 7, w: 6, h: 3, c: 'metal' },
    { x: 24, y: 7, w: 3, h: 3, c: 'accent' },
    { x: 19, y: 8, w: 1, h: 1, c: 'white' },
  ];
}

function buildDefend(): FrameDef {
  return [
    { x: 9, y: 0, w: 6, h: 2, c: 'primary' },
    { x: 7, y: 2, w: 10, h: 3, c: 'primary' },
    { x: 8, y: 3, w: 8, h: 1, c: 'visor' },
    { x: 6, y: 5, w: 12, h: 2, c: 'primary' },
    { x: 4, y: 7, w: 16, h: 3, c: 'primary' },
    { x: 5, y: 8, w: 14, h: 1, c: 'light' },
    { x: 5, y: 10, w: 14, h: 4, c: 'primary' },
    { x: 6, y: 11, w: 5, h: 2, c: 'visor' },
    { x: 6, y: 14, w: 12, h: 2, c: 'dark' },
    { x: 7, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 13, y: 16, w: 4, h: 8, c: 'primary' },
    { x: 6, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 12, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 3, y: 5, w: 4, h: 10, c: 'metal' },
    { x: 17, y: 5, w: 4, h: 10, c: 'metal' },
    { x: 4, y: 6, w: 2, h: 3, c: 'visor' },
    { x: 18, y: 6, w: 2, h: 3, c: 'visor' },
  ];
}

function buildHit(): FrameDef {
  return [
    { x: 10, y: 1, w: 6, h: 2, c: 'primary' },
    { x: 8, y: 3, w: 10, h: 3, c: 'primary' },
    { x: 9, y: 4, w: 8, h: 1, c: 'visor' },
    { x: 7, y: 6, w: 12, h: 2, c: 'primary' },
    { x: 5, y: 8, w: 16, h: 3, c: 'primary' },
    { x: 6, y: 9, w: 14, h: 1, c: 'light' },
    { x: 6, y: 11, w: 14, h: 4, c: 'primary' },
    { x: 7, y: 12, w: 5, h: 2, c: 'visor' },
    { x: 7, y: 15, w: 12, h: 2, c: 'dark' },
    { x: 8, y: 17, w: 4, h: 7, c: 'primary' },
    { x: 14, y: 17, w: 4, h: 7, c: 'primary' },
    { x: 7, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 13, y: 24, w: 6, h: 3, c: 'dark' },
    { x: 2, y: 8, w: 3, h: 7, c: 'metal' },
    { x: 19, y: 8, w: 3, h: 7, c: 'metal' },
  ];
}

const SPRITE_FRAMES: Record<MechaState, FrameDef[]> = {
  idle: [buildIdle1(), buildIdle2()],
  walk: [buildWalk1(), buildIdle1(), buildWalk2(), buildIdle1()],
  jump: [buildJump()],
  attack: [buildAttack1(), buildAttack2(), buildAttack3()],
  defend: [buildDefend()],
  hit: [buildHit(), buildIdle1()],
};

export function drawMecha(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  state: MechaState,
  frameIndex: number,
  facingRight: boolean,
  palette: Palette,
  flash: boolean
) {
  const frames = SPRITE_FRAMES[state];
  const frame = frames[frameIndex % frames.length];

  ctx.save();
  if (!facingRight) {
    ctx.translate(x + 12, y);
    ctx.scale(-1, 1);
    ctx.translate(-12, 0);
  } else {
    ctx.translate(x, y);
  }

  for (const rect of frame) {
    ctx.fillStyle = flash ? '#ffffff' : palette[rect.c];
    ctx.fillRect(rect.x - 6, rect.y, rect.w, rect.h);
  }

  ctx.fillStyle = flash ? '#ffffff' : palette.outline;
  drawOutline(ctx, state, frameIndex, facingRight);

  ctx.restore();
}

function drawOutline(
  ctx: CanvasRenderingContext2D,
  _state: MechaState,
  _frameIndex: number,
  _facingRight: boolean
) {
  ctx.fillRect(8, 2, 8, 1);
  ctx.fillRect(7, 5, 10, 1);
  ctx.fillRect(5, 10, 1, 4);
  ctx.fillRect(18, 10, 1, 4);
  ctx.fillRect(6, 14, 12, 1);
}

export function getAttackHitbox(
  x: number,
  y: number,
  facingRight: boolean
): { x: number; y: number; w: number; h: number } | null {
  if (facingRight) {
    return { x: x + 20, y: y + 4, w: 12, h: 8 };
  }
  return { x: x - 8, y: y + 4, w: 12, h: 8 };
}

export function getMechaHitbox(
  x: number,
  y: number
): { x: number; y: number; w: number; h: number } {
  return { x: x + 4, y: y, w: 16, h: 27 };
}
