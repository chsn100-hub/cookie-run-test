import Phaser from "phaser";
import { Jelly } from "../entities/Jelly";
import { Obstacle, type ObstacleKind } from "../entities/Obstacle";
import { GAME_WIDTH } from "../game/constants";
import { candyForestLevel, type LevelConfig } from "../data/levels";
import { jellyPatterns } from "../data/patterns";

type SpawnSystemOptions = {
  level?: LevelConfig;
};

type SpawnSystemGroups = {
  jellies: Phaser.Physics.Arcade.Group;
  obstacles?: Phaser.Physics.Arcade.Group;
};

export class SpawnSystem {
  private lastJellySpawnAt = 0;
  private nextObstacleAt: number;
  private patternIndex = 0;
  private readonly level: LevelConfig;
  private readonly jellies: Phaser.Physics.Arcade.Group;
  private readonly obstacles?: Phaser.Physics.Arcade.Group;

  constructor(
    private readonly scene: Phaser.Scene,
    groupsOrJellies: SpawnSystemGroups | Phaser.Physics.Arcade.Group,
    options: SpawnSystemOptions = {},
  ) {
    if (groupsOrJellies instanceof Phaser.Physics.Arcade.Group) {
      this.jellies = groupsOrJellies;
    } else {
      this.jellies = groupsOrJellies.jellies;
      this.obstacles = groupsOrJellies.obstacles;
    }

    this.level = options.level ?? candyForestLevel;
    this.nextObstacleAt = this.level.initialObstacleDelayMs ?? this.level.obstacleIntervalMs;
  }

  updateJellies(now: number): void {
    if (now - this.lastJellySpawnAt < this.level.spawnIntervalMs) {
      return;
    }

    this.lastJellySpawnAt = now;
    const pattern = jellyPatterns[this.patternIndex];
    this.patternIndex = (this.patternIndex + 1) % jellyPatterns.length;

    pattern.forEach((spawn) => {
      const jelly = new Jelly(this.scene, GAME_WIDTH + 120 + spawn.x, spawn.y, spawn.kind);
      this.jellies.add(jelly);
    });
  }

  updateObstacles(now: number, elapsedSeconds: number): void {
    if (!this.obstacles) {
      return;
    }

    const interval = Math.max(850, this.level.obstacleIntervalMs - elapsedSeconds * 6);
    if (now < this.nextObstacleAt) {
      return;
    }

    this.nextObstacleAt = now + interval;
    const obstacle = new Obstacle(this.scene, GAME_WIDTH + 120, this.chooseObstacleKind(elapsedSeconds));
    this.obstacles.add(obstacle);
  }

  private chooseObstacleKind(elapsedSeconds: number): ObstacleKind {
    const roll = Math.random();

    if (elapsedSeconds > 45 && roll < 0.25) {
      return "pit";
    }

    if (elapsedSeconds > 20 && roll < 0.55) {
      return "tall";
    }

    return "low";
  }
}
