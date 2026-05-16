import Phaser from "phaser";
import { COLORS, GAME_HEIGHT, GROUND_Y } from "../game/constants";

export class GroundSegment extends Phaser.GameObjects.Container {
  constructor(scene: Phaser.Scene, x: number, width: number) {
    super(scene, x, GROUND_Y + (GAME_HEIGHT - GROUND_Y) / 2);
    scene.add.existing(this);

    const ground = scene.add.rectangle(0, 0, width, GAME_HEIGHT - GROUND_Y, COLORS.cream);
    const chocolateTop = scene.add.rectangle(0, -((GAME_HEIGHT - GROUND_Y) / 2) - 4, width, 8, COLORS.chocolate);
    const candyStripeWidth = 46;

    this.add([ground, chocolateTop]);

    for (let xOffset = -width / 2 + candyStripeWidth / 2; xOffset < width / 2; xOffset += candyStripeWidth) {
      const color = Math.floor((xOffset + width / 2) / candyStripeWidth) % 2 === 0 ? COLORS.pink : COLORS.yellow;
      this.add(scene.add.rectangle(xOffset, -18, candyStripeWidth / 2, 18, color, 0.5));
    }
  }

  scroll(speed: number, deltaSeconds: number, totalWidth: number): void {
    this.x -= speed * deltaSeconds;

    if (this.x <= -totalWidth / 2) {
      this.x += totalWidth;
    }
  }
}
