import Phaser from "phaser";
import { AssetKeys } from "../assets/assetKeys";
import { GroundSegment } from "../entities/GroundSegment";
import { Jelly } from "../entities/Jelly";
import { Obstacle } from "../entities/Obstacle";
import { Player } from "../entities/Player";
import { COLORS, GAME_HEIGHT, GAMEPLAY, GAME_WIDTH } from "../game/constants";
import { AudioSystem } from "../systems/AudioSystem";
import { createRunState, type RunState } from "../game/state";
import { CollisionSystem } from "../systems/CollisionSystem";
import { EnergySystem } from "../systems/EnergySystem";
import { InputSystem } from "../systems/InputSystem";
import { ScoreSystem } from "../systems/ScoreSystem";
import { SpawnSystem } from "../systems/SpawnSystem";
import { Hud } from "../ui/Hud";

export class GameScene extends Phaser.Scene {
  private state!: RunState;
  private inputSystem!: InputSystem;
  private scoreSystem!: ScoreSystem;
  private energySystem!: EnergySystem;
  private collisionSystem!: CollisionSystem;
  private hud!: Hud;
  private player!: Player;
  private spawnSystem!: SpawnSystem;
  private jellies!: Phaser.Physics.Arcade.Group;
  private obstacles!: Phaser.Physics.Arcade.Group;
  private groundSegments: GroundSegment[] = [];
  private clouds: Phaser.GameObjects.Container[] = [];
  private decorations: Phaser.GameObjects.Shape[] = [];
  private audioSystem!: AudioSystem;

  constructor() {
    super("GameScene");
  }

  create(): void {
    this.audioSystem = new AudioSystem(this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, this.destroyAudio, this);
    this.armBgmStart();
    this.state = createRunState();
    this.state.energy = GAMEPLAY.startEnergy;
    this.scoreSystem = new ScoreSystem();
    this.energySystem = new EnergySystem();
    this.collisionSystem = new CollisionSystem(this.energySystem, this.scoreSystem);

    this.drawBackground();
    this.groundSegments = [
      new GroundSegment(this, GAME_WIDTH / 4, GAME_WIDTH / 2),
      new GroundSegment(this, (GAME_WIDTH * 3) / 4, GAME_WIDTH / 2),
      new GroundSegment(this, (GAME_WIDTH * 5) / 4, GAME_WIDTH / 2),
    ];
    this.inputSystem = new InputSystem(this);
    this.player = new Player(this);
    this.jellies = this.physics.add.group({ allowGravity: false });
    this.obstacles = this.physics.add.group({ allowGravity: false });
    this.spawnSystem = new SpawnSystem(this, { jellies: this.jellies, obstacles: this.obstacles }, {});
    this.physics.add.overlap(
      this.player,
      this.jellies,
      (_player, jelly) => this.collectJelly(jelly as Jelly),
      undefined,
      this,
    );
    this.physics.add.overlap(
      this.player,
      this.obstacles,
      (player, obstacle) => {
        if ((obstacle as Obstacle).active && !(player as Player).isInvulnerable(this.time.now)) {
          this.audioSystem.play(AssetKeys.audio.hit);
        }

        this.collisionSystem.handleObstacleHit(
          player as Player,
          obstacle as Obstacle,
          this.state,
          this.time.now,
        );
      },
      undefined,
      this,
    );
    this.hud = new Hud(this, () => this.pauseGame());
    this.hud.update(this.state);
  }

  update(time: number, delta: number): void {
    const deltaSeconds = delta / 1000;
    const input = this.inputSystem.read();

    if (input.pausePressed) {
      this.pauseGame();
      return;
    }

    if (this.state.isGameOver) {
      return;
    }

    this.energySystem.drain(this.state, deltaSeconds);
    if (this.state.energy <= 0) {
      this.state.isGameOver = true;
      this.hud.update(this.state);
      this.audioSystem.play(AssetKeys.audio.gameOver);
      this.endRun();
      return;
    }

    this.state.elapsedSeconds += deltaSeconds;
    this.state.scrollSpeed = Math.min(
      GAMEPLAY.maxScrollSpeed,
      GAMEPLAY.baseScrollSpeed +
        Math.floor(this.state.elapsedSeconds / 10) * GAMEPLAY.speedIncreasePerTenSeconds,
    );
    this.state.distance += (this.state.scrollSpeed * deltaSeconds) / 10;

    this.scrollBackground(this.state.scrollSpeed, deltaSeconds);
    this.groundSegments.forEach((segment) =>
      segment.scroll(this.state.scrollSpeed, deltaSeconds, GAME_WIDTH * 1.5),
    );
    if (input.jumpPressed) {
      this.audioSystem.play(AssetKeys.audio.jump);
    }

    this.player.updateFromInput(input.jumpPressed, input.slideDown, time);
    this.spawnSystem.updateJellies(time);
    this.spawnSystem.updateObstacles(time, this.state.elapsedSeconds);
    this.updateJellies(time, deltaSeconds);
    this.updateObstacles(deltaSeconds);
    this.hud.update(this.state);
  }

