import {
  MechaState,
  CANVAS_W,
  GROUND_Y,
  GRAVITY,
  MECHA_SPEED,
  JUMP_FORCE,
  ATTACK_DURATION,
  ATTACK_COOLDOWN,
  HIT_STUN,
  ATTACK_DAMAGE,
  DEFENDED_DAMAGE,
  MAX_HP,
  MAX_ENERGY,
  ATTACK_ENERGY_COST,
  ENERGY_REGEN,
  P1_KEYS,
  P2_KEYS,
  P1_PALETTE,
  P2_PALETTE,
} from './constants';
import { InputManager } from './InputManager';
import { drawMecha, getAttackHitbox, getMechaHitbox } from './sprites';
import { ParticleSystem } from './Particle';

export class Mecha {
  x: number;
  y: number;
  vx = 0;
  vy = 0;
  state: MechaState = 'idle';
  facingRight = true;
  hp = MAX_HP;
  energy = MAX_ENERGY;
  animFrame = 0;
  animTimer = 0;
  attackTimer = 0;
  attackCooldownTimer = 0;
  hitTimer = 0;
  flashTimer = 0;
  onGround = true;
  hasHitThisAttack = false;
  playerIndex: number;
  keys: typeof P1_KEYS | typeof P2_KEYS;
  palette: typeof P1_PALETTE;
  particles: ParticleSystem;

  constructor(playerIndex: number, startX: number) {
    this.playerIndex = playerIndex;
    this.x = startX;
    this.y = GROUND_Y - 27;
    this.keys = playerIndex === 0 ? P1_KEYS : P2_KEYS;
    this.palette = playerIndex === 0 ? P1_PALETTE : P2_PALETTE;
    this.facingRight = playerIndex === 0;
    this.particles = new ParticleSystem();
  }

  reset(startX: number) {
    this.x = startX;
    this.y = GROUND_Y - 27;
    this.vx = 0;
    this.vy = 0;
    this.state = 'idle';
    this.facingRight = this.playerIndex === 0;
    this.hp = MAX_HP;
    this.energy = MAX_ENERGY;
    this.animFrame = 0;
    this.animTimer = 0;
    this.attackTimer = 0;
    this.attackCooldownTimer = 0;
    this.hitTimer = 0;
    this.flashTimer = 0;
    this.onGround = true;
    this.hasHitThisAttack = false;
    this.particles.clear();
  }

  update(dt: number, input: InputManager, opponent: Mecha) {
    this.particles.update(dt);

    if (this.flashTimer > 0) this.flashTimer -= dt;
    if (this.attackCooldownTimer > 0) this.attackCooldownTimer -= dt;

    if (this.energy < MAX_ENERGY) {
      this.energy = Math.min(MAX_ENERGY, this.energy + ENERGY_REGEN * dt);
    }

    if (this.hitTimer > 0) {
      this.hitTimer -= dt;
      this.state = 'hit';
      if (this.hitTimer <= 0) {
        this.state = 'idle';
      }
    } else if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      this.state = 'attack';
      if (this.attackTimer <= 0) {
        this.state = 'idle';
        this.hasHitThisAttack = false;
      }
    } else {
      const left = input.isDown(this.keys.left);
      const right = input.isDown(this.keys.right);
      const jump = input.isJustPressed(this.keys.jump);
      const attack = input.isJustPressed(this.keys.attack);
      const defend = input.isDown(this.keys.defend);

      if (defend) {
        this.state = 'defend';
        this.vx = 0;
      } else if (attack && this.attackCooldownTimer <= 0 && this.energy >= ATTACK_ENERGY_COST) {
        this.state = 'attack';
        this.attackTimer = ATTACK_DURATION;
        this.attackCooldownTimer = ATTACK_COOLDOWN;
        this.energy -= ATTACK_ENERGY_COST;
        this.hasHitThisAttack = false;
        this.animFrame = 0;
        this.animTimer = 0;
      } else if (jump && this.onGround) {
        this.vy = JUMP_FORCE;
        this.onGround = false;
        this.state = 'jump';
      } else if (left || right) {
        this.state = this.onGround ? 'walk' : 'jump';
        this.vx = (right ? 1 : -1) * MECHA_SPEED;
      } else {
        this.state = this.onGround ? 'idle' : 'jump';
        this.vx = 0;
      }
    }

    if (opponent.x > this.x) {
      this.facingRight = true;
    } else {
      this.facingRight = false;
    }

    this.x += this.vx * dt;
    this.vy += GRAVITY * dt;
    this.y += this.vy * dt;

    if (this.y >= GROUND_Y - 27) {
      this.y = GROUND_Y - 27;
      this.vy = 0;
      this.onGround = true;
    }

    if (this.x < 4) this.x = 4;
    if (this.x > CANVAS_W - 20) this.x = CANVAS_W - 20;

    this.animTimer += dt;
    const frameSpeed = this.state === 'attack' ? 0.1 : this.state === 'walk' ? 0.15 : 0.3;
    if (this.animTimer >= frameSpeed) {
      this.animTimer = 0;
      this.animFrame++;
    }

    if (this.state === 'attack' && !this.hasHitThisAttack) {
      const hitbox = getAttackHitbox(this.x, this.y, this.facingRight);
      const targetBox = getMechaHitbox(opponent.x, opponent.y);
      if (hitbox && rectsOverlap(hitbox, targetBox)) {
        this.hasHitThisAttack = true;
        const isDefending = opponent.state === 'defend';
        const damage = isDefending ? DEFENDED_DAMAGE : ATTACK_DAMAGE;
        opponent.takeDamage(damage);

        const hitX = this.facingRight ? hitbox.x + hitbox.w : hitbox.x;
        const hitY = hitbox.y + hitbox.h / 2;

        if (isDefending) {
          this.particles.emit(hitX, hitY, 6, ['#00f5d4', '#4cc9f0', '#738bff'], 50, 0.3);
        } else {
          this.particles.emitDirectional(hitX, hitY, 10, ['#ff9500', '#ffd60a', '#ef233c'], this.facingRight ? 1 : -1, 80, 0.4);
          opponent.vx = this.facingRight ? 40 : -40;
        }
      }
    }
  }

  takeDamage(amount: number) {
    this.hp = Math.max(0, this.hp - amount);
    this.flashTimer = 0.1;
    if (this.state !== 'defend') {
      this.hitTimer = HIT_STUN;
      this.state = 'hit';
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    drawMecha(
      ctx,
      Math.floor(this.x),
      Math.floor(this.y),
      this.state,
      this.animFrame,
      this.facingRight,
      this.palette,
      this.flashTimer > 0
    );
    this.particles.render(ctx);
  }
}

function rectsOverlap(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number }
): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
