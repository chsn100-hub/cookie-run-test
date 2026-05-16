import Phaser from "phaser";
import { COLORS, GROUND_Y } from "../game/constants";

export type ObstacleKind = "low" | "tall" | "pit";

type ObstacleConfig = {
  y: number;
  bodyWidth: number;
  bodyHeight: number;
  bodyOffsetX: number;
  bodyOffsetY: number;
};

const OBSTACLE_CONFIG: Record<ObstacleKind, ObstacleConfig> = {
  low: {
    y: GROUND_Y,
    bodyWidth: 70,
    bodyHeight: 70,
    bodyOffsetX: -35,
    bodyOffsetY: -70,
  },
  tall: {
    y: GROUND_Y,
    bodyWidth: 54,
    bodyHeight: 120,
    bodyOffsetX: -27,
    bodyOffsetY: -180,
  },
  pit: {
    y: GROUND_Y,
    bodyWidth: 210,
    bodyHeight: 72,
    bodyOffsetX: -105,
    bodyOffsetY: -20,
  },
};

export class Obstacle extends Phaser.GameObjects.Container {
  declare body: Phaser.Physics.Arcade.Body;

  readonly kind: ObstacleKind;

  constructor(scene: Phaser.Scene, x: number, kind: ObstacleKind) {
    const config = OBSTACLE_CONFIG[kind];
    super(scene, x, config.y);

    this.kind = kind;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.add(this.createShape(scene, kind));

    this.body.setAllowGravity(false);
    this.body.setImmovable(true);
    this.body.setSize(config.bodyWidth, config.bodyHeight);
    this.body.setOffset(config.bodyOffsetX, config.bodyOffsetY);
  }

  scroll(speed: number, deltaSeconds: number): void {
    this.x -= speed * deltaSeconds;
  }

  private createShape(scene: Phaser.Scene, kind: ObstacleKind): Phaser.GameObjects.GameObject[] {
    if (kind === "low") {
      return [
        scene.add.rectangle(0, -35, 70, 70, COLORS.chocolate).setStrokeStyle(4, COLORS.cream),
        scene.add.circle(-16, -56, 8, COLORS.pink),
        scene.add.circle(16, -20, 7, COLORS.yellow),
      ];
    }

    if (kind === "tall") {
      return [
        scene.add.rectangle(0, -120, 54, 120, COLORS.chocolate).setStrokeStyle(4, COLORS.cream),
        scene.add.rectangle(0, -166, 42, 18, COLORS.pink),
        scene.add.rectangle(0, -120, 42, 18, COLORS.mint),
        scene.add.rectangle(0, -76, 42, 18, COLORS.yellow),
      ];
    }

    return [
      scene.add.rectangle(0, 16, 210, 72, 0x1f1520).setStrokeStyle(5, COLORS.chocolate),
      scene.add.rectangle(0, -4, 194, 32, 0x2d1a22, 0.92),
    ];
  }
}
