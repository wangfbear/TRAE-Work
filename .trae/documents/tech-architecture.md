## 1. 架构设计

```mermaid
graph TD
    A["浏览器"] --> B["HTML5 Canvas 渲染层"]
    A --> C["键盘输入层"]
    B --> D["游戏主循环 GameLoop"]
    C --> D
    D --> E["场景管理器 SceneManager"]
    E --> F["开始场景 TitleScene"]
    E --> G["对战场景 BattleScene"]
    E --> H["结算场景 ResultScene"]
    G --> I["机甲实体 Mecha"]
    G --> J["碰撞检测系统"]
    G --> K["粒子特效系统"]
    G --> L["HUD 渲染器"]
    I --> M["状态机 FSM"]
    M --> N["站立/行走/跳跃/攻击/防御/受击"]
```

## 2. 技术说明

- 前端：纯 HTML5 + Canvas + TypeScript
- 构建工具：Vite
- 无后端、无数据库、无外部服务
- 像素素材：代码内生成（Canvas 像素绘制），无需外部图片资源

## 3. 路由定义

本项目为单页Canvas游戏，无URL路由。通过游戏内状态机管理场景切换：

| 场景状态 | 说明 |
|---------|------|
| TITLE | 开始页面，显示标题与操作说明 |
| BATTLE | 对战页面，核心游戏逻辑 |
| RESULT | 结算页面，显示胜负 |

## 4. 核心代码结构

```
src/
├── main.ts              # 入口，初始化Canvas与游戏循环
├── game/
│   ├── Game.ts          # 游戏主类，管理循环与场景切换
│   ├── GameLoop.ts      # requestAnimationFrame 循环，deltaTime计算
│   └── InputManager.ts  # 键盘输入管理，支持多键同按
├── scenes/
│   ├── Scene.ts         # 场景基类
│   ├── TitleScene.ts    # 开始场景
│   ├── BattleScene.ts   # 对战场景
│   └── ResultScene.ts   # 结算场景
├── entities/
│   ├── Mecha.ts         # 机甲实体，状态机+动画+碰撞体
│   └── Projectile.ts    # 子弹/攻击判定实体（预留）
├── systems/
│   ├── Physics.ts       # 简易物理：重力、碰撞检测
│   └── Particle.ts     # 粒子特效系统
├── rendering/
│   ├── Renderer.ts     # Canvas渲染器，像素缩放
│   ├── SpriteSheet.ts   # 像素精灵数据定义与绘制
│   └── HUD.ts           # 血量条、能量条、计时器
├── data/
│   ├── mechaSprites.ts  # 机甲像素数据（二维数组）
│   └── sceneSprites.ts  # 场景像素数据（背景、地面等）
└── constants.ts         # 游戏常量（HP、伤害、速度等）
```

## 5. 关键技术方案

### 5.1 像素渲染

- 使用低分辨率Canvas（如 320x180）作为渲染目标
- 通过 `imageSmoothingEnabled = false` 保持像素锐利
- CSS将Canvas拉伸至全屏，实现像素放大效果

### 5.2 机甲状态机

```
站立(idle) ←→ 行走(walk)
    ↓               ↓
  跳跃(jump)    跳跃(jump)
    ↓
  攻击(attack) → 冷恢复原状态
    ↓
  防御(defend) ← 可随时切换
    ↓
  受击(hit) → 短暂硬直 → 恢复原状态
```

### 5.3 碰撞检测

- AABB矩形碰撞检测
- 攻击判定框：攻击动画特定帧激活，检测与对方碰撞体的重叠
- 防御判定：防御状态下攻击判定框缩小，伤害减少70%

### 5.4 像素精灵方案

机甲精灵通过代码定义像素矩阵（二维颜色数组），运行时绘制到Canvas。每个机甲包含多帧动画：

| 动画 | 帧数 | 尺寸 |
|------|------|------|
| 站立 | 2 | 24x32 |
| 行走 | 4 | 24x32 |
| 跳跃 | 1 | 24x32 |
| 攻击 | 3 | 32x32 |
| 防御 | 1 | 24x32 |
| 受击 | 2 | 24x32 |

### 5.5 粒子特效

- 攻击命中：火花粒子（橙/黄色，8-12个粒子）
- 防御格挡：蓝色光盾粒子
- HP归零：爆炸粒子（大量红/橙粒子）
- 背景星空：缓慢移动的白色小点
