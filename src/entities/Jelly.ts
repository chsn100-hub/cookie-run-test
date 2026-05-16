import Phaser from "phaser";
import type { JellyKind } from "../data/patterns";
import { COLORS } from "../game/constants";

const CHOCOLATE_STROKE = 0x4b2414;
const DEFAULT_BODY_SIZE = 48;
const LARGE_BODY_SIZE = 58;

export class Jelly extends Phaser.GameObjects.Container {
  declare body: Phaser.Physics.Arcade.Body;

  readonly kind: JellyKind;

  constructor(scene: Phaser.Scene, x: number, y: number, kind: JellyKind) {
    super(scene, x, y);
    this.kind = kind;

    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.add(this.createFallbackShape(scene, kind));

    this.body.setAllowGravity(false);
    this.setCenteredBody(this.getBodySize(kind));
  }

  scroll(speed: number, deltaSeconds: number): void {
    this.x -= speed * deltaSeconds;
  }

  private createFallbackShape(scene: Phaser.Scene, kind: JellyKind): Phaser.GameObjects.GameObject {
    if (kind === "magnet") {
      return scene.add
        .star(0, 0, 5, 10, 24, COLORS.blue)
        .setStrokeStyle(4, CHOCOLATE_STROKE);
    }

    if (kind === "energy") {
      return scene.add
        .ellipse(0, 0, 34, 46, COLORS.mint)
        .setStrokeStyle(4, CHOCOLATE_STROKE)
        .setAngle(-18);
    }

    const fill = kind === "pink" ? COLORS.pink : COLORS.yellow;
    const width = kind === "pink" ? 38 : 34;
    const height = kind === "pink" ? 34 : 42;

    return scene.add.ellipse(0, 0, width, height, fill).setStrokeStyle(4, CHOCOLATE_STROKE);
  }

  private getBodySize(kind: JellyKind): number {
    return kind === "energy" || kind === "magnet" ? LARGE_BODY_SIZE : DEFAULT_BODY_SIZE;
  }

  private setCenteredBody(size: number): void {
    this.body.setSize(size, size);
    this.body.setOffset(-size / 2, -size / 2);
  }
}
