import { CANVAS_W, CANVAS_H, SceneType } from './constants';
import { InputManager } from './InputManager';
import { drawBackground } from './Background';
import { Mecha } from './Mecha';
import { drawHUD } from './HUD';
import { ParticleSystem } from './Particle';

export interface SceneResult {
  nextScene?: SceneType;
  winner?: number;
}

export interface Scene {
  update(dt: number, input: InputManager): SceneResult;
  render(ctx: CanvasRenderingContext2D, time: number): void;
}

export class TitleScene implements Scene {
  private blinkTimer = 0;

  update(dt: number, input: InputManager): SceneResult {
    this.blinkTimer += dt;
    if (input.isJustPressed('Space')) {
      return { nextScene: 'battle' };
    }
    return {};
  }

  render(ctx: CanvasRenderingContext2D, time: number): void {
    drawBackground(ctx, time);

    ctx.fillStyle = '#000000';
    ctx.globalAlpha = 0.4;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.globalAlpha = 1;

    const titleY = 40;
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#00f5d4';
    ctx.globalAlpha = 0.3;
    ctx.fillText('MECHA BATTLE', CANVAS_W / 2 + 1, titleY + 1);

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#00f5d4';
    ctx.fillText('MECHA BATTLE', CANVAS_W / 2, titleY);

    ctx.font = '6px monospace';
    ctx.fillStyle = '#738bff';
    ctx.fillText('PIXEL MECHA COMBAT', CANVAS_W / 2, titleY + 16);

    const ctrlY = 90;
    ctx.font = '5px monospace';

    ctx.fillStyle = '#4361ee';
    ctx.textAlign = 'center';
    ctx.fillText('PLAYER 1', CANVAS_W / 4, ctrlY);

    ctx.fillStyle = '#8d99ae';
    ctx.fillText('A/D  Move', CANVAS_W / 4, ctrlY + 10);
    ctx.fillText('W    Jump', CANVAS_W / 4, ctrlY + 18);
    ctx.fillText('J    Attack', CANVAS_W / 4, ctrlY + 26);
    ctx.fillText('K    Defend', CANVAS_W / 4, ctrlY + 34);

    ctx.fillStyle = '#ef233c';
    ctx.fillText('PLAYER 2', (CANVAS_W * 3) / 4, ctrlY);

    ctx.fillStyle = '#8d99ae';
    ctx.fillText('\u2190/\u2192  Move', (CANVAS_W * 3) / 4, ctrlY + 10);
    ctx.fillText('\u2191    Jump', (CANVAS_W * 3) / 4, ctrlY + 18);
    ctx.fillText('L    Attack', (CANVAS_W * 3) / 4, ctrlY + 26);
    ctx.fillText(';    Defend', (CANVAS_W * 3) / 4, ctrlY + 34);

    const blink = Math.sin(this.blinkTimer * 4) > 0;
    if (blink) {
      ctx.font = '6px monospace';
      ctx.fillStyle = '#ffd60a';
      ctx.textAlign = 'center';
      ctx.fillText('PRESS SPACE TO START', CANVAS_W / 2, 155);
    }

    ctx.textAlign = 'left';
  }
}

export class BattleScene implements Scene {
  private p1: Mecha;
  private p2: Mecha;
  private countdown = 3;
  private countdownTimer = 0;
  private fighting = false;
  private endTimer = 0;
  private winner = -1;
  private explosionParticles: ParticleSystem;

  constructor() {
    this.p1 = new Mecha(0, 80);
    this.p2 = new Mecha(1, 280);
    this.explosionParticles = new ParticleSystem();
  }

  reset() {
    this.p1.reset(80);
    this.p2.reset(280);
    this.countdown = 3;
    this.countdownTimer = 0;
    this.fighting = false;
    this.endTimer = 0;
    this.winner = -1;
    this.explosionParticles.clear();
  }

