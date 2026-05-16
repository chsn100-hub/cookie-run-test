import Phaser from "phaser";
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from "../game/constants";
import { createTextButton } from "../ui/Button";

export class TitleScene extends Phaser.Scene {
  constructor() {
    super("TitleScene");
  }

  create() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.sky).setOrigin(0);
    this.add.rectangle(0, GAME_HEIGHT - 120, GAME_WIDTH, 120, COLORS.cream).setOrigin(0);
    this.add.rectangle(0, GAME_HEIGHT - 128, GAME_WIDTH, 8, COLORS.chocolate).setOrigin(0);

    this.add
      .text(GAME_WIDTH / 2, 118, "Sugar Dash Runner", {
        color: "#4b2414",
        fontFamily: "Arial, sans-serif",
        fontSize: "64px",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.drawCookiePreview(GAME_WIDTH / 2, 320);

    createTextButton(this, GAME_WIDTH / 2, 500, "Start", () => {
      this.scene.start("GameScene");
    });

    this.add
      .text(GAME_WIDTH / 2, 620, "Jump: Space / ↑    Slide: ↓    Pause: P / Esc", {
        color: "#4b2414",
        fontFamily: "Arial, sans-serif",
        fontSize: "24px",
      })
      .setOrigin(0.5);

    this.input.keyboard?.once("keydown-SPACE", () => {
      this.scene.start("GameScene");
    });
  }

  private drawCookiePreview(x: number, y: number) {
    this.add.circle(x, y, 92, COLORS.orange).setStrokeStyle(8, COLORS.chocolate);
    this.add.circle(x - 36, y - 28, 10, COLORS.chocolate);
    this.add.circle(x + 30, y - 34, 12, COLORS.chocolate);
    this.add.circle(x - 6, y + 18, 13, COLORS.chocolate);
    this.add.circle(x + 45, y + 30, 9, COLORS.chocolate);
    this.add.circle(x - 54, y + 32, 8, COLORS.chocolate);
    this.add.circle(x - 28, y - 54, 14, COLORS.pink);
    this.add.circle(x + 52, y - 4, 12, COLORS.mint);
  }
}
