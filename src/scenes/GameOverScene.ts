import Phaser from "phaser";
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from "../game/constants";
import { createTextButton } from "../ui/Button";

export type GameOverData = {
  score?: number;
  best?: number;
  distance?: number;
};

export class GameOverScene extends Phaser.Scene {
  constructor() {
    super("GameOverScene");
  }

  create(data: GameOverData = {}) {
    const score = data.score ?? 0;
    const best = data.best ?? 0;
    const distance = data.distance ?? 0;

    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, COLORS.sky).setOrigin(0);
    this.add.rectangle(0, GAME_HEIGHT - 120, GAME_WIDTH, 120, COLORS.cream).setOrigin(0);
    this.add.rectangle(0, GAME_HEIGHT - 128, GAME_WIDTH, 8, COLORS.chocolate).setOrigin(0);

    this.add
      .text(GAME_WIDTH / 2, 130, "Run Finished", {
        color: "#4b2414",
        fontFamily: "Arial, sans-serif",
        fontSize: "60px",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.add
      .text(
        GAME_WIDTH / 2,
        285,
        `Score: ${score}\nBest: ${best}\nDistance: ${distance}m`,
        {
          align: "center",
          color: "#4b2414",
          fontFamily: "Arial, sans-serif",
          fontSize: "32px",
          lineSpacing: 16,
        },
      )
      .setOrigin(0.5);

    createTextButton(this, GAME_WIDTH / 2, 470, "Restart", () => {
      this.scene.start("GameScene");
    });

    createTextButton(this, GAME_WIDTH / 2, 560, "Title", () => {
      this.scene.start("TitleScene");
    });
  }
}
