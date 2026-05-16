import Phaser from "phaser";
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from "../game/constants";
import { createTextButton } from "../ui/Button";

export class PauseScene extends Phaser.Scene {
  constructor() {
    super("PauseScene");
  }

  create() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.5).setOrigin(0);
    this.add
      .text(GAME_WIDTH / 2, 190, "Paused", {
        color: "#fff1c7",
        fontFamily: "Arial, sans-serif",
        fontSize: "64px",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    createTextButton(this, GAME_WIDTH / 2, 330, "Resume", () => {
      this.scene.resume("GameScene");
      this.scene.stop();
    });

    createTextButton(this, GAME_WIDTH / 2, 420, "Restart", () => {
      this.scene.stop("GameScene");
      this.scene.start("GameScene");
    });

    createTextButton(this, GAME_WIDTH / 2, 510, "Title", () => {
      this.scene.stop("GameScene");
      this.scene.start("TitleScene");
    });
  }
}