  private pauseGame(): void {
    this.inputSystem.reset();
    this.scene.pause("GameScene");
    this.scene.launch("PauseScene");
  }

  private armBgmStart(): void {
    const startBgm = () => this.audioSystem.playBgm(AssetKeys.audio.bgm);

    this.input.once("pointerdown", startBgm);
    this.input.keyboard?.once("keydown", startBgm);
  }

  private destroyAudio(): void {
    this.audioSystem.destroy();
  }

  private endRun(): void {
    const bestScore = this.scoreSystem.saveBestScore(this.state.score);
    const score = this.scoreSystem.normalizeScore(this.state.score);
    this.scene.start("GameOverScene", {
      score,
      distance: Math.floor(this.state.distance),
      best: bestScore,
      bestScore,
    });
  }

  private collectJelly(jelly: Jelly): void {
    if (!jelly.active) {
      return;
    }

    this.audioSystem.play(AssetKeys.audio.collectJelly);

    const score =
      jelly.kind === "pink" ? GAMEPLAY.pinkJellyScore : GAMEPLAY.jellyScore;
    this.scoreSystem.addJellyScore(this.state, score);

    if (jelly.kind === "energy") {
      this.energySystem.heal(this.state, GAMEPLAY.energyJellyHeal);
    }

    if (jelly.kind === "magnet") {
      this.state.magnetUntil = this.time.now + GAMEPLAY.magnetDurationMs;
    }

    jelly.destroy();
  }

  private updateJellies(time: number, deltaSeconds: number): void {
    this.jellies.children.each((child) => {
      const jelly = child as Jelly;

      if (time < this.state.magnetUntil && this.isWithinMagnetRadius(jelly)) {
        this.moveJellyTowardPlayer(jelly, deltaSeconds);
      } else {
        jelly.scroll(this.state.scrollSpeed, deltaSeconds);
      }

      if (jelly.x < -80) {
        jelly.destroy();
      }

      return true;
    });
  }

  private updateObstacles(deltaSeconds: number): void {
    this.obstacles.children.each((child) => {
      const obstacle = child as Obstacle;

      obstacle.scroll(this.state.scrollSpeed, deltaSeconds);

      if (obstacle.x < -140) {
        obstacle.destroy();
      }

      return true;
    });
  }

  private isWithinMagnetRadius(jelly: Jelly): boolean {
    return Phaser.Math.Distance.Between(
      jelly.x,
      jelly.y,
      this.player.x,
      this.player.y,
    ) <= GAMEPLAY.magnetRadius;
  }

  private moveJellyTowardPlayer(jelly: Jelly, deltaSeconds: number): void {
    const distance = Phaser.Math.Distance.Between(jelly.x, jelly.y, this.player.x, this.player.y);
    if (distance <= 1) {
      return;
    }

    const travel = Math.min(620 * deltaSeconds, distance);
    jelly.x += ((this.player.x - jelly.x) / distance) * travel;
    jelly.y += ((this.player.y - jelly.y) / distance) * travel;
  }

  private drawBackground(): void {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.sky).setOrigin(0);

    this.decorations = [
      this.add.ellipse(260, 560, 520, 180, COLORS.pink, 0.38),
      this.add.ellipse(560, 570, 620, 210, COLORS.mint, 0.32),
      this.add.ellipse(980, 555, 560, 185, COLORS.yellow, 0.4),
      this.add.circle(1120, 170, 46, COLORS.yellow, 0.8),
      this.add.rectangle(116, 482, 34, 96, COLORS.chocolate, 0.35).setAngle(-8),
      this.add.circle(105, 422, 54, COLORS.pink, 0.65),
      this.add.rectangle(1040, 472, 38, 110, COLORS.chocolate, 0.35).setAngle(7),
      this.add.circle(1060, 402, 66, COLORS.mint, 0.65),
    ];

    this.clouds = [
      this.createCloud(180, 135, 1),
      this.createCloud(690, 95, 0.8),
      this.createCloud(1080, 155, 1.12),
    ];
  }

  private createCloud(x: number, y: number, scale: number): Phaser.GameObjects.Container {
    const cloud = this.add.container(x, y);
    cloud.add([
      this.add.circle(-48, 10, 26, 0xffffff, 0.82),
      this.add.circle(-18, -8, 35, 0xffffff, 0.9),
      this.add.circle(24, 0, 31, 0xffffff, 0.85),
      this.add.circle(58, 13, 23, 0xffffff, 0.78),
      this.add.rectangle(4, 18, 128, 28, 0xffffff, 0.82),
    ]);
    cloud.setScale(scale);
    return cloud;
  }

  private scrollBackground(speed: number, deltaSeconds: number): void {
    this.clouds.forEach((cloud, index) => {
      cloud.x -= speed * deltaSeconds * (0.12 + index * 0.04);
      if (cloud.x < -160) {
        cloud.x = GAME_WIDTH + 160;
      }
    });

    this.decorations.forEach((decoration, index) => {
      decoration.x -= speed * deltaSeconds * (0.04 + (index % 3) * 0.01);
      if (decoration.x < -220) {
        decoration.x = GAME_WIDTH + 220;
      }
    });
  }
}
