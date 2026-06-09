export const CANVAS_W = 384;
export const CANVAS_H = 216;
export const GROUND_Y = 180;
export const GRAVITY = 600;

export const MECHA_W = 24;
export const MECHA_H = 32;
export const MECHA_SPEED = 80;
export const JUMP_FORCE = -220;
export const ATTACK_RANGE = 20;
export const ATTACK_DURATION = 0.3;
export const ATTACK_COOLDOWN = 0.5;
export const HIT_STUN = 0.3;
export const ATTACK_DAMAGE = 10;
export const DEFEND_REDUCTION = 0.7;
export const DEFENDED_DAMAGE = 3;

export const MAX_HP = 100;
export const MAX_ENERGY = 100;
export const ATTACK_ENERGY_COST = 20;
export const ENERGY_REGEN = 15;

export const P1_KEYS = {
  left: 'KeyA',
  right: 'KeyD',
  jump: 'KeyW',
  attack: 'KeyJ',
  defend: 'KeyK',
} as const;

export const P2_KEYS = {
  left: 'ArrowLeft',
  right: 'ArrowRight',
  jump: 'ArrowUp',
  attack: 'KeyL',
  defend: 'Semicolon',
} as const;

export const P1_PALETTE = {
  primary: '#4361ee',
  light: '#738bff',
  dark: '#2b3990',
  visor: '#00f5d4',
  accent: '#ff9500',
  outline: '#1a1a2e',
  metal: '#8d99ae',
  darkMetal: '#5c6378',
  white: '#e0e0e0',
};

export const P2_PALETTE = {
  primary: '#ef233c',
  light: '#ff6b6b',
  dark: '#a4133c',
  visor: '#00f5d4',
  accent: '#ff9500',
  outline: '#1a1a2e',
  metal: '#8d99ae',
  darkMetal: '#5c6378',
  white: '#e0e0e0',
};

export type MechaState = 'idle' | 'walk' | 'jump' | 'attack' | 'defend' | 'hit';
export type SceneType = 'title' | 'battle' | 'result';
