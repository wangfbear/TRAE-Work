import { CANVAS_W, CANVAS_H, SceneType } from './constants';
import { InputManager } from './InputManager';
import { TitleScene, BattleScene, ResultScene, Scene, SceneResult } from './Scenes';

export class Game {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private input: InputManager;
  private currentScene: Scene;
  private sceneType: SceneType = 'title';
  private battleScene: BattleScene;
  private lastTime = 0;
  private gameTime = 0;
  private running = false;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.imageSmoothingEnabled = false;

    this.input = new InputManager();
    this.currentScene = new TitleScene();
    this.battleScene = new BattleScene();
  }

  start() {
    this.running = true;
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  stop() {
    this.running = false;
  }

  private loop = (timestamp: number) => {
    if (!this.running) return;

    const dt = Math.min((timestamp - this.lastTime) / 1000, 0.05);
    this.lastTime = timestamp;
    this.gameTime += dt;

    this.input.update();
    const result = this.currentScene.update(dt, this.input);
    this.handleSceneResult(result);

    this.render();

    requestAnimationFrame(this.loop);
  };

  private handleSceneResult(result: SceneResult) {
    if (result.nextScene) {
      this.sceneType = result.nextScene;

      switch (result.nextScene) {
        case 'title':
          this.currentScene = new TitleScene();
          break;
        case 'battle':
          this.battleScene = new BattleScene();
          this.currentScene = this.battleScene;
          break;
        case 'result':
          if (result.winner !== undefined) {
            this.currentScene = new ResultScene(result.winner);
          }
          break;
      }
    }
  }

  private render() {
    const ctx = this.ctx;

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    this.currentScene.render(ctx, this.gameTime);

    this.canvas.style.imageRendering = 'pixelated';
  }
}