  update(dt: number, _input: InputManager): SceneResult {
    this.explosionParticles.update(dt);

    if (!this.fighting) {
      this.countdownTimer += dt;
      if (this.countdownTimer >= 1) {
        this.countdownTimer = 0;
        this.countdown--;
        if (this.countdown < 0) {
          this.fighting = true;
        }
      }
      return {};
    }

    if (this.winner >= 0) {
      this.endTimer += dt;
      if (this.endTimer >= 2) {
        return { nextScene: 'result', winner: this.winner };
      }
      return {};
    }

    const input = _input;
    this.p1.update(dt, input, this.p2);
    this.p2.update(dt, input, this.p1);

    if (this.p1.hp <= 0) {
      this.winner = 1;
      this.explosionParticles.emit(this.p1.x + 10, this.p1.y + 14, 30, ['#ef233c', '#ff6b6b', '#ff9500', '#ffd60a'], 100, 0.8);
    } else if (this.p2.hp <= 0) {
      this.winner = 0;
      this.explosionParticles.emit(this.p2.x + 10, this.p2.y + 14, 30, ['#4361ee', '#738bff', '#ff9500', '#ffd60a'], 100, 0.8);
    }

    return {};
  }

  render(ctx: CanvasRenderingContext2D, time: number): void {
    drawBackground(ctx, time);

    if (this.fighting && this.winner < 0) {
      this.p1.render(ctx);
      this.p2.render(ctx);
    } else if (this.winner >= 0) {
      if (this.winner === 0) {
        this.p1.render(ctx);
      } else {
        this.p2.render(ctx);
      }
    } else {
      this.p1.render(ctx);
      this.p2.render(ctx);
    }

    this.explosionParticles.render(ctx);
    drawHUD(ctx, this.p1, this.p2);

    if (!this.fighting) {
      ctx.fillStyle = '#000000';
      ctx.globalAlpha = 0.5;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.globalAlpha = 1;

      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffd60a';
      if (this.countdown > 0) {
        ctx.fillText(String(this.countdown), CANVAS_W / 2, CANVAS_H / 2);
      } else {
        ctx.fillText('FIGHT!', CANVAS_W / 2, CANVAS_H / 2);
      }
      ctx.textAlign = 'left';
    }

    if (this.winner >= 0 && this.endTimer > 0.5) {
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = this.winner === 0 ? '#4361ee' : '#ef233c';
      ctx.fillText(`P${this.winner + 1} WINS!`, CANVAS_W / 2, CANVAS_H / 2 - 10);
      ctx.textAlign = 'left';
    }
  }

  getP1() { return this.p1; }
  getP2() { return this.p2; }
}

export class ResultScene implements Scene {
  private winner: number;
  private blinkTimer = 0;
  private particles: ParticleSystem;

  constructor(winner: number) {
    this.winner = winner;
    this.particles = new ParticleSystem();
    this.particles.emit(CANVAS_W / 2, CANVAS_H / 2, 40, ['#ffd60a', '#ff9500', '#00f5d4', '#738bff'], 80, 1.0);
  }

  update(dt: number, input: InputManager): SceneResult {
    this.blinkTimer += dt;
    this.particles.update(dt);

    if (input.isJustPressed('Space')) {
      return { nextScene: 'battle' };
    }
    return {};
  }

  render(ctx: CanvasRenderingContext2D, time: number): void {
    drawBackground(ctx, time);

    ctx.fillStyle = '#000000';
    ctx.globalAlpha = 0.6;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.globalAlpha = 1;

    this.particles.render(ctx);

    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const color = this.winner === 0 ? '#4361ee' : '#ef233c';
    ctx.fillStyle = '#000000';
    ctx.fillText(`P${this.winner + 1} WINS!`, CANVAS_W / 2 + 1, CANVAS_H / 2 - 19);
    ctx.fillStyle = color;
    ctx.fillText(`P${this.winner + 1} WINS!`, CANVAS_W / 2, CANVAS_H / 2 - 20);

    ctx.font = '6px monospace';
    ctx.fillStyle = '#ffd60a';
    ctx.fillText('VICTORY', CANVAS_W / 2, CANVAS_H / 2);

    const blink = Math.sin(this.blinkTimer * 4) > 0;
    if (blink) {
      ctx.font = '5px monospace';
      ctx.fillStyle = '#8d99ae';
      ctx.fillText('PRESS SPACE TO REMATCH', CANVAS_W / 2, CANVAS_H / 2 + 20);
    }

    ctx.textAlign = 'left';
  }
}
